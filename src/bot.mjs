import * as E from './engine.js';import {CLS,SK,LEARN} from './data.js';
const skill={dice:[0,0,0],poor:[.08,.12,.3],avg:[.18,.27,.3],good:[.4,.35,.17]};// parry, clean dodge, graze
const T={};export function play(cls,sk,seed,o={}){let rs=seed*7919+13;const r=()=>{rs=(rs*1103515245+12345)&0x7fffffff;return rs/0x7fffffff};
 const n=o.n||1,ps=[...Array(n)].map((_,i)=>E.makeHero({id:'p'+i,name:'P'+i,cls:n>1?['knight','witch','thief','brute','waker'][i]:cls}));const S=E.newWorld(ps[0],seed,o.diff||'tough');for(let i=1;i<n;i++)E.step(S,{t:'join',who:ps[i].id,hero:ps[i]});
 const st={land:[...Array(6)].map(()=>({deaths:0,lordTries:0,lordWin:0,fights:0,turns:0,lv:0,up:0,hpLeft:0})),inputs:0};let stuck=0,lost=0;
 for(let g=0;g<60000;g++){if(S.phase=='end'||st.land[Math.min(5,S.land)].deaths>40)break;const L=st.land[S.land];let a;const me=S.party.find(p=>S.votes[p.id]==null)||S.party[0];
  if(S.phase=='fire'){for(const P of S.party){for(;;){const i=E.learnable(P);if(i<0)break;E.step(S,{t:'learn',who:P.id,k:LEARN[P.cls][i][r()<.5?0:1]})}
     const best=P.bag.map((w,i)=>[w.b+w.up*1.4,i]).sort((a,b)=>b[0]-a[0])[0];if(best&&best[0]>P.w.b+P.w.up*1.4)E.step(S,{t:'equip',who:P.id,i:best[1]});
     while(E.step(S,{t:'up',who:P.id}));const gr=CLS[P.cls].grow;while(E.step(S,{t:'level',who:P.id,k:r()<.5?gr[0]:r()<.7?'vig':gr[2]}));}
    a=E.company(S).length?{t:'talk',who:me.id,id:E.company(S)[0].id}:S.step==12&&S.back&&L.lordTries>2?{t:'walk',who:S.host}:{t:'vote',who:me.id,i:0};L.lv=S.party[0].lv;L.up=S.party[0].w.up}
  else if(S.phase=='path'){const hp=me.hp/E.maxHp(S,me);const sc=S.paths.map(p=>({lord:9,ember:hp<.7?6:1,tale:6,event:3+r()*2,trader:2,fight:hp>.6?4-(p.sk||1)+r()*3:0,elite:hp>.8?r()*4.5:0,odd:r()*3}[p.k]));a={t:'vote',who:me.id,i:sc.indexOf(Math.max(...sc))};}
  else if(S.phase=='event'){a={t:'vote',who:me.id,i:0};if(['event','tale','place'].includes(S.ev.kind)&&S.ev.out==null){const ch=E.evText(S).ch;const v=ch.map(c=>c[1]?E.check(S,me,c[1])-c[2]+12+r()*3:2+r()*4);a.i=v.indexOf(Math.max(...v))}
    if(S.ev.kind=='trader'&&S.ev.out==null&&me.gl>S.ev.it[2].c)E.step(S,{t:'buy',who:me.id,i:2})}
  else if(S.phase=='fight'){const F=S.fight;if(F.await){const id=F.await.tg.find(i=>!F.await.got[i]);const f=F.foes[+F.await.f.slice(1)],m=E.move(S,f),q=skill[sk];
     a={t:'def',who:id,q:m.b.map(()=>{if(sk=='dice')return'r';const x=r();return m.heavy?(x<q[0]+q[1]?'d':x<q[0]+q[1]+q[2]?'g':'x'):x<q[0]?'p':x<q[0]+q[1]?'d':x<q[0]+q[1]+q[2]?'g':'x'})}}
    else{const id=F.order[F.i],P=S.party.find(p=>p.id==id),live=F.foes.map((f,i)=>i).filter(i=>F.foes[i].hp>0).sort((a,b)=>F.foes[a].hp-F.foes[b].hp),t='f'+live[0];L.turns++;
     const down=S.party.find(p=>p.hp<=0),hp=P.hp/E.maxHp(S,P),heavy=F.foes.some(f=>f.hp>0&&E.move(S,f).heavy);let c=[];
     if(down&&P.f.s>=2)a={t:'help',who:id,to:down.id};else if(hp<.45&&P.sips&&P.f.s)a={t:'sip',who:id};
     else{const us=P.sk.filter(k=>SK[k].c<=P.f.s&&!(SK[k].once&&P.f.used[k]));const atk=us.filter(k=>SK[k].w||SK[k].dc||SK[k].palhit).map(k=>{const s=SK[k],x=E.skRange(S,P,s),xx=x||[0,0];let v=(xx[0]+xx[1])/2*(s.hits||1)*(s.tg=='foes'?live.length:1)+(s.p||0)*.35+(s.bleed||0)*1.5+(s.burn||0)*2;v*=1+(s.spend||0)*P.f.ed;if(s.burstpal)v*=.6+.45*P.f.pal;if(s.edge)v+=5;if(s.palhit)v=P.f.pal*7;return[v/s.c,k]}).sort((a,b)=>b[0]-a[0]);
       const sup=us.filter(k=>['ward'].some(z=>SK[k][z]))[0];const pl=us.find(k=>SK[k].pal&&P.f.pal<2||SK[k].trap&&P.f.tr<1);if(pl&&r()<.85)a={t:'use',who:id,k:pl};else if(sup&&P.f.w<=0&&P.f.s>=2&&r()<.6)a={t:'use',who:id,k:sup};else if(us.includes('mend')&&hp<.5)a={t:'use',who:id,k:'mend',to:id};else if(atk.length&&r()<.93)a={t:'use',who:id,k:atk[r()<.8?0:Math.floor(r()*atk.length)][1],to:t};else a={t:'end',who:id}}}}
  else if(S.phase=='dead'){L.deaths++;if(S.step>12||S.fight.kind=='lord')lost=1;a={t:'vote',who:me.id,i:0}}
  else a={t:'vote',who:me.id,i:0};
  const ph=S.phase,ld=S.land;const ev=E.step(S,a);st.inputs++;if(!ev){if(++stuck>30)throw Error('stuck '+JSON.stringify(a)+S.phase+JSON.stringify(S.fight));if(S.phase=='fight'&&!S.fight.await)E.step(S,{t:'end',who:S.fight.order[S.fight.i]})}else stuck=0;
  if(ev)for(const x of ev){T[x.e]=(T[x.e]||0)+1;if(x.e=='fight'){L.fights++;if(x.kind=='lord')L.lordTries++}if(x.e=='won'&&x.kind=='lord')L.lordWin++,lost=0;if(x.e=='won'&&x.kind!='lord')L.hpLeft+=S.party[0].hp/E.maxHp(S,S.party[0])}}
 return{S,st}}
if(process.argv[1].endsWith('bot.mjs')){const N=+process.argv[2]||60;const cs=[['knight'],['brute'],['thief'],['witch'],['duelist'],['fletcher'],['waker'],['knight',2],['knight',3],['knight',5]];
 for(const sk of(process.argv[3]||'avg').split(','))for(const[c,n]of cs){const A=[...Array(6)].map(()=>({d:0,t:0,w:0,f:0,tu:0,lv:0,up:0,h:0,c:0}));let fin=0,inp=0;for(let i=0;i<N;i++){const{S,st}=play(c,sk,1000+i,{n,diff:process.argv[4]});if(S.phase=='end')fin++;inp+=st.inputs;st.land.forEach((l,j)=>{const a=A[j];if(l.fights){a.c++;a.d+=l.deaths;a.t+=l.lordTries;a.w+=l.lordWin;a.f+=l.fights;a.tu+=l.turns;a.lv+=l.lv;a.up+=l.up;a.h+=l.hpLeft/Math.max(1,l.fights-l.lordTries)}})}
  console.log(sk.padEnd(5),(n?n+'p':c).padEnd(7),'end',(fin/N*100|0)+'%','inputs',inp/N|0,'|',A.map(a=>`d${(a.d/a.c).toFixed(1)} L${(a.w/a.t*100|0)}% f${(a.f/a.c).toFixed(0)} lv${(a.lv/a.c).toFixed(0)}+${(a.up/a.c).toFixed(0)} hp${(a.h/a.c*100|0)}`).join(' | '))}if(process.argv[5])console.log(T)}
