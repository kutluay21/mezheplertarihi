/* Bilgini ölç: sorular.json içindeki sorularla test. index.html bu dosyayı ilk açılışta yükler. */
let y,$,e,mz,SR=null,T=null,sure=0;
const KEY='mtk-olc',MD={kar:['Karışık','Her seviyeden, rastgele sırayla'],art:['Kolaydan zora','Isınarak başlar, sonda zorlar'],1:['Kolay','Temel bilgiler'],2:['Orta','Alanı takip edenlere'],3:['Zor','Ayrıntıyı bilenlere']},ZR=['','Kolay','Orta','Zor'],HF='ABCD',N=[10,20,40];
const MR=[[0,'Mübtedî'],[40,'Talebe'],[150,'Dânişmend'],[400,'Müderris'],[1000,'Allâme']];
let A={mz:'',md:'kar',n:10,bi:'an'};
const sayi=n=>n.toLocaleString('tr-TR'),kar=a=>{for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* g: görülen soruların sırası, y: yanlışlar, p: puan, d: doğru, c: cevaplanan, s: en uzun seri */
const hf=()=>({g:[],y:[],p:0,d:0,c:0,s:0,...y.oku(KEY)}),yazH=h=>y.yazL(KEY,h);
const ad=s=>s==='karma'?'Genel ve karşılaştırmalı':y.SF.get(s).ad;
const mert=p=>{let i=MR.length-1;while(p<MR[i][0])i--;return{i,ad:MR[i][1],son:MR[i+1]}};
const zg=z=>`<span class="ol-zr" role="img" aria-label="${ZR[z]} soru">${[1,2,3].map(i=>`<svg viewBox="0 0 20 20" class="${i<=z?'do':''}" aria-hidden="true"><path d="M10 1l2.2 3.7 4.2-1.1-1.1 4.2L19 10l-3.7 2.2 1.1 4.2-4.2-1.1L10 19l-2.2-3.7-4.2 1.1 1.1-4.2L1 10l3.7-2.2-1.1-4.2 4.2 1.1z"/></svg>`).join('')}<b>${ZR[z]}</b></span>`;

/* şemse: her soru bir yaprak; doğru cevap yaprağı doldurur */
function gul(n,du=[],si=-1,ek=''){
 const a=360/n,t=Math.tan(Math.PI/n),w=Math.min(64*t*.9,19),w2=Math.min(40*t*.8,9),p=[];
 for(let i=0;i<n;i++)p.push(`<g transform="rotate(${(a*i).toFixed(2)})"><path class="yp ${du[i]===1?'do':du[i]===0?'ya':i===si?'si':''}" style="--i:${i}" d="M0-30L${w.toFixed(1)}-64L0-94L${(-w).toFixed(1)}-64Z"/><path class="ic" d="M0-46L${w2.toFixed(1)}-63L0-80L${(-w2).toFixed(1)}-63Z"/></g>`);
 const m=Math.max(8,n>20?20:n),k=Math.round(m*.375),c=[];for(let i=0;i<m;i++){const r=i*k*2*Math.PI/m;c.push((30*Math.sin(r)).toFixed(1)+' '+(-30*Math.cos(r)).toFixed(1))}
 return `<svg class="ol-gul" viewBox="-100 -100 200 200" aria-hidden="true">${ek}<circle r="97"/><circle r="30"/>${p.join('')}</svg>`}

async function yukle(){if(SR)return;const c=await fetch('sorular.json?s='+y.surum);if(!c.ok)throw 0;const d=await c.json();
 SR=d.Q.map(q=>({id:q[0],mz:d.S[q[1]],z:q[2],m:y.by.get(q[3]),s:q[4],o:q.slice(5,9),k:q[9]})).filter(q=>q.m);SR.S=d.S;SR.by=new Map(SR.map(q=>[q.id,q]))}

/* soru seçimi: önce hiç görülmeyenler; aynı testte aynı makale iki kez gelmez, karışıkta mezhepler dengelenir */
function sec(a){
 const h=hf(),g=new Map(h.g.map((k,i)=>[k,i])),hv=a.yl?h.y.map(k=>SR.by.get(k)).filter(Boolean):SR.filter(q=>(!a.mz||q.mz===a.mz)&&(!(+a.md)||q.z===+a.md));
 if(a.yl)return{l:kar(hv).slice(0,a.n),es:0};
 const n=Math.min(a.n,hv.length),ye=kar(hv.filter(q=>!g.has(q.id))),es=hv.filter(q=>g.has(q.id)).sort((p,q)=>g.get(p.id)-g.get(q.id)),l=[],mk=new Set,km=new Map;
 const ist=+a.md?Array(n).fill(+a.md):[...Array(Math.round(n*.3)).fill(1),...Array(Math.round(n*.25)).fill(3)];while(ist.length<n)ist.push(2);
 const al=(hz,z)=>{let b=-1,bp=1e9;hz.forEach((q,i)=>{const p=(mk.has(q.m)?50:0)+Math.abs(q.z-z)*20+(a.mz?0:(km.get(q.mz)||0)*4);if(p<bp){bp=p;b=i}});if(b<0)return 0;const q=hz.splice(b,1)[0];mk.add(q.m);km.set(q.mz,(km.get(q.mz)||0)+1);l.push(q);return 1};
 let e1=0;for(const z of kar(ist.slice(0,n)))if(!al(ye,z)){/* görülmemiş soru kalmadı: en eski görülenlerden */const q=es.splice(Math.random()*Math.min(es.length,n*2)|0,1)[0];if(q){l.push(q);e1++}}
 kar(l);if(a.md==='art')l.sort((p,q)=>p.z-q.z);return{l,es:e1}}

function basla(a){clearInterval(sure);const{l,es}=sec(a);if(!l.length){y.bildir('Bu seçimde soru yok');return}
 T={a,es,i:0,se:0,es0:0,p:0,bit:0,t0:Date.now(),q:l.map(q=>({q,o:kar([0,1,2,3]),c:-1}))};
 if(a.bi==='im'){T.son=T.t0+l.length*45e3;sure=setInterval(saat,1000)}
 ciz()}
const kalan=()=>Math.max(0,Math.round((T.son-Date.now())/1000)),dk=s=>(s/60|0)+':'+String(s%60).padStart(2,'0');
function saat(){if(!T||T.bit){clearInterval(sure);return}const k=kalan();const s=$('ol-sa');if(s){s.textContent=dk(k);s.classList.toggle('az',k<=30)}if(!k)bitir()}
const isle=(x)=>{/* cevabı deftere işle */const h=hf(),d=x.c===0,ilk=!h.g.includes(x.q.id);h.g=h.g.filter(k=>k!==x.q.id);h.g.push(x.q.id);h.y=h.y.filter(k=>k!==x.q.id);if(!d)h.y.push(x.q.id);h.c++;if(d){h.d++;if(ilk){h.p+=x.q.z;T.p+=x.q.z}T.se++;T.es0=Math.max(T.es0,T.se);h.s=Math.max(h.s,T.se)}else T.se=0;yazH(h)};

/* ---- giriş ---- */
function giris(){
 const h=hf(),gs=new Set(h.g),m=mert(h.p),top=new Map,gr=new Map;for(const q of SR){top.set(q.mz,(top.get(q.mz)||0)+1);if(gs.has(q.id))gr.set(q.mz,(gr.get(q.mz)||0)+1)}
 const mk=new Set(SR.map(q=>q.m)).size,ym=T&&!T.bit&&T.q.some(x=>x.c>=0);
 const krt=(s,a,g,t,r)=>`<label class="ol-mz${s?'':' tm'}"><input type="radio" name="mz" value="${s}"${A.mz===s?' checked':''}><span>${r}<span><b>${e(a)}</b><small>${g?`${sayi(g)} / ${sayi(t)} soru çözüldü`:sayi(t)+' soru'}</small></span></span></label>`;
 const sc=(ad,l)=>l.map(([v,a,b])=>`<label><input type="radio" name="${ad}" value="${v}"${String(A[ad])===String(v)?' checked':''}><span><b>${a}</b>${b?`<small>${b}</small>`:''}</span></label>`).join('');
 mz.innerHTML=`<div class="ol"><section class="ol-bas"><div class="ol-yz"><h1>Bilgini ölç</h1><p>${sayi(SR.length)} soru, ${sayi(mk)} makaleden. Her cevabın altında dayandığı cümle ve makalenin bağlantısı var.</p><div class="ol-dg"><button class="ol-b bz" data-ol="hizli">10 soruyla başla</button>${ym?'<button class="ol-b cz" data-ol="don">Yarım kalan teste dön</button>':'<button class="ol-b cz" data-ol="kur">Testini kur</button>'}</div>
 ${h.c?`<dl class="ol-ms"><div><dt>Mertebe</dt><dd>${m.ad}</dd></div><div><dt>Puan</dt><dd>${sayi(h.p)}</dd></div><div><dt>Doğru</dt><dd>%${Math.round(h.d/h.c*100)}</dd></div><div><dt>En uzun seri</dt><dd>${h.s}</dd></div></dl><p class="ol-sn">${m.son?`${m.son[1]} olmaya ${sayi(m.son[0]-h.p)} puan kaldı.`:'En yüksek mertebedesin.'}</p>`:''}</div>
 <div class="ol-sm">${gul(20)}</div></section>
 <form class="ol-kur" id="ol-kur"><fieldset><legend>Hangi mezhepten?</legend><div class="ol-mzl">${krt('','Karışık',gs.size&&[...gr.values()].reduce((a,b)=>a+b,0),SR.length,`<i class="ol-ar">${gul(10)}</i>`)}${SR.S.map(s=>{const g=s==='karma'?'':y.SF.get(s).gorsel?.[0]?.[0];return krt(s,ad(s),gr.get(s),top.get(s)||0,g?`<i class="ol-ar"><img src="img/k_${g}" alt="" loading="lazy" decoding="async"></i>`:`<i class="ol-ar">${gul(8)}</i>`)}).join('')}</div></fieldset>
 <fieldset><legend>Ne kadar zor olsun?</legend><div class="ol-sc bes">${sc('md',Object.entries(MD).sort((a,b)=>(+a[0]||0)-(+b[0]||0)).map(([k,v])=>[k,...v]))}</div></fieldset>
 <div class="ol-iki"><fieldset><legend>Kaç soru?</legend><div class="ol-sc uc">${sc('n',N.map(n=>[n,n]))}</div></fieldset>
 <fieldset><legend>Cevaplar ne zaman görünsün?</legend><div class="ol-sc">${sc('bi',[['an','Hemen','Her sorudan sonra'],['im','İmtihan gibi','Süreli, cevaplar sonda']])}</div></fieldset></div>
 <div class="ol-alt"><p id="ol-oz" role="status"></p><button class="ol-b sy">Başla</button></div>
 ${h.y.length?`<p class="ol-yl"><span>Yanlış cevapladığın ${sayi(h.y.length)} soru seni bekliyor.</span><button type="button" class="ol-l" data-ol="yanlis">Yanlışlarımı çöz</button></p>`:''}</form>
 <section class="ol-nt"><p>Sorular makalelerin özetlerinden hazırlandı, tam metinlerinden değil. Çözdüğün sorular yalnız bu tarayıcıda tutulur ve bölümdeki sorular bitene kadar yeniden çıkmaz. Hatalı bir soru görürsen yaz: <a href="mailto:mirkutluay35@icloud.com?subject=Bilgini%20%C3%B6l%C3%A7">mirkutluay35@icloud.com</a></p>${h.c?'<button class="ol-l" data-ol="sifir">Geçmişimi sil</button>':''}</section></div>`;
 const oz=()=>{const a=A.mz?ad(A.mz):'Bütün mezhepler',hv=SR.filter(q=>(!A.mz||q.mz===A.mz)&&(!(+A.md)||q.z===+A.md)),n=Math.min(A.n,hv.length);$('ol-oz').innerHTML=`<b>${e(a)}</b> ${MD[A.md][0].toLocaleLowerCase('tr')}, ${n} soru${n<A.n?' (bu seçimde bu kadar var)':''}${A.bi==='im'?', '+dk(n*45)+' süre':''}`};
 const f=$('ol-kur');f.onchange=v=>{const t=v.target;A[t.name]=t.name==='n'?+t.value:t.value;y.yazL(KEY+'-a',A);oz()};f.onsubmit=v=>{v.preventDefault();basla({...A})};oz();mz.scrollTop=0}

/* ---- soru ---- */
const durum=()=>T.q.map(x=>x.c<0?-1:T.a.bi==='im'&&!T.bit?2:x.c===0?1:0);
function kaynak(q){const r=q.m,l=y.link(r);return `<div class="ol-ky">${q.k?`<blockquote dir="auto">${e(q.k)}</blockquote>`:''}<p class="ol-mk"><b dir="auto">${e(y.bas(r))}</b><small>${e(r[7])}, ${e(r[9])}, ${r[8]}. ${e(r[1])}${q.k?', özetten':''}</small></p><div class="ol-dg"><a class="ol-b sy" href="${e(l)}" target="_blank" rel="noopener">Makaleye git</a><button class="ol-b cz" data-ol="kay" data-mk="${r[0]}">${y.kayit.has(r[0])?'Kaydı kaldır':'Makaleyi kaydet'}</button></div></div>`}
function ciz(yon=1){
 if(T.bit)return sonuc();const x=T.q[T.i],im=T.a.bi==='im',n=T.q.length;
 mz.innerHTML=`<div class="ol ol-tst"><aside class="ol-yn"><div class="ol-gk" id="ol-gk">${gul(n,durum().map(v=>v===2?1:v),T.i)}<p><b>${T.i+1}</b><span>/ ${n}</span></p></div><dl><div class="ol-mb"><dt>Soru</dt><dd>${T.i+1}/${n}</dd></div>${im?`<div><dt>Süre</dt><dd id="ol-sa">${dk(kalan())}</dd></div>`:`<div><dt>Seri</dt><dd id="ol-se">${T.se}</dd></div><div><dt>Doğru</dt><dd id="ol-do">${T.q.filter(x=>x.c===0).length}</dd></div>`}</dl><button class="ol-l" data-ol="cik">${im?'İmtihanı bitir':'Testi bitir'}</button></aside>
 <section class="ol-sr" style="--yon:${yon}">${T.es&&!T.i?`<p class="ol-uy">${T.es===n?'Bu bölümdeki bütün soruları çözdün':'Yeni sorular bitti'}. En eski gördüklerinden devam ediyoruz.</p>`:''}<p class="ol-et">${zg(x.q.z)}<span>${e(ad(x.q.mz))}</span></p><h1 id="ol-s" tabindex="-1">${e(x.q.s)}</h1>
 <div class="ol-cv" role="group" aria-labelledby="ol-s">${x.o.map((k,i)=>`<button data-ol="cev" data-k="${k}" style="--i:${i}"${im&&x.c===k?' aria-pressed="true"':''}><i aria-hidden="true">${HF[i]}</i><span>${e(x.q.o[k])}</span></button>`).join('')}</div>
 <div id="ol-ck" aria-live="polite"></div>
 <div class="ol-ilr" id="ol-ilr">${im?`<button class="ol-b cz" data-ol="geri"${T.i?'':' disabled'}>Önceki</button><button class="ol-b sy" data-ol="ileri">${T.i<n-1?'Sonraki':'İmtihanı bitir'}</button>`:''}</div></section></div>`;
 mz.scrollTop=0;if(!im&&x.c>=0)goster(x,0);$('ol-s').focus({preventScroll:true})}
function goster(x,yeni=1){
 const d=x.c===0,s=T.i===T.q.length-1;for(const b of mz.querySelectorAll('.ol-cv button')){const k=+b.dataset.k;b.setAttribute('aria-disabled','true');b.classList.add(k===0?'do':k===x.c?'ya':'so');if(k===0||k===x.c)b.insertAdjacentHTML('beforeend',`<em>${k===0?'Doğru':'Senin cevabın'}</em>`)}
 if(yeni){const p=mz.querySelectorAll('.ol-gul .yp')[T.i];if(p)p.setAttribute('class','yp yn '+(d?'do':'ya'));$('ol-se').textContent=T.se;$('ol-do').textContent=T.q.filter(q=>q.c===0).length;if(d)patla(mz.querySelector('.ol-cv .do i'))}
 const sz=d?(T.se>=3&&yeni?`${T.se} doğru üst üste`:'Doğru bildin'):'Bu kez olmadı';
 $('ol-ck').innerHTML=`<div class="ol-ac ${d?'do':'ya'}"><h2>${sz}</h2>${d?'':`<p>Doğru cevap: <b>${e(x.q.o[0])}</b></p>`}${kaynak(x.q)}</div>`;
 $('ol-ilr').innerHTML=`<button class="ol-b sy" data-ol="ileri">${s?'Sonucu gör':'Sonraki soru'}</button>`;
 if(yeni){const a=$('ol-ck').getBoundingClientRect(),m=mz.getBoundingClientRect();const f=Math.min(a.bottom+84-m.bottom,a.top-m.top-90);if(f>0)mz.scrollBy({top:f,behavior:y.az.matches?'instant':'smooth'});$('ol-ilr').firstChild.focus({preventScroll:true})}}
function patla(b){if(!b||y.az.matches)return;const s=document.createElement('span');s.className='ol-pt';s.innerHTML=Array.from({length:T.se>=3?16:8},(_,i,a)=>`<i style="--a:${i*360/(T.se>=3?16:8)}deg"></i>`).join('');b.append(s);setTimeout(()=>s.remove(),900)}
function cevap(k){const x=T.q[T.i];if(T.a.bi==='im'){x.c=k;for(const b of mz.querySelectorAll('.ol-cv button'))+b.dataset.k===k?b.setAttribute('aria-pressed','true'):b.removeAttribute('aria-pressed');const p=mz.querySelectorAll('.ol-gul .yp')[T.i];p.setAttribute('class','yp yn do');return}
 if(x.c>=0)return;x.c=k;isle(x);goster(x)}
function ileri(){if(T.i<T.q.length-1){T.i++;ciz()}else if(T.a.bi==='im')sor();else bitir()}
function sor(){const b=T.q.filter(x=>x.c<0).length;if(!b)return bitir();const d=document.createElement('dialog');d.className='ol-dl';d.innerHTML=`<h2>${b} soru boş</h2><p>Bitirirsen boş sorular yanlış sayılmaz, puan da getirmez.</p><div class="ol-dg"><button class="ol-b sy">Bitir</button><button class="ol-b cz">Devam et</button></div>`;document.body.append(d);const[t,v]=d.querySelectorAll('button');t.onclick=()=>{d.close();bitir()};v.onclick=()=>d.close();d.onclose=()=>d.remove();d.showModal()}
function bitir(){clearInterval(sure);for(const d of document.querySelectorAll('.ol-dl'))d.close();if(!T||T.bit)return;const cv=T.q.filter(x=>x.c>=0);if(!cv.length){T=null;return giris()}
 if(T.a.bi==='im')for(const x of T.q)if(x.c>=0)isle(x);else T.se=0;else T.q=cv;T.bit=Date.now();if(st0())sonuc()}
const st0=()=>decodeURIComponent(location.hash)==='#bilgini-olc'&&document.body.classList.contains('mz');

/* ---- sonuç ---- */
const SZ=[[0,'Her yanlış, okunacak bir makale demek'],[40,'Temel var, üstüne koymak kolay'],[60,'Konuya hâkimsin'],[80,'Kaynakları okumuş gibisin'],[100,'Tek yanlışın yok']];
function sonuc(){
 const n=T.q.length,d=T.q.filter(x=>x.c===0).length,b=T.q.filter(x=>x.c<0).length,yz=Math.round(d/n*100),h=hf(),m=mert(h.p),ol=mert(h.p-T.p),s=Math.round((Math.min(T.bit,T.son||T.bit)-T.t0)/1000);
 const zl=[1,2,3].map(z=>{const l=T.q.filter(x=>x.q.z===z);return l.length?`<div><dt>${ZR[z]}</dt><dd>${l.filter(x=>x.c===0).length} / ${l.length}</dd></div>`:''}).join('');
 const sat=(x,i)=>`<details class="${x.c===0?'do':x.c<0?'bo':'ya'}"><summary><i aria-hidden="true">${i+1}</i><span><b>${e(x.q.s)}</b><small>${x.c===0?'Doğru':x.c<0?'Boş':'Yanlış'}: ${e(x.q.o[Math.max(0,x.c)])}</small></span></summary><div>${x.c===0?'':`<p>Doğru cevap: <b>${e(x.q.o[0])}</b></p>`}${kaynak(x.q)}</div></details>`;
 mz.innerHTML=`<div class="ol"><section class="ol-bas ol-son"><div class="ol-yz"><h1 tabindex="-1" id="ol-s">${SZ.filter(z=>yz>=z[0]).pop()[1]}</h1><p>${n} sorudan ${d} doğru${b?`, ${b} boş`:''}. Süre ${dk(s)}.${T.p?` Bu testten ${T.p} puan kazandın.`:''}</p>${m.i>ol.i?`<p class="ol-yk">Yeni mertebe: <b>${m.ad}</b></p>`:`<p class="ol-sn">Mertebe: ${m.ad}.${m.son?` ${m.son[1]} olmaya ${sayi(m.son[0]-h.p)} puan kaldı.`:''}</p>`}
 <dl class="ol-ms">${zl}<div><dt>En uzun seri</dt><dd>${T.es0}</dd></div></dl>
 <div class="ol-dg"><button class="ol-b bz" data-ol="yeni">Yeni sorularla devam et</button><button class="ol-b cz" data-ol="ayar">Testi değiştir</button><button class="ol-b cz" data-ol="pay">Sonucu paylaş</button></div></div>
 <div class="ol-sm ol-gk">${gul(n,T.q.map(x=>x.c===0?1:0))}<p><b>${d}</b><span>/ ${n}</span></p></div></section>
 <section class="ol-dk"><h2>Cevaplar ve makaleleri</h2><p>Bir soruya dokun, dayandığı cümle ve makalesi açılsın.</p>${T.q.some(x=>x.c>0)?`<h3>Yanlışların</h3>${T.q.map((x,i)=>x.c>0?sat(x,i):'').join('')}`:''}${b?`<h3>Boş bıraktıkların</h3>${T.q.map((x,i)=>x.c<0?sat(x,i):'').join('')}`:''}${d?`<h3>Doğruların</h3>${T.q.map((x,i)=>x.c===0?sat(x,i):'').join('')}`:''}</section></div>`;
 mz.scrollTop=0;$('ol-s').focus({preventScroll:true})}
function paylas(){const d=T.q.filter(x=>x.c===0).length,u=location.href.split('#')[0]+'#bilgini-olc',t=`Mezhepler Tarihi Kütüphanesi’nde ${T.a.mz?ad(T.a.mz)+' testini çözdüm':'bilgimi ölçtüm'}: ${T.q.length} soruda ${d} doğru. Sen kaç yaparsın?`;
 if(navigator.share)navigator.share({text:t,url:u}).catch(()=>{});else navigator.clipboard.writeText(t+' '+u).then(()=>y.bildir('Sonuç kopyalandı'),()=>y.bildir('Kopyalanamadı'))}

function tik(v){const b=v.target.closest('[data-ol]');if(!b||b.disabled||b.getAttribute('aria-disabled'))return;const k=b.dataset.ol;
 if(k==='cev')cevap(+b.dataset.k);else if(k==='ileri')ileri();else if(k==='geri'){if(T.i){T.i--;ciz(-1)}}
 else if(k==='hizli')basla({mz:'',md:'kar',n:10,bi:'an'});else if(k==='don')ciz();else if(k==='kur')$('ol-kur').scrollIntoView({behavior:y.az.matches?'instant':'smooth'});
 else if(k==='yanlis')basla({...A,yl:1,bi:'an',n:Math.min(20,hf().y.length)});else if(k==='cik')T.a.bi==='im'?sor():bitir();else if(k==='yeni')basla({...T.a,yl:0});else if(k==='ayar'){T=null;giris();$('ol-kur').scrollIntoView()}
 else if(k==='pay')paylas();else if(k==='sifir'){if(b.dataset.emin){yazH({g:[],y:[],p:0,d:0,c:0,s:0});giris();y.bildir('Geçmişin silindi')}else{b.dataset.emin=1;b.textContent='Emin misin? Silmek için yeniden dokun'}}
 else if(k==='kay'){const m=b.dataset.mk,K=y.kayit;K.has(m)?K.delete(m):K.add(m);y.yazL('mtk-kayit',[...K]);b.textContent=K.has(m)?'Kaydı kaldır':'Makaleyi kaydet';y.bildir(K.has(m)?'Kaydedildi':'Kayıt kaldırıldı')}}
function tus(v){if(!T||T.bit||!st0()||v.ctrlKey||v.metaKey||v.altKey||document.querySelector('dialog[open]')||document.body.classList.contains('mnac'))return;const k=v.key.toLowerCase(),i='1234'.includes(k)?+k-1:'abcd'.indexOf(k);if(k.length===1&&i>=0){const b=mz.querySelectorAll('.ol-cv button')[i];if(b&&!b.getAttribute('aria-disabled'))b.click()}
 else if(T.a.bi==='im'&&k==='arrowright')ileri();else if(T.a.bi==='im'&&k==='arrowleft'&&T.i){T.i--;ciz(-1)}}

export async function ac(yr){const ilk=!y;y=yr;$=y.$;e=y.e;mz=$('mz');
 if(ilk){const a=y.oku(KEY+'-a');if(a&&MD[a.md]&&N.includes(a.n)&&(!a.mz||a.mz==='karma'||y.SF.has(a.mz)))A={mz:a.mz||'',md:a.md,n:a.n,bi:a.bi==='im'?'im':'an'};mz.addEventListener('click',tik);addEventListener('keydown',tus)}
 if(!y.by.size)return;/* makaleler henüz yüklenmedi; index.html hazır olunca yeniden çağırır */
 try{await yukle()}catch{if(st0())mz.innerHTML='<div class="ol"><p class="ol-yu">Sorular yüklenemedi. Bağlantını kontrol edip sayfayı yenile.</p></div>';return}
 if(!st0())return;if(T?.bit)sonuc();else if(T&&T.a.bi==='im')ciz();else giris()}
