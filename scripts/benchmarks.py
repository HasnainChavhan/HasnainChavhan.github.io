"""Build aggregate-only public datasets for the browser workspaces."""
import csv, io, json, traceback, urllib.request, zipfile
from pathlib import Path
from collections import defaultdict
from decimal import Decimal
import xlrd, openpyxl
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import confusion_matrix, roc_auc_score
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB

out = Path('output')
out.mkdir(exist_ok=True)

def save(key, obj):
    (out / (key+'.json')).write_text(json.dumps(obj,separators=(',',':')))
    print(key, len(obj))

def get(url):
    with urllib.request.urlopen(url, timeout=60) as res:
        print(res.status, res.headers.get('Access-Control-Allow-Origin'))
        return res.read()

def uci(name):
    return zipfile.ZipFile(io.BytesIO(get('https://archive.ics.uci.edu/static/public/'+name+'.zip')))

def parking():
    item=json.loads(get('https://api.data.gov.sg/v1/transport/carpark-availability'))['items'][0]
    save('parking',[item['timestamp'], [[c['carpark_number'],c['update_datetime'],int(i['lots_available']),int(i['total_lots'])] for c in item['carpark_data'] for i in c['carpark_info'] if i['lot_type']=='C']])

def addresses():
    rows=json.loads(get('https://data.gov.sg/api/action/datastore_search?resource_id=d_23f946fa557947f93a8043bbef41dd09&limit=5000'))['result']['records']
    save('addresses',{r['car_park_no']:r['address'] for r in rows})

def model(name,rows,cols):
    x=[[float(r[i]) for i in cols] for r in rows]
    y=[int(r[-1]) for r in rows]
    a,b,c,d=train_test_split(x,y,test_size=.25,stratify=y,random_state=42)
    classifier=RandomForestClassifier(n_estimators=100,min_samples_leaf=10,random_state=42)
    scores=classifier.fit(a,c).predict_proba(b)[:,1]
    save(name,{'auc':round(roc_auc_score(d,scores),4),'train':len(a),'matrix':[confusion_matrix(d,scores>=i/100,labels=[0,1]).ravel().tolist() for i in range(101)]})

def churn():
    z=uci('563/iranian+churn+dataset')
    rows=list(csv.reader(io.TextIOWrapper(z.open(next(p for p in z.namelist() if p.endswith('.csv'))), encoding='latin1')))
    print(rows[0])
    model('churn',rows[1:], [0,1,2,3,4,5,6,7,9])

def credit():
    z=uci('350/default+of+credit+card+clients')
    book=xlrd.open_workbook(file_contents=z.read(next(p for p in z.namelist() if p.endswith('.xls'))))
    sheet=book.sheet_by_index(0)
    print(sheet.row_values(1))
    model('credit',[sheet.row_values(i) for i in range(2,sheet.nrows)],range(6,24))

def reviews():
    z=uci('331/sentiment+labelled+sentences')
    pairs=[l.rsplit('\t',1) for p in z.namelist() if p.endswith('_labelled.txt') and '__' not in p for l in z.read(p).decode().splitlines() if '\t' in l and l.rsplit('\t',1)[1] in ('0','1')]
    assert len(pairs)>2900, len(pairs)
    x,y=zip(*pairs)
    a,b,c,d=train_test_split(x,y,test_size=.25,stratify=y,random_state=42)
    vec=CountVectorizer(token_pattern='[a-z]+',min_df=2)
    classifier=MultinomialNB().fit(vec.fit_transform(a),c)
    neg,pos=classifier.feature_log_prob_
    save('reviews',dict(accuracy=round(classifier.score(vec.transform(b),d),3),train=len(a),test=len(b),weights=dict(zip(vec.get_feature_names_out().tolist(),(pos-neg).round(5).tolist()))))

def retail():
    z=uci('352/online+retail')
    sheet=openpyxl.load_workbook(z.open(next(p for p in z.namelist() if p.endswith('.xlsx'))),read_only=True).active
    groups=defaultdict(lambda:[set(),0,0])
    for inv,_,_,qty,date,price,_,country in sheet.iter_rows(min_row=2,values_only=True):
        if qty>0 and price>0 and not str(inv).startswith('C'):
            row=groups[date.date().isoformat(),country]
            row[0].add(inv)
            row[1]+=qty
            row[2]+=round(Decimal(str(price))*qty*100)
    save('retail',[[d,k,len(s),q,p] for (d,k),(s,q,p) in sorted(groups.items())])

failed=[]
for task in [parking,addresses,churn,credit,reviews,retail]:
    try:
        task()
    except Exception:
        traceback.print_exc()
        failed.append(task.__name__)
if failed:
    raise RuntimeError(failed)
