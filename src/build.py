"""Create the standalone reader from a pair of already verified tags, without network access."""
import json,sys,os,re,hashlib,subprocess
from pathlib import Path
if not __debug__:
 raise RuntimeError('Reader validation requires Python assertions')
here=Path(__file__).resolve().parent
repo=Path(os.environ.get("HUB",here.parent)).resolve()
ed=int(sys.argv[1]);code=f'{ed:03}';wiki=f'wiki-{code}';store='edition-'+code
def git(*args):return subprocess.check_output(['git','-C',str(repo),*args])
def at(ref,file):return git('show',ref+':'+file)
tag=git('cat-file','-p',store).decode()
edition=re.search(r'\nEdition ([0-9a-f]{64})\n',tag)[1]
approval=re.search(r'\nApproval ([0-9a-f]{64})\n',tag)[1]
sig=[p for p in git('ls-tree','-r','--name-only',store).decode().splitlines()if p.endswith('/'+approval)]
assert len(sig)==1
j=json.loads(at(store,sig[0]))['body']
def mapfiles(invbytes,signed):
 from collections import Counter
 inv=json.loads(invbytes)
 dig='sha256:'+hashlib.sha256(invbytes).hexdigest()
 files={m['path']:m['content'] for m in inv['files']}
 files['inventory.json']=dig
 want=Counter([(m['role'],m['content'])for m in inv['files']]+[('inventory',dig)])
 assert len(files)==len(inv['files'])+1==len(signed)
 assert want==Counter((m['role'],m['content'])for m in signed)
 return files
if ed>=13:
 b=at(wiki,'inventory.json')
 members=mapfiles(b,j['contents']['members'])
 assert '\nInventory '+members['inventory.json']+'\n' in tag
 assert at(store,'blobs/sha256/'+members['inventory.json'][7:])==b
else:members={m['role']:m['content']for m in j['contents']['members']}
def verified_bytes(f):
 b=at(wiki,f)
 assert 'sha256:'+hashlib.sha256(b).hexdigest()==members[f]
 assert at(store,'blobs/sha256/'+members[f][7:])==b
 return b
result_bytes={};report_parts={}
for group in ('results-evidence.json','results-models.json','results-runs.json'):
 if group not in members:continue
 payload=verified_bytes(group)
 grouped=json.loads(payload)
 assert grouped['schema']=='consensusfast-experiment-group/1'
 assert grouped['origin']['approval']=='c83c0ba473998d12ed710271c82b142628bc707d9d4ff1db6b017cf352c52a40'
 last=0
 for name,record in grouped['files'].items():
  assert re.fullmatch('[a-z0-9-]+[.]json',name) and name not in members and name not in result_bytes
  begin=record['offset'];size=record['size']
  assert type(begin) is int and type(size) is int and last<begin and 0<size<=len(payload)-begin
  file=payload[begin:begin+size]
  assert hashlib.sha256(file).hexdigest()==record['sha256'] and json.loads(file)==record['value']
  result_bytes[name]=file
  last=begin+size
for book in ('experiments-recovery.md','experiments-latency.md','experiments-scoring.md'):
 if book not in members:continue
 text=verified_bytes(book).decode()
 parts=re.findall(r'^<a name="part-([a-z-]+)"></a>\n## ',text,re.M)
 assert len(parts)>=2
 for stem in parts:
  name=stem+'.md'
  assert name not in members and name not in report_parts and '--' not in stem
  report_parts[name]=book+'#part-'+stem
def get(f):
 return json.loads(result_bytes[f] if f in result_bytes else verified_bytes(f))
graph=get('semantic-graph.jsonld')['@graph']
topics={t['@id'].split('#')[-1].rsplit(':',1)[-1]:dict(title=t['label'],meaning=t['text'],neighbors=[u.split('#')[-1].rsplit(':',1)[-1]for u in t['related']])for t in graph if t['@type']=='skos:Concept'}
scores=get('scores.json')
research=get('bibliography.json')
studies=get('studies.json')
leads=get('leads.json')
mentions=get('mentions.json')['edges']
assert len(scores["rows"])+len(leads)+len(research)+len(topics)==len(graph)
d=dict(edition=code,approval=approval,digest=edition,snapshot=scores['captured'],papers=research,studies=studies,questions=leads,topics=topics,submissions=scores['rows'],mentions=[[r['from'][:8],r['to'][:8],r['match']] for r in mentions])
if ed>=13:
 d['declarations']=get('data/declarations.json')['records']
 assert set(d['declarations'])|{v for m in d['declarations'].values() for v in m['declared']}<={x['id'] for x in scores['rows']}
 if 29 <= ed:
  meta=get('paper-history.json')
  active={p[7:-3]for p in members if p.startswith('papers/')and p.endswith('.md')and p!='papers/README.md'}
  assert meta['schema']=='consensusfast-paper-history/1'and set(meta['editions'])=={'edition-028'}
  src=meta['editions']['edition-028'];assert src['approval']=='b0b7fef1064f4eb7d44137db84510e677e3e0ca6a4e64bf2ad1179507a75d658'
  assert re.fullmatch('[0-9a-f]{40}',src['reader'])and re.fullmatch('[0-9a-f]{40}',src['store'])
  earlier={}
  prefix='https://github.com/brandon-eigenlabs/consensus-fast-commons-hub/blob/'
  for key,link in meta['notes'].items():
   assert re.fullmatch('[a-z0-9-]+',key)and link['path']=='papers/'+key+'.md'and link['selected']=='edition-028'
   assert re.fullmatch('[0-9a-f]{64}',link['description'])
   earlier[key]=dict(tag='028',url=prefix+src['reader']+'/'+link['path'],
     statement=prefix+src['store']+'/statements/ed25519-59fa2dc5acb915d525a182f76dba7d397ff204f2ee2cd106ac92fe773669d15c/'+link['description'])
  assert earlier and set(earlier).isdisjoint(active)and active|set(earlier)=={p['id']for p in research}
  d['paperHistory']=earlier
  individual=[('questions','leads')]
 else:individual=[('papers','papers'),('questions','leads')]
 for name,folder in individual:
  assert all(folder+'/'+(r['id'][:8] if name=='submissions' else r['id'])+'.md' in members for r in d[name])
 assert all('concepts/'+id+'.md' in members for id in d['topics'])
 d['notes']=[k[12:-3] for k in members if k.startswith('submissions/') and k.endswith('.md') and not k.endswith('README.md')]
 assert all(r['id'][:8]in d['notes'] for r in studies)
 d['inventory']=members['inventory.json']
if ed>=31:
 from reader_review import submission_reviews
 d['submissionReviews']=submission_reviews(get,ed)
if ed>=33:
 assert {'mysticeti','atlas-fast','wan-change','adaptive-bqs'}<={p['id'] for p in research}
 assert {'one-anchor','last-receiver'}<={q['id'] for q in leads}
 assert {'indirect-certificate','quorum-choice'}<=set(topics)
 assert {'anchors.md','anchors.json','late-clock.md','late-clock.json'}<=set(members)
 def anchorsdata(record):
     f=record['facts']
     assert len(f['exercise']['profiles'])==75
     assert all(len(p['rows'])==22 for p in f['exercise']['profiles'])
     assert f['audit']['counts']['twoLabelGaps']==5 and f['audit']['counts']['maskRows']==1650
     assert len(f['fifth']['rows'])==396 and f['fifth']['summary']['localGaps']==18
     assert len(f['labels']['choices'])==6 and sum(r['count']for r in f['labels']['orders'])==120
     assert set(record['sources'])=={'exercise.py','fifth.py','labels.py','audit.py','reproduce.py'}
     for item in record['sources'].values():
         assert hashlib.sha256(item['text'].encode()).hexdigest()==item['sha256']
     canonical=json.dumps(record,sort_keys=True,separators=(',',':')).encode()
     assert hashlib.sha256(canonical).hexdigest()=='7da63c9254e617cfadb913aea7e36746125733e6578473fe82fac15d40cbe8cf'
     return f
 d['anchors']=anchorsdata(get('anchors.json'))
 clock=get('late-clock.json')
 clock_bytes=json.dumps(clock,sort_keys=True,separators=(',',':')).encode()
 assert hashlib.sha256(clock_bytes).hexdigest()=='6105ba3728473d6181d9aea310715aa1110040beb099e05c950a7ab2ff2fcc2a'
 for group,required in [('lean',{'run.sh','sources.sha256','AuditDelivery.lean','Axioms35.lean','Axioms.log'}),('timing',{'run.sh','candidate.py','rigidorder.h','test.cpp','verify.py','tables.sha256'})]:
     assert required<=set(clock[group])
     for filename,item in clock[group].items():
         assert re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9._-]*',filename)
         assert hashlib.sha256(item['text'].encode()).hexdigest()==item['sha256']
if ed>=32:
 assert {'vantage','sailfish','basil','bchain'}<={p['id'] for p in research}
 assert {'upgrades.md','upgrades.json','restricted-reply.md'}<=set(members)
 def upgradesdata(record):
     f=record['facts']
     assert [len(g['rows']) for g in f['exercise']['groups']]==[73,139]
     assert f['upgrades']['total']==160
     assert f['audit']['guards']['returnObservations']==2080
     for item in record['sources'].values():
         assert hashlib.sha256(item['text'].encode()).hexdigest()==item['sha256']
     canonical=json.dumps(record,sort_keys=True,separators=(',',':')).encode()
     assert hashlib.sha256(canonical).hexdigest()=='559e76e27982212ccd4b9f11de19ac46402342b62455db4966fb2fa3349a8c48'
     return record['facts']
 d['upgrades']=upgradesdata(get('upgrades.json'))
if ed>=31:
 assert {'sensor-ambiguity','byzantine-functions','probabilistic-views','adaptive-isolation'}<={p['id'] for p in research}
 assert {'replay.md','replay.json','second-reply.md'}<=set(members)
 def replaydata(record):
     f=record['facts']['fixture']
     assert [g['counts']['raw']['rows'] for g in f['groups']]==[0,0,18]
     assert [g['counts']['filtered']['rows'] for g in f['groups']]==[0,6,108]
     assert f['maskPairs']==225 and f['voteVectors']==32
     for item in record['sources'].values():
         assert hashlib.sha256(item['text'].encode()).hexdigest()==item['sha256']
     canonical=json.dumps(record,sort_keys=True,separators=(',',':')).encode()
     assert hashlib.sha256(canonical).hexdigest()=='6209bb581b51907f5fa9264872e19194ba93bbaf228da241b523f261791fd370'
     return record['facts']
 d['replay']=replaydata(get('replay.json'))
if ed>=30:
 assert {'timing-inversion','fastpass','homa','dynamic-por'}<={p['id'] for p in research}
 assert {'crossover.md','crossover.json','both-changes.md'}<=set(members)
 def crossoverdata(record):
     a=record['facts']
     assert a['firstStrictGridCrossing']==1500
     assert a['queue']['49']['ackChangeWhenCompressed']['5500']==-40000
     assert a['queue']['53']['ackChangeWhenCompressed']['5500']==5260
     assert a['orders']['3']['oneCheckpoint']['membership']==42
     for item in record['sources'].values():
         assert hashlib.sha256(item['text'].encode()).hexdigest()==item['sha256']
     canonical=json.dumps(record,sort_keys=True,separators=(',',':')).encode()
     assert hashlib.sha256(canonical).hexdigest()=='ebfa3c675e31301e0297a2390811820701bf0682bc45b36ae9b1cc9f9e8aa26a'
     return record['facts']
 d['crossover']=crossoverdata(get('crossover.json'))
if ed>=29:
 assert {'shared-cache','instant-decode','feedback-prefetch','budgeted-coverage'}<={p['id'] for p in research}
 assert {'deadline.md','deadline.json','when-needed.md'}<=set(members)
 def deadlinedata(record):
     a=record['facts']
     assert a['coverage']['onlyFreshMiddleForCompleteCoverage']==[16]
     assert a['coverage']['onlyDeferralWithOldDeadlines']==[9]
     assert len(a['decoding']['earlierWithRetry'])==4
     for item in record['sources'].values():
         assert hashlib.sha256(item['text'].encode()).hexdigest()==item['sha256']
     canonical=json.dumps(record,sort_keys=True,separators=(',',':')).encode()
     assert hashlib.sha256(canonical).hexdigest()=='38b484a62f76f9c18c4ecf0cd620c4d02d1f179de0904ec5c79d088d15432e1d'
     return record['facts']
 d['deadline']=deadlinedata(get('deadline.json'))
if ed>=28:
 assert {'joint-views','renaming-violations','auxiliary-views','paxos-commit'}<={p['id'] for p in research}
 assert {'hidden.md','hidden.json','after-symbol.md'}<=set(members)
 def hiddendata(record):
     a=record['facts']['sevenSenderExercise']
     assert a['survivingMapCounts']=={'b':1,'z':1,'bz':0}
     assert len(a['allTriples'])==18 and len(a['mapRestrictions'])==9
     assert record['facts']['augmentedThreshold']['possibleFaultSets']==29
     for item in record['sources'].values():
         assert hashlib.sha256(item['text'].encode()).hexdigest()==item['sha256']
     canonical=json.dumps(record,sort_keys=True,separators=(',',':')).encode()
     assert hashlib.sha256(canonical).hexdigest()=='c53787051d620e481832036e0edc9a885260d662e2f932a151a0fc7ca4d3b625'
     return {name:record['facts'][name] for name in ('sevenSenderExercise','augmentedThreshold')}
 d['hidden']=hiddendata(get('hidden.json'))
if ed>=27:
 assert {'interference-budget','incast-jitter','pacing-synchronization','delayed-replication','bandwidth-headroom'}<={p['id'] for p in research}
 assert {'timing.md','timing.json','timing-reading.md'}<=set(members)
 def timingdata(record):
     assert record['tables']['margins'][2]['gap3MinusHint']==4180
     assert record['tables']['sensitivity'][0]['breakEven']=='133/328'
     assert record['tables']['sensitivity'][1]['breakEven']=='322/2727'
     for item in record['sources'].values():
         assert hashlib.sha256(item['text'].encode()).hexdigest()==item['sha256']
     canonical=json.dumps(record,sort_keys=True,separators=(',',':')).encode()
     assert hashlib.sha256(canonical).hexdigest()=='c75b3c24ccba321b51d90fd4511a68bf93164184f682345b3067223f0bddde31'
     return record['tables']
 d['timing']=timingdata(get('timing.json'))
if ed>=26:
 assert {'list-schedules','common-random-numbers','performance-profiles','tail-at-scale'}<={p['id'] for p in research}
 assert {'tolerance.md','tolerance.json','queue-reading.md'}<=set(members)
 def tolerancedata(record):
     assert record['profile']['comparisons'][0]['cover'][7]==[112,8000,7919]
     assert record['trace']['uniform']['last_ns']-record['trace']['selective']['last_ns']==34720
     for item in record['sources'].values():
         assert hashlib.sha256(item['text'].encode()).hexdigest()==item['sha256']
     canonical=json.dumps(record,sort_keys=True,separators=(',',':')).encode()
     assert hashlib.sha256(canonical).hexdigest()=='b886cc0da6cf61b42d5fd0acc0310a98d377aeb601672703f2f1dde12c1c6b08'
     return {k:record[k] for k in ("profile","trace")}
 d['tolerance']=tolerancedata(get('tolerance.json'))
if ed>=25:
 assert {'rohc-order','qpack','informed-marking','instantaneous-coding','burst-recovery'}<={p['id'] for p in research}
 assert {'predecessors.md','predecessors.json','context-reading.md'}<=set(members)
 def predecessorsdata(record):
     assert record['stale_errors_by_time']==[0,288,2016]
     assert record['best_fixed']['cost']==24 and record['best_separate']==21
     assert len(record['delivery']['dropped_reference'])==6
     canonical=json.dumps(record,sort_keys=True,separators=(',',':')).encode()
     assert hashlib.sha256(canonical).hexdigest()=='f9111d761f66c60c47298cf406924da29ecbe57e64776a5448fc6c0bfa0f2aa3'
     return record
 d['predecessors']=predecessorsdata(get('predecessors.json'))
if ed>=24:
 assert {'statistical-equality','matching-set','code-core','every-bit','crusader-extension'}<={p['id'] for p in research}
 assert {'coordinates.md','coordinates.json','fragment-reading.md'}<=set(members)
 def coordinatesdata(record):
     assert [r['source'] for r in record['label_counts']]==[0,216,15168]
     assert [r['assignments'] for r in record['label_counts']]==[256,6561,65536]
     assert isinstance(record['sizes']['required_labels'],str)
     canonical=json.dumps(record,sort_keys=True,separators=(',',':')).encode()
     assert hashlib.sha256(canonical).hexdigest()=='47c2a7ea065e14137d53d0d3660a448e6c1786063e6b563093a1b6fa12777eb3'
     return record
 d['coordinates']=coordinatesdata(get('coordinates.json'))
if ed>=23:
 assert {'bracha-dolev','sequence','knowledge-programs','limited-exchange'}<={p['id'] for p in research}
 assert {'relay-facts.md','relay-facts.json'}<=set(members)
 def relaydata(record):
     assert len(record['seven'])==3 and [r['honest'] for r in record['seven']]==[[5],[4],[3]]
     assert [r['one_source'] for r in record['counts']]==[1,16,211]
     canonical=json.dumps(record,sort_keys=True,separators=(',',':')).encode()
     assert hashlib.sha256(canonical).hexdigest()=='92f686c861123faf25d6e7dd59d0ee0141b1b1db0386bdf82fc21f80dd2b8b71'
     return record
 d['relay']=relaydata(get('relay-facts.json'))
if ed>=22:
 assert {'fast-smr','orcaella','ckps','dumbo-mvba'}<={p['id'] for p in research}
 assert {'counts.md','recovery-reading.md','two-flights.md'}<=set(members)
 def recoverdata(counts,primary):
     assert counts['words_per_case']==243 and len(counts['cases'])==9
     assert primary['candidate_counts']['xy']['4']['ambiguous']==18
     assert primary['observer_among_five']['xyz']['ambiguous']==18
     assert primary['observer_outside_five']['xyz']['ambiguous']==0
     fixed=dict(counts=counts,primary=primary)
     canonical=json.dumps(fixed,sort_keys=True,separators=(',',':')).encode()
     assert hashlib.sha256(canonical).hexdigest()=='7d56d1baba073da1e6cb53209997a20cc8c66ca8288fcedbac945093fa5c908c'
     return fixed
 d['recover']=recoverdata(get('counts.json'),get('primary.json'))
if ed>=21:
 def prioritydata(asset):
     assert asset['version']==2 and asset['unit']==10**9 and asset['mesh']==256
     assert asset['runs']==[1,7,21,42] and [r['private'] for r in asset['cases']]==[8,12,25,50]
     assert asset['cases'][2]['baseline'][-1]==213602187
     canonical=json.dumps(asset,sort_keys=True,separators=(',',':')).encode()
     assert hashlib.sha256(canonical).hexdigest()=='2bdcfae397592afbdd2d6c6004187987b4583a5ba69ca89a7e851092d077bbd9'
     return asset
 d['priority']=prioritydata(get('priority.json'))
if ed>=20:
 def voterdata(asset):
     cases=[(3,'02456','02346'),(6,'02456','02346'),(3,'02456','0246'),(6,'02356','02346')]
     assert isinstance(asset,list) and len(asset)==len(cases)
     for r,(i,g,v) in zip(asset,cases):
         ordinary='3' in g and '1' not in g and set(g)-{'5'}<=set(v)
         own=i==3 and '3' in v
         assert r==dict(receiver=i,reported='23456',group=g,matching_votes=v,
                        ordinary=ordinary,own=own,accept=ordinary or own)
         assert type(r['receiver']) is int and all(type(r[k]) is bool for k in ('ordinary','own','accept'))
     return asset
 d['voter']=voterdata(get('voter.json'))
if ed>=19:
 assert '3cefc635' in {s['id'][:8] for s in scores['rows']}
 def guarddata(asset):
     cases={'skip-vote-1':(49,'PRPP-R-','-BPP-RP','23',5,'12356'),
            'ignore-priority':(16,'PRP--PR','PR-P-PR','05',1,'12356'),
            'skip-vote-2':(23,'P-RPPR-','--BPPRP','34',5,'23456'),
            'relax-single':(610,'PRRPP--','PRRP-P-','03',2,'12345'),
            'drop-omission':(1986,'PPRPP--','PPR--PP','01',2,'12345')}
     assert set(asset)==set(cases)|{'triangle','single','priority'}
     for mode,r in asset.items():
         b={'triangle':22,'single':44}.get(mode,66)
         assert r['types']==dict(P=261,U=30,D=55,B=b)
         n=sum(r['types'].values())
         assert r['pairs']==n*(n+1)//2
         if mode not in cases:
             assert r['example'] is None and r['compatible']==0
             continue
         hits,x,y,bad,i,label=cases[mode]
         e=r['example']
         assert (r['compatible'],e['x'],e['y'],e['faults'])==(hits,x,y,bad)
         assert e['advertisement']==('*' if '0' in bad else 'x')
         assert len(e['actions'])==7 and e['actions'][i]=='row '+label+' x'
         assert ''.join(str(j) for j,k in enumerate(e['actions']) if k=='fault')==bad
     return asset
 d['guard']=guarddata(get('guard.json'))
if ed>=18:
 assert {'byz-generals','easy-proofs','mergeable-executions'}<={p['id'] for p in research}
 assert '3cefc635' in {s['id'][:8] for s in scores['rows']}
 def tentativedata(asset):
     import hashlib
     assert hashlib.sha256(asset['source'].encode()).hexdigest()==asset['sha256']
     out=asset['output']
     assert (out['rowCoverage'],out['rosterSignerPairs'],out['coverageIncludingOwn'])==(29,30,30)
     assert out['example']==dict(tentative=2,observer=6,report=dict(firstAds=[2],label='13456'),
        middleFaults='04',xFaults='15',yFaults='23',xSupport='01234',ySupport='01456',xAcks='01245',yAcks='01234')
     assert out['ownExample']==dict(tentative=6,observer=2,report=dict(firstAds=[],own='y'),
        middleFaults='04',xFaults='13',yFaults='56',xSupport='01456',ySupport='01234',xAcks='01346',yAcks='01456')
     return {k:out[k] for k in ('example','ownExample','rowCoverage','rosterSignerPairs')}
 d['tentative']=tentativedata(get('tentative.json'))
if ed>=17:
 assert {'threshold-decomposition','paxos-epr'}<={p['id'] for p in research}
 assert '505094bd' in {s['id'][:8] for s in scores['rows']}
 d['deferred']=True
if ed>=16:
 assert {'uniform-adopt-commit','fast-tendermint-repairs'}<={p['id'] for p in research}
 d['refusals']=True
if ed>=15:
 def earlydata(asset):
     import hashlib
     assert hashlib.sha256(asset['source'].encode()).hexdigest()==asset['sha256']
     out=asset['output']
     assert out['assignments']==dict(same=1260,different=1260)
     assert out['timing']==dict(batch_ns=50021600,first_opening_at_least_ns=50051360,
                                response_at_least_ns=51301600,six_empty_ns=101562960,
                                six_one_byte_ns=101563120)
     return out['timing']
 d['early']=earlydata(get('early.json'))
if ed>=14:
 def rowdata(obj):
  assert hashlib.sha256(obj['source'].encode()).hexdigest()==obj['sha256']
  out=obj['output']
  cases={}
  examples={'wide-five':('PPP--RR','PP-P-RR',[0,1]),
            'two-positives':('PRP-RR-','PRP-RR-',[0,2]),
            'two-switchers':('PPPPP--','-UUM-MM',[0,3]),
            'unbound-zero':('PPPPP--','-UMM-MM',[2,3])}
  for key in ('strict', *examples):
   rec=out['rules'][key]
   n=len(rec['descriptions'])
   assert rec['pairs']==21*n*(n+1)//2
   first=rec['first']
   if key in examples:
    assert (first['x'],first['y'],first['faults'])==examples[key]
    i,j,a,b=rec['conflicts'][0]
    assert (rec['descriptions'][i],rec['descriptions'][j],[a,b])==examples[key]
   else:assert first is None and not rec['conflicts']
   cases[key]=dict(first=first,count=len(rec['conflicts']),pairs=rec['pairs'])
  assert [c['count'] for c in cases.values()]==[0,24,24,1248,756]
  total=accepted=0
  groups={}
  for i,s in out['extensions']['per_sender'].items():
   total+=s['checked']
   accepted+=len(s['accepted'])
   for u,v in s['accepted']:
    assert all(len(g)==len(set(g))==5 and set(g)<=set('0123456') and i in g for g in (u,v))
    groups.setdefault((u,v),[]).append(i)
  pairs=[[u,v,i+j] for (u,v),ids in sorted(groups.items()) for i in sorted(ids) for j in sorted(ids) if i<j]
  assert (total,accepted,len(pairs))==(772,129,51)
  assert pairs[0]==['01234','01246','14'] and all(len(set(u)&set(v))==4 for u,v,_ in pairs)
  return dict(cases=cases,pairs=pairs,accepted=accepted,tested=total)
 d['rows']=rowdata(get('strict.json'))
if ed>=12:
 a=get('binding.json')
 assert hashlib.sha256(a.pop('source').encode()).hexdigest()==a['sha256']
 assert a['ordered_cases']==8060 and a['impossible']==120
 d['bounds']={k:a[k]for k in ('results_sha256','ordered_cases','impossible')}
if ed>=11:
 e=get('switches.json')
 assert hashlib.sha256(e.pop('source').encode()).hexdigest()==e['sha256']
 del e['output']
 assert [len(e['methods'][k]['conflicts']) for k in ['one','free','tagged']]==[0,378,0]
 for v in e['methods'].values():
  n=len(v['supports'])
  assert v['cases']==21*n*(n-1)//2 and all(len(x['roles'])==7 for x in v['supports'])
  assert all(0<=i<j<n and 0<=x<y<7 for i,j,x,y in v['conflicts'])
 d['switches']=e
if ed>=10:
 e=get('pair-counts.json')
 assert e['sign']=='test minus control' and e['unit']=='ns'
 assert len(e['comparisons'])==18
 for p in e['comparisons']:
  r=get(p['sample']+'.json')
  sample=r['second_sample'] if p['sample']=='paired' else r['default']
  assert p['suites']==sample['suites'] and p['seed']==sample['seed'] and p['csv_sha256']==sample['csv_sha256']
  for k,v in p['measures'].items():
   assert sum(n for _,n in v['counts'])==p['suites']
   assert round(sum(n*x for x,n in v['counts'])/p['suites'],3)==v['average']
   assert abs(v['average']-(sample['variants'][p['test']]['mean_ns'][k]-sample['variants'][p['control']]['mean_ns'][k]))<=.0011
 d['pairs']=e['comparisons']
if ed>=9:
 e=get('reference-example.json')
 assert e['vote']=='B' and e['cases']==2048 and list(e['values'])==list('ABC')
 assert e['entries'][e['index']]==e['values']['B']
 assert e['entries'][e['fragment']['slot']][64:]+e['fragment']['tail']==e['values']['B']
 assert [next(i for i in range(1,65) if e['values'][k][:2*i]!=e['values']['B'][:2*i]) for k in 'AC']==[5,33]
 d['decoding']=e
if ed>=8:
 o=get('opening.json')
 assert len(o['public']['multi']['behaviours'])==4
 d['opening']=o['first_wave']
 assert len(d['opening']['ads'])==3
if ed>=7:
 d['sets']=get('quorum-counts.json')
 assert d['sets']['reporter']==3 and d['sets']['recovery']['selections']==525
if ed>=5:
 d['lab']=get('intersections.json')
 assert d['lab']['reporter']==5 and d['lab']['n']==7 and len(d['lab']['groups'])==15
assert len(set(x['id'][:8] for x in scores['rows']))==len(scores['rows'])
assert all(x['url'].startswith('https://')for x in research)
if result_bytes:d['resultFiles']=sorted(result_bytes)
if report_parts:d['reportParts']=report_parts
packed=json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('&',r'\u0026').replace('<',r'\u003c').replace('>',r'\u003e')
def reader_asset(name):
 text=(here/name).read_text()
 if ed<31:text=re.sub(r'/[*]submission-review-031[*]/.*?/[*]end-submission-review-031[*]/','',text,flags=re.S)
 if ed<29:text=re.sub(r'/[*]cover-wrap-029[*]/.*?/[*]end-cover-wrap-029[*]/\n','',text,flags=re.S)
 if ed<29 and name=='library.js':text=re.sub(r'/[*]earlier-papers[*]/.*?/[*]end-earlier-papers[*]/',lambda m:"data.inventory?link(wiki+'papers/'+r.id+'.md','Wiki entry ↗'):''",text,flags=re.S)
 if ed<26 and name=='library.js':text=re.sub(r'/[*]archived-studies[*]/.*?/[*]end-archived-studies[*]/',lambda m:'const link = (url,label) => /^(https:\\/\\/|#)/.test(url) ? \'<a href="\' + esc(url) + \'">\' + esc(label) + \'</a>\' : esc(label);',text,flags=re.S)
 if ed<33:text=re.sub(r'/[*]anchors-lab[*]/.*?/[*]end-anchors-lab[*]/','',text,flags=re.S)
 if ed<32:text=re.sub(r'/[*]upgrades-lab[*]/.*?/[*]end-upgrades-lab[*]/','',text,flags=re.S)
 if ed<31:text=re.sub(r'/[*]replay-lab[*]/.*?/[*]end-replay-lab[*]/','',text,flags=re.S)
 if ed<30:text=re.sub(r'/[*]crossover-lab[*]/.*?/[*]end-crossover-lab[*]/','',text,flags=re.S)
 if ed<29:text=re.sub(r'/[*]deadline-lab[*]/.*?/[*]end-deadline-lab[*]/','',text,flags=re.S)
 if ed<28:text=re.sub(r'/[*]hidden-lab[*]/.*?/[*]end-hidden-lab[*]/','',text,flags=re.S)
 if ed<27:text=re.sub(r'/[*]timing-lab[*]/.*?/[*]end-timing-lab[*]/','',text,flags=re.S)
 if ed<26:text=re.sub(r'/[*]tolerance-lab[*]/.*?/[*]end-tolerance-lab[*]/','',text,flags=re.S)
 if ed < 26 and name == 'library.js':
  text=re.sub(r'/[*]attribution-coverage[*]/.*?/[*]end-attribution-coverage[*]/'," if(!d&&!children.length)return '';",text,flags=re.S)
  text=re.sub(r'/[*]submission-context[*]/.*?/[*]end-submission-context[*]/','',text,flags=re.S)
 if ed<25:text=re.sub(r'/[*]predecessors-lab[*]/.*?/[*]end-predecessors-lab[*]/','',text,flags=re.S)
 if ed<24:text=re.sub(r'/[*]coordinates-lab[*]/.*?/[*]end-coordinates-lab[*]/','',text,flags=re.S)
 if ed<23:text=re.sub(r'/[*]relay-lab[*]/.*?/[*]end-relay-lab[*]/','',text,flags=re.S)
 if ed<22:text=re.sub(r'/[*]recover-lab[*]/.*?/[*]end-recover-lab[*]/','',text,flags=re.S)
 if ed<21:text=re.sub(r'/[*]priority-lab[*]/.*?/[*]end-priority-lab[*]/','',text,flags=re.S)
 if ed<20:text=re.sub(r'/[*]voter-lab[*]/.*?/[*]end-voter-lab[*]/','',text,flags=re.S)
 if ed<19:text=re.sub(r'/[*]guard-lab[*]/.*?/[*]end-guard-lab[*]/','',text,flags=re.S)
 if ed<18:text=re.sub(r'/[*]tentative-lab[*]/.*?/[*]end-tentative-lab[*]/','',text,flags=re.S)
 if ed<17:text=re.sub(r'/[*]deferred-lab[*]/.*?/[*]end-deferred-lab[*]/','',text,flags=re.S)
 if ed<16:text=re.sub(r'/[*]refusals-lab[*]/.*?/[*]end-refusals-lab[*]/','',text,flags=re.S)
 if ed>=15:return text
 return re.sub(r'/[*]early-lab[*]/.*?/[*]end-early-lab[*]/','',text,flags=re.S)
template=(here/'index.tpl').read_text()
output=template.replace('@@CODE@@',code).replace('@@CSS@@',reader_asset('library.css')).replace('@@JS@@',reader_asset('library.js')).replace('@@JSON@@',packed)
assert not re.search(r'/Users/|/private/|PRIVATE KEY|YUKON_API_TOKEN|solverAccountId|solverUsername|@@[A-Z]+@@',output)
target=Path(os.environ.get('DEST',here/'publish'))
target.mkdir(parents=True,exist_ok=True)
(target/'index.html').write_text(output,encoding='utf-8')
print(code,len(output.encode()),'bytes',len(graph),'records')
