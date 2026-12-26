// The places you walk through when nothing is trying to kill you: an inn, and rooms you half remember
import {bare,finish,flood,N} from './world.js';import {SC} from './story.js';
const ROOM={inn:[-7.6,7.6,-6.2,4.6],corridor:[-9.6,9.6,-2.9,2.5],nursery:[-4.6,4.6,-4.7,6.2],guardroom:[-5,5,-5,6.6]};
export function makeScene(k){const sc=SC[k]||SC.inn,p=sc.place,g=new Uint8Array(N*N),m=bare('home',g,4242),c=N/2;m.scene=SC[k]?k:'inn';m.place=p;m.dusk=sc.dusk||0;m.room=ROOM[p];const L=p=='inn'?13:9;for(let y=0;y<N;y++)for(let x=0;x<N;x++){const X=(x+.5-c)*3,Z=(y+.5-c)*3;if(Math.hypot(X,Z)<L+Math.sin(x*1.7+y)*1||p=='inn'&&Math.abs(X)<4&&Z>0&&Z<30||p=='corridor'&&Math.abs(X)<14&&Math.abs(Z)<8)g[y*N+x]=1}
 const put=(x,z,r,id='wl')=>m.solids.push({x,z,r,s:0,id,own:1}),[x0,x1,z0,z1]=m.room,gap=p=='inn'?1.5:0;for(let x=x0;x<=x1+.01;x+=.7){put(x,z0,.45);if(!(gap&&Math.abs(x)<gap))put(x,z1,.45)}for(let z=z0;z<=z1+.01;z+=.7){put(x0,z,.45);put(x1,z,.45)}
 const S=m.spots;S.hearth={x:0,z:p=='inn'?-5:9999,r:3};if(p=='inn'){put(0,-5.2,1);put(2.2,-2.5,.8);put(3.4,-2.5,.7);put(-5.9,-4.6,.9);put(-6.2,-.2,.6);put(5.6,9.4,.8)}if(p=='corridor')S.pegs={x:-3,z:-1.6,r:2};if(p=='nursery'){put(-.5,-3.5,.9);put(.5,-3.5,.9);S.chair={x:1.95,z:-2.5,r:2}}if(p=='guardroom'){put(-.7,-2.5,.7);put(.7,-2.5,.7);S.list={x:-4,z:-1,r:2}}
 m.start=sc.start;m.D=flood(g,c,c);return finish(m)}
