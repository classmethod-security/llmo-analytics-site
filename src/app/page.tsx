import Link from "next/link";
import {
  LayoutDashboard, BarChart3, PieChart, Globe, FileText,
  BookOpen, Lightbulb, Code2, Bell, Users, Settings as SettingsIcon,
  ChevronRight,
} from "lucide-react";

const PORTAL_URL = process.env.NEXT_PUBLIC_PORTAL_URL ?? "https://portal.llmo.yotsuyanagi.net";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <Hero />
      <Pillars />
      <Features />
      <DashboardScreens />
      <ForCompanies />
      <Workflow />
      <Pricing />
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
          <span className="font-semibold text-slate-900 text-[15px]">LLMO Analytics</span>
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
            ハルシネーション率、シェア・オブ・ボイス、外部権威性スコアを 1 つのダッシュボードで追跡。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#contact"
              className="inline-flex items-center justify-center px-5 py-3 rounded-md bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 shadow-sm">
              無料相談を申し込む →
            </a>
            <a href="#features"
              className="inline-flex items-center justify-center px-5 py-3 rounded-md border border-slate-300 text-slate-700 text-sm font-semibold hover:bg-slate-50">
              機能を見る ↓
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
    { num: "03", title: "改善する", body: "AI が改善提案を生成、JSON-LD として Web に反映。" },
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

// ===== Pricing ================================================================

function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Pricing"
          title="まずはスモールスタートで"
          sub="本リリース前のクローズドベータ期間中は、法人向けに無料で導入支援を行っています。"
        />
        <div className="mt-12 grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <PricingCard
            name="Starter"
            price="¥0"
            note="クローズドベータ期間中"
            features={[
              "クライアント 1 社",
              "ハルシネーション計測 / 月 100 回",
              "シェア・オブ・ボイス / 月 10 回",
              "外部参照クロール / 月 4 回",
              "オントロジー無制限",
              "JSON-LD 出力",
              "Email サポート",
            ]}
            cta="無料で試す"
            ctaHref="#contact"
          />
          <PricingCard
            highlight
            name="Business"
            price="お問い合わせ"
            note="シート単価 + 計測従量"
            features={[
              "クライアント 無制限",
              "ハルシネーション計測 無制限",
              "シェア・オブ・ボイス 無制限",
              "外部参照クロール 無制限",
              "AI 改善提案",
              "Slack / Email アラート",
              "マルチテナント / SSO",
              "代理店アカウント対応",
              "優先サポート",
            ]}
            cta="法人プラン相談"
            ctaHref="#contact"
          />
        </div>
        <p className="mt-8 text-center text-[12px] text-slate-500">
          * 計測 1 回あたりの LLM API 利用料 (OpenAI / Claude 等) はお客様契約のキーから直接消費されます。
        </p>
      </div>
    </section>
  );
}

function PricingCard({ name, price, note, features, cta, ctaHref, highlight }: {
  name: string; price: string; note: string; features: string[]; cta: string; ctaHref: string; highlight?: boolean;
}) {
  return (
    <div className={highlight
      ? "rounded-2xl p-8 bg-slate-900 text-white shadow-2xl scale-[1.02]"
      : "rounded-2xl p-8 bg-white border border-slate-200"}>
      <div className={`text-sm font-semibold ${highlight ? "text-indigo-200" : "text-slate-500"}`}>{name}</div>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-3xl font-extrabold">{price}</span>
        <span className={`text-xs ${highlight ? "text-indigo-200/80" : "text-slate-500"}`}>{note}</span>
      </div>
      <ul className="mt-6 space-y-2.5 text-sm">
        {features.map(f => (
          <li key={f} className="flex gap-2">
            <span className={highlight ? "text-indigo-300" : "text-indigo-600"}>✓</span>
            <span>{f}</span>
          </li>
        ))}
      </ul>
      <a href={ctaHref}
        className={`mt-8 block text-center px-4 py-3 rounded-md text-sm font-semibold transition ${
          highlight ? "bg-white text-slate-900 hover:bg-slate-100" : "bg-slate-900 text-white hover:bg-slate-800"
        }`}>
        {cta}
      </a>
    </div>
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
          通常 1〜2 営業日以内にご返信いたします。
        </p>
        <div className="mt-10 flex flex-wrap gap-3 justify-center">
          <a href={`mailto:llmo@yotsuyanagi.net?subject=${encodeURIComponent("LLMO Analytics ご相談")}`}
            className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-white text-slate-900 text-sm font-semibold hover:bg-slate-100">
            メールでお問い合わせ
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
          <span className="font-semibold text-slate-700 text-sm">LLMO Analytics</span>
        </div>
        <div className="flex flex-wrap items-center gap-6 text-[12px] text-slate-500">
          <a href="#features" className="hover:text-slate-900">機能</a>
          <a href="#pricing" className="hover:text-slate-900">料金</a>
          <a href="#contact" className="hover:text-slate-900">お問い合わせ</a>
          <a href={PORTAL_URL} className="hover:text-slate-900">ログイン</a>
        </div>
        <div className="text-[11.5px] text-slate-400">
          © 2026 LLMO Analytics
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
