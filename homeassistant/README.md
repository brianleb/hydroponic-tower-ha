# Home Assistant Alerts & Dashboard

Home Assistant configuration files paired with [`esphome/hydroponic-tower.yaml`](../esphome/hydroponic-tower.yaml). Keep email credentials, SMTP app passwords, and personal device names in Home Assistant's own `secrets.yaml` — never commit them here.

## Files

- [automations.yaml](./automations.yaml): alert routing and auto-dismissal on recovery.
- [dashboard.yaml](./dashboard.yaml): Lovelace Sections dashboard using built-in cards only (no HACS required); HA Recorder provides 24 h and long-term history automatically.

## Alert Routing

| Condition | Severity | Local Web UI | HA Notification & Banner | Phone Push (Critical) | Email |
|---|---|:---:|:---:|:---:|:---:|
| Leak Detected | Critical | Yes | Yes | Yes (instant) | Yes |
| Critical Low Water | Critical | Yes | Yes | Yes (after 5 s) | Yes |
| Controller Offline | Critical | — | Yes | Yes (after 2 min) | Yes |
| Low Water | Warning | Yes | Yes (after 15 s) | No | No |
| Water Temp < 59 °F, > 80 °F, or probe fault | Warning | Yes | Yes (after 1 min) | No | No |

## Setup in Home Assistant

### 1. Verify ESPHome entity IDs

After flashing the updated [`esphome/hydroponic-tower.yaml`](../esphome/hydroponic-tower.yaml), open **Settings → Devices & services → ESPHome → Hydroponic Tower** and confirm the entity ID prefix matches `automations.yaml` and `dashboard.yaml` (currently `.office_hydroponic_tower_`; adjust if your HA device has a different name/area prefix).

### 2. Configure `notify.phone_alerts` and `notify.email_alerts` in HA

Define both generic aliases in Home Assistant so [`automations.yaml`](./automations.yaml) stays secret-free in GitHub and pastes into HA unchanged—no duplicate ignored files needed:

1. **Email entity (`notify.email_alerts`):** Add the **SMTP** integration via the HA UI (**Settings → Devices & services → Add Integration → SMTP**; YAML SMTP is removed in HA 2027.1 and the legacy `notify.<name>` SMTP action is removed in HA 2027.3). Use e.g. `smtp.gmail.com`, port `587`, `STARTTLS`, a 16-character Gmail App Password, and your recipient email address. Then open the created SMTP `notify.*` entity (which HA names using your email address by default) and rename its **Entity ID** to `notify.email_alerts` so `automations.yaml` can call `notify.send_message` with `target.entity_id: notify.email_alerts` without putting your email address in GitHub. *(If migrating from YAML `smtp:`, remove the old YAML block from `configuration.yaml` after HA imports it and restart HA.)*
2. **Phone push (`notify.phone_alerts`):** Add a notify group in Home Assistant's `configuration.yaml` (preserving the leading `- ` list markers and replacing `mobile_app_your_phone` with your phone's service name from **Developer Tools → Actions**):

```yaml
notify:
  - name: phone_alerts
    platform: group
    services:
      - action: mobile_app_your_phone  # replace with your HA mobile_app service
```

- On **Android**, once the first alert arrives, open the **`Hydroponic Critical`** notification channel in Android settings to set a sound and allow **Override Do Not Disturb**. On **iOS**, enable Critical Alerts in the HA Companion App.

Restart Home Assistant and test both `notify.phone_alerts` and `notify.send_message` (targeting `notify.email_alerts`) under **Developer Tools → Actions** before relying on them.

### 3. Add automations and dashboard

- **Automations:** Merge [automations.yaml](./automations.yaml) into your HA automations (preserving leading `- ` list markers, or paste individual rules in **Settings → Automations & scenes**). Keep `notify.phone_alerts` and `notify.email_alerts` unchanged if you configured those aliases in Step 2.
- **Dashboard:** Create a new dashboard (e.g. title `Hydroponic Tower`, URL path `hydroponic-tower`, icon `mdi:sprout`), open **Raw configuration editor**, and paste [dashboard.yaml](./dashboard.yaml).

### 4. End-to-end bench test

1. Confirm `System Status` shows **`OK`** on `http://hydroponic-tower.local` and in Home Assistant (with both floats held UP and leak probe dry).
2. Drop the **Low float** for 15+ s → verify `System Status` shows `WARNING: Low Water` and a persistent HA warning appears (no email/push).
3. Wet the **leak probe** (or drop **Critical float** for 5+ s) → verify `System Status` shows `CRITICAL: ...`, HA shows the **Active Alerts** section + persistent notification, and you receive both the mobile push and email.
4. Clear the fault → confirm the HA persistent notification auto-dismisses after recovery.
