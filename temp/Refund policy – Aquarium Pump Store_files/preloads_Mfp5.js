
    (function() {
      var preconnectOrigins = ["https://cdn.shopify.com"];
      var scripts = ["/cdn/shopifycloud/checkout-web/assets/c1/polyfills.ClLVUBhh.js","/cdn/shopifycloud/checkout-web/assets/c1/app.ZCRx5AK_.js","/cdn/shopifycloud/checkout-web/assets/c1/630ba094.oR3-58cj.js","/cdn/shopifycloud/checkout-web/assets/c1/4509beb0.B5unBUad.js","/cdn/shopifycloud/checkout-web/assets/c1/6a2fc6d6.DL0MvW0u.js","/cdn/shopifycloud/checkout-web/assets/c1/6ec9a0fa.BhqvaFaN.js","/cdn/shopifycloud/checkout-web/assets/c1/f025431a.BLXQ4ufn.js","/cdn/shopifycloud/checkout-web/assets/c1/164ad2e3.D4d1A9aD.js","/cdn/shopifycloud/checkout-web/assets/c1/8552d950.JNlbwN28.js","/cdn/shopifycloud/checkout-web/assets/c1/fb3b4968.BBbtlzLj.js","/cdn/shopifycloud/checkout-web/assets/c1/17324a0b.CpLL6B1X.js","/cdn/shopifycloud/checkout-web/assets/c1/ebb5ab08.BiPSH_RK.js","/cdn/shopifycloud/checkout-web/assets/c1/0dad2335.CaDvfUB5.js","/cdn/shopifycloud/checkout-web/assets/c1/c23acf06.JmoD20C8.js","/cdn/shopifycloud/checkout-web/assets/c1/fd30e6c0.C_ppGsZx.js","/cdn/shopifycloud/checkout-web/assets/c1/d7ef96a6.B4lkLZbV.js","/cdn/shopifycloud/checkout-web/assets/c1/6f968da7.C4sD0eTq.js","/cdn/shopifycloud/checkout-web/assets/c1/e68ed99d.IlwzEqU3.js","/cdn/shopifycloud/checkout-web/assets/c1/090a396e.B-Eqtgc6.js","/cdn/shopifycloud/checkout-web/assets/c1/5082f40e.CvIb8uFK.js","/cdn/shopifycloud/checkout-web/assets/c1/1bf0b884.DB-Bkb7g.js","/cdn/shopifycloud/checkout-web/assets/c1/bddd747e.B_BeLAcl.js","/cdn/shopifycloud/checkout-web/assets/c1/49c069b5.BGsY6CJz.js","/cdn/shopifycloud/checkout-web/assets/c1/37a7e47a.B1e6ZRzN.js","/cdn/shopifycloud/checkout-web/assets/c1/e27f0ea6.C_6iVV73.js","/cdn/shopifycloud/checkout-web/assets/c1/716dded2.BmNTYqRM.js","/cdn/shopifycloud/checkout-web/assets/c1/65c9b392.b297j9FY.js","/cdn/shopifycloud/checkout-web/assets/c1/8d436d3a.B3nsabx4.js","/cdn/shopifycloud/checkout-web/assets/c1/4fd33436.C4O9WvO9.js","/cdn/shopifycloud/checkout-web/assets/c1/ba4d2b65.B1cQKg87.js","/cdn/shopifycloud/checkout-web/assets/c1/cda31f0c.CXkgNKp6.js","/cdn/shopifycloud/checkout-web/assets/c1/02cd75fd.BqWE5Eai.js","/cdn/shopifycloud/checkout-web/assets/c1/a861e0de.CBZ46pOH.js","/cdn/shopifycloud/checkout-web/assets/c1/b0514f91.BAQ1DId9.js","/cdn/shopifycloud/checkout-web/assets/c1/1417598c.DgLsmdzh.js","/cdn/shopifycloud/checkout-web/assets/c1/87d9172a.Czd5bgKt.js","/cdn/shopifycloud/checkout-web/assets/c1/918d9927.DfzQ9rLw.js","/cdn/shopifycloud/checkout-web/assets/c1/3a315d95.BnAhPOIN.js","/cdn/shopifycloud/checkout-web/assets/c1/4326e690.vbA5sieq.js","/cdn/shopifycloud/checkout-web/assets/c1/27405a85.CE7AGFeb.js","/cdn/shopifycloud/checkout-web/assets/c1/36a0a38b.Bb68-O8W.js","/cdn/shopifycloud/checkout-web/assets/c1/04f76e96.BRcUOmGe.js","/cdn/shopifycloud/checkout-web/assets/c1/c7a5da54.DVorlWda.js","/cdn/shopifycloud/checkout-web/assets/c1/e66a7923.BtCnZPbv.js","/cdn/shopifycloud/checkout-web/assets/c1/b8914662.fmq70YUw.js","/cdn/shopifycloud/checkout-web/assets/c1/8c58aacb.sjGJhSZW.js","/cdn/shopifycloud/checkout-web/assets/c1/e92d81ec.A0bhk-Tl.js","/cdn/shopifycloud/checkout-web/assets/c1/2eb3fbad.CRfmH0wF.js","/cdn/shopifycloud/checkout-web/assets/c1/b047f8b7.CeyTIiTr.js","/cdn/shopifycloud/checkout-web/assets/c1/e5abf828.veSyX8HU.js","/cdn/shopifycloud/checkout-web/assets/c1/3b9d60be.sJpIn0Nd.js","/cdn/shopifycloud/checkout-web/assets/c1/473d7e00.CyKQVULm.js"];
      var styles = ["/cdn/shopifycloud/checkout-web/assets/c1/assets/app.CLt33-Nl.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/deferred-boot.CiKZPH06.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/931eebebba.CZwDb_Yh.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/54ffa16feb.swcvfQsc.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/cbc60879db.CuRoM9zv.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/e57b6006e8.An2hrnXV.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/df4f8789a5.BntSkmG-.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/4c3a30450f.O2FMFpaH.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/5931688b89.DeVWcY1c.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/73a7b22667.CZ2SD3GA.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/849e0b4269.DPVxUNFe.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/a7af696363x0818985d.B2Glxc6l.css"];
      var fontPreconnectUrls = [];
      var fontPrefetchUrls = [];
      var imgPrefetchUrls = ["https://cdn.shopify.com/s/files/1/0657/6717/8435/files/logo_9d39a7c6-2d98-408a-8a90-f05f91fea227_x320.png?v=1748598788"];

      function preconnect(url, callback) {
        var link = document.createElement('link');
        link.rel = 'dns-prefetch preconnect';
        link.href = url;
        link.crossOrigin = '';
        link.onload = link.onerror = callback;
        document.head.appendChild(link);
      }

      function preconnectAssets() {
        var resources = preconnectOrigins.concat(fontPreconnectUrls);
        var index = 0;
        (function next() {
          var res = resources[index++];
          if (res) preconnect(res, next);
        })();
      }

      function prefetch(url, as, callback) {
        var link = document.createElement('link');
        if (link.relList.supports('prefetch')) {
          link.rel = 'prefetch';
          link.fetchPriority = 'low';
          link.as = as;
          if (as === 'font') link.type = 'font/woff2';
          link.href = url;
          link.crossOrigin = '';
          link.onload = link.onerror = callback;
          document.head.appendChild(link);
        } else {
          var xhr = new XMLHttpRequest();
          xhr.open('GET', url, true);
          xhr.onloadend = callback;
          xhr.send();
        }
      }

      function prefetchAssets() {
        var resources = [].concat(
          scripts.map(function(url) { return [url, 'script']; }),
          styles.map(function(url) { return [url, 'style']; }),
          fontPrefetchUrls.map(function(url) { return [url, 'font']; }),
          imgPrefetchUrls.map(function(url) { return [url, 'image']; })
        );
        var index = 0;
        function run() {
          var res = resources[index++];
          if (res) prefetch(res[0], res[1], next);
        }
        var next = (self.requestIdleCallback || setTimeout).bind(self, run);
        next();
      }

      function onLoaded() {
        try {
          if (parseFloat(navigator.connection.effectiveType) > 2 && !navigator.connection.saveData) {
            preconnectAssets();
            prefetchAssets();
          }
        } catch (e) {}
      }

      if (document.readyState === 'complete') {
        onLoaded();
      } else {
        addEventListener('load', onLoaded);
      }
    })();
  