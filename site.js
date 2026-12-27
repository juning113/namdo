/* ===== 여기 두 줄만 채우면 됩니다 =====
   GA    : 구글 애널리틱스 측정 ID (예: 'G-XXXXXXXXXX')
   KAKAO : 카카오톡 채널 주소 (예: 'https://pf.kakao.com/_xxxxxx')  비워 두면 카톡 버튼은 안 나옵니다 */
var SITE={GA:'G-Q2SEGGMTEV',KAKAO:'https://pf.kakao.com/_cwxdkX'};
(()=>{
const K=SITE.KAKAO.replace(/\/(friend|chat)?\/?$/,'');SITE.chat=K?K+'/chat':'';SITE.friend=K?K+'/friend':'';
/* 광고별 링크: 주소 뒤에 ?from=danggeun 처럼 붙이면 어디서 온 손님인지 구분 */
const NAME={danggeun:'당근',naver:'네이버',threads:'스레드',kakao:'카톡',sms:'문자',blog:'블로그',insta:'인스타',facebook:'페이스북'};
/* 주소에 표시가 없으면 바로 앞 사이트를 보고 구분 */
const REF=[[/(^|\.)(daangn|karrotmarket)\.com$/,'danggeun'],[/(^|\.)threads\.(com|net)$/,'threads'],[/(^|\.)instagram\.com$/,'insta'],[/(^|\.)(facebook\.com|fb\.com|fb\.me)$/,'facebook'],[/^(m\.)?blog\.naver\.com$/,'blog'],[/(^|\.)naver\.com$/,'naver'],[/(^|\.)(kakao\.com|daum\.net)$/,'kakao']];
let src='';try{src=sessionStorage.getItem('src')||''}catch{}
const q=new URLSearchParams(location.search).get('from');
if(q&&NAME[q]){src=q;try{sessionStorage.setItem('src',q)}catch{}}
if(!src){try{const h=new URL(document.referrer).hostname,r=REF.find(x=>x[0].test(h));if(r){src=r[1];sessionStorage.setItem('src',src)}}catch{}}
SITE.from=NAME[src]||'';
/* 방문 통계 */
/* 실제 주소에서만 기록합니다. 도메인을 바꾸면 아래 주소도 바꾸세요 */
if(!/(^|\.)xn--q20b02d70ltli\.com$/.test(location.hostname))SITE.GA='';
let page={},came=0;
const g=function(){(window.dataLayer=window.dataLayer||[]).push(arguments)};
SITE.track=n=>{if(SITE.GA)g('event',n,page)};
SITE.page=(title,path)=>{page={page_title:title,page_location:location.origin+path+(src?'?utm_source='+src+'&utm_medium=link&utm_campaign=namdo':'')};if(SITE.GA)g('event','page_view',page);
 if(SITE.from&&!came){came=1;let seen='';try{seen=sessionStorage.getItem('came')||'';sessionStorage.setItem('came',src)}catch{}if(seen!==src)SITE.track('들어옴_'+SITE.from)}};
if(SITE.GA){const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+SITE.GA;document.head.append(s);
 g('js',new Date());g('config',SITE.GA,{send_page_view:false,...(src?{campaign_source:src,campaign_medium:'link',campaign_name:'namdo'}:{})})}
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;const h=a.getAttribute('href');
 if(h.startsWith('tel:'))SITE.track('전화_누름');
 else if(h.startsWith('sms:')){SITE.track('문자_누름');if(SITE.from&&!a.href.includes(encodeURIComponent('본 곳: ')))a.href=h+encodeURIComponent('\n본 곳: '+SITE.from)}
 else if(h.includes('pf.kakao.com'))SITE.track(a.closest('#askd')?'카톡열기_누름':h.endsWith('friend')?'카톡채널추가_누름':'카톡문의_누름');
 else if(h.includes('bunyanghouse.kr')||/^(ipark|lexian|champions)\//.test(h))SITE.track('홈페이지가기_누름')},true);
/* 카톡 문의: 카카오는 글을 대신 넣어줄 수 없어서, 문의 글을 복사해 두고 채팅창을 엽니다 */
const copy=async t=>{try{await navigator.clipboard.writeText(t);return true}catch{}
 const x=document.createElement('textarea');x.value=t;x.readOnly=true;x.style.cssText='position:fixed;top:0;opacity:0';(document.getElementById('askd')||document.body).append(x);x.select();x.setSelectionRange(0,t.length);let ok=false;try{ok=document.execCommand('copy')}catch{}x.remove();return ok};
SITE.ask=async t=>{let d=document.getElementById('askd');
 if(!d){document.head.insertAdjacentHTML('beforeend','<style>#askd{position:fixed;inset:auto 0 0;margin:0 auto;width:100%;max-width:520px;box-sizing:border-box;border:0;border-radius:20px 20px 0 0;padding:24px 20px calc(18px + env(safe-area-inset-bottom));background:#fff;color:#182b38;font-family:inherit;line-height:1.5}#askd::backdrop{background:rgba(15,25,32,.55)}#askd h2{font-size:20px;margin:0 0 6px;color:#182b38}#askd p{font-size:15.5px;margin:0 0 14px;color:#4a5a64}#askd .q{white-space:pre-line;overflow-wrap:anywhere;max-height:42vh;overflow:auto;text-align:left;line-height:1.55;background:#fff6b8;color:#191600;border-radius:14px 14px 4px 14px;padding:13px 16px;font-size:15.5px;font-weight:600;user-select:all;-webkit-user-select:all}#askd a{display:grid;place-content:center;min-height:54px;border-radius:12px;background:#fee500;color:#191600;font-size:18px;font-weight:800;text-decoration:none}#askd button{display:block;width:100%;min-height:46px;margin-top:6px;border:0;background:none;color:#4a5a64;font:inherit;font-size:15.5px;cursor:pointer}</style>');
  d=document.createElement('dialog');d.id='askd';d.setAttribute('aria-labelledby','askh');d.innerHTML='<h2 id="askh"></h2><p></p><p class="q"></p><a target="_blank" rel="noopener">카톡 열기</a><button type="button">닫기</button>';document.body.append(d);
  d.querySelector('a').href=SITE.chat;d.querySelector('a').onclick=()=>setTimeout(()=>d.close(),300);d.querySelector('button').onclick=()=>d.close();
  d.addEventListener('click',e=>{if(e.target===d)d.close()});d.addEventListener('keydown',e=>e.stopPropagation())}
 d.querySelector('.q').textContent=t;if(!d.open)d.showModal();const ok=await copy(t);
 d.querySelector('h2').textContent=ok?'문의 글을 복사했어요':'이 글을 보내주세요';
 d.querySelector('p').textContent=ok?'카톡 채팅창을 꾹 눌러 붙여넣고 보내주세요.':'아래 글을 꾹 눌러 복사한 뒤, 카톡 채팅창에 붙여넣어 주세요.'};
addEventListener('DOMContentLoaded',()=>{if(SITE.GA){const f=document.querySelector('footer');(f.querySelector('.wrap,div')||f).insertAdjacentHTML('beforeend','<p>방문 통계를 위해 구글 애널리틱스를 사용하며 이때 쿠키가 쓰입니다. 이름이나 전화번호는 통계에 수집하지 않습니다.</p>')}});
})();
