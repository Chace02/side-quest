// The rules that do not need a clock: levels, gear, crafting, people, events, and what is saved.
// The live part, moving and fighting, is in sim.js.
import {STATS,CLS,SK,LEARN,LEARN_AT,TRAITS,CHARMS,FOES,LANDS,EVENTS,NAMES,MATS,DROP,FORGE,ARMOUR,DREAMS} from './data.js';import {KIND,OWN,kindOf,RESHAPE,RELIC,KEEPSAKE,DEN,LOW,WX,GRUDGE,RIVALN,RIVALT,HOMELY,LOWN} from './data2.js';import {SUB,pathsOf,subF,PATH_AT,PATH_COST,SWAP} from './data3.js';import {TALES,PLACES} from './tales.js';
import {BASE,OWNM,RARE,ROAM,RECIPES,recipe,knows,OLDBAG,FISH,BITES,SITES} from './craft.js';import {makeLand,makeLow,makeHome,seeded} from './world.js';import {fixLook,anyLook,packLook,openLook} from './look.js';
export const FIRES=[0,6,12];
export const DIFF={gentle:{n:'Gentle',at:.7,hp:.85},tough:{n:'Tough but fair',at:1,hp:1},grim:{n:'Grim',at:1.22,hp:1.15}};
export const GV=9;
const deep=S=>S.land+(S.ng||0)*6,tier=S=>1+deep(S)*.55,up=P=>P.hp>0;
// ---- dice
export function rnd(S){let t=(S.r=(S.r+0x6D2B79F5)|0);t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}
const die=(S,n)=>1+Math.floor(rnd(S)*n),roll=(S,[n,s])=>{let t=0;for(let i=0;i<n;i++)t+=die(S,s);return t},pick=(S,a)=>a[Math.floor(rnd(S)*a.length)],R=Math.round;
export const mod=v=>Math.floor((v-10)/2),fm=v=>(v-10)/2;
// ---- people
export const need=lv=>24+lv*9+Math.floor(lv*lv*.55);
// Experience is never lost. Each level gives a point to spend on whatever you like
function xp(S,n,ev){n=Math.round(n*(1+deep(S)*.95));S.party.forEach(p=>{p.xp=(p.xp||0)+n;ev.push({e:'xp',to:p.id,n});let up=0;const m0=maxHp(S,p);while(p.lv<60&&p.xp>=need(p.lv)){p.xp-=need(p.lv);p.lv++;p.pts=(p.pts||0)+1;up=1}if(up){{const g=maxHp(S,p)-m0;if(p.hp>0)p.hp+=g;ev.push({e:'lvup',to:p.id,lv:p.lv,hp:g})}}})}
const nm=S=>{let n=pick(S,NAMES.a)+pick(S,NAMES.b);return n[0].toUpperCase()+n.slice(1).toLowerCase()};
export function makeWeapon(S,cls,q=0){const c=CLS[cls],tr=pick(S,Object.keys(TRAITS).filter(k=>!TRAITS[k].lord&&!TRAITS[k].rec)),y=q!=null&&q.y?q.y:rnd(S)<.45?pick(S,Object.keys(KIND)):OWN[cls],ty=KIND[y].ty,t=pick(S,ty),Q=q?.q??q;
 return{n:`${pick(S,NAMES.adj)} ${t}`+(rnd(S)<.5?` of ${pick(S,NAMES.who)}`:''),t:ty.indexOf(t),y,d:c.die,b:Math.floor((S.land||0)*1.5+(S.ng||0)*8+(+Q||0)*1.2+rnd(S)*2),up:0,tr}}
// Everyone has one person who has not forgiven them. This one is yours
export function makeRival(id,ng=0){let h=7;for(const c of String(id))h=(h*31+c.charCodeAt(0))|0;const r=seeded(h^(ng*977)),p=a=>a[r()*a.length|0],c=p(Object.keys(CLS)),y=r()<.6?OWN[c]:p(Object.keys(KIND));return{n:p(RIVALN),ti:p(RIVALT),c,y,w:packLook(anyLook(c,r)),g:r()*GRUDGE.length|0,i:0,won:0,lost:0,tr:0,at:''}}
export const rivalName=v=>`${v.n} ${v.ti}`;
export function makeHero(o){const c=CLS[o.cls];return{id:o.id,name:o.name,cls:o.cls,look:fixLook(o.look,o.cls),lv:1,xp:0,pts:0,mt:{},kn:[],fs:{},ars:[],ar:'',au:{},sub:'',dr:[],gl:0,sh:0,st:{...c.st},w:{n:'Traveller\'s '+c.types[0],t:0,y:OWN[o.cls],d:c.die,b:0,up:0,tr:'plain'},rv:makeRival((o.id=='me'?o.name+o.cls+Math.random():o.id)+''),mnt:0,hx:0,bag:[],ch:[],eq:[],sk:['strike',...c.sk],lr:[0,0,0],sips:3,mx:3,home:0,hp:0,bless:0,curse:0,f:null}}
export function newWorld(hero,seed,diff='tough'){const S={v:2,gv:GV,r:seed|0,seed:seed|0,host:hero.id,diff,land:0,fire:0,phase:'fire',party:[hero],names:[],tales:{},tf:{},aid:{},ally:{},jl:[],seen:[],lore:[],grave:null,deaths:0,promise:0,slept:[],met:[],ev:null};
 LANDS.forEach(l=>S.names.push({place:pick(S,l.n),lord:l.lord.nm||nm(S),ti:pick(S,l.lord.ti)}));fresh(S);hero.hp=maxHp(S,hero);hero.sips=hero.mx;tidy(S);return S}
// What has happened in this land. Everything else about it comes from the seed
export function fresh(S){const evs={};for(let i=0;i<5;i++){const id=pickEvent(S,Object.values(evs).map(id=>({id})));evs['ev'+i]=id}S.at='';S.shop='';S.o={bt:{},wx:rollSky(S),camps:[0],lamps:[],done:{},kc:{},map:'',evs,lord:0,mark:0};S.fire=0;S.grave=null;S.scout=0}
const rollSky=S=>{const l=WX[LANDS[S.land].k];return l[Math.floor(rnd(S)*l.length)]};
export const landOf=S=>S.at=='home'?makeHome():S.at=='low'?makeLow(LANDS[S.land].k,(S.seed^(S.land*4447+97))>>>0):makeLand(LANDS[S.land].k,(S.seed^(S.land*7919+13))>>>0);
// Journeys from the turn-based game keep the hero, the story so far and the land they had reached
export function upgrade(S){if((S.gv||0)>=GV)return S;S.party.forEach(p=>p.look=fixLook(p.look,p.cls));S.party.forEach(p=>{p.w.y=p.w.y||OWN[p.cls];p.bag.forEach(w=>w.y=w.y||OWN[p.cls]);p.rv=p.rv||makeRival(p.name+p.cls+(S.seed|0));p.hx=p.hx||0;p.mnt=p.mnt??(S.land>0?1:0)});if(S.o&&!S.o.wx)S.o.wx='clear';S.at='';S.shop='';S.party.forEach(tidyPack);if(S.gv>=5&&S.gv<GV){S.gv=GV;if(S.phase!='end')regrow(S);return S}const g=S.gv||0;S.seed=S.names.reduce((a,n)=>[...n.lord+n.place].reduce((q,c)=>(q*31+c.charCodeAt(0))|0,a),7);S.party=S.party.filter(p=>p.id==S.host).slice(0,1);
 for(const k of['tales','tf','aid','ally'])S[k]=S[k]||{};for(const k of['jl','lore','slept','seen','met'])S[k]=S[k]||[];S.party.forEach(p=>{const d=makeHero({id:p.id,cls:p.cls,name:p.name});for(const k in d)if(p[k]==null)p[k]=d[k];if(g<4)p.dr=[0,1,2,3,4,5].filter(i=>i<(p.home||0)&&i<S.land);p.f=null;p.bless=p.curse=0;const l=Object.values(S.graves||{})[0];if(l?.gl)p.gl+=l.gl});
 for(const k of['fight','paths','votes','graves','folk','q','off','short','wait','step','back','n'])delete S[k];S.ev=null;S.gv=GV;if(S.phase!='end'){if(S.phase=='slept'&&S.land<LANDS.length-1)S.land++;S.phase='fire'}fresh(S);tidy(S);const p=S.party[0];p.hp=maxHp(S,p);p.sips=p.mx;return S}
// The lands are open country now. Whatever you were in the middle of is still there: lamps, promises, the lord. The rest has grown over
function regrow(S){const o=S.o||{},P=S.party[0];if(S.grave?.gl)P.gl+=S.grave.gl;S.grave=null;S.o={...o,bt:{},kc:{},map:'',map2:'',camps:[0],lamps:o.lamps||[],done:Object.fromEntries(Object.entries(o.done||{}).filter(([k])=>/^(ev\d|den|lowboss|rvfin|hunt)/.test(k)))};S.fire=0;if(S.phase!='slept')S.phase='fire';S.ev=null;S.new9=1}
// Nobody carries a bag of odds and ends any more: it goes back to being what it was made of
function tidyPack(p){p.mt=p.mt||{};for(const k in p.it||{})if(OLDBAG[k])for(const m in OLDBAG[k])p.mt[m]=(p.mt[m]||0)+OLDBAG[k][m]*Math.max(0,Math.min(9,p.it[k]|0));delete p.it;p.fs=p.fs||{};p.kn=[...new Set([...(p.kn||[]),...Object.keys(MATS).filter(k=>p.mt[k]>0)])]}
export const hero=S=>S.party[0];
// Friends are brought to the host's level while they visit, up or down. Their real numbers are never touched.
export function eff(S,P){const h=S.sync,o={lv:P.lv,st:P.st,b:Math.min(P.w.b,3+P.lv*.7),up:P.w.up};if(!h||P.lv==h.lv&&P.w.up==h.up)return o;
 const base=CLS[P.cls].st,g=CLS[P.cls].grow,st={...base},want=h.lv-1,have=P.lv-1;let left=want;if(have>0)for(const k in base){const a=Math.min(left,Math.floor((P.st[k]-base[k])*want/have));st[k]+=a;left-=a}for(let i=0;left>0;i++,left--)st[g[i%5<2?0:i%5<4?1:2]]++;return{lv:h.lv,st,b:Math.max(0,h.b),up:h.up}}
export const has=(P,k)=>P.eq.includes(k);
export const maxHp=(S,P)=>{const e=eff(S,P);return R((12+e.st.vig*1.5+e.lv*1.6)*(has(P,'drop')?1.08:1)+(has(P,'moth')?6:0))};
export const sipHeal=(S,P)=>{const e=eff(S,P);return R(9+e.lv*.9+fm(e.st.hrt)*1.2+(has(P,'spoon')?5:0))};
const GEAR={mig:'glove',gra:'feather',wit:'lens',hrt:'mask'};
export const check=(S,P,st)=>mod(eff(S,P).st[st])+(GEAR[st]&&has(P,GEAR[st])?2:0)+(P.ar=='mantle'?2:0)+(P.bless?2:0)-(P.curse?2:0);
const wpow=(S,P)=>{const e=eff(S,P),c=CLS[P.cls];return e.b+e.up*1.4+Math.max(0,fm(e.st[c.main])*1.1)};
export const strikeRange=(S,P,k=1)=>{const w=wpow(S,P),d=P.w.d;return[Math.max(1,R((d[0]+w)*k)),R((d[0]*d[1]+w)*k)]};
export const skRange=(S,P,s)=>{const e=eff(S,P);if(s.w)return strikeRange(S,P,s.w);if(!s.dc)return null;const b=fm(e.st[s.m])*1.1+(e.b+e.up*1.4)*.8*(s.c/2);return[Math.max(1,R(s.dc[0]+b)),R(s.dc[0]*s.dc[1]+b)]};
export const upCost=P=>({sh:1+Math.floor(P.w.up/2),gl:30+P.w.up*30});
export const learnable=P=>LEARN[P.cls].findIndex((x,i)=>P.lv>=LEARN_AT[i]&&!P.lr[i]);
function gain(S,P,g,ev){g=R(g);if(g>0&&P.w.tr=='glim')g=R(g*1.25);if(g>0&&has(P,'gilt'))g=R(g*1.2);P.gl=Math.max(0,P.gl+g);ev.push({e:'gl',to:P.id,n:g})}
function giveCharm(S,P,ev){const all=Object.keys(CHARMS).filter(k=>!CHARMS[k].lord&&!CHARMS[k].rec&&!P.ch.includes(k));if(!all.length)return gain(S,P,40*tier(S),ev);const k=pick(S,all);P.ch.push(k);if(P.eq.length<slots(P))P.eq.push(k);ev.push({e:'charm',to:P.id,k})}
export const slots=P=>{const h=Math.max(P.home,P.hx||0);return 2+(h>1?1:0)+(h>3?1:0)};
export const upMax=S=>10+5*Math.min(2,S.ng||0);
const isLord=w=>!!TRAITS[w.tr]?.lord,trimBag=P=>{while(P.bag.length>6){const i=P.bag.findIndex(w=>!isLord(w));P.bag.splice(Math.max(0,i),1)}};
function giveWeapon(S,P,q,ev){const w=makeWeapon(S,P.cls,q);P.bag.push(w);trimBag(P);ev.push({e:'weapon',to:P.id,w})}
function heal(S,P,n,ev){const m=maxHp(S,P),a=Math.min(m-P.hp,R(n));if(P.hp<=0&&n>0)ev.push({e:'revive',to:P.id});P.hp+=a;ev.push({e:'heal',to:P.id,n:a,hp:P.hp})}
function addLore(S,ev){const l=LANDS[S.land].lore,i=l.findIndex((_,i)=>!S.lore.includes(S.land+'.'+i));if(i>=0){S.lore.push(S.land+'.'+i);ev.push({e:'lore',t:l[i]})}}
// ---- crafting
const tyOf=P=>KIND[kindOf(P)].ty[P.w.t%3];
export const relicWeapon=(S,P,i)=>({n:RELIC[i].pre+' '+tyOf(P),t:P.w.t%3,y:kindOf(P),d:CLS[P.cls].die,b:Math.round(3.5+i*1.7)+(S.ng||0)*7,up:P.w.up,tr:RELIC[i].tr});
export const dreamWeapon=(P,i)=>({n:DREAMS[i].pre+' '+tyOf(P),t:P.w.t%3,y:kindOf(P),d:CLS[P.cls].die,b:Math.round(3.5+i*1.7),up:P.w.up,tr:DREAMS[i].tr});
const arm=P=>ARMOUR[P.ar]||{};
// Armour can be worked on too. Each step soaks a little more, and any piece can go all the way
export const armUp=(P,k)=>P.au?.[k]|0,armMax=S=>5+2*Math.min(2,S.ng||0),soakOf=(P,k)=>Math.min(.34,(ARMOUR[k]?.red||0)+armUp(P,k)*.015),soak=P=>P.ar?soakOf(P,P.ar):0;
const ARMM={briar:'thread',bellp:'iron',vigil:'iron',tidec:'thread',kilnp:'iron',sunm:'iron',nightc:'wax',hornh:'bone',coat:'thread',mail:'iron',waxed:'wax',hide:'thread',vest:'thread',wall:'iron',inked:'wax',apron:'bone',mantle:'thread'};
export const armCost=(P,k)=>{const l=armUp(P,k);return{gl:30+l*30,c:{[ARMM[k]||'thread']:2+l,...(l>1?{[ARMM[k]=='iron'?'bone':'iron']:l-1}:{})}}};
export const canPath=P=>P.lv>=PATH_AT&&!P.sub;
// How much harder you would hit after one more step at the anvil
export const upPct=(S,P)=>{const[a,b]=strikeRange(S,P),w=P.w.up,q={...P,w:{...P.w,up:w+1}},e=wpow(S,P),n=(P.w.d[0]+P.w.d[0]*P.w.d[1])/2;return R(((n+e+1.4)/(n+e)-1)*100)},wUpPct=(S,P)=>{const n=(P.w.d[0]+P.w.d[0]*P.w.d[1])/2,e=wpow(S,P),u=P.w.up*1.4;return R((n+e)/Math.max(1,n+e-u)*100-100)};
export const canPay=(P,c)=>Object.keys(c).every(k=>(P.mt[k]||0)>=c[k]);
const pay=(P,c)=>{for(const k in c)P.mt[k]-=c[k]};
const giveMat=(P,k,n,ev)=>{P.mt[k]=(P.mt[k]||0)+n;ev.push({e:'mat',to:P.id,k,n});if(!(P.kn=P.kn||[]).includes(k)){P.kn.push(k);const l=RECIPES.filter(r=>r.u==k);if(l.length)ev.push({e:'recipes',to:P.id,k,n:l.length})}},odds=(S,P,n,ev)=>{for(let i=0;i<n;i++)giveMat(P,pick(S,BASE),1,ev)};
// ---- the people at the fire
const slot=S=>S.land*3+FIRES.indexOf(S.fire),tale=id=>TALES.find(t=>t.id==id);
export const wants=(S,k)=>TALES.filter(t=>S.tales[t.id]?.q&&!S.tales[t.id].q.done&&(!k||S.tales[t.id].q.k==k)).map(t=>({id:t.id,n:t.n,q:S.tales[t.id].q}));
export function company(S){if(S.phase!='fire'&&!(S.phase=='event'&&S.ev?.kind=='tale'))return[];const sl=slot(S);return TALES.filter(t=>{const s=S.tales[t.id]||{s:0,last:-1};if(s.q&&!s.q.done)return false;const g=t.st[s.s];return g&&sl>=g.sl&&s.last!=sl&&!(g.mx!=null&&sl>g.mx)}).slice(0,3)}
// A chapter that was missed is skipped, so nobody waits for ever
function tidy(S){const sl=slot(S);for(const t of TALES){const s=S.tales[t.id]=S.tales[t.id]||{s:0,last:-1};while(t.st[s.s]&&t.st[s.s].mx!=null&&sl>t.st[s.s].mx){s.q=null;s.s=t.st[s.s].late??s.s+1}}}
function deed(S,k,ev,fo){for(const w of wants(S,k)){if(fo&&w.q.fo!=fo)continue;w.q.have=(w.q.have||0)+1;const need=w.q.need||1;if(w.q.have>=need){w.q.done=1;ev.push({e:'job',t:w.q.t,n:w.n});xp(S,14,ev)}else ev.push({e:'jobstep',t:w.q.t,have:w.q.have,need})}}
function pickEvent(S,out=[]){let a=EVENTS.filter(e=>!S.seen.includes(e.id)&&!out.some(o=>o.id==e.id));if(!a.length){S.seen=S.seen.slice(-6);a=EVENTS.filter(e=>!S.seen.includes(e.id))}return pick(S,a).id}
// Foes grow with the land, the road, the size of the party, and with a party that has out-levelled the road
export const ahead=S=>Math.max(0,(S.sync?S.sync.lv:hero(S).lv)-(5+S.land*5+(S.ng||0)*30));
function outcome(S,P,o,ev){const T=tier(S),e=[];if(o.gl)gain(S,P,o.gl<0?Math.max(-P.gl,o.gl*T):o.gl*T,e);if(o.gl>0)S.party.forEach(p=>{if(p!==P)gain(S,p,o.gl*T*.7,e)});
 if(o.hp){const n=R(maxHp(S,P)*Math.abs(o.hp)/100);if(o.hp>0)S.party.forEach(p=>heal(S,p,maxHp(S,p)*o.hp/100,e));else{const d=Math.min(P.hp-1,R(n*DIFF[S.diff].at));P.hp-=d;e.push({e:'hurt',to:P.id,n:d})}}
 if(o.sh)S.party.forEach(p=>{p.sh+=o.sh;e.push({e:'shard',to:p.id,n:o.sh})});if(o.sip){S.party.forEach(p=>{if(p.sips<p.mx)p.sips++});e.push({e:'sip',to:P.id})}
 if(o.charm)S.party.forEach(p=>giveCharm(S,p,e));if(o.weapon)S.party.forEach(p=>giveWeapon(S,p,o.weapon-1,e));if(o.up){P.w.up<upMax(S)?(P.w.up++,e.push({e:'up',to:P.id})):P.sh++}
 if(o.bless){S.party.forEach(p=>{p.bless=1;p.curse=0});e.push({e:'bless'})}if(o.curse&&!P.bless){P.curse=1;e.push({e:'curse',to:P.id})}if(o.lore)addLore(S,e);if(o.rv&&P.rv){P.rv.tr=Math.max(-9,Math.min(9,P.rv.tr+o.rv))}if(o.rvw&&P.rv){const w=makeWeapon(S,P.cls,{y:P.rv.y,q:o.rvw});w.n=`${P.rv.n}'s ${KIND[w.y].ty[w.t]}`;P.bag.push(w);trimBag(P);e.push({e:'weapon',to:P.id,w})}if(o.token&&!P.ch.includes('token')){P.ch.push('token');e.push({e:'charm',to:P.id,k:'token'})}if(o.stand)S.ally.rival=1;if(o.short){S.o.mark|=1;e.push({e:'short'})}if(o.scout){S.scout=1;S.o.mark|=2;e.push({e:'scout'})}if(o.promise)S.promise=1;if(o.aid)S.aid[o.aid]=(S.aid[o.aid]||0)+1;if(o.ally)S.ally[o.ally]=1;if(o.f)S.tf[o.f]=1;if(o.j)S.jl.push([S.ev.id,o.j]);if(o.q&&S.ev.kind=='tale')S.tales[S.ev.id].q={...o.q,have:0};
 ev.push(...e);S.ev.out=o.t;S.ev.got=e;S.ev.fight=o.fight||null}
export function evText(S){const v=S.ev;if(!v)return null;if(v.kind=='tale'){const t=tale(v.id),g=t.st[v.n],o=(g.alt||[]).find(([k])=>S.tf[k])?.[1]||{};return{t:t.n,x:o.x||g.x,ch:o.ch||g.ch}}if(v.kind=='place')return PLACES[v.p];if(v.kind=='rival')return rivalText(S,v);if(v.kind=='trader')return{t:'A pedlar\'s barrow',x:'"Everything must go," she says. "Everything must go somewhere, anyway."'};if(v.kind=='ember')return{t:'A small warm patch',x:'Somebody\'s fire, nearly out. Enough left for one good sit.'};return EVENTS.find(e=>e.id==v.id)}
// What they say when they are sitting in the mud, and what you can do about it
function rivalText(S,v){const R1=hero(S).rv,G=GRUDGE[R1.g],nm=rivalName(R1);
 if(v.fin)return{t:nm,x:`Someone is already sitting at the fire, with two cups. "${G.end}"`,ch:[['Take the cup. "Together, then"',null,0,{t:`${R1.n} stands up, and picks up their ${KIND[R1.y].ty[0].toLowerCase()}. "I should like it noted that I am still annoyed," they say. They will be beside you when you walk through the mist.`,rv:1,token:1,stand:1,j:`${nm} came to the last fire and stayed. They will stand with you against the King.`}],['"One last time. Properly"',null,0,{t:`${R1.n} looks relieved. "I brought the good one," they say.`,fight:'rival',j:`${nm} asked for one last duel, and you said yes.`}]]};
 const say=v.st==0?`"You do not remember me," they say, from the ground. "${G.o}"`:`"${G.me[Math.min(4,v.st-1)]}"`;
 return{t:nm,x:`${R1.n} sits down heavily and puts the ${KIND[R1.y].ty[0].toLowerCase()} across their knees. ${say}`,ch:[['Offer a hand up',null,0,{t:pickBy(v.st,[`They look at the hand for a long time. Then they take it, and let go rather quickly. "This changes nothing," they say. They leave something behind, on purpose, badly.`,`They take it without looking this time. "Your guard drops on the left," they say. "I am only telling you because it is embarrassing to watch."`,`"Stop being decent," says ${R1.n}. "It makes it very hard to concentrate."`]),rv:1,sh:1,rvw:1,bless:1,j:`${nm} came after you, and lost. You helped them up.`}],['Take what they are carrying',null,0,{t:`You take the ${KIND[R1.y].ty[0].toLowerCase()}. They watch you do it. "There," says ${R1.n}. "Now I have two reasons."`,rv:-1,sh:2,gl:22,rvw:2,j:`${nm} came after you, and lost. You kept their weapon.`}],['Say sorry','hrt',10,{t:`You mean it, and it shows. ${R1.n} opens their mouth and closes it again. "I had a whole speech," they say. They walk off, and forget to be angry until they are nearly out of sight.`,rv:2,sh:1,rvw:1,charm:1,j:`You told ${nm} you were sorry. It went in.`},{t:`It comes out wrong. It comes out as "sorry you feel that way". ${R1.n} goes very still. "Next time," they say, "I am bringing a bigger one."`,sh:1,rvw:1,j:`You tried to apologise to ${nm}. You will need to practise.`}]]}}
const pickBy=(i,a)=>a[i%a.length];
export const dcOf=(S,ch)=>ch[2]+Math.floor(S.land*.8);
export function okHero(h){try{if(!h||!Object.hasOwn(CLS,h.cls)||typeof h.id!='string'||h.id.length>40)return null;const N=(v,a,b,d=a)=>Number.isFinite(+v)?Math.min(b,Math.max(a,Math.floor(+v))):d,c=CLS[h.cls],b=makeHero({id:h.id,cls:h.cls,name:String(h.name||'Traveller').slice(0,14)});
 const W=w=>({n:String(w?.n||'Old '+c.types[0]).slice(0,60),t:N(w?.t,0,2),y:Object.hasOwn(KIND,w?.y||'')?w.y:OWN[h.cls],d:c.die,b:N(w?.b,0,40),up:N(w?.up,0,20),tr:Object.hasOwn(TRAITS,w?.tr)?w.tr:'plain'});
 b.look=fixLook(h.look,h.cls);b.lv=N(h.lv,1,120);b.xp=N(h.xp,0,99999);b.pts=N(h.pts,0,60);for(const k in MATS)b.mt[k]=N(h.mt?.[k],0,999);b.kn=[...new Set(Array.isArray(h.kn)?h.kn:[])].filter(k=>typeof k=='string'&&Object.hasOwn(MATS,k));b.fs={};for(let i=0;i<6;i++)for(let j=0;j<4;j++){const v=N(h.fs?.[i+'.'+j],0,99);if(v)b.fs[i+'.'+j]=v}const un=a=>[...new Set(Array.isArray(a)?a:[])];b.ars=un(h.ars).filter(k=>typeof k=='string'&&Object.hasOwn(ARMOUR,k));b.ar=b.ars.includes(h.ar)?h.ar:'';b.au={};for(const k of b.ars)b.au[k]=N(h.au?.[k],0,9);b.dr=un(h.dr).filter(i=>Number.isInteger(i)&&i>=0&&i<6);b.gl=N(h.gl,0,1e7);b.sh=N(h.sh,0,9999);for(const k in b.st)b.st[k]=N(h.st?.[k],c.st[k],30,c.st[k]);b.w=W(h.w);b.bag=(Array.isArray(h.bag)?h.bag:[]).slice(0,6).map(W);
 const ok=a=>[...new Set(Array.isArray(a)?a:[])].filter(k=>typeof k=='string'&&Object.hasOwn(CHARMS,k));b.ch=ok(h.ch);b.home=N(h.home,0,6);b.hx=N(h.hx,0,6);b.mnt=h.mnt?1:0;b.rv=okRival(h.rv)||makeRival(b.name+b.cls);b.eq=ok(h.eq).filter(k=>b.ch.includes(k)).slice(0,slots(b));LEARN[h.cls].forEach((x,i)=>{if(x.includes(h.lr?.[i])){b.lr[i]=h.lr[i];if(!b.sk.includes(h.lr[i]))b.sk.push(h.lr[i])}});b.hid=h.hid?1:0;b.sub=Object.hasOwn(SUB,h.sub||'')&&SUB[h.sub].cls==h.cls&&b.lv>=PATH_AT?h.sub:'';if(b.sub&&!b.sk.includes(SUB[b.sub].sk))b.sk.push(SUB[b.sub].sk);b.mx=N(h.mx,3,6);b.sips=N(h.sips,0,b.mx);return b}catch(e){return null}}
export const okRival=v=>{if(!v||typeof v!='object'||!Object.hasOwn(CLS,v.c)||!Object.hasOwn(KIND,v.y))return null;const N=(x,a,b)=>Math.min(b,Math.max(a,Math.floor(+x||0)));return{n:String(v.n||'Somebody').slice(0,20),ti:String(v.ti||'').slice(0,30),c:v.c,y:v.y,w:String(v.w||'').slice(0,60),g:N(v.g,0,GRUDGE.length-1),i:N(v.i,0,99),won:N(v.won,0,999),lost:N(v.lost,0,999),tr:N(v.tr,-9,9),at:String(v.at||'').slice(0,40)}};
// One dream from each lord, however often you help friends beat them
const dreamt=(p,i)=>p.ars.includes(DREAMS[i].ar)||p.ch.includes(DREAMS[i].ch)||[p.w,...p.bag].some(w=>w.tr==DREAMS[i].tr);

// ---- where promises are kept. Things people asked for turn up at two quiet spots in whatever land you are in
export const promises=S=>{const w=wants(S).filter(t=>t.q.k!='foe'),o={};w.slice(0,2).forEach((t,i)=>o['prom'+i]=t);return o};
const near=['north','north-east','east','south-east','south','south-west','west','north-west'];
export const bearing=(a,b)=>near[((Math.round(Math.atan2(b.x-a.x,-(b.z-a.z))/(Math.PI/4))%8)+8)%8];
export const hintFor=(S,m,id)=>{const p=Object.entries(promises(S)).find(([,t])=>t.id==id)?.[0];if(!p||!m.spots[p])return'';const c=['camp0','camp1','camp2'].filter((k,i)=>S.o.camps.includes(i)).map(k=>m.spots[k]).sort((a,b)=>Math.hypot(a.x-m.spots[p].x,a.z-m.spots[p].z)-Math.hypot(b.x-m.spots[p].x,b.z-m.spots[p].z))[0];return`Somewhere ${bearing(c,m.spots[p])} of ${c===m.spots.camp0?'the first campfire':c===m.spots.camp2?'the campfire near the lord':'the hidden campfire'}`};
const REPEAT=[1,.45,.15,0];
// The hidden ones leave something nobody else has
function trove(S,P,k,id,ev){const T=tier(S),i=Math.max(DEN.indexOf(k),LOW.indexOf(k)),low=LOW.includes(k);if(!S.met.includes(k))S.met.push(k);if(id)S.o.done[id]=1;gain(S,P,80*T,ev);xp(S,45,ev);P.sh+=3;ev.push({e:'shard',to:P.id,n:3});for(const m of BASE)giveMat(P,m,2,ev);giveMat(P,OWNM[S.land],2,ev);const roam=ROAM.includes(k)||k=='champion';giveMat(P,roam?'horn':low?'star':'dream',1,ev);if(roam){k=='champion'?giveCharm(S,P,ev):giveWeapon(S,P,3.5,ev)}else if(low){const c=KEEPSAKE[i];if(!P.ch.includes(c)){P.ch.push(c);if(P.eq.length<slots(P))P.eq.push(c);ev.push({e:'charm',to:P.id,k:c})}else giveCharm(S,P,ev)}else{if([P.w,...P.bag].some(w=>w.tr==RELIC[i].tr)&&!S.ng)giveWeapon(S,P,3,ev);else{const w=relicWeapon(S,P,i);P.bag.push(w);trimBag(P);ev.push({e:'weapon',to:P.id,w})}}ev.push({e:'trove',k,low});return ev}
const gardenAt=S=>(S.ng||0)*100+S.land*3+S.o.camps.length+1;
export const garden=S=>S.gd!==gardenAt(S);
// Who has moved in at the camp that is yours
export const folk=S=>TALES.filter(t=>HOMELY[t.id]&&(S.tales[t.id]?.s||0)>=Math.min(3,t.st.length));
// Once the King sleeps, the road can be walked again. You keep everything you are. It keeps up
export function again(S){const p=hero(S),ng=(S.ng||0)+1;p.hx=6;p.home=0;const v=p.rv;if(v){v.i=0;v.at='';v.g=(v.g+1)%GRUDGE.length;v.tr=Math.max(0,v.tr-2)}const keep={met:S.met,jl:S.jl,lore:S.lore,tips:S.tips,ec:S.ec||[],st:S.st||[],ld:S.ld||[],fins:S.fins||[]},W=newWorld(p,(S.seed*31+ng*977)|0,S.diff);for(const k in S)delete S[k];Object.assign(S,W,keep,{ng});fresh(S);S.phase='fire';p.hp=maxHp(S,p);p.sips=p.mx;return S}
// ---- every choice goes through here. Returns what happened, or null if it is not allowed now
export function step(S,a){const ev=[],P=hero(S);if(!a||!P)return null;if(a.i!=null)a.i=a.i|0;
 switch(a.t){
 case'camp':if(![0,1,2].includes(a.i))return null;{S.at='';S.shop='';if(!S.sync&&rnd(S)<.6)S.o.wx=rollSky(S);const nw=!S.o.camps.includes(a.i);if(nw){S.o.camps.push(a.i);xp(S,8,ev)}S.fire=a.i*6;S.phase='fire';S.ev=null;P.hp=maxHp(S,P);P.sips=P.mx;P.curse=0;tidy(S);ev.push({e:'fire',nw});return ev}
 case'at':if(!['','low','home'].includes(a.k)||S.phase=='end')return null;S.shop='';S.at=a.k;S.phase='world';S.ev=null;if(a.k=='low'&&!S.o.lowseen){S.o.lowseen=1;xp(S,10,ev)}ev.push({e:'at',k:a.k});return ev;
 case'opened':{if(!/^(veil\d|gate\d|bar|lever)$/.test(a.id)||S.o.done[a.id])return null;S.o.done[a.id]=1;if(a.id=='lever')S.o.done.bar=1;xp(S,/veil/.test(a.id)?14:5,ev);ev.push({e:'opened',id:a.id});return ev}
 case'rvwon':{const v=P.rv;if(!v)return null;v.won++;const st=v.i++;xp(S,30,ev);gain(S,P,30*tier(S),ev);S.phase='event';if(a.fin){v.tr+=1;if(!P.ch.includes('token')){P.ch.push('token');ev.push({e:'charm',to:P.id,k:'token'})}const w=makeWeapon(S,P.cls,{y:v.y,q:4});w.tr='grudge';w.n=`${v.n}'s Good ${KIND[w.y].ty[w.t]}`;P.bag.push(w);trimBag(P);ev.push({e:'weapon',to:P.id,w});S.phase='world';ev.push({e:'rvend'});return ev}S.ev={kind:'rival',id:'rival',st};ev.push({e:'event'});return ev}
 case'rvat':P.rv.at=a.k;return[];case'rvlost':P.rv.lost++;P.rv.i++;return[];case'rvhelp':xp(S,16,ev);gain(S,P,12*tier(S),ev);return ev;
 case'rvfire':if(S.phase!='fire'||S.land!=5||S.sync||S.o.done.rvfin||!P.rv||P.rv.tr<2)return null;S.o.done.rvfin=1;S.phase='event';S.ev={kind:'rival',id:'rival',fin:1,st:9,back:1};return[{e:'event'}];
 case'mount':P.mnt=1;return[{e:'mount'}];
 // ---- trading with friends. Things leave your pack only once the other phone says they arrived
 case'part':{if(a.k=='w'){const w=P.bag[a.i];if(!w||w.n!=a.n||isLord(w))return null;P.bag.splice(a.i,1)}else if(a.k=='gl'){if(P.gl<a.v)return null;P.gl-=a.v}else if(a.k=='sh'){if(P.sh<a.v)return null;P.sh-=a.v}else if(MATS[a.k]){if((P.mt[a.k]||0)<a.v)return null;P.mt[a.k]-=a.v}else return null;return[{e:'gear'}]}
 case'gift':{const N1=(x,m)=>Math.min(m,Math.max(1,Math.floor(+x||0)));if(a.k=='w'){const g=a.w||{},y=Object.hasOwn(KIND,g.y||'')?g.y:'blade';if(P.bag.length>=6&&!P.bag.some(w=>!isLord(w)))return null;const w={n:String(g.n||'A gift').slice(0,60),t:N1((g.t|0)+1,3)-1,y,d:CLS[P.cls].die,b:Math.min(Math.round(4+P.lv*.6),Math.max(0,g.b|0)),up:Math.min(upMax(S),Math.max(0,g.up|0)),tr:Object.hasOwn(TRAITS,g.tr)&&!TRAITS[g.tr].lord?g.tr:'plain'};P.bag.push(w);trimBag(P);ev.push({e:'weapon',to:P.id,w})}else if(a.k=='gl')P.gl+=N1(a.v,1e5);else if(a.k=='sh')P.sh+=N1(a.v,99);else if(Object.hasOwn(MATS,a.k))giveMat(P,a.k,N1(a.v,99),ev);else return null;return ev.length?ev:[{e:'gear'}]}
 case'leave':if(S.phase=='end')return null;S.shop='';S.phase='world';S.ev=null;return[{e:'world'}];
 case'talk':{if(S.phase!='fire')return null;tidy(S);const t=company(S).find(t=>t.id==a.id);if(!t)return null;S.phase='event';S.ev={kind:'tale',id:t.id,n:S.tales[t.id].s,back:1};return[{e:'event'}]}
 case'open':{if(S.phase!='world')return null;const k=a.k;if(S.o.done[k]&&k!='trader')return null;if(/^ev\d$/.test(k)&&S.o.evs[k])S.ev={kind:'event',id:S.o.evs[k],at:k};else if(k=='trader'){const T=tier(S);S.ev={kind:'trader',at:k,buy:S.o.buy||[],it:[{k:'sip',n:'A flask, refilled',c:R(16*T)},{k:'sh',n:'A weapon shard',c:R(34*T)},{k:'mats',n:'A bag of odds and ends',c:R(26*T)},{k:'charm',n:'A charm from the bottom of the barrow',c:R(85*T)},{k:'weapon',n:'Something sharp in a sack',c:R(60*T)}]}}
  else{const t=promises(S)[k];if(!t||t.q.k!='place')return null;S.ev={kind:'place',id:t.id,p:t.q.p,at:k}}S.phase='event';return[{e:'event'}]}
 case'buy':{const v=S.ev;if(v?.kind!='trader')return null;const it=v.it[a.i];if(!it||P.gl<it.c||v.buy.includes(a.i))return null;P.gl-=it.c;v.buy.push(a.i);S.o.buy=v.buy;if(it.k=='sip')P.sips=Math.min(P.mx,P.sips+1);if(it.k=='sh')P.sh++;if(it.k=='mats')for(let i=0;i<5;i++)giveMat(P,pick(S,BASE),1,ev);if(it.k=='charm')giveCharm(S,P,ev);if(it.k=='weapon')giveWeapon(S,P,1,ev);ev.push({e:'bought',n:it.n});return ev}
 case'vote':{const v=S.ev;if(S.phase!='event'||!v)return null;const done=()=>{S.phase=v.back?'fire':'world';S.ev=null;ev.push({e:v.back?'back':'world',fight:v.fight});return ev};if(v.out!=null||v.kind=='trader')return done();
  const x=evText(S),ch=x.ch[Math.min(Math.max(0,a.i),x.ch.length-1)];if(ch[1]){const d20=die(S,20),m=check(S,P,ch[1]),dc=dcOf(S,ch),ok=d20==20||(d20!=1&&d20+m>=dc);P.bless=0;v.roll={st:ch[1],d20,m,dc,ok};ev.push({e:'check',...v.roll});outcome(S,P,ok?ch[3]:ch[4],ev)}else outcome(S,P,ch[3],ev);
  if(v.kind=='tale'){const s=S.tales[v.id];s.s++;s.last=slot(S);if(s.q?.done)s.q=null}if(v.kind=='place'){const q=S.tales[v.id].q;q.done=1;ev.push({e:'job',t:q.t,n:tale(v.id).n})}if(v.at&&v.kind=='event')S.o.done[v.at]=1;
  {const n=ev.length;if(!v.fight)xp(S,v.kind=='place'?16:v.roll?.ok?11:7,ev);if(v.kind=='event'&&!v.fight&&v.roll?.ok)giveMat(P,'herb',2,ev);v.got=[...(v.got||[]),...ev.slice(n)]}ev.push({e:'out'});return ev}
 // ---- things done out in the land
 case'kill':{const T=tier(S),k=a.k,B=FOES[k]||{},big=!!a.big,seen=S.o.kc[a.id]||0,f=(a.id?REPEAT[Math.min(3,seen)]:1)*(B.tiny||/^s\d/.test(a.id||'')?.25:1);if(B.mini){if(S.o.done[a.id]&&a.id!='x')return null;return trove(S,P,k,a.id,ev)}if(k=='rival'||k=='duel')return null;if(a.id)S.o.kc[a.id]=seen+1;if(!S.met.includes(k)&&FOES[k])S.met.push(k);
  gain(S,P,(big?38:7+rnd(S)*2)*T*Math.max(.4,f),ev);if(f)xp(S,(big?18:3.2)*f,ev);if(DROP[k]&&(big||rnd(S)<.62))giveMat(P,DROP[k],big?3:1,ev);if(big&&!seen)giveMat(P,OWNM[S.land],1,ev);
  if(big&&a.id&&!a.tale)S.o.done['big'+a.id]=1;if(big&&!seen){P.sh++;ev.push({e:'shard',to:P.id,n:1});rnd(S)<.5?giveWeapon(S,P,1,ev):giveCharm(S,P,ev)}else if(!seen){if(rnd(S)<.09){P.sh++;ev.push({e:'shard',to:P.id,n:1})}if(rnd(S)<.035)giveWeapon(S,P,0,ev)}
  if(!S.sync)deed(S,'foe',ev,k);if(a.tale&&S.tales[a.tale]?.q&&!S.tales[a.tale].q.done){const q=S.tales[a.tale].q;q.done=1;ev.push({e:'job',t:q.t,n:tale(a.tale).n});xp(S,14,ev)}return ev}
 case'chest':{if(S.o.done[a.id])return null;S.o.done[a.id]=1;if(/^trunk/.test(a.id)){gain(S,P,9*tier(S),ev);giveMat(P,pick(S,BASE),2,ev);giveMat(P,pick(S,BASE),1,ev);if(rnd(S)<.2){P.sh++;ev.push({e:'shard',to:P.id,n:1})}ev.push({e:'chest'});return ev}if(has(P,'bent')){gain(S,P,14*tier(S),ev);giveMat(P,pick(S,BASE),3,ev)}const x=rnd(S);if(/^(town|hutc|towerc)/.test(a.id)){giveMat(P,OWNM[S.land],a.id=='towerc'?2:1,ev);if(a.id=='towerc'){gain(S,P,40*tier(S),ev);giveWeapon(S,P,3,ev);P.sh+=2;ev.push({e:'shard',to:P.id,n:2});odds(S,P,3,ev);ev.push({e:'chest'});return ev}}if(/^(cache|lowch1)/.test(a.id)){gain(S,P,40*tier(S),ev);P.sh+=2;ev.push({e:'shard',to:P.id,n:2});a.id=='cache1'?giveCharm(S,P,ev):giveWeapon(S,P,3,ev);for(let i=0;i<4;i++)giveMat(P,pick(S,BASE),1,ev);ev.push({e:'chest'});return ev}gain(S,P,22*tier(S),ev);if(x<.4)giveWeapon(S,P,1,ev);else if(x<.65)giveCharm(S,P,ev);else{P.sh+=2;ev.push({e:'shard',to:P.id,n:2});for(let i=0;i<4;i++)giveMat(P,pick(S,BASE),1,ev)}ev.push({e:'chest'});return ev}
 case'herb':if(S.o.done[a.id]||a.k!='gl'&&!MATS[a.k])return null;S.o.done[a.id]=1;a.k=='gl'?gain(S,P,5*tier(S),ev):giveMat(P,a.k,/^bit/.test(a.id)?1:2,ev);return ev;
 case'lamp':if(S.o.lamps.includes(a.i))return null;S.o.lamps.push(a.i);xp(S,16,ev);addLore(S,ev);S.ld=S.ld||[];if(!S.ld.includes(S.land+'.'+a.i))S.ld.push(S.land+'.'+a.i);ev.push({e:'lamp',i:a.i,n:S.o.lamps.length});return ev;
 case'die':{const k=has(P,'coin')?Math.floor(P.gl/2):0,g=P.gl-k;P.gl=k;S.grave=g>0?{x:a.x,z:a.z,gl:g,at:S.at||''}:null;if(!a.keep)S.at='';S.deaths++;if(a.lord)S.tries=(S.tries||0)+1;S.phase='world';P.bless=0;return[{e:'dead',n:g}]}
 case'steal':gain(S,P,4*tier(S),ev);return ev;
 case'grave':if(!S.grave)return null;{const g=S.grave.gl;P.gl+=g;S.grave=null;return[{e:'found',n:g}]}
 case'lord':{if(S.o.lord)return null;S.o.lord=1;S.tries=0;const l=S.land;gain(S,P,95*tier(S),ev);for(const k of BASE)giveMat(P,k,2,ev);giveMat(P,OWNM[l],2,ev);P.sh+=2;ev.push({e:'shard',to:P.id,n:2});if(!S.sync)S.slept.push(S.names[l].lord);if(S.ng){P.sh+=2;ev.push({e:'shard',to:P.id,n:2})}if(P.home==l){P.home++;if(l%2==0&&!P.hx&&P.mx<6)P.mx++}if(!P.dr.includes(l)&&!dreamt(P,l)){P.dr.push(l);ev.push({e:'dream',to:P.id,i:l})}giveCharm(S,P,ev);xp(S,60,ev);ev.push({e:'slept'});return ev}
 case'next':if(!S.o.lord)return null;if(S.land>=LANDS.length-1){S.phase='end';return[{e:'theend'}]}S.land++;S.seen=S.seen.slice(-14);fresh(S);S.phase='world';ev.push({e:'land'});return ev;
 // ---- yourself
 case'level':{if(!(P.pts>0)||!Object.hasOwn(STATS,a.k)||P.st[a.k]>=30)return null;const m=maxHp(S,P);P.pts--;P.st[a.k]++;P.hp=Math.min(maxHp(S,P),P.hp+Math.max(0,maxHp(S,P)-m));return[{e:'level',k:a.k}]}
 case'equip':{const w=P.bag[a.i];if(!w)return null;P.bag[a.i]=P.w;P.w=w;return[{e:'gear'}]}
 case'drop':{const w=P.bag[a.i];if(!w||isLord(w))return null;P.bag.splice(a.i,1);P.sh++;P.mt.iron=(P.mt.iron||0)+2;return[{e:'shard',to:P.id,n:1}]}
 case'echo':{S.ec=S.ec||[];if(typeof a.k!='string'||!/^[0-5]\.[01]$/.test(a.k)||S.ec.includes(a.k))return null;S.ec.push(a.k);if(a.k=='4.1')S.tf.watch=1;xp(S,18,ev);return ev}
 case'ending':if(S.phase!='end'||!['night','minute','watch'].includes(a.k))return null;S.fin=a.k;S.fins=[...new Set([...(S.fins||[]),a.k])];return[{e:'gear'}];
 case'hide':P.hid=P.hid?0:1;return[{e:'gear'}];
 case'don':if(a.k&&!P.ars.includes(a.k))return null;P.ar=a.k||'';return[{e:'gear'}];
 case'wear':{if(!P.ch.includes(a.k))return null;const i=P.eq.indexOf(a.k);if(i>=0)P.eq.splice(i,1);else{if(P.eq.length>=slots(P))P.eq.shift();P.eq.push(a.k)}P.hp=Math.min(P.hp,maxHp(S,P));return[{e:'gear'}]}
 case'diff':if(!DIFF[a.k])return null;S.diff=a.k;return[{e:'diff'}];
 // ---- people who mend things, tall stones, old places, and the lake
 case'shop':if(!['','smith','tailor'].includes(a.k)||S.phase=='end')return null;S.shop=a.k;return[{e:'gear'}];
 case'stele':{const k='stele'+a.i;if(![0,1,2].includes(a.i)||S.o.done[k])return null;S.o.done[k]=1;xp(S,12,ev);ev.push({e:'stele',i:a.i});return ev}
 case'site':{if(!SITES[S.land]?.[a.k]||S.o.done['site_'+a.k])return null;S.o.done['site_'+a.k]=1;const k=S.land+'.'+a.k;S.st=S.st||[];if(!S.st.includes(k))S.st.push(k);xp(S,10,ev);ev.push({e:'site',k:a.k});return ev}
 case'cast':{const b=S.o.bt=S.o.bt||{};if(!/^fish\d$/.test(a.k)||(b[a.k]||0)>=BITES)return null;b[a.k]=(b[a.k]||0)+1;const x=rnd(S)+(b[a.k]==BITES?.12:0),i=x<.42?0:x<.74?1:x<.93?2:3;S.o.hk=i;return[{e:'cast',i}]}
 case'catch':{const i=S.o.hk;if(i==null)return null;S.o.hk=null;if(!a.ok)return[{e:'lost'}];const f=FISH[S.land][i],q=f.r||0,k=S.land+'.'+i;P.fs=P.fs||{};const nw=!P.fs[k];P.fs[k]=(P.fs[k]||0)+1;xp(S,6+q*5,ev);gain(S,P,(9+q*14)*tier(S),ev);giveMat(P,'scale',1+q+(has(P,'hook')?1:0),ev);if(q)giveMat(P,OWNM[S.land],q,ev);if(q==2&&nw)giveCharm(S,P,ev);ev.push({e:'fish',i,nw});return ev}}
 const home=S.at=='home';if(S.phase!='fire'&&!home&&!S.shop)return null;const smith=home||S.shop=='smith',tailor=home||S.shop=='tailor';if(['up','forge','reshape'].includes(a.t)&&!smith||a.t=='temper'&&!tailor)return null;
 switch(a.t){
 case'build':{const x=recipe(a.k);if(!x||!knows(P,x)||!(x.k=='w'?smith:tailor)||!canPay(P,x.c))return null;if(x.k=='a'&&P.ars.includes(x.ar)||x.k=='c'&&P.ch.includes(x.ch))return null;pay(P,x.c);if(x.k=='w'){const w={n:x.n,t:x.t,y:x.y,d:CLS[P.cls].die,b:Math.round((S.land||0)*1.5+(S.ng||0)*8+x.q*1.2+1),up:0,tr:x.tr};P.bag.push(w);trimBag(P);return[{e:'made',n:w.n,w}]}if(x.k=='a'){P.ars.push(x.ar);if(!P.ar)P.ar=x.ar}else{P.ch.push(x.ch);if(P.eq.length<slots(P))P.eq.push(x.ch)}return[{e:'made',n:x.n}]}
 case'up':{const c=upCost(P);if(P.w.up>=upMax(S)||P.gl<c.gl||P.sh<c.sh)return null;P.gl-=c.gl;P.sh-=c.sh;P.w.up++;return[{e:'gear',work:1}]}
 case'path':{if(!pathsOf(P.cls).includes(a.k)||P.sub==a.k||P.lv<PATH_AT)return null;if(P.sub){if(P.gl<PATH_COST)return null;P.gl-=PATH_COST;P.sk=P.sk.filter(k=>k!=SUB[P.sub].sk)}P.sub=a.k;P.sk.push(SUB[a.k].sk);return[{e:'path',k:a.k}]}
 case'swap':{if(a.k==a.v||!Object.hasOwn(MATS,a.k)||!Object.hasOwn(MATS,a.v)||(P.mt[a.k]||0)<SWAP)return null;P.mt[a.k]-=SWAP;P.mt[a.v]=(P.mt[a.v]||0)+1;return[{e:'gear'}]}
 case'temper':{const k=a.k;if(!P.ars.includes(k)||armUp(P,k)>=armMax(S))return null;const c=armCost(P,k);if(P.gl<c.gl||!canPay(P,c.c))return null;P.gl-=c.gl;pay(P,c.c);P.au={...P.au,[k]:armUp(P,k)+1};return[{e:'gear',work:1}]}
 case'learn':{const i=learnable(P);if(i<0||!LEARN[P.cls][i].includes(a.k)||P.sk.includes(a.k))return null;P.lr[i]=a.k;P.sk.push(a.k);return[{e:'learn',k:a.k}]}
 case'forge':{const c=Object.hasOwn(FORGE,a.k)&&FORGE[a.k];if(!c||P.w.tr==a.k||isLord(P.w)||!canPay(P,c))return null;pay(P,c);P.w.tr=a.k;return[{e:'made',n:TRAITS[a.k].n+' weapon'}]}
 case'garden':{const g=gardenAt(S);if(S.gd===g)return null;S.gd=g;giveMat(P,'herb',3,ev);for(let i=0;i<2+S.slept.length;i++)giveMat(P,pick(S,BASE),1,ev);return ev}
 case'reshape':{if(!Object.hasOwn(KIND,a.k)||kindOf(P)==a.k||!canPay(P,RESHAPE))return null;pay(P,RESHAPE);const all=Object.values(KIND).flatMap(k=>k.ty).sort((a,b)=>b.length-a.length),o=all.find(t=>P.w.n.includes(t)),t=KIND[a.k].ty[P.w.t%3];P.w.n=o?P.w.n.replace(o,t):P.w.n+', now a '+t.toLowerCase();P.w.y=a.k;return[{e:'made',n:P.w.n}]}
 case'dream':{const g=DREAMS[a.i];if(!g||!P.dr.includes(a.i)||!['w','a','c'].includes(a.k))return null;P.dr=P.dr.filter(i=>i!=a.i);let n;if(a.k=='w'){const w=dreamWeapon(P,a.i);n=w.n;P.bag.push(P.w);P.w=w;trimBag(P)}else if(a.k=='a'){n=ARMOUR[g.ar].n;if(!P.ars.includes(g.ar))P.ars.push(g.ar);P.ar=g.ar}else{n=CHARMS[g.ch].n;if(!P.ch.includes(g.ch))P.ch.push(g.ch);if(P.eq.length>=slots(P))P.eq.shift();P.eq.push(g.ch);P.hp=Math.min(P.hp,maxHp(S,P))}return[{e:'made',n,dream:1}]}}
 return null}
