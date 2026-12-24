// The rules. No screens, no clock, no real randomness: the same start and the same inputs always give the same game,
// which is what lets friends play together by sending each other nothing but their choices.
import {STATS,CLS,SK,LEARN,LEARN_AT,TRAITS,CHARMS,FOES,LANDS,EVENTS,FOLK,NAMES,RELIC} from './data.js';
export const FIRES=[0,6,12],LAST=12,MAXST=4;
// The whole balance sheet. hp and at climb by land; co makes room for friends.
export const B={fhp:[1.15,1.2,1.25,1.3,1.35,1.35],fat:[1.7,1.7,1.55,1.42,1.3,1.24],lhp:[1.4,1.5,1.4,1.3,1.2,1.15],lat:[1.98,2.05,1.72,1.47,1.25,1.17],cohp:.85,colh:.95,coat:.13};
export const DIFF={gentle:{n:'Gentle',at:.7,hp:.85},tough:{n:'Tough but fair',at:1,hp:1},grim:{n:'Grim',at:1.22,hp:1.15}};
// ---- dice
export function rnd(S){let t=(S.r=(S.r+0x6D2B79F5)|0);t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}
const die=(S,n)=>1+Math.floor(rnd(S)*n),roll=(S,[n,s])=>{let t=0;for(let i=0;i<n;i++)t+=die(S,s);return t},pick=(S,a)=>a[Math.floor(rnd(S)*a.length)],R=Math.round;
export const mod=v=>Math.floor((v-10)/2),fm=v=>(v-10)/2;
// ---- people
export const need=lv=>28+lv*13+Math.floor(lv*lv*1.1);
const nm=S=>{let n=pick(S,NAMES.a)+pick(S,NAMES.b);return n[0].toUpperCase()+n.slice(1).toLowerCase()};
export function makeWeapon(S,cls,q=0){const c=CLS[cls],tr=pick(S,Object.keys(TRAITS)),t=pick(S,c.types);
 return{n:`${pick(S,NAMES.adj)} ${t}`+(rnd(S)<.5?` of ${pick(S,NAMES.who)}`:''),t:c.types.indexOf(t),d:c.die,b:Math.floor((S.land||0)*1.5+q*1.2+rnd(S)*2)+(tr=='plain'?1:0),up:0,tr}}
export function makeHero(o){const c=CLS[o.cls];return{id:o.id,name:o.name,cls:o.cls,look:o.look||0,lv:1,gl:0,sh:0,st:{...c.st},w:{n:'Traveller\'s '+c.types[0],t:0,d:c.die,b:0,up:0,tr:'plain'},bag:[],ch:[],eq:[],sk:['strike',...c.sk],lr:[0,0,0],sips:3,mx:3,home:0,hp:0,bless:0,curse:0,f:null}}
export function newWorld(hero,seed,diff='tough'){const S={v:2,r:seed|0,host:hero.id,diff,land:0,step:0,fire:0,off:0,phase:'fire',party:[hero],votes:{},names:[],folk:{},seen:[],lore:[],q:null,graves:{},n:0,deaths:0,promise:0,slept:[]};
 LANDS.forEach(l=>S.names.push({place:pick(S,l.n),lord:l.lord.nm||nm(S),ti:pick(S,l.lord.ti)}));hero.hp=maxHp(S,hero);return S}
export const hostOf=S=>S.party.find(p=>p.id==S.host)||S.party[0];
// Friends are brought to the host's level while they visit, up or down. Their real numbers are never touched.
export function eff(S,P){const h=hostOf(S);const o={lv:P.lv,st:P.st,b:Math.min(P.w.b,3+P.lv*.8),up:P.w.up};if(P===h||!h||P.lv==h.lv&&P.w.up==h.w.up)return o;
 const base=CLS[P.cls].st,g=CLS[P.cls].grow,st={...base},want=h.lv-1,have=P.lv-1;let left=want;
 if(have>0)for(const k in base){const a=Math.floor((P.st[k]-base[k])*want/Math.max(have,want>have?have:have));st[k]+=Math.min(a,left);left-=Math.min(a,left)}
 for(let i=0;left>0;i++,left--)st[g[i%5<2?0:i%5<4?1:2]]++;
 return{lv:h.lv,st,b:P.w.b+P.w.up*1.2>h.w.b+h.w.up*1.2?h.w.b:Math.max(P.w.b,h.w.b),up:h.w.up}}
export const has=(P,k)=>P.eq.includes(k);
export const maxHp=(S,P)=>{const e=eff(S,P);return R(12+e.st.vig*1.5+e.lv*1.6+(has(P,'moth')?6:0))};
export const sipHeal=(S,P)=>{const e=eff(S,P);return R(9+e.lv*.9+fm(e.st.hrt)*1.2+(has(P,'spoon')?5:0))};
const GEAR={mig:'glove',gra:'feather',wit:'lens',hrt:'mask'};
export const check=(S,P,st)=>mod(eff(S,P).st[st])+(GEAR[st]&&has(P,GEAR[st])?2:0)+(P.bless?2:0)-(P.curse?2:0);
const wpow=(S,P)=>{const e=eff(S,P),c=CLS[P.cls];return e.b+e.up*1.4+Math.max(0,fm(e.st[c.main])*1.1)};
export const strikeRange=(S,P,k=1)=>{const w=wpow(S,P),d=P.w.d;return[Math.max(1,R((d[0]+w)*k)),R((d[0]*d[1]+w)*k)]};
export const skRange=(S,P,s)=>{const e=eff(S,P);if(s.w)return strikeRange(S,P,s.w);if(!s.dc)return null;const b=fm(e.st[s.m])*1.1+(e.b+e.up*1.4)*.8*(s.c/2);return[Math.max(1,R(s.dc[0]+b)),R(s.dc[0]*s.dc[1]+b)]};
export const upCost=P=>({sh:1+Math.floor(P.w.up/2),gl:20+P.w.up*22});
export const learnable=P=>LEARN[P.cls].findIndex((x,i)=>P.lv>=LEARN_AT[i]&&!P.lr[i]);
// ---- helpers
const up=P=>P.hp>0,alive=S=>S.party.filter(up),hero=(S,id)=>S.party.find(p=>p.id==id),foe=(S,id)=>S.fight.foes[+id.slice(1)];
const tier=S=>1+S.land*.55;
function gain(S,P,g,ev){g=R(g);if(g>0&&P.w.tr=='glim')g=R(g*1.25);P.gl=Math.max(0,P.gl+g);ev.push({e:'gl',to:P.id,n:g})}
function giveCharm(S,P,ev){const all=Object.keys(CHARMS).filter(k=>!P.ch.includes(k));if(!all.length)return gain(S,P,40*tier(S),ev);const k=pick(S,all);P.ch.push(k);if(P.eq.length<slots(P))P.eq.push(k);ev.push({e:'charm',to:P.id,k})}
export const slots=P=>2+(P.home>1?1:0)+(P.home>3?1:0);
function giveWeapon(S,P,q,ev){const w=makeWeapon(S,P.cls,q);P.bag.push(w);if(P.bag.length>6)P.bag.shift();ev.push({e:'weapon',to:P.id,w})}
function heal(S,P,n,ev){const m=maxHp(S,P),a=Math.min(m-P.hp,R(n));if(P.hp<=0&&n>0)ev.push({e:'revive',to:P.id});P.hp+=a;ev.push({e:'heal',to:P.id,n:a,hp:P.hp})}
function addLore(S,ev){const l=LANDS[S.land].lore,i=l.findIndex((_,i)=>!S.lore.includes(S.land+'.'+i));if(i>=0){S.lore.push(S.land+'.'+i);ev.push({e:'lore',t:l[i]})}}
// ---- the road
const KIND={fight:3,event:4,elite:1.3,folk:0,trader:.8,ember:.6,odd:1.6};
function makePaths(S){const out=[],used={};const w={...KIND};const f=nextFolk(S);if(f)w.folk=2.6;if(S.off){w.ember=0;w.folk=0;w.trader=.3;w.fight=5}
 if(alive(S).every(p=>p.hp>maxHp(S,p)*.8))w.ember=0;
 for(let i=0;i<3;i++){let ks=Object.keys(w).filter(k=>w[k]>0&&!(used[k]&&k!='fight'&&k!='event'));let t=0;ks.forEach(k=>t+=w[k]);let x=rnd(S)*t,k=ks[0];for(const q of ks){x-=w[q];if(x<=0){k=q;break}}
  if(i==2&&!out.some(p=>p.k=='fight'||p.k=='elite'))k='fight';used[k]=1;out.push(pathOf(S,k,out))}
 const j=Math.floor(rnd(S)*3);[out[2],out[j]]=[out[j],out[2]];S.paths=out}
const ROADS={fight:['Something shuffling ahead','Lanterns that do not flicker','Footprints, going round and round','A cough in the hedge'],elite:['The birds have stopped here','Claw marks, chest high','Someone very large is humming'],event:['Something odd by the road','A light where there should not be one','A smell of baking','Voices. Polite ones'],trader:['A bell and a barrow'],ember:['A little smoke, still warm'],odd:['A path with no signpost','A gap in the wall'],folk:['Someone you might know']};
function pathOf(S,k,out){let t=pick(S,ROADS[k]);if(out.some(o=>o.t==t))t=pick(S,ROADS[k]);const p={k,t};if(k=='event'){p.id=pickEvent(S,out)}if(k=='fight'||k=='elite')p.sk=k=='elite'?3:1+(rnd(S)<.45?1:0);if(k=='folk')p.id=nextFolk(S).id;return p}
function pickEvent(S,out=[]){let a=EVENTS.filter(e=>!S.seen.includes(e.id)&&!out.some(o=>o.id==e.id));if(!a.length){S.seen=S.seen.slice(-6);a=EVENTS.filter(e=>!S.seen.includes(e.id))}return pick(S,a).id}
function nextFolk(S){const a=FOLK.filter(f=>{const k=S.folk[f.id]||0;return k<3&&S.land>=k*2&&S.folk[f.id+'@']!=S.land});return a.length?a[(S.land+S.step)%a.length]:null}
function arrive(S,ev){S.votes={};S.ev=null;S.fight=null;if(S.off){S.off=0;S.step=S.fire;return toFire(S,ev,1)}
 S.step++;if(FIRES.includes(S.step)){S.fire=S.step;return toFire(S,ev,0)}toPath(S,ev)}
function toPath(S,ev){S.phase='path';S.votes={};S.party.forEach(p=>{if(p.hp<=0)p.hp=R(maxHp(S,p)*.25)});collect(S,ev);
 if(!S.off&&S.step>LAST)S.paths=[{k:'lord',t:S.names[S.land].lord}];else makePaths(S);ev.push({e:'path'})}
function collect(S,ev){for(const id in S.graves){const g=S.graves[id],P=hero(S,id);if(P&&g.land==S.land&&(g.off?S.off:!S.off&&S.step>=g.step)){P.gl+=g.gl;delete S.graves[id];ev.push({e:'found',to:id,n:g.gl})}}}
function toFire(S,ev,wander){S.phase='fire';S.votes={};rest(S);if(!S.q)offer(S);ev.push({e:'fire',wander})}
function rest(S){S.party.forEach(p=>{p.sips=p.mx;p.hp=maxHp(S,p);p.f=null;p.curse=0})}
// ---- small jobs, always different
function offer(S){const L=LANDS[S.land],k=pick(S,['foe','roll','parry','relic']),who=pick(S,NAMES.who),q={k,have:0,gl:R(35*tier(S)),sh:1};
 if(k=='foe'){q.f=pick(S,L.foes);q.need=3+die(S,2);q.t=`Lay ${q.need} to rest: ${FOES[q.f].n}`;q.d=`Asked by ${who}. "They were our neighbours."`}
 if(k=='roll'){q.need=3;q.t='Win 3 rolls on the road';q.d=`A bet with ${who}. They do not think you can.`}
 if(k=='parry'){q.need=6;q.t='Parry or cleanly dodge 6 blows';q.d=`${who[0].toUpperCase()+who.slice(1)} is watching how you move.`}
 if(k=='relic'){q.need=1;q.r=pick(S,RELIC);q.t=`Find ${q.r}`;q.d=`Lost by ${who}. It could be along any path.`}S.q=q}
function job(S,k,ev,n=1,f){const q=S.q;if(!q||q.k!=k||(k=='foe'&&q.f!=f))return;q.have+=n;if(q.have>=q.need){S.q=null;S.party.forEach(p=>{gain(S,p,q.gl,ev);p.sh+=q.sh});ev.push({e:'job',t:q.t,gl:q.gl,sh:q.sh})}else ev.push({e:'jobstep',t:q.t,have:q.have,need:q.need})}
// ---- fights
function mkFoe(S,k,o={}){const b=FOES[k],n=S.party.length,d=DIFF[S.diff],k1=B.fhp[S.land]*d.hp*(1+B.cohp*(n-1))*(o.hp||1),hs=(1+S.land*.5+S.step*.012);
 const hp=R(k1*(b.hp*.55*hs+b.hp*.45*(1+S.land*.28)));
 return{k,n:o.n||b.n,hp,mx:hp,at:b.at*(.92+S.land*.2+S.step*.006)*B.fat[S.land]*d.at*(1+B.coat*(n-1))*(o.at||1),po:R(b.po*(1+S.land*.18)*(1+.4*(n-1))*(o.po||1)),pm:0,w:0,st:{},mv:0,big:o.big||0}}
function startFight(S,ev,kind,only){const L=LANDS[S.land],n=S.party.length,fs=[];collect(S,ev);
 if(kind=='lord'){const l=L.lord,d=DIFF[S.diff],hp=R(l.hp*(1+S.land*.16)*B.lhp[S.land]*d.hp*(1+B.colh*(n-1)));fs.push({k:'lord',n:S.names[S.land].lord+', '+S.names[S.land].ti,hp,mx:hp,at:l.at*(.95+S.land*.17)*B.lat[S.land]*d.at*(1+B.coat*(n-1))*(1-Math.min(.3,(S.tries||0)*.05)),po:R(l.po*(1+.45*(n-1))),pm:0,w:0,st:{},mv:0,big:2,ph:1})}
 else if(only){const k=only=='any'?pick(S,L.foes):only;fs.push(mkFoe(S,k,{hp:1.25}));if(n>1)fs.push(mkFoe(S,pick(S,L.foes)))}
 else if(kind=='elite'){const k=pick(S,L.foes);fs.push(mkFoe(S,k,{hp:2.1,at:1.2,po:1.6,big:1,n:pick(S,['Old','Tall','Sleepless','Grinning','Hollow'])+' '+nm(S)}));for(let i=0;i<Math.ceil(n/2);i++)fs.push(mkFoe(S,pick(S,L.foes),{hp:.8}))}
 else{const c=Math.min(4,1+(kind||1)+(n>1?1:0)+(n>3?1:0)-(S.land==0&&S.step<2&&n==1?1:0));for(let i=0;i<c;i++)fs.push(mkFoe(S,pick(S,L.foes),{hp:c>2?.85:1}))}
 S.fight={foes:fs,kind:kind=='lord'||kind=='elite'?kind:'fight',round:1,i:-1,order:[],await:null};S.phase='fight';S.votes={};S.met=S.met||[];fs.forEach(f=>{if(f.k!='lord'&&!S.met.includes(f.k))S.met.push(f.k)});
 S.party.forEach(p=>{if(p.hp<=0)p.hp=R(maxHp(S,p)*.25);p.f={s:has(p,'knot')?2:1,w:(has(p,'acorn')?3:0)+(p.w.tr=='ward'?4:0),st:{},br:0,used:{}}});
 const o=[];S.party.forEach(p=>o.push([die(S,20)+mod(eff(S,p).st.gra)+(has(p,'bell')?5:0)+.5,p.id]));fs.forEach((f,i)=>{intent(S,f);for(let k=0;k<(f.k=='lord'?1+Math.floor(n/2):1);k++)o.push([die(S,20)+1+(f.big?2:0)-k*8,'f'+i])});o.sort((a,b)=>b[0]-a[0]||(a[1]<b[1]?-1:1));S.fight.order=o.map(x=>x[1]);
 ev.push({e:'fight',kind:S.fight.kind});if(kind=='lord')ev.push({e:'talk',t:L.lord.talk});next(S,ev)}
const mvs=(S,f)=>f.k=='lord'?(f.ph==2?LANDS[S.land].lord.mv2:LANDS[S.land].lord.mv):FOES[f.k].mv;
export const move=(S,f)=>mvs(S,f)[f.mv];
function intent(S,f){const a=mvs(S,f);let i=Math.floor(rnd(S)*a.length);if(a.length>1&&i==f.mv&&f.hp<f.mx)i=(i+1)%a.length;if(!a[i].b.length&&(f.w>0||a[i].heal&&f.hp==f.mx))i=0;f.mv=i}
function next(S,ev){const F=S.fight;for(let g=0;g<60;g++){
  if(!F.foes.some(f=>f.hp>0))return win(S,ev);if(!alive(S).length)return lose(S,ev);
  F.i++;if(F.i>=F.order.length){F.i=0;F.round++}const id=F.order[F.i];
  if(id[0]=='f'){const f=foe(S,id);if(f.hp<=0)continue;if(!tick(S,f,id,ev))continue;
   if(f.stag){f.stag=0;f.pm=0;ev.push({e:'rise',who:id});intent(S,f);continue}
   if(act(S,f,id,ev))return;continue}
  const P=hero(S,id);if(!P||!up(P))continue;P.f.br=0;if(P.f.st.taunt)P.f.st.taunt--;if(!tick(S,P,id,ev))continue;
  P.f.s=Math.min(MAXST,P.f.s+2);ev.push({e:'turn',who:id});return}}
function tick(S,x,id,ev){const st=x.f?x.f.st:x.st;for(const k of['bleed','burn'])if(st[k]>0){const n=Math.max(1,R((k=='burn'?2:1.4)*(1+S.land*.45)*(k=='bleed'?Math.min(3,st[k])/1.6:1)));st[k]--;hurt(S,x,id,n,ev,k);if(x.hp<=0)return false}
 for(const k of['mark','chill','rage','slow'])if(st[k]>0)st[k]--;return true}
function hurt(S,x,id,n,ev,src,o={}){n=Math.max(0,R(n));let ab=0;const f=x.f||x;if(f.w>0&&src!='bleed'){ab=Math.min(f.w,n);f.w-=ab;n-=ab}
 x.hp=Math.max(0,x.hp-n);const saved=x.hp<=0&&x.f&&has(x,'candle')&&!x.f.used.candle;if(saved){x.hp=1;x.f.used.candle=1}
 ev.push({e:'hit',to:id,n,ab,src,hp:x.hp,w:f.w||0,...o});if(saved)ev.push({e:'note',t:x.name+'\'s candle goes out, and lights again.'});
 if(x.hp<=0){ev.push({e:'down',who:id});if(!x.f){job(S,'foe',ev,1,x.k)}else x.f={s:0,w:0,st:{},br:0,used:x.f.used}}
 else if(x.k=='lord'&&x.ph==1&&x.hp<=x.mx*.5){x.ph=2;x.w=0;x.pm=0;x.stag=0;x.mv=0;intent(S,x);ev.push({e:'phase',who:id})}}
function poise(S,f,id,n,ev){if(f.hp<=0||f.stag)return;f.pm+=n;if(f.pm>=f.po){f.stag=1;f.pm=f.po;f.w=0;ev.push({e:'stagger',who:id})}else ev.push({e:'poise',who:id,v:f.pm/f.po})}
function act(S,f,id,ev){const m=move(S,f);
 if(!m.b.length){if(m.ward){f.w+=R(m.ward*(1+S.land*.35));ev.push({e:'fward',who:id,n:f.w,m:m.n})}if(m.heal){const a=S.fight.foes.map((x,i)=>[x,i]).filter(([x])=>x.hp>0).sort((a,b)=>a[0].hp/a[0].mx-b[0].hp/b[0].mx)[0],n=Math.min(a[0].mx-a[0].hp,R(m.heal*(1+S.land*.4)));a[0].hp+=n;ev.push({e:'fheal',who:id,to:'f'+a[1],n,m:m.n,hp:a[0].hp})}intent(S,f);return false}
 let t=alive(S).filter(p=>!p.f.st.hide);const tn=t.filter(p=>p.f.st.taunt>0);if(tn.length&&!m.all)t=tn;if(!t.length){ev.push({e:'miss',who:id,m:m.n});intent(S,f);return false}
 const tg=m.all?t:[pick(S,t)];S.fight.await={f:id,tg:tg.map(p=>p.id),got:{}};ev.push({e:'atk',who:id,tg:S.fight.await.tg,m});return true}
export const dodgeRoll=(S,P)=>mod(eff(S,P).st.gra);
// q: one letter for each blow. p parry, d clean dodge, g graze, x hit, r let the dice decide
function defend(S,ev){const F=S.fight,A=F.await,f=foe(S,A.f),m=move(S,f);F.await=null;let counter=0;
 for(const id of A.tg){const P=hero(S,id);if(!P||!up(P))continue;const q=A.got[id]||[];
  for(let i=0;i<m.b.length;i++){if(!up(P))break;let k=q[i]||'x',d20;
   if(k=='r'){d20=die(S,20);const t=d20+dodgeRoll(S,P)+(P.f.br?4:0);k=d20==20&&!m.heavy?'p':t>=17?'d':t>=9?'g':'x'}
   if(k=='p'&&m.heavy)k='x';
   let n=f.at*m.p*(.9+rnd(S)*.2)*(f.st.chill>0?.7:1)*(P.f.br?.55:1);
   if(k=='p'){ev.push({e:'parry',who:id,by:A.f,d20});poise(S,f,A.f,7*(1+S.land*.1),ev);counter+=.45*(has(P,'mirror')?1.5:1);if(has(P,'thread'))heal(S,P,2+S.land,ev);job(S,'parry',ev);if(f.hp>0&&counter){const [a,b]=strikeRange(S,P,.4*(has(P,'mirror')?1.5:1));hurt(S,f,A.f,(a+b)/2,ev,'counter',{by:id})}if(f.hp<=0)break;continue}
   if(k=='d'){ev.push({e:'dodge',who:id,by:A.f,d20});job(S,'parry',ev);continue}
   if(k=='g')n*=.5;hurt(S,P,id,n,ev,'foe',{by:A.f,graze:k=='g',d20});
   if(k=='x'&&up(P))for(const s of['bleed','burn','chill'])if(m[s])P.f.st[s]=Math.max(P.f.st[s]||0,m[s]+(s=='chill'?1:0));
  }if(f.hp<=0)break}
 if(f.hp>0&&!f.stag)intent(S,f);next(S,ev)}
function swing(S,P,s,t,ev,i){const f=foe(S,t);if(!f||f.hp<=0)return;const e=eff(S,P),d20=die(S,20),keen=20-(P.w.tr=='keen'?2:0)-Math.max(0,Math.floor(mod(e.st.gra)/4)),crit=d20>=keen||P.f.st.hide;
 let n;if(s.w)n=(roll(S,P.w.d)+wpow(S,P))*s.w;else n=roll(S,s.dc)+fm(e.st[s.m])*1.1+(e.b+e.up*1.4)*.8*(s.c/2);
 if(crit)n*=1.8;else if(d20==1)n*=.5;if(P.f.st.rage>0)n*=1.35;if(f.st.mark>0)n*=1.33;if(f.stag)n*=1.5;
 hurt(S,f,t,Math.max(1,n),ev,'hero',{by:P.id,crit:!!crit,d20,i});if(f.hp<=0)return;
 let p=s.p;if(P.w.tr=='poise'&&s.w)p+=4;poise(S,f,t,p*(crit?1.4:1),ev);
 const tr=s.w?P.w.tr:'';const b=(s.bleed||0)+(tr=='bleed'?1:0),u=(s.burn||0)+(tr=='burn'?1:0);if(b)f.st.bleed=Math.min(6,(f.st.bleed||0)+b+(has(P,'tooth')?1:0));if(u)f.st.burn=Math.min(5,Math.max(f.st.burn||0,u)+(has(P,'coal')?1:0));
 if(s.mark)f.st.mark=s.mark;if(s.chill)f.st.chill=2;if(tr=='leech')heal(S,P,1+S.land*.5,ev)}
function useSkill(S,P,k,t,ev){const s=SK[k];if(!s||!P.sk.includes(k)||P.f.s<s.c||(s.once&&P.f.used[k]))return false;const F=S.fight,live=F.foes.map((f,i)=>'f'+i).filter(i=>foe(S,i).hp>0);
 if(s.tg=='foe'&&!live.includes(t))t=live[0];P.f.s-=s.c;if(s.once)P.f.used[k]=1;ev.push({e:'use',who:P.id,k,to:s.tg=='foes'?live:s.tg=='foe'?[t]:s.tg=='ally'?[t||P.id]:s.tg=='self'?[P.id]:S.party.map(p=>p.id)});
 if(s.w||s.dc){const tg=s.tg=='foes'?live:[t];for(let h=0;h<(s.hits||1);h++){for(const x of tg)swing(S,P,s,x,ev,h);}P.f.st.hide=0}
 if(s.steal){gain(S,P,14*tier(S),ev)}
 if(s.hurt)hurt(S,P,P.id,Math.min(P.hp-1,s.hurt),ev,'self');
 const e=eff(S,P),tg=s.tg=='ally'?[hero(S,t)||P]:s.tg=='self'?[P]:s.tg=='others'?(S.party.length>1?S.party.filter(p=>p!==P):[P]):s.tg=='party'?S.party:[];
 for(const x of tg){if(s.heal&&(up(x)||s.tg=='ally'))heal(S,x,roll(S,[s.heal[0],s.heal[1]])+fm(e.st[s.heal[2]])*1.3+e.lv*.45,ev);if(!up(x))continue;if(s.ward){const n=R(s.ward[0]+Math.max(0,fm(e.st[s.ward[1]]))*1.1+S.land*1.5);x.f.w=Math.max(x.f.w,n)+(x.f.w?1:0);ev.push({e:'ward',to:x.id,n:x.f.w})}if(s.stam)x.f.s=Math.min(MAXST,x.f.s+1);if(s.cleanse){x.f.st.bleed=x.f.st.burn=x.f.st.chill=0}}
 if(s.taunt)P.f.st.taunt=s.taunt+1;if(s.rage)P.f.st.rage=s.rage+1;if(s.hide)P.f.st.hide=1;return true}
function win(S,ev){const F=S.fight,base={fight:15+7*F.foes.length,elite:48,lord:95}[F.kind];S.phase='loot';S.votes={};
 S.party.forEach(p=>{if(p.hp<=0)p.hp=R(maxHp(S,p)*.3);p.f=null;p.bless=0;if(has(p,'pillow'))heal(S,p,3,ev);gain(S,p,base*tier(S)*(.9+rnd(S)*.2),ev);
  if(F.kind=='elite'){p.sh++;ev.push({e:'shard',to:p.id,n:1});if(rnd(S)<.5)giveWeapon(S,p,1,ev);else giveCharm(S,p,ev)}
  else if(F.kind=='fight'){if(rnd(S)<.4){p.sh++;ev.push({e:'shard',to:p.id,n:1})}if(rnd(S)<.14)giveWeapon(S,p,0,ev);if(rnd(S)<.2&&p.sips<p.mx){p.sips++;ev.push({e:'sip',to:p.id})}}});
 if(S.q&&S.q.k=='relic'&&rnd(S)<.22)job(S,'relic',ev);
 if(F.kind=='lord'){S.phase='slept';S.slept.push(S.names[S.land].lord);S.party.forEach(p=>{p.sh+=2;if(p.home==S.land){p.home++;if(S.land%2==0)p.mx++}giveCharm(S,p,ev);giveWeapon(S,p,2,ev)})}
 ev.push({e:'won',kind:F.kind})}
function lose(S,ev){S.phase='dead';S.votes={};S.deaths++;if(S.fight.kind=='lord')S.tries=(S.tries||0)+1;S.party.forEach(p=>{const k=has(p,'coin')?Math.floor(p.gl/2):0,g=p.gl-k;p.gl=k;if(g>0)S.graves[p.id]={land:S.land,step:S.step,off:S.off,gl:g};else delete S.graves[p.id];p.f=null;p.bless=0});ev.push({e:'dead'})}
// ---- things that happen on the road
function outcome(S,P,o,ev){const T=tier(S),e=[];if(o.gl)gain(S,P,o.gl<0?Math.max(-P.gl,o.gl*T):o.gl*T,e);if(o.gl>0)S.party.forEach(p=>{if(p!==P)gain(S,p,o.gl*T*.7,e)});
 if(o.hp){const n=R(maxHp(S,P)*Math.abs(o.hp)/100);if(o.hp>0)S.party.forEach(p=>heal(S,p,maxHp(S,p)*o.hp/100,e));else{const d=Math.min(P.hp-1,R(n*DIFF[S.diff].at));P.hp-=d;e.push({e:'hurt',to:P.id,n:d})}}
 if(o.sh)S.party.forEach(p=>{p.sh+=o.sh;e.push({e:'shard',to:p.id,n:o.sh})});if(o.sip){S.party.forEach(p=>{if(p.sips<p.mx)p.sips++});e.push({e:'sip',to:P.id})}
 if(o.charm)S.party.forEach(p=>giveCharm(S,p,e));if(o.weapon)S.party.forEach(p=>giveWeapon(S,p,o.weapon-1,e));if(o.up){P.w.up<10?(P.w.up++,e.push({e:'up',to:P.id})):P.sh++}
 if(o.bless){S.party.forEach(p=>{p.bless=1;p.curse=0});e.push({e:'bless'})}if(o.curse&&!P.bless){P.curse=1;e.push({e:'curse',to:P.id})}if(o.lore)addLore(S,e);if(o.short){S.short=1;e.push({e:'short'})}if(o.scout){S.scout=1;e.push({e:'scout'})}if(o.promise)S.promise=1;
 ev.push(...e);S.ev.out=o.t;S.ev.got=e;S.ev.fight=o.fight||null}
export function evText(S){const v=S.ev;if(!v)return null;if(v.kind=='folk'){const f=FOLK.find(f=>f.id==v.id);return{t:f.n,...f.steps[v.n]}}if(v.kind=='trader')return{t:'A pedlar\'s barrow',x:'"Everything must go," she says. "Everything must go somewhere, anyway."'};if(v.kind=='ember')return{t:'A small warm patch',x:'Somebody\'s fire, nearly out. Enough left for one good sit.'};return EVENTS.find(e=>e.id==v.id)}
function enter(S,i,who,ev){const p=S.paths[i];S.votes={};ev.push({e:'go',i});let k=p.k;if(k=='odd')k=pick(S,['event','event','fight','trader','elite','ember']);
 if(k=='lord')return startFight(S,ev,'lord');if(k=='fight')return startFight(S,ev,p.sk||1);if(k=='elite')return startFight(S,ev,'elite');S.phase='event';
 if(k=='event'){const id=p.id||pickEvent(S);S.seen.push(id);S.ev={kind:'event',id}}
 if(k=='folk'){const n=S.folk[p.id]||0;S.folk[p.id]=n+1;S.folk[p.id+'@']=S.land;S.ev={kind:'folk',id:p.id,n}}
 if(k=='ember'){S.ev={kind:'ember',out:null};}
 if(k=='trader'){const T=tier(S);S.ev={kind:'trader',buy:{},it:[{k:'sip',n:'A flask, refilled',c:R(16*T)},{k:'sh',n:'A weapon shard',c:R(34*T)},{k:'charm',n:'A charm from the bottom of the barrow',c:R(85*T)},{k:'weapon',n:'Something sharp in a sack',c:R(60*T)}]}}
 ev.push({e:'event'})}
function tally(S){const ids=S.party.map(p=>p.id);if(!ids.every(i=>S.votes[i]!=null))return null;const c={};ids.forEach(i=>c[S.votes[i]]=(c[S.votes[i]]||0)+1);const m=Math.max(...Object.values(c)),w=Object.keys(c).filter(k=>c[k]==m);return w.includes(String(S.votes[S.host]))?+S.votes[S.host]:+w[0]}
// ---- every input goes through here. Returns what happened, in order, so the screen can act it out. Null: not allowed now.
// A visiting hero comes from someone else's phone, so every field is checked before it is let in.
export function okHero(h){try{if(!h||!Object.hasOwn(CLS,h.cls)||typeof h.id!='string'||h.id.length>40)return null;const N=(v,a,b,d=a)=>Number.isFinite(+v)?Math.min(b,Math.max(a,Math.floor(+v))):d,c=CLS[h.cls],b=makeHero({id:h.id,cls:h.cls,name:String(h.name||'Traveller').slice(0,14)});
 const W=w=>({n:String(w?.n||'Old '+c.types[0]).slice(0,60),t:N(w?.t,0,2),d:c.die,b:N(w?.b,0,20),up:N(w?.up,0,10),tr:Object.hasOwn(TRAITS,w?.tr)?w.tr:'plain'}),L=h.look||{};
 b.look={hue:Math.min(1,Math.max(0,+L.hue||0)),cape:L.cape!==false,hat:L.hat!==false};b.lv=N(h.lv,1,120);b.gl=N(h.gl,0,1e7);b.sh=N(h.sh,0,9999);for(const k in b.st)b.st[k]=N(h.st?.[k],c.st[k],30,c.st[k]);b.w=W(h.w);b.bag=(Array.isArray(h.bag)?h.bag:[]).slice(0,6).map(W);
 const ok=a=>[...new Set(Array.isArray(a)?a:[])].filter(k=>typeof k=='string'&&Object.hasOwn(CHARMS,k));b.ch=ok(h.ch);b.home=N(h.home,0,6);b.eq=ok(h.eq).filter(k=>b.ch.includes(k)).slice(0,slots(b));LEARN[h.cls].forEach((x,i)=>{if(x.includes(h.lr?.[i])){b.lr[i]=h.lr[i];if(!b.sk.includes(h.lr[i]))b.sk.push(h.lr[i])}});b.mx=N(h.mx,3,6);b.sips=N(h.sips,0,b.mx);return b}catch(e){return null}}
export function step(S,a){const ev=[];if(!a||typeof a!='object')return null;if(a.i!=null)a.i=a.i|0;const P=hero(S,a.who);S.n++;
 if(a.t=='join'){if(P||S.party.length>=5){return null}const h=okHero(a.hero);if(!h||h.id!=a.who)return null;if(S.phase=='fight'){(S.wait=S.wait||[]).push(h);return[{e:'note',t:h.name+' will join after this fight.'}]}S.party.push(h);h.hp=maxHp(S,h);h.sips=h.mx;ev.push({e:'join',who:h.id,t:h.name});return ev}
 const letIn=()=>{if(S.wait&&S.phase!='fight'){S.wait.forEach(h=>{if(!hero(S,h.id)&&S.party.length<5){S.party.push(h);h.hp=maxHp(S,h);h.sips=h.mx;ev.push({e:'join',who:h.id,t:h.name})}});S.wait=null}};
 if(a.t=='leave'){const id=a.id&&a.who==S.host?a.id:a.who;if(id==S.host)return null;S.wait=(S.wait||[]).filter(h=>h.id!=id);if(!S.wait.length)S.wait=null;const i=S.party.findIndex(p=>p.id==id);if(i<0)return ev;const nme=S.party[i].name;S.party.splice(i,1);delete S.votes[id];ev.push({e:'left',who:id,t:nme});
  if(S.phase=='fight'){const F=S.fight,at=F.order.indexOf(id);if(at>=0){F.order.splice(at,1);if(at<=F.i)F.i--}if(F.await){F.await.tg=F.await.tg.filter(x=>x!=id);if(F.await.tg.every(x=>F.await.got[x]))defend(S,ev)}else if(at==F.i+1)next(S,ev)}else settle(S,ev);return ev}
 if(!P)return null;
 if(a.t=='vote'){if(!['path','event','loot','slept','dead','fire'].includes(S.phase))return null;if(a.i<0){delete S.votes[P.id];return[{e:'vote',who:P.id}]}S.votes[P.id]=a.i;ev.push({e:'vote',who:P.id,i:a.i});settle(S,ev,P);letIn();return ev}
 if(S.phase=='fire'||S.phase=='path'||S.phase=='loot'||S.phase=='event'){
  if(a.t=='equip'){const w=P.bag[a.i];if(!w)return null;P.bag[a.i]=P.w;P.w=w;return[{e:'equip',who:P.id}]}
  if(a.t=='drop'){const w=P.bag[a.i];if(!w)return null;P.bag.splice(a.i,1);P.sh++;return[{e:'shard',to:P.id,n:1}]}
  if(a.t=='wear'){if(!P.ch.includes(a.k))return null;const i=P.eq.indexOf(a.k);if(i>=0)P.eq.splice(i,1);else{if(P.eq.length>=slots(P))P.eq.shift();P.eq.push(a.k)}P.hp=Math.min(P.hp,maxHp(S,P));return[{e:'equip',who:P.id}]}}
 if(S.phase=='fire'){
  if(a.t=='level'){const c=need(P.lv);if(P.gl<c||!STATS[a.k]||P.st[a.k]>=30)return null;P.gl-=c;P.lv++;P.st[a.k]++;S.party.forEach(p=>p.hp=maxHp(S,p));return[{e:'level',who:P.id,k:a.k}]}
  if(a.t=='up'){const c=upCost(P);if(P.w.up>=10||P.gl<c.gl||P.sh<c.sh)return null;P.gl-=c.gl;P.sh-=c.sh;P.w.up++;return[{e:'up',to:P.id}]}
  if(a.t=='learn'){const i=learnable(P);if(i<0||!LEARN[P.cls][i].includes(a.k)||P.sk.includes(a.k))return null;P.lr[i]=a.k;P.sk.push(a.k);return[{e:'learn',who:P.id,k:a.k}]}
  if(a.t=='diff'&&P.id==S.host&&DIFF[a.k]){S.diff=a.k;return[{e:'diff',k:a.k}]}}
 if(S.phase=='event'&&a.t=='buy'&&S.ev.kind=='trader'){const it=S.ev.it[a.i];if(!it||P.gl<it.c||(S.ev.buy[P.id]||[]).includes(a.i))return null;P.gl-=it.c;(S.ev.buy[P.id]=S.ev.buy[P.id]||[]).push(a.i);if(it.k=='sip')P.sips=Math.min(P.mx,P.sips+1);if(it.k=='sh'){P.sh++}if(it.k=='charm')giveCharm(S,P,ev);if(it.k=='weapon')giveWeapon(S,P,1,ev);ev.push({e:'bought',who:P.id,n:it.n});return ev}
 if(S.phase!='fight')return null;const F=S.fight;
 if(a.t=='def'){if(!F.await||!F.await.tg.includes(P.id)||F.await.got[P.id])return null;F.await.got[P.id]=a.q;if(F.await.tg.every(x=>F.await.got[x]))defend(S,ev);letIn();return ev}
 if(F.await||F.order[F.i]!=P.id)return null;
 if(a.t=='use'){if(!useSkill(S,P,a.k,a.to,ev))return null}
 else if(a.t=='sip'){if(P.sips<1||P.f.s<1||P.hp>=maxHp(S,P))return null;P.sips--;P.f.s--;ev.push({e:'use',who:P.id,k:'sip',to:[P.id]});heal(S,P,sipHeal(S,P),ev)}
 else if(a.t=='help'){const q=hero(S,a.to);if(!q||up(q)||P.f.s<2)return null;P.f.s-=2;ev.push({e:'use',who:P.id,k:'help',to:[q.id]});heal(S,q,maxHp(S,q)*.35,ev)}
 else if(a.t=='brace'){if(P.f.s<1)return null;P.f.s--;P.f.br=1;ev.push({e:'brace',who:P.id});next(S,ev);letIn();return ev}
 else if(a.t=='end'){ev.push({e:'end',who:P.id});next(S,ev);letIn();return ev}else return null;
 if(!F.foes.some(f=>f.hp>0))win(S,ev);else if(P.f&&P.f.s<=0)next(S,ev);letIn();return ev}
function settle(S,ev,P){const c=tally(S);if(c==null)return;
 if(S.phase=='path')return enter(S,Math.min(Math.max(0,c),S.paths.length-1),P,ev);
 if(S.phase=='loot')return arrive(S,ev);
 if(S.phase=='dead'){S.step=S.fire;S.off=0;S.short=0;S.fight=null;toFire(S,ev,0);return}
 if(S.phase=='slept'){S.fight=null;S.scout=0;if(S.land>=LANDS.length-1){S.phase='end';ev.push({e:'theend'});return}S.land++;S.tries=0;S.step=0;S.fire=0;S.graves={};S.q=null;ev.push({e:'land'});return toFire(S,ev,0)}
 if(S.phase=='fire'){S.off=c==1?1:0;if(!S.off&&S.short&&S.step<LAST-1){S.short=0;S.step+=1;ev.push({e:'shortcut'})}if(!S.off)S.step++;return toPath(S,ev)}
 if(S.phase=='event'){const v=S.ev;if(v.out!=null){const f=v.fight;if(f)return startFight(S,ev,1,f);if(S.short&&!S.off&&S.step+1<LAST&&!FIRES.includes(S.step+1)){S.short=0;S.step++;ev.push({e:'shortcut'})}return arrive(S,ev)}
  if(v.kind=='trader'){v.out='"Mind how you go," she says. "Or don\'t. I\'ll be here either way."';v.got=[];return arrive(S,ev)}
  if(v.kind=='ember'){S.votes={};outcome(S,P||S.party[0],{t:'You sit until your hands stop shaking.',hp:45,sip:1},ev);ev.push({e:'out'});return}
  const x=evText(S),ch=x.ch[Math.min(Math.max(0,c),x.ch.length-1)];const by=S.party.filter(p=>S.votes[p.id]==c&&p.hp>0);let who=by[0]||S.party[0];if(ch[1])by.forEach(p=>{if(check(S,p,ch[1])>check(S,who,ch[1]))who=p});S.votes={};
  if(ch[1]){const d20=die(S,20),m=check(S,who,ch[1]),dc=ch[2]+Math.floor(S.land*.8),ok=d20==20||(d20!=1&&d20+m>=dc);who.bless=0;ev.push({e:'check',who:who.id,st:ch[1],d20,m,dc,ok});v.roll={who:who.id,st:ch[1],d20,m,dc,ok};if(ok)job(S,'roll',ev);outcome(S,who,ok?ch[3]:ch[4],ev)}else outcome(S,who,ch[3],ev);
  if(S.q&&S.q.k=='relic'&&!v.fight&&rnd(S)<.3)job(S,'relic',ev);ev.push({e:'out'})}}
export const dcOf=(S,ch)=>ch[2]+Math.floor(S.land*.8);
