def sub(fn,ps):
    s=open(fn).read()
    for a,b in ps:
        assert s.count(a)==1,(fn,a[:70],s.count(a));s=s.replace(a,b)
    open(fn,'w').write(s)
