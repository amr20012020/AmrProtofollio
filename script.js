(function(){
var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var els=document.querySelectorAll('section h2,.card,.case,.steps li,.msg,.timeline li,.edu li,.langs,.contact p,.contact .cta');
els.forEach(function(e,i){e.classList.add('reveal');e.style.setProperty('--rd',(i%4)*0.08+'s')});
function count(b){var n=+b.dataset.count,s=b.dataset.suffix||'',t0=null;
 function step(t){if(!t0)t0=t;var p=Math.min((t-t0)/1200,1),v=Math.round(n*(1-Math.pow(1-p,3)));b.textContent=v+s;if(p<1)requestAnimationFrame(step)}
 requestAnimationFrame(step)}
if(reduce||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return}
var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12});
els.forEach(function(e){io.observe(e)});
document.querySelectorAll('[data-count]').forEach(count);
})();

(function(){
var root=document.documentElement,btn=document.getElementById('theme');
function apply(m){if(m==='dark')root.setAttribute('data-theme','dark');else root.removeAttribute('data-theme');if(btn)btn.textContent=m==='dark'?'\u2600':'\u263e'}
var saved=null;try{saved=localStorage.getItem('theme')}catch(e){}
apply(saved||(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
if(btn)btn.addEventListener('click',function(){var m=root.getAttribute('data-theme')==='dark'?'light':'dark';apply(m);try{localStorage.setItem('theme',m)}catch(e){}});
var c=document.getElementById('copy');
if(c)c.addEventListener('click',function(){var e=c.dataset.email,o=c.textContent;
 function done(){c.textContent='Copied \u2713';setTimeout(function(){c.textContent=o},1800)}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(e).then(done,function(){window.location.href='mailto:'+e});else window.location.href='mailto:'+e});
var links=document.querySelectorAll('.nav nav a[href^="#"]:not(.btn)');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){links.forEach(function(l){l.classList.toggle('active',l.getAttribute('href')==='#'+x.target.id)})}})},{rootMargin:'-40% 0px -55% 0px'});
 ['skills','work','projects','casestudies','process','education'].forEach(function(id){var s=document.getElementById(id);if(s)io.observe(s)})}
})();

(function(){
var box=document.getElementById('visits');
if(!box||location.protocol==='file:'||!window.fetch)return;
var ns='amr-ahmed-qa-portfolio',key='visits',counted=false;
try{counted=sessionStorage.getItem('counted')==='1'}catch(e){}
var url='https://abacus.jasoncameron.dev/'+(counted?'get':'hit')+'/'+ns+'/'+key;
fetch(url).then(function(r){return r.ok?r.json():Promise.reject()}).then(function(d){
 if(typeof d.value==='number'){box.querySelector('b').textContent=d.value.toLocaleString('en-US');box.hidden=false;try{sessionStorage.setItem('counted','1')}catch(e){}}
}).catch(function(){});
})();
