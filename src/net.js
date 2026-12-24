// Playing together. A party is a numbered list of choices in Firestore. Every phone plays the same choices through the
// same rules in the same order, so all of them see the same dice. Loaded only when someone hosts or joins.
import {initializeApp,_registerComponent,deleteApp} from 'firebase/app';
import {Component} from '@firebase/component';
import {initializeFirestore,doc,getDoc,setDoc,deleteDoc,writeBatch,collection,query,where,orderBy,onSnapshot,connectFirestoreEmulator,terminate,memoryLocalCache} from 'firebase/firestore';
import {A,token,code} from './account.js';
const FB=window.SQ_FIREBASE;let db,app,un=[],room=null;
function open(){if(db)return;const uid=A.acct.uid;_registerComponent(new Component('auth-internal',()=>({getUid:()=>uid,getToken:async()=>({accessToken:await token()}),addAuthTokenListener:f=>{token().then(t=>f(t),()=>f(null))},removeAuthTokenListener(){}}),'PRIVATE'));
 app=initializeApp({apiKey:FB.apiKey,projectId:FB.projectId},'raw'+Date.now());db=initializeFirestore(app,{localCache:memoryLocalCache()});if(FB.store&&/127|localhost/.test(FB.store)){const[h,p]=FB.store.replace(/^https?:\/\//,'').split(':');connectFirestoreEmulator(db,h,+p)}}
const slow=(p,ms=12000)=>Promise.race([p,new Promise((_,b)=>setTimeout(()=>b({msg:'No answer. Check your connection and try again.'}),ms))]);
const id=n=>String(n).padStart(7,'0');
export async function host(state){open();for(let i=0;i<4;i++){const c=code(5);try{await slow(setDoc(doc(db,'rooms',c),{host:A.acct.uid,n:0,state,at:Date.now()}));room={c,n:0,host:true};return c}catch(e){if(e.code!='permission-denied')throw{msg:e.msg||'Could not open a party. Try again.'}}}throw{msg:'Could not open a party. Try again.'}}
export async function find(c){open();let s;try{s=await slow(getDoc(doc(db,'rooms',c)))}catch(e){throw{msg:e.msg||'Could not reach that party. Try again.'}}if(!s.exists()||!s.data().state)throw{msg:'No party with that code. Check the letters, or ask for a new code.'};const d=s.data();if(Date.now()-d.at>12*36e5)throw{msg:'That party ended a while ago. Ask for a new code.'};room={c,n:d.n,host:false};return d.state}
// on(n, action) runs once for each choice, in order
export function listen(on,gone){let next=room.n+1;const held={},r=room;un.push(onSnapshot(query(collection(db,'rooms',room.c,'acts'),where('n','>',room.n),orderBy('n')),{includeMetadataChanges:true},s=>{s.docChanges({includeMetadataChanges:true}).forEach(c=>{if(c.type=='removed'||c.doc.metadata.hasPendingWrites)return;const d=c.doc.data();if(d.n>=next)held[d.n]=d});flush()},()=>gone('The connection to the party was lost.')));
 const flush=()=>{while(held[next]){const d=held[next];delete held[next];r.n=next++;let a;try{a=JSON.parse(d.a)}catch(e){a={}}a.who=d.uid;on(r.n,a)}};r.flush=flush;
 un.push(onSnapshot(doc(db,'rooms',room.c),s=>{if(!s.metadata.fromCache&&(!s.exists()||!s.data().state))gone('The host ended the party. Everything you earned is yours to keep.')},()=>{}))}
let line=Promise.resolve();
export function send(a){const r=room;if(!r)return Promise.resolve();return line=line.then(async()=>{const body=JSON.stringify(a);for(let t=0;t<9;t++){if(room!==r)return;const n=r.n+1;try{await slow(setDoc(doc(db,'rooms',r.c,'acts',id(n)),{uid:A.acct.uid,n,a:body}));for(let i=0;i<60&&r.n<n;i++)await new Promise(f=>setTimeout(f,40));return}catch(e){if(e.code!='permission-denied'&&!e.msg)throw e;for(let i=0;i<30&&r.n<n;i++)await new Promise(f=>setTimeout(f,60))}}throw{msg:'Could not send that. Check your connection.'}}).catch(e=>{A.toast(e.msg||'Could not send that. Try again.')})}
// Cleared in groups, so tidying never holds up the host's own turns
const sweep=async(r,a,b)=>{for(let i=a;i<=b;i+=200){const w=writeBatch(db);for(let j=i;j<=Math.min(b,i+199);j++)w.delete(doc(db,'rooms',r.c,'acts',id(j)));await w.commit().catch(()=>{r.swept=Math.min(r.swept||0,a-1)})}};
// At each campfire the host saves a fresh starting point, and clears choices older than the one before it
export async function base(state){if(room?.host){const r=room,n=r.n;try{await setDoc(doc(db,'rooms',r.c),{host:A.acct.uid,n,state,at:Date.now()});if(r.old>(r.swept||0)){const f=(r.swept||0)+1;r.swept=r.old;sweep(r,f,r.old)}r.old=n}catch(e){}}}
export const pos=()=>room?.n||0,roomCode=()=>room?.c||'';
export async function close(){const r=room;room=null;un.forEach(f=>f());un=[];if(r?.host&&db)try{await slow(setDoc(doc(db,'rooms',r.c),{host:A.acct.uid,n:r.n,state:'',at:Date.now()}),5000);await Promise.race([sweep(r,(r.swept||0)+1,r.n),new Promise(f=>setTimeout(f,2500))]);await slow(deleteDoc(doc(db,'rooms',r.c)),3000)}catch(e){}const d=db,a=app;db=app=null;try{await terminate(d);await deleteApp(a)}catch(e){}}
