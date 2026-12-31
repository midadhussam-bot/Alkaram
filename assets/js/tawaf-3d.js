/* مشهد تعليمي مبسّط (ليس محاكاة معمارية). إن تعذّر تشغيله يبقى مخطط SVG. */
(function(){
const view=document.getElementById('view');let ui,loading,lap=1,theta=.5,phi=.9,dist=430,draw;
function load(){return loading||(loading=new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)}))}
function build(){
 const T=THREE,r=new T.WebGLRenderer({antialias:true});r.setPixelRatio(Math.min(devicePixelRatio,1.5));r.outputEncoding=T.sRGBEncoding;
 const scene=new T.Scene();scene.background=new T.Color(0x0b3b2e);
 const cam=new T.PerspectiveCamera(45,1,1,2000),sun=new T.DirectionalLight(0xfff1d6,.9);sun.position.set(100,250,150);scene.add(sun,new T.HemisphereLight(0xffffff,0x26483c,.7));
 const add=(g,c,x,y,z)=>{const m=new T.Mesh(g,new T.MeshStandardMaterial({color:c,roughness:.75}));m.position.set(x,y,z);scene.add(m);return m};
 add(new T.CylinderGeometry(175,175,4,64),0xe9e2d0,0,-2,0);
 add(new T.BoxGeometry(90,105,90),0x151515,0,52,0);add(new T.BoxGeometry(92,9,92),0xbd9d5f,0,78,0);
 add(new T.TorusGeometry(40,5,8,32,Math.PI),0xffffff,0,6,-47).rotation.x=-Math.PI/2;
 add(new T.SphereGeometry(8,16,16),0xbd9d5f,47,35,47);
 function label(t,x,y,z){const c=document.createElement('canvas');c.width=256;c.height=64;const g=c.getContext('2d');g.fillStyle='#07261e';g.fillRect(0,0,256,64);g.fillStyle='#f6f0e2';g.font='bold 32px sans-serif';g.textAlign='center';g.direction='rtl';g.fillText(t,128,43);const s=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c),depthTest:false}));s.position.set(x,y,z);s.scale.set(64,16,1);scene.add(s)}
 label('الحجر الأسود',75,35,75);label('الركن اليماني',-70,35,70);label('الحِجر',0,30,-85);label('الكعبة',0,125,0);
 const pts=[[105,105],[105,-105],[-105,-105],[-105,105],[105,105]].map(p=>new T.Vector3(p[0],4,p[1])),path=new T.CurvePath();
 for(let i=0;i<4;i++)path.add(new T.LineCurve3(pts[i],pts[i+1]));
 add(new T.TubeGeometry(path,200,2,6),0xbd9d5f,0,0,0);
 const walker=add(new T.SphereGeometry(7,16,16),0xffffff,105,8,105);
 const box=document.createElement('div');box.innerHTML='<p><small>اسحب للتدوير. مشهد تعليمي مبسّط غير مرسوم بمقياس.</small></p>';box.prepend(r.domElement);
 const el=r.domElement;el.style.cssText='width:100%;border-radius:1rem;touch-action:none;display:block';el.setAttribute('aria-label','مشهد ثلاثي الأبعاد لمسار الطواف');el.tabIndex=0;
 let drag,seen=true,start=performance.now();const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
 el.onpointerdown=e=>{drag=[e.clientX,e.clientY];el.setPointerCapture(e.pointerId)};el.onpointerup=el.onpointercancel=()=>drag=null;
 el.onpointermove=e=>{if(!drag)return;theta-=(e.clientX-drag[0])*.008;phi=Math.min(1.4,Math.max(.1,phi-(e.clientY-drag[1])*.006));drag=[e.clientX,e.clientY];draw()};
 el.onkeydown=e=>{const k={ArrowLeft:-.2,ArrowRight:.2}[e.key];if(k){theta+=k;draw();e.preventDefault()}};
 draw=()=>{const w=box.clientWidth;if(!w)return;r.setSize(w,w,false);cam.position.set(dist*Math.sin(phi)*Math.sin(theta),dist*Math.cos(phi),dist*Math.sin(phi)*Math.cos(theta));cam.lookAt(0,20,0);r.render(scene,cam)};
 new IntersectionObserver(a=>seen=a[0].isIntersecting).observe(el);
 (function tick(t){requestAnimationFrame(tick);if(!seen||!el.isConnected||document.hidden)return;if(!still){const p=path.getPointAt(((t-start)/9000%1+1)%1);walker.position.set(p.x,9,p.z)}draw()})(start);
 return box;
}
function mount(){
 const svg=view.querySelector('svg');if(!svg||!svg.textContent.includes('الحِجر'))return;
 const n=+view.querySelector('[data-lap][aria-pressed=true]').dataset.lap;
 load().then(()=>{if(!svg.isConnected)return;ui=ui||build();svg.style.display='none';svg.after(ui);lap=n;draw()}).catch(()=>{});
}
new MutationObserver(m=>{if(m.some(x=>x.target===view))mount()}).observe(view,{childList:true});
document.addEventListener('click',e=>{const z=e.target.dataset.zoom;if(z&&draw){dist=430/+z;draw()}});
mount();
})();
