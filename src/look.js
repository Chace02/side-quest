// How a hero looks. Everything is a small number, so a look travels easily between phones and old saves can be read
export const CLOTH=[['Class colors',null],['Crimson','#c2323e'],['Rust','#c4602e'],['Ochre','#d9a13a'],['Moss','#6f9440'],['Pine','#1f7a55'],['Teal','#1f8c8c'],['Sky','#4f9ad8'],['Navy','#2f4a8c'],['Violet','#6c4ab8'],['Plum','#8c2f7a'],['Rose','#d8688c'],['Ash','#6c7078'],['Bone','#e4dac6'],['Soot','#2c2a34']];
export const SKIN=[['Class default',null],['Porcelain','#fadcc8'],['Fair','#f3bd98'],['Honey','#dda074'],['Tan','#c2835a'],['Umber','#9a5f3e'],['Deep','#74462c'],['Ebony','#4c2c20'],['Moss','#8fae86'],['Dusk','#9c94cc']];
export const HAIR=[['Class default',null],['Straw','#e8cc90'],['Honey','#b98a4e'],['Chestnut','#7a4a2c'],['Dark brown','#3e2a20'],['Black','#201d26'],['Copper','#b0482a'],['Grey','#8e8e96'],['White','#efe9e0'],['Midnight','#4a5cb8'],['Heather','#a85a9c'],['Seaglass','#4c9a88']];
export const METAL=[['Steel',null],['Gold','#e0b050'],['Blackened','#454552'],['Bronze','#b07848'],['Rose','#d89a94']];
export const FACES=['Short hair','Beard','Long hair','Tied back','Bare skull'],HEADS=[['knight','Knight_Head'],['brute','Barbarian_Head'],['archer','Rogue_Head'],['witch','Mage_Head'],['seer','Skeleton_Mage_Skull','Skeleton_Mage_Jaw','Skeleton_Mage_Eyes']];
export const HATS=['Nothing','Helmet','Bear hood','Pointed hat','Worn hat','Hood'],HATN=[null,['knight','Knight_Helmet'],['brute','Barbarian_Hat'],['witch','Mage_Hat'],['seer','Skeleton_Mage_Hat'],['thief','Rogue_Head_Hooded']];
export const BUILD=['Slight','Usual','Broad'],TALL=['Short','Usual','Tall'],CAPE=['No cape','Matches clothes'];
export const MAX={f:5,h:6,sk:SKIN.length,hr:HAIR.length,c1:CLOTH.length,c2:CLOTH.length,mt:METAL.length,cp:CLOTH.length+1,b:3,t:3},KEYS=Object.keys(MAX);
const BY={knight:[0,1],brute:[1,2],thief:[2,5],witch:[3,3],duelist:[0,0],fletcher:[2,0],waker:[4,4]},OLD={knight:5,brute:205,thief:150,witch:265,duelist:5,fletcher:30,waker:0};
export const plainLook=cls=>({f:BY[cls]?.[0]??0,h:BY[cls]?.[1]??0,sk:0,hr:0,c1:0,c2:0,mt:0,cp:1,b:1,t:1});
const hueOf=h=>{const[r,g,b]=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255),M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m;return d?((M==r?(g-b)/d+6:M==g?(b-r)/d+2:(r-g)/d+4)%6)*60:0};
export function fixLook(l,cls){const o=plainLook(cls);if(!l||typeof l!='object')return o;if(l.f==null){// a look from before: one hue, a cape and a hat
  if(l.hat===false)o.h=0;if(l.cape===false)o.cp=0;if(+l.hue>0){const w=(+l.hue*360+(OLD[cls]||0))%360;let b=1,bd=999;for(let i=1;i<12;i++){const d=Math.abs(((hueOf(CLOTH[i][1])-w+540)%360)-180);if(d<bd){bd=d;b=i}}o.c1=b}return o}
 for(const k of KEYS){const v=Math.floor(+l[k]);if(Number.isFinite(v)&&v>=0&&v<MAX[k])o[k]=v}return o}
export const packLook=l=>KEYS.map(k=>l[k].toString(36)).join(''),openLook=(s,cls)=>{const o={};String(s||'').slice(0,KEYS.length).split('').forEach((c,i)=>o[KEYS[i]]=parseInt(c,36));return fixLook('f'in o?o:null,cls)};
export const anyLook=cls=>{const o=plainLook(cls),r=n=>Math.random()*n|0;for(const k of KEYS)o[k]=r(MAX[k]);if(Math.random()<.7&&o.f==4)o.f=r(4);if(Math.random()<.75)o.sk=1+r(7);return o};
// Which square of each character's paint sheet is what: 1 skin, 2 hair, 3 clothes, 4 trim, 5 metal. The colour is what is painted there now
export const ZONES={knight:{'0,0':[1,'f6c09c'],'1,0':[2,'e0b888'],'0,1':[3,'c23040'],'1,1':[4,'b7c3c6'],'3,0':[5,'75808a'],'7,0':[5,'75808a'],'4,0':[5,'75808a'],'2,1':[3,'94a0a5'],'7,1':[4,'40464b']},
 brute:{'0,0':[1,'f6bd99'],'1,0':[2,'8e847d'],'0,1':[3,'4e6d84'],'1,1':[3,'4e6d84'],'7,0':[4,'65584f'],'3,0':[5,'7c868b']},
 thief:{'0,0':[1,'f3b18a'],'1,0':[2,'a05f48'],'1,1':[3,'008a55'],'0,1':[4,'09665a'],'3,0':[5,'8f9ba0']},archer:{'0,0':[1,'f4b690'],'1,0':[2,'9a5943'],'1,1':[3,'008a55'],'0,1':[4,'09665a'],'3,0':[5,'8f9ba0']},
 witch:{'0,0':[1,'f5ba94'],'7,2':[1,'f5ba94'],'1,0':[2,'2e2c30'],'0,1':[3,'4b4673'],'1,1':[3,'4b4673'],'7,1':[3,'3a3664'],'2,1':[4,'a71a5c'],'2,2':[4,'2f6c73'],'3,0':[5,'8f9a9f'],'4,0':[5,'8f9a9f']},
 seer:{'1,1':[1,'d8b490'],'2,2':[3,'73233c'],'1,2':[4,'565783'],'3,2':[4,'a6644a'],'3,0':[5,'7c8182']}};
