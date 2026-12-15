// zeigt den deutschen Text bei Deutsch, sonst den englischen
(function(){var l=(new URLSearchParams(location.search).get('lang')||navigator.language||'en').slice(0,2);var k=l==='de'?'de':'en';document.documentElement.lang=k;document.documentElement.classList.add('js');document.querySelectorAll('.lang').forEach(function(e){e.classList.toggle('on',e.dataset.l===k)})})();
