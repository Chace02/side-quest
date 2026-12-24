// The rules that do not need a clock: levels, gear, crafting, people, events, and what is saved.
// The live part, moving and fighting, is in sim.js.
import {STATS,CLS,SK,LEARN,LEARN_AT,TRAITS,CHARMS,FOES,LANDS,EVENTS,NAMES,MATS,DROP,ITEMS,FORGE,STITCH,CARRY,ARMOUR,DREAMS} from './data.js';import {TALES,PLACES} from './tales.js';
import {makeLand,seeded} from './world.js';import {fixLook} from './look.js';
export const FIRES=[0,6,12];
export const DIFF={gentle:{n:'Gentle',at:.7,hp:.85},tough:{n:'Tough but fair',at:1,hp:1},grim:{n:'Grim',at:1.22,hp:1.15}};
export const GV=6;
const tier=S=>1+S.land*.55,up=P=>P.hp>0;
// ---- dice
export function rnd(S){let t=(S.r=(S.r+0x6D2B79F5)|0);t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}
const die=(S,n)=>1+Math.floor(rnd(S)*n),roll=(S,[n,s])=>{let t=0;for(let i=0;i<n;i++)t+=die(S,s);return t},pick=(S,a)=>a[Math.floor(rnd(S)*a.length)],R=Math.round;
export const mod=v=>Math.floor((v-10)/2),fm=v=>(v-10)/2;
// ---- people
export const need=lv=>24+lv*9+Math.floor(lv*lv*.55);
// Experience is never lost. Each level gives a point to spend on whatever you like
function xp(S,n,ev){n=Math.round(n*(1+S.land*.95));S.party.forEach(p=>{p.xp=(p.xp||0)+n;ev.push({e:'xp',to:p.id,n});let up=0;const m0=maxHp(S,p);while(p.lv<60&&p.xp>=need(p.lv)){p.xp-=need(p.lv);p.lv++;p.pts=(p.pts||0)+1;up=1}if(up){{const g=maxHp(S,p)-m0;if(p.hp>0)p.hp+=g;ev.push({e:'lvup',to:p.id,lv:p.lv,hp:g})}}})}
const nm=S=>{let n=pick(S,NAMES.a)+pick(S,NAMES.b);return n[0].toUpperCase()+n.slice(1).toLowerCase()};
export function makeWeapon(S,cls,q=0){const c=CLS[cls],tr=pick(S,Object.keys(TRAITS).filter(k=>!TRAITS[k].lord)),t=pick(S,c.types);
 return{n:`${pick(S,NAMES.adj)} ${t}`+(rnd(S)<.5?` of ${pick(S,NAMES.who)}`:''),t:c.types.indexOf(t),d:c.die,b:Math.floor((S.land||0)*1.5+q*1.2+rnd(S)*2)+(tr=='plain'?1:0),up:0,tr}}
export function makeHero(o){const c=CLS[o.cls];return{id:o.id,name:o.name,cls:o.cls,look:fixLook(o.look,o.cls),lv:1,xp:0,pts:0,mt:{},it:{},ars:[],ar:'',dr:[],gl:0,sh:0,st:{...c.st},w:{n:'Traveller\'s '+c.types[0],t:0,d:c.die,b:0,up:0,tr:'plain'},bag:[],ch:[],eq:[],sk:['strike',...c.sk],lr:[0,0,0],sips:3,mx:3,home:0,hp:0,bless:0,curse:0,f:null}}
export function newWorld(hero,seed,diff='tough'){const S={v:2,gv:GV,r:seed|0,seed:seed|0,host:hero.id,diff,land:0,fire:0,phase:'fire',party:[hero],names:[],tales:{},tf:{},aid:{},ally:{},jl:[],seen:[],lore:[],grave:null,deaths:0,promise:0,slept:[],met:[],ev:null};
 LANDS.forEach(l=>S.names.push({place:pick(S,l.n),lord:l.lord.nm||nm(S),ti:pick(S,l.lord.ti)}));fresh(S);hero.hp=maxHp(S,hero);hero.sips=hero.mx;tidy(S);return S}
// What has happened in this land. Everything else about it comes from the seed
export function fresh(S){const evs={};for(let i=0;i<5;i++){const id=pickEvent(S,Object.values(evs).map(id=>({id})));evs['ev'+i]=id}S.o={camps:[0],lamps:[],done:{},kc:{},map:'',evs,lord:0,mark:0};S.fire=0;S.grave=null;S.scout=0}
export const landOf=S=>makeLand(LANDS[S.land].k,(S.seed^(S.land*7919+13))>>>0);
// Journeys from the turn-based game keep the hero, the story so far and the land they had reached
export function upgrade(S){if((S.gv||0)>=GV)return S;S.party.forEach(p=>p.look=fixLook(p.look,p.cls));if(S.gv==5){S.gv=GV;return S}const g=S.gv||0;S.seed=S.names.reduce((a,n)=>[...n.lord+n.place].reduce((q,c)=>(q*31+c.charCodeAt(0))|0,a),7);S.party=S.party.filter(p=>p.id==S.host).slice(0,1);
 for(const k of['tales','tf','aid','ally'])S[k]=S[k]||{};for(const k of['jl','lore','slept','seen','met'])S[k]=S[k]||[];S.party.forEach(p=>{const d=makeHero({id:p.id,cls:p.cls,name:p.name});for(const k in d)if(p[k]==null)p[k]=d[k];if(g<4)p.dr=[0,1,2,3,4,5].filter(i=>i<(p.home||0)&&i<S.land);p.f=null;p.bless=p.curse=0;const l=Object.values(S.graves||{})[0];if(l?.gl)p.gl+=l.gl});
 for(const k of['fight','paths','votes','graves','folk','q','off','short','wait','step','back','n'])delete S[k];S.ev=null;S.gv=GV;if(S.phase!='end'){if(S.phase=='slept'&&S.land<LANDS.length-1)S.land++;S.phase='fire'}fresh(S);tidy(S);const p=S.party[0];p.hp=maxHp(S,p);p.sips=p.mx;return S}
export const hero=S=>S.party[0];
// Friends are brought to the host's level while they visit, up or down. Their real numbers are never touched.
export function eff(S,P){const h=S.sync,o={lv:P.lv,st:P.st,b:Math.min(P.w.b,3+P.lv*.7),up:P.w.up};if(!h||P.lv==h.lv&&P.w.up==h.up)return o;
 const base=CLS[P.cls].st,g=CLS[P.cls].grow,st={...base},want=h.lv-1,have=P.lv-1;let left=want;if(have>0)for(const k in base){const a=Math.min(left,Math.floor((P.st[k]-base[k])*want/have));st[k]+=a;left-=a}for(let i=0;left>0;i++,left--)st[g[i%5<2?0:i%5<4?1:2]]++;return{lv:h.lv,st,b:Math.max(0,h.b),up:h.up}}
export const has=(P,k)=>P.eq.includes(k);
export const maxHp=(S,P)=>{const e=eff(S,P);return R(12+e.st.vig*1.5+e.lv*1.6+(has(P,'moth')?6:0))};
export const sipHeal=(S,P)=>{const e=eff(S,P);return R(9+e.lv*.9+fm(e.st.hrt)*1.2+(has(P,'spoon')?5:0))};
const GEAR={mig:'glove',gra:'feather',wit:'lens',hrt:'mask'};
export const check=(S,P,st)=>mod(eff(S,P).st[st])+(GEAR[st]&&has(P,GEAR[st])?2:0)+(P.ar=='mantle'?2:0)+(P.bless?2:0)-(P.curse?2:0);
const wpow=(S,P)=>{const e=eff(S,P),c=CLS[P.cls];return e.b+e.up*1.4+Math.max(0,fm(e.st[c.main])*1.1)};
export const strikeRange=(S,P,k=1)=>{const w=wpow(S,P),d=P.w.d;return[Math.max(1,R((d[0]+w)*k)),R((d[0]*d[1]+w)*k)]};
export const skRange=(S,P,s)=>{const e=eff(S,P);if(s.w)return strikeRange(S,P,s.w);if(!s.dc)return null;const b=fm(e.st[s.m])*1.1+(e.b+e.up*1.4)*.8*(s.c/2);return[Math.max(1,R(s.dc[0]+b)),R(s.dc[0]*s.dc[1]+b)]};
export const upCost=P=>({sh:1+Math.floor(P.w.up/2),gl:30+P.w.up*30});
export const learnable=P=>LEARN[P.cls].findIndex((x,i)=>P.lv>=LEARN_AT[i]&&!P.lr[i]);
function gain(S,P,g,ev){g=R(g);if(g>0&&P.w.tr=='glim')g=R(g*1.25);P.gl=Math.max(0,P.gl+g);ev.push({e:'gl',to:P.id,n:g})}
function giveCharm(S,P,ev){const all=Object.keys(CHARMS).filter(k=>!CHARMS[k].lord&&!P.ch.includes(k));if(!all.length)return gain(S,P,40*tier(S),ev);const k=pick(S,all);P.ch.push(k);if(P.eq.length<slots(P))P.eq.push(k);ev.push({e:'charm',to:P.id,k})}
export const slots=P=>2+(P.home>1?1:0)+(P.home>3?1:0);
const isLord=w=>!!TRAITS[w.tr]?.lord,trimBag=P=>{while(P.bag.length>6){const i=P.bag.findIndex(w=>!isLord(w));P.bag.splice(Math.max(0,i),1)}};
function giveWeapon(S,P,q,ev){const w=makeWeapon(S,P.cls,q);P.bag.push(w);trimBag(P);ev.push({e:'weapon',to:P.id,w})}
function heal(S,P,n,ev){const m=maxHp(S,P),a=Math.min(m-P.hp,R(n));if(P.hp<=0&&n>0)ev.push({e:'revive',to:P.id});P.hp+=a;ev.push({e:'heal',to:P.id,n:a,hp:P.hp})}
function addLore(S,ev){const l=LANDS[S.land].lore,i=l.findIndex((_,i)=>!S.lore.includes(S.land+'.'+i));if(i>=0){S.lore.push(S.land+'.'+i);ev.push({e:'lore',t:l[i]})}}
// ---- crafting
export const dreamWeapon=(P,i)=>({n:DREAMS[i].pre+' '+CLS[P.cls].types[P.w.t%3],t:P.w.t,d:CLS[P.cls].die,b:Math.round(3.5+i*1.7),up:P.w.up,tr:DREAMS[i].tr});
const arm=P=>ARMOUR[P.ar]||{};
export const canPay=(P,c)=>Object.keys(c).every(k=>(P.mt[k]||0)>=c[k]);
const pay=(P,c)=>{for(const k in c)P.mt[k]-=c[k]};
const giveMat=(P,k,n,ev)=>{P.mt[k]=(P.mt[k]||0)+n;ev.push({e:'mat',to:P.id,k,n})};
// Three charms you could stitch at this fire. They change from fire to fire
export const stitchable=(S,P)=>{const a=Object.keys(CHARMS).filter(k=>!CHARMS[k].lord&&!P.ch.includes(k)),o=(S.land*3+S.fire)%Math.max(1,a.length);return[0,1,2].filter(i=>i<a.length).map(i=>a[(o+i*5)%a.length]).filter((k,i,b)=>b.indexOf(k)==i)};
// ---- the people at the fire
const slot=S=>S.land*3+FIRES.indexOf(S.fire),tale=id=>TALES.find(t=>t.id==id);
export const wants=(S,k)=>TALES.filter(t=>S.tales[t.id]?.q&&!S.tales[t.id].q.done&&(!k||S.tales[t.id].q.k==k)).map(t=>({id:t.id,n:t.n,q:S.tales[t.id].q}));
export function company(S){if(S.phase!='fire'&&!(S.phase=='event'&&S.ev?.kind=='tale'))return[];const sl=slot(S);return TALES.filter(t=>{const s=S.tales[t.id]||{s:0,last:-1};if(s.q&&!s.q.done)return false;const g=t.st[s.s];return g&&sl>=g.sl&&s.last!=sl&&!(g.mx!=null&&sl>g.mx)}).slice(0,3)}
// A chapter that was missed is skipped, so nobody waits for ever
function tidy(S){const sl=slot(S);for(const t of TALES){const s=S.tales[t.id]=S.tales[t.id]||{s:0,last:-1};while(t.st[s.s]&&t.st[s.s].mx!=null&&sl>t.st[s.s].mx){s.q=null;s.s=t.st[s.s].late??s.s+1}}}
function deed(S,k,ev,fo){for(const w of wants(S,k)){if(fo&&w.q.fo!=fo)continue;w.q.have=(w.q.have||0)+1;const need=w.q.need||1;if(w.q.have>=need){w.q.done=1;ev.push({e:'job',t:w.q.t,n:w.n});xp(S,14,ev)}else ev.push({e:'jobstep',t:w.q.t,have:w.q.have,need})}}
function pickEvent(S,out=[]){let a=EVENTS.filter(e=>!S.seen.includes(e.id)&&!out.some(o=>o.id==e.id));if(!a.length){S.seen=S.seen.slice(-6);a=EVENTS.filter(e=>!S.seen.includes(e.id))}return pick(S,a).id}
// Foes grow with the land, the road, the size of the party, and with a party that has out-levelled the road
export const ahead=S=>Math.max(0,(S.sync?S.sync.lv:hero(S).lv)-(5+S.land*5));
function outcome(S,P,o,ev){const T=tier(S),e=[];if(o.gl)gain(S,P,o.gl<0?Math.max(-P.gl,o.gl*T):o.gl*T,e);if(o.gl>0)S.party.forEach(p=>{if(p!==P)gain(S,p,o.gl*T*.7,e)});
 if(o.hp){const n=R(maxHp(S,P)*Math.abs(o.hp)/100);if(o.hp>0)S.party.forEach(p=>heal(S,p,maxHp(S,p)*o.hp/100,e));else{const d=Math.min(P.hp-1,R(n*DIFF[S.diff].at));P.hp-=d;e.push({e:'hurt',to:P.id,n:d})}}
 if(o.sh)S.party.forEach(p=>{p.sh+=o.sh;e.push({e:'shard',to:p.id,n:o.sh})});if(o.sip){S.party.forEach(p=>{if(p.sips<p.mx)p.sips++});e.push({e:'sip',to:P.id})}
 if(o.charm)S.party.forEach(p=>giveCharm(S,p,e));if(o.weapon)S.party.forEach(p=>giveWeapon(S,p,o.weapon-1,e));if(o.up){P.w.up<10?(P.w.up++,e.push({e:'up',to:P.id})):P.sh++}
 if(o.bless){S.party.forEach(p=>{p.bless=1;p.curse=0});e.push({e:'bless'})}if(o.curse&&!P.bless){P.curse=1;e.push({e:'curse',to:P.id})}if(o.lore)addLore(S,e);if(o.short){S.o.mark|=1;e.push({e:'short'})}if(o.scout){S.scout=1;S.o.mark|=2;e.push({e:'scout'})}if(o.promise)S.promise=1;if(o.aid)S.aid[o.aid]=(S.aid[o.aid]||0)+1;if(o.ally)S.ally[o.ally]=1;if(o.f)S.tf[o.f]=1;if(o.j)S.jl.push([S.ev.id,o.j]);if(o.q&&S.ev.kind=='tale')S.tales[S.ev.id].q={...o.q,have:0};
 ev.push(...e);S.ev.out=o.t;S.ev.got=e;S.ev.fight=o.fight||null}
export function evText(S){const v=S.ev;if(!v)return null;if(v.kind=='tale'){const t=tale(v.id),g=t.st[v.n],o=(g.alt||[]).find(([k])=>S.tf[k])?.[1]||{};return{t:t.n,x:o.x||g.x,ch:o.ch||g.ch}}if(v.kind=='place')return PLACES[v.p];if(v.kind=='trader')return{t:'A pedlar\'s barrow',x:'"Everything must go," she says. "Everything must go somewhere, anyway."'};if(v.kind=='ember')return{t:'A small warm patch',x:'Somebody\'s fire, nearly out. Enough left for one good sit.'};return EVENTS.find(e=>e.id==v.id)}
export const dcOf=(S,ch)=>ch[2]+Math.floor(S.land*.8);
export function okHero(h){try{if(!h||!Object.hasOwn(CLS,h.cls)||typeof h.id!='string'||h.id.length>40)return null;const N=(v,a,b,d=a)=>Number.isFinite(+v)?Math.min(b,Math.max(a,Math.floor(+v))):d,c=CLS[h.cls],b=makeHero({id:h.id,cls:h.cls,name:String(h.name||'Traveller').slice(0,14)});
 const W=w=>({n:String(w?.n||'Old '+c.types[0]).slice(0,60),t:N(w?.t,0,2),d:c.die,b:N(w?.b,0,20),up:N(w?.up,0,10),tr:Object.hasOwn(TRAITS,w?.tr)?w.tr:'plain'});
 b.look=fixLook(h.look,h.cls);b.lv=N(h.lv,1,120);b.xp=N(h.xp,0,99999);b.pts=N(h.pts,0,60);for(const k in MATS)b.mt[k]=N(h.mt?.[k],0,999);for(const k in ITEMS)b.it[k]=N(h.it?.[k],0,CARRY);const un=a=>[...new Set(Array.isArray(a)?a:[])];b.ars=un(h.ars).filter(k=>typeof k=='string'&&Object.hasOwn(ARMOUR,k));b.ar=b.ars.includes(h.ar)?h.ar:'';b.dr=un(h.dr).filter(i=>Number.isInteger(i)&&i>=0&&i<6);b.gl=N(h.gl,0,1e7);b.sh=N(h.sh,0,9999);for(const k in b.st)b.st[k]=N(h.st?.[k],c.st[k],30,c.st[k]);b.w=W(h.w);b.bag=(Array.isArray(h.bag)?h.bag:[]).slice(0,6).map(W);
 const ok=a=>[...new Set(Array.isArray(a)?a:[])].filter(k=>typeof k=='string'&&Object.hasOwn(CHARMS,k));b.ch=ok(h.ch);b.home=N(h.home,0,6);b.eq=ok(h.eq).filter(k=>b.ch.includes(k)).slice(0,slots(b));LEARN[h.cls].forEach((x,i)=>{if(x.includes(h.lr?.[i])){b.lr[i]=h.lr[i];if(!b.sk.includes(h.lr[i]))b.sk.push(h.lr[i])}});b.mx=N(h.mx,3,6);b.sips=N(h.sips,0,b.mx);return b}catch(e){return null}}
// One dream from each lord, however often you help friends beat them
const dreamt=(p,i)=>p.ars.includes(DREAMS[i].ar)||p.ch.includes(DREAMS[i].ch)||[p.w,...p.bag].some(w=>w.tr==DREAMS[i].tr);

// ---- where promises are kept. Things people asked for turn up at two quiet spots in whatever land you are in
export const promises=S=>{const w=wants(S).filter(t=>t.q.k!='foe'),o={};w.slice(0,2).forEach((t,i)=>o['prom'+i]=t);return o};
const near=['north','north-east','east','south-east','south','south-west','west','north-west'];
export const bearing=(a,b)=>near[((Math.round(Math.atan2(b.x-a.x,-(b.z-a.z))/(Math.PI/4))%8)+8)%8];
export const hintFor=(S,m,id)=>{const p=Object.entries(promises(S)).find(([,t])=>t.id==id)?.[0];if(!p||!m.spots[p])return'';const c=['camp0','camp1','camp2'].filter((k,i)=>S.o.camps.includes(i)).map(k=>m.spots[k]).sort((a,b)=>Math.hypot(a.x-m.spots[p].x,a.z-m.spots[p].z)-Math.hypot(b.x-m.spots[p].x,b.z-m.spots[p].z))[0];return`Somewhere ${bearing(c,m.spots[p])} of ${c===m.spots.camp0?'the first campfire':c===m.spots.camp2?'the campfire near the lord':'the hidden campfire'}`};
const REPEAT=[1,.45,.15,0];
// ---- every choice goes through here. Returns what happened, or null if it is not allowed now
export function step(S,a){const ev=[],P=hero(S);if(!a||!P)return null;if(a.i!=null)a.i=a.i|0;
 switch(a.t){
 case'camp':if(![0,1,2].includes(a.i))return null;{const nw=!S.o.camps.includes(a.i);if(nw){S.o.camps.push(a.i);xp(S,8,ev)}S.fire=a.i*6;S.phase='fire';S.ev=null;P.hp=maxHp(S,P);P.sips=P.mx;P.curse=0;tidy(S);ev.push({e:'fire',nw});return ev}
 case'leave':if(S.phase=='end')return null;S.phase='world';S.ev=null;return[{e:'world'}];
 case'talk':{if(S.phase!='fire')return null;tidy(S);const t=company(S).find(t=>t.id==a.id);if(!t)return null;S.phase='event';S.ev={kind:'tale',id:t.id,n:S.tales[t.id].s,back:1};return[{e:'event'}]}
 case'open':{if(S.phase!='world')return null;const k=a.k;if(S.o.done[k]&&k!='trader')return null;if(/^ev\d$/.test(k)&&S.o.evs[k])S.ev={kind:'event',id:S.o.evs[k],at:k};else if(k=='trader'){const T=tier(S);S.ev={kind:'trader',at:k,buy:S.o.buy||[],it:[{k:'sip',n:'A flask, refilled',c:R(16*T)},{k:'sh',n:'A weapon shard',c:R(34*T)},{k:'mats',n:'A bag of odds and ends',c:R(26*T)},{k:'charm',n:'A charm from the bottom of the barrow',c:R(85*T)},{k:'weapon',n:'Something sharp in a sack',c:R(60*T)}]}}
  else{const t=promises(S)[k];if(!t||t.q.k!='place')return null;S.ev={kind:'place',id:t.id,p:t.q.p,at:k}}S.phase='event';return[{e:'event'}]}
 case'buy':{const v=S.ev;if(v?.kind!='trader')return null;const it=v.it[a.i];if(!it||P.gl<it.c||v.buy.includes(a.i))return null;P.gl-=it.c;v.buy.push(a.i);S.o.buy=v.buy;if(it.k=='sip')P.sips=Math.min(P.mx,P.sips+1);if(it.k=='sh')P.sh++;if(it.k=='mats')for(let i=0;i<5;i++)giveMat(P,pick(S,Object.keys(MATS)),1,ev);if(it.k=='charm')giveCharm(S,P,ev);if(it.k=='weapon')giveWeapon(S,P,1,ev);ev.push({e:'bought',n:it.n});return ev}
 case'vote':{const v=S.ev;if(S.phase!='event'||!v)return null;const done=()=>{S.phase=v.back?'fire':'world';S.ev=null;ev.push({e:v.back?'back':'world',fight:v.fight});return ev};if(v.out!=null||v.kind=='trader')return done();
  const x=evText(S),ch=x.ch[Math.min(Math.max(0,a.i),x.ch.length-1)];if(ch[1]){const d20=die(S,20),m=check(S,P,ch[1]),dc=dcOf(S,ch),ok=d20==20||(d20!=1&&d20+m>=dc);P.bless=0;v.roll={st:ch[1],d20,m,dc,ok};ev.push({e:'check',...v.roll});outcome(S,P,ok?ch[3]:ch[4],ev)}else outcome(S,P,ch[3],ev);
  if(v.kind=='tale'){const s=S.tales[v.id];s.s++;s.last=slot(S);if(s.q?.done)s.q=null}if(v.kind=='place'){const q=S.tales[v.id].q;q.done=1;ev.push({e:'job',t:q.t,n:tale(v.id).n})}if(v.at&&v.kind=='event')S.o.done[v.at]=1;
  {const n=ev.length;if(!v.fight)xp(S,v.kind=='place'?16:v.roll?.ok?11:7,ev);if(v.kind=='event'&&!v.fight&&v.roll?.ok)giveMat(P,'herb',2,ev);v.got=[...(v.got||[]),...ev.slice(n)]}ev.push({e:'out'});return ev}
 // ---- things done out in the land
 case'kill':{const T=tier(S),k=a.k,big=!!a.big,seen=S.o.kc[a.id]||0,f=a.id?REPEAT[Math.min(3,seen)]:1;if(a.id)S.o.kc[a.id]=seen+1;if(!S.met.includes(k)&&FOES[k])S.met.push(k);
  gain(S,P,(big?38:7+rnd(S)*2)*T*Math.max(.4,f),ev);if(f)xp(S,(big?22:4)*f,ev);if(DROP[k]&&(big||rnd(S)<.62))giveMat(P,DROP[k],big?3:1,ev);
  if(big&&a.id&&!a.tale)S.o.done['big'+a.id]=1;if(big&&!seen){P.sh++;ev.push({e:'shard',to:P.id,n:1});rnd(S)<.5?giveWeapon(S,P,1,ev):giveCharm(S,P,ev)}else if(!seen){if(rnd(S)<.09){P.sh++;ev.push({e:'shard',to:P.id,n:1})}if(rnd(S)<.035)giveWeapon(S,P,0,ev)}
  if(!S.sync)deed(S,'foe',ev,k);if(a.tale&&S.tales[a.tale]?.q&&!S.tales[a.tale].q.done){const q=S.tales[a.tale].q;q.done=1;ev.push({e:'job',t:q.t,n:tale(a.tale).n});xp(S,14,ev)}return ev}
 case'chest':{if(S.o.done[a.id])return null;S.o.done[a.id]=1;if(/^trunk/.test(a.id)){gain(S,P,9*tier(S),ev);giveMat(P,pick(S,Object.keys(MATS)),2,ev);giveMat(P,pick(S,Object.keys(MATS)),1,ev);if(rnd(S)<.2){P.sh++;ev.push({e:'shard',to:P.id,n:1})}ev.push({e:'chest'});return ev}const x=rnd(S);gain(S,P,22*tier(S),ev);if(x<.4)giveWeapon(S,P,1,ev);else if(x<.65)giveCharm(S,P,ev);else{P.sh+=2;ev.push({e:'shard',to:P.id,n:2});for(let i=0;i<4;i++)giveMat(P,pick(S,Object.keys(MATS)),1,ev)}ev.push({e:'chest'});return ev}
 case'herb':if(S.o.done[a.id]||a.k!='gl'&&!MATS[a.k])return null;S.o.done[a.id]=1;a.k=='gl'?gain(S,P,5*tier(S),ev):giveMat(P,a.k,/^bit/.test(a.id)?1:2,ev);return ev;
 case'lamp':if(S.o.lamps.includes(a.i))return null;S.o.lamps.push(a.i);xp(S,16,ev);addLore(S,ev);ev.push({e:'lamp',i:a.i,n:S.o.lamps.length});return ev;
 case'die':{const k=has(P,'coin')?Math.floor(P.gl/2):0,g=P.gl-k;P.gl=k;S.grave=g>0?{x:a.x,z:a.z,gl:g}:null;S.deaths++;if(a.lord)S.tries=(S.tries||0)+1;S.phase='world';P.bless=0;return[{e:'dead',n:g}]}
 case'steal':gain(S,P,4*tier(S),ev);return ev;
 case'grave':if(!S.grave)return null;{const g=S.grave.gl;P.gl+=g;S.grave=null;return[{e:'found',n:g}]}
 case'lord':{if(S.o.lord)return null;S.o.lord=1;S.tries=0;const l=S.land;gain(S,P,95*tier(S),ev);for(const k in MATS)giveMat(P,k,2,ev);P.sh+=2;ev.push({e:'shard',to:P.id,n:2});if(!S.sync)S.slept.push(S.names[l].lord);if(P.home==l){P.home++;if(l%2==0)P.mx++}if(!P.dr.includes(l)&&!dreamt(P,l)){P.dr.push(l);ev.push({e:'dream',to:P.id,i:l})}giveCharm(S,P,ev);xp(S,60,ev);ev.push({e:'slept'});return ev}
 case'next':if(!S.o.lord)return null;if(S.land>=LANDS.length-1){S.phase='end';return[{e:'theend'}]}S.land++;S.seen=S.seen.slice(-14);fresh(S);S.phase='world';ev.push({e:'land'});return ev;
 // ---- yourself
 case'level':{if(!(P.pts>0)||!Object.hasOwn(STATS,a.k)||P.st[a.k]>=30)return null;const m=maxHp(S,P);P.pts--;P.st[a.k]++;P.hp=Math.min(maxHp(S,P),P.hp+Math.max(0,maxHp(S,P)-m));return[{e:'level',k:a.k}]}
 case'equip':{const w=P.bag[a.i];if(!w)return null;P.bag[a.i]=P.w;P.w=w;return[{e:'gear'}]}
 case'drop':{const w=P.bag[a.i];if(!w||isLord(w))return null;P.bag.splice(a.i,1);P.sh++;P.mt.iron=(P.mt.iron||0)+2;return[{e:'shard',to:P.id,n:1}]}
 case'don':if(a.k&&!P.ars.includes(a.k))return null;P.ar=a.k||'';return[{e:'gear'}];
 case'wear':{if(!P.ch.includes(a.k))return null;const i=P.eq.indexOf(a.k);if(i>=0)P.eq.splice(i,1);else{if(P.eq.length>=slots(P))P.eq.shift();P.eq.push(a.k)}P.hp=Math.min(P.hp,maxHp(S,P));return[{e:'gear'}]}
 case'diff':if(!DIFF[a.k])return null;S.diff=a.k;return[{e:'diff'}];
 case'use':if(!Object.hasOwn(ITEMS,a.k)||!(P.it[a.k]>0))return null;P.it[a.k]--;return[{e:'used',k:a.k}]}
 if(S.phase!='fire')return null;
 switch(a.t){
 case'up':{const c=upCost(P);if(P.w.up>=10||P.gl<c.gl||P.sh<c.sh)return null;P.gl-=c.gl;P.sh-=c.sh;P.w.up++;return[{e:'gear',work:1}]}
 case'learn':{const i=learnable(P);if(i<0||!LEARN[P.cls][i].includes(a.k)||P.sk.includes(a.k))return null;P.lr[i]=a.k;P.sk.push(a.k);return[{e:'learn',k:a.k}]}
 case'make':{const it=Object.hasOwn(ITEMS,a.k)&&ITEMS[a.k];if(!it||(P.it[a.k]||0)>=CARRY||!canPay(P,it.c))return null;pay(P,it.c);P.it[a.k]=(P.it[a.k]||0)+1;return[{e:'made',n:it.n}]}
 case'forge':{const c=Object.hasOwn(FORGE,a.k)&&FORGE[a.k];if(!c||P.w.tr==a.k||isLord(P.w)||!canPay(P,c))return null;pay(P,c);P.w.tr=a.k;return[{e:'made',n:TRAITS[a.k].n+' weapon'}]}
 case'sew':{const r=Object.hasOwn(ARMOUR,a.k)&&ARMOUR[a.k];if(!r||!r.c||P.ars.includes(a.k)||!canPay(P,r.c))return null;pay(P,r.c);P.ars.push(a.k);if(!P.ar)P.ar=a.k;return[{e:'made',n:r.n}]}
 case'stitch':if(!stitchable(S,P).includes(a.k)||!canPay(P,STITCH))return null;pay(P,STITCH);P.ch.push(a.k);if(P.eq.length<slots(P))P.eq.push(a.k);return[{e:'made',n:CHARMS[a.k].n}];
 case'dream':{const g=DREAMS[a.i];if(!g||!P.dr.includes(a.i)||!['w','a','c'].includes(a.k))return null;P.dr=P.dr.filter(i=>i!=a.i);let n;if(a.k=='w'){const w=dreamWeapon(P,a.i);n=w.n;P.bag.push(P.w);P.w=w;trimBag(P)}else if(a.k=='a'){n=ARMOUR[g.ar].n;if(!P.ars.includes(g.ar))P.ars.push(g.ar);P.ar=g.ar}else{n=CHARMS[g.ch].n;if(!P.ch.includes(g.ch))P.ch.push(g.ch);if(P.eq.length>=slots(P))P.eq.shift();P.eq.push(g.ch);P.hp=Math.min(P.hp,maxHp(S,P))}return[{e:'made',n,dream:1}]}}
 return null}
