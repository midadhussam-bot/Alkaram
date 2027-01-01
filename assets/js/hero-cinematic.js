(function(){
const intro=document.querySelector('.intro');
if(intro){let seen;try{seen=sessionStorage.getItem('intro');sessionStorage.setItem('intro','1')}catch(e){}
 const end=()=>intro.remove();if(seen)end();else{intro.querySelector('button').onclick=end;setTimeout(end,3000)}}
const hero=document.querySelector('.cine');
if(hero&&!matchMedia('(prefers-reduced-motion:reduce)').matches)addEventListener('scroll',()=>{if(scrollY<innerHeight*1.2)hero.style.setProperty('--shift',scrollY*.25+'px')},{passive:true});
})();
