import json,subprocess,time,urllib.request,urllib.error,datetime
from playwright.sync_api import sync_playwright
A='http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:';D='http://127.0.0.1:8080/v1/projects/demo-sq/databases/(default)/documents/'
def rq(u,m='GET',b=None,t=None):
    q=urllib.request.Request(u,method=m,data=json.dumps(b).encode() if b is not None else None,headers={'Content-Type':'application/json',**({'Authorization':'Bearer '+t} if t else {})})
    try:
        with urllib.request.urlopen(q) as r:return r.status
    except urllib.error.HTTPError as e:return e.code
def su(e):
    q=urllib.request.Request(A+'signUp?key=x',method='POST',data=json.dumps({'email':e,'password':'hunter22','returnSecureToken':True}).encode(),headers={'Content-Type':'application/json'});j=json.loads(urllib.request.urlopen(q).read());return j['localId'],j['idToken']
def v(x):return {'booleanValue':x} if isinstance(x,bool) else {'integerValue':str(x)} if isinstance(x,int) else {'arrayValue':{'values':[v(i) for i in x]}} if isinstance(x,list) else {'stringValue':x}
def d(**k):return {'fields':{a:v(b) for a,b in k.items()}}
(a,ta),(b,tb),(c,tc)=su('a@q.co'),su('b@q.co'),su('c@q.co')
day=datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%d');P=lambda x,y:'_'.join(sorted([x,y]));F=lambda x,y,by,ok=False,**k:d(u=sorted([x,y]),by=by,ok=ok,**{'from':'A','to':'B','at':1},**k)
H=lambda **k:d(**{**dict(tag='ABEFHJ',name='A',lv=1,cls='knight',party='ABEFH',at=1),**k});Sc=lambda ms,**k:d(cls='knight',ms=ms,at=1,**k)
C=[]
def t(n,got,want):C.append((n,got,want))
t('tag make',rq(D+'tags/ABEFHJ','PATCH',d(uid=a,name='A'),ta),200);t('tag steal',rq(D+'tags/ABEFHJ','PATCH',d(uid=b,name='B'),tb),403);t('tag for other',rq(D+'tags/ZZZZZZ','PATCH',d(uid=a,name='x'),tb),403);t('tag bad',rq(D+'tags/abc','PATCH',d(uid=b,name='x'),tb),403);t('tag get',rq(D+'tags/ABEFHJ',t=tb),200);t('tag anon',rq(D+'tags/ABEFHJ'),403);t('tag list',rq(D+'tags',t=tb),403);t('tag del other',rq(D+'tags/ABEFHJ','DELETE',t=tb),403)
t('here make',rq(D+'here/'+a,'PATCH',H(),ta),200);t('here stranger',rq(D+'here/'+a,t=tb),403);t('here forge',rq(D+'here/'+a,'PATCH',H(),tb),403);t('here long name',rq(D+'here/'+a,'PATCH',H(name='x'*15),ta),403);t('here email field',rq(D+'here/'+a,'PATCH',H(email='x'),ta),403)
t('fr preaccepted',rq(D+'friends/'+P(a,b),'PATCH',F(a,b,a,True),ta),403);t('fr as other',rq(D+'friends/'+P(a,b),'PATCH',F(a,b,b),ta),403);t('fr between others',rq(D+'friends/'+P(b,c),'PATCH',F(b,c,a),ta),403);t('fr wrong id',rq(D+'friends/zz_zz','PATCH',F(a,b,a),ta),403)
t('fr ask',rq(D+'friends/'+P(a,b),'PATCH',F(a,b,a),ta),200);t('fr self accept',rq(D+'friends/'+P(a,b),'PATCH',F(a,b,a,True),ta),403);t('here pending',rq(D+'here/'+a,t=tb),403);t('fr third read',rq(D+'friends/'+P(a,b),t=tc),403);t('fr third accept',rq(D+'friends/'+P(a,b),'PATCH',F(a,b,a,True),tc),403);t('fr accept+edit',rq(D+'friends/'+P(a,b),'PATCH',d(u=sorted([a,b]),by=a,ok=True,**{'from':'EVIL','to':'B','at':1}),tb),403)
t('fr accept',rq(D+'friends/'+P(a,b),'PATCH',F(a,b,a,True),tb),200);t('here friend',rq(D+'here/'+a,t=tb),200);t('here still not c',rq(D+'here/'+a,t=tc),403);t('fr list all',rq(D+'friends',t=tc),403);t('fr third del',rq(D+'friends/'+P(a,b),'DELETE',t=tc),403);t('fr del',rq(D+'friends/'+P(a,b),'DELETE',t=tb),200);t('here after rm',rq(D+'here/'+a,t=tb),403)
S=D+f'daily/{day}/scores/';t('sc',rq(S+a,'PATCH',Sc(60000),ta),200);t('sc worse',rq(S+a,'PATCH',Sc(70000),ta),403);t('sc better',rq(S+a,'PATCH',Sc(50000),ta),200);t('sc forge',rq(S+a,'PATCH',Sc(40000),tb),403);t('sc impossible',rq(S+b,'PATCH',Sc(5),tb),403);t('sc other day',rq(D+'daily/2026-01-01/scores/'+b,'PATCH',Sc(50000),tb),403);t('sc name',rq(S+b,'PATCH',Sc(50000,name='bad'),tb),403);t('sc read',rq(S,t=tb),200);t('sc anon',rq(S),403)
print('RULES2',sum(g==w for _,g,w in C),'/',len(C),[x for x in C if x[1]!=x[2]],flush=True)
ps=subprocess.Popen(['node','node_modules/.bin/peerjs','--port','9000','--path','/','--host','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
hs=subprocess.Popen(['python3','-m','http.server','8123'],cwd='.',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(2)
try:
  with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--disable-features=WebRtcHideLocalIpsWithMdns']);er=[]
    def dev(n):
        g=br.new_context(viewport={'width':390,'height':760}).new_page();g.set_default_timeout(9000);g.on('pageerror',lambda e:er.append(str(e)[:200]))
        g.add_init_script("window.SQ_PEER={host:'127.0.0.1',port:9000,path:'/',config:{iceServers:[]}};window.SQ_FIREBASE={apiKey:'x',projectId:'demo-sq',auth:'http://127.0.0.1:9099/identitytoolkit.googleapis.com',token:'http://127.0.0.1:9099/securetoken.googleapis.com',store:'http://127.0.0.1:8080'}")
        g.goto('http://localhost:8123/');g.wait_for_timeout(300);g.click('#new');g.fill('#nm',n);g.click('[data-a=ok]');g.wait_for_timeout(200);g.evaluate("SQ.open.friends()");g.click('[data-a=acc]');g.fill('#em',n+'@w.co');g.fill('#pw','campfire9');g.click('#af button');g.wait_for_selector('[data-a=out]');g.click('[data-a=x]');g.wait_for_function("document.getElementById('tg')?.textContent.match(/^[A-Z]{6}$/)");return g
    x,y=dev('Chace'),dev('Yaz')
    x.fill('#code',y.inner_text('#tg').lower());x.click('[data-a=add]');x.wait_for_function("document.querySelector('[role=alert]')?.textContent=='Request sent.'")
    y.click('[data-a=re]');y.wait_for_selector('[data-a=yes]');y.screenshot(path='/tmp/f0.png');y.click('[data-a=yes]');y.wait_for_selector('[data-a=rm]')
    y.click('[data-a=x]');y.click('[data-a=host]');y.wait_for_function("SQ.net.code");y.click('[data-a=x]');y.wait_for_timeout(1200)
    y.evaluate("()=>{SQ.s.deco={0:'statue'};SQ.camp()}")
    x.click('[data-a=re]');x.wait_for_selector('[data-a=join]');x.screenshot(path='/tmp/f1.png');x.click('[data-a=join]');x.wait_for_function("SQ.net.role=='guest'");x.wait_for_timeout(600);print('joined, sees host decor',x.evaluate("SQ.w.deco"),flush=True)
    y.evaluate("()=>{SQ.s.reg.b='queen';SQ.region()}");x.wait_for_timeout(900);print('coop foes',y.evaluate("SQ.en.length"),x.evaluate("SQ.en.length"))
    # guest parries
    print('guest parry',x.evaluate("""async()=>{let n=0;for(let i=0;i<500&&!n;i++){const p=SQ.p,e=SQ.en.find(e=>e.k=='husk'||e.k=='guard');if(!e)return 'none';p.hp=100;p.st=80;p.x=e.x-12;p.y=e.y;if(e.s=='hit'||(e.s=='wind'&&e.t<.12)){p.cd=0;SQ.parry()}if(e.s=='stun')n++;await new Promise(r=>setTimeout(r,25))}return n}"""))
    x.evaluate("()=>{window.iv=setInterval(()=>{const e=SQ.en.find(e=>!e.boss&&e.s!='sleep');if(!e)return;const p=SQ.p;p.hp=100;p.st=90;p.sk=0;p.x=e.x-13;p.y=e.y;SQ.strike();SQ.skill()},50)}");x.wait_for_timeout(5000);x.evaluate("clearInterval(iv)");print('kills',x.evaluate("SQ.s.kills"),y.evaluate("SQ.s.kills"))
    for g in(x,y):g.evaluate("()=>{window.iv=setInterval(()=>{const e=SQ.en.find(e=>e.boss),p=SQ.p;if(!e){return}p.hp=100;p.st=90;p.x=e.x;p.y=e.y+13;SQ.strike()},50)}")
    y.wait_for_function("SQ.s.bosses>0",timeout=60000);x.wait_for_timeout(500);print('boss',x.evaluate("[SQ.s.bosses,SQ.s.bt,SQ.s.arms.length]"),y.evaluate("[SQ.s.bosses,SQ.s.arms.length]"))
    x.evaluate("clearInterval(iv)");y.evaluate("clearInterval(iv)");x.screenshot(path='/tmp/f3.png')
    x.evaluate("SQ.open.party()");x.click('[data-a=bye]');x.wait_for_timeout(300)
    x.evaluate("()=>{SQ.startDaily();SQ.run.t=42;const p=SQ.p;let n=0;while(!SQ.run.done&&n++<9000){const e=SQ.en.find(e=>e.boss);p.hp=100;p.st=90;p.x=e.x;p.y=e.y+14;SQ.strike();SQ.tick(.016)}}");x.wait_for_timeout(900);x.evaluate("SQ.camp();SQ.open.daily()");x.wait_for_timeout(900);x.screenshot(path='/tmp/f2.png');print('board',x.inner_text('#lb').replace('\n',' | '))
    x.evaluate("SQ.open.friends()");x.click('[data-a=x]');x.click('[data-a=x]');x.click('#pack');x.click('[data-a=acc]');x.click('[data-a=del]');x.click('[data-a=yes]');x.wait_for_function("document.querySelector('[role=alert]')");print('delete:',x.inner_text('[role=alert]'));y.evaluate("SQ.open.friends()");y.wait_for_timeout(900);print('y friends:',y.inner_text('#fl'),er)
finally:ps.kill();hs.kill()
