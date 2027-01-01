{
const rooms={cord:{b:[50,58,21,16],en:'Power cord',zh:'電線'},puddle:{b:[58,71,19,16],en:'Puddle',zh:'積水'},tube:{b:[51,58,19,21],en:'IV tube',zh:'點滴管'}};
const modes={noisy:['Raw, grainy','原本有雜訊'],plain:['Cleaned','清乾淨了'],careful:['Cleaned carefully','小心地清']};
const $=s=>document.querySelector(s);let room='cord',mode='plain',ring=false;
const btn=(k,en,zh)=>`<button type="button" data-k="${k}"><span class="en">${en}</span><span class="tc" lang="zh-Hant">${zh}</span></button>`;
$('#rooms').innerHTML=Object.entries(rooms).map(([k,r])=>btn(k,r.en,r.zh)).join('');
$('#modes').innerHTML=Object.entries(modes).map(([k,m])=>btn(k,...m)).join('');
const draw=()=>{const r=rooms[room],i=$('#img');i.src=`img/${room}-${mode}.jpg`;
 i.alt=`Drawn hospital room, ${r.en.toLowerCase()} on the floor, view: ${modes[mode][0].toLowerCase()}`;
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
