import re,sys
css=open('wp-content/uploads/elementor/css/post-622.css').read()
css=re.sub(r'/\*[\s\S]*?\*/','',css)
KEYS=['#curriculum','#trainers','#compare','#tool-strip','.am-sec','.am-wrap','.am-eyebrow','.tl','.tr','.am-tr-','.amx-t','.amx-tablewrap','.cp-','.amx-toolstrip','.amx-marquee','.am-extlink','.amx-hl','.amx-accbody','.tl-']
def match(sel):
    return any(re.search(re.escape(k)+r'(?![a-z0-9_])' if not k.endswith('-') else re.escape(k),sel) for k in KEYS)
def parse(s):
    out=[];i=0
    while i<len(s):
        j=s.find('{',i)
        if j<0:break
        sel=s[i:j].strip();d=1;k=j+1
        while d:
            if s[k]=='{':d+=1
            elif s[k]=='}':d-=1
            k+=1
        out.append((sel,s[j+1:k-1]));i=k
    return out
res=[];kf=set();vars_=set()
def clean(x):
    x=re.sub(r'\.elementor-622\b\s*','',x);x=re.sub(r'\.am-lp\b\s*','',x);x=re.sub(r'body\s+','',x)
    for a,b in (('#curriculum','#home-tools'),('#trainers','#home-trainers'),('#compare','#home-compare'),('#tool-strip','#home-tool-strip')): x=x.replace(a,b)
    return x.strip()
def scope(sel):
    return ','.join('.cv-v2 '+clean(x) for x in sel.split(','))
for sel,body in parse(css):
    if sel.startswith('@media') or sel.startswith('@supports'):
        inner=[scope(s)+'{'+b+'}' for s,b in parse(body) if match(s)]
        if inner: res.append(sel+'{'+''.join(inner)+'}')
    elif sel.startswith('@keyframes'):
        kf.add((sel,body))
    elif match(sel):
        res.append(scope(sel)+'{'+body+'}')
out=''.join(res)
used=set(re.findall(r'animation(?:-name)?:\s*([a-zA-Z0-9_-]+)',out))
for sel,body in kf:
    if sel.split()[1] in used: out+=sel+'{'+body+'}'
v=set(re.findall(r'var\((--[a-z0-9-]+)',out))
print(len(out),'vars',v,file=sys.stderr)
roots=[(s,b) for s,b in parse(css) if any(x in s for x in [':root','body','.amh','.elementor-622']) and '--' in b]
print([s for s,b in roots][:10],file=sys.stderr)
decl=''
for sel,body in parse(css):
    if re.match(r'^(\.am-lp,\s*:root|:root|\.elementor-622|\.am-lp)$',sel.replace('\n',' ').strip()):
        decl+=';'.join(l.strip() for l in body.split(';') if l.strip().startswith('--'))+';'
print('.cv-v2{'+decl+'}'+out)
