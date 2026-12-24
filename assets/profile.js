/* ============================================================
   CENTRAL PROFILE DATA — single source of truth.
   Edit THIS file to update the website AND every generated
   resume (English / 日本語). Fields marked EDITABLE are
   placeholders for Sachin to fill in later — never invent
   metrics, testimonials, credential IDs or client names.
   ============================================================ */
window.PROFILE = {
  name: { en: "Sachin Bavdhankar", ja: "Sachin Bavdhankar（サチン・バヴダンカル）" },
  title: { en: "AI & Business Transformation Professional", ja: "AI・ビジネストランスフォーメーション推進担当" },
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
    en: "I'm a technology professional with experience across enterprise application development, cloud integration, business process automation and AI-assisted solutions. Having worked in consulting and enterprise environments in India and Japan, I enjoy translating business challenges into practical technology solutions. Alongside my professional experience, I'm pursuing a Master of Science in Management at the University of Illinois Urbana-Champaign's Gies College of Business, developing a stronger understanding of global business, management and organisational transformation.",
    ja: "エンタープライズアプリケーション開発、クラウド連携、業務プロセス自動化、AIを活用したソリューション開発に携わってきたテクノロジー人材です。インドと日本のコンサルティングおよび事業会社での経験を通じて、ビジネスの課題を実践的なテクノロジーソリューションへと落とし込むことにやりがいを感じています。実務と並行して、イリノイ大学アーバナ・シャンペーン校Gies College of Businessにて経営学修士課程（Master of Science in Management）に在学し、グローバルビジネス、マネジメント、組織変革への理解を深めています。" },
  heroFacts: [
    { en: "Based in Shizuoka, Japan", ja: "静岡県在住" },
    { en: "Experience across Accenture and Shizutetsu", ja: "アクセンチュアおよびしずてつグループでの実務経験" },
    { en: "UIUC Gies iMSM — In Progress", ja: "UIUC Gies iMSM 在学中" },
    { en: "AI, cloud, automation and business technology", ja: "AI・クラウド・自動化・ビジネステクノロジー" }
  ],
  focusAreas: [
    { icon: "🤖", en: "Enterprise AI & Automation", ja: "エンタープライズAI・自動化" },
    { icon: "☁️", en: "Cloud & Technology Solutions", ja: "クラウド・テクノロジーソリューション" },
    { icon: "🔍", en: "Business Analysis & Transformation", ja: "ビジネス分析・業務改革" },
    { icon: "🤝", en: "Management & Stakeholder Engagement", ja: "マネジメント・ステークホルダー連携" }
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
      roles: { en: "Generalist (permanent employment, Shizuoka Railway) · System Engineer (Shizutetsu Information Center) — one connected group experience",
               ja: "総合職（静岡鉄道・正社員）／システムエンジニア（しずてつ情報センター）— グループ内での一貫した職務経歴" },
      period: { en: "August 2024 – Present", ja: "2024年8月 – 現在" },
      place: { en: "Shizuoka, Japan", ja: "静岡県" },
      tags: ["ai", "cloud", "consulting", "transformation", "pm", "enterprise"],
      bullets: [
        { en: "Designed, developed and tested enterprise business applications using Kintone, JavaScript and FormBridge.", ja: "Kintone、JavaScript、FormBridgeを用いた業務アプリケーションの設計・開発・テストを担当。" },
        { en: "Developed multiple business applications, including Kintone and UiPath solutions, plus additional applications built with Kiro assistance.", ja: "KintoneおよびUiPathによる業務アプリを複数開発。Kiroを活用した追加アプリ開発も実施。" },
        { en: "Designed and implemented AI-assisted automation workflows.", ja: "AIを活用した業務自動化ワークフローの設計・実装。" },
        { en: "Developed AWS integration workflows connecting Amazon S3, AWS Lambda and Kintone; automated CSV processing and billing-related business workflows.", ja: "Amazon S3、AWS Lambda、Kintoneを連携するAWS統合ワークフローを開発。CSV処理や請求関連業務の自動化を実施。" },
        { en: "Implemented a food-loss management workflow integrating Kintone, LINE and LuLuCa.", ja: "Kintone、LINE、LuLuCaを連携した食品ロス管理ワークフローを構築。" },
        { en: "Developed business analytics dashboards consolidating multiple analysis views into one screen.", ja: "複数の分析ビューを1画面に集約した業務分析ダッシュボードを開発。" },
        { en: "Participated in customer meetings and business requirements discussions.", ja: "顧客との打ち合わせや業務要件のヒアリングに参加。" },
        { en: "Presented multiple technology, AI and business improvement proposals to senior stakeholders, including the CEO, VPs and directors; delivered company-wide presentations.", ja: "CEO、副社長、部長級を含む経営層へテクノロジー・AI・業務改善の提案を複数実施。全社向けプレゼンテーションも担当。" }
      ],
      impact: { en: "Measurable impact: [EDITABLE — add verified figures when available]", ja: "定量的な成果：［編集可能 — 確認済みの数値を後日追記］" }
    },
    {
      id: "accenture-india",
      org: { en: "Accenture — India", ja: "アクセンチュア（インド）" },
      roles: { en: "System Development Analyst (full-time)", ja: "システム開発アナリスト（正社員）" },
      period: { en: "December 2023 – April 2024", ja: "2023年12月 – 2024年4月" },
      place: { en: "India", ja: "インド" },
      tags: ["enterprise", "consulting"],
      bullets: [
        { en: "[EDITABLE — add project responsibilities and achievements for this period]", ja: "［編集可能 — この期間の担当業務・実績を追記］" }
      ]
    },
    {
      id: "accenture",
      org: { en: "Accenture", ja: "アクセンチュア" },
      roles: { en: "Application Development Analyst (Dec 2022 – May 2023) · Application Development Associate (Nov 2021 – Nov 2022) — progression from Associate to Analyst",
               ja: "アプリケーション開発アナリスト（2022年12月–2023年5月）／アプリケーション開発アソシエイト（2021年11月–2022年11月）— アソシエイトからアナリストへ昇進" },
      period: { en: "November 2021 – May 2023", ja: "2021年11月 – 2023年5月" },
      place: { en: "Pune, India (full-time)", ja: "インド・プネ（正社員）" },
      tags: ["enterprise", "consulting"],
      bullets: [
        { en: "Enterprise application development and software development in an international consulting environment.", ja: "国際的なコンサルティング環境におけるエンタープライズアプリケーション開発・ソフトウェア開発。" },
        { en: "Application support and delivery; technical problem-solving.", ja: "アプリケーションのサポートおよびデリバリー、技術的課題の解決。" }
      ]
    }
  ],

  projects: [
    { id: "multi-agent", icon: "🤖", tags: ["ai", "transformation", "pm"],
      title: { en: "Multi-Agent AI Automation Platform", ja: "マルチエージェントAI自動化プラットフォーム" },
      status: { en: "Designed & implemented; demonstrated across railway and hospitality use cases", ja: "設計・実装済み。鉄道・ホスピタリティ分野のユースケースで実演" },
      problem: { en: "Research, presentation creation and task execution were manual and disconnected.", ja: "調査、資料作成、タスク実行が手作業で分断されていた。" },
      contribution: { en: "Designed and implemented a multi-agent AI workflow using Amazon Quick with four specialised agents — Researcher, Presentator, Manager and Employee — and two workflows: research & presentation generation, and project execution & employee task management. Introduced a human review and approval checkpoint between research and execution.", ja: "Amazon Quickを用い、Researcher／Presentator／Manager／Employeeの4つの専門エージェントによるマルチエージェントAIワークフローを設計・実装。調査・資料生成と、プロジェクト実行・タスク管理の2つのワークフローを構築し、調査と実行の間に人によるレビュー・承認チェックポイントを導入。" },
      outcome: { en: "Demonstrated across railway and hospitality use cases, including a railway passenger and revenue analytics dashboard.", ja: "鉄道の乗客・収益分析ダッシュボードを含む、鉄道・ホスピタリティ分野のユースケースで実演。" },
      tech: ["Amazon Quick", "Multi-agent AI", "Human-in-the-loop", "Workflow automation"],
      arch: ["Researcher Agent", "Human Review ✓", "Presentator / Manager", "Employee Tasks"] },
    { id: "sales-poc", icon: "💼", tags: ["ai", "consulting", "transformation"],
      title: { en: "AI-Assisted Client Sales System POC", ja: "AI活用クライアント営業システム POC" },
      status: { en: "Working proof of concept; supported client evaluation & solution planning", ja: "動作するPOCを構築。クライアント評価・ソリューション検討を支援" },
      problem: { en: "A client sales-system concept needed to be validated before a requirements discussion.", ja: "要件協議の前に、クライアント向け営業システムの構想を検証する必要があった。" },
      contribution: { en: "Built a working proof of concept using sample Excel business data before the client requirements discussion and demonstrated it to senior management.", ja: "サンプルのExcel業務データを用いて動作するPOCを要件協議前に構築し、経営層へ実演。" },
      outcome: { en: "Received positive feedback from the director regarding alignment with the intended requirements; supported subsequent client evaluation and solution planning.", ja: "想定要件との整合性について部長から前向きな評価を受け、その後のクライアント評価・ソリューション検討を支援。" },
      tech: ["Generative AI", "Excel data", "Rapid prototyping", "Stakeholder presentation"],
      arch: ["Sample Excel Data", "AI Processing", "Working POC", "Management Review"] },
    { id: "aws-integration", icon: "☁️", tags: ["cloud", "enterprise"],
      title: { en: "AWS S3–Lambda–Kintone Integration", ja: "AWS S3–Lambda–Kintone 連携" },
      status: { en: "Implemented business workflow", ja: "業務ワークフローとして実装" },
      problem: { en: "CSV processing and billing-related workflows required manual handling between systems.", ja: "CSV処理や請求関連業務がシステム間で手作業となっていた。" },
      contribution: { en: "Developed AWS integration workflows connecting Amazon S3, AWS Lambda and Kintone, automating CSV processing and billing-related business workflows.", ja: "Amazon S3、AWS Lambda、Kintoneを連携する統合ワークフローを開発し、CSV処理と請求関連業務を自動化。" },
      outcome: { en: "Automated data flow between cloud storage, serverless processing and the business application platform.", ja: "クラウドストレージ、サーバーレス処理、業務アプリ基盤の間のデータ連携を自動化。" },
      tech: ["Amazon S3", "AWS Lambda", "Kintone", "CSV automation"],
      arch: ["Amazon S3", "AWS Lambda", "Processing", "Kintone"] },
    { id: "railway-analytics", icon: "🚃", tags: ["cloud", "transformation", "ai"],
      title: { en: "Railway Passenger and Revenue Analytics Dashboard", ja: "鉄道 乗客・収益分析ダッシュボード" },
      status: { en: "Demonstrated as part of the multi-agent AI use cases", ja: "マルチエージェントAIのユースケースとして実演" },
      problem: { en: "Passenger and revenue information needed a clearer, consolidated analytical view.", ja: "乗客・収益情報を、より分かりやすく集約した分析ビューが必要だった。" },
      contribution: { en: "Built a railway passenger and revenue analytics dashboard, demonstrated within the multi-agent AI workflow use cases.", ja: "鉄道の乗客・収益分析ダッシュボードを構築し、マルチエージェントAIワークフローのユースケースとして実演。" },
      outcome: { en: "Improved visibility of passenger and revenue analysis for discussion with stakeholders.", ja: "ステークホルダーとの協議に向け、乗客・収益分析の可視性を向上。" },
      tech: ["Data analysis", "Dashboard development", "Business intelligence"],
      arch: ["Passenger Data", "Revenue Data", "Analysis", "Dashboard"] },
    { id: "food-loss", icon: "🥗", tags: ["enterprise", "transformation"],
      title: { en: "Food-Loss Management Workflow", ja: "食品ロス管理ワークフロー" },
      status: { en: "Implemented workflow", ja: "ワークフローとして実装" },
      problem: { en: "Food-loss information needed to flow smoothly between operations and customer-facing channels.", ja: "食品ロスに関する情報を、現場業務と顧客接点の間で円滑に連携する必要があった。" },
      contribution: { en: "Implemented a Kintone-based food-loss management workflow connecting LINE and LuLuCa.", ja: "Kintoneを基盤に、LINEとLuLuCaを連携した食品ロス管理ワークフローを構築。" },
      outcome: { en: "Connected internal management with messaging channels in one workflow.", ja: "社内管理とメッセージングチャネルを1つのワークフローに接続。" },
      tech: ["Kintone", "LINE integration", "LuLuCa", "Workflow design"],
      arch: ["Kintone", "Food-Loss Workflow", "LINE", "LuLuCa"] },
    { id: "analytics-dashboard", icon: "📊", tags: ["cloud", "transformation", "pm"],
      title: { en: "Consolidated Business Analytics Dashboard", ja: "集約型ビジネス分析ダッシュボード" },
      status: { en: "Developed; refined with management & business stakeholders", ja: "開発済み。経営層・業務部門との協議を踏まえ改善" },
      problem: { en: "Multiple analysis views were scattered, making management review slower.", ja: "複数の分析ビューが分散し、経営レビューに時間がかかっていた。" },
      contribution: { en: "Built a dashboard presenting multiple analysis views on a single screen and refined it based on discussions with management and business stakeholders.", ja: "複数の分析ビューを1画面に表示するダッシュボードを構築し、経営層・業務部門との協議に基づき改善。" },
      outcome: { en: "Improved management visibility into business data.", ja: "経営層による業務データの可視性を向上。" },
      tech: ["Business intelligence", "Dashboard development", "Data analysis"],
      arch: ["Business Data", "Multiple Views", "One Screen", "Management"] },
    { id: "helpy-project", icon: "🌱", tags: ["ai", "consulting", "pm", "transformation"],
      title: { en: "Helpy — AI-Enabled Digital Service Initiative", ja: "Helpy — AI活用デジタルサービス活動" },
      status: { en: "Independent, unpaid personal project (Oct 2026 – Present)", ja: "独立した無償の個人プロジェクト（2026年10月 – 現在）" },
      problem: { en: "Small businesses and community organisations often lack an online presence.", ja: "小規模事業者や地域団体には、オンラインでの存在感が不足していることが多い。" },
      contribution: { en: "End-to-end AI-assisted workflow: prospect research, requirements gathering, directing AI agents for website generation, review, customer feedback and deployment. Coordinated delivery of three live website projects spanning Japan and the United Kingdom.", ja: "見込み客調査、要件ヒアリング、AIエージェントを活用したWebサイト生成のディレクション、レビュー、顧客フィードバック対応、公開までの一貫したAI活用ワークフローを構築。日本と英国にまたがる3件のWebサイト公開をコーディネート。" },
      outcome: { en: "Three live website projects delivered free of charge; see the Helpy section below.", ja: "無償で3件のWebサイトを公開。詳細は下記Helpyセクション参照。" },
      tech: ["AI workflow orchestration", "AI agents", "Project management", "Web development"],
      arch: ["Prospect Research", "Requirements", "AI Website Build", "Review & Publish"] }
  ],

  helpy: {
    title: { en: "Helpy — AI-Enabled Digital Service Initiative", ja: "Helpy — AI活用デジタルサービス活動" },
    period: { en: "October 2026 – Present · Independent, unpaid personal project · Services provided free of charge",
              ja: "2026年10月 – 現在 · 独立した無償の個人プロジェクト · サービスは無償提供" },
    description: { en: "Helpy is an AI-enabled initiative focused on helping small businesses and community organisations establish an online presence through free website development.",
                   ja: "Helpyは、小規模事業者や地域団体が無償のWebサイト制作を通じてオンラインでの存在感を確立できるよう支援する、AIを活用した取り組みです。" },
    responsibilities: [
      { en: "Identifying potential businesses and organisations; researching prospects", ja: "支援先候補の発掘・調査" },
      { en: "Coordinating customer outreach and gathering requirements", ja: "顧客へのアプローチ調整と要件ヒアリング" },
      { en: "Translating business needs into website specifications", ja: "ビジネスニーズのWebサイト仕様への落とし込み" },
      { en: "Directing AI agents and tools to support website generation", ja: "AIエージェント／ツールを活用したWebサイト生成のディレクション" },
      { en: "Reviewing generated websites; coordinating feedback and revisions", ja: "生成されたWebサイトのレビュー、フィードバック・修正の調整" },
      { en: "Managing website publication and communication", ja: "Webサイト公開とコミュニケーションの管理" }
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
      items: ["Kintone", "JavaScript", "FormBridge", "UiPath", { en: "Application development", ja: "アプリケーション開発" }, { en: "Business workflow automation", ja: "業務ワークフロー自動化" }] },
    { id: "cloud", icon: "☁️", title: { en: "Cloud and Integration", ja: "クラウド・システム連携" },
      items: ["Amazon S3", "AWS Lambda", { en: "Cloud-based integration", ja: "クラウド連携" }, { en: "CSV data processing", ja: "CSVデータ処理" }, { en: "Enterprise system integration", ja: "エンタープライズシステム連携" }, "Google Cloud Platform"] },
    { id: "ai", icon: "🤖", title: { en: "Artificial Intelligence", ja: "人工知能（AI）" },
      items: [{ en: "AI workflow orchestration", ja: "AIワークフロー設計・運用" }, { en: "Multi-agent systems", ja: "マルチエージェントシステム" }, { en: "Generative AI solutions", ja: "生成AIソリューション" }, { en: "Kiro-assisted development", ja: "Kiroを活用した開発" }, { en: "AI-assisted business automation", ja: "AI活用業務自動化" }, { en: "Solution prototyping", ja: "ソリューションのプロトタイピング" }] },
    { id: "data", icon: "📊", title: { en: "Data and Business Analytics", ja: "データ・ビジネス分析" },
      items: [{ en: "Data analysis", ja: "データ分析" }, { en: "Business intelligence", ja: "ビジネスインテリジェンス" }, { en: "Dashboard development", ja: "ダッシュボード開発" }, { en: "Passenger and revenue analysis", ja: "乗客・収益分析" }, { en: "Business reporting", ja: "業務レポート作成" }] },
    { id: "business", icon: "💼", title: { en: "Business and Management", ja: "ビジネス・マネジメント" },
      items: [{ en: "Business analysis", ja: "ビジネス分析" }, { en: "Requirements gathering", ja: "要件ヒアリング" }, { en: "Stakeholder management", ja: "ステークホルダーマネジメント" }, { en: "Executive presentations", ja: "経営層向けプレゼンテーション" }, { en: "Project coordination", ja: "プロジェクト調整" }, { en: "Digital transformation", ja: "デジタルトランスフォーメーション" }, { en: "Business process improvement", ja: "業務プロセス改善" }] }
  ],

  /* Resume tailoring: target-job summaries (factual, template-based) */
  targetJobs: [
    { id: "ai-transformation", label: { en: "AI Transformation Consultant", ja: "AIトランスフォーメーションコンサルタント" },
      summary: { en: "Technology professional specialising in enterprise AI implementation and automation, with hands-on multi-agent AI workflow design at Shizutetsu Group and an AI-enabled independent initiative (Helpy). Combines consulting experience at Accenture with UIUC Gies management education (iMSM, in progress) to connect AI capability with measurable business processes.",
                 ja: "エンタープライズAIの実装と自動化を専門とするテクノロジー人材。しずてつグループにおけるマルチエージェントAIワークフローの設計・実装や、AI活用の独立活動（Helpy）の実績を持つ。アクセンチュアでのコンサルティング経験と、UIUC Gies経営学修士課程（在学中）での学びを活かし、AIの可能性を実際の業務プロセスへつなげる。" } },
    { id: "tech-consultant", label: { en: "Technology Consultant", ja: "テクノロジーコンサルタント" },
      summary: { en: "Technology consultant with enterprise application, cloud integration and automation experience across Accenture (India) and Shizutetsu Group (Japan). Translates business requirements into practical solutions and presents proposals to senior stakeholders including CEO, VPs and directors.",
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
