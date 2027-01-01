{
const rooms={'hospital-cord':{b:[41,72,33,13],en:'Hospital: cord',zh:'病房：電線'},'hospital-puddle':{b:[49,75,18,16],en:'Hospital: puddle',zh:'病房：積水'},'warehouse':{b:[37,60,34,25],en:'Warehouse: cable',zh:'倉庫：電線'},'garage':{b:[55,69,18,16],en:'Garage: oil',zh:'停車場：油漬'},'home':{b:[49,61,26,24],en:'Home: lamp cord',zh:'家裡：檯燈線'}};
const modes={noisy:['Before','清之前'],plain:['Ordinary AI','普通 AI'],careful:['My careful version','我的小心版']};
const $=s=>document.querySelector(s);let room='hospital-cord',mode='plain',ring=false;
const btn=(k,en,zh)=>`<button type="button" data-k="${k}"><span class="en">${en}</span><span class="tc" lang="zh-Hant">${zh}</span></button>`;
$('#rooms').innerHTML=Object.entries(rooms).map(([k,r])=>btn(k,r.en,r.zh)).join('');
$('#modes').innerHTML=Object.entries(modes).map(([k,m])=>btn(k,...m)).join('');
const draw=()=>{const r=rooms[room],i=$('#img');i.src=`img/${room}-${mode}.jpg`;
 i.alt=`Drawn room. ${r.en} on the floor. View: ${modes[mode][0].toLowerCase()}`;
 const g=$('#ring');['left','top','width','height'].forEach((p,n)=>g.style[p]=r.b[n]+'%');g.classList.toggle('on',ring);
 document.querySelectorAll('#rooms button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===room));
 document.querySelectorAll('#modes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===mode));
 $('#where').setAttribute('aria-pressed',ring)};
$('#rooms').onclick=e=>{const b=e.target.closest('button');if(b){room=b.dataset.k;ring=false;draw()}};
$('#modes').onclick=e=>{const b=e.target.closest('button');if(b){mode=b.dataset.k;draw()}};
$('#where').onclick=()=>{ring=!ring;draw()};
const lang=z=>{document.body.classList.toggle('zh',z);document.documentElement.lang=z?'zh-Hant':'en';$('#lang').textContent=z?'English':'繁體中文'};
$('#lang').onclick=()=>lang(!document.body.classList.contains('zh'));
lang((navigator.language||'').startsWith('zh'));draw();
for(const r in rooms)for(const m in modes)new Image().src=`img/${r}-${m}.jpg`;
}
