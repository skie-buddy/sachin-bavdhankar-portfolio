/* Portfolio renderer — bilingual EN / 日本語, data from profile.js */
(function(){
"use strict";
var P = window.PROFILE;
var lang = localStorage.getItem("sb-lang") || "en";

var UI = {
en:{skip:"Skip to content",downloadResume:"Download My Resume",heroEyebrow:"Shizuoka, Japan · Enterprise Technology × AI × Business",
heroTitle:"AI & Business Transformation Professional",heroSub:"Connecting Enterprise Technology, Artificial Intelligence and Business Strategy.",
exploreProjects:"Explore My Projects",contactMe:"Contact Me",viewLinkedIn:"View LinkedIn ↗",avatarNote:"Photo to be added",
aboutKicker:"About",aboutTitle:"From engineering to AI & business transformation",expKicker:"Professional Experience",expTitle:"Experience",
projKicker:"Featured Projects",projTitle:"Selected work & case studies",
projLead:"Original architecture diagrams drawn from the factual project descriptions — no screenshots pretending to be deployed systems. Expand any card for the full case study.",
helpyKicker:"Independent Initiative",eduKicker:"Education",eduTitle:"Education",certKicker:"Certifications & Learning",
certTitle:"Certifications and professional learning",
certLead:"Grouped by nature — industry certifications, professional certificates, course completions and language qualifications are labelled distinctly. Historical or retired credentials are marked as such.",
leadKicker:"Leadership & Community",pubKicker:"Publication",skillsKicker:"Skills",skillsTitle:"Skills & technology stack",
skillsLead:"Grouped by area. No invented expertise levels — project experience is shown as project experience.",
resumeKicker:"Resume Generator",resumeTitle:"Build my resume — English / 日本語",
resumeLead:"Template-based generation from one central profile dataset (the same data as this page). No AI service is connected and nothing you type is sent anywhere — personal details for the 履歴書 stay in your browser only. Preview is fully editable before download.",
fLanguage:"Resume language",fType:"Resume type",fTarget:"Target job",fEmphasis:"Experience emphasis",fLength:"Length",
fJD:"Job description (optional — used only to prioritise matching skills/projects)",fInclude:"Include",
incProjects:"Selected projects",incCerts:"Certifications",incEducation:"Education",incHelpy:"Helpy project",incBook:"Publication",
fPersonal:"履歴書 personal details (entered by you, never stored or sent)",fDob:"Date of birth",fAddress:"Address",fPhone:"Phone",
fPhoto:"Photo (optional, stays on this device)",generate:"Generate Resume",downloadPdf:"Download PDF (print)",
downloadDoc:"Download Word (.doc)",printResume:"Print Resume",
pdfNote:"PDF opens the print dialog — choose “Save as PDF”. The document contains no website navigation or decoration, with selectable text.",
previewLabel:"Editable preview — click any text to edit before downloading",
contactKicker:"Contact",contactTitle:"Let's Connect",location:"Shizuoka, Japan",emailMe:"Email Me",connectLinkedIn:"Connect on LinkedIn",
footerSub:"Profile data is maintained in one editable file (assets/profile.js) that powers both this website and every generated resume.",
navAbout:"About",navExperience:"Experience",navProjects:"Projects",navHelpy:"Helpy",navEducation:"Education",
navCerts:"Certifications",navSkills:"Skills",navResume:"Resume",navContact:"Contact",
problem:"Business problem",contribution:"My contribution",outcome:"Key outcome",status:"Status",tech:"Tools & technologies",
caseStudy:"Case study",responsibilities:"My responsibilities",progress:"Key progress",liveLinks:"Live links",
certSearch:"Search certifications…",all:"All",cloud:"Cloud",ai:"AI",programming:"Programming",data:"Data",business:"Business",languages:"Languages",
issued:"Issued",validUntil:"Valid until",historical:"Historical / retired programme",
kindIndustry:"Industry Certification",kindProfessional:"Professional Certificate",kindCourse:"Course Completion",kindLanguage:"Language Qualification",
contactLead:"I'm always interested in connecting with professionals, organisations and teams working on enterprise technology, artificial intelligence, business transformation and digital innovation.",
footerText:"© Sachin Bavdhankar — AI & Business Transformation Professional · Shizuoka, Japan",
typeResume:"Professional Resume",typeCV:"Detailed CV",typeShokumu:"職務経歴書",typeRirekisho:"履歴書",
lenOne:"One page",lenTwo:"Two pages",lenDetailed:"Detailed version",bookVisit:"Visit book website ↗",noCerts:"No certifications match."},
ja:{skip:"本文へスキップ",downloadResume:"履歴書をダウンロード",heroEyebrow:"静岡県 · エンタープライズテクノロジー × AI × ビジネス",
heroTitle:"AI・ビジネストランスフォーメーション推進担当",heroSub:"エンタープライズテクノロジー、人工知能、経営戦略をつなぐ。",
exploreProjects:"プロジェクトを見る",contactMe:"お問い合わせ",viewLinkedIn:"LinkedInを見る ↗",avatarNote:"写真は後日追加予定",
aboutKicker:"自己紹介",aboutTitle:"エンジニアリングからAI・業務改革へ",expKicker:"職務経歴",expTitle:"職務経歴",
projKicker:"主なプロジェクト",projTitle:"選定実績・ケーススタディ",
projLead:"事実に基づくプロジェクト説明から作成したオリジナルの構成図です。導入済みシステムに見せかけたスクリーンショットは使用していません。各カードを展開すると詳細をご覧いただけます。",
helpyKicker:"独立した取り組み",eduKicker:"学歴",eduTitle:"学歴",certKicker:"資格・学習",
certTitle:"資格・認定と専門学習",
certLead:"性質ごとに分類しています。業界認定資格、プロフェッショナル認定、コース修了、語学資格を明確に区別し、過去・終了した資格にはその旨を明記しています。",
leadKicker:"リーダーシップ・コミュニティ",pubKicker:"著書",skillsKicker:"スキル",skillsTitle:"スキル・技術スタック",
skillsLead:"分野ごとに分類。習熟度を誇張せず、プロジェクト経験は経験として示しています。",
resumeKicker:"履歴書ジェネレーター",resumeTitle:"履歴書・職務経歴書を作成 — English / 日本語",
resumeLead:"このページと同じ中央プロフィールデータからテンプレート方式で生成します。AIサービスには接続しておらず、入力内容が外部に送信されることはありません。履歴書の個人情報はブラウザ内のみで処理されます。プレビューはダウンロード前に自由に編集できます。",
fLanguage:"言語",fType:"書類の種類",fTarget:"志望職種",fEmphasis:"強調する経験",fLength:"分量",
fJD:"求人内容（任意 — 関連スキル／プロジェクトの優先表示にのみ使用）",fInclude:"含める項目",
incProjects:"選定プロジェクト",incCerts:"資格・認定",incEducation:"学歴",incHelpy:"Helpyプロジェクト",incBook:"著書",
fPersonal:"履歴書の個人情報（ご本人が入力。保存・送信されません）",fDob:"生年月日",fAddress:"住所",fPhone:"電話番号",
fPhoto:"写真（任意。この端末内のみで処理）",generate:"書類を生成",downloadPdf:"PDFをダウンロード（印刷）",
downloadDoc:"Word (.doc) をダウンロード",printResume:"印刷する",
pdfNote:"PDFは印刷ダイアログから「PDFとして保存」を選択してください。Webサイトのナビゲーションや装飾を含まず、テキスト選択可能な書類です。",
previewLabel:"編集可能なプレビュー — ダウンロード前にテキストをクリックして編集できます",
contactKicker:"お問い合わせ",contactTitle:"ぜひご連絡ください",location:"静岡県、日本",emailMe:"メールを送る",connectLinkedIn:"LinkedInでつながる",
footerSub:"プロフィール情報は1つの編集可能ファイル（assets/profile.js）で管理され、このWebサイトと生成されるすべての書類に反映されます。",
navAbout:"自己紹介",navExperience:"職務経歴",navProjects:"プロジェクト",navHelpy:"Helpy",navEducation:"学歴",
navCerts:"資格・認定",navSkills:"スキル",navResume:"履歴書",navContact:"連絡先",
problem:"ビジネスの課題",contribution:"担当内容",outcome:"主な成果",status:"ステータス",tech:"活用技術",
caseStudy:"ケーススタディ",responsibilities:"担当業務",progress:"主な進捗",liveLinks:"公開リンク",
certSearch:"資格を検索…",all:"すべて",cloud:"クラウド",ai:"AI",programming:"プログラミング",data:"データ",business:"ビジネス",languages:"語学",
issued:"取得",validUntil:"有効期限",historical:"過去の資格／終了したプログラム",
kindIndustry:"業界認定資格",kindProfessional:"プロフェッショナル認定",kindCourse:"コース修了",kindLanguage:"語学資格",
contactLead:"エンタープライズテクノロジー、人工知能、業務改革、デジタルイノベーションに取り組む専門家・組織・チームとのつながりを常に歓迎しています。",
footerText:"© Sachin Bavdhankar — AI・ビジネストランスフォーメーション推進担当 · 静岡県",
typeResume:"Professional Resume（英語）",typeCV:"Detailed CV（英語・詳細）",typeShokumu:"職務経歴書",typeRirekisho:"履歴書",
lenOne:"1ページ",lenTwo:"2ページ",lenDetailed:"詳細版",bookVisit:"著書サイトを見る ↗",noCerts:"該当する資格がありません。"}};

function $(id){return document.getElementById(id);}
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function t(f){ if(f==null) return ""; if(typeof f==="string") return f; return f[lang]||f.en||""; }
function u(k){ return UI[lang][k]||UI.en[k]||k; }

var NAV=[["about","navAbout"],["experience","navExperience"],["projects","navProjects"],["helpy","navHelpy"],
["education","navEducation"],["certifications","navCerts"],["skills","navSkills"],["resume","navResume"],["contact","navContact"]];

function diagram(arch){
  var w=560,h=64,bw=Math.floor((w-20)/arch.length)-8,svg='<svg class="diagram" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="Architecture diagram">';
  arch.forEach(function(step,i){
    var x=10+i*(bw+8);
    svg+='<rect x="'+x+'" y="12" width="'+bw+'" height="40" rx="8" class="d-box"/>'+
      '<text x="'+(x+bw/2)+'" y="37" text-anchor="middle" class="d-text">'+esc(step)+'</text>';
    if(i<arch.length-1) svg+='<text x="'+(x+bw+4)+'" y="38" text-anchor="middle" class="d-arrow">→</text>';
  });
  return svg+"</svg>";
}

var certFilter="all";
function renderCerts(){
  var q=($("certSearch").value||"").toLowerCase();
  var kindLabel={industry:u("kindIndustry"),professional:u("kindProfessional"),course:u("kindCourse"),language:u("kindLanguage")};
  var list=P.certifications.filter(function(c){
    var catOk = certFilter==="all" || c.cats.indexOf(certFilter)>=0;
    var qOk = !q || (c.name+" "+c.issuer+" "+t(c.skills)).toLowerCase().indexOf(q)>=0;
    return catOk&&qOk;
  });
  $("certGrid").innerHTML = list.length ? list.map(function(c){
    return '<article class="cert-card"><span class="cert-kind kind-'+c.kind+'">'+esc(kindLabel[c.kind])+'</span>'+
      '<h3>'+esc(c.name)+'</h3><p class="cert-issuer">'+esc(c.issuer)+'</p>'+
      '<p class="cert-date">'+esc(u("issued"))+': '+esc(c.date)+
      (c.expiry?' · '+esc(u("validUntil"))+': '+esc(c.expiry):'')+
      (c.historical?' · <em>'+esc(u("historical"))+'</em>':'')+'</p>'+
      '<p class="cert-skills">'+esc(t(c.skills))+'</p></article>';
  }).join("") : '<p>'+esc(u("noCerts"))+'</p>';
}

function render(){
  document.documentElement.lang = lang==="ja" ? "ja" : "en";
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent=u(el.getAttribute("data-i18n")); });
  $("langEn").classList.toggle("active",lang==="en");
  $("langJa").classList.toggle("active",lang==="ja");
  $("mainNav").innerHTML=NAV.map(function(n){return '<a href="#'+n[0]+'">'+esc(u(n[1]))+'</a>';}).join("");
  $("heroIntro").textContent=t(P.heroIntro);
  $("heroQuote").textContent="“"+t(P.quote)+"”";
  $("heroFacts").innerHTML=P.heroFacts.map(function(f){return "<li>"+esc(t(f))+"</li>";}).join("");
  $("focusRow").innerHTML=P.focusAreas.map(function(f){
    return '<div class="focus-card"><span class="focus-icon">'+f.icon+'</span><strong>'+esc(t(f))+'</strong></div>';}).join("");
  $("aboutLead").textContent=t(P.aboutLead);
  $("journey").innerHTML=P.journey.map(function(j){
    return '<div class="journey-item"><span class="journey-period">'+esc(j.period)+'</span><p>'+esc(t(j))+'</p></div>';}).join("");
  $("progression").textContent=t(P.progression);
  $("experienceList").innerHTML=P.experience.map(function(e){
    return '<article class="exp-card'+(e.current?" exp-current":"")+'"><div class="exp-head"><h3>'+esc(t(e.org))+'</h3>'+
      '<span class="exp-period">'+esc(t(e.period))+'</span></div><p class="exp-role">'+esc(t(e.roles))+' — '+esc(t(e.place))+'</p><ul>'+
      e.bullets.map(function(b){return "<li>"+esc(t(b))+"</li>";}).join("")+'</ul>'+
      (e.impact?'<p class="editable-note">'+esc(t(e.impact))+'</p>':"")+'</article>';}).join("");
  $("projectGrid").innerHTML=P.projects.map(function(p){
    return '<article class="project-card"><div class="project-icon">'+p.icon+'</div><h3>'+esc(t(p.title))+'</h3>'+
      '<p class="project-status">'+esc(u("status"))+': '+esc(t(p.status))+'</p>'+diagram(p.arch)+
      '<p class="project-tech">'+p.tech.map(function(x){return '<span class="chip">'+esc(x)+'</span>';}).join("")+'</p>'+
      '<details><summary>'+esc(u("caseStudy"))+'</summary>'+
      '<p><strong>'+esc(u("problem"))+':</strong> '+esc(t(p.problem))+'</p>'+
      '<p><strong>'+esc(u("contribution"))+':</strong> '+esc(t(p.contribution))+'</p>'+
      '<p><strong>'+esc(u("outcome"))+':</strong> '+esc(t(p.outcome))+'</p>'+
      '<p><strong>'+esc(u("tech"))+':</strong> '+esc(p.tech.join(", "))+'</p></details></article>';}).join("");
  var h=P.helpy;
  $("helpyTitle").textContent=t(h.title);
  $("helpyBody").innerHTML='<p class="helpy-period">'+esc(t(h.period))+'</p><p class="lead">'+esc(t(h.description))+'</p>'+
    '<div class="two-col"><div><h3>'+esc(u("responsibilities"))+'</h3><ul>'+
    h.responsibilities.map(function(r){return "<li>"+esc(t(r))+"</li>";}).join("")+'</ul></div>'+
    '<div><h3>'+esc(u("progress"))+'</h3><ul>'+
    h.progress.map(function(r){return "<li>"+esc(t(r))+"</li>";}).join("")+'</ul></div></div>'+
    '<h3>'+esc(u("liveLinks"))+'</h3><p class="helpy-links">'+
    h.links.map(function(l){return '<a href="'+l.url+'" target="_blank" rel="noopener">'+esc(t(l.label))+' ↗</a>';}).join(" · ")+
    '</p><p class="editable-note">'+esc(t(h.slots))+'</p>';
  $("educationList").innerHTML=P.education.map(function(e){
    return '<article class="edu-card"><h3>'+esc(t(e.school))+'</h3><p class="edu-degree">'+esc(t(e.degree))+'</p>'+
      '<p class="edu-period">'+esc(t(e.period))+'</p><p>'+esc(t(e.detail))+'</p></article>';}).join("");
  var filters=[["all","all"],["cloud","cloud"],["ai","ai"],["programming","programming"],["data","data"],["business","business"],["languages","languages"]];
  $("certFilters").innerHTML=filters.map(function(f){
    return '<button type="button" class="filter-btn'+(certFilter===f[0]?" active":"")+'" data-filter="'+f[0]+'">'+esc(u(f[1]))+'</button>';}).join("");
  document.querySelectorAll(".filter-btn").forEach(function(b){
    b.addEventListener("click",function(){certFilter=b.getAttribute("data-filter");render();});});
  $("certSearch").placeholder=u("certSearch");
  renderCerts();
  $("ambassadorTitle").textContent=t(P.ambassador.title);
  $("ambassadorBody").innerHTML='<p class="edu-period">'+esc(t(P.ambassador.org))+'</p><p>'+esc(t(P.ambassador.description))+'</p>';
  $("bookTitle").textContent=t(P.book.title);
  $("bookBody").innerHTML='<p>'+esc(t(P.book.detail))+'</p><p><a href="'+P.book.url+'" target="_blank" rel="noopener">'+esc(u("bookVisit"))+'</a></p>';
  $("skillsGrid").innerHTML=P.skillGroups.map(function(g){
    return '<article class="skill-card"><h3>'+g.icon+' '+esc(t(g.title))+'</h3><p>'+
      g.items.map(function(i){return '<span class="chip chip-dark">'+esc(t(i))+'</span>';}).join("")+'</p></article>';}).join("");
  $("contactLead").textContent=u("contactLead");
  $("footerText").textContent=u("footerText");
  renderResumeForm();
  generateResume(false);
}

/* ---- Resume form ---- */
var photoDataUrl="";
function fillSelect(id, options, value){
  var el=$(id), cur=value||el.value;
  el.innerHTML=options.map(function(o){return '<option value="'+o[0]+'">'+esc(o[1])+'</option>';}).join("");
  if(options.some(function(o){return o[0]===cur;})) el.value=cur;
}
function renderResumeForm(){
  var rLang=$("rLang").value||lang;
  fillSelect("rType", rLang==="ja"
    ? [["shokumu",u("typeShokumu")],["rirekisho",u("typeRirekisho")],["resume",u("typeResume")],["cv",u("typeCV")]]
    : [["resume",u("typeResume")],["cv",u("typeCV")],["shokumu",u("typeShokumu")],["rirekisho",u("typeRirekisho")]]);
  fillSelect("rTarget", P.targetJobs.map(function(j){return [j.id,t(j.label)];}));
  fillSelect("rEmphasis", P.emphasisOptions.map(function(e){return [e.id,t(e.label)];}));
  fillSelect("rLength", [["one",u("lenOne")],["two",u("lenTwo")],["detailed",u("lenDetailed")]], $("rLength").value||"two");
  $("personalFields").hidden = $("rType").value!=="rirekisho";
}
function resumeOpts(){
  var type=$("rType").value;
  return { lang: (type==="shokumu"||type==="rirekisho") ? "ja" : $("rLang").value,
    type:type, target:$("rTarget").value, emphasis:$("rEmphasis").value,
    length:$("rLength").value, jd:$("rJD").value,
    include:{projects:$("incProjects").checked,certs:$("incCerts").checked,
      education:$("incEducation").checked,helpy:$("incHelpy").checked,book:$("incBook").checked},
    personal:{dob:$("pDob").value,address:$("pAddress").value,phone:$("pPhone").value,photoDataUrl:photoDataUrl} };
}
function generateResume(scroll){
  $("resumePreview").innerHTML=window.ResumeGen.buildResumeHTML(resumeOpts(),P);
  if(scroll) $("resumePreview").scrollIntoView({behavior:"smooth",block:"start"});
}
function docName(){
  var o=resumeOpts();
  var names={resume:"Sachin-Bavdhankar-Resume",cv:"Sachin-Bavdhankar-CV",
    shokumu:"Sachin-Bavdhankar-Shokumu-Keirekisho",rirekisho:"Sachin-Bavdhankar-Rirekisho"};
  return names[o.type]||names.resume;
}
function printResume(){
  $("printArea").innerHTML=$("resumePreview").innerHTML;
  var old=document.title; document.title=docName();
  document.body.classList.add("printing");
  window.print();
  setTimeout(function(){document.body.classList.remove("printing");document.title=old;},300);
}
function downloadDoc(){
  var html='<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word">'+
    '<head><meta charset="utf-8"><title>'+esc(docName())+'</title><style>'+
    'body{font-family:"Hiragino Kaku Gothic ProN","Yu Gothic",Meiryo,Calibri,Arial,sans-serif;font-size:11pt;line-height:1.5;color:#111}'+
    'h1{font-size:20pt;margin:0}h2{font-size:13pt;border-bottom:1.5pt solid #c75b26;padding-bottom:2pt;margin:14pt 0 6pt}'+
    '.r-note{color:#555;font-size:9.5pt}.r-table{border-collapse:collapse;width:100%}.r-table td{border:.75pt solid #999;padding:5pt}'+
    '.r-label{background:#f2f2f2;font-weight:bold;width:28%}.r-photo{width:110px;text-align:center;vertical-align:middle}'+
    '</style></head><body>'+$("resumePreview").innerHTML+'</body></html>';
  var blob=new Blob(["\ufeff",html],{type:"application/msword"});
  var a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=docName()+".doc";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function(){URL.revokeObjectURL(a.href);},2000);
}

function setLang(l){ lang=l; localStorage.setItem("sb-lang",l); $("rLang").value=l; render(); }
$("langEn").addEventListener("click",function(){setLang("en");});
$("langJa").addEventListener("click",function(){setLang("ja");});
$("menuBtn").addEventListener("click",function(){
  var nav=$("mainNav"),open=nav.classList.toggle("open");
  $("menuBtn").setAttribute("aria-expanded",open);});
$("mainNav").addEventListener("click",function(){$("mainNav").classList.remove("open");});
$("certSearch").addEventListener("input",renderCerts);
$("rLang").addEventListener("change",function(){renderResumeForm();generateResume(false);});
["rType","rTarget","rEmphasis","rLength","incProjects","incCerts","incEducation","incHelpy","incBook"]
  .forEach(function(id){$(id).addEventListener("change",function(){renderResumeForm();generateResume(false);});});
["rJD","pDob","pAddress","pPhone"].forEach(function(id){
  $(id).addEventListener("input",function(){generateResume(false);});});
$("pPhoto").addEventListener("change",function(){
  var f=$("pPhoto").files[0]; if(!f) return;
  var reader=new FileReader();
  reader.onload=function(){photoDataUrl=reader.result;generateResume(false);};
  reader.readAsDataURL(f);});
$("generateBtn").addEventListener("click",function(){generateResume(true);});
$("pdfBtn").addEventListener("click",printResume);
$("printBtn").addEventListener("click",printResume);
$("docBtn").addEventListener("click",downloadDoc);

$("rLang").value=lang;
render();
window.__UI=UI; /* exposed for completeness tests */
})();
