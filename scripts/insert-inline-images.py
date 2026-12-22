"""Insert inline figures (from src/lib/inline-photos.json) into articles that don't have them yet.
Images are placed before H2 sections spread through the article. Idempotent."""
import json,re,glob,sys
J=json.load(open('src/lib/inline-photos.json'))
by={}
for i in J:
    k,n=i.rsplit('-',1); by.setdefault(k,[]).append(i)
done=0
for f in glob.glob('src/content/articles/*/*.md'):
    s=open(f).read()
    if '/img/a/' in s: continue
    lang=f.split('/')[-2]
    key=re.search(r'^key:\s*"?([^"\n]+)"?',s,re.M).group(1).strip()
    ids=sorted(by.get(key,[]))
    if not ids: continue
    head,body=re.match(r'(---\n.*?\n---\n)(.*)',s,re.S).groups()
    lines=body.split('\n');fence=False;h2=[]
    for n,l in enumerate(lines):
        if l.startswith('```'): fence=not fence
        if not fence and l.startswith('## '): h2.append(n)
    if len(h2)<3: targets=h2[1:2]
    else:
        targets=[h2[2]]
        if len(ids)>1:
            j=max(4,round(len(h2)*0.6)); j=min(j,len(h2)-2)
            if j>2: targets.append(h2[j])
    for t,i in sorted(zip(targets,ids),reverse=True):
        m=J[i][lang]
        lines.insert(t,f'![{m["alt"]}](/img/a/{i}.webp "{m["caption"]}")\n')
    open(f,'w').write(head+'\n'.join(lines)); done+=1
print('updated',done)
