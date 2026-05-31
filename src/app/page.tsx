import Link from "next/link";
import {
  LayoutDashboard, BarChart3, PieChart, Globe, FileText,
  BookOpen, Lightbulb, Code2, Bell, Users, Settings as SettingsIcon,
  ChevronRight, ExternalLink,
  Compass, Layers, Languages, Target, Wrench,
  AlertTriangle, Search, Sparkles,
} from "lucide-react";

const PORTAL_URL = process.env.NEXT_PUBLIC_PORTAL_URL ?? "https://portal.llmo.yotsuyanagi.net";
const HABITUS_URL = "https://habitus.co.jp";
const HABITUS_LLMO_URL = "https://habitus.co.jp/llmoapproach";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <Hero />
      <WhyLLMO />
      <Pillars />
      <ParadigmShift />
      <Features />
      <DashboardScreens />
      <SeoVsLlmo />
      <ForCompanies />
      <Workflow />
      <ConsultingSupport />
      <Pricing />
      <Faq />
      <AboutHabitus />
      <Cta />
      <Footer />
    </>
  );
}

// ===== Header =================================================================

function LogoMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="7.5" fill="#0f172a" />
      <rect x="8.5" y="17.5" width="3" height="6.5" rx="1.2" fill="#fff" />
      <rect x="14.5" y="12.5" width="3" height="11.5" rx="1.2" fill="#fff" />
      <rect x="20.5" y="7.5" width="3" height="16.5" rx="1.2" fill="#fff" />
    </svg>
  );
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur border-b border-slate-200/70">
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <LogoMark size={28} />
          <span className="flex flex-col leading-tight">
            <span className="font-semibold text-slate-900 text-[15px]">LLMO Analytics</span>
            <span className="text-[9.5px] text-slate-500 tracking-wide">by ハビタス</span>
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-7 text-[13px] text-slate-600">
          <a href="#features" className="hover:text-slate-900">機能</a>
          <a href="#workflow" className="hover:text-slate-900">使い方</a>
          <a href="#pricing" className="hover:text-slate-900">料金</a>
          <a href="#contact" className="hover:text-slate-900">お問い合わせ</a>
        </nav>
        <div className="flex items-center gap-2">
          <a href={PORTAL_URL}
            className="hidden md:inline-block px-3 py-1.5 text-[13px] text-slate-700 hover:text-slate-900">
            ログイン
          </a>
          <a href="#contact"
            className="px-3.5 py-1.5 text-[13px] font-semibold rounded-md bg-slate-900 text-white hover:bg-slate-800">
            無料相談
          </a>
        </div>
      </div>
    </header>
  );
}

// ===== Hero ===================================================================

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-white">
      <div className="absolute inset-x-0 top-0 h-64 -z-10 bg-[radial-gradient(ellipse_at_top,_rgba(99,102,241,0.10),_transparent_60%)]" />
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-28 grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
            <span className="text-[11.5px] font-semibold text-indigo-700 tracking-wider uppercase">
              AI Brand Governance
            </span>
          </div>
          <h1 className="mt-5 text-[34px] md:text-[44px] font-extrabold tracking-tight text-slate-900 leading-[1.2]">
            生成 AI は、あなたの会社を
            <br className="hidden md:block" />
            <span className="text-indigo-600">正しく</span>
            知っていますか？
          </h1>
          <p className="mt-5 text-[12.5px] text-slate-500">
            ChatGPT · Claude · Gemini · Perplexity に対応
          </p>
          <p className="mt-5 text-[15px] md:text-base text-slate-600 leading-[1.85]">
            LLMO Analytics は、主要な生成 AI が自社をどう認識しているかを<strong className="text-slate-900">数値で計測</strong>し、
            誤認を<strong className="text-slate-900">構造化データで改善</strong>するためのプラットフォームです。
            <strong className="text-slate-900">ハビタスの LLMO 専門コンサルが伴走</strong>し、ツールと運用支援を一体で提供します。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact"
              className="inline-flex items-center justify-center px-5 py-3 rounded-md bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 shadow-sm">
              導入相談を申し込む →
            </a>
            <a href="#approach"
              className="inline-flex items-center justify-center px-5 py-3 rounded-md border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50">
              アプローチを見る ↓
            </a>
          </div>
          <p className="mt-5 text-[11.5px] text-slate-500">
            * 現在クローズドベータ運用中 ・ 法人 / 代理店パートナー先行募集中
          </p>
        </div>

        <div className="md:col-span-6">
          <HeroDashboardMock />
        </div>
      </div>
    </section>
  );
}

function HeroDashboardMock() {
  return (
    <div className="relative">
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-tr from-indigo-100/40 via-transparent to-emerald-100/40 blur-2xl -z-10" />
      <BrowserFrame host="portal.llmo.yotsuyanagi.net">
        <div className="flex bg-white text-xs">
          <PortalSidebar active="ハルシネーションスコア" />
          <div className="flex-1 p-4 bg-slate-50">
            <div className="text-[11px] text-slate-500">クライアント: クラスメソッドセキュリティ株式会社</div>
            <div className="text-[15px] font-bold text-slate-900 mt-0.5">ハルシネーションスコア</div>
            <div className="mt-3 grid grid-cols-4 gap-2">
              <ScoreTile label="総合" value="78" sub="/ 100" color="#10b981" big />
              <ScoreTile label="Fact 一致率" value="84.2%" color="#10b981" />
              <ScoreTile label="誤認防止率" value="71.6%" color="#818cf8" />
              <ScoreTile label="センチメント" value="中立" color="#94a3b8" />
            </div>
            <div className="mt-3 bg-white rounded-lg border border-slate-200 p-3">
              <div className="text-[10px] font-semibold text-slate-700 mb-2">スコア推移</div>
              <svg viewBox="0 0 240 60" className="w-full h-14">
                <defs>
                  <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#10b981" stopOpacity="0.25" />
                    <stop offset="1" stopColor="#10b981" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polyline points="0,48 30,42 60,38 90,28 120,32 150,18 180,22 210,12 240,18"
                  fill="none" stroke="#10b981" strokeWidth="2.2" strokeLinejoin="round" />
                <polyline points="0,48 30,42 60,38 90,28 120,32 150,18 180,22 210,12 240,18 240,60 0,60"
                  fill="url(#grad)" />
              </svg>
            </div>
            <div className="mt-2 bg-white rounded-lg border border-slate-200">
              <div className="px-3 py-1.5 border-b border-slate-100 text-[10px] font-semibold text-slate-700">
                最近の計測
              </div>
              <div className="divide-y divide-slate-100">
                {[
                  ["この会社のサービスは？", "ChatGPT", 81, "08/12"],
                  ["主力プロダクトを教えて", "Claude",  76, "08/10"],
                  ["競合との違いは？",       "Gemini",  70, "08/08"],
                ].map(([q, p, s, d]) => (
                  <div key={d as string} className="px-3 py-1.5 flex items-center justify-between text-[10px]">
                    <span className="text-slate-700 truncate pr-2">{q}</span>
                    <span className="flex items-center gap-2 shrink-0 tabular-nums">
                      <span className="text-[9px] text-slate-500 font-medium px-1.5 py-0.5 bg-slate-100 rounded">{p}</span>
                      <span className="font-semibold text-emerald-700">{s}</span>
                      <span className="text-slate-400">{d}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </BrowserFrame>
    </div>
  );
}

function ScoreTile({ label, value, sub, color, big }: { label: string; value: string; sub?: string; color: string; big?: boolean }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-2.5">
      <div className="text-[9px] text-slate-500 uppercase tracking-wider">{label}</div>
      <div className={`mt-1 ${big ? "text-[20px]" : "text-[15px]"} font-bold tabular-nums`} style={{ color }}>
        {value}{sub && <span className="text-[10px] text-slate-400 font-normal ml-0.5">{sub}</span>}
      </div>
    </div>
  );
}

// ===== Pillars ================================================================

function Pillars() {
  const pillars = [
    { num: "01", title: "計測する", body: "AI 回答の正確性を Fact 一致率 / 誤認防止率で定量化。" },
    { num: "02", title: "可視化する", body: "自社の認識・競合比較・外部権威性を 1 つのダッシュボードで。" },
    { num: "03", title: "改善する", body: "AI が改善提案を生成、JSON-LD として Web に反映。ハビタスのコンサルが伴走します。" },
  ];
  return (
    <section className="py-14 border-y border-slate-200/70 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        {pillars.map(p => (
          <div key={p.num} className="flex gap-4 items-start">
            <div className="text-3xl font-extrabold text-indigo-200 leading-none tabular-nums">{p.num}</div>
            <div>
              <h3 className="font-bold text-slate-900">{p.title}</h3>
              <p className="mt-1.5 text-[13px] text-slate-600 leading-relaxed">{p.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ===== Why LLMO ===============================================================

function WhyLLMO() {
  return (
    <section className="py-20 md:py-24 bg-white border-t border-slate-200/70">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Why LLMO"
          title="ルールは、変わりました。"
          sub="検索の入り口は、ブラウザから AI へ。SEO で「最大化」した露出は、AI に正しく届くとは限りません。"
        />
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          <PainCard
            Icon={AlertTriangle}
            color="#dc2626"
            title="ハルシネーション"
            body="AI は「過去のノイズ」や「古い情報」を、もっともらしく出力します。会社概要が間違っているのに、誰も気付けません。"
          />
          <PainCard
            Icon={Search}
            color="#ea580c"
            title="SEO の限界"
            body="記事を量産しても、AI 経由の問い合わせでは「指名買い」が決め手。露出量ではなく、認識の正確さが勝負の軸に。"
          />
          <PainCard
            Icon={Sparkles}
            color="#0891b2"
            title="指名買いの設計"
            body="資本力ではなく、独自性と境界線 (Fact / Not) の明確さで AI に選ばれる時代。今が、自社の「定義」を構築するチャンス。"
          />
        </div>
        <div className="mt-12 grid grid-cols-3 gap-4 max-w-3xl mx-auto">
          <Stat n="2 億+" label="ChatGPT 週間アクティブユーザー (※ 想定)" />
          <Stat n="60%" label="検索の代替先として AI を使う割合 (※ 想定)" />
          <Stat n="6 ヶ月" label="LLMO の定着までに必要な目安期間" />
        </div>
      </div>
    </section>
  );
}

function PainCard({ Icon, color, title, body }: { Icon: React.ElementType; color: string; title: string; body: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6">
      <div className="w-10 h-10 rounded-lg flex items-center justify-center"
        style={{ background: `${color}15`, color }}>
        <Icon size={18} />
      </div>
      <h3 className="mt-4 font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-[13px] text-slate-600 leading-relaxed">{body}</p>
    </div>
  );
}

function Stat({ n, label }: { n: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-2xl md:text-3xl font-extrabold text-slate-900 tabular-nums">{n}</div>
      <div className="mt-2 text-[11.5px] text-slate-500 leading-relaxed">{label}</div>
    </div>
  );
}

// ===== Paradigm Shift (5 phases) ==============================================

const PHASES = [
  {
    n: "01",
    en: "Paradigm Shift",
    title: "パラダイムシフト",
    body: "「評価を追う」から「自らを定義する」へ。AI は論理的に正しい情報を優先的に学習します。",
    tool: "認識ベースラインの計測",
    Icon: Compass,
  },
  {
    n: "02",
    en: "Registration",
    title: "公式登記",
    body: "構造化データで自社情報を「登記」し、企業信用を守る情報ガバナンスの第一歩。",
    tool: "JSON-LD 自動生成",
    Icon: Layers,
  },
  {
    n: "03",
    en: "Translation",
    title: "AI 翻訳",
    body: "企業の独自性と境界線 (「〜ではない」) を、AI が解釈できる標準言語に翻訳します。",
    tool: "Fact / Not オントロジー登録",
    Icon: Languages,
  },
  {
    n: "04",
    en: "Deep Intent",
    title: "深い課題への対応",
    body: "社名検索ではなく、複雑な課題を持つ顧客にこそ、AI が自社を推薦するように。",
    tool: "シェア・オブ・ボイス計測",
    Icon: Target,
  },
  {
    n: "05",
    en: "Tuning",
    title: "運用チューニング",
    body: "約 6 ヶ月の AI 教育期間を経て、自社情報を AI が安定的に再生できる状態へ。",
    tool: "アラート + 定期再計測",
    Icon: Wrench,
  },
];

function ParadigmShift() {
  return (
    <section id="approach" className="py-20 md:py-24 bg-slate-50 border-y border-slate-200/70">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Our Approach"
          title="LLMO の 5 フェーズ"
          sub="ハビタスが体系化した方法論を、LLMO Analytics の機能と紐付けてご紹介します。"
        />
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-5 gap-4">
          {PHASES.map(p => {
            const Icon = p.Icon;
            return (
              <div key={p.n}
                className="rounded-xl bg-white border border-slate-200 p-5 flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="text-[10.5px] font-bold text-indigo-600 tracking-wider">PHASE {p.n}</span>
                  <Icon size={16} className="text-slate-400" />
                </div>
                <div className="mt-2 text-[10.5px] uppercase tracking-[0.12em] text-slate-400">{p.en}</div>
                <h3 className="mt-1 font-bold text-slate-900">{p.title}</h3>
                <p className="mt-2 text-[12.5px] text-slate-600 leading-relaxed flex-1">{p.body}</p>
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Tool で対応</div>
                  <div className="mt-1 text-[12px] font-semibold text-indigo-700">{p.tool}</div>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-10 text-center text-[12.5px] text-slate-500">
          詳しい方法論はハビタス公式の{" "}
          <a href={HABITUS_LLMO_URL} target="_blank" rel="noopener noreferrer"
            className="text-indigo-700 underline hover:text-indigo-800 inline-flex items-center gap-0.5">
            LLMO アプローチページ <ExternalLink size={11} />
          </a> もご覧ください。
        </p>
      </div>
    </section>
  );
}

// ===== Features ===============================================================

const FEATURES = [
  {
    emoji: "🎯",
    title: "ハルシネーション計測",
    body: "AI に同じ質問を投げ、Fact 一致率 / 誤認防止率 / 総合スコアを採点。OpenAI / Claude / Gemini / Perplexity の各プロバイダーに対応。",
  },
  {
    emoji: "📊",
    title: "シェア・オブ・ボイス",
    body: "業界トピックを AI に質問したとき、自社と競合がそれぞれ何 % 言及されたかを集計。AI 内での「見え方シェア」を可視化。",
  },
  {
    emoji: "🌐",
    title: "外部参照（権威性）",
    body: "Wikipedia / Wikidata / 業界メディア / レビューサイト / コミュニティでの掲載状況をクロール、LLM 学習データへの収録ポテンシャルを 100 点満点で集約。",
  },
  {
    emoji: "📖",
    title: "オントロジー辞書",
    body: "「正しく伝えたい事実 (Fact)」と「誤認させたくない内容 (Not)」を辞書化。AI が Web から自動抽出する提案機能つき。",
  },
  {
    emoji: "💡",
    title: "AI 改善提案",
    body: "計測結果と外部参照スコアから AI が改善案を自動生成。優先度順に並んだ実行可能な To-Do として届きます。",
  },
  {
    emoji: "⚡",
    title: "JSON-LD 出力",
    body: "確定した事実を schema.org の構造化データに変換。自社サイトの <head> に貼るだけで AI クローラーが正確に取得。",
  },
  {
    emoji: "🔔",
    title: "アラート",
    body: "スコアが閾値を下回ったり急落したときに Email / Slack で通知。閾値・急落検知の 2 タイプ + クールダウン設定。",
  },
  {
    emoji: "👥",
    title: "マルチテナント",
    body: "テナント単位でユーザー / API キー / クライアントを分離。owner / admin / member の 3 ロールでアクセス制御。",
  },
  {
    emoji: "🔐",
    title: "Email MFA",
    body: "ログインのたびにメール OTP を要求。AdminCreateUser ベースの招待フローで意図しないアカウント増殖を防止。",
  },
];

function Features() {
  return (
    <section id="features" className="py-20 bg-gradient-to-b from-white to-slate-50/40">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Features"
          title="AI 認識を改善する 9 つの機能"
          sub="計測・分析・改善を 1 つのプラットフォームに統合。代理店 / 自社マーケティングのどちらでも使えます。"
        />
        <div className="mt-14 grid md:grid-cols-3 gap-5">
          {FEATURES.map(f => (
            <div key={f.title}
              className="group rounded-xl border border-slate-200 bg-white p-6 hover:border-indigo-300 hover:shadow-md transition">
              <div className="text-2xl">{f.emoji}</div>
              <h3 className="mt-4 font-bold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-[13px] text-slate-600 leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== Dashboard screens ======================================================

function DashboardScreens() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Product Tour"
          title="計測から改善まで、1 つのコンソールで"
          sub="代表的な画面を実際の UI でご紹介します。"
        />
        <div className="mt-14 space-y-10">
          <ShowcaseRow title="ハルシネーションスコア" sub="AI が回答した内容の正確性を Fact / Not / Overall の 3 指標で採点。プロバイダー別の経時推移も併走。">
            <ScoreScreenMock />
          </ShowcaseRow>
          <ShowcaseRow title="シェア・オブ・ボイス" sub="同じ質問を複数回投げ、自社と競合の言及率を集計。共起ペアも見えるので「どのブランドと一緒に挙げられがちか」も分かります。" reverse>
            <SovScreenMock />
          </ShowcaseRow>
          <ShowcaseRow title="オントロジー (Fact / Not)" sub="AI に伝えたい事実 / 誤認させたくない内容を辞書化。「AI 提案を生成」で Web サイトからの自動抽出にも対応。">
            <OntologyScreenMock />
          </ShowcaseRow>
        </div>
      </div>
    </section>
  );
}

function ShowcaseRow({ title, sub, reverse, children }: { title: string; sub: string; reverse?: boolean; children: React.ReactNode }) {
  return (
    <div className={`grid lg:grid-cols-5 gap-8 items-center ${reverse ? "lg:[direction:rtl]" : ""}`}>
      <div className="lg:col-span-2 lg:[direction:ltr]">
        <h3 className="text-xl font-bold text-slate-900">{title}</h3>
        <p className="mt-3 text-[14px] text-slate-600 leading-relaxed">{sub}</p>
      </div>
      <div className="lg:col-span-3 lg:[direction:ltr]">
        <BrowserFrame host="portal.llmo.yotsuyanagi.net">{children}</BrowserFrame>
      </div>
    </div>
  );
}

// Mirrors src/components/layout/app-sidebar.tsx in the portal app —
// section groupings, step badges, status dot, and the same Lucide icons.
const SIDEBAR_SECTIONS = [
  { title: "監視", items: [
    { key: "ダッシュボード",       icon: LayoutDashboard },
    { key: "ハルシネーションスコア", icon: BarChart3, step: 1, done: true },
    { key: "シェア・オブ・ボイス",   icon: PieChart, step: 2, done: false },
    { key: "外部参照",             icon: Globe, step: 3, done: false },
    { key: "AIレポート",           icon: FileText },
  ] },
  { title: "改善", items: [
    { key: "オントロジー", icon: BookOpen, step: 1, done: true },
    { key: "改善提案",     icon: Lightbulb, step: 2, done: false },
    { key: "JSON-LD生成",  icon: Code2, step: 3, done: true },
  ] },
  { title: "運用", items: [
    { key: "アラート",   icon: Bell, step: 1, done: false },
    { key: "クライアント", icon: Users },
    { key: "設定",       icon: SettingsIcon, done: true },
  ] },
] as const;

function PortalSidebar({ active }: { active: string }) {
  return (
    <aside className="w-[140px] bg-white border-r border-slate-200 px-2 py-2.5 hidden sm:block shrink-0">
      <div className="px-2 pb-2 border-b border-slate-100 flex items-center gap-1.5">
        <LogoMark size={18} />
        <div>
          <div className="text-[10px] font-bold text-slate-800 leading-none">LLMO Analytics</div>
          <div className="text-[8px] text-slate-400 mt-0.5">AIブランドガバナンス</div>
        </div>
      </div>
      <nav className="mt-2">
        {SIDEBAR_SECTIONS.map((section, sIdx) => (
          <div key={section.title} className={sIdx === SIDEBAR_SECTIONS.length - 1 ? "" : "mb-2"}>
            <div className="text-[8.5px] font-bold text-slate-400 uppercase tracking-[0.08em] px-2 py-1">
              {section.title}
            </div>
            {section.items.map((it: any) => {
              const isActive = active === it.key;
              const Icon = it.icon;
              return (
                <div key={it.key}
                  className={`flex items-center gap-1.5 px-2 py-1 rounded text-[9.5px] ${
                    isActive ? "bg-indigo-50 text-indigo-700 font-semibold" : "text-slate-700"
                  }`}>
                  <Icon size={11} strokeWidth={isActive ? 2.2 : 1.8} />
                  {it.step ? (
                    <span className={`inline-flex items-center justify-center w-3 h-3 rounded-full text-[7px] font-bold tabular-nums ${
                      isActive ? "bg-indigo-100 text-indigo-700" : "bg-slate-100 text-slate-500"
                    }`}>{it.step}</span>
                  ) : null}
                  <span className="truncate flex-1">{it.key}</span>
                  {it.done !== undefined && (
                    <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      it.done ? "bg-emerald-500 ring-2 ring-emerald-100" : "bg-slate-300"
                    }`} />
                  )}
                  {isActive && <ChevronRight size={9} className="text-indigo-500 opacity-60 shrink-0" />}
                </div>
              );
            })}
          </div>
        ))}
      </nav>
    </aside>
  );
}

function ScoreScreenMock() {
  return (
    <div className="flex bg-white text-xs">
      <PortalSidebar active="ハルシネーションスコア" />
      <div className="flex-1 p-4 bg-slate-50">
        <div className="text-[15px] font-bold text-slate-900">ハルシネーションスコア</div>
        <div className="mt-3 grid grid-cols-4 gap-2">
          <ScoreTile label="総合" value="78" sub="/100" color="#10b981" big />
          <ScoreTile label="Fact 一致" value="84.2%" color="#10b981" />
          <ScoreTile label="誤認防止" value="71.6%" color="#818cf8" />
          <ScoreTile label="センチメント" value="◐" color="#94a3b8" />
        </div>
        <div className="mt-3 bg-white rounded-lg border border-slate-200 p-3">
          <div className="text-[10px] font-semibold text-slate-700 mb-2">プロバイダー別スコア</div>
          <div className="space-y-1.5">
            {[["ChatGPT", 81], ["Claude", 76], ["Gemini", 72], ["Perplexity", 68]].map(([p, s]) => (
              <div key={p as string} className="flex items-center gap-2 text-[10px]">
                <span className="w-14 text-slate-600">{p}</span>
                <div className="flex-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${s}%` }} />
                </div>
                <span className="w-8 text-right font-semibold text-slate-700 tabular-nums">{s}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-2 bg-white rounded-lg border border-slate-200">
          <div className="px-3 py-1.5 border-b border-slate-100 text-[10px] font-semibold text-slate-700 flex justify-between">
            <span>最近の計測</span>
            <button className="text-indigo-600 text-[9px] font-semibold">+ 計測実行</button>
          </div>
          <div className="divide-y divide-slate-100">
            {[
              ["この会社のサービスは？", "ChatGPT", 81, "成功"],
              ["主力プロダクトを教えて", "Claude", 76, "成功"],
              ["競合との違いは？", "Gemini", 70, "成功"],
            ].map(([q, p, s, st], i) => (
              <div key={i} className="px-3 py-1.5 flex justify-between text-[10px]">
                <span className="text-slate-700 truncate pr-2">{q}</span>
                <span className="flex items-center gap-2 shrink-0">
                  <span className="text-slate-400 text-[9px] w-12 text-right">{p}</span>
                  <span className="font-semibold text-emerald-700 w-6 text-right tabular-nums">{s}</span>
                  <span className="text-[9px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded">{st}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function SovScreenMock() {
  return (
    <div className="flex bg-white text-xs">
      <PortalSidebar active="シェア・オブ・ボイス" />
      <div className="flex-1 p-4 bg-slate-50">
        <div className="text-[15px] font-bold text-slate-900">シェア・オブ・ボイス</div>
        <div className="mt-1 text-[10px] text-slate-500">「サイバーセキュリティで強い会社は？」 / 8 回試行 / 全プロバイダー集計</div>
        <div className="mt-3 bg-white rounded-lg border border-slate-200 p-3">
          <div className="flex gap-4 items-center">
            <svg viewBox="0 0 120 120" className="w-28 h-28 shrink-0">
              <circle cx="60" cy="60" r="44" fill="none" stroke="#e5e7eb" strokeWidth="22" />
              <circle cx="60" cy="60" r="44" fill="none" stroke="#6366f1" strokeWidth="22"
                strokeDasharray="105 276" strokeDashoffset="0" transform="rotate(-90 60 60)" />
              <circle cx="60" cy="60" r="44" fill="none" stroke="#10b981" strokeWidth="22"
                strokeDasharray="75 276" strokeDashoffset="-105" transform="rotate(-90 60 60)" />
              <circle cx="60" cy="60" r="44" fill="none" stroke="#f59e0b" strokeWidth="22"
                strokeDasharray="50 276" strokeDashoffset="-180" transform="rotate(-90 60 60)" />
              <circle cx="60" cy="60" r="44" fill="none" stroke="#94a3b8" strokeWidth="22"
                strokeDasharray="46 276" strokeDashoffset="-230" transform="rotate(-90 60 60)" />
            </svg>
            <div className="flex-1 space-y-1">
              {[
                ["自社 (クラスメソッドセキュリティ)", 38, "#6366f1"],
                ["競合A", 27, "#10b981"],
                ["競合B", 18, "#f59e0b"],
                ["その他", 17, "#94a3b8"],
              ].map(([name, pct, color]) => (
                <div key={name as string} className="flex items-center gap-2 text-[10px]">
                  <span className="w-2 h-2 rounded-sm" style={{ background: color as string }} />
                  <span className="flex-1 text-slate-700 truncate">{name}</span>
                  <span className="font-semibold tabular-nums text-slate-800">{pct}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-2 bg-white rounded-lg border border-slate-200 p-3">
          <div className="text-[10px] font-semibold text-slate-700 mb-2">共起ペア (Top 3)</div>
          <div className="space-y-1">
            {[["自社 × 競合A", 5], ["自社 × 競合B", 3], ["競合A × 競合B", 2]].map(([p, c]) => (
              <div key={p as string} className="flex justify-between text-[10px]">
                <span className="text-slate-700">{p}</span>
                <span className="tabular-nums text-slate-600">{c} 件</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function OntologyScreenMock() {
  return (
    <div className="flex bg-white text-xs">
      <PortalSidebar active="オントロジー" />
      <div className="flex-1 p-4 bg-slate-50">
        <div className="flex justify-between items-start">
          <div>
            <div className="text-[15px] font-bold text-slate-900">オントロジー</div>
            <div className="text-[10px] text-slate-500">v 12 · 24 エントリ</div>
          </div>
          <button className="text-[10px] bg-indigo-600 text-white px-2.5 py-1 rounded font-medium">
            ✨ AI 提案を生成
          </button>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="bg-white rounded-lg border border-emerald-200 p-3">
            <div className="flex items-center gap-1.5 mb-2">
              <span className="text-emerald-600 text-xs">✓</span>
              <span className="text-[12px] font-bold text-slate-800">Fact</span>
              <span className="ml-auto text-[9px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded">14</span>
            </div>
            <div className="space-y-1">
              {["AI セキュリティ専業", "ISO 27001 認証取得", "全社員 セキスペ保有"].map(t => (
                <div key={t} className="text-[10px] text-slate-700 bg-emerald-50/50 px-2 py-1 rounded">
                  {t}
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-lg border border-rose-200 p-3">
            <div className="flex items-center gap-1.5 mb-2">
              <span className="text-rose-600 text-xs">✕</span>
              <span className="text-[12px] font-bold text-slate-800">誤認防止</span>
              <span className="ml-auto text-[9px] bg-rose-100 text-rose-700 px-1.5 py-0.5 rounded">10</span>
            </div>
            <div className="space-y-1">
              {["個人向けサービスではない", "○○社とは別会社", "監査法人ではない"].map(t => (
                <div key={t} className="text-[10px] text-slate-700 bg-rose-50/50 px-2 py-1 rounded">
                  {t}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-3 bg-white rounded-lg border border-slate-200 p-3">
          <div className="text-[10px] font-semibold text-slate-700 mb-1">JSON-LD プレビュー</div>
          <pre className="text-[9px] text-slate-600 font-mono overflow-hidden whitespace-pre-wrap leading-relaxed">{`{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "クラスメソッドセキュリティ株式会社",
  "knowsAbout": ["AI セキュリティ", "クラウドセキュリティ"]
}`}</pre>
        </div>
      </div>
    </div>
  );
}

// ===== SEO vs LLMO comparison ================================================

const COMPARISON_ROWS: Array<{ axis: string; seo: string; llmo: string }> = [
  { axis: "目的",         seo: "露出・流入の最大化",                       llmo: "誤認の防止と適切なマッチング" },
  { axis: "アプローチ",   seo: "記事量産・被リンク獲得",                   llmo: "構造化データの登記・Fact / Not の言語化" },
  { axis: "主な KPI",     seo: "検索順位 / PV / セッション",               llmo: "Fact 一致率 / 誤認防止率 / 言及シェア" },
  { axis: "効果の時間軸", seo: "3〜12 ヶ月 (継続必須)",                    llmo: "3 週間〜3 ヶ月 → 6 ヶ月で定着" },
  { axis: "主なリスク",   seo: "アルゴリズム変動による順位変動",            llmo: "AI 学習データに誤情報が混入" },
  { axis: "ターゲット",   seo: "明確な検索意図を持つユーザー",              llmo: "複雑な課題を AI に相談するユーザー" },
];

function SeoVsLlmo() {
  return (
    <section className="py-20 md:py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Comparison"
          title="SEO と LLMO の違い"
          sub="LLMO は SEO を置き換えるものではなく、AI 時代の補完軸として併走するアプローチです。"
        />
        <div className="mt-12 max-w-4xl mx-auto rounded-2xl border border-slate-200 overflow-hidden bg-white">
          <div className="grid grid-cols-3 bg-slate-900 text-white text-[12px] font-semibold">
            <div className="px-4 py-3"></div>
            <div className="px-4 py-3 border-l border-slate-700">一般 SEO</div>
            <div className="px-4 py-3 border-l border-slate-700 bg-indigo-700">LLMO</div>
          </div>
          {COMPARISON_ROWS.map((r, i) => (
            <div key={r.axis}
              className={`grid grid-cols-3 text-[13px] ${i % 2 === 0 ? "bg-white" : "bg-slate-50"}`}>
              <div className="px-4 py-3 font-semibold text-slate-700">{r.axis}</div>
              <div className="px-4 py-3 border-l border-slate-200 text-slate-600">{r.seo}</div>
              <div className="px-4 py-3 border-l border-slate-200 text-slate-900 font-medium">{r.llmo}</div>
            </div>
          ))}
        </div>
        <p className="mt-6 text-center text-[12px] text-slate-500 max-w-2xl mx-auto leading-relaxed">
          SEO 経由の流入は今後も重要ですが、購買意思決定の入り口がブラウザ検索から AI チャットに移った瞬間、
          自社が「どう認識されているか」が新しい KPI になります。
        </p>
      </div>
    </section>
  );
}

// ===== For Companies ==========================================================

function ForCompanies() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="For Companies"
          title="マーケティング部門 / 広報の新しい KPI"
          sub="SEO の次に来るのは LLMO。AI が顧客の意思決定の入り口になる時代の必須計測ツール。"
        />
        <div className="mt-14 grid md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {[
            { num: "01", title: "現状を数値化", body: "AI が自社をどう認識しているかを 0–100 のスコアで定点観測。経営報告に使える定量データに。" },
            { num: "02", title: "競合との立ち位置", body: "業界トピックでの言及シェアと共起傾向。AI 内で「誰と並んで挙げられているか」が分かります。" },
            { num: "03", title: "改善アクションが明確", body: "Wikipedia 未掲載 / 業界メディア未掲載 など、伸びしろが具体的に。施策に直結する優先度付き。" },
            { num: "04", title: "Web 改善まで一気通貫", body: "JSON-LD 出力で構造化データの実装を自動化。エンジニア工数最小で AI クローラー対応。" },
          ].map(c => (
            <div key={c.num} className="bg-white rounded-xl border border-slate-200 p-6">
              <div className="text-3xl font-extrabold text-indigo-600 tabular-nums">{c.num}</div>
              <h3 className="mt-3 font-bold text-slate-900">{c.title}</h3>
              <p className="mt-2 text-[13px] text-slate-600 leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== Workflow ===============================================================

function Workflow() {
  const steps = [
    { n: "1", t: "クライアント登録", b: "監視対象企業の会社名 / ドメイン / 業種を登録。" },
    { n: "2", t: "オントロジー定義", b: "事実 / 誤認防止を辞書化。Web からの AI 自動抽出も。" },
    { n: "3", t: "計測実行", b: "OpenAI / Claude / Gemini に質問を投げてスコアを採点。" },
    { n: "4", t: "競合比較", b: "シェア・オブ・ボイスで自社の見え方を把握。" },
    { n: "5", t: "外部参照確認", b: "Wikipedia / メディアでの露出状況をクロール。" },
    { n: "6", t: "改善 → 反映", b: "AI 提案を採用、JSON-LD で Web に公開。" },
  ];
  return (
    <section id="workflow" className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="How it works"
          title="導入してから 1 週間でできること"
          sub="毎月の計測 → 改善 → JSON-LD 反映を回す運用イメージ。"
        />
        <div className="mt-12 grid md:grid-cols-3 gap-4">
          {steps.map(s => (
            <div key={s.n} className="rounded-xl bg-white border border-slate-200 p-5 flex gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-900 text-white text-sm font-bold flex items-center justify-center shrink-0">
                {s.n}
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">{s.t}</h3>
                <p className="mt-1 text-[12.5px] text-slate-600 leading-relaxed">{s.b}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== Consulting (Habitus) ==================================================

// 値は habitus.co.jp/llmoapproach の料金体系と同期。変更時はあちらも追従。
const CONSULTING_PLANS = [
  {
    name: "Habitus Logic",
    tagline: "戦略設計と構造化データ実装",
    price: "¥480,000",
    priceNote: "〜 / プロジェクト",
    audience: "社内に Web 担当者がいる企業",
    bullets: [
      "現状分析 + 計測ベースラインの取得",
      "Fact / Not オントロジー設計のワークショップ",
      "構造化データ設計と JSON-LD 初期実装",
      "6 ヶ月チューニング (月次レビュー)",
    ],
    cta: "ハビタスに相談する",
    highlight: false,
  },
  {
    name: "Habitus Web Director",
    tagline: "初期構築〜AI チューニング〜更新まで一括代行",
    price: "¥80,000",
    priceNote: "〜 / 月額",
    audience: "Web 担当者不在 / リソース不足の企業",
    bullets: [
      "Habitus Logic の全工程を代行",
      "日々のサイト更新 / 構造化データ反映",
      "月次レビュー + コンテンツ運用提案",
      "AI 学習サイクルに合わせた継続最適化",
    ],
    cta: "ハビタスに相談する",
    highlight: true,
  },
] as const;

function ConsultingSupport() {
  return (
    <section className="py-20 md:py-24 bg-slate-900 text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto">
          <div className="text-[11.5px] font-semibold text-indigo-300 uppercase tracking-[0.18em]">
            Consulting
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight">
            ツールだけでは、AI に届かない。
          </h2>
          <p className="mt-4 text-slate-300 leading-relaxed">
            LLMO Analytics と組み合わせて、ハビタスの LLMO 専門コンサルが伴走します。
            戦略設計から構造化データ実装、6 ヶ月のチューニングまで、目的に合わせた 2 つのメニュー。
          </p>
        </div>
        <div className="mt-14 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {CONSULTING_PLANS.map(p => (
            <div key={p.name}
              className={`rounded-2xl p-7 ${
                p.highlight
                  ? "bg-white text-slate-900 shadow-2xl"
                  : "bg-slate-800/60 border border-slate-700 text-white"
              }`}>
              <div className={`text-[11.5px] font-semibold uppercase tracking-wider ${
                p.highlight ? "text-indigo-700" : "text-indigo-300"
              }`}>
                {p.name}
              </div>
              <div className={`mt-1 text-[14px] ${p.highlight ? "text-slate-700" : "text-slate-200"}`}>
                {p.tagline}
              </div>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-3xl font-extrabold tabular-nums">{p.price}</span>
                <span className={`text-xs ${p.highlight ? "text-slate-500" : "text-slate-400"}`}>
                  {p.priceNote}
                </span>
              </div>
              <div className={`mt-3 text-[11.5px] inline-block px-2.5 py-1 rounded-full ${
                p.highlight ? "bg-indigo-50 text-indigo-700" : "bg-indigo-900/40 text-indigo-200"
              }`}>
                対象: {p.audience}
              </div>
              <ul className="mt-5 space-y-2.5 text-sm">
                {p.bullets.map(b => (
                  <li key={b} className="flex gap-2">
                    <span className={p.highlight ? "text-indigo-600" : "text-indigo-300"}>✓</span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
              <a href={HABITUS_LLMO_URL} target="_blank" rel="noopener noreferrer"
                className={`mt-7 inline-flex items-center justify-center gap-1 w-full px-4 py-3 rounded-md text-sm font-semibold transition ${
                  p.highlight
                    ? "bg-slate-900 text-white hover:bg-slate-800"
                    : "bg-white text-slate-900 hover:bg-slate-100"
                }`}>
                {p.cta} <ExternalLink size={13} />
              </a>
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-[12px] text-slate-400 max-w-2xl mx-auto leading-relaxed">
          ※ 料金は税別・参考価格です。プロジェクトの規模や対象クライアント数によって個別お見積りいたします。
          詳しくはハビタス公式 ({" "}
          <a href={HABITUS_LLMO_URL} target="_blank" rel="noopener noreferrer"
            className="text-indigo-300 underline hover:text-indigo-200">
            habitus.co.jp/llmoapproach
          </a>{" "}) をご覧ください。
        </p>
      </div>
    </section>
  );
}

// ===== Pricing ================================================================

function Pricing() {
  const features = [
    "クライアント 無制限",
    "ハルシネーション計測 無制限",
    "シェア・オブ・ボイス 無制限",
    "外部参照クロール 無制限",
    "AI 改善提案",
    "Slack / Email アラート",
    "マルチテナント / SSO",
    "代理店アカウント対応",
    "優先サポート",
  ];
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Pricing"
          title="ツール料金 (LLMO Analytics)"
          sub="計測 / 分析プラットフォームの料金です。コンサルティング料金は上記「Consulting」セクションをご覧ください。"
        />
        <div className="mt-12 max-w-md mx-auto">
          <div className="rounded-2xl p-8 bg-slate-900 text-white shadow-2xl">
            <div className="text-sm font-semibold text-indigo-200">Business</div>
            <div className="mt-2">
              <span className="text-3xl font-extrabold">お問い合わせ</span>
            </div>
            <ul className="mt-6 space-y-2.5 text-sm">
              {features.map(f => (
                <li key={f} className="flex gap-2">
                  <span className="text-indigo-300">✓</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <a href="#contact"
              className="mt-8 block text-center px-4 py-3 rounded-md text-sm font-semibold bg-white text-slate-900 hover:bg-slate-100 transition">
              法人プラン相談
            </a>
          </div>
        </div>
        <p className="mt-8 text-center text-[12px] text-slate-500">
          * 計測 1 回あたりの LLM API 利用料 (OpenAI / Claude 等) はお客様契約のキーから直接消費されます。
        </p>
      </div>
    </section>
  );
}

// ===== FAQ ====================================================================

const FAQ_ITEMS: Array<{ q: string; a: React.ReactNode }> = [
  {
    q: "SEO と何が違うのか / どう併用できますか？",
    a: <>
      SEO は検索エンジンでの<strong>露出最大化</strong>が目的、LLMO は AI 回答での<strong>誤認防止と適切なマッチング</strong>が目的です。
      購買意思決定の入り口が AI チャットに移っても、サイトのコンテンツ自体は SEO 経由でも参照されるため、両者は補完関係にあります。
    </>,
  },
  {
    q: "効果が出るまでの期間は？",
    a: <>
      AI 学習サイクルの目安は <strong>3 週間〜3 ヶ月</strong> です。LLMO Analytics で改善前後のスコア差を定量計測し、
      ハビタスのコンサルが約 <strong>6 ヶ月</strong>かけて定着まで伴走します。
    </>,
  },
  {
    q: "どの AI を計測対象にしていますか？",
    a: <>
      ChatGPT (OpenAI)、Claude (Anthropic)、Gemini (Google)、Perplexity に対応しています。
      お客様自身の API キーを設定する形なので、LLM 利用料はそれぞれの契約から消費されます。
    </>,
  },
  {
    q: "オントロジー (Fact / Not) は自社で書くのか、ハビタスが書くのか？",
    a: <>
      どちらでも対応可能です。社内に Web 担当者がいる場合は <strong>Habitus Logic</strong> プランで設計ワークショップを実施し、
      担当者不在の場合は <strong>Habitus Web Director</strong> プランでハビタスが代行します。
    </>,
  },
  {
    q: "LLMO Analytics ツールだけの契約は可能ですか？",
    a: <>
      現在はクローズドベータ期間のため、コンサル + ツールの一体プランでの提供を基本としています。
      ツール単独契約をご希望の場合は、お問い合わせ時にその旨ご相談ください。
    </>,
  },
  {
    q: "既存の Web 制作会社・SEO 代理店と並走できますか？",
    a: <>
      問題ありません。LLMO Analytics は構造化データ (JSON-LD) を出力するだけなので、既存の CMS / 制作フローに組み込むだけで動作します。
      ハビタスのコンサルも、外部パートナーとの分担・連携を前提に進めます。
    </>,
  },
];

function Faq() {
  return (
    <section id="faq" className="py-20 md:py-24 bg-white border-y border-slate-200/70">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="FAQ"
          title="よくあるご質問"
          sub="導入検討時にいただく代表的なご質問をまとめました。"
        />
        <div className="mt-12 max-w-3xl mx-auto space-y-3">
          {FAQ_ITEMS.map((item, i) => (
            <details key={i}
              className="group rounded-xl border border-slate-200 bg-white open:bg-slate-50/50 open:border-indigo-200">
              <summary className="cursor-pointer list-none px-5 py-4 flex items-center justify-between gap-4">
                <span className="text-[14px] font-semibold text-slate-900">{item.q}</span>
                <span className="text-slate-400 group-open:rotate-180 transition-transform shrink-0">▼</span>
              </summary>
              <div className="px-5 pb-5 text-[13.5px] text-slate-600 leading-[1.85]">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== About Habitus ==========================================================

function AboutHabitus() {
  return (
    <section className="py-20 md:py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="text-[11.5px] font-semibold text-indigo-700 uppercase tracking-[0.18em]">
          About
        </div>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          ハビタスについて
        </h2>
        <p className="mt-6 text-[15px] text-slate-600 leading-[1.95]">
          <strong className="text-slate-900">有限会社ハビタス</strong>は、WEB サイトを軸にしたビジネスのあり方を顧客と共に考える専門集団です。
          SEO 中心の集客から AI 時代の情報ガバナンスへ — 業界の転換期を最前線でリードし、
          中小企業の AI 時代における競争力構築を支援しています。
        </p>
        <p className="mt-4 text-[13px] text-slate-500 leading-relaxed">
          LLMO Analytics は、ハビタスの LLMO アプローチを実装するための専用ツールとして開発されました。
        </p>
        <a href={HABITUS_URL} target="_blank" rel="noopener noreferrer"
          className="mt-8 inline-flex items-center justify-center gap-1.5 px-6 py-3 rounded-md bg-white text-slate-900 text-sm font-semibold border border-slate-300 hover:bg-slate-50 hover:border-slate-400 transition">
          ハビタス公式サイトを見る <ExternalLink size={14} />
        </a>
      </div>
    </section>
  );
}

// ===== CTA ====================================================================

function Cta() {
  return (
    <section id="contact" className="py-20 bg-slate-900 text-white">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">AI 内のブランドを、計測する側に。</h2>
        <p className="mt-5 text-slate-300 leading-relaxed">
          法人プランのご相談、代理店パートナーのお問い合わせ、デモのリクエストはこちらから。
          ハビタスの LLMO 専門チームが対応します (通常 1〜2 営業日以内にご返信)。
        </p>
        <div className="mt-10 flex flex-wrap gap-3 justify-center">
          <a href={`mailto:llmo@yotsuyanagi.net?subject=${encodeURIComponent("LLMO Analytics ご相談")}`}
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-white text-slate-900 text-sm font-semibold hover:bg-slate-100">
            メールでお問い合わせ
          </a>
          <a href={HABITUS_LLMO_URL} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 px-6 py-3 rounded-md border border-indigo-400 text-indigo-200 text-sm font-semibold hover:border-indigo-300 hover:bg-slate-800">
            ハビタス公式から相談 <ExternalLink size={13} />
          </a>
          <a href={PORTAL_URL}
            className="inline-flex items-center justify-center px-6 py-3 rounded-md border border-slate-600 hover:border-slate-400 text-sm font-semibold">
            ログイン (既存ユーザー)
          </a>
        </div>
        <p className="mt-6 text-xs text-slate-500">
          llmo@yotsuyanagi.net
        </p>
      </div>
    </section>
  );
}

// ===== Footer =================================================================

function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <LogoMark size={24} />
          <div className="flex flex-col leading-tight">
            <span className="font-semibold text-slate-700 text-sm">LLMO Analytics</span>
            <span className="text-[10px] text-slate-400">by ハビタス</span>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-[12px] text-slate-500">
          <a href="#approach" className="hover:text-slate-900">アプローチ</a>
          <a href="#features" className="hover:text-slate-900">機能</a>
          <a href="#pricing" className="hover:text-slate-900">料金</a>
          <a href="#faq" className="hover:text-slate-900">FAQ</a>
          <a href="#contact" className="hover:text-slate-900">お問い合わせ</a>
          <a href={HABITUS_URL} target="_blank" rel="noopener noreferrer" className="hover:text-slate-900">
            ハビタス公式
          </a>
          <a href={PORTAL_URL} className="hover:text-slate-900">ログイン</a>
        </div>
        <div className="text-[11.5px] text-slate-400">
          © 2026 LLMO Analytics · by 有限会社ハビタス
        </div>
      </div>
    </footer>
  );
}

// ===== Shared bits ============================================================

function SectionHeading({ eyebrow, title, sub }: { eyebrow: string; title: string; sub: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <div className="text-[11.5px] font-semibold text-indigo-700 uppercase tracking-[0.18em]">{eyebrow}</div>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">{title}</h2>
      <p className="mt-4 text-slate-600 leading-relaxed">{sub}</p>
    </div>
  );
}

function BrowserFrame({ host, children }: { host: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg overflow-hidden border border-slate-300 shadow-2xl bg-white">
      <div className="bg-slate-100 px-3 py-2 flex items-center gap-1.5 border-b border-slate-200">
        <span className="w-2.5 h-2.5 rounded-full bg-rose-400"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
        <span className="ml-3 px-2.5 py-0.5 bg-white rounded text-[10px] text-slate-500 font-mono">
          🔒 {host}
        </span>
      </div>
      {children}
    </div>
  );
}
