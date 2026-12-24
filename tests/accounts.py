import json,subprocess,time,urllib.request,urllib.error
from playwright.sync_api import sync_playwright
A='http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/accounts:';D='http://127.0.0.1:8080/v1/projects/demo-sq/databases/(default)/documents/'
def rq(u,m='GET',b=None,t=None):
    q=urllib.request.Request(u,method=m,data=json.dumps(b).encode() if b is not None else None,headers={'Content-Type':'application/json',**({'Authorization':'Bearer '+t} if t else {})})
    try:
        with urllib.request.urlopen(q) as r:return r.status,json.loads(r.read() or b'{}')
    except urllib.error.HTTPError as e:return e.code,{}
def su(e):j=rq(A+'signUp?key=x','POST',{'email':e,'password':'hunter22','returnSecureToken':True})[1];return j['localId'],j['idToken']
u1,t1=su('a@x.co');u2,t2=su('b@x.co')
doc=lambda d='{}',at=1,**k:{'fields':{'data':{'stringValue':d},'at':{'integerValue':str(at)},**k}}
C=[('own create',rq(D+'saves/'+u1,'PATCH',doc(),t1)[0],200),('own read',rq(D+'saves/'+u1,t=t1)[0],200),('other read',rq(D+'saves/'+u1,t=t2)[0],403),('other write',rq(D+'saves/'+u1,'PATCH',doc(),t2)[0],403),('other delete',rq(D+'saves/'+u1,'DELETE',t=t2)[0],403),('anon read',rq(D+'saves/'+u1)[0],403),('anon write',rq(D+'saves/zz','PATCH',doc())[0],403),('list',rq(D+'saves',t=t1)[0],403),('huge',rq(D+'saves/'+u1,'PATCH',doc('x'*60001),t1)[0],403),('extra field',rq(D+'saves/'+u1,'PATCH',doc(z={'stringValue':'a'}),t1)[0],403),('wrong type',rq(D+'saves/'+u1,'PATCH',{'fields':{'data':{'integerValue':'1'},'at':{'integerValue':'1'}}},t1)[0],403),('other collection',rq(D+'x/'+u1,'PATCH',doc(),t1)[0],403),('subcollection',rq(D+'saves/'+u1+'/x/y','PATCH',doc(),t1)[0],403),('own delete',rq(D+'saves/'+u1,'DELETE',t=t1)[0],200)]
print('RULES',sum(a==b for _,a,b in C),'/',len(C),[c for c in C if c[1]!=c[2]])
hs=subprocess.Popen(['python3','-m','http.server','8123'],cwd='.',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);errs=[]
    def dev():
        g=b.new_context(viewport={'width':390,'height':760}).new_page();g.set_default_timeout(8000);g.on('response',lambda r:r.status>=400 and print('  HTTP',r.status,r.request.method,r.url[-110:],r.text()[:300].replace(chr(10),' ')));g.on('pageerror',lambda e:errs.append(str(e)))
        g.add_init_script("window.SQ_FIREBASE={apiKey:'x',projectId:'demo-sq',auth:'http://127.0.0.1:9099/identitytoolkit.googleapis.com',token:'http://127.0.0.1:9099/securetoken.googleapis.com',store:'http://127.0.0.1:8080'}")
        g.goto('http://localhost:8123/');g.wait_for_timeout(500);return g
    sh=lambda g,n:g.screenshot(path=f'/tmp/a{n}.png')
    def back(g):
        g.click('[data-a=x]')
    x=dev();sh(x,0);x.click('#new');x.fill('#nm','Chace');x.click('[data-a=ok]');x.evaluate("SQ.s.g=500");x.click('#pack');x.click('[data-a=acc]');sh(x,1)
    x.fill('#em','hero@x.co');x.fill('#pw','123');x.click('#af button');x.wait_for_selector('[role=alert]');print('weak:',x.inner_text('[role=alert]'))
    x.fill('#pw','campfire9');x.click('#af button');x.wait_for_selector('[data-a=out]');print('made:',x.inner_text('[role=alert]'),'|',x.inner_text('#sn'));sh(x,2)
    y=dev();y.click('#acc');print('2nd dev opens on',y.inner_text('#box h2'));y.fill('#em','hero@x.co');y.fill('#pw','wrongpass');y.click('#af button');y.wait_for_selector('[role=alert]');print('wrong:',y.inner_text('[role=alert]'))
    y.fill('#pw','campfire9');y.click('#af button');y.wait_for_function("document.getElementById('cont').textContent.includes('Chace')");y.click('#cont');y.wait_for_function("SQ.mode=='play'");print('dev2 has',y.evaluate("[SQ.s.L.name,SQ.s.g]"))
    # dev2 progresses, saves; dev1 (clean) reloads and gets it
    y.evaluate("SQ.s.g=900");y.click('#pack');y.click('[data-a=acc]');y.click('[data-a=now]');y.wait_for_function("document.querySelector('[role=alert]')?.textContent=='Saved online.'")
    x.reload();x.wait_for_timeout(1200);x.click('#cont');x.wait_for_function("SQ.mode=='play'");print('dev1 now',x.evaluate("SQ.s.g"))
    # conflict
    x.evaluate("SQ.s.g=1111");x.click('#pack');x.click('[data-a=acc]');x.click('[data-a=now]');x.wait_for_function("document.querySelector('[role=alert]')?.textContent=='Saved online.'")
    y.evaluate("SQ.s.g=2222");y.click('[data-a=now]');y.wait_for_selector('[data-a=mine]');sh(y,3);y.click('[data-a=mine]');y.wait_for_selector('[data-a=out]');y.wait_for_timeout(300)
    x.reload();x.wait_for_timeout(1200);x.click('#cont');x.wait_for_function("SQ.mode=='play'");print('conflict kept',x.evaluate("SQ.s.g"))
    # offline play then reload
    x.context.set_offline(True);x.evaluate("SQ.s.g=3333");x.click('#pack');x.click('[data-a=acc]');x.click('[data-a=now]');x.wait_for_selector('[role=alert]');print('offline:',x.inner_text('[role=alert]'));x.click('[data-a=out]');x.wait_for_timeout(500);print('signout offline:',x.inner_text('[role=alert]'));x.context.set_offline(False);x.wait_for_timeout(1200)
    x.click('[data-a=out]');x.wait_for_function("SQ.mode=='title'");print('after out, local save',x.evaluate("localStorage.getItem('sidequest.v1')"),x.inner_text('#title nav').replace('\n',' / '))
    x.click('#acc');x.fill('#em','hero@x.co');x.click('[data-a=forgot]');x.wait_for_selector('[role=alert]');print('reset:',x.inner_text('[role=alert]')[:50])
    x.fill('#pw','campfire9');x.click('#af button');x.wait_for_function("document.getElementById('cont').textContent.includes('Chace')");x.click('#cont');x.wait_for_function("SQ.mode=='play'");print('back',x.evaluate("SQ.s.g"))
    x.click('#pack');x.click('[data-a=acc]');x.click('[data-a=del]');x.click('[data-a=yes]');x.wait_for_function("document.querySelector('[role=alert]')?.textContent.includes('deleted')");print('deleted; signin again ->',rq(A+'signInWithPassword?key=x','POST',{'email':'hero@x.co','password':'campfire9'})[0])
    # signed-in co-device y whose account vanished
    y.reload();y.wait_for_timeout(1500);print('ghost dev ok',y.inner_text('#cont'))
    # old saves still load
    z=dev();z.evaluate("localStorage.setItem('sidequest.v1',JSON.stringify({L:{name:'Old',cls:'witch'},lv:4,g:77}))");z.reload();z.wait_for_timeout(900);z.click('#cont');z.wait_for_timeout(400);print('old save',z.evaluate("[SQ.s.lv,SQ.s.g,SQ.mode]"))
    z.evaluate("SQ.s.reg||0");z.evaluate("()=>{SQ.s.charms=[1,2,3].map(i=>({n:'Ring '+i,k:'vig',v:i,d:'+'+i}));SQ.s.eq=[0,2];SQ.open.smith()}");z.click('[data-a=sell]');print('sell',z.evaluate("[SQ.s.charms.length,SQ.s.eq,SQ.s.g]"))
    z.click('[data-a=x]');z.evaluate("SQ.s.q=[{who:'A',k:'herb',have:3,n:3,g:5,sh:0,name:'Tea',d:'x'}]");z.wait_for_timeout(200);sh(z,4)
    print('errs',errs)
finally:hs.kill()
