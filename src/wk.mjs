// The same traveller with each kind of weapon. Time a lord takes, how often it wins, deaths on the road
import {play,SKILL} from './bot.mjs';import {KIND} from './data2.js';
const cls=process.argv[2],n=+process.argv[3]||6,lands=+process.argv[4]||3,sk=process.argv[5]||'avg';
for(const k of (process.argv[6]?process.argv[6].split(','):['blade','twin','great','axe','spear','hammer'])){globalThis.KX=k;let road=0,lord=0,t=0,lv=0,c=0,dm=0;for(let i=0;i<n;i++){const{log}=play(cls,SKILL[sk],300+i,{lands,stop:1});for(const l of log){road+=l.road;lord+=l.lt;t+=l.t;dm+=l.dmg;c++}lv+=log.at(-1).lv}console.log(cls,sk,k.padEnd(7),'road',(road/c).toFixed(2),'lord',(lord/c).toFixed(2),'min',(t/c).toFixed(1),'hurt',(dm/c).toFixed(0),'lv',(lv/n).toFixed(1))}
