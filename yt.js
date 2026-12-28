// Ролик YouTube грузится только по клику: страница не тяжелеет, без JS остаётся обычная ссылка
document.addEventListener('click',function(e){
  var a=e.target.closest&&e.target.closest('a[data-yt]');
  if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.preventDefault();
  var f=document.createElement('iframe'),d=document.createElement('div');
  d.style.cssText=a.style.cssText;
  f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.yt+'?autoplay=1&rel=0&playsinline=1&hl='+(a.dataset.hl||'en');
  f.title=a.getAttribute('aria-label').replace('▶ ','');
  f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
  f.allowFullscreen=true;
  f.referrerPolicy='strict-origin-when-cross-origin';
  f.style.cssText='position:absolute;inset:0;width:100%;height:100%;border:0';
  d.appendChild(f);a.replaceWith(d);
});
