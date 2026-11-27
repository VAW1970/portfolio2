(function(){
  var e = document.documentElement;
  var t = localStorage.getItem('theme');
  var m = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (t === 'dark' || (!t && m)) {
    e.setAttribute('data-he-theme', 'dark');
    e.style.colorScheme = 'dark';
  }
})();
