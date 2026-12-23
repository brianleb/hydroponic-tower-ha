function loadScript(URL, loaded = () => {}) {
  const element = document.createElement('script');
  element.src = URL;
  element.type = 'text/javascript';
  element.onload = function () {
    loaded();
  };
  document.getElementsByTagName('head')[0].appendChild(element);
}
const ufeWidgetLoaderShop = (window.Shopify || {}).shop;
const ufeScriptURL = `https://ufe.helixo.co/scripts/app-core.min.js${
  ufeWidgetLoaderShop ? `?shop=${encodeURIComponent(ufeWidgetLoaderShop)}` : ''
}`;

loadScript(ufeScriptURL, () => {});
