/* BLOOM-THE-RIZZ image path compatibility fix
   The current repository stores images in /images/ while the existing
   product data still points to /assets/. This safely rewrites those paths
   at runtime without changing product names, prices, or existing images.
*/
(function () {
  'use strict';

  function fixElement(element) {
    if (!element || element.nodeType !== 1) return;

    var src = element.getAttribute('src');
    if (src && src.indexOf('assets/') === 0) {
      element.setAttribute('src', src.replace(/^assets\//, 'images/'));
    }

    var style = element.getAttribute('style');
    if (style && style.indexOf('assets/') !== -1) {
      element.setAttribute('style', style.replace(/assets\//g, 'images/'));
    }

    var descendants = element.querySelectorAll('[src], [style]');
    for (var i = 0; i < descendants.length; i++) {
      var child = descendants[i];
      var childSrc = child.getAttribute('src');
      if (childSrc && childSrc.indexOf('assets/') === 0) {
        child.setAttribute('src', childSrc.replace(/^assets\//, 'images/'));
      }
      var childStyle = child.getAttribute('style');
      if (childStyle && childStyle.indexOf('assets/') !== -1) {
        child.setAttribute('style', childStyle.replace(/assets\//g, 'images/'));
      }
    }
  }

  fixElement(document.documentElement);

  var observer = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      if (mutation.type === 'childList') {
        mutation.addedNodes.forEach(function (node) {
          if (node.nodeType === 1) fixElement(node);
        });
      } else if (mutation.type === 'attributes') {
        fixElement(mutation.target);
      }
    });
  });

  observer.observe(document.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['src', 'style']
  });
})();
