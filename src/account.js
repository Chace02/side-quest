// Accounts, saves and friends. Optional: the phone always keeps its own copy.
const FB=window.SQ_FIREBASE||{},AK='sidequest.acct';export const cloudOn=!!(FB.apiKey&&FB.projectId);
const AUTH=(FB.auth||'https://identitytoolkit.googleapis.com')+'/v1/accounts:',TOK=(FB.token||'https://securetoken.googleapis.com')+'/v1/token',DB=`projects/${FB.projectId}/databases/(default)/documents`,DOC=(FB.store||'https://firestore.googleapis.com')+'/v1/'+DB;
export const A={acct:null,clash:null,note:'',get:()=>null,set:()=>{},ok:d=>d,touch:()=>{},here:()=>null,toast:()=>{}};let tokn=null,busy=null;
try{A.acct=JSON.parse(localStorage.getItem(AK))}catch(e){}
export const keep=()=>{try{A.acct?localStorage.setItem(AK,JSON.stringify(A.acct)):localStorage.removeItem(AK)}catch(e){}};
const says={EMAIL_EXISTS:'That email already has an account. Try signing in.',INVALID_LOGIN_CREDENTIALS:'That email and password do not match.',INVALID_PASSWORD:'That email and password do not match.',EMAIL_NOT_FOUND:'That email and password do not match.',INVALID_EMAIL:'That email does not look right.',MISSING_PASSWORD:'Type a password.',WEAK_PASSWORD:'Use at least 6 characters for the password.',PASSWORD_DOES_NOT_MEET_REQUIREMENTS:'That password is too weak. Make it longer.',TOO_MANY_ATTEMPTS_TRY_LATER:'Too many tries. Wait a few minutes.',CREDENTIAL_TOO_OLD_LOGIN_AGAIN:'To delete your account, sign out, sign back in, then try again.',USER_DISABLED:'This account has been turned off.'};
async function ask(url,o={}){let r;const c=new AbortController(),t=setTimeout(()=>c.abort(),12000);try{r=await fetch(url,{...o,signal:c.signal})}catch(e){throw{code:'OFFLINE',msg:'No connection. Your progress is still saved on this device.'}}finally{clearTimeout(t)}
 const j=await r.json().catch(()=>({}));if(!r.ok){const m=String(j.error?.message||j.error||''),code=m.split(' ')[0];throw{http:r.status,code,st:j.error?.status,msg:says[code]||'Something went wrong. Try again in a moment.'}}return j}
const post=(p,b)=>ask(`${AUTH}${p}?key=${FB.apiKey}`,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});
export async function token(){if(tokn&&tokn.till>Date.now())return tokn.id;const who=A.acct?.uid;
 try{const j=await ask(`${TOK}?key=${FB.apiKey}`,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(A.acct.rt)});if(A.acct?.uid!==who)throw{code:'GONE'};A.acct.rt=j.refresh_token;keep();tokn={id:j.id_token,till:Date.now()+3e6};return tokn.id}
 catch(e){if(/TOKEN_EXPIRED|USER_NOT_FOUND|INVALID_REFRESH_TOKEN|USER_DISABLED/.test(e.code||'')){A.acct=null;tokn=null;keep();e.msg='You were signed out. Sign in again to keep saving online.'}throw e}}
const store=async(o={},path)=>{const id=await token();return ask(DOC+(path||'/saves/'+A.acct.uid),{...o,headers:{Authorization:'Bearer '+id,'Content-Type':'application/json'}})};
async function getCloud(){try{const j=await store();let d=null;try{d=A.ok(JSON.parse(j.fields.data.stringValue))}catch(e){}return{d,ut:j.updateTime}}catch(e){if(e.http==404)return null;throw e}}
async function putCloud(ka){const S=A.get(),at=S.at,who=A.acct.uid,body=JSON.stringify({writes:[{update:{name:`${DB}/saves/${who}`,fields:{data:{stringValue:JSON.stringify(S)},at:{integerValue:String(at)}}},currentDocument:A.acct.ut?{updateTime:A.acct.ut}:{exists:false}}]});
 const j=await store({method:'POST',body,keepalive:!!ka&&body.length<60000},':commit');if(A.acct?.uid===who){A.acct.ut=j.writeResults?.[0]?.updateTime||j.commitTime;A.acct.at=at;keep();A.note='Saved online'}}
// Send this device's progress up, unless another device got there first
export function push(ka){A.touch();const S=A.get();if(!cloudOn||!A.acct||!S||A.clash||busy||S.at===A.acct.at)return busy;
 return busy=putCloud(ka).catch(async e=>{if(e.st=='FAILED_PRECONDITION'||e.st=='ALREADY_EXISTS'||e.http==409||(e.http==404&&A.acct?.ut)){const c=await getCloud().catch(()=>false);if(c===null){if(A.acct)A.acct.ut='';return}if(c&&!c.d){A.acct.ut=c.ut;return}if(c){A.clash=c;A.toast('Another device has a different save. Open Menu, then Account.')}}else A.note=e.msg||''}).finally(()=>busy=null)}
export async function pull(){if(!cloudOn||!A.acct)return;const L=A.get();
 try{const c=await getCloud();if(!A.acct)return;if(!c||!c.d){A.acct.ut=c?c.ut:'';A.acct.at=0;keep();if(L)await push();return}
  if(c.ut===A.acct.ut){if(L&&L.at!==A.acct.at)await push();else A.note='Saved online';return}
  if(!L||L.at===A.acct.at||L.at===c.d.at)take(c);else A.clash=c}catch(e){A.note=e.msg||''}}
export function take(c){A.set(c.d);A.acct.ut=c.ut;A.acct.at=c.d.at;A.clash=null;keep();A.note='Saved online'}
export const settled=async()=>{await busy;await push();await busy};
export const same=()=>A.get()?.at===A.acct?.at;
export async function sign(up,email,password){const j=await post(up?'signUp':'signInWithPassword',{email,password,returnSecureToken:true});A.acct={uid:j.localId,email:j.email,rt:j.refreshToken,ut:'',at:0};tokn={id:j.idToken,till:Date.now()+3e6};keep();await pull()}
export function signOut(){A.acct=null;tokn=null;A.clash=null;keep()}
export async function keepMine(){A.acct.ut=A.clash.ut;A.acct.at=0;A.clash=null;keep();await push()}
export async function reset(email){try{await post('sendOobCode',{requestType:'PASSWORD_RESET',email})}catch(e){if(e.code!='EMAIL_NOT_FOUND')throw e}}
export async function erase(){await busy;const id=await token();for(const f of await myFriends())await fdel('friends/'+f.id);await beat();if(A.acct.tag)await fdel('tags/'+A.acct.tag);await fdel('here/'+A.acct.uid);await store({method:'DELETE'});A.acct.ut='';A.acct.at=0;keep();await post('delete',{idToken:id});signOut()}
// ---------- friends
const ENC=v=>typeof v=='number'?{integerValue:String(Math.round(v))}:typeof v=='boolean'?{booleanValue:v}:Array.isArray(v)?{arrayValue:{values:v.map(ENC)}}:{stringValue:String(v)};
const DEC=v=>'integerValue'in v?+v.integerValue:'booleanValue'in v?v.booleanValue:'arrayValue'in v?(v.arrayValue.values||[]).map(DEC):v.stringValue??'';
const docOf=d=>Object.fromEntries(Object.entries(d.fields||{}).map(([k,v])=>[k,DEC(v)]));
export const fget=async p=>{try{return docOf(await store({},'/'+p))}catch(e){if(e.http==404||e.http==403)return null;throw e}};
export const fset=(p,o,pre)=>store({method:'POST',body:JSON.stringify({writes:[{update:{name:`${DB}/${p}`,fields:Object.fromEntries(Object.entries(o).map(([k,v])=>[k,ENC(v)]))},...(pre?{currentDocument:pre}:{})}]})},':commit');
export const fdel=p=>store({method:'DELETE'},'/'+p);
const find=async q=>(await store({method:'POST',body:JSON.stringify({structuredQuery:q})},':runQuery')).filter?.(r=>r.document).map(r=>({id:r.document.name.split('/').pop(),...docOf(r.document)}))||[];
export const pair=(a,b)=>a<b?a+'_'+b:b+'_'+a;
export const myFriends=()=>find({from:[{collectionId:'friends'}],where:{fieldFilter:{field:{fieldPath:'u'},op:'ARRAY_CONTAINS',value:{stringValue:A.acct.uid}}},limit:60});
export const code=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>'ABEFHJKLMNPRSTUWXYZ'[b%19]).join('');
let hb=null;export function beat(){const h=A.here();if(!cloudOn||!A.acct||!h||hb)return hb;return hb=(async()=>{const me=A.acct.uid;
 if(!A.acct.tag){const o=await fget('here/'+me);if(o?.tag)A.acct.tag=o.tag;else for(let i=0;i<4&&!A.acct.tag;i++){const t=code(6);try{await fset('tags/'+t,{uid:me,name:h.name},{exists:false});A.acct.tag=t}catch(e){if(e.code=='OFFLINE')throw e}}keep()}
 if(A.acct?.uid===me&&A.acct.tag)await fset('here/'+me,{tag:A.acct.tag,name:h.name,lv:h.lv,cls:h.cls,party:h.party||'',at:Date.now()})})().catch(()=>{}).finally(()=>hb=null)}
