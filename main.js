
(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],menu=$('.menu-toggle'),nav=$('.main-nav');
menu?.addEventListener('click',()=>{let o=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(o))});
$$('.dropdown-toggle').forEach(b=>b.addEventListener('click',()=>{let d=b.closest('.dropdown'),o=d.classList.toggle('open');b.setAttribute('aria-expanded',String(o))}));
const theme=$('#themeToggle');if(localStorage.getItem('jmd-theme')==='dark')document.body.classList.add('dark-mode');theme?.addEventListener('click',()=>{document.body.classList.toggle('dark-mode');localStorage.setItem('jmd-theme',document.body.classList.contains('dark-mode')?'dark':'light')});
const panel=$('#searchPanel'),toggle=$('#searchToggle'),input=$('#siteSearch'),results=$('#searchResults');toggle?.addEventListener('click',()=>{panel.hidden=!panel.hidden;if(!panel.hidden)input.focus()});
input?.addEventListener('input',()=>{results.innerHTML='';let q=input.value.toLowerCase();if(!q)return;$$('.main-nav a').filter(a=>a.textContent.toLowerCase().includes(q)).slice(0,10).forEach(a=>{let x=document.createElement('a');x.href=a.href;x.textContent=a.textContent;results.append(x)})});
const top=$('.back-top');window.addEventListener('scroll',()=>top?.classList.toggle('visible',scrollY>300),{passive:true});const y=$('#year');if(y)y.textContent=new Date().getFullYear();
const current=location.pathname.split('/').pop()||'index.html';$$('.main-nav a').forEach(a=>{if(a.getAttribute('href')===current)a.classList.add('active')});
$$('.main-nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false')}));
})();
