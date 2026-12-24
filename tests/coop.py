import subprocess,time
from playwright.sync_api import sync_playwright
ps=subprocess.Popen(['node','node_modules/.bin/peerjs','--port','9000','--path','/','--host','127.0.0.1'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
hs=subprocess.Popen(['python3','-m','http.server','8123'],cwd='.',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(3)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--disable-features=WebRtcHideLocalIpsWithMdns']);P=[];errs=[]
    for n in 'HYB':
        g=b.new_context(viewport={'width':390,'height':844}).new_page();P.append(g);g.on('pageerror',lambda e:errs.append(str(e)))
        g.add_init_script("window.SQ_PEER={host:'127.0.0.1',port:9000,path:'/',config:{iceServers:[]}}")
        g.goto('http://localhost:8123/');g.wait_for_timeout(300);g.click('#duo');g.click('[data-a=ok]')
    h,y,m=P;h.click('[data-a=host]');h.wait_for_function("SQ.net.code");c=h.evaluate("SQ.net.code")
    y.fill('#code','ZZZZZ');y.click('[data-a=join]');y.wait_for_selector('#code');print(y.inner_text('#box p:nth-of-type(2)'))
    for g in(y,m):g.fill('#code',c);g.click('[data-a=join]');g.wait_for_function("SQ.net.role=='guest'")
    h.click('[data-a=x]');h.evaluate("SQ.region()");h.wait_for_timeout(500)
    m.goto('about:blank');h.wait_for_timeout(1200);print('leave',h.evaluate("SQ.net.pl.size"),y.evaluate("SQ.net.pl.size"))
    h.goto('about:blank');y.wait_for_timeout(1200);print('host gone',y.evaluate("[SQ.net.role,SQ.mode,!!SQ.w.camp]"),errs)
finally:ps.kill();hs.kill()
