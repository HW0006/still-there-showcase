{
const rooms={'hospital-cord':{b:[41,72,33,13],en:'Hospital: cord',zh:'病房：電線'},'hospital-puddle':{b:[49,75,18,16],en:'Hospital: puddle',zh:'病房：積水'},'warehouse':{b:[37,60,34,25],en:'Warehouse: cable',zh:'倉庫：電線'},'garage':{b:[55,69,18,16],en:'Garage: oil',zh:'停車場：油漬'},'home':{b:[49,61,26,24],en:'Home: lamp cord',zh:'家裡：檯燈線'}};
const modes={noisy:['Before','清之前'],plain:['Ordinary AI','普通 AI'],careful:['My careful version','我的小心版']};
const $=s=>document.querySelector(s);let room='hospital-cord',ring=false;
const btn=(k,en,zh)=>`<button type="button" data-k="${k}"><span class="en">${en}</span><span class="tc" lang="zh-Hant">${zh}</span></button>`;
$('#rooms').innerHTML=Object.entries(rooms).map(([k,r])=>btn(k,r.en,r.zh)).join('');
$('#eyes').innerHTML=Object.entries(modes).map(([k,m])=>`<figure><img data-m="${k}" width="1024" height="768" alt=""><figcaption><span class="en">${m[0]}</span><span class="tc" lang="zh-Hant">${m[1]}</span></figcaption></figure>`).join('');
const draw=()=>{const r=rooms[room],i=$('#img');i.src=`img/${room}-clear.jpg`;i.alt=`A clear drawing of the test room. ${r.en} on the floor`;
 document.querySelectorAll('#eyes img').forEach(e=>{e.src=`img/${room}-${e.dataset.m}.jpg`;e.alt=`${r.en}. ${modes[e.dataset.m][0]}`});
 const g=$('#ring');['left','top','width','height'].forEach((p,n)=>g.style[p]=r.b[n]+'%');g.classList.toggle('on',ring);
 document.querySelectorAll('#rooms button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===room));
 $('#where').setAttribute('aria-pressed',ring)};
$('#rooms').onclick=e=>{const b=e.target.closest('button');if(b){room=b.dataset.k;ring=false;draw()}};
$('#where').onclick=()=>{ring=!ring;draw()};
const lang=z=>{document.body.classList.toggle('zh',z);document.documentElement.lang=z?'zh-Hant':'en';$('#lang').textContent=z?'English':'繁體中文'};
$('#lang').onclick=()=>lang(!document.body.classList.contains('zh'));
lang((navigator.language||'').startsWith('zh'));draw();
for(const r in rooms)for(const m of ['clear',...Object.keys(modes)])new Image().src=`img/${r}-${m}.jpg`;
}
