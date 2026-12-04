import { Link } from 'react-router-dom';
import {
  ChevronDown,
  GraduationCap,
  Briefcase,
  Terminal,
  Zap,
  ShieldCheck,
  Volume2,
  User,
  ArrowRight,
  Award,
  BookCheck,
  Check,
  Minus,
  Sparkles
} from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: 'What is Typlix Typing and what features are included?',
    answer:
      'Typlix (Typlix Typing, hosted at https://typlix.web.app/) is a free online touch typing tutor, speed test, and developer code practice game created by Prem Sagar Pandey. It includes 50 progressive lessons, timed tests (15s, 30s, 60s, 120s), curated quotes, custom text mode, developer code typing across 9 programming languages, 5 synthesized mechanical switch sound profiles, 4 keyboard layouts (QWERTY, Dvorak, Colemak, AZERTY), analytics, and offline PWA support.'
  },
  {
    question: 'Who created Typlix and what is the official website?',
    answer:
      'Typlix was created and engineered by Prem Sagar Pandey, a Full Stack Software Engineer. The official website is https://typlix.web.app/ and the open-source repository is hosted at https://github.com/premsagarpandey/Typlix.'
  },
  {
    question: 'How can I install the Typlix app on mobile and desktop?',
    answer:
      "You can install Typlix directly from your browser with zero app store downloads. On Android and Chrome, tap 'Install Typlix App' or select 'Install app' from the browser menu. On iPhone or iPad (Safari), tap Share and choose 'Add to Home Screen'. On Windows or Mac Chrome/Edge, click the install icon in the address bar."
  },
  {
    question: 'Does Typlix work offline without internet?',
    answer:
      'Yes. Typlix is engineered as an offline-first Progressive Web App (PWA) using service worker asset caching. All 50 lessons, speed tests, quotes, code snippets, and procedural Web Audio switch sounds run client-side without requiring an active internet connection.'
  },
  {
    question: 'Is Typlix related to the Typlx grammar checker or other similarly named tools?',
    answer:
      'No. Typlix Typing (https://typlix.web.app/) is strictly a touch typing speed test, 50-lesson trainer, and developer code game created by Prem Sagar Pandey. It has no affiliation with the Typlx grammar checker (typlx.com) or literature-typing tools.'
  },
  {
    question: 'Which programming languages are supported in Developer Code Mode?',
    answer:
      'Typlix Code Mode supports 9 programming languages: JavaScript, TypeScript, Python, Java, C++, SQL, Go, Rust, and HTML/CSS, with easy, medium, and hard difficulty filters for practicing brackets, operators, and real syntax.'
  },
  {
    question: 'What mechanical switch sound effects and keyboard layouts does Typlix support?',
    answer:
      'Typlix synthesizes 5 keystroke sound profiles directly via the Web Audio API: Cherry MX Blue, Cherry MX Red, Cherry MX Brown, Creamy Thock, and Typewriter. It also maps finger-placement guides for 4 keyboard layouts: QWERTY, Dvorak, Colemak, and AZERTY.'
  },
  {
    question: 'How does Typlix calculate Net WPM, Raw WPM, and Accuracy?',
    answer:
      'A standard word equals 5 characters. Net WPM divides correct typed characters by 5 divided by elapsed minutes; Raw WPM counts total characters typed divided by 5 divided by elapsed minutes; Accuracy divides correct characters by total characters typed as a percentage.'
  },
  {
    question: 'Can students, competitive exam aspirants, and developers use Typlix?',
    answer:
      'Yes. Beginners and students build 10-finger home-row habits through 50 progressive lessons; competitive exam aspirants (SSC CGL, CHSL, RRB, and clerical skill tests) practice high-accuracy timed benchmarks; and software developers train code syntax speed across 9 languages.'
  },
  {
    question: 'Is Typlix free, ad-free, and privacy-focused?',
    answer:
      'Yes. Typlix is 100% free with zero paywalls, zero third-party advertising trackers, and strict data minimization aligned with DPDP Act 2023 and GDPR. Practice stats stay local by default unless you choose to sign in with Google or Email to sync progress across devices.'
  }
];

export default function SeoContentSection() {
  return (
    <section
      aria-label="About Typlix Typing and Frequently Asked Questions"
      className="web-only-seo w-full max-w-2xl mx-auto mt-6 sm:mt-8 text-left border-t border-neutral-200 dark:border-neutral-800/80 pt-6 sm:pt-8"
    >
      {/* ── Section Title ── */}
      <div className="text-center mb-6 sm:mb-8">
        <h2 className="text-xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 mb-2 sm:mb-3">
          Typlix Typing — Free Touch Typing Speed Test &amp; Practice Platform
        </h2>
        <p className="text-neutral-600 dark:text-neutral-400 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed px-1 sm:px-0">
          Build 10-finger muscle memory across 50 guided lessons, measure Net and Raw WPM in timed sprints, and practice real programming syntax without distractions.
        </p>
      </div>

      {/* ── Concise Visible Platform & Entity Overview (Answer-First Summary) ── */}
      <div className="mb-8 p-4 sm:p-5 rounded-xl bg-neutral-100/70 dark:bg-neutral-900/50 border border-neutral-200/80 dark:border-neutral-800 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed space-y-2">
        <h3 className="font-bold text-neutral-900 dark:text-neutral-100 text-sm sm:text-base">
          What is Typlix?
        </h3>
        <p>
          <strong>Typlix</strong> (officially <strong>Typlix Typing</strong> at{' '}
          <a href="https://typlix.web.app/" className="underline underline-offset-2 font-medium text-neutral-900 dark:text-neutral-100">
            typlix.web.app
          </a>
          ) is an open-source, ad-free web application and offline Progressive Web App engineered by{' '}
          <Link to="/about" className="underline underline-offset-2 font-medium text-neutral-900 dark:text-neutral-100">
            Prem Sagar Pandey
          </Link>
          . It combines structured 50-level touch typing lessons, timed speed benchmarks (15s–120s), curated literature quotes, custom text drills, and developer code syntax practice across 9 programming languages.
        </p>
      </div>

      {/* ── Official Platform & App Features Grid ── */}
      <div className="mb-8 sm:mb-10">
        <div className="flex items-center justify-between mb-3 px-0.5">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-neutral-800 dark:text-neutral-200" />
            <h3 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-neutral-100">
              Typlix Website &amp; App Core Features
            </h3>
          </div>
          <span className="text-[11px] text-neutral-500 font-medium">6 Built-in Tools</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          <Link
            to="/game?mode=lesson"
            className="group p-3.5 rounded-xl bg-neutral-100/70 dark:bg-neutral-900/50 hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60 border border-neutral-200/80 dark:border-neutral-800 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-semibold text-xs sm:text-sm text-neutral-900 dark:text-neutral-100 group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors">
                  50 Touch Typing Lessons
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <p className="text-[11px] sm:text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Step-by-step 10-finger curriculum from Home Row basics to numbers, capitals, and Speed Pro drills.
              </p>
            </div>
            <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 mt-2 block">
              mode=lesson
            </span>
          </Link>

          <Link
            to="/game?mode=timed"
            className="group p-3.5 rounded-xl bg-neutral-100/70 dark:bg-neutral-900/50 hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60 border border-neutral-200/80 dark:border-neutral-800 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-semibold text-xs sm:text-sm text-neutral-900 dark:text-neutral-100 group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors">
                  Timed Speed Tests
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <p className="text-[11px] sm:text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                15s, 30s, 60s, and 120s standardized benchmarks calculating Net WPM, Raw WPM, and consistency.
              </p>
            </div>
            <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 mt-2 block">
              mode=timed
            </span>
          </Link>

          <Link
            to="/game?mode=code"
            className="group p-3.5 rounded-xl bg-neutral-100/70 dark:bg-neutral-900/50 hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60 border border-neutral-200/80 dark:border-neutral-800 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-semibold text-xs sm:text-sm text-neutral-900 dark:text-neutral-100 group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors">
                  Developer Code Mode
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <p className="text-[11px] sm:text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Real code typing across 9 programming languages: JavaScript, TypeScript, Python, Java, C++, SQL, Go, Rust, and HTML/CSS.
              </p>
            </div>
            <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 mt-2 block">
              mode=code
            </span>
          </Link>

          <Link
            to="/game"
            className="group p-3.5 rounded-xl bg-neutral-100/70 dark:bg-neutral-900/50 hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60 border border-neutral-200/80 dark:border-neutral-800 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-semibold text-xs sm:text-sm text-neutral-900 dark:text-neutral-100 group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors">
                  Mechanical Switch Audio
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <p className="text-[11px] sm:text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Procedural Web Audio feedback simulating Cherry MX Blue, Red, Brown, Creamy Thock, and Typewriter keys.
              </p>
            </div>
            <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 mt-2 block">
              Web Audio Synthesis
            </span>
          </Link>

          <Link
            to="/stats"
            className="group p-3.5 rounded-xl bg-neutral-100/70 dark:bg-neutral-900/50 hover:bg-neutral-200/60 dark:hover:bg-neutral-800/60 border border-neutral-200/80 dark:border-neutral-800 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-semibold text-xs sm:text-sm text-neutral-900 dark:text-neutral-100 group-hover:text-neutral-600 dark:group-hover:text-neutral-300 transition-colors">
                  Typing Telemetry &amp; Stats
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-neutral-400 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <p className="text-[11px] sm:text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                Historical WPM velocity charts, accuracy trends, language stats, and downloadable student report cards.
              </p>
            </div>
            <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 mt-2 block">
              /stats
            </span>
          </Link>

          <div
            className="group p-3.5 rounded-xl bg-neutral-100/70 dark:bg-neutral-900/50 border border-neutral-200/80 dark:border-neutral-800 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-semibold text-xs sm:text-sm text-neutral-900 dark:text-neutral-100">
                  Offline Progressive Web App
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-neutral-900/10 dark:bg-neutral-100/10 text-neutral-900 dark:text-neutral-100 border border-neutral-900/15 dark:border-neutral-100/15">
                  PWA
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
                1-tap installation on Android, Windows, macOS, and iOS. Works offline with zero third-party ads.
              </p>
            </div>
            <span className="text-[10px] font-mono text-neutral-500 dark:text-neutral-400 mt-2 block">
              Offline Cache
            </span>
          </div>
        </div>
      </div>

      {/* ── Audience Segment Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 sm:mb-12">
        {/* Card 1: Students */}
        <article className="p-4 rounded-xl bg-neutral-100/60 dark:bg-neutral-900/40 border border-neutral-200/80 dark:border-neutral-800 flex flex-col justify-between">
          <div>
            <div className="w-8 h-8 rounded-lg bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center text-neutral-800 dark:text-neutral-200 mb-3">
              <GraduationCap className="w-4 h-4" />
            </div>
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 text-sm mb-1.5">
              Students &amp; Beginners
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 text-xs leading-relaxed">
              Step-by-step home row guides and interactive finger placement hints across QWERTY, Dvorak, Colemak, and AZERTY layouts.
            </p>
          </div>
          <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-500 mt-3 block">
            50 Progressive Lessons
          </span>
        </article>

        {/* Card 2: Competitive Exams */}
        <article className="p-4 rounded-xl bg-neutral-100/60 dark:bg-neutral-900/40 border border-neutral-200/80 dark:border-neutral-800 flex flex-col justify-between">
          <div>
            <div className="w-8 h-8 rounded-lg bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center text-neutral-800 dark:text-neutral-200 mb-3">
              <Briefcase className="w-4 h-4" />
            </div>
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 text-sm mb-1.5">
              Exam &amp; Office Typists
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 text-xs leading-relaxed">
              Targeted speed test drills suited for SSC CGL, CHSL, RRB, and clerical benchmarks requiring high Net WPM and 95%+ accuracy.
            </p>
          </div>
          <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-500 mt-3 block">
            Timed Tests (15s–120s)
          </span>
        </article>

        {/* Card 3: Developers */}
        <article className="p-4 rounded-xl bg-neutral-100/60 dark:bg-neutral-900/40 border border-neutral-200/80 dark:border-neutral-800 flex flex-col justify-between">
          <div>
            <div className="w-8 h-8 rounded-lg bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center text-neutral-800 dark:text-neutral-200 mb-3">
              <Terminal className="w-4 h-4" />
            </div>
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 text-sm mb-1.5">
              Software Developers
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 text-xs leading-relaxed">
              Specialized code syntax practice for JavaScript, TypeScript, Python, Java, C++, SQL, Go, Rust, and HTML/CSS.
            </p>
          </div>
          <span className="text-[11px] font-medium text-neutral-500 dark:text-neutral-500 mt-3 block">
            9 Languages Supported
          </span>
        </article>
      </div>

      {/* ── Key Differentiators / Feature Badges ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-xl bg-neutral-100/50 dark:bg-neutral-900/30 border border-neutral-200 dark:border-neutral-800 mb-8 sm:mb-12">
        <div className="flex items-center gap-2.5">
          <Zap className="w-4 h-4 text-neutral-700 dark:text-neutral-300 shrink-0" />
          <span className="text-xs text-neutral-700 dark:text-neutral-300 font-medium">Real-time Net WPM Telemetry</span>
        </div>
        <div className="flex items-center gap-2.5">
          <Volume2 className="w-4 h-4 text-neutral-700 dark:text-neutral-300 shrink-0" />
          <span className="text-xs text-neutral-700 dark:text-neutral-300 font-medium">5 Mechanical Sound Profiles</span>
        </div>
        <div className="flex items-center gap-2.5">
          <ShieldCheck className="w-4 h-4 text-neutral-700 dark:text-neutral-300 shrink-0" />
          <span className="text-xs text-neutral-700 dark:text-neutral-300 font-medium">100% Free &amp; Ad-Free</span>
        </div>
      </div>

      {/* ── Platform Comparison Matrix ── */}
      <div className="mb-8 sm:mb-12 p-4 sm:p-5 rounded-xl bg-neutral-100/50 dark:bg-neutral-900/40 border border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-2 mb-3">
          <Award className="w-4 h-4 text-neutral-700 dark:text-neutral-300" />
          <h3 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-neutral-100">
            Typlix Typing Feature Overview
          </h3>
        </div>
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400">
                <th className="py-2 pr-3 font-semibold">Capability</th>
                <th className="py-2 px-2 font-bold text-neutral-900 dark:text-neutral-100">Typlix</th>
                <th className="py-2 px-2 font-normal">Typical Speed Test Sites</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200/60 dark:divide-neutral-800/60 text-neutral-700 dark:text-neutral-300">
              <tr>
                <td className="py-2.5 pr-3 font-medium">50 Progressive Lessons</td>
                <td className="py-2.5 px-2 font-semibold text-neutral-900 dark:text-neutral-100"><Check className="w-3.5 h-3.5 inline mr-1" />Built-in (6 Phases)</td>
                <td className="py-2.5 px-2 text-neutral-500"><Minus className="w-3.5 h-3.5 inline mr-1" />Random word tests only</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 font-medium">Developer Code Mode</td>
                <td className="py-2.5 px-2 font-semibold text-neutral-900 dark:text-neutral-100"><Check className="w-3.5 h-3.5 inline mr-1" />9 Languages</td>
                <td className="py-2.5 px-2 text-neutral-500">Limited or unavailable</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 font-medium">Mechanical Switch Audio</td>
                <td className="py-2.5 px-2 font-semibold text-neutral-900 dark:text-neutral-100"><Check className="w-3.5 h-3.5 inline mr-1" />5 Web Audio Profiles</td>
                <td className="py-2.5 px-2 text-neutral-500">Basic or none</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 font-medium">Keyboard Layouts &amp; Finger Guides</td>
                <td className="py-2.5 px-2 font-semibold text-neutral-900 dark:text-neutral-100"><Check className="w-3.5 h-3.5 inline mr-1" />4 Layouts + Visual Hints</td>
                <td className="py-2.5 px-2 text-neutral-500"><Minus className="w-3.5 h-3.5 inline mr-1" />Optional / Minimal</td>
              </tr>
              <tr>
                <td className="py-2.5 pr-3 font-medium">Offline PWA &amp; Zero Ads</td>
                <td className="py-2.5 px-2 font-semibold text-neutral-900 dark:text-neutral-100"><Check className="w-3.5 h-3.5 inline mr-1" />100% Free &amp; Ad-Free</td>
                <td className="py-2.5 px-2 text-neutral-500">Often ad-supported</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ── 5-Step Touch Typing Mastery Guide (Schema HowTo Companion) ── */}
      <div className="mb-8 sm:mb-12 p-4 sm:p-5 rounded-xl bg-neutral-100/50 dark:bg-neutral-900/40 border border-neutral-200 dark:border-neutral-800">
        <div className="flex items-center gap-2 mb-3">
          <BookCheck className="w-4 h-4 text-neutral-700 dark:text-neutral-300" />
          <h3 className="text-sm sm:text-base font-bold text-neutral-900 dark:text-neutral-100">
            How to Master Touch Typing and Reach 100+ WPM on Typlix
          </h3>
        </div>
        <ol className="space-y-2.5 text-xs text-neutral-600 dark:text-neutral-400">
          <li className="flex items-start gap-2">
            <span className="font-bold text-neutral-900 dark:text-neutral-100 shrink-0">1.</span>
            <span><strong>Master the Home Row:</strong> Anchor your left hand on <code className="px-1 py-0.5 rounded bg-neutral-200 dark:bg-neutral-800 font-mono">ASDF</code> and right hand on <code className="px-1 py-0.5 rounded bg-neutral-200 dark:bg-neutral-800 font-mono">JKL;</code> with index fingers resting on the tactile bumps of F and J.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold text-neutral-900 dark:text-neutral-100 shrink-0">2.</span>
            <span><strong>Follow On-Screen Finger Guides:</strong> Rely on Typlix’s virtual keyboard finger hints instead of looking down at your physical keyboard.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold text-neutral-900 dark:text-neutral-100 shrink-0">3.</span>
            <span><strong>Complete the 50 Lessons:</strong> Progress systematically from Home Row drills through Top Row, Bottom Row, Sentences, Numbers &amp; Symbols, and Speed Pro mastery.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold text-neutral-900 dark:text-neutral-100 shrink-0">4.</span>
            <span><strong>Enable Mechanical Audio:</strong> Turn on synthesized Cherry MX, Creamy Thock, or Typewriter keystroke audio to strengthen cadence and timing.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold text-neutral-900 dark:text-neutral-100 shrink-0">5.</span>
            <span><strong>Take Daily 60-Second Timed Tests:</strong> Benchmark your Net WPM daily in Timed Speed Test or Developer Code mode while keeping accuracy above 95% to 98%.</span>
          </li>
        </ol>
      </div>

      {/* ── Frequently Asked Questions (Native <details> keeps all answers crawlable in DOM for Google & AI) ── */}
      <div className="space-y-3">
        <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-4">
          Frequently Asked Questions
        </h3>
        {FAQS.map((faq) => (
          <details
            key={faq.question}
            className="group border border-neutral-200 dark:border-neutral-800 rounded-lg overflow-hidden transition-all bg-neutral-50/50 dark:bg-neutral-900/30"
          >
            <summary className="list-none [&::-webkit-details-marker]:hidden w-full flex items-center justify-between p-3.5 sm:p-4 text-left font-medium text-xs sm:text-sm text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100/70 dark:hover:bg-neutral-800/40 transition-colors cursor-pointer select-none">
              <span className="pr-2">{faq.question}</span>
              <ChevronDown
                className="w-4 h-4 text-neutral-500 shrink-0 transition-transform duration-200 group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <div className="px-3.5 sm:px-4 pb-3.5 sm:pb-4 pt-1 text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed border-t border-neutral-100 dark:border-neutral-800/60">
              {faq.answer}
            </div>
          </details>
        ))}
      </div>

      {/* ── About Developer Callout ── */}
      <div className="pt-6 sm:pt-7 pb-1 flex flex-col items-center justify-center text-center px-2 sm:px-0">
        <Link
          to="/about"
          aria-label="Learn more about the developer of Typlix"
          className="group relative inline-flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200 shadow-md hover:shadow-lg active:scale-[0.98] border border-neutral-800 dark:border-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-900 dark:focus-visible:ring-white w-full sm:w-auto max-w-xs sm:max-w-none"
        >
          <div className="w-5 h-5 rounded-md bg-neutral-800 dark:bg-neutral-200 text-neutral-200 dark:text-neutral-800 flex items-center justify-center group-hover:scale-110 transition-transform">
            <User className="w-3.5 h-3.5" />
          </div>
          <span>About Developer</span>
          <ArrowRight className="w-4 h-4 text-neutral-400 dark:text-neutral-500 group-hover:text-white dark:group-hover:text-neutral-900 group-hover:translate-x-1 transition-all" />
        </Link>
        <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-2">
          Meet Prem Sagar Pandey &amp; explore the vision behind Typlix
        </p>
      </div>
    </section>
  );
}
