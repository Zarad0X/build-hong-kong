from concurrent.futures import ThreadPoolExecutor
import subprocess,re
from html import unescape
from urllib.parse import quote
roots='https://www.lcsd.gov.hk'
urls={'ticket-office-official.jpg':roots+'/en/hkc/common/images/HKC Photos/BoxOffice2023.jpg','yellow-gate-close.jpg':'https://n.sinaimg.cn/spider202017/290/w1080h810/20200107/6292-imvsvyz3218735.jpg'}
for name,file in [('ext','exterior-page.html'),('access','accessible-page.html')]:
 h=open(file).read()
 h=h.split('無障礙設施及服務</h1>')[-1] if name=='access' else h
 links=re.findall(r'(?:href|src)="(/en/hkc/common/images/[^\"]+?\.jpg)"',h)
 links=[unescape(u) for u in dict.fromkeys(links) if '(18)' in u or 'w415H262' in u]
 for i,u in enumerate(links): urls[f'{name}-detail-{i+1}.jpg']=roots+u

def fetch(item):
 name,url=item
 for pref in [[],['--noproxy','*','-k']]:
  r=subprocess.run(['curl',*pref,'-fsSL','--max-time','9',quote(url,safe=':/%?='),'-o',name],capture_output=True)
  if r.returncode==0: return print(name)
 print(name,'failed')
with ThreadPoolExecutor(max_workers=8) as pool: list(pool.map(fetch,urls.items()))
