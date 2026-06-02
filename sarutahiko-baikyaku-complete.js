
const translations={
 ja:{logoSub:'別府市の売却・買取・相続相談',navTop:'トップ',navProperty:'物件を探す',navConsult:'住まいのご相談',navVoice:'お客様の声',navCompany:'会社概要',navAssessment:'無料査定',heroLabel:'Beppu Real Estate Sale',heroTitle:'別府市・大分県内で<br>不動産売却・買取の<br>お悩みなら',heroLead:'地域密着のサルタヒコ不動産へ',inheritanceBanner:'相続で<br>お悩みの方へ',mvMenu1Small:'高く売りたい',mvMenu1:'仲介売却',mvMenu2Small:'早く売りたい',mvMenu2:'不動産買取',mvMenu3Small:'空き家・土地',mvMenu3:'相続相談',mvMenu4Small:'活用したい',mvMenu4:'賃貸管理',consultTitle:'<span>相続・空き家、土地</span>の<br>相談もご遠慮なく！',consultLead:'売るか決めていない段階でも、まずはお気軽にご相談ください。',telLabel:'お電話でのお問い合わせ',assessmentCta:'無料査定・ご相談はこちら'},
 en:{logoSub:'Sale, purchase and inheritance consultation in Beppu',navTop:'Top',navProperty:'Properties',navConsult:'Consultation',navVoice:'Reviews',navCompany:'Company',navAssessment:'Free appraisal',heroLabel:'Beppu Real Estate Sale',heroTitle:'Real estate sale,<br>purchase and appraisal<br>in Beppu / Oita',heroLead:'Local support by Sarutahiko Real Estate',inheritanceBanner:'Inheritance<br>consultation',mvMenu1Small:'Sell for more',mvMenu1:'Brokerage sale',mvMenu2Small:'Sell quickly',mvMenu2:'Direct purchase',mvMenu3Small:'Vacant homes / land',mvMenu3:'Inheritance',mvMenu4Small:'Make use of it',mvMenu4:'Rental management',consultTitle:'Feel free to ask about<br><span>inheritance, vacant homes and land</span>',consultLead:'Even if you have not decided to sell yet, please feel free to consult us first.',telLabel:'Phone inquiry',assessmentCta:'Free appraisal / consultation'},
 zh:{logoSub:'别府市房产出售・收购・继承咨询',navTop:'首页',navProperty:'找房源',navConsult:'住房咨询',navVoice:'客户评价',navCompany:'公司概要',navAssessment:'免费评估',heroLabel:'Beppu Real Estate Sale',heroTitle:'别府市・大分县内<br>房产出售、收购<br>欢迎咨询',heroLead:'扎根本地的 Sarutahiko 不动产',inheritanceBanner:'继承房产<br>咨询',mvMenu1Small:'想卖高价',mvMenu1:'中介出售',mvMenu2Small:'想尽快出售',mvMenu2:'不动产收购',mvMenu3Small:'空房・土地',mvMenu3:'继承咨询',mvMenu4Small:'想活用房产',mvMenu4:'租赁管理',consultTitle:'关于<span>继承、空房、土地</span><br>也欢迎咨询！',consultLead:'即使尚未决定出售，也可以先轻松咨询。',telLabel:'电话咨询',assessmentCta:'免费评估・咨询'},
 ko:{logoSub:'벳푸시 매각・매입・상속 상담',navTop:'홈',navProperty:'매물 찾기',navConsult:'주거 상담',navVoice:'고객 후기',navCompany:'회사 소개',navAssessment:'무료査定',heroLabel:'Beppu Real Estate Sale',heroTitle:'벳푸시・오이타현 내<br>부동산 매각・매입<br>상담은',heroLead:'지역 밀착 사루타히코 부동산으로',inheritanceBanner:'상속 문제<br>상담',mvMenu1Small:'높게 팔고 싶다',mvMenu1:'중개 매각',mvMenu2Small:'빨리 팔고 싶다',mvMenu2:'부동산 매입',mvMenu3Small:'빈집・토지',mvMenu3:'상속 상담',mvMenu4Small:'활용하고 싶다',mvMenu4:'임대 관리',consultTitle:'<span>상속・빈집・토지</span><br>상담도 편하게 문의하세요!',consultLead:'매각을 결정하지 않은 단계에서도 먼저 편하게 상담해 주세요.',telLabel:'전화 문의',assessmentCta:'무료査定・상담하기'}
};
function setLang(lang){
 const dict=translations[lang]||translations.ja;
 document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(dict[key]) el.innerHTML=dict[key];});
 document.documentElement.lang=lang==='ja'?'ja':lang;
 localStorage.setItem('sarutahiko-demo-lang',lang);
 const sel=document.querySelector('.lang-switch'); if(sel) sel.value=lang;
}
document.querySelector('.lang-switch')?.addEventListener('change',e=>setLang(e.target.value));
setLang(localStorage.getItem('sarutahiko-demo-lang')||'ja');

const grid=document.getElementById('propertyGrid');
function renderProps(type='all'){
 const list=(window.PROPERTIES||[]).filter(p=>type==='all'||p.type===type).slice(0,12);
 grid.innerHTML=list.map(p=>`<a class="property-card" href="${p.link}" target="_blank" rel="noopener"><img src="${p.img}" alt="${p.title}"><div><span>${p.type}</span><h3>${p.title}</h3></div></a>`).join('');
}
function setPropertyType(type){
 document.querySelectorAll('.property-filter button').forEach(b=>b.classList.toggle('active',b.dataset.type===type));
 renderProps(type);
}
document.querySelectorAll('.property-filter button').forEach(btn=>btn.addEventListener('click',()=>setPropertyType(btn.dataset.type)));
document.querySelectorAll('[data-type-link]').forEach(link=>link.addEventListener('click',()=>setPropertyType(link.dataset.typeLink)));
renderProps();
const news=document.getElementById('newsList');
news.innerHTML=(window.NEWS||[]).map(n=>`<li><a href="${n.link}" target="_blank" rel="noopener"><time>${n.date}</time><span>${n.title}</span></a></li>`).join('');
