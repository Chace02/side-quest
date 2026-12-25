// The rules. No screens, no clock, no real randomness: the same start and the same inputs always give the same game,
// which is what lets friends play together by sending each other nothing but their choices.
import {STATS,CLS,SK,LEARN,LEARN_AT,TRAITS,CHARMS,FOES,LANDS,EVENTS,NAMES,MATS,DROP,ITEMS,FORGE,STITCH,CARRY,ARMOUR,DREAMS} from './data.js';import {TALES,PLACES} from './tales.js';
export const FIRES=[0,6,12],LAST=12,MAXST=4;
// The whole balance sheet. hp and at climb by land; co makes room for friends.
export const B={fhp:[1.17,1.42,1.42,1.45,1.44,1.46],fat:[1.72,2.24,1.9,1.76,1.48,1.4],lhp:[1.85,2.4,2.3,2.25,2.1,2.08],lat:[2.3,3.08,2.75,2.42,1.96,1.85],rhp:[1,1.55,2.5,3.1,3.8],rat:[1,1.25,1.42,1.54,1.65],many:[1,1.3,1.25,1.08,1,1],lphp:[1,2,3.4,4.3,5.2],lpat:[1,1.02,1.33,1.1,1.24]};
export const DIFF={gentle:{n:'Gentle',at:.7,hp:.85},tough:{n:'Tough but fair',at:1,hp:1},grim:{n:'Grim',at:1.22,hp:1.15}};
export const GV=4;
// Journeys begun before the campfire stories existed pick them up from where they are
export function upgrade(S){if((S.gv||0)>=GV)return S;const g=S.gv||0;S.gv=GV;S.party.forEach(p=>{p.mt=p.mt||{};p.it=p.it||{};p.ars=p.ars||[];p.ar=p.ar||'';p.dr=p.dr||[0,1,2,3,4,5].filter(i=>i<(p.home||0))});if(g>=3)return S;S.q=null;S.folk=undefined;S.off=0;S.tales=S.tales||{};S.tf=S.tf||{};S.aid=S.aid||{};S.ally=S.ally||{};S.jl=S.jl||[];S.back=S.tries||0;if(S.phase=='path'||S.phase=='event'){S.phase='fire';S.step=S.fire;S.ev=null;S.paths=null;S.votes={}}if(S.fight&&S.phase=='fight')S.fight.rw=null;if(S.phase=='fire')tidy(S);return S}
// ---- dice
export function rnd(S){let t=(S.r=(S.r+0x6D2B79F5)|0);t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}
const die=(S,n)=>1+Math.floor(rnd(S)*n),roll=(S,[n,s])=>{let t=0;for(let i=0;i<n;i++)t+=die(S,s);return t},pick=(S,a)=>a[Math.floor(rnd(S)*a.length)],R=Math.round;
export const mod=v=>Math.floor((v-10)/2),fm=v=>(v-10)/2;
// ---- people
export const need=lv=>24+lv*9+Math.floor(lv*lv*.55);
// Experience is never lost. Each level gives a point to spend on whatever you like
function xp(S,n,ev){n=Math.round(n*(1+S.land*.95));S.party.forEach(p=>{p.xp=(p.xp||0)+n;ev.push({e:'xp',to:p.id,n});let up=0;while(p.lv<60&&p.xp>=need(p.lv)){p.xp-=need(p.lv);p.lv++;p.pts=(p.pts||0)+1;up=1}if(up){if(p.hp>0)p.hp=Math.min(maxHp(S,p),p.hp+R(maxHp(S,p)*.25));ev.push({e:'lvup',to:p.id,lv:p.lv})}})}
const nm=S=>{let n=pick(S,NAMES.a)+pick(S,NAMES.b);return n[0].toUpperCase()+n.slice(1).toLowerCase()};
export function makeWeapon(S,cls,q=0){const c=CLS[cls],tr=pick(S,Object.keys(TRAITS).filter(k=>!TRAITS[k].lord)),t=pick(S,c.types);
 return{n:`${pick(S,NAMES.adj)} ${t}`+(rnd(S)<.5?` of ${pick(S,NAMES.who)}`:''),t:c.types.indexOf(t),d:c.die,b:Math.floor((S.land||0)*1.5+q*1.2+rnd(S)*2)+(tr=='plain'?1:0),up:0,tr}}
export function makeHero(o){const c=CLS[o.cls];return{id:o.id,name:o.name,cls:o.cls,look:o.look||0,lv:1,xp:0,pts:0,mt:{},it:{},ars:[],ar:'',dr:[],gl:0,sh:0,st:{...c.st},w:{n:'Traveler\'s '+c.types[0],t:0,d:c.die,b:0,up:0,tr:'plain'},bag:[],ch:[],eq:[],sk:['strike',...c.sk],lr:[0,0,0],sips:3,mx:3,home:0,hp:0,bless:0,curse:0,f:null}}
export function newWorld(hero,seed,diff='tough'){const S={v:2,r:seed|0,host:hero.id,diff,land:0,step:0,fire:0,off:0,phase:'fire',party:[hero],votes:{},names:[],gv:GV,tales:{},tf:{},aid:{},ally:{},jl:[],back:0,seen:[],lore:[],graves:{},n:0,deaths:0,promise:0,slept:[]};
 LANDS.forEach(l=>S.names.push({place:pick(S,l.n),lord:l.lord.nm||nm(S),ti:pick(S,l.lord.ti)}));hero.hp=maxHp(S,hero);return S}
export const hostOf=S=>S.party.find(p=>p.id==S.host)||S.party[0];
// Friends are brought to the host's level while they visit, up or down. Their real numbers are never touched.
export function eff(S,P){const h=hostOf(S);const o={lv:P.lv,st:P.st,b:Math.min(P.w.b,3+P.lv*.7),up:P.w.up};if(P===h||!h||P.lv==h.lv&&P.w.up==h.w.up)return o;
 const base=CLS[P.cls].st,g=CLS[P.cls].grow,st={...base},want=h.lv-1,have=P.lv-1;let left=want;
 if(have>0)for(const k in base){const a=Math.floor((P.st[k]-base[k])*want/Math.max(have,want>have?have:have));st[k]+=Math.min(a,left);left-=Math.min(a,left)}
 for(let i=0;left>0;i++,left--)st[g[i%5<2?0:i%5<4?1:2]]++;
 return{lv:h.lv,st,b:P.w.b+P.w.up*1.2>h.w.b+h.w.up*1.2?h.w.b:Math.max(P.w.b,h.w.b),up:h.w.up}}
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
// ---- helpers
const up=P=>P.hp>0,alive=S=>S.party.filter(up),hero=(S,id)=>S.party.find(p=>p.id==id),foe=(S,id)=>S.fight.foes[+id.slice(1)];
const tier=S=>1+S.land*.55;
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
// ---- the road
const KIND={event:4,trader:.9,ember:.6,odd:1.4};
// Some stretches cannot be walked around: every road there has someone standing in it.
export const posOf=st=>(st-1)%6+1,mustFight=st=>[2,4,5].includes(posOf(st));
const REW=['gl','mats','sh','sh','sip','weapon','charm','mats'];
const pickFoe=S=>{const w=wants(S,'foe').map(t=>t.q.fo);return w.length&&rnd(S)<.5?pick(S,w):pick(S,LANDS[S.land].foes)};
function fightCard(S,k,out){const early=S.land==0&&S.step<3,sk=k=='elite'?3:early?1:rnd(S)<.5?2:1,c=k=='elite'?1:early?1:sk+1,f=[];for(let i=0;i<c;i++)f.push(pickFoe(S));let rw=k=='elite'?'big':pick(S,REW);for(let g=0;g<6&&out.some(o=>o.rw==rw);g++)rw=pick(S,REW);if(sk==1&&(rw=='charm'||rw=='weapon'))rw='gl';return{k,sk,f,rw,t:pick(S,ROADS[k])}}
function makePaths(S){const out=[];if(mustFight(S.step)){const last=posOf(S.step)==5;for(let i=0;i<3;i++)out.push(fightCard(S,i==0&&S.step>2||last&&i==1&&S.land>1?'elite':'fight',out));}
 else{wants(S).filter(t=>t.q.k!='foe').slice(0,2).forEach(t=>out.push({k:'tale',id:t.id,t:t.q.t,hunt:t.q.k=='hunt'}));
  const w={...KIND};if(alive(S).every(p=>p.hp>maxHp(S,p)*.8))w.ember=0;while(out.length<3){if(out.length==2&&!out.some(o=>o.k=='fight'||o.hunt)){out.push(fightCard(S,'fight',out));break}const ks=Object.keys(w).filter(k=>w[k]>0&&!(k!='event'&&out.some(o=>o.k==k)));let t=0;ks.forEach(k=>t+=w[k]);let x=rnd(S)*t,k=ks[0];for(const q of ks){x-=w[q];if(x<=0){k=q;break}}out.push(pathOf(S,k,out))}}
 for(let i=2;i>0;i--){const j=Math.floor(rnd(S)*(i+1));[out[i],out[j]]=[out[j],out[i]]}S.paths=out}
const ROADS={fight:['Something shuffling ahead','Lanterns that do not flicker','Footprints, going round and round','A cough in the hedge','Someone is standing in the road'],elite:['The birds have stopped here','Claw marks, chest high','Someone very large is humming'],event:['Something odd by the road','A light where there should not be one','A smell of baking','Voices. Polite ones'],trader:['A bell and a barrow'],ember:['A little smoke, still warm'],odd:['A path with no signpost','A gap in the wall']};
function pathOf(S,k,out){let t=pick(S,ROADS[k]);if(out.some(o=>o.t==t))t=pick(S,ROADS[k]);const p={k,t};if(k=='event')p.id=pickEvent(S,out);return p}
// ---- the people at the fire
const slot=S=>S.land*3+FIRES.indexOf(S.fire),tale=id=>TALES.find(t=>t.id==id);
export const wants=(S,k)=>TALES.filter(t=>S.tales[t.id]?.q&&!S.tales[t.id].q.done&&(!k||S.tales[t.id].q.k==k)).map(t=>({id:t.id,n:t.n,q:S.tales[t.id].q}));
export function company(S){if(S.phase!='fire'&&!(S.phase=='event'&&S.ev?.kind=='tale'))return[];const sl=slot(S);return TALES.filter(t=>{const s=S.tales[t.id]||{s:0,last:-1};if(s.q&&!s.q.done)return false;const g=t.st[s.s];return g&&sl>=g.sl&&s.last!=sl&&!(g.mx!=null&&sl>g.mx)}).slice(0,3)}
// A chapter that was missed is skipped, so nobody waits for ever
function tidy(S){const sl=slot(S);for(const t of TALES){const s=S.tales[t.id]=S.tales[t.id]||{s:0,last:-1};while(t.st[s.s]&&t.st[s.s].mx!=null&&sl>t.st[s.s].mx){s.q=null;s.s=t.st[s.s].late??s.s+1}}}
function deed(S,k,ev,fo){for(const w of wants(S,k)){if(fo&&w.q.fo!=fo)continue;w.q.have=(w.q.have||0)+1;const need=w.q.need||1;if(w.q.have>=need){w.q.done=1;ev.push({e:'job',t:w.q.t,n:w.n});if(S.phase!='fight')xp(S,14,ev);else w.q.pay=1}else ev.push({e:'jobstep',t:w.q.t,have:w.q.have,need})}}
function pickEvent(S,out=[]){let a=EVENTS.filter(e=>!S.seen.includes(e.id)&&!out.some(o=>o.id==e.id));if(!a.length){S.seen=S.seen.slice(-6);a=EVENTS.filter(e=>!S.seen.includes(e.id))}return pick(S,a).id}
function arrive(S,ev){S.votes={};S.ev=null;S.fight=null; S.step++;if(FIRES.includes(S.step)){S.fire=S.step;return toFire(S,ev,0)}toPath(S,ev)}
function toPath(S,ev){S.phase='path';S.votes={};S.party.forEach(p=>{if(p.hp<=0)p.hp=R(maxHp(S,p)*.25)});collect(S,ev);
 if(S.step>LAST)S.paths=[{k:'lord',t:S.names[S.land].lord}];else makePaths(S);ev.push({e:'path'})}
function collect(S,ev){for(const id in S.graves){const g=S.graves[id],P=hero(S,id);if(P&&g.land==S.land&&S.step>=g.step){P.gl+=g.gl;delete S.graves[id];ev.push({e:'found',to:id,n:g.gl})}}}
function toFire(S,ev){S.phase='fire';S.votes={};S.ev=null;rest(S);tidy(S);ev.push({e:'fire'})}
function rest(S){S.party.forEach(p=>{p.sips=p.mx;p.hp=maxHp(S,p);p.f=null;p.curse=0})}
// ---- fights
// Foes grow with the land, the road, the size of the party, and with a party that has out-levelled the road
export const ahead=S=>Math.max(0,hostOf(S).lv-(3+S.land*4.6+S.step*.38));
const push=S=>1+Math.min(.45,ahead(S)*.035);
function mkFoe(S,k,o={}){const b=FOES[k],n=S.party.length,d=DIFF[S.diff],k1=B.fhp[S.land]*d.hp*push(S)*B.rhp[n-1]*(n>2?B.many[S.land]:1)*(o.hp||1),hs=(1+S.land*.5+S.step*.012);
 const hp=R(k1*(b.hp*.55*hs+b.hp*.45*(1+S.land*.28)));
 return{k,n:o.n||b.n,hp,mx:hp,at:b.at*(.92+S.land*.2+S.step*.006)*B.fat[S.land]*d.at*push(S)*B.rat[n-1]*(o.at||1),po:R(b.po*(1+S.land*.18)*(1+.4*(n-1))*(o.po||1)),pm:0,w:0,st:{},mv:0,big:o.big||0}}
function startFight(S,ev,kind,only,card){const L=LANDS[S.land],n=S.party.length,fs=[];collect(S,ev);
 if(kind=='lord'){const l=L.lord,d=DIFF[S.diff],hp=R(l.hp*(1+S.land*.16)*B.lhp[S.land]*d.hp*push(S)*(1-(S.aid[L.k]||0)*.1)*B.lphp[n-1]*(n>2?B.many[S.land]:1));fs.push({k:'lord',n:S.names[S.land].lord+', '+S.names[S.land].ti,hp,mx:hp,at:l.at*(.95+S.land*.17)*B.lat[S.land]*d.at*push(S)*B.lpat[n-1]*(1-Math.min(.3,(S.tries||0)*.05)),po:R(l.po*(1+.45*(n-1))),pm:0,w:0,st:{},mv:0,big:2,ph:1})}
 else if(card?.q){fs.push(mkFoe(S,card.q.fo,{hp:2.3,at:1.2,po:1.6,big:1,n:card.q.n}));for(let i=1;i<n;i++)fs.push(mkFoe(S,pick(S,L.foes),{hp:.8}))}
 else if(only){const k=only=='any'?pick(S,L.foes):only;fs.push(mkFoe(S,k,{hp:1.25}));if(n>1)fs.push(mkFoe(S,pick(S,L.foes)))}
 else if(kind=='elite'){const k=card?.f?.[0]||pick(S,L.foes);fs.push(mkFoe(S,k,{hp:2.1,at:1.2,po:1.6,big:1,n:pick(S,['Old','Tall','Sleepless','Grinning','Hollow'])+' '+nm(S)}));for(let i=0;i<Math.ceil(n/2);i++)fs.push(mkFoe(S,pick(S,L.foes),{hp:.8}))}
 else{const f=[...(card?.f||[pick(S,L.foes),pick(S,L.foes)])];for(let i=0;i<Math.floor(n/2)&&f.length<4;i++)f.push(pick(S,L.foes));f.forEach(k=>fs.push(mkFoe(S,k,{hp:f.length>2?.88:1})))}
 S.fight={foes:fs,kind:kind=='lord'||kind=='elite'?kind:'fight',rw:card?.rw||null,tale:card?.id||null,ally:kind=='lord'&&S.ally[L.k]?{n:'Corporal Bray',t:0}:null,round:1,i:-1,order:[],await:null};S.phase='fight';S.votes={};S.met=S.met||[];fs.forEach(f=>{if(f.k!='lord'&&!S.met.includes(f.k))S.met.push(f.k)});
 S.party.forEach(p=>{if(p.hp<=0)p.hp=R(maxHp(S,p)*.25);p.f={ed:0,tr:0,pal:0,s:(has(p,'knot')?2:1)+(p.ar=='hide'?1:0),n1:0,nt:0,w:(has(p,'acorn')?3:0)+(p.w.tr=='ward'?4:0),st:{},br:0,used:{}}});
 const o=[];S.party.forEach(p=>o.push([die(S,20)+mod(eff(S,p).st.gra)+(has(p,'bell')?5:0)-(arm(p).slow||0)+.5,p.id]));fs.forEach((f,i)=>{intent(S,f);for(let k=0;k<(f.k=='lord'?1+Math.floor(n/2):1);k++)o.push([die(S,20)+1+(f.big?2:0)-k*8,'f'+i])});o.sort((a,b)=>b[0]-a[0]||(a[1]<b[1]?-1:1));S.fight.order=o.map(x=>x[1]);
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
  const P=hero(S,id);if(!P||!up(P))continue;P.f.br=0;P.f.rip=0;P.f.n1=0;if(P.ar=='vest'&&P.hp<maxHp(S,P))heal(S,P,maxHp(S,P)*.04,ev);if(P.f.st.taunt)P.f.st.taunt--;if(!tick(S,P,id,ev))continue;
  if(P.f.pal>0){palHit(S,P,ev);if(!F.foes.some(f=>f.hp>0))return win(S,ev)}
  if(F.ally&&id==S.host){const l=F.foes.findIndex(f=>f.hp>0),f=F.foes[l];ev.push({e:'ally',n:F.ally.n,to:'f'+l});hurt(S,f,'f'+l,6+S.land*4,ev,'ally');poise(S,f,'f'+l,6,ev);if(!F.foes.some(f=>f.hp>0))return win(S,ev)}
  P.f.s=Math.min(MAXST,P.f.s+2);ev.push({e:'turn',who:id});return}}
const palDmg=(S,P)=>{const e=eff(S,P);return 2.4+fm(e.st.wit)*.72+(e.b+e.up*1.4)*.45};
function palHit(S,P,ev){for(let i=0;i<P.f.pal;i++){const l=S.fight.foes.map((f,i)=>i).filter(i=>S.fight.foes[i].hp>0);if(!l.length)return;const t='f'+pick(S,l);ev.push({e:'pal',who:P.id,i,to:t});hurt(S,foe(S,t),t,palDmg(S,P)*(.8+rnd(S)*.4),ev,'pal',{by:P.id});poise(S,foe(S,t),t,2,ev)}}
function tick(S,x,id,ev){const st=x.f?x.f.st:x.st;for(const k of['bleed','burn'])if(st[k]>0){const n=Math.max(1,R((k=='burn'?2:1.4)*(1+S.land*.45)*(k=='bleed'?Math.min(3,st[k])/1.6:1)));st[k]--;hurt(S,x,id,n,ev,k);if(x.hp<=0)return false}
 for(const k of['mark','chill','rage','slow'])if(st[k]>0)st[k]--;if(x.ar=='waxed')for(const k of['bleed','burn','chill'])if(st[k]>0)st[k]--;return true}
function hurt(S,x,id,n,ev,src,o={}){n=Math.max(0,R(n));let ab=0;const f=x.f||x;if(f.w>0&&src!='bleed'){ab=Math.min(f.w,n);f.w-=ab;n-=ab}
 x.hp=Math.max(0,x.hp-n);const mn=x.hp<=0&&x.f&&has(x,'minute')&&!x.f.used.minute,saved=!mn&&x.hp<=0&&x.f&&has(x,'candle')&&!x.f.used.candle;if(mn){x.hp=R(maxHp(S,x)*.25);x.f.used.minute=1}if(saved){x.hp=1;x.f.used.candle=1}
 ev.push({e:'hit',to:id,n,ab,src,hp:x.hp,w:f.w||0,...o});if(mn)ev.push({e:'note',t:x.name+' asks for one more minute, and gets it.'});if(saved)ev.push({e:'note',t:x.name+'\'s candle goes out, and lights again.'});
 if(x.hp<=0){ev.push({e:'down',who:id});if(!x.f){deed(S,'foe',ev,x.k)}else x.f={s:0,w:0,st:{},br:0,ed:0,tr:0,pal:0,used:x.f.used}}
 else if(x.k=='lord'&&x.ph==1&&x.hp<=x.mx*.5){x.ph=2;x.w=0;x.pm=0;x.stag=0;x.mv=0;intent(S,x);ev.push({e:'phase',who:id})}}
function poise(S,f,id,n,ev){if(f.hp<=0||f.stag)return;f.pm+=n;if(f.pm>=f.po){f.stag=1;f.pm=f.po;f.w=0;ev.push({e:'stagger',who:id})}else ev.push({e:'poise',who:id,v:f.pm/f.po})}
function act(S,f,id,ev){const m=move(S,f);
 if(!m.b.length){if(m.ward){f.w+=R(m.ward*(1+S.land*.35));ev.push({e:'fward',who:id,n:f.w,m:m.n})}if(m.heal){const a=S.fight.foes.map((x,i)=>[x,i]).filter(([x])=>x.hp>0).sort((a,b)=>a[0].hp/a[0].mx-b[0].hp/b[0].mx)[0],n=Math.min(a[0].mx-a[0].hp,R(m.heal*(1+S.land*.4)));a[0].hp+=n;ev.push({e:'fheal',who:id,to:'f'+a[1],n,m:m.n,hp:a[0].hp})}intent(S,f);return false}
 let t=alive(S).filter(p=>!p.f.st.hide);const tn=t.filter(p=>p.f.st.taunt>0);if(tn.length&&!m.all)t=tn;if(!t.length){ev.push({e:'miss',who:id,m:m.n});intent(S,f);return false}
 const tg=m.all?t:[pick(S,t)];S.fight.await={f:id,tg:tg.map(p=>p.id),got:{}};ev.push({e:'atk',who:id,tg:S.fight.await.tg,m});return true}
// Grace helps the dice, but no class is left helpless by them
export const dodgeRoll=(S,P)=>1+Math.floor(mod(eff(S,P).st.gra)/2);
// q: one letter for each blow. p parry, d clean dodge, g graze, x hit, r let the dice decide
function defend(S,ev){const F=S.fight,A=F.await,f=foe(S,A.f),m=move(S,f);F.await=null;let counter=0;
 for(const id of A.tg){const P=hero(S,id);if(!P||!up(P))continue;const q=A.got[id]||[];
  if(P.f.tr>0){P.f.tr--;const e=eff(S,P);ev.push({e:'snap',who:id,by:A.f});hurt(S,f,A.f,roll(S,[2,6])+fm(e.st.gra)*1.3+(e.b+e.up*1.4)*.9,ev,'trap',{by:id});poise(S,f,A.f,12,ev);if(f.hp<=0)break;if(f.stag){ev.push({e:'saved',who:id});break}}
  for(let i=0;i<m.b.length;i++){if(!up(P))break;let k=q[i]||'x',d20;
   if(k=='r'){d20=die(S,20);const t=d20+dodgeRoll(S,P)+(P.f.br?4:0);k=d20>=18&&!m.heavy?'p':t>=14?'d':t>=8?'g':'x'}
   if(k=='p'&&m.heavy)k='x';
   let n=f.at*m.p*(.9+rnd(S)*.2)*(f.st.chill>0?.7:1)*(P.f.br?.55:1);
   if((k=='x'||k=='g')&&P.f.pal>0&&!m.all&&rnd(S)<.42){P.f.pal--;ev.push({e:'palsave',who:id,n:P.f.pal});continue}
   if((k=='p'||k=='d')&&P.cls=='duelist')edge(S,P,k=='p'?2:1,ev);
   if(k=='p'){ev.push({e:'parry',who:id,by:A.f,d20});poise(S,f,A.f,7*(1+S.land*.1),ev);counter=1;if(has(P,'thread'))heal(S,P,2+S.land,ev);if(f.hp>0&&counter){const [a,b]=strikeRange(S,P,(P.f.rip?1.1:.4)*(has(P,'mirror')?1.5:1));hurt(S,f,A.f,(a+b)/2,ev,'counter',{by:id})}if(f.hp<=0)break;continue}
   if(k=='d'){ev.push({e:'dodge',who:id,by:A.f,d20});if(P.f.rip){const[a,b]=strikeRange(S,P,.8);hurt(S,f,A.f,(a+b)/2,ev,'counter',{by:id});if(f.hp<=0)break}continue}
   if(k=='g')n*=.5;n*=1-(arm(P).red||0);if(P.ar=='inked'&&!P.f.used.inked){P.f.used.inked=1;ev.push({e:'soak',who:id});continue}hurt(S,P,id,n,ev,'foe',{by:A.f,graze:k=='g',d20});
   if(P.ar=='apron'&&f.hp>0)f.st.burn=Math.max(f.st.burn||0,2);
   if(k=='x'&&up(P))for(const s of['bleed','burn','chill'])if(m[s])P.f.st[s]=Math.max(P.f.st[s]||0,m[s]+(s=='chill'?1:0));
  }if(f.hp<=0)break}
 if(f.hp>0&&!f.stag)intent(S,f);next(S,ev)}
function edge(S,P,n,ev){P.f.ed=Math.min(5,(P.f.ed||0)+n);ev.push({e:'edge',who:P.id,n:P.f.ed})}
function swing(S,P,s,t,ev,i){const f=foe(S,t);if(!f||f.hp<=0)return;const e=eff(S,P),d20=die(S,20),tr0=P.w.tr,keen=20-(tr0=='keen'?2:tr0=='noon'?3:0)-Math.max(0,Math.floor(mod(e.st.gra)/4)),crit=d20>=keen||P.f.st.hide;
 let n;if(s.w)n=(roll(S,P.w.d)+wpow(S,P))*s.w;else n=roll(S,s.dc)+fm(e.st[s.m])*1.1+(e.b+e.up*1.4)*.8*(s.c/2);
 if(crit)n*=1.8;else if(d20==1)n*=.5;if(P.f.st.rage>0)n*=1.35;if(f.st.mark>0)n*=1.33;if(f.stag)n*=has(P,'point')?1.88:1.5;if(s.w){P.f.nt++;if(tr0=='hunt'&&f.hp>f.mx*.66)n*=1.33;if(tr0=='drill'&&P.f.n1++)n*=1.33}if(s!==SK.strike&&has(P,'page'))n*=1.125;if(has(P,'apple')&&P.hp<maxHp(S,P)/3)n*=1.33;if(s.spend)n*=1+s.spend*(P.f.ed||0);if(s.burstpal)n*=1+s.burstpal*P.f.pal;
 hurt(S,f,t,Math.max(1,n),ev,'hero',{by:P.id,crit:!!crit,d20,i});if(crit&&tr0=='noon')heal(S,P,maxHp(S,P)*.07,ev);
 if(s.w&&tr0=='toll'&&P.f.nt%3==0){ev.push({e:'toll',who:P.id});S.fight.foes.forEach((g,j)=>{if(g!==f&&g.hp>0)hurt(S,g,'f'+j,n*.5,ev,'item',{by:P.id})})}
 if(f.hp<=0){if(tr0=='reap'&&P.f&&s.w)P.f.s=Math.min(MAXST,P.f.s+1);return}
 let p=s.p;if(P.w.tr=='poise'&&s.w)p+=4;poise(S,f,t,p*(crit?1.4:1),ev);
 const tr=s.w?P.w.tr:'';const b=(s.bleed||0)+(tr=='bleed'?1:0),u=(s.burn||0)+(tr=='burn'?1:tr=='reap'?2:0);if(b)f.st.bleed=Math.min(6,(f.st.bleed||0)+b+(has(P,'tooth')?1:0));if(u)f.st.burn=Math.min(5,Math.max(f.st.burn||0,u)+(has(P,'coal')?1:0));
 if(s.mark)f.st.mark=s.mark;if(s.chill)f.st.chill=2;if(s.leech)heal(S,P,n*s.leech,ev);if(tr=='leech')heal(S,P,1+S.land*.5,ev)}
function useSkill(S,P,k,t,ev){const s=SK[k];if(!s||!P.sk.includes(k)||P.f.s<s.c||(s.once&&P.f.used[k]))return false;const F=S.fight,live=F.foes.map((f,i)=>'f'+i).filter(i=>foe(S,i).hp>0);
 if(s.tg=='foe'&&!live.includes(t))t=live[0];P.f.s-=s.c;if(s.once)P.f.used[k]=1;ev.push({e:'use',who:P.id,k,to:s.tg=='foes'?live:s.tg=='foe'?[t]:s.tg=='ally'?[t||P.id]:s.tg=='self'?[P.id]:S.party.map(p=>p.id)});
 if(s.w||s.dc){const tg=s.tg=='foes'?live:[t];for(let h=0;h<(s.hits||1);h++){for(const x of tg){swing(S,P,s,x,ev,h);if(s===SK.strike&&P.w.tr=='echo'&&rnd(S)<.25){ev.push({e:'echo',who:P.id});swing(S,P,s,x,ev,h)}}}P.f.st.hide=0;if(s.spend)P.f.ed=0;if(s.burstpal)P.f.pal=0}
 if(s.palhit)palHit(S,P,ev);if(s.edge)edge(S,P,s.edge,ev);if(s.trap){P.f.tr=Math.min(3,P.f.tr+s.trap);ev.push({e:'trap',who:P.id,n:P.f.tr})}if(s.pal){P.f.pal=Math.min(3,P.f.pal+s.pal);ev.push({e:'pals',who:P.id,n:P.f.pal})}if(s.rip)P.f.rip=1;
 if(s.steal){gain(S,P,14*tier(S),ev)}
 if(s.hurt)hurt(S,P,P.id,Math.min(P.hp-1,s.hurt),ev,'self');
 const e=eff(S,P),tg=s.tg=='ally'?[hero(S,t)||P]:s.tg=='self'?[P]:s.tg=='others'?(S.party.length>1?S.party.filter(p=>p!==P):[P]):s.tg=='party'?S.party:[];
 for(const x of tg){if(s.heal&&(up(x)||s.tg=='ally'))heal(S,x,roll(S,[s.heal[0],s.heal[1]])+fm(e.st[s.heal[2]])*1.3+e.lv*.45,ev);if(!up(x))continue;if(s.ward){const n=R(s.ward[0]+Math.max(0,fm(e.st[s.ward[1]]))*1.1+S.land*1.5+(s.perpal||0)*P.f.pal);x.f.w=Math.max(x.f.w,n)+(x.f.w?1:0);ev.push({e:'ward',to:x.id,n:x.f.w})}if(s.stam)x.f.s=Math.min(MAXST,x.f.s+1);if(s.cleanse){x.f.st.bleed=x.f.st.burn=x.f.st.chill=0}}
 if(s.taunt)P.f.st.taunt=s.taunt+1;if(s.rage)P.f.st.rage=s.rage+1;if(s.hide)P.f.st.hide=1;return true}
// One dream from each lord, however often you help friends beat them
const dreamt=(p,i)=>p.ars.includes(DREAMS[i].ar)||p.ch.includes(DREAMS[i].ch)||[p.w,...p.bag].some(w=>w.tr==DREAMS[i].tr);
function win(S,ev){const F=S.fight,base={fight:11+5*F.foes.length,elite:38,lord:95}[F.kind];S.phase='loot';S.votes={};
 S.party.forEach(p=>{if(p.hp<=0)p.hp=R(maxHp(S,p)*.3);p.f=null;p.bless=0;if(has(p,'pillow'))heal(S,p,3,ev);gain(S,p,base*tier(S)*(.9+rnd(S)*.2),ev);
  if(F.kind=='elite'){p.sh++;ev.push({e:'shard',to:p.id,n:1});if(rnd(S)<.5)giveWeapon(S,p,1,ev);else giveCharm(S,p,ev)}
  else if(F.kind=='fight'){const w=F.rw;if(w=='gl')gain(S,p,16*tier(S),ev);if(w=='sh'){p.sh++;ev.push({e:'shard',to:p.id,n:1})}if(w=='sip'){p.sips=Math.min(p.mx,p.sips+1);ev.push({e:'sip',to:p.id})}if(w=='weapon'||!w&&rnd(S)<.25)giveWeapon(S,p,0,ev);if(w=='charm')giveCharm(S,p,ev);if(w=='mats')for(let i=0;i<4;i++)giveMat(p,pick(S,Object.keys(MATS)),1,ev)}});
 {const c={};F.foes.forEach(f=>{const k=f.k=='lord'?null:DROP[f.k];if(k)c[k]=(c[k]||0)+(f.big?3:1)});if(F.kind=='lord')for(const k in MATS)c[k]=2;S.party.forEach(p=>{for(const k in c)giveMat(p,k,c[k],ev)})}
 if(F.tale){const t=S.tales[F.tale];if(t?.q){t.q.done=1;ev.push({e:'job',t:t.q.t,n:tale(F.tale).n})}}
 for(const id in S.tales){const q=S.tales[id].q;if(q?.pay){q.pay=0;xp(S,14,ev)}}
 if(F.kind=='lord'){S.phase='slept';S.slept.push(S.names[S.land].lord);S.party.forEach(p=>{p.sh+=2;if(p.home==S.land){p.home++;if(S.land%2==0)p.mx++}if(!p.dr.includes(S.land)&&!dreamt(p,S.land)){p.dr.push(S.land);ev.push({e:'dream',to:p.id,i:S.land})}giveCharm(S,p,ev)})}
 xp(S,{fight:9+4*F.foes.length,elite:32,lord:60}[F.kind],ev);ev.push({e:'won',kind:F.kind})}
function lose(S,ev){S.phase='dead';S.votes={};S.deaths++;if(S.fight.kind=='lord'){S.tries=(S.tries||0)+1;S.back=1}S.party.forEach(p=>{const k=has(p,'coin')?Math.floor(p.gl/2):0,g=p.gl-k;p.gl=k;if(g>0)S.graves[p.id]={land:S.land,step:S.step,off:S.off,gl:g};else delete S.graves[p.id];p.f=null;p.bless=0});ev.push({e:'dead'})}
// ---- things that happen on the road
function outcome(S,P,o,ev){const T=tier(S),e=[];if(o.gl)gain(S,P,o.gl<0?Math.max(-P.gl,o.gl*T):o.gl*T,e);if(o.gl>0)S.party.forEach(p=>{if(p!==P)gain(S,p,o.gl*T*.7,e)});
 if(o.hp){const n=R(maxHp(S,P)*Math.abs(o.hp)/100);if(o.hp>0)S.party.forEach(p=>heal(S,p,maxHp(S,p)*o.hp/100,e));else{const d=Math.min(P.hp-1,R(n*DIFF[S.diff].at));P.hp-=d;e.push({e:'hurt',to:P.id,n:d})}}
 if(o.sh)S.party.forEach(p=>{p.sh+=o.sh;e.push({e:'shard',to:p.id,n:o.sh})});if(o.sip){S.party.forEach(p=>{if(p.sips<p.mx)p.sips++});e.push({e:'sip',to:P.id})}
 if(o.charm)S.party.forEach(p=>giveCharm(S,p,e));if(o.weapon)S.party.forEach(p=>giveWeapon(S,p,o.weapon-1,e));if(o.up){P.w.up<10?(P.w.up++,e.push({e:'up',to:P.id})):P.sh++}
 if(o.bless){S.party.forEach(p=>{p.bless=1;p.curse=0});e.push({e:'bless'})}if(o.curse&&!P.bless){P.curse=1;e.push({e:'curse',to:P.id})}if(o.lore)addLore(S,e);if(o.short){S.short=1;e.push({e:'short'})}if(o.scout){S.scout=1;e.push({e:'scout'})}if(o.promise)S.promise=1;if(o.aid)S.aid[o.aid]=(S.aid[o.aid]||0)+1;if(o.ally)S.ally[o.ally]=1;if(o.f)S.tf[o.f]=1;if(o.j)S.jl.push([S.ev.id,o.j]);if(o.q&&S.ev.kind=='tale')S.tales[S.ev.id].q={...o.q,have:0};
 ev.push(...e);S.ev.out=o.t;S.ev.got=e;S.ev.fight=o.fight||null}
export function evText(S){const v=S.ev;if(!v)return null;if(v.kind=='tale'){const t=tale(v.id),g=t.st[v.n],o=(g.alt||[]).find(([k])=>S.tf[k])?.[1]||{};return{t:t.n,x:o.x||g.x,ch:o.ch||g.ch}}if(v.kind=='place')return PLACES[v.p];if(v.kind=='trader')return{t:'A pedlar\'s barrow',x:'"Everything must go," she says. "Everything must go somewhere, anyway."'};if(v.kind=='ember')return{t:'A small warm patch',x:'Somebody\'s fire, nearly out. Enough left for one good sit.'};return EVENTS.find(e=>e.id==v.id)}
function enter(S,i,who,ev){const p=S.paths[i];S.votes={};ev.push({e:'go',i});let k=p.k;if(k=='odd')k=pick(S,['event','event','fight','trader','elite']);
 if(k=='lord')return startFight(S,ev,'lord');if(k=='tale'){const t=S.tales[p.id];if(t.q.k=='hunt')return startFight(S,ev,'elite',null,{id:p.id,q:t.q});S.phase='event';S.ev={kind:'place',id:p.id,p:t.q.p};ev.push({e:'event'});return}if(k=='fight'||k=='elite')return startFight(S,ev,k=='elite'?'elite':1,null,p);S.phase='event';
 if(k=='event'){const id=p.id||pickEvent(S);S.seen.push(id);S.ev={kind:'event',id}}
 if(k=='ember'){S.ev={kind:'ember',out:null};}
 if(k=='trader'){const T=tier(S);S.ev={kind:'trader',buy:{},it:[{k:'sip',n:'A flask, refilled',c:R(16*T)},{k:'sh',n:'A weapon shard',c:R(34*T)},{k:'charm',n:'A charm from the bottom of the barrow',c:R(85*T)},{k:'weapon',n:'Something sharp in a sack',c:R(60*T)}]}}
 ev.push({e:'event'})}
function tally(S){const ids=S.party.map(p=>p.id);if(!ids.every(i=>S.votes[i]!=null))return null;const c={};ids.forEach(i=>c[S.votes[i]]=(c[S.votes[i]]||0)+1);const m=Math.max(...Object.values(c)),w=Object.keys(c).filter(k=>c[k]==m);return w.includes(String(S.votes[S.host]))?+S.votes[S.host]:+w[0]}
// ---- every input goes through here. Returns what happened, in order, so the screen can act it out. Null: not allowed now.
// A visiting hero comes from someone else's phone, so every field is checked before it is let in.
export function okHero(h){try{if(!h||!Object.hasOwn(CLS,h.cls)||typeof h.id!='string'||h.id.length>40)return null;const N=(v,a,b,d=a)=>Number.isFinite(+v)?Math.min(b,Math.max(a,Math.floor(+v))):d,c=CLS[h.cls],b=makeHero({id:h.id,cls:h.cls,name:String(h.name||'Traveler').slice(0,14)});
 const W=w=>({n:String(w?.n||'Old '+c.types[0]).slice(0,60),t:N(w?.t,0,2),d:c.die,b:N(w?.b,0,20),up:N(w?.up,0,10),tr:Object.hasOwn(TRAITS,w?.tr)?w.tr:'plain'}),L=h.look||{};
 b.look={hue:Math.min(1,Math.max(0,+L.hue||0)),cape:L.cape!==false,hat:L.hat!==false};b.lv=N(h.lv,1,120);b.xp=N(h.xp,0,99999);b.pts=N(h.pts,0,60);for(const k in MATS)b.mt[k]=N(h.mt?.[k],0,999);for(const k in ITEMS)b.it[k]=N(h.it?.[k],0,CARRY);const un=a=>[...new Set(Array.isArray(a)?a:[])];b.ars=un(h.ars).filter(k=>typeof k=='string'&&Object.hasOwn(ARMOUR,k));b.ar=b.ars.includes(h.ar)?h.ar:'';b.dr=un(h.dr).filter(i=>Number.isInteger(i)&&i>=0&&i<6);b.gl=N(h.gl,0,1e7);b.sh=N(h.sh,0,9999);for(const k in b.st)b.st[k]=N(h.st?.[k],c.st[k],30,c.st[k]);b.w=W(h.w);b.bag=(Array.isArray(h.bag)?h.bag:[]).slice(0,6).map(W);
 const ok=a=>[...new Set(Array.isArray(a)?a:[])].filter(k=>typeof k=='string'&&Object.hasOwn(CHARMS,k));b.ch=ok(h.ch);b.home=N(h.home,0,6);b.eq=ok(h.eq).filter(k=>b.ch.includes(k)).slice(0,slots(b));LEARN[h.cls].forEach((x,i)=>{if(x.includes(h.lr?.[i])){b.lr[i]=h.lr[i];if(!b.sk.includes(h.lr[i]))b.sk.push(h.lr[i])}});b.mx=N(h.mx,3,6);b.sips=N(h.sips,0,b.mx);return b}catch(e){return null}}
export function step(S,a){const ev=[];if(!a||typeof a!='object')return null;if(a.i!=null)a.i=a.i|0;const P=hero(S,a.who);S.n++;
 if(a.t=='join'){if(P||S.party.length>=5){return null}const h=okHero(a.hero);if(!h||h.id!=a.who)return null;if(S.phase=='fight'){(S.wait=S.wait||[]).push(h);return[{e:'note',t:h.name+' will join after this fight.'}]}S.party.push(h);h.hp=maxHp(S,h);h.sips=h.mx;ev.push({e:'join',who:h.id,t:h.name});return ev}
 const letIn=()=>{if(S.wait&&S.phase!='fight'){S.wait.forEach(h=>{if(!hero(S,h.id)&&S.party.length<5){S.party.push(h);h.hp=maxHp(S,h);h.sips=h.mx;ev.push({e:'join',who:h.id,t:h.name})}});S.wait=null}};
 if(a.t=='leave'){const id=a.id&&a.who==S.host?a.id:a.who;if(id==S.host)return null;S.wait=(S.wait||[]).filter(h=>h.id!=id);if(!S.wait.length)S.wait=null;const i=S.party.findIndex(p=>p.id==id);if(i<0)return ev;const nme=S.party[i].name;S.party.splice(i,1);delete S.votes[id];ev.push({e:'left',who:id,t:nme});
  if(S.phase=='fight'){const F=S.fight,at=F.order.indexOf(id);if(at>=0){F.order.splice(at,1);if(at<=F.i)F.i--}if(F.await){F.await.tg=F.await.tg.filter(x=>x!=id);if(F.await.tg.every(x=>F.await.got[x]))defend(S,ev)}else if(at==F.i+1)next(S,ev)}else settle(S,ev);return ev}
 if(!P)return null;
 if(a.t=='vote'){if(!['path','event','loot','slept','dead','fire'].includes(S.phase))return null;if(a.i<0){delete S.votes[P.id];return[{e:'vote',who:P.id}]}S.votes[P.id]=a.i;ev.push({e:'vote',who:P.id,i:a.i});settle(S,ev,P);letIn();return ev}
 if(S.phase=='fire'||S.phase=='path'||S.phase=='loot'||S.phase=='event'){
  if(a.t=='level'){if(!(P.pts>0)||!Object.hasOwn(STATS,a.k)||P.st[a.k]>=30)return null;const m=maxHp(S,P);P.pts--;P.st[a.k]++;P.hp=Math.min(maxHp(S,P),P.hp+Math.max(0,maxHp(S,P)-m));return[{e:'level',who:P.id,k:a.k}]}
  if(a.t=='equip'){const w=P.bag[a.i];if(!w)return null;P.bag[a.i]=P.w;P.w=w;return[{e:'equip',who:P.id}]}
  if(a.t=='drop'){const w=P.bag[a.i];if(!w||isLord(w))return null;P.bag.splice(a.i,1);P.sh++;P.mt.iron=(P.mt.iron||0)+2;return[{e:'shard',to:P.id,n:1}]}
  if(a.t=='don'){if(a.k&&!P.ars.includes(a.k))return null;P.ar=a.k||'';return[{e:'equip',who:P.id}]}
  if(a.t=='wear'){if(!P.ch.includes(a.k))return null;const i=P.eq.indexOf(a.k);if(i>=0)P.eq.splice(i,1);else{if(P.eq.length>=slots(P))P.eq.shift();P.eq.push(a.k)}P.hp=Math.min(P.hp,maxHp(S,P));return[{e:'equip',who:P.id}]}}
 if(S.phase=='fire'){
  if(a.t=='talk'){tidy(S);const t=company(S).find(t=>t.id==a.id);if(!t)return null;S.phase='event';S.votes={};S.ev={kind:'tale',id:t.id,n:S.tales[t.id].s,back:1};return[{e:'event'}]}
  if(a.t=='walk'){if(P.id!=S.host||S.step<LAST||!S.back)return null;S.back=0;S.step=S.fire=FIRES[1];return(toFire(S,ev),ev)}
  if(a.t=='make'){const it=Object.hasOwn(ITEMS,a.k)&&ITEMS[a.k];if(!it||(P.it[a.k]||0)>=CARRY||!canPay(P,it.c))return null;pay(P,it.c);P.it[a.k]=(P.it[a.k]||0)+1;return[{e:'made',who:P.id,n:it.n}]}
  if(a.t=='forge'){const c=Object.hasOwn(FORGE,a.k)&&FORGE[a.k];if(!c||P.w.tr==a.k||isLord(P.w)||!canPay(P,c))return null;pay(P,c);P.w.tr=a.k;return[{e:'made',who:P.id,n:TRAITS[a.k].n+' weapon'}]}
  if(a.t=='sew'){const r=Object.hasOwn(ARMOUR,a.k)&&ARMOUR[a.k];if(!r||!r.c||P.ars.includes(a.k)||!canPay(P,r.c))return null;pay(P,r.c);P.ars.push(a.k);if(!P.ar)P.ar=a.k;return[{e:'made',who:P.id,n:r.n}]}
  if(a.t=='dream'){const g=DREAMS[a.i];if(!g||!P.dr.includes(a.i)||!['w','a','c'].includes(a.k))return null;P.dr=P.dr.filter(i=>i!=a.i);let n;
   if(a.k=='w'){const w=dreamWeapon(P,a.i);n=w.n;P.bag.push(P.w);P.w=w;trimBag(P)}else if(a.k=='a'){n=ARMOUR[g.ar].n;if(!P.ars.includes(g.ar))P.ars.push(g.ar);P.ar=g.ar}else{n=CHARMS[g.ch].n;if(!P.ch.includes(g.ch))P.ch.push(g.ch);if(P.eq.length>=slots(P))P.eq.shift();P.eq.push(g.ch);P.hp=Math.min(P.hp,maxHp(S,P))}return[{e:'made',who:P.id,n,dream:1}]}
  if(a.t=='stitch'){if(!stitchable(S,P).includes(a.k)||!canPay(P,STITCH))return null;pay(P,STITCH);P.ch.push(a.k);if(P.eq.length<slots(P))P.eq.push(a.k);return[{e:'made',who:P.id,n:CHARMS[a.k].n}]}
  if(a.t=='up'){const c=upCost(P);if(P.w.up>=10||P.gl<c.gl||P.sh<c.sh)return null;P.gl-=c.gl;P.sh-=c.sh;P.w.up++;return[{e:'up',to:P.id}]}
  if(a.t=='learn'){const i=learnable(P);if(i<0||!LEARN[P.cls][i].includes(a.k)||P.sk.includes(a.k))return null;P.lr[i]=a.k;P.sk.push(a.k);return[{e:'learn',who:P.id,k:a.k}]}
  if(a.t=='diff'&&P.id==S.host&&DIFF[a.k]){S.diff=a.k;return[{e:'diff',k:a.k}]}}
 if(S.phase=='event'&&a.t=='buy'&&S.ev.kind=='trader'){const it=S.ev.it[a.i];if(!it||P.gl<it.c||(S.ev.buy[P.id]||[]).includes(a.i))return null;P.gl-=it.c;(S.ev.buy[P.id]=S.ev.buy[P.id]||[]).push(a.i);if(it.k=='sip')P.sips=Math.min(P.mx,P.sips+1);if(it.k=='sh'){P.sh++}if(it.k=='charm')giveCharm(S,P,ev);if(it.k=='weapon')giveWeapon(S,P,1,ev);ev.push({e:'bought',who:P.id,n:it.n});return ev}
 if(S.phase!='fight')return null;const F=S.fight;
 if(a.t=='def'){if(!F.await||!F.await.tg.includes(P.id)||F.await.got[P.id])return null;F.await.got[P.id]=a.q;if(F.await.tg.every(x=>F.await.got[x]))defend(S,ev);letIn();return ev}
 if(F.await||F.order[F.i]!=P.id)return null;
 if(a.t=='use'){if(!useSkill(S,P,a.k,a.to,ev))return null}
 else if(a.t=='sip'){if(P.sips<1||P.f.s<1&&!(has(P,'order')&&!P.f.used.sip)||P.hp>=maxHp(S,P))return null;P.sips--;if(has(P,'order')&&!P.f.used.sip)P.f.used.sip=1;else P.f.s--;ev.push({e:'use',who:P.id,k:'sip',to:[P.id]});heal(S,P,sipHeal(S,P),ev)}
 else if(a.t=='item'){const it=Object.hasOwn(ITEMS,a.k)&&ITEMS[a.k];if(!it||!(P.it[a.k]>0)||P.f.s<1)return null;const live=F.foes.map((f,i)=>'f'+i).filter(i=>foe(S,i).hp>0),t=live.includes(a.to)?a.to:live[0];P.it[a.k]--;P.f.s--;ev.push({e:'item',who:P.id,k:a.k,to:it.tg=='foes'?live:it.tg=='foe'?[t]:[P.id]});
  if(a.k=='poultice'){heal(S,P,maxHp(S,P)*.38,ev);P.f.st.bleed=P.f.st.burn=P.f.st.chill=0}
  if(a.k=='firepot')for(const x of live){const f=foe(S,x);hurt(S,f,x,(5+S.land*4.5)*(.9+rnd(S)*.2)*(S.party.length>1?1.3:1),ev,'item',{by:P.id});if(f.hp>0){f.st.burn=Math.max(f.st.burn||0,3);poise(S,f,x,4,ev)}}
  if(a.k=='chime')poise(S,foe(S,t),t,22*(1+S.land*.18),ev);
  if(a.k=='smoke')P.f.st.hide=1;if(a.k=='oil')P.f.st.rage=4}
 else if(a.t=='help'){const q=hero(S,a.to);if(!q||up(q)||P.f.s<2)return null;P.f.s-=2;ev.push({e:'use',who:P.id,k:'help',to:[q.id]});heal(S,q,maxHp(S,q)*.35,ev)}
 else if(a.t=='brace'){if(P.f.s<1)return null;P.f.s--;P.f.br=1;ev.push({e:'brace',who:P.id});if(has(P,'hush'))heal(S,P,maxHp(S,P)*.08,ev);next(S,ev);letIn();return ev}
 else if(a.t=='end'){ev.push({e:'end',who:P.id});next(S,ev);letIn();return ev}else return null;
 if(!F.foes.some(f=>f.hp>0))win(S,ev);else if(P.f&&P.f.s<=0)next(S,ev);letIn();return ev}
function settle(S,ev,P){const c=tally(S);if(c==null)return;
 if(S.phase=='path')return enter(S,Math.min(Math.max(0,c),S.paths.length-1),P,ev);
 if(S.phase=='loot')return arrive(S,ev);
 if(S.phase=='dead'){S.step=S.fire;S.short=0;S.fight=null;toFire(S,ev,0);return}
 if(S.phase=='slept'){S.fight=null;S.scout=0;if(S.land>=LANDS.length-1){S.phase='end';ev.push({e:'theend'});return}S.land++;S.tries=0;S.back=0;S.step=0;S.fire=0;S.graves={};ev.push({e:'land'});return toFire(S,ev,0)}
 if(S.phase=='fire'){if(S.short&&S.step<LAST-1){S.short=0;S.step+=1;ev.push({e:'shortcut'})}S.step++;return toPath(S,ev)}
 if(S.phase=='event'){const v=S.ev;if(v.out!=null){const f=v.fight;if(f)return startFight(S,ev,1,f);if(v.back){S.phase='fire';S.votes={};S.ev=null;ev.push({e:'back'});return}if(S.short&&S.step+1<LAST&&!FIRES.includes(S.step+1)){S.short=0;S.step++;ev.push({e:'shortcut'})}return arrive(S,ev)}
  if(v.kind=='trader'){v.out='"Mind how you go," she says. "Or don\'t. I\'ll be here either way."';v.got=[];return arrive(S,ev)}
  if(v.kind=='ember'){S.votes={};outcome(S,P||S.party[0],{t:'You sit until your hands stop shaking.',hp:45,sip:1},ev);ev.push({e:'out'});return}
  const x=evText(S),ch=x.ch[Math.min(Math.max(0,c),x.ch.length-1)];const by=S.party.filter(p=>S.votes[p.id]==c&&p.hp>0);let who=by[0]||S.party[0];if(ch[1])by.forEach(p=>{if(check(S,p,ch[1])>check(S,who,ch[1]))who=p});S.votes={};
  if(ch[1]){const d20=die(S,20),m=check(S,who,ch[1]),dc=ch[2]+Math.floor(S.land*.8),ok=d20==20||(d20!=1&&d20+m>=dc);who.bless=0;ev.push({e:'check',who:who.id,st:ch[1],d20,m,dc,ok});v.roll={who:who.id,st:ch[1],d20,m,dc,ok};outcome(S,who,ok?ch[3]:ch[4],ev)}else outcome(S,who,ch[3],ev);
  if(v.kind=='tale'){const s=S.tales[v.id];s.s++;s.last=slot(S);if(s.q?.done)s.q=null}
  if(v.kind=='place'){const q=S.tales[v.id].q;q.done=1;ev.push({e:'job',t:q.t,n:tale(v.id).n})}if(!v.fight&&v.kind!='ember'){const n=ev.length;xp(S,v.kind=='place'?16:v.roll?.ok?11:7,ev);v.got=[...(v.got||[]),...ev.slice(n)]}if(v.kind=='event'&&!v.fight&&(v.roll?.ok||rnd(S)<.4)){const n=ev.length;S.party.forEach(p=>giveMat(p,'herb',2,ev));v.got.push(...ev.slice(n))}ev.push({e:'out'})}}
export const dcOf=(S,ch)=>ch[2]+Math.floor(S.land*.8);
