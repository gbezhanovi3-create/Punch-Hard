const wait=ms=>new Promise(r=>setTimeout(r,ms)),get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
P.hook=[...P.hit];P.hook.splice(14,4,.3,1.6,.75,1.62);P.upper=[...P.hit];P.upper.splice(14,4,.3,1.25,.66,1.85);
let kind='hit',zoom=0,cheer=0,players=1,turn=0,res=[],total=get('total',0),glove=get('glove',0),top10=get('top',[]);
// ნეონი და მაყურებლები
const neon=(c,w,h,x,y)=>add(box(w,h,.03),new THREE.MeshBasicMaterial({color:c}),x,y,-.82);
neon('#ff2bd6',3,.04,-.9,2.95);neon('#27e0ff',.04,2.2,-2.4,1.85);neon('#27e0ff',.04,2.2,.6,1.85);
const sc=document.createElement('canvas');sc.width=512;sc.height=96;const g=sc.getContext('2d');g.font='900 64px sans-serif';g.textAlign='center';g.shadowColor='#ff2bd6';g.shadowBlur=18;g.fillStyle='#fff';g.fillText('PUNCH HARD',256,70);
add(new THREE.PlaneGeometry(1.2,.23),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(sc),transparent:true}),-.25,2.78,-.8);
const fans=[];for(let i=0;i<11;i++){const f=new THREE.Group();f.position.set(-2.5+i*.3,0,-.65+(i%2)*.15);S.add(f);const c='hsl('+i*67%360+',55%,45%)';add(new THREE.CylinderGeometry(.09,.12,.7),c,0,.35,0,f);add(ball(.1),'#d8a47f',0,.82,0,f);fans.push(f)}
// ხელთათმანები
const G=[['#d9293c',0,'წითელი'],['#2563eb',2000,'ლურჯი'],['#16a34a',5000,'მწვანე'],['#ffc83d',10000,'ოქროს']];
if(!G[glove]||total<G[glove][1])glove=0;
const gm=pbr(G[glove][0],.1,.34),lace=pbr('#f1ead8',0,.7),cuff=pbr('#17171c',0,.6);
function makeGlove(){const o=new THREE.Group();S.add(o);
 add(ball(.092),gm,0,.075,0,o).scale.set(1,1.18,.9);add(ball(.042),gm,.062,.045,.035,o).scale.set(1,1.5,1);
 add(new THREE.CylinderGeometry(.062,.052,.11,20),cuff,0,-.045,0,o);
 for(const y of[-.015,-.07])add(new THREE.TorusGeometry(.06,.008,8,24),y<-.05?gm:lace,0,y,0,o).rotation.x=Math.PI/2;return o}
const hands=['R','L'].map(n=>[n,makeGlove(),blob(0,0,.34,.22,.5)]);
// ნაპერწკლები
const sparks=[];for(let i=0;i<40;i++){const m=add(box(.05,.05,.05),new THREE.MeshBasicMaterial({color:i%2?'#ffc83d':'#ff5a36'}),0,-5,0);sparks.push({m,v:V(0,0,0),t:0})}
const flash=document.createElement('div');flash.style.cssText='position:absolute;inset:0;background:#fff;opacity:0;pointer-events:none;transition:opacity .25s';ring.append(flash);
const oldBody=body;body=function(){
 oldBody();
 if(man)for(const[n,m,sh]of hands){const h=man.bones['hand'+n];h.getWorldPosition(m.position);const d=m.position.clone().sub(man.bones['foreArm'+n].getWorldPosition(V(0,0,0))).normalize();m.quaternion.setFromUnitVectors(up,d);
  const f=man.bones['foot'+n].getWorldPosition(V(0,0,0));sh.position.set(f.x+.05,.006,f.z);sh.material.opacity=Math.max(0,.65-lift)}
 for(const s of sparks)if(s.t>0){s.t--;s.v.y-=.004;s.m.position.add(s.v);if(!s.t)s.m.position.y=-5}
 fans.forEach((f,i)=>f.position.y=cheer>0?Math.abs(Math.sin(performance.now()/90+i))*.18:Math.sin(performance.now()/500+i)*.015);
 cheer--;zoom*=.93;cam.position.lerp(look,zoom);
};
function noise(d,v){try{const n=ac.sampleRate*d|0,b=ac.createBuffer(1,n,ac.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/n);const s=ac.createBufferSource(),f=ac.createBiquadFilter(),q=ac.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=900;q.gain.value=v;s.connect(f).connect(q).connect(ac.destination);s.start()}catch(e){}}
window.impact=async()=>{
 zoom=.16;flash.style.transition='none';flash.style.opacity=.7;
 sparks.forEach(s=>{s.t=25+Math.random()*15|0;s.m.position.set(.45,kind==='upper'?1.75:1.5,.1);s.v.set((Math.random()-.6)*.1,(Math.random()-.3)*.1,(Math.random()-.5)*.1)});
 beep(45,.5,'sine',.9);noise(.12,1.5);
 await wait(130);flash.style.transition='opacity .25s';flash.style.opacity=0;
};
window.setKind=(dx,dy)=>{if(pick==='boy')return kind='kick';kind=Math.abs(dx)>Math.abs(dy)*.45?'hook':dy>ring.clientHeight*.45?'upper':'hit';return kind};
// ღილაკები
const bar=document.createElement('div');bar.style.cssText='display:flex;gap:6px;padding:6px 6px 0;flex-wrap:wrap;justify-content:center';document.body.insertBefore(bar,$('pick'));
const mk=f=>{const b=document.createElement('button');b.style.cssText='font-size:14px;padding:8px 12px;margin:0;box-shadow:none;background:#2c2f5e;color:#fff6e3';b.onpointerdown=e=>e.stopPropagation();b.onclick=()=>{if(state==='idle')f()};bar.append(b);return b};
const pb=mk(()=>{players=players%4+1;turn=0;res=[];label()}),gb=mk(()=>{do glove=(glove+1)%G.length;while(total<G[glove][1]);put('glove',glove);gm.color.set(G[glove][0]);label()}),tb=mk(()=>{const n=G.find(x=>x[1]>total);$('msg').style.whiteSpace='pre-line';$('msg').textContent='ტოპ 10\n'+(top10.map((s,i)=>i+1+'. '+s).join('\n')||'ჯერ ცარიელია')+'\n\nჯამი: '+total+(n?'\n'+n[2]+' ხელთათმანი: '+n[1]:'')});
function label(){pb.textContent='👥 '+players;gb.textContent='🥊 '+G[glove][2];tb.textContent='🏆';if(players>1&&state==='idle'){$('msg').textContent='მოთამაშე '+(turn+1)+'-ის რიგია';$('start').textContent='დაწყება'}}
label();
const oldDone=done;done=function(s){
 oldDone(s);
 const before=total;total+=s;put('total',total);top10=[...top10,s].sort((a,b)=>b-a).slice(0,10);put('top',top10);
 if(s>550){cheer=150;noise(1.6,.6)}
 let m=$('msg').textContent;const u=G.find(x=>x[1]>before&&x[1]<=total);if(u)m+=' 🔓 '+u[2]+' ხელთათმანი!';
 m=({hit:'პირდაპირი',hook:'ჰუკი',upper:'აპერკოტი',kick:'ტრიალა ფეხი'})[kind]+': '+m;
 if(players>1){res[turn]=s;turn++;
  if(turn<players)m+=' შემდეგი: მოთამაშე '+(turn+1);
  else{const best=Math.max(...res);m='🏆 გაიმარჯვა: მოთამაშე '+res.map((v,i)=>v===best?i+1:0).filter(Boolean).join(', ')+' ('+best+')';turn=0;res=[]}
  $('start').textContent='შემდეგი დარტყმა'}
 $('msg').textContent=m;
};
// მეგობარი სხვა ტელეფონიდან
const vs=document.createElement('div');vs.style.cssText='font-size:15px;padding:4px 8px;text-align:center';document.body.insertBefore(vs,$('pick'));
let peer,conn,mine=null,theirs=null,wins=[0,0];
const say=t=>vs.textContent=t;
function round(){
 if(!conn)return;
 if(mine!==null&&theirs!==null){if(mine>theirs)wins[0]++;else if(theirs>mine)wins[1]++;
  say((mine>theirs?'🏆 მოიგე! ':mine<theirs?'წააგე. ':'ფრე! ')+mine+' : '+theirs+'  (ანგარიში '+wins.join(' : ')+')');mine=theirs=null}
 else say(mine!==null?'შენ: '+mine+'. ელოდე მეგობარს…':theirs!==null?'მეგობარი: '+theirs+'. შენი ჯერია!':'✅ მეგობარი შემოვიდა. დაარტყით!');
}
function link(c){
 if(conn&&conn.open){c.on('open',()=>c.close());return}
 conn=c;players=1;turn=0;res=[];label();pb.hidden=true;
 c.on('open',round);
 c.on('data',d=>{if(d&&Number.isFinite(d.s)){theirs=Math.max(0,Math.min(999,Math.round(d.s)));round()}});
 c.on('close',()=>{conn=null;mine=theirs=null;pb.hidden=false;say('მეგობარი გავიდა.')});
}
function start(room){
 say('უკავშირდება…');
 peer=new Peer(window.PEER_OPTS);
 peer.on('error',e=>{console.log('PEERERR',e.type,e.message);say('კავშირი ვერ მოხერხდა. სცადე თავიდან.');peer.destroy();peer=null;conn=null;pb.hidden=false});
 peer.on('connection',link);
 peer.on('open',id=>{if(room)link(peer.connect(room,{reliable:true}));else invite(id)});
}
async function invite(id){
 const url=location.origin+location.pathname+'?room='+id;
 say('გაუგზავნე ბმული მეგობარს და ნუ დახურავ თამაშს.');
 try{await navigator.share({title:'Punch Hard',text:'მეთამაშე!',url})}catch(e){try{await navigator.clipboard.writeText(url);say('ბმული დაკოპირდა, გაუგზავნე მეგობარს.')}catch(e2){say(url)}}
}
mk(()=>{if(conn)return;peer&&peer.open?invite(peer.id):peer||start()}).textContent='📨 მოწვევა';
const prevDone=done;done=function(s){prevDone(s);if(conn&&conn.open){conn.send({s});mine=s;round()}};
const room=new URLSearchParams(location.search).get('room');if(room)start(room);
ring.style.overflow='hidden';new ResizeObserver(resize).observe(ring);
