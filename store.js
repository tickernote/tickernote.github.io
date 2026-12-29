/* 공용 저장소: 메모 + 비교 목록. Claude 계정 db가 있으면 db, 없으면 이 브라우저 localStorage */
(function(){
const LK='board-memos-v1',PK='board-picks-v1',SK='board-memos-seed-v1';
const SEED={"222800": {"text": "[이익 급증 중, 현금은 아직 안 들어옴] 수익성 ▲3Q26 OPM 19% ▲27E OPM 22% ▼금 원가 36% / 성장성 ▲27E 영업익 +84% ▲SOCAMM·GDDR7·시스템IC 성장 ▲27E 가동률 90% 전망 / 지속성 ▼영업CF 3년+ 적자 ▼부채비율 187% ▼영구 CB·BW 희석 7.1% ▼상위 고객 38% / 밸류 27E PER 10.9, PBR 7.0, 목표가까지 +79% / 최대리스크 이익이 현금으로 안 들어와 추가 조달·희석 반복 (26.12 기준)", "at": "2026-12 기본 메모"}, "356860": {"text": "[수익성·재무 우수, 메모리 업황에만 의존] 수익성 ▲3Q26 OPM 18% ▲ASP +30% ▼금 원가 39%, 단가 +55% / 성장성 ▲27E 영업익 +79% ▲SOCAMM 등 고부가 비중 65% ▼국내 생산능력 고정, 판가 의존 / 지속성 ▲영업CF 흑자, 부채비율 51% ▼D램 모듈·SSD 단일, 23년 영업익 -92% ▼증자로 주식 2.4배 / 밸류 27E PER 11.9, PBR 7.4 / 최대리스크 메모리 가격 하락 시 판가·이익 동시 급감 (26.12 기준)", "at": "2026-12 기본 메모"}, "440110": {"text": "[고성장·고마진이나 재판·고객 집중 위험 큼] 수익성 ▲GPM 52%, 3Q26 OPM 25% ▼CB 평가손으로 영업흑자에도 순손실 / 성장성 ▲26E 첫 흑전, 27E 영업익 +94% ▲매출 +303%(3Q 누적) / 지속성 ▼형사재판 1심·집단소송 ▼단일 고객 59% ▼부채비율 519%(25말) ▼상장 전망 괴리 80%대 ▲영업CF 흑전 / 밸류 27E PER 10.6, PBR 82, 추정 2곳, 목표가 -38% / 최대리스크 형사재판 유죄 시 신뢰 훼손·고객 이탈 (26.12 기준)", "at": "2026-12 기본 메모"}, "006650": {"text": "[자산 대비 매우 저평가, 업황 회복은 아직] 수익성 ▼석화 본업 적자, OPM 3% 미만 ▼4Q26E 영업 적자 ▲유틸리티·특수 폴리머 이익 / 성장성 ▲27E 영업익 +69% ▼26E 영업익 추정 1년간 -44% ▼중국 공급 과잉 / 지속성 ▲순현금 시총의 약 16%, 부채비율 37% ▼25년 순익 78% 일회성 / 밸류 PBR 0.30, 27E PER 5.7, 배당 1.5%, 주가 1년 -38% / 최대리스크 석유화학 불황 장기화로 본업 적자 지속 (26.12 기준)", "at": "2026-12 기본 메모"}, "003490": {"text": "[합병 효과로 27년 이익 회복 기대, 부채 부담 큼] 수익성 ▲별도 OPM 9% ▼26E 연결 OPM 2.6% ▼유가·환율·금리 동시 민감 / 성장성 ▲27E 영업익 +187% ▲화물·항공우주 성장 ▼26E 영업익 -33% / 지속성 ▲아시아나 합병 완료, 여객 점유율 50%+ ▲추정 12곳, 목표가 상향 ▼부채비율 359% ▼27년 통합비용 선반영 가능 / 밸류 27E PER 9.0, PBR 1.06, 주가 1년 +40% / 최대리스크 통합 시너지 지연 속 높은 부채 부담 (26.12 기준)", "at": "2026-12 기본 메모"}, "000880": {"text": "[자산 대비 싸지만 이익 부진·하향 중] 수익성 ▼3Q26 OPM 2%, 컨센 -83% ▼태양광·화학 적자 ▲방산 이익 성장 / 성장성 ▲27E 영업익 +20% ▼26E 영업익 추정 3개월간 -21% / 지속성 ▼지배주주 몫 순익의 19% ▼부채비율 471%(금융 포함) ▼인적분할 진행 중 / 밸류 PBR 0.71, 27E PER 5.6, 목표가 6개월 -35%, 목표가까지 +43% / 최대리스크 적자 자회사가 방산 이익 잠식, 지배주주 몫 축소 (26.12 기준)", "at": "2026-12 기본 메모"}, "009540": {"text": "[고수익·고배당, 조선 고점 우려로 주가 하락] 수익성 ▲OPM 18% 안정 ▲ROE 26% / 성장성 ▲27E 영업익 +16% ▼신규수주 매출의 0.96배 ▼3Q26 컨센 -8% / 지속성 ▲수주잔고 매출 2.7년치 ▲부채비율 137%, 순현금 증가 ▲추정치 안정(3개월 -2%) ▼조선 84% 단일 사이클 / 밸류 27E PER 4.1, 배당 4.7%, 목표가 6개월 -27%, 주가 1년 -41% / 최대리스크 조선 사이클 고점 통과 후 수주 감소 (26.12 기준)", "at": "2026-12 기본 메모"}, "004800": {"text": "[자회사 지분가치 대비 크게 저평가, 이익은 정점권] 수익성 ▲지배 ROE 18% ▲3Q26 컨센 +37% ▼이익 절반 이상이 지분법 / 성장성 ▼27E 영업익 -4% ▲중공업 전력기기 호황 수혜 / 지속성 ▼효성중공업 1곳 의존 ▼효성화학 적자·TPA 철수 ▲부채비율 78% / 밸류 중공업 지분가치가 시총의 2.6배, 27E PER 5.6, 배당 3.3%, 추정 2곳, 목표가 6개월 -49% / 최대리스크 효성중공업 이익·주가 꺾이면 지주 가치 동반 하락 (26.12 기준)", "at": "2026-12 기본 메모"}, "004990": {"text": "[자산 대비 매우 싸지만 3년째 적자 지속] 수익성 ▼OPM 2% 미만 ▼유통 적자 ▲식품(웰푸드·칠성) 이익 안정 / 성장성 ▲27E 영업익 +31%, 순익 흑전 전망 ▲바이오로직스 성장 기대 ▼26E 영업익 추정 1년간 -43% / 지속성 ▼롯데케미칼 손상·지분법 손실 반복 ▼4Q26E 영업 적자 ▼부채비율 153% / 밸류 PBR 0.34, 배당 4.6%, 주가 3개월 +12% / 최대리스크 롯데케미칼 손실 지속으로 흑자 전환 무산 (26.12 기준)", "at": "2026-12 기본 메모"}, "092870": {"text": "[이익 급증 중이나 삼성전자 1곳 의존 극심] 수익성 ▲3Q26 OPM 30% ▲27E OPM 25% ▼25년 OPM 0%, 영업CF 적자 / 성장성 ▲27E 영업익 약 3배 ▲SSD 테스터 비중 40%로 확대 ▲가동률 34%→53% / 지속성 ▼삼성전자 매출 95% ▼수주잔고 약 1분기치 ▼경쟁사(네오셈) 진입 ▼23-25년 실적 급변동 ▲부채비율 22% / 밸류 27E PER 11.3, 주가 1년 +283%, 추정 1곳 / 최대리스크 삼성전자 투자 축소 시 매출 급감 (26.12 기준)", "at": "2026-12 기본 메모"}, "007660": {"text": "[구글 TPU 기판 고성장 지속, 다만 현금흐름 악화] 수익성 ▲OPM 24%(3Q26) ▲ROE 30% ▲ASP +14% ▼원재료·수율 부담 / 성장성 ▲27E 영업익 +55% ▲가동률 97%, 5·6공장 증설 ▲수주잔고 약 6개월치 / 지속성 ▲TPU 기판 점유율 독보적 ▼구글 공급망 매출 43%로 상승 ▼영업CF 적자 전환(재고·채권 급증) ▼유상증자 희석 / 밸류 27E PER 13.7, PBR 7.8, 주가 1년 -44% / 최대리스크 구글 TPU 물량·점유율 변화 (26.12 기준)", "at": "2026-12 기본 메모"}};
const S={M:{},P:{},mode:'local',err:'',subs:[]};const DMK0='2026-12 사업보고서 메모';
const rd=k=>{try{return JSON.parse(localStorage.getItem(k)||'{}')||{}}catch(e){return {}}};
const put=(o,n)=>{for(const k of Object.keys(o))delete o[k];Object.assign(o,n)};
put(S.M,rd(LK));put(S.P,rd(PK));
const save=()=>{try{localStorage.setItem(LK,JSON.stringify(S.M));localStorage.setItem(PK,JSON.stringify(S.P))}catch(e){}};
try{if(false&&!localStorage.getItem(SK)){for(const k in SEED)if(!S.M[k])S.M[k]=SEED[k];save();localStorage.setItem(SK,'1')}}catch(e){}
const fire=()=>S.subs.forEach(f=>{try{f()}catch(e){console.error(e)}});
S.on=f=>{S.subs.push(f)};
let cm=null,cp=null;
const now=()=>new Date().toLocaleString('ko-KR');
S.putMemo=async(code,text)=>{text=String(text||'').trim();if(text)S.M[code]={text,at:now()};else delete S.M[code];save();fire();
 if(cm){try{if(text)await cm.doc(code).set(S.M[code]);else await cm.doc(code).delete()}catch(e){S.err='저장 실패: 이 브라우저에만 저장됨';fire()}}};
S.isAuto=m=>!!m&&(m.at===DMK0||/^직접 수정 /.test(m.at||''));
S.purgeOwn=async()=>{const ks=Object.keys(S.M).filter(k=>!S.isAuto(S.M[k]));for(const k of ks){const d=(window.DARTM||{})[k];if(d)S.M[k]=d;else delete S.M[k]}save();fire();
 if(cm)for(const k of ks){try{const d=(window.DARTM||{})[k];if(d)await cm.doc(k).set(d);else await cm.doc(k).delete()}catch(e){S.err='저장 실패: 이 브라우저에만 반영됨';fire()}}return ks.length};
S.picked=code=>!!S.P[code];
S.pickList=()=>Object.keys(S.P).sort((a,b)=>(S.P[a].t||0)-(S.P[b].t||0));
S.togglePick=async code=>{const on=!S.P[code];if(on)S.P[code]={t:Date.now()};else delete S.P[code];save();fire();
 if(cp){try{if(on)await cp.doc(code).set(S.P[code]);else await cp.doc(code).delete()}catch(e){S.err='저장 실패: 이 브라우저에만 저장됨';fire()}}};
S.clearPicks=async()=>{const ks=Object.keys(S.P);put(S.P,{});save();fire();if(cp)for(const k of ks)cp.doc(k).delete().catch(()=>{})};
function follow(col,obj,ok){let merged=false;const init=Object.assign({},obj);
 col.onSnapshot(snap=>{const fc=!!(snap.metadata&&snap.metadata.fromCache);if(fc&&!snap.docs.length)return;
  const N={};snap.docs.forEach(d=>{const v=d.data();if(v&&ok(v))N[d.id]=v});
  if(!merged){for(const k in init){const d=DM[k],n=N[k];if(!(k in N)||(d&&n&&n.at===DMK&&n.text!==d.text&&init[k].text===d.text)){N[k]=init[k];if(!fc)col.doc(k).set(init[k]).catch(()=>{})}}if(!fc)merged=true}
  put(obj,N);save();fire()},()=>{})}
(async()=>{try{if(!window.claude||!claude.use)return;const db=await claude.use('db'),user=await claude.use('user');if(!db||!user)return;const id=await user.id();if(!id)return;
 cm=db.collection('data/users/'+id);cp=db.collection('data/users/'+id+'/lists/picks');S.mode='db';follow(cm,S.M,v=>typeof v.text==='string');follow(cp,S.P,v=>true);fire()}catch(e){}})();
window.addEventListener('storage',e=>{if(S.mode!=='local')return;if(e.key===LK)put(S.M,rd(LK));else if(e.key===PK)put(S.P,rd(PK));else return;fire()});
S.where=()=>S.err||(S.mode==='db'?'Claude 계정에 저장(다른 기기에서도 보임)':'이 브라우저에만 저장');
S.grow=el=>{if(!el)return;el.style.height='auto';el.style.height=(el.scrollHeight+4)+'px'};
document.addEventListener('input',e=>{if(e.target.matches&&e.target.matches('textarea.grow'))S.grow(e.target)});

/* ---- 메모 서식: ▲빨강 ▼파랑, 용어 팝업, 링크 ---- */
const SEED2={"006360": {"text": "[일감은 넉넉, 사우디 분쟁이 최대 변수]\n주주: 허창수 회장 일가 23.6%, 국민연금 7.5%, 글로벌X(미국 운용사) 5.1%\n▲ 수주잔고 70.6조, 매출 5.7년치\n▲ PF보증 1년 새 4.6조→3.2조 (이 중 시행사 대출 2.2조, 브릿지론 1.5조)\n▼ 유럽 모듈러주택 적자 1,396억\n▼ 영업이익 4,378억 → 순이익 934억 (환손실 등)\n● 신용등급 A0에서 한 단계만 떨어져도 기한이익상실 조건에 걸림\n기대: 이니마(해외 물 사업) 매각 승인 대기 · 2026년 아파트 공급 약 1만 5천 세대(2025년 약 9천)\n최대 리스크: 사우디 PP-12 발전소 중재. 발주처 반대청구 중 GS 몫 8,851억 = 영업이익의 약 2배. 2021년부터 진행 중, 충당금 공개 안 됨\n보고서: https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260701000624", "at": "2026-12 사업보고서 메모(시험)"}, "375500": {"text": "[현금 넉넉, 관계사 보증이 숙제]\n주주: DL㈜ 23.2%, 국민연금 8.1% · 지배구조 이해욱 회장 → ㈜대림 52% → DL㈜ 48% → DL이앤씨\n▲ 순현금, 현금이 빚보다 자기자본의 17%만큼 많음\n▲ 책임준공 걸린 대출 1년 새 6.1조→3.8조\n▲ 플랜트 비중 20%(2023년)→33%, 주택 경기 덜 탐\n▼ 대손 2,220억 (전년 932억)\n● 순이익 3,702억 중 약 2,530억은 이연법인세 효과, 반복 어려움\n기대: 백현마이스 2.39조·부산 촉진3구역 1.80조 착공 시 매출 반영 시작\n최대 리스크: PF보증 2.2조(1년 새 +3,400억) 중 1.0조가 관계사(시행사) 몫. 서울 오피스 PF 5,460억은 책임준공까지 걸림\n보고서: https://dart.fss.or.kr/dsaf001/main.do?rcpNo=20260814003447", "at": "2026-12 사업보고서 메모(시험)"}},SK2='board-memos-seed-v2b';
try{if(false&&!localStorage.getItem(SK2)){for(const k in SEED2)if(!S.M[k])S.M[k]=SEED2[k];save();localStorage.setItem(SK2,'1')}}catch(e){}
/* DART 사업보고서 메모: dart.js(window.DARTM). 종목별로 한 번만 넣고, 이미 있는 메모는 덮지 않음 */
const DMK='2026-12 사업보고서 메모',DM=window.DARTM||{};
try{const DK='board-dart-seeded';let ds={};try{ds=JSON.parse(localStorage.getItem(DK)||'{}')||{}}catch(e){}
 for(const k in DM){const m=S.M[k];if(!ds[k]){if(!m)S.M[k]=DM[k];ds[k]=1}else if(m&&m.at===DMK&&m.text!==DM[k].text)S.M[k]=DM[k]}
 save();try{localStorage.setItem(DK,JSON.stringify(ds))}catch(e){}}catch(e){}
/* 2026-12-14 Jay 지시: DART 자동 메모가 아닌 메모(기본 메모·시험 메모·직접 쓴 메모) 한 번 전부 삭제, 그 자리에 DART 메모가 있으면 채움 */
const PURGE='board-purge-own-20261214';let purged=false;try{purged=!!localStorage.getItem(PURGE)}catch(e){}
if(!purged){for(const k of Object.keys(S.M))if(S.M[k].at!==DMK)delete S.M[k];for(const k in DM)if(!S.M[k])S.M[k]=DM[k];save();try{localStorage.setItem(PURGE,'1')}catch(e){}}
const GL={"수주잔고": "계약은 했지만 아직 짓지 않은 공사 금액. 앞으로 할 일감.", "PF보증": "재개발 조합이나 시행사(땅 사서 개발하는 회사)가 사업 자금을 빌릴 때, 못 갚으면 건설사가 대신 갚겠다고 한 약속.", "PF": "개발 사업 자금을 회사 신용이 아니라 그 사업의 앞날(분양 수입)을 믿고 빌려주는 대출.", "시행사": "땅을 사서 아파트·건물을 기획하고 분양하는 회사. 공사는 건설사에 맡김. 한 사업만 하려고 만든 작은 회사가 많음.", "브릿지론": "시행사가 땅을 살 때 잠깐 빌리는 돈. 분양 전이라 사업이 엎어지면 가장 위험한 대출.", "책임준공": "조합이나 시행사가 어려워져도 공사는 끝까지 마치겠다는 약속. 못 지키면 그 대출을 건설사가 떠안거나 물어냄.", "기한이익상실": "나중에 갚기로 한 빚을 당장 갚으라고 요구받는 것.", "중재": "법원 대신 양쪽이 고른 전문가가 내리는 판정. 해외 공사 분쟁은 대부분 이 방식.", "반대청구": "우리가 돈을 청구하자 상대가 거꾸로 물어내라고 맞선 청구.", "충당금": "앞으로 나갈 것 같은 돈을 미리 손실로 잡아 둔 것.", "대손": "받을 돈 중 못 받을 것 같은 돈을 손실로 처리한 것.", "순현금": "빌린 돈을 다 갚아도 현금이 남는 상태.", "이연법인세": "앞으로 덜 낼 세금을 미리 이익으로 잡은 것. 실제 현금 유입은 아님.", "모듈러주택": "공장에서 방·벽 덩어리를 만들어 현장에서 조립하는 집.", "신용등급": "회사가 빚을 잘 갚을지 평가기관이 매긴 등급. A0는 중간보다 조금 높은 등급.", "지배구조": "누가 어떤 회사를 거쳐 이 회사를 지배하는지 보여 주는 지분 연결 고리."};
Object.assign(GL,window.DARTGL||{});
const GK=Object.keys(GL).sort((a,b)=>b.length-a.length);
const GRX=new RegExp('('+GK.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','g');
const E=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const NM=window.DARTNM||{},NK=Object.keys(NM).sort((a,b)=>b.length-a.length);
const NRX=NK.length?new RegExp('(?<![가-힣A-Za-z0-9&])('+NK.map(k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')(?![A-Za-z0-9])(?=$|[^가-힣]|[은는이가을를의와과에도로만](?![가-힣]))','g'):null;
const gterms=t=>t.split(GRX).map((p,i)=>i%2?`<button type="button" class="gterm" data-g="${E(p)}">${E(p)}</button>`:E(p)).join('');
const terms=t=>NRX?t.split(NRX).map((p,i)=>i%2?`<a class="gco" href="#" title="${E(p)} 종목 페이지">${E(p)}</a>`:gterms(p)).join(''):gterms(t);
const deco=t=>t.split(/(https?:\/\/[^\s]+)/).map((p,i)=>i%2?`<a href="${E(p)}" target="_blank" rel="noopener">${/dart\.fss/.test(p)?'DART 원문 보기 ↗':E(p)}</a>`:terms(p)).join('');
const seg=l=>l.split(/([▲▼][^▲▼/]*)/).map((p,i)=>!p?'':p[0]==='▲'?`<span class="g-up">${deco(p)}</span>`:p[0]==='▼'?`<span class="g-dn">${deco(p)}</span>`:deco(p)).join('');
S.atl=a=>/^직접 수정 /.test(a||'')?'직접 수정: '+String(a).slice(6)+' (모든 기기 반영)':/사업보고서 메모/.test(a||'')?'작성: DART 사업보고서 자동 메모 (직접 고친 적 없음)':'마지막 저장: '+(a||'');
const PR=h=>h.replace(/\(((?:[^()<]|<[^>]*>)*)\)/g,'<span style="font-size:.82em;opacity:.6">($1)</span>');
let RV=null;const NWN=t=>{const x=String(t||'');const m=x.match(/^\s*\[([^:：\]]+)[:：]/);if(m)return m[1].trim();const D=window.DARTM||{},CN=window.DARTCN||{};if(!RV){RV=new Map();for(const k in D){const v=D[k];RV.set(typeof v==='string'?v:(v&&v.text)||'',k)}}const c=RV.get(x);return c&&CN[c]?CN[c][0]:''};const NEWS=t=>{const n=NWN(t);if(!n)return '';return `<div class="gl gsrc">최신 뉴스: <a href="https://news.google.com/search?q=${encodeURIComponent('"'+n+'"')}&hl=ko&gl=KR&ceid=KR:ko" target="_blank" rel="noopener">구글 뉴스에서 ${E(n)} 검색 ↗</a></div>`};
const NWR=h=>h.replace(/>([^<]+)</g,(m,x)=>'>'+x.replace(/\d+(?:[.,]\d+)+[가-힣%]*/g,'<span style="white-space:nowrap">$&</span>')+'<');
S.fmt=t=>NWR(`<div class="gmemo">${String(t||'').replace(/([^\n])[ \t]*(?=[①-⑩])/g,'$1\n').split('\n').map(l=>{const s=l.trim();if(!s)return '';const tt=/^\[.*\]$/.test(s);const sr=s.match(/^보고서\s*[:：]\s*(https?:\/\/\S+)/);if(sr){const q=/분기보고서|반기보고서/.test(String(t));return `<div class="gl gsrc">출처: DART ${q?'최근 정기보고서 (본문 참고)':'사업보고서 (2025년 12월말 기준)'} · <a href="${E(sr[1])}" target="_blank" rel="noopener">원문 보기 ↗</a></div>`}const so=s.match(/^출처\s*[:：]\s*(.*)$/);if(so&&/https?:/.test(so[1])){const it=[...so[1].matchAll(/([^·]*?)\s*(https?:\/\/\S+)/g)].map(m=>`<a href="${E(m[2])}" target="_blank" rel="noopener">${E(m[1].trim()||'원문')} ↗</a>`);return `<div class="gl gsrc">출처: ${it.join(' · ')}</div>`}const lb=s.match(/^(지금 상태|주주|재무|사업모델|지역|고객|종속회사|실적)\s*[:：]\s*(.*)$/);if(lb)return `<div class="gl"><b>${E(lb[1])}:</b> ${PR(seg(lb[2]).replace(/(국민연금(?:공단)?\s*[0-9.]+%)/g,'<b>$1</b>'))}</div>`;if(/^[①-⑩]/.test(s))return `<div class="gl" style="padding-left:1.2em">${PR(seg(s))}</div>`;const ex=s.match(/^(기대|최대 ?리스크)\s*[:：]\s*(.*)$/);if(ex)return `<div class="gl ${ex[1]==='기대'?'g-up':'g-dn'}"><b>${E(ex[1])}:</b> ${PR(deco(ex[2]))}</div>`;return `<div class="gl${tt?' gt':''}">${tt?E(s):PR(seg(l))}</div>`}).join('')}${NEWS(t)}</div>`);
const css=document.createElement('style');css.textContent=`.gmemo{white-space:normal;line-height:1.65}.gmemo .gl{margin:2px 0}.gmemo .gt{font-weight:800;font-size:1.05em}
.gmemo .gsrc{margin-top:6px;font-size:.92em;color:light-dark(#5d635f,#a3aba6)}.gmemo a.gco{color:inherit;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1px}
.g-up{color:light-dark(#d1242f,#ff6b6b)}.g-dn{color:light-dark(#1a5fd0,#6ea8ff)}
.gmemo button.gterm{font:inherit!important;color:inherit!important;background:none!important;border:0!important;border-radius:0!important;padding:0!important;margin:0!important;min-height:0!important;height:auto!important;line-height:inherit!important;display:inline!important;cursor:help;text-decoration:underline dotted;text-underline-offset:3px;box-shadow:none!important}
.gterm:focus-visible{outline:2px solid currentColor;outline-offset:2px}
#gpop{position:fixed;z-index:99;max-width:min(320px,90vw);padding:12px 14px;border-radius:10px;background:light-dark(#fff,#1d1d1d);color:light-dark(#111,#f2f2f2);border:1.5px solid light-dark(#111,#ddd);box-shadow:0 8px 24px rgba(0,0,0,.18);font:15px/1.6 system-ui,sans-serif}
#gpop b{display:block;margin-bottom:4px}`;document.head.appendChild(css);
let pop=null;const hide=()=>{if(pop){pop.remove();pop=null}};
document.addEventListener('click',e=>{const b=e.target.closest('.gterm');if(!b){if(!e.target.closest('#gpop'))hide();return}
 e.preventDefault();e.stopPropagation();const k=b.dataset.g;if(pop&&pop.dataset.g===k){hide();return}hide();
 pop=document.createElement('div');pop.id='gpop';pop.dataset.g=k;pop.setAttribute('role','dialog');pop.innerHTML=`<b>${E(k)}</b>${E(GL[k]||'')}`;document.body.appendChild(pop);
 const r=b.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight;let x=Math.min(Math.max(8,r.left),innerWidth-w-8),y=r.bottom+6;if(y+h>innerHeight-8)y=Math.max(8,r.top-h-6);pop.style.left=x+'px';pop.style.top=y+'px'},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
addEventListener('scroll',hide,{passive:true});

/* ---- 질문하기: 종목 자료를 붙여 Claude에게 묻기 (capability: sample) ---- */
const QL={t_pct:'종합 백분위(0-1)',q_pct:'품질 백분위(0-1)',zg:'성장 Z',zs:'지속성 Z',zp:'수익성 Z',zv:'가치 Z',opm:'영업이익률(최근 4분기)',roe:'ROE',pbr:'PBR',per27:'2027E PER',per_fair:'적정 PER',eps_g:'EPS 성장(27E/26E)',mom3:'3개월 주가 수익률',mcap:'시가총액(억원)',reflect:'반영도 판정',r_today:'오늘 등락률',rf_score:'반영도 점수',basis:'점수 기준',mkt:'시장',big:'대분류',mid:'업종'};
let CMP=null,smp,smpTried=false;const QH={};
const getCmp=async()=>{if(CMP)return CMP;try{const j=await (await fetch('cmp.json')).json();CMP={asof:j.asof,cols:j.cols,by:{}};j.rows.forEach(r=>CMP.by[r[0]]=r)}catch(e){CMP={asof:'',cols:[],by:{}}}return CMP};
const getSmp=async()=>{if(smpTried)return smp;smpTried=true;try{smp=window.claude&&claude.use?await claude.use('sample'):null}catch(e){smp=null}return smp};
async function ctxOf(code,name){const c=await getCmp(),r=c.by[code];const L=[`종목: ${name||(r&&r[1])||code} (${code})`];
 if(r)c.cols.forEach((k,i)=>{if(i<2||r[i]==null||r[i]==='')return;L.push(`${QL[k]||k}: ${r[i]}`)});else L.push('(게시판 지표 자료 없음)');
 const m=S.M[code];L.push('---- 메모 ----',m?m.text:'(메모 없음)');return `[자료 기준일 ${c.asof}]\n`+L.join('\n')}
const SYS=`너는 한국 주식 투자자를 돕는 분석 도우미다. 한국어로, 쉬운 말로, 짧게 답한다.
규칙:
1) 아래 [종목 자료]와 메모에 있는 사실만 근거로 쓴다. 자료에 없는 숫자·사실·사건은 만들지 않는다. 필요한데 자료에 없으면 "이 자료로는 확인 불가"라고 쓰고, 어디서 확인하면 되는지(예: DART 사업보고서의 어느 항목)를 알려 준다.
2) 일반적인 개념 설명은 해도 되지만, 그 종목에 대한 사실처럼 쓰지 않는다.
3) 좋고 나쁨은 주주 입장에서 판단한다.
4) 알파벳 약자는 처음 쓸 때 풀이를 괄호로 단다(예: ROE(자기자본이익률)). 수치 범위는 '-'로 쓴다(예: 10-20%).
5) 사과·감사·위로 같은 감정 표현은 쓰지 않는다. 매수·매도 권유는 하지 않는다.
비율 값(0.12)은 백분율(12%)로 바꿔 말한다. 백분위는 0-1 값이며 0.8 이상이 상위 20%다.`;
let qd=null,qcode=null,qname='',qctl=null;
const qcss=document.createElement('style');qcss.textContent=`#qdlg{position:fixed;z-index:98;right:12px;bottom:12px;width:min(460px,calc(100vw - 24px));max-height:min(78vh,720px);display:flex;flex-direction:column;background:light-dark(#fff,#161616);color:light-dark(#111,#eee);border:2px solid light-dark(#111,#ddd);box-shadow:0 12px 32px rgba(0,0,0,.25);font:15px/1.6 "Noto Sans KR",system-ui,sans-serif}
#qdlg header{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid light-dark(#ddd,#333)}#qdlg header b{flex:1}
#qdlg .qlog{flex:1;overflow:auto;padding:10px 12px;display:flex;flex-direction:column;gap:10px}
#qdlg .qq{align-self:flex-end;max-width:85%;background:light-dark(#f1ecff,#2b2340);padding:6px 10px;white-space:pre-wrap}
#qdlg .qa{white-space:pre-wrap}#qdlg .qa.err{color:light-dark(#b3261e,#ff8a80)}
#qdlg .qin{display:flex;flex-direction:column;gap:6px;padding:10px 12px;border-top:1px solid light-dark(#ddd,#333)}
#qdlg textarea{width:100%;box-sizing:border-box;font:inherit;padding:8px;border:1px solid light-dark(#999,#555);background:inherit;color:inherit;resize:vertical;min-height:64px}
#qdlg .qb{display:flex;gap:6px;flex-wrap:wrap;align-items:center}#qdlg button{font:600 14px "Noto Sans KR",system-ui,sans-serif;min-height:36px;padding:4px 12px;border:1.5px solid currentColor;background:none;color:inherit;cursor:pointer}
#qdlg button.pri{background:light-dark(#111,#eee);color:light-dark(#fff,#111)}#qdlg button:disabled{opacity:.4;cursor:default}#qdlg small{opacity:.7}
@media (max-width:600px){#qdlg{right:0;left:0;bottom:0;width:auto;max-height:85vh}}`;document.head.appendChild(qcss);
const qE=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function qdraw(){if(!qd)return;const H=QH[qcode]||[];const log=qd.querySelector('.qlog');
 log.innerHTML=H.length?H.map(h=>`<div class="${h.role==='user'?'qq':'qa'+(h.err?' err':'')}">${qE(h.content)}</div>`).join(''):'<small>이 종목의 지표와 메모를 함께 보내서 묻습니다. 예: "부채가 많은 편이야?", "최대 리스크를 한 줄로 말해 줘"</small>';
 log.scrollTop=log.scrollHeight;const last=[...H].reverse().find(h=>h.role==='assistant'&&!h.err);qd.querySelector('[data-q="memo"]').disabled=!last||!!qctl}
S.askOpen=(code,name)=>{qcode=code;qname=name||code;if(!qd){qd=document.createElement('div');qd.id='qdlg';qd.setAttribute('role','dialog');qd.setAttribute('aria-label','종목 질문하기');
  qd.innerHTML=`<header><b></b><button data-q="close" aria-label="질문 창 닫기">닫기</button></header><div class="qlog" aria-live="polite"></div><div class="qin"><textarea aria-label="질문" placeholder="궁금한 것을 적으세요 (Ctrl+Enter로 보내기)"></textarea><div class="qb"><button class="pri" data-q="send">보내기</button><button data-q="memo">마지막 답을 메모에 덧붙이기</button><small class="qst"></small></div></div>`;
  document.body.appendChild(qd);
  qd.addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;const a=b.dataset.q;if(a==='close'){if(qctl)qctl.abort();qd.remove();qd=null}else if(a==='send')qsend();else if(a==='memo')qmemo()});
  qd.querySelector('textarea').addEventListener('keydown',e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();qsend()}})}
 qd.querySelector('header b').textContent=qname+' 질문하기';qd.querySelector('.qst').textContent='';qdraw();qd.querySelector('textarea').focus()};
async function qsend(){if(!qd||qctl)return;const ta=qd.querySelector('textarea'),q=ta.value.trim();if(!q)return;const code=qcode,st=qd.querySelector('.qst');
 const sm=await getSmp();if(!sm){st.textContent='이 화면에서는 질문 기능을 쓸 수 없습니다. Claude 앱(claude.ai)에서 게시판을 열어 주세요.';return}
 const H=QH[code]=QH[code]||[];H.push({role:'user',content:q});ta.value='';const ans={role:'assistant',content:'생각하는 중…'};H.push(ans);qctl=new AbortController();qdraw();st.textContent='답변 받는 중';
 const msgs=H.filter(h=>h!==ans&&!h.err).map(h=>({role:h.role,content:h.content}));msgs[0]={role:'user',content:SYS+'\n\n[종목 자료]\n'+(await ctxOf(code,qname))+'\n\n[질문]\n'+msgs[0].content};
 try{const r=await sm(msgs,{cache:false,signal:qctl.signal,onText:({text})=>{ans.content=text||'생각하는 중…';if(qcode===code)qdraw()}});ans.content=r.text+(r.truncated?'\n(답이 길어 일부 잘림)':'');st.textContent=''}
 catch(e){ans.err=true;ans.content=e&&e.code==='not_granted'?'질문 기능 사용이 허락되지 않았습니다.':e&&e.code==='rate_limited'?'요청이 많아 잠시 막혔습니다. 조금 뒤 다시 보내 주세요.':(e&&e.name==='AbortError'?'중단됨':'답을 받지 못했습니다: '+((e&&e.message)||e));st.textContent=''}
 qctl=null;qdraw()}
function qmemo(){const H=QH[qcode]||[];let i=H.length-1;while(i>=0&&(H[i].role!=='assistant'||H[i].err))i--;if(i<0)return;const q=H[i-1]?H[i-1].content:'';
 const m=S.M[qcode];const add=`● 질문: ${q.replace(/\s+/g,' ')}\n${H[i].content.trim()}`;S.putMemo(qcode,(m?m.text.trim()+'\n':'')+add);qd.querySelector('.qst').textContent='메모에 덧붙였습니다'}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ask]');if(!b)return;e.preventDefault();S.askOpen(b.dataset.ask,b.dataset.name||'')});

/* ---- 직접 수정 메모 (memo-for 전용): 저장소 edits.json에 저장 → 모든 기기 반영. 토큰은 이 기기 localStorage에만 ---- */
(()=>{const EDK='직접 수정 ',GHK='board-gh-token',API='https://api.github.com/repos/memo-for/board/contents/edits.json';
 const host=location.hostname;S.ghHost=host==='memo-for.github.io'||/^(localhost|127\.0\.0\.1)$/.test(host);const RAW='https://raw.githubusercontent.com/memo-for/board/main/edits.json';
 S.ED={};let edOK=false;const tok=()=>{if(!S.ghHost)return '';try{return localStorage.getItem(GHK)||''}catch(e){return ''}};
 S.ghOn=()=>!!tok();S.ghSet=t=>{try{t=String(t||'').trim();if(t)localStorage.setItem(GHK,t);else localStorage.removeItem(GHK)}catch(e){}fire()};
 const b64d=s=>new TextDecoder().decode(Uint8Array.from(atob(String(s).replace(/\s/g,'')),c=>c.charCodeAt(0)));
 const b64e=s=>{const b=new TextEncoder().encode(s);let r='';for(let i=0;i<b.length;i+=0x8000)r+=String.fromCharCode.apply(null,b.subarray(i,i+0x8000));return btoa(r)};
 const hd=()=>({Authorization:'Bearer '+tok(),Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'});
 const DD=window.DARTM||{};
 const apply=()=>{for(const k in S.ED){const v=S.ED[k];if(v&&v.text){if(!S.M[k]||S.M[k].text!==v.text)S.M[k]={text:v.text,at:EDK+(v.at||'')}}else delete S.M[k]}
  if(edOK)for(const k of Object.keys(S.M))if(/^직접 수정 /.test(S.M[k].at||'')&&!(k in S.ED)){if(DD[k])S.M[k]=DD[k];else delete S.M[k]}save();fire()};
 const getApi=async()=>{const r=await fetch(API+'?ref=main&t='+Date.now(),{headers:hd(),cache:'no-store'});if(r.status===404)return {ed:{},sha:null};if(!r.ok)throw new Error(r.status);const j=await r.json();return {ed:JSON.parse(b64d(j.content)||'{}'),sha:j.sha}};
 S.edLoad=async()=>{try{let ed=null;if(tok()){try{ed=(await getApi()).ed}catch(e){}}
  if(!ed){const r=await fetch((S.ghHost&&host!=='localhost'?'edits.json':RAW)+'?t='+Date.now(),{cache:'no-store'});ed=r.ok?await r.json():(r.status===404?{}:null)}
  if(ed){S.ED=ed;edOK=true;apply()}}catch(e){}};
 if(!S.ghHost){S.edLoad();return}
 const put0=S.putMemo;
 S.putMemo=async(code,text)=>{text=String(text||'').trim();if(!tok())return put0(code,text);
  const at=now(),prev=S.M[code];if(text)S.M[code]={text,at:EDK+at};else delete S.M[code];S.err='저장소에 저장 중…';save();fire();
  for(let i=0;i<2;i++){try{const {ed,sha}=await getApi();if(text)ed[code]={text,at};else ed[code]={text:'',at};
    const body={message:'메모 '+(text?'수정':'삭제')+': '+code,content:b64e(JSON.stringify(ed,null,1)),branch:'main'};if(sha)body.sha=sha;
    const r=await fetch(API,{method:'PUT',headers:Object.assign({'Content-Type':'application/json'},hd()),body:JSON.stringify(body)});
    if(r.ok){S.ED=ed;edOK=true;S.err='';fire();return true}if(r.status===409||r.status===422)continue;
    throw new Error(r.status===401||r.status===403?'토큰 권한 오류('+r.status+')':'HTTP '+r.status)}catch(e){S.err='저장 실패: '+e.message+'. 이 기기에만 남음';if(prev)S.M[code]=prev;else delete S.M[code];save();fire();return false}}
  S.err='저장 실패: 동시 수정 충돌. 다시 저장 필요';fire();return false};
 const w0=S.where;S.where=()=>S.err||(tok()?'저장소에 저장 (1-2분 뒤 모든 기기 반영)':w0());
 S.edLoad();})();
/* ---- 새 버전 자동 확인: 페이지를 열 때와 다시 볼 때 서버의 최신 HTML에서 *.js?v= 번호를 비교, 다르면 새로고침.
   입력 중(입력칸 포커스, 열린 메모 편집창)에는 하지 않음. 같은 버전으로 두 번 새로고침하지 않음. file:// 에선 안 함. ---- */
(()=>{if(!/^https?:$/.test(location.protocol)||!window.fetch)return;
 const KEY='board-vreload',GAP=60000;let last=0,busy=false;
 const mine=()=>{const m={};document.querySelectorAll('script[src]').forEach(s=>{const x=/([\w-]+\.js)\?v=(\w+)/.exec(s.getAttribute('src')||'');if(x)m[x[1]]=x[2]});return m};
 const typing=()=>{const a=document.activeElement;if(a&&(a.isContentEditable||/^(TEXTAREA|SELECT)$/.test(a.tagName)||(a.tagName==='INPUT'&&!/^(button|checkbox|radio|submit)$/i.test(a.type))))return true;
  return [...document.querySelectorAll('textarea')].some(t=>t.offsetParent!==null&&t.value.trim()!=='')};
 async function chk(){const now=Date.now();if(busy||now-last<GAP||document.visibilityState==='hidden')return;last=now;busy=true;
  try{const url=location.href.split('#')[0];const r=await fetch(url,{cache:'reload'});if(!r.ok)return;const h=await r.text();
   const cur=mine(),re=/([\w-]+\.js)\?v=(\w+)/g;let x,diff=[];while((x=re.exec(h)))if(cur[x[1]]&&cur[x[1]]!==x[2])diff.push(x[1]+'='+x[2]);
   if(!diff.length){try{sessionStorage.removeItem(KEY)}catch(e){}return}
   const sig=diff.sort().join('&');let done='';try{done=sessionStorage.getItem(KEY)||''}catch(e){}
   if(done===sig||typing())return;try{sessionStorage.setItem(KEY,sig)}catch(e){}
   for(const n of diff){const f=n.split('=')[0];try{await fetch(new URL(f+'?v='+n.split('=')[1],url),{cache:'reload'})}catch(e){}}
   location.reload()}catch(e){}finally{busy=false}}
 S.vchk=chk;
 setTimeout(chk,1500);
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')chk()});
 window.addEventListener('pageshow',e=>{if(e.persisted){last=0;chk()}});
 window.addEventListener('focus',()=>chk());
})();

window.STORE=S;
})();
/* 종목 이름 두 번 클릭(아이폰은 두 번 탭) → 원본 품질 페이지를 새 창으로 */
(function(){
  if(window.__dblq)return;window.__dblq=1;
  const ORIG='https://hisasimitsui-ai.github.io/stock-report-cef6cd/quality/index.html#c=';
  const CR=/^[0-9][0-9A-Z]{5}$/;
  const st=document.createElement('style');
  st.textContent='a[href*="#c="],a[href*="#s-"],a[data-c],h2,.nm{touch-action:manipulation}';
  (document.head||document.documentElement).appendChild(st);
  const lead=el=>{const m=el&&(el.textContent||'').trim().match(/^([0-9][0-9A-Z]{5})\b/);return m?m[1]:null};
  function codeOf(t){
    if(!t||!t.closest)return null;
    const a=t.closest('a');
    if(a){
      const h=a.getAttribute('href')||'';
      const m=h.match(/[#&]c=([0-9A-Za-z]{6})(?![0-9A-Za-z])/)||h.match(/#s-([0-9A-Za-z]{6})(?![0-9A-Za-z])/);
      const c=m?decodeURIComponent(m[1]).toUpperCase():(a.dataset.c||'').toUpperCase();
      if(CR.test(c))return{c,a};
      return null;
    }
    const h=t.closest('h2,.nm');
    if(h){
      const sp=h.querySelector('.num');const c1=sp&&(sp.textContent||'').trim().toUpperCase();
      if(c1&&CR.test(c1))return{c:c1};
      const c2=lead(h.previousElementSibling)||lead(h.nextElementSibling);
      if(c2)return{c:c2};
    }
    return null;
  }
  let last=null;
  window.addEventListener('click',ev=>{
    if(ev.button!==0||ev.metaKey||ev.ctrlKey||ev.shiftKey||ev.altKey)return;
    const r=codeOf(ev.target);if(!r){last=null;return}
    const now=Date.now();
    if(last&&last.c===r.c&&now-last.t<450){
      if(last.tm)clearTimeout(last.tm);last=null;ev.preventDefault();
      try{getSelection().removeAllRanges()}catch(e){}
      window.open(ORIG+encodeURIComponent(r.c),'_blank','noopener');return;
    }
    let tm=null;const a=r.a;
    if(a&&!ev.defaultPrevented&&a.href&&(a.origin!==location.origin||a.pathname!==location.pathname)){
      ev.preventDefault();const href=a.href,bl=a.target==='_blank';
      tm=setTimeout(()=>{if(bl)window.open(href,'_blank','noopener');else location.href=href},320);
    }
    last={c:r.c,t:now,tm};
  });
})();

