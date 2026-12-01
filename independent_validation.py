"""Independent numerical checks on bundled synthetic benchmark snapshots; not external certification."""
import json, pathlib, numpy as np, pandas as pd
from scipy.integrate import quad
from statsmodels.stats.multitest import multipletests
P=pathlib.Path(__file__).parent
report=[]
def check(n,category,actual,expected):
    a,b=float(actual),float(expected)
    report.append(dict(n=n,category=category,error=abs(a-b),passed=bool(np.isclose(a,b,rtol=1e-9,atol=1e-10))))
def load(name):return json.loads((P/name).read_text())
for n in (300,600):
    df=pd.read_csv(P/f'VIETRA_N{n}.csv'); r=load(f'N{n}_unified_advanced.json')['results']
    p=r['predictive']; d=pd.DataFrame(p['predictions'],columns=p['predictionColumns'])
    for m in p['metrics']:
        z=d[d.indicator==m['indicator']]; y=z.actual; e=(y-z.PLS)**2; lm=(y-z.LM)**2; base=(y-z['mean'])**2
        for k,v in dict(rmse=np.sqrt(e.mean()),mae=abs(y-z.PLS).mean(),lmRMSE=np.sqrt(lm.mean()),lmMAE=abs(y-z.LM).mean(),meanRMSE=np.sqrt(base.mean()),q2=1-e.sum()/base.sum()).items():check(n,'PLSpredict metrics',m[k],v)
        check(n,'PLSpredict OOF uniqueness',len(z),len(z.drop_duplicates(['repeat','case'])))
    for a in r['ann']['results']:
        v=a['validation']; d=pd.DataFrame(v['predictions']);
        for s in v['summary']:
            z=d[d.repeat==s['repeat']]; y=z.actual
            check(n,'ANN OOF uniqueness',len(z),z.id.nunique())
            for k,m in s['models'].items():
                e=y-z[k]
                for key,val in dict(rmse=np.sqrt((e**2).mean()),mae=abs(e).mean(),r2=1-(e**2).sum()/((y-y.mean())**2).sum()).items():check(n,'ANN metrics',m[key],val)
    for c in r['ipma']['constructs']:
        items=[i for i in r['ipma']['indicators'] if i['construct']==c['construct']]
        check(n,'IPMA reconciliation',sum(i['importance'] for i in items),c['importance']);check(n,'IPMA reconciliation',sum(i['weight']*i['performance'] for i in items),c['performance'])
    for m in r['micom']['paths']:check(n,'MGA difference',m['diff'],m['betaA']-m['betaB'])
    for m in r['micom']['constructs']:check(n,'MICOM composition rule',m['composition'],m['c']>=m['c05'])
    s=r['structural'];
    for m in s['table']:check(n,'Structural table reconciliation',m['beta'],s['effects'][m['effect']])
    for m in r['nca']['results']:
        x=df[m['condition']].to_numpy();y=df[r['nca']['settings']['target']].to_numpy();xx=np.unique(x); yy=np.array([y[x<=v].max() for v in xx]); mask=np.r_[True,np.diff(yy)>0]; px,py=xx[mask],yy[mask]; scope=np.ptp(x)*np.ptp(y)
        if m['method']=='CE-FDH':area=np.sum(np.diff(np.r_[px,x.max()])*(y.max()-py))
        else:
            b,a=np.polyfit(px,py,1);area=quad(lambda t:y.max()-np.clip(a+b*t,y.min(),y.max()),x.min(),x.max(),epsabs=1e-10,points=[t for t in [(y.min()-a)/b,(y.max()-a)/b] if x.min()<t<x.max()])[0]
        check(n,'NCA independent area',m['d'],area/scope)
    q=r['qca']; opt=q['settings']; cols=opt['conditions']+[opt['target']]; vals=[]
    for c,(lo,mid,hi) in zip(cols,opt['anchors']):
        x=df[c].to_numpy();vals.append(1/(1+np.exp(-np.log(19)*(x-mid)/np.where(x<mid,mid-lo,hi-mid))))
    X=np.array(vals[:-1]).T; Y=vals[-1];check(n,'QCA split disjoint',len(set(q['train'])&set(q['test'])),0);check(n,'QCA split coverage',len(set(q['train']+q['test'])),n)
    for out in q['results']:
        y=Y if out['outcome']=='High' else 1-Y
        def membership(term):return np.min(np.column_stack([X[:,i] if c=='1' else 1-X[:,i] for i,c in enumerate(term) if c!='-']),axis=1)
        def assess(z,m,split):
            idx=np.array(q[split])-1; a=z[idx];b=y[idx];s=np.minimum(a,b).sum();t=np.minimum(np.minimum(a,b),1-b).sum()
            for k,v in dict(consistency=s/a.sum(),coverage=s/b.sum(),pri=(s-t)/(a.sum()-t)).items():check(n,'QCA frozen holdout metrics',m[split][k],v)
        for sol in out['predictive']:
            z=np.max([membership(t) for t in sol['terms']],axis=0)
            for split in ('train','test'):
                assess(z,sol,split)
                for prop in sol['propositions']:assess(membership(prop['term']),prop,split)
    patch=load(f'N{n}_nca_patch.json')['results']['nca']['results'];
    for j,m in enumerate(patch):
        B=m['attempted'];check(n,'NCA permutation accounting',m['valid']+m['failed'],B)
        for i,v in enumerate([(m['hits']+1)/(B+1),(m['hits']+m['failed']+1)/(B+1)]):check(n,'NCA bounds',m['pBounds'][i],v)
    for i in range(2):
        adj=multipletests([m['pBounds'][i] for m in patch],method='holm')[1]
        for m,v in zip(patch,adj):check(n,'NCA Holm bounds',m['holmBounds'][i],v)
summary={}
for x in report:
    k=x['category']; s=summary.setdefault(k,dict(checks=0,failed=0,max_error=0));s['checks']+=1;s['failed']+=not x['passed'];s['max_error']=max(s['max_error'],x['error'])
result=dict(status='PASS' if all(x['passed'] for x in report) else 'FAIL',publicationReady=False,scope='Saved synthetic snapshots; no independent PLS estimation, ANN training, MICOM permutation or QCA minimization.',summary=summary,checks=report)
(P/'INDEPENDENT_VALIDATION.json').write_text(json.dumps(result,indent=2));print(json.dumps({k:v for k,v in result.items() if k!='checks'},indent=2));raise SystemExit(result['status']!='PASS')
