const sample=[
{img:'https://sarutahiko-fudosan.jp/wp-content/uploads/2026/05/S__34463769_0-768x1024.jpg',t:'別府市大観山町戸建て4SDK',p:'1,400万円',tag:'温泉付き'},
{img:'https://sarutahiko-fudosan.jp/wp-content/uploads/2024/02/F0118947-5801-4CF6-9006-9C3729CF9F46-768x1024.jpg',t:'南立石本町 賃貸アパート',p:'4.6万円',tag:'駐車場無料'},
{img:'https://sarutahiko-fudosan.jp/wp-content/uploads/2026/04/S__32497672_0-768x576.jpg',t:'新別府町 住宅用地',p:'950万円',tag:'土地'}];
document.querySelector('.sample-cards').innerHTML=sample.map(x=>`<article class="prop"><img src="${x.img}"><div><small>${x.tag}</small><h3>${x.t}</h3><b>${x.p}</b></div></article>`).join('');
