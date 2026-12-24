/* Resume generation — template-based, factual, no external AI service.
   Pure function: buildResumeHTML(opts, PROFILE) -> HTML string.
   opts: {lang:'en'|'ja', type:'resume'|'cv'|'shokumu'|'rirekisho',
          target, emphasis, length:'one'|'two'|'detailed', jd,
          include:{projects,certs,education,helpy,book},
          personal:{dob,address,phone,photoDataUrl}} */
(function (global) {
  "use strict";
  function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
  function t(field, lang){ if(field==null) return ""; if(typeof field==="string") return field; return field[lang]||field.en||""; }

  var LABELS = {
    en: { summary:"Professional Summary", experience:"Professional Experience", projects:"Selected Projects",
      skills:"Skills", education:"Education", certifications:"Certifications & Professional Learning",
      helpy:"Independent Initiative", publication:"Publication", leadership:"Leadership",
      contribution:"Contribution", outcome:"Outcome", status:"Status", tech:"Technologies",
      present:"Present", contact:"Contact" },
    ja: { summary:"職務要約", experience:"職務経歴", projects:"主な実績・プロジェクト",
      skills:"スキル", education:"学歴", certifications:"資格・認定",
      helpy:"独立した取り組み", publication:"著書", leadership:"リーダーシップ",
      contribution:"業務内容", outcome:"主な実績", status:"ステータス", tech:"活用技術",
      present:"現在", contact:"連絡先" }
  };
  var KIND = {
    en:{industry:"Industry Certification",professional:"Professional Certificate",course:"Course Completion",language:"Language Qualification"},
    ja:{industry:"業界認定資格",professional:"プロフェッショナル認定",course:"コース修了",language:"語学資格"}
  };

  function scoreItem(tags, emphasis, jd){
    var s = 0;
    if(tags && tags.indexOf(emphasis) >= 0) s += 10;
    return s;
  }
  function jdBoost(text, jd){
    if(!jd) return 0;
    var words = jd.toLowerCase().split(/[^a-z0-9+#]+/).filter(function(w){return w.length>3;});
    var hay = text.toLowerCase(), s = 0;
    words.forEach(function(w){ if(hay.indexOf(w) >= 0) s += 1; });
    return Math.min(s, 8);
  }
  function selectProjects(P, opts){
    var list = P.projects.slice();
    list.forEach(function(p){
      p._score = scoreItem(p.tags, opts.emphasis) + jdBoost(t(p.title,"en")+" "+p.tech.join(" "), opts.jd);
    });
    list.sort(function(a,b){ return b._score - a._score; });
    var n = opts.length === "one" ? 3 : opts.length === "two" ? 5 : list.length;
    return list.slice(0, n);
  }
  function bulletLimit(opts){ return opts.length === "one" ? 4 : opts.length === "two" ? 7 : 99; }

  function headerHTML(P, lang){
    return '<div class="r-header"><h1>'+esc(t(P.name,lang))+'</h1>'+
      '<p class="r-title">'+esc(t(P.title,lang))+'</p>'+
      '<p class="r-contact">'+esc(t(P.location,lang))+' · '+esc(P.email)+' · '+esc(P.linkedin)+'</p></div>';
  }
  function summaryHTML(P, opts, L){
    var job = P.targetJobs.filter(function(j){return j.id===opts.target;})[0] || P.targetJobs[P.targetJobs.length-1];
    return '<h2>'+esc(L.summary)+'</h2><p>'+esc(t(job.summary, opts.lang))+'</p>';
  }
  function experienceHTML(P, opts, L){
    var lim = bulletLimit(opts), html = '<h2>'+esc(L.experience)+'</h2>';
    P.experience.forEach(function(e){
      html += '<div class="r-job"><div class="r-job-head"><strong>'+esc(t(e.org,opts.lang))+'</strong>'+
        '<span>'+esc(t(e.period,opts.lang))+'</span></div>'+
        '<p class="r-role">'+esc(t(e.roles,opts.lang))+' — '+esc(t(e.place,opts.lang))+'</p><ul>';
      e.bullets.slice(0, lim).forEach(function(b){ html += '<li>'+esc(t(b,opts.lang))+'</li>'; });
      html += '</ul>';
      if(e.impact && opts.length === "detailed") html += '<p class="r-note">'+esc(t(e.impact,opts.lang))+'</p>';
      html += '</div>';
    });
    return html;
  }
  function projectsHTML(P, opts, L){
    var html = '<h2>'+esc(L.projects)+'</h2>';
    selectProjects(P, opts).forEach(function(p){
      html += '<div class="r-project"><strong>'+esc(t(p.title,opts.lang))+'</strong>'+
        ' <span class="r-note">('+esc(t(p.status,opts.lang))+')</span>'+
        '<p>'+esc(t(p.contribution,opts.lang))+'</p>';
      if(opts.length !== "one") html += '<p><em>'+esc(L.outcome)+':</em> '+esc(t(p.outcome,opts.lang))+'</p>';
      html += '<p class="r-note">'+esc(L.tech)+': '+esc(p.tech.join(", "))+'</p></div>';
    });
    return html;
  }
  function skillsHTML(P, opts, L){
    var groups = P.skillGroups.slice();
    var order = {ai:["ai","cloud","enterprise","data","business"],cloud:["cloud","data","ai","enterprise","business"],
      enterprise:["enterprise","cloud","ai","data","business"],consulting:["business","ai","enterprise","cloud","data"],
      transformation:["business","ai","data","enterprise","cloud"],pm:["business","ai","enterprise","data","cloud"]};
    var ord = order[opts.emphasis] || order.ai;
    groups.sort(function(a,b){ return ord.indexOf(a.id) - ord.indexOf(b.id); });
    var html = '<h2>'+esc(L.skills)+'</h2>';
    groups.forEach(function(g){
      html += '<p><strong>'+esc(t(g.title,opts.lang))+':</strong> '+
        g.items.map(function(i){ return esc(t(i,opts.lang)); }).join(", ")+'</p>';
    });
    return html;
  }
  function educationHTML(P, opts, L){
    var html = '<h2>'+esc(L.education)+'</h2>';
    P.education.forEach(function(e){
      html += '<div class="r-edu"><strong>'+esc(t(e.school,opts.lang))+'</strong><br>'+
        esc(t(e.degree,opts.lang))+'<br><span class="r-note">'+esc(t(e.period,opts.lang))+'</span>';
      if(opts.length === "detailed") html += '<p>'+esc(t(e.detail,opts.lang))+'</p>';
      html += '</div>';
    });
    return html;
  }
  function certsHTML(P, opts, L){
    var list = P.certifications.slice();
    if(opts.length === "one") list = list.filter(function(c){ return c.kind === "industry" || c.kind === "language"; });
    else if(opts.length === "two") list = list.filter(function(c){ return c.kind !== "course"; })
      .concat(list.filter(function(c){ return c.kind === "course"; }).slice(0,6));
    var html = '<h2>'+esc(L.certifications)+'</h2><ul>';
    list.forEach(function(c){
      html += '<li>'+esc(c.name)+' — '+esc(c.issuer)+' ('+esc(c.date)+
        (c.expiry ? (opts.lang==="ja" ? "、有効期限 " : ", valid until ")+esc(c.expiry) : "")+
        ') <span class="r-note">['+esc(KIND[opts.lang][c.kind])+(c.historical ? (opts.lang==="ja"?"・過去の資格":" · historical") : "")+']</span></li>';
    });
    return html + '</ul>';
  }
  function helpyHTML(P, opts, L){
    var h = P.helpy, html = '<h2>'+esc(L.helpy)+'</h2><div class="r-project"><strong>'+esc(t(h.title,opts.lang))+
      '</strong> <span class="r-note">('+esc(t(h.period,opts.lang))+')</span><p>'+esc(t(h.description,opts.lang))+'</p><ul>';
    h.progress.forEach(function(p){ html += '<li>'+esc(t(p,opts.lang))+'</li>'; });
    html += '</ul><p class="r-note">'+h.links.map(function(l){ return esc(t(l.label,opts.lang))+': '+esc(l.url); }).join(' · ')+'</p></div>';
    return html;
  }
  function extrasHTML(P, opts, L){
    var html = '<h2>'+esc(L.leadership)+'</h2><p><strong>'+esc(t(P.ambassador.title,opts.lang))+'</strong> — '+
      esc(t(P.ambassador.org,opts.lang))+'<br>'+esc(t(P.ambassador.description,opts.lang))+'</p>';
    if(opts.include.book){
      html += '<h2>'+esc(L.publication)+'</h2><p><strong>'+esc(t(P.book.title,opts.lang))+'</strong><br>'+
        esc(t(P.book.detail,opts.lang))+'<br>'+esc(P.book.url)+'</p>';
    }
    return html;
  }

  function rirekishoHTML(P, opts){
    var per = opts.personal || {};
    var photo = per.photoDataUrl ? '<img src="'+per.photoDataUrl+'" alt="" style="width:100%;height:100%;object-fit:cover">'
      : '<span style="color:#888;font-size:11px">写真<br>（任意）</span>';
    var job = P.targetJobs.filter(function(j){return j.id===opts.target;})[0];
    var html = '<div class="rirekisho"><h1 style="text-align:center;letter-spacing:.5em">履歴書</h1>'+
      '<table class="r-table"><tr><td class="r-label">氏名</td><td colspan="3">'+esc(t(P.name,"ja"))+'</td>'+
      '<td rowspan="4" class="r-photo">'+photo+'</td></tr>'+
      '<tr><td class="r-label">生年月日</td><td colspan="3">'+esc(per.dob || "（未入力）")+'</td></tr>'+
      '<tr><td class="r-label">住所</td><td colspan="3">'+esc(per.address || "（未入力）")+'</td></tr>'+
      '<tr><td class="r-label">電話・メール</td><td colspan="3">'+esc(per.phone || "（未入力）")+' ／ '+esc(P.email)+'</td></tr></table>'+
      '<h2>学歴</h2><table class="r-table">';
    P.education.slice().reverse().forEach(function(e){
      html += '<tr><td class="r-label">'+esc(t(e.period,"ja"))+'</td><td>'+esc(t(e.school,"ja"))+'　'+esc(t(e.degree,"ja"))+'</td></tr>';
    });
    html += '</table><h2>職歴</h2><table class="r-table">';
    P.experience.slice().reverse().forEach(function(e){
      html += '<tr><td class="r-label">'+esc(t(e.period,"ja"))+'</td><td>'+esc(t(e.org,"ja"))+'　'+esc(t(e.roles,"ja"))+'</td></tr>';
    });
    html += '</table><h2>資格・免許</h2><table class="r-table">';
    P.certifications.filter(function(c){ return c.kind==="industry"||c.kind==="language"||c.kind==="professional"; })
      .forEach(function(c){
        html += '<tr><td class="r-label">'+esc(c.date)+'</td><td>'+esc(c.name)+'（'+esc(c.issuer)+'）'+
          (c.expiry ? ' 有効期限 '+esc(c.expiry) : '')+(c.historical ? ' ※過去の資格' : '')+'</td></tr>';
      });
    html += '</table><h2>自己PR・志望職種</h2><p><strong>志望職種：</strong>'+esc(job ? t(job.label,"ja") : "")+'</p>'+
      '<p>'+esc(job ? t(job.summary,"ja") : "")+'</p>'+
      '<p>'+esc(t(P.quote,"ja"))+'</p></div>';
    return html;
  }

  function buildResumeHTML(opts, P){
    opts = opts || {}; opts.lang = opts.lang || "en"; opts.type = opts.type || "resume";
    opts.length = opts.length || "two"; opts.emphasis = opts.emphasis || "ai";
    opts.include = opts.include || {};
    ["projects","certs","education","helpy"].forEach(function(k){
      if(opts.include[k] === undefined) opts.include[k] = true; });
    if(opts.type === "rirekisho") return rirekishoHTML(P, opts);
    if(opts.type === "cv") opts.length = "detailed";
    var L = LABELS[opts.lang];
    var html = '<div class="resume-doc" lang="'+opts.lang+'">' + headerHTML(P, opts.lang) +
      summaryHTML(P, opts, L) + experienceHTML(P, opts, L);
    if(opts.include.projects) html += projectsHTML(P, opts, L);
    html += skillsHTML(P, opts, L);
    if(opts.include.helpy) html += helpyHTML(P, opts, L);
    if(opts.include.education) html += educationHTML(P, opts, L);
    if(opts.include.certs) html += certsHTML(P, opts, L);
    html += extrasHTML(P, opts, L);
    return html + '</div>';
  }

  global.ResumeGen = { buildResumeHTML: buildResumeHTML, LABELS: LABELS };
  if(typeof module !== "undefined" && module.exports) module.exports = global.ResumeGen;
})(typeof window !== "undefined" ? window : globalThis);
