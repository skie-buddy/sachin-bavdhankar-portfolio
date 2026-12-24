/* ============================================================
   CENTRAL PROFILE DATA — single source of truth.
   Edit THIS file to update the website AND every generated
   resume (English / 日本語). Fields marked EDITABLE are
   placeholders for Sachin to fill in later — never invent
   metrics, testimonials, credential IDs or client names.
   ============================================================ */
window.PROFILE = {
  name: { en: "Sachin Bavdhankar", ja: "Sachin Bavdhankar（サチン・バヴダンカル）" },
  title: { en: "AI & Business Transformation Professional", ja: "AI・業務変革／デジタルトランスフォーメーション担当" },
  altTitle: { en: "Technology Consultant | AI Automation | Enterprise Solutions | Business Transformation",
              ja: "テクノロジーコンサルタント｜AI自動化｜エンタープライズソリューション｜業務改革" },
  location: { en: "Shizuoka, Japan", ja: "静岡県、日本" },
  email: "sachinb5@illinois.edu",
  linkedin: "https://www.linkedin.com/in/sachin-bavdhankar-5b9637166/",
  organisation: { en: "Shizuoka Railway / Shizutetsu Group", ja: "静岡鉄道／しずてつグループ" },
  role: { en: "Generalist / System Engineer", ja: "総合職／システムエンジニア" },
  quote: { en: "I connect technology, artificial intelligence and business needs to create practical solutions that improve how organisations operate.",
           ja: "テクノロジーと人工知能、そしてビジネスの課題をつなぎ、組織の働き方を良くする実践的なソリューションを生み出します。" },
  heroIntro: {
    en: "I'm a technology professional with experience in enterprise application development, SAP support, cloud integration, business process automation and AI-assisted solutions. Having worked with Accenture and Shizutetsu in India and Japan, I have developed experience in technical problem-solving, business requirements, stakeholder communication and enterprise technology implementation. Alongside my professional experience, I'm pursuing a Master of Science in Management at the University of Illinois Urbana-Champaign's Gies College of Business.",
    ja: "エンタープライズアプリケーション開発、SAPサポート、クラウド連携、業務プロセス自動化、AIを活用したソリューション開発の経験を持つテクノロジー人材です。インドと日本においてアクセンチュアおよびしずてつグループで勤務し、技術的課題の解決、業務要件の整理、ステークホルダーとのコミュニケーション、エンタープライズテクノロジーの導入に携わってきました。実務と並行して、イリノイ大学アーバナ・シャンペーン校Gies College of Businessにて経営学修士課程（Master of Science in Management）に在学しています。" },
  heroFacts: [
    { label:{en:"Location",ja:"所在地"}, en: "Shizuoka, Japan", ja: "静岡県、日本" },
    { label:{en:"Current organisation",ja:"現職"}, en: "Shizuoka Railway / Shizutetsu Group", ja: "静岡鉄道／しずてつグループ" },
    { label:{en:"Education",ja:"学歴"}, en: "UIUC Gies iMSM — In Progress", ja: "UIUC Gies iMSM 在学中" },
    { label:{en:"Previous company",ja:"前職"}, en: "Accenture", ja: "アクセンチュア" }
  ],
  focusAreas: [
    { en: "Enterprise AI & Automation", ja: "エンタープライズAI・自動化" },
    { en: "Business Technology Solutions", ja: "ビジネステクノロジーソリューション" },
    { en: "Cloud & Application Integration", ja: "クラウド・アプリケーション連携" },
    { en: "Digital Transformation & Stakeholder Engagement", ja: "デジタルトランスフォーメーション・ステークホルダー連携" }
  ],
  aboutLead: {
    en: "An early-to-mid-career international technology professional moving from traditional software and application development towards enterprise AI implementation, technology consulting, business transformation and management. My interest is connecting practical technology implementation with real business outcomes.",
    ja: "従来型のソフトウェア／アプリケーション開発から、エンタープライズAIの実装、テクノロジーコンサルティング、業務改革、マネジメントへとキャリアを広げている、国際的なテクノロジー人材です。実践的なテクノロジーの実装を、実際のビジネス成果につなげることに関心があります。" },
  journey: [
    { period: "2015–2018", en: "Diploma in Computer Technology", ja: "コンピュータテクノロジー学科 ディプロマ" },
    { period: "2018–2021", en: "Bachelor of Engineering in Information Technology", ja: "情報技術 工学士" },
    { period: "2021–2024", en: "Accenture — Application Development and System Development roles", ja: "アクセンチュア — アプリケーション開発／システム開発" },
    { period: "2024–Present", en: "Shizuoka Railway / Shizutetsu Information Center — Generalist and System Engineer", ja: "静岡鉄道／しずてつ情報センター — 総合職・システムエンジニア" },
    { period: "2026–2028", en: "University of Illinois Urbana-Champaign — Master of Science in Management (iMSM), in progress", ja: "イリノイ大学アーバナ・シャンペーン校 — 経営学修士課程（iMSM）在学中" },
    { period: "2026–Present", en: "Helpy — AI-enabled independent digital service initiative", ja: "Helpy — AIを活用した独立型デジタルサービス活動" }
  ],
  progression: { en: "Technical Education → Engineering → IT Consulting → Enterprise Technology → AI & Business Transformation",
                 ja: "技術教育 → エンジニアリング → ITコンサルティング → エンタープライズテクノロジー → AI・業務改革" },

  experience: [
    {
      id: "shizutetsu", current: true,
      org: { en: "Shizuoka Railway / Shizutetsu Group", ja: "静岡鉄道／しずてつグループ" },
      roles: { en: "Generalist — Shizuoka Railway (permanent employment) · System Engineer — Shizutetsu Information Center",
               ja: "総合職（静岡鉄道・正社員）／システムエンジニア（しずてつ情報センター）" },
      period: { en: "August 2024 – Present", ja: "2024年8月 – 現在" },
      place: { en: "Shizuoka, Japan", ja: "静岡県" },
      summary: { en: "Enterprise technology, AI automation and business improvement within one connected Shizutetsu Group employment.",
                 ja: "しずてつグループ内での一貫した職務として、エンタープライズテクノロジー、AI自動化、業務改善に従事。" },
      tags: ["ai", "cloud", "consulting", "transformation", "pm", "enterprise"],
      bullets: [
        { en: "Developed enterprise business applications using Kintone, UiPath and Kiro-assisted development.", ja: "Kintone、UiPath、Kiro等を活用した業務アプリケーションの開発。" },
        { en: "Designed and implemented multi-agent AI automation workflows using Amazon Quick.", ja: "Amazon Quickを活用した複数AIエージェントによる業務自動化ワークフローの設計・実装。" },
        { en: "Integrated AWS S3, Lambda and Kintone to automate data processing and billing-related workflows.", ja: "AWS S3、LambdaとKintoneを連携したデータ処理・業務自動化。" },
        { en: "Developed AI-assisted client sales system proof of concepts and consolidated business analytics dashboards.", ja: "AIを活用したクライアント営業システムのPOC開発、および集約型ビジネス分析ダッシュボードの構築。" },
        { en: "Implemented food-loss management workflows integrating Kintone, LINE and LuLuCa.", ja: "Kintone、LINE、LuLuCaを連携した食品ロス管理ワークフローの構築。" },
        { en: "Presented multiple AI, technology and business improvement proposals to the CEO, VPs, directors and cross-functional stakeholders.", ja: "経営層や関係部門に対するAI・IT活用提案および社内プレゼンテーション。" },
        { en: "Delivered company-wide presentations to communicate technology solutions and digital transformation initiatives.", ja: "テクノロジーソリューションとデジタルトランスフォーメーションの取り組みを伝える全社向けプレゼンテーションを実施。" }
      ],
      highlight: {
        label: { en: "External representation", ja: "社外での代表活動" },
        text: { en: "Represented Shizutetsu Group at a prefectural foreign-talent employment event, sharing practical insights on multicultural workforce integration; the event was featured on SBS TV.",
                ja: "静岡鉄道グループを代表し、外国人材の採用・定着をテーマとした県内イベントに参加。企業からの質問に対応し、多文化共生型の職場づくりについて実務的な視点を共有。イベントの様子はSBSテレビでも紹介されました。" },
        url: "https://lnkd.in/dKMcejdX",
        linkLabel: { en: "View Event Coverage / LinkedIn Post", ja: "イベント紹介／LinkedIn投稿を見る" }
      }
    },
    {
      id: "accenture",
      org: { en: "Accenture — India", ja: "アクセンチュア（インド）" },
      roles: { en: "Application Development Associate (Nov 2021 – Nov 2022) → Application Development Analyst (Dec 2022 – May 2023) · System Development Analyst (Dec 2023 – Apr 2024)",
               ja: "アプリケーション開発アソシエイト（2021年11月–2022年11月）→ アプリケーション開発アナリスト（2022年12月–2023年5月）／システム開発アナリスト（2023年12月–2024年4月）" },
      period: { en: "November 2021 – May 2023 · December 2023 – April 2024", ja: "2021年11月 – 2023年5月 · 2023年12月 – 2024年4月" },
      place: { en: "Pune, India (full-time)", ja: "インド・プネ（正社員）" },
      summary: { en: "SAP MM functional support and enterprise application delivery in an international consulting environment.",
                 ja: "国際的なコンサルティング環境におけるSAP MM機能サポートおよびエンタープライズアプリケーションのデリバリー。" },
      tags: ["enterprise", "consulting"],
      bullets: [
        { en: "Responded to client queries and provided SAP MM functional support.", ja: "SAP MMサポート業務として、顧客からの問い合わせ対応を担当。" },
        { en: "Performed SAP MM configuration and custom settings according to documented client specifications.", ja: "要件・仕様に基づくSAP MMのシステム設定を実施。" },
        { en: "Coordinated with internal ABAP developers and other cross-functional technical teams to resolve issues and implement requirements.", ja: "社内ABAP開発チームおよび関連部門との調整により、課題解決と要件実装を推進。" },
        { en: "Coordinated with client stakeholders across multiple APAC countries.", ja: "APAC複数国の顧客ステークホルダーとの連携を担当。" },
        { en: "Supported communication, issue resolution and collaboration between clients and internal delivery teams.", ja: "顧客と社内デリバリーチーム間のコミュニケーション、課題解決、協働を支援。" }
      ]
    }
  ],

  helpy: {
    title: { en: "Helpy — AI-Enabled Digital Service Initiative", ja: "Helpy — AI活用デジタルサービス活動" },
    period: { en: "October 2026 – Present · Independent personal initiative. Services currently provided free of charge. No remuneration",
              ja: "2026年10月 – 現在 · 独立した個人の取り組み。サービスは現在無償で提供しており、報酬は受けていません" },
    description: { en: "Helpy is an AI-enabled initiative focused on helping small businesses and community organisations establish an online presence through free website development.",
                   ja: "Helpyは、小規模事業者や地域団体が無償のWebサイト制作を通じてオンラインでの存在感を確立できるよう支援する、AIを活用した取り組みです。" },
    responsibilities: [
      { en: "Prospect research", ja: "見込み客調査" },
      { en: "Identifying businesses and organisations", ja: "支援先の事業者・団体の発掘" },
      { en: "Customer outreach", ja: "顧客へのアプローチ" },
      { en: "Requirements gathering", ja: "要件ヒアリング" },
      { en: "Website specification", ja: "Webサイト仕様の策定" },
      { en: "Directing AI agents and tools", ja: "AIエージェント／ツールのディレクション" },
      { en: "Reviewing website outputs", ja: "Webサイト成果物のレビュー" },
      { en: "Coordinating revisions", ja: "修正の調整" },
      { en: "Website publishing and communication", ja: "Webサイト公開とコミュニケーション" }
    ],
    progress: [
      { en: "Coordinated delivery of three live website projects", ja: "3件のWebサイト公開をコーディネート" },
      { en: "Projects spanning Japan and the United Kingdom", ja: "日本と英国にまたがるプロジェクト" },
      { en: "Established an AI-assisted workflow: research → requirements → creation → review → deployment", ja: "調査→要件定義→制作→レビュー→公開のAI活用ワークフローを確立" }
    ],
    links: [
      { label: { en: "Helpy website", ja: "Helpy Webサイト" }, url: "https://skie-buddy.github.io/helpy/" },
      { label: { en: "Nikki Pascall Tuition (UK)", ja: "Nikki Pascall Tuition（英国）" }, url: "https://skie-buddy.github.io/nikki-pascall-audlem-tuition/" },
      { label: { en: "Kambara Nihongo no Kai Ayumi (Japan)", ja: "蒲原日本語の会 あゆみ（日本）" }, url: "https://skie-buddy.github.io/kambara-nihongo-ayumi/" }
    ],
    slots: { en: "Screenshots, architecture diagrams and customer testimonials: [EDITABLE — add only when supplied, with permission]",
             ja: "スクリーンショット、構成図、お客様の声：［編集可能 — 許可を得たもののみ追記］" }
  },

  education: [
    { school: { en: "University of Illinois Urbana-Champaign — Gies College of Business", ja: "イリノイ大学アーバナ・シャンペーン校 Gies College of Business" },
      degree: { en: "Master of Science in Management (iMSM) — online graduate programme", ja: "経営学修士課程 Master of Science in Management（iMSM）— オンライン大学院プログラム" },
      period: { en: "July 2026 – October 2028 [EDITABLE start date] · Status: In Progress", ja: "2026年7月 – 2028年10月［開始日は編集可能］· 在学中" },
      detail: { en: "Concentration: Global Business Challenges. Focus: management, global business challenges, business strategy, finance, organisational management. (Official programme name — not an MBA.)",
                ja: "専攻分野：グローバルビジネス課題。マネジメント、グローバルビジネス、経営戦略、ファイナンス、組織マネジメントを中心に学習。（正式なプログラム名であり、MBAではありません。）" } },
    { school: { en: "University of Illinois Urbana-Champaign — Gies College of Business", ja: "イリノイ大学アーバナ・シャンペーン校 Gies College of Business" },
      degree: { en: "Graduate Certificate in Global Challenges in Business", ja: "Graduate Certificate in Global Challenges in Business" },
      period: { en: "Status: Approved / requirements in progress — not yet awarded", ja: "ステータス：承認済み／要件履修中 — 未授与" },
      detail: { en: "Additional postgraduate pathway alongside the iMSM.", ja: "iMSMと並行する追加の大学院課程。" } },
    { school: { en: "Marathwada Mitra Mandal's College of Engineering, Pune", ja: "Marathwada Mitra Mandal's College of Engineering（プネ）" },
      degree: { en: "Bachelor of Engineering — Information Technology", ja: "情報技術 工学士" },
      period: { en: "2018–2021 · CGPA 8.9", ja: "2018–2021 · CGPA 8.9" },
      detail: { en: "Undergraduate engineering degree in information technology.", ja: "情報技術分野の学士課程。" } },
    { school: { en: "Bharati Vidyapeeth's Jawaharlal Nehru Institute of Technology", ja: "Bharati Vidyapeeth's Jawaharlal Nehru Institute of Technology" },
      degree: { en: "Diploma in Computer Technology", ja: "コンピュータテクノロジー学科 ディプロマ" },
      period: { en: "2015–2018 · Grade 82.76%", ja: "2015–2018 · 成績 82.76%" },
      detail: { en: "Technical diploma — the foundation of the diploma → bachelor's → master's progression.", ja: "ディプロマ→学士→修士という学びの積み重ねの基盤。" } }
  ],

  /* kind: industry | professional | course | language ; cats for filters */
  certifications: [
    { name: "Google Cloud Digital Leader", issuer: "Google Cloud", date: "2024-03", expiry: "2027-03", kind: "industry", cats: ["cloud", "business"], skills: { en: "Cloud fundamentals, digital transformation", ja: "クラウド基礎、デジタルトランスフォーメーション" } },
    { name: "Microsoft MTA: Introduction to Programming Using Python", issuer: "Microsoft", date: "2019-03", kind: "industry", historical: true, cats: ["programming"], skills: { en: "Python programming fundamentals (historical credential; programme retired)", ja: "Pythonプログラミング基礎（過去の資格。プログラムは終了）" } },
    { name: "Google IT Support Professional Certificate", issuer: "Google / Coursera", date: "2018-08", kind: "professional", cats: ["programming", "business"], skills: { en: "Technical Support Fundamentals · Bits and Bytes of Computer Networking · Operating Systems and You · System Administration and IT Infrastructure Services · IT Security", ja: "テクニカルサポート基礎 · コンピュータネットワーク · OS · システム管理とITインフラ · ITセキュリティ（全5コース）" } },
    { name: "Google Cloud Fundamentals: Core Infrastructure", issuer: "Google Cloud / Coursera", date: "2023-11", kind: "course", cats: ["cloud"], skills: { en: "GCP core infrastructure", ja: "GCPコアインフラ" } },
    { name: "Getting Started With Application Development (Google Cloud)", issuer: "Google Cloud / Coursera", date: "2023-11", kind: "course", cats: ["cloud", "programming"], skills: { en: "Cloud application development", ja: "クラウドアプリケーション開発" } },
    { name: "Developing Applications with Google Cloud", issuer: "Google Cloud / Coursera", date: "2023-11", kind: "course", cats: ["cloud", "programming"], skills: { en: "Developing cloud applications", ja: "クラウドアプリケーションの開発" } },
    { name: "App Deployment, Debugging, and Performance (Google Cloud)", issuer: "Google Cloud / Coursera", date: "2023-11", kind: "course", cats: ["cloud"], skills: { en: "Deployment, debugging, performance", ja: "デプロイ、デバッグ、パフォーマンス" } },
    { name: "Securing and Integrating Components of Your Application (Google Cloud)", issuer: "Google Cloud / Coursera", date: "2023-11", kind: "course", cats: ["cloud"], skills: { en: "Security and integration", ja: "セキュリティと連携" } },
    { name: "Python for Data Science", issuer: "IBM", date: "2019-01", kind: "course", cats: ["data", "programming"], skills: { en: "Python, data science", ja: "Python、データサイエンス" } },
    { name: "IBM Blockchain Essentials", issuer: "IBM", date: "2019-03", kind: "course", cats: ["data", "business"], skills: { en: "Blockchain fundamentals", ja: "ブロックチェーン基礎" } },
    { name: "Data Science Foundations Level 1", issuer: "IBM", date: "2019-04", kind: "course", cats: ["data"], skills: { en: "Data science foundations", ja: "データサイエンス基礎" } },
    { name: "Big Data Foundations Level 1", issuer: "IBM", date: "2019-06", kind: "course", cats: ["data"], skills: { en: "Big data foundations", ja: "ビッグデータ基礎" } },
    { name: "Google Fundamentals of Digital Marketing", issuer: "Google", date: "2018-05", kind: "course", cats: ["business"], skills: { en: "Digital marketing", ja: "デジタルマーケティング" } },
    { name: "GCP Essentials", issuer: "Qwiklabs", date: "2019-07", kind: "course", cats: ["cloud"], skills: { en: "Google Cloud Platform essentials", ja: "GCP基礎" } },
    { name: "Introduction to Finance: The Basics", issuer: "UIUC", date: "2026-11", kind: "course", cats: ["business"], skills: { en: "Finance fundamentals", ja: "ファイナンス基礎" } },
    { name: "Introduction to Finance: The Role of Financial Markets", issuer: "UIUC", date: "2026-12", kind: "course", cats: ["business"], skills: { en: "Financial markets", ja: "金融市場" } },
    { name: "JLPT N5", issuer: "JLPT", date: "2019-08", kind: "language", cats: ["languages"], skills: { en: "Japanese language proficiency (N5)", ja: "日本語能力（N5）" } },
    { name: "NAT-TEST 4Q", issuer: "NAT-TEST", date: "2020-02", kind: "language", cats: ["languages"], skills: { en: "Japanese language proficiency (4Q)", ja: "日本語能力（4級）" } },
    { name: "NAT-TEST 3Q", issuer: "NAT-TEST", date: "2021-02", kind: "language", cats: ["languages"], skills: { en: "Japanese language proficiency (3Q)", ja: "日本語能力（3級）" } },
    { name: "EF SET", issuer: "EF SET", date: "2019-04", kind: "language", cats: ["languages"], skills: { en: "English proficiency [EDITABLE — add score]", ja: "英語能力［編集可能 — スコアを追記］" } }
  ],

  ambassador: {
    title: { en: "Gies iMSM Ambassador", ja: "Gies iMSM アンバサダー" },
    org: { en: "Gies College of Business, University of Illinois Urbana-Champaign · Selected December 2026",
           ja: "イリノイ大学アーバナ・シャンペーン校 Gies College of Business · 2026年12月選出" },
    description: { en: "Selected for the Gies Ambassador Program, representing the online Master of Science in Management community — university representation, student community engagement, international networking and academic leadership. [EDITABLE — add activities as they occur]",
                   ja: "オンライン経営学修士課程（iMSM）コミュニティを代表するGiesアンバサダープログラムに選出。大学の代表活動、学生コミュニティへの参画、国際的なネットワーキング、学術的リーダーシップを担います。［編集可能 — 活動実績を随時追記］" }
  },
  book: {
    title: { en: "The Things Love Teaches Us", ja: "The Things Love Teaches Us（著書）" },
    detail: { en: "Small Lessons in Sacrifice, Courage, Failure, and Beginning Again — independently published through Amazon KDP, 13 December 2026. A collection of 17 short reflections about sacrifice, courage, failure, gratitude and beginning again. A creative initiative alongside the professional work.",
              ja: "犠牲、勇気、失敗、そして再出発についての小さな教訓 — Amazon KDPにて2026年12月13日に独立出版。犠牲、勇気、失敗、感謝、再出発をテーマにした17編の短いエッセイ集。専門業務と並行する創作活動。" },
    url: "https://sachinarati.github.io/book-1/"
  },

  skillGroups: [
    { id: "enterprise", icon: "🏢", title: { en: "Enterprise Application Development", ja: "エンタープライズアプリケーション開発" },
      items: ["Kintone", "JavaScript", "FormBridge", "UiPath", { en: "SAP MM functional support", ja: "SAP MM機能サポート" }, { en: "SAP MM configuration", ja: "SAP MMシステム設定" }, { en: "Application development", ja: "アプリケーション開発" }, { en: "Business workflow automation", ja: "業務ワークフロー自動化" }] },
    { id: "cloud", icon: "☁️", title: { en: "Cloud and Integration", ja: "クラウド・システム連携" },
      items: ["Amazon S3", "AWS Lambda", { en: "Cloud-based integration", ja: "クラウド連携" }, { en: "CSV data processing", ja: "CSVデータ処理" }, { en: "Enterprise system integration", ja: "エンタープライズシステム連携" }, "Google Cloud Platform"] },
    { id: "ai", icon: "🤖", title: { en: "Artificial Intelligence", ja: "人工知能（AI）" },
      items: [{ en: "AI workflow orchestration", ja: "AIワークフロー設計・運用" }, { en: "Multi-agent systems", ja: "マルチエージェントシステム" }, { en: "Generative AI solutions", ja: "生成AIソリューション" }, { en: "Kiro-assisted development", ja: "Kiroを活用した開発" }, { en: "AI-assisted business automation", ja: "AI活用業務自動化" }, { en: "Solution prototyping", ja: "ソリューションのプロトタイピング" }] },
    { id: "data", icon: "📊", title: { en: "Data and Business Analytics", ja: "データ・ビジネス分析" },
      items: [{ en: "Data analysis", ja: "データ分析" }, { en: "Business intelligence", ja: "ビジネスインテリジェンス" }, { en: "Dashboard development", ja: "ダッシュボード開発" }, { en: "Passenger and revenue analysis", ja: "乗客・収益分析" }, { en: "Business reporting", ja: "業務レポート作成" }] },
    { id: "business", icon: "💼", title: { en: "Business and Management", ja: "ビジネス・マネジメント" },
      items: [{ en: "Business analysis", ja: "ビジネス分析" }, { en: "Requirements gathering", ja: "要件ヒアリング" }, { en: "Stakeholder management", ja: "ステークホルダーマネジメント" }, { en: "Executive presentations", ja: "経営層向けプレゼンテーション" }, { en: "Project coordination", ja: "プロジェクト調整" }, { en: "APAC stakeholder communication", ja: "APACステークホルダーとの連携" }, { en: "Multicultural workforce engagement", ja: "多文化共生型職場づくりへの参画" }, { en: "Digital transformation", ja: "デジタルトランスフォーメーション" }, { en: "Business process improvement", ja: "業務プロセス改善" }] }
  ],

  /* Resume tailoring: target-job summaries (factual, template-based) */
  targetJobs: [
    { id: "ai-transformation", label: { en: "AI Transformation Consultant", ja: "AIトランスフォーメーションコンサルタント" },
      summary: { en: "Technology professional specialising in enterprise AI implementation and automation, with hands-on multi-agent AI workflow design at Shizutetsu Group and an AI-enabled independent initiative (Helpy). Combines consulting experience at Accenture with UIUC Gies management education (iMSM, in progress) to connect AI capability with measurable business processes.",
                 ja: "エンタープライズAIの実装と自動化を専門とするテクノロジー人材。しずてつグループにおけるマルチエージェントAIワークフローの設計・実装や、AI活用の独立活動（Helpy）の実績を持つ。アクセンチュアでのコンサルティング経験と、UIUC Gies経営学修士課程（在学中）での学びを活かし、AIの可能性を実際の業務プロセスへつなげる。" } },
    { id: "tech-consultant", label: { en: "Technology Consultant", ja: "テクノロジーコンサルタント" },
      summary: { en: "Technology consultant with enterprise application, SAP MM support, cloud integration and automation experience across Accenture (India) and Shizutetsu Group (Japan), including representing Shizutetsu Group at a prefectural foreign-talent employment event featured on SBS TV. Translates business requirements into practical solutions and presents proposals to senior stakeholders including CEO, VPs and directors.",
                 ja: "アクセンチュア（インド）およびしずてつグループ（日本）において、エンタープライズアプリケーション、クラウド連携、業務自動化に携わってきたテクノロジーコンサルタント。業務要件を実践的なソリューションへ落とし込み、CEO・副社長・部長級を含む経営層への提案経験を持つ。" } },
    { id: "business-analyst", label: { en: "Business Analyst", ja: "ビジネスアナリスト" },
      summary: { en: "Business-analysis oriented technology professional: requirements discussions with customers, analytics dashboards consolidating multiple views, and process automation across Kintone, AWS and AI workflows. Studying management and global business at UIUC Gies (iMSM, in progress).",
                 ja: "ビジネス分析志向のテクノロジー人材。顧客との要件協議、複数ビューを集約する分析ダッシュボード構築、Kintone・AWS・AIワークフローによる業務自動化に従事。UIUC Gies経営学修士課程（在学中）でマネジメントとグローバルビジネスを学習中。" } },
    { id: "ai-solutions", label: { en: "AI Solutions Consultant", ja: "AIソリューションコンサルタント" },
      summary: { en: "AI solutions professional who prototypes fast and validates with stakeholders: multi-agent automation platform, AI-assisted client sales POC praised for requirement alignment, and AI-orchestrated website delivery through Helpy.",
                 ja: "迅速なプロトタイピングとステークホルダーとの検証を強みとするAIソリューション人材。マルチエージェント自動化プラットフォーム、要件整合性を評価されたAI活用営業システムPOC、HelpyにおけるAI活用Webサイト提供の実績を持つ。" } },
    { id: "cloud-automation", label: { en: "Cloud / Automation Engineer", ja: "クラウド／自動化エンジニア" },
      summary: { en: "Cloud and automation engineer with AWS S3–Lambda–Kintone integration, CSV/billing workflow automation, UiPath and Kintone application development, and Google Cloud Digital Leader certification (valid to March 2027).",
                 ja: "AWS S3–Lambda–Kintone連携、CSV・請求業務の自動化、UiPathおよびKintoneによるアプリ開発の経験を持つクラウド／自動化エンジニア。Google Cloud Digital Leader資格保有（2027年3月まで有効）。" } },
    { id: "project-manager", label: { en: "Project Manager", ja: "プロジェクトマネージャー" },
      summary: { en: "Project-coordination professional managing end-to-end delivery from prospect research and requirements to deployment (Helpy), cross-functional stakeholder presentations, and enterprise solution delivery at Shizutetsu Group. UIUC Gies iMSM in progress.",
                 ja: "見込み客調査・要件定義から公開までの一貫したデリバリー管理（Helpy）、部門横断のステークホルダー向けプレゼンテーション、しずてつグループにおけるエンタープライズソリューション提供の経験を持つプロジェクト調整人材。UIUC Gies iMSM在学中。" } },
    { id: "general", label: { en: "General Technology Professional", ja: "テクノロジー専門職（全般）" },
      summary: { en: "International technology professional with experience across enterprise application development, cloud integration, business process automation and AI-assisted solutions in India and Japan, pursuing a Master of Science in Management at UIUC Gies (in progress).",
                 ja: "インドと日本において、エンタープライズアプリケーション開発、クラウド連携、業務自動化、AI活用ソリューションに携わってきた国際的なテクノロジー人材。UIUC Gies経営学修士課程（iMSM）に在学中。" } }
  ],
  emphasisOptions: [
    { id: "ai", label: { en: "AI and automation", ja: "AI・自動化" } },
    { id: "enterprise", label: { en: "Enterprise IT", ja: "エンタープライズIT" } },
    { id: "consulting", label: { en: "Consulting", ja: "コンサルティング" } },
    { id: "transformation", label: { en: "Business transformation", ja: "業務改革" } },
    { id: "cloud", label: { en: "Cloud and data", ja: "クラウド・データ" } },
    { id: "pm", label: { en: "Project and stakeholder management", ja: "プロジェクト・ステークホルダーマネジメント" } }
  ]
};
