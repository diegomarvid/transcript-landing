import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BotOff,
  Calendar,
  Check,
  HardDrive,
  Keyboard,
  LifeBuoy,
  Lock,
  SpellCheck,
  Terminal,
  Users,
  Wallet,
  X,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getLatestRelease, ReleaseUnavailableError } from "@/lib/releases";
import { personalLicensePrice } from "@/lib/commerce";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Transcript - Private meeting notes for Mac, no subscription",
  description:
    "Transcript records any call on your Mac, knows who said what in Google Meet, Zoom, Teams, and Webex, and writes the recap with the ChatGPT or Claude you already pay for. Local Whisper, no bot, $50 once.",
  keywords: [
    "private meeting notes",
    "meeting recorder Mac no subscription",
    "AI meeting notes without a bot",
    "speaker names meeting transcript",
    "who said what transcript",
    "Whisper transcription Mac",
    "meeting recaps with ChatGPT",
    "meeting recaps with Claude",
    "Codex meeting summaries",
    "Claude Code meeting summaries",
  ],
});

type Person = {
  id: string;
  name: string;
  color: string;
};

const people: Person[] = [
  { id: "priya", name: "Priya Shah", color: "#7bf0ce" },
  { id: "tom", name: "Tom Becker", color: "#ff8a65" },
  { id: "you", name: "You", color: "#d9ff72" },
  { id: "ana", name: "Ana Ruiz", color: "#9db8ff" },
];

const personById = Object.fromEntries(people.map((p) => [p.id, p])) as Record<
  string,
  Person
>;

const transcriptLines = [
  { who: "priya", generic: "Speaker 2", text: "Annual billing ships first." },
  { who: "you", generic: "Speaker 1", text: "I'll send the new pricing Friday." },
  { who: "ana", generic: "Speaker 3", text: "Copy me, legal needs it." },
];

const pillars = [
  {
    icon: Lock,
    title: "Private",
    body: "Saved on your Mac, transcribed locally.",
    color: "#7bf0ce",
  },
  {
    icon: Wallet,
    title: "No subscription",
    body: `${personalLicensePrice} once. That's it.`,
    color: "#d9ff72",
  },
  {
    icon: Check,
    title: "Your own AI",
    body: "Uses the ChatGPT or Claude you already pay for.",
    color: "#ff8a65",
  },
  {
    icon: Users,
    title: "Knows who's talking",
    body: "Real names in Meet, Zoom, Teams, and Webex.",
    color: "#9db8ff",
  },
];

const comparison = [
  { label: "Price", them: "Every month", us: `${personalLicensePrice} once` },
  { label: "Recordings", them: "Their servers", us: "Your Mac" },
  { label: "In the call", them: "A bot joins", us: "Nothing joins" },
  { label: "AI", them: "Theirs", us: "Your ChatGPT or Claude" },
];

const connectors = [
  { title: "Codex", logo: "/provider-codex.png" },
  { title: "Claude Code", logo: "/provider-claude.png" },
  { title: "Gemini", logo: "/provider-gemini.png" },
  { title: "OpenAI", logo: "/provider-openai.png" },
];

const extras = [
  { icon: Calendar, title: "Meeting nudges", body: "Never miss the start of a call." },
  { icon: LifeBuoy, title: "Nothing gets lost", body: "Keeps recording if your AirPods drop." },
  { icon: Keyboard, title: "Dictation anywhere", body: "Talk, and it types where you are." },
  { icon: SpellCheck, title: "Your glossary", body: "Names and jargon spelled right." },
  { icon: HardDrive, title: "Drive backup", body: "Optional copy to your Google Drive." },
  { icon: Terminal, title: "Agent-ready", body: "Ask Codex or Claude Code about past calls." },
];

const included = [
  "Unlimited recordings",
  "Speaker names in Meet, Zoom, Teams, Webex",
  "Local transcription and dictation",
  "Recaps with your own AI",
];

const faqs = [
  {
    question: "Is there a subscription?",
    answer:
      "No. Transcript is a one-time $50 license for one Mac, after 7 free recordings with everything unlocked. Transcription runs locally, and recaps use the ChatGPT or Claude subscription you already have, so there is nothing else to pay every month.",
  },
  {
    question: "Does my audio leave my Mac?",
    answer:
      "Recordings are saved on your Mac, and with local Whisper the transcript and speaker names are worked out on-device too. When a recap is written, the transcript goes straight from your Mac to the AI you chose. Transcript has no server that processes your meetings.",
  },
  {
    question: "How does it know who is speaking?",
    answer:
      "It combines several signals on your Mac to tell voices apart and match each one to a person in the call. No bot, no browser extension, and no audio uploaded to do it.",
  },
  {
    question: "Which apps get real speaker names?",
    answer:
      "Google Meet, Zoom, Microsoft Teams, and Webex, in their desktop apps or in Google Chrome. Any other call is still recorded and transcribed, with your voice kept apart from everyone else's.",
  },
  {
    question: "Do I need an API key?",
    answer:
      "No. Codex and Claude Code use your ChatGPT or Claude sign-in, and Antigravity needs no key at all. Gemini and OpenAI API keys work too if you prefer them.",
  },
  {
    question: "Does a bot join my meetings?",
    answer:
      "Never. Nothing joins the call or shows up as a participant. Transcript records from your Mac, so it works in any call app.",
  },
];

function FAQPageSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

function delay(ms: number): CSSProperties {
  return { "--delay": `${ms}ms` } as CSSProperties;
}

function Nav() {
  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#11130f]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 text-sm font-semibold">
          <Image
            src="/app-icon-128.png"
            alt="Transcript"
            width={28}
            height={28}
            className="rounded-[7px]"
          />
          Transcript
        </Link>
        <div className="flex items-center gap-4 text-[13px] text-[#b7baad] sm:gap-5">
          <Link
            href="/#pricing"
            className="hidden transition-colors hover:text-white min-[420px]:inline"
          >
            Pricing
          </Link>
          <Link
            href="/#faq"
            className="hidden transition-colors hover:text-white md:inline"
          >
            FAQ
          </Link>
          <Link href="/changelog" className="transition-colors hover:text-white">
            Changes
          </Link>
          <Link
            href="/download"
            className="inline-flex rounded-md border border-[#d9ff72]/25 bg-[#d9ff72]/10 px-3 py-1.5 text-[#ecffae] transition hover:border-[#d9ff72]/50"
          >
            Download
          </Link>
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0d0f0c] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 text-[13px] text-[#8d9286] sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-2.5">
          <Image
            src="/app-icon-128.png"
            alt=""
            width={24}
            height={24}
            className="rounded-md"
          />
          <span>&copy; {new Date().getFullYear()} Transcript.</span>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/support" className="transition-colors hover:text-white">
            Support
          </Link>
          <Link href="/privacy" className="transition-colors hover:text-white">
            Privacy Policy
          </Link>
          <Link href="/changelog" className="transition-colors hover:text-white">
            Changelog
          </Link>
          <Link href="/linux" className="transition-colors hover:text-white">
            Linux CLI
          </Link>
          <Link href="/terms" className="transition-colors hover:text-white">
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}

function Avatar({ id, size = 28, ring = false }: { id: string; size?: number; ring?: boolean }) {
  const person = personById[id];
  return (
    <Image
      src={`/avatars/${id}.jpg`}
      alt={person.name}
      width={size}
      height={size}
      className="shrink-0 rounded-full object-cover"
      style={ring ? { boxShadow: `0 0 0 2px ${person.color}` } : undefined}
    />
  );
}

function Name({ id }: { id: string }) {
  const person = personById[id];
  return (
    <span className="font-semibold" style={{ color: person.color }}>
      {person.name}
    </span>
  );
}

function SpeakingBars({ color }: { color: string }) {
  return (
    <span aria-hidden="true" className="flex h-3 items-end gap-[2px]">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="speaking-bar w-[3px] rounded-full"
          style={{ backgroundColor: color, height: "100%", ...delay(i * 140) }}
        />
      ))}
    </span>
  );
}

function CallScene() {
  const speaking = "priya";

  return (
    <div className="relative min-w-0 pb-4 lg:pb-0 lg:pl-6">
      <div
        className="reveal overflow-hidden rounded-2xl border border-white/12 bg-[#1b1f18] shadow-2xl shadow-black/50"
        style={delay(150)}
      >
        <div className="flex h-10 items-center justify-between gap-3 border-b border-white/10 px-4">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#ff6b55]" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#ffca57]" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#78df78]" />
            <span className="ml-3 truncate text-[12px] text-[#c3c8ba]">
              Pricing review &middot; Google Meet
            </span>
          </div>
          <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#ff6b55]/15 px-2.5 py-1 font-mono text-[10px] text-[#ffb4a6]">
            <span className="rec-dot h-1.5 w-1.5 rounded-full bg-[#ff6b55]" />
            REC 24:31
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 p-2">
          {people.map((person) => {
            const isSpeaking = person.id === speaking;
            return (
              <div
                key={person.id}
                className="relative aspect-[4/3] overflow-hidden rounded-xl bg-[#2a2e26]"
              >
                <Image
                  src={`/avatars/${person.id}-tile.jpg`}
                  alt={person.name}
                  fill
                  sizes="(min-width: 1024px) 280px, 45vw"
                  className="object-cover"
                  priority
                />
                {isSpeaking && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-xl"
                    style={{ boxShadow: `inset 0 0 0 3px ${person.color}` }}
                  />
                )}
                <span className="absolute bottom-2 left-2 flex items-center gap-1.5 rounded-md bg-black/60 px-2 py-1 text-[11px] font-medium text-white backdrop-blur">
                  {isSpeaking && <SpeakingBars color={person.color} />}
                  {person.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div
        className="reveal relative z-10 mx-4 -mt-10 rounded-2xl border border-white/15 bg-[#232820]/95 p-4 shadow-2xl shadow-black/60 backdrop-blur-xl sm:mx-10 lg:absolute lg:-bottom-16 lg:-left-6 lg:mx-0 lg:w-[340px]"
        style={delay(700)}
      >
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9aa093]">
          Transcript
        </p>
        <ul className="space-y-3">
          {transcriptLines.map((line, index) => (
            <li
              key={line.who}
              className="reveal flex items-start gap-2.5 text-[13px] leading-5 text-[#e4e8dc]"
              style={delay(900 + index * 180)}
            >
              <Avatar id={line.who} size={24} />
              <span>
                <Name id={line.who} />
                <span className="block text-[#c3c8ba]">{line.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SpeakerCompare() {
  return (
    <div aria-hidden="true" className="grid gap-3 sm:grid-cols-2">
      <div className="rounded-2xl border border-white/[0.08] bg-[#161914] p-5">
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6f7569]">
          Other transcripts
        </p>
        <ul className="space-y-4">
          {transcriptLines.map((line) => (
            <li key={line.who} className="flex items-start gap-3 text-[14px] leading-5">
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-white/[0.06] text-[12px] text-[#6f7569]">
                ?
              </span>
              <span className="text-[#7d8377]">
                <span className="font-semibold text-[#9aa093]">{line.generic}</span>
                <span className="block">{line.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-2xl border border-[#7bf0ce]/30 bg-[#1b1f18] p-5 shadow-xl shadow-black/30">
        <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7bf0ce]">
          Transcript
        </p>
        <ul className="space-y-4">
          {transcriptLines.map((line) => (
            <li key={line.who} className="flex items-start gap-3 text-[14px] leading-5">
              <Avatar id={line.who} size={32} ring />
              <span className="text-[#e4e8dc]">
                <Name id={line.who} />
                <span className="block text-[#c3c8ba]">{line.text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function RecapCard() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-2xl border border-white/12 bg-[#1b1f18] shadow-2xl shadow-black/40"
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-6 py-4">
        <div className="min-w-0">
          <p className="truncate text-[17px] font-semibold text-[#f5f7ef]">Pricing review</p>
          <p className="mt-0.5 text-[12px] text-[#9aa093]">32 min</p>
        </div>
        <div className="flex -space-x-2">
          {people.map((p) => (
            <span key={p.id} className="rounded-full ring-2 ring-[#1b1f18]">
              <Avatar id={p.id} size={28} />
            </span>
          ))}
        </div>
      </div>
      <div className="grid gap-6 p-6 text-[14px] leading-6 sm:grid-cols-2">
        <section>
          <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9aa093]">
            Decisions
          </h3>
          <ul className="space-y-1.5 text-[#e4e8dc]">
            <li className="flex gap-2">
              <Check className="mt-1 size-4 shrink-0 text-[#d9ff72]" />
              Annual billing ships first
            </li>
            <li className="flex gap-2">
              <Check className="mt-1 size-4 shrink-0 text-[#d9ff72]" />
              Seat discount waits a month
            </li>
          </ul>
        </section>
        <section>
          <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9aa093]">
            Action items
          </h3>
          <ul className="space-y-2 text-[#e4e8dc]">
            <li className="flex items-center gap-2.5">
              <Avatar id="you" size={22} />
              New pricing sheet, Fri
            </li>
            <li className="flex items-center gap-2.5">
              <Avatar id="ana" size={22} />
              Legal review
            </li>
            <li className="flex items-center gap-2.5">
              <Avatar id="tom" size={22} />
              Churn report
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}

function Comparison() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/12 bg-[#1b1f18]">
      <div className="grid grid-cols-[0.8fr_1fr_1fr] border-b border-white/10 text-[11px] font-semibold uppercase tracking-[0.12em]">
        <span className="px-3 py-3 sm:px-5" />
        <span className="px-3 py-3 text-[#7d8377] sm:px-5">Typical notetaker</span>
        <span className="flex items-center gap-2 bg-[#d9ff72]/[0.07] px-3 py-3 text-[#d9ff72] sm:px-5">
          <Image src="/app-icon-128.png" alt="" width={16} height={16} className="rounded" />
          Transcript
        </span>
      </div>
      {comparison.map((row) => (
        <div
          key={row.label}
          className="grid grid-cols-[0.8fr_1fr_1fr] border-b border-white/[0.06] text-[13.5px] last:border-b-0 sm:text-[14px]"
        >
          <span className="px-3 py-4 text-[#9aa093] sm:px-5">{row.label}</span>
          <span className="flex items-center gap-2 px-3 py-4 text-[#7d8377] sm:px-5">
            <X aria-hidden="true" className="hidden size-4 shrink-0 text-[#ff8a65]/70 sm:block" />
            {row.them}
          </span>
          <span className="flex items-center gap-2 bg-[#d9ff72]/[0.07] px-3 py-4 font-medium text-[#f5f7ef] sm:px-5">
            <Check aria-hidden="true" className="hidden size-4 shrink-0 text-[#d9ff72] sm:block" />
            {row.us}
          </span>
        </div>
      ))}
    </div>
  );
}

function SectionLabel({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <p className="mb-4 flex items-center gap-2 text-[13px] font-medium" style={{ color }}>
      <span className="h-px w-6" style={{ backgroundColor: color }} />
      {children}
    </p>
  );
}

const h2 = "text-4xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-5xl";
const accent = "font-display text-[1.1em] font-normal italic tracking-normal";

export { Nav, Footer };

async function getDownloadableRelease() {
  try {
    return await getLatestRelease();
  } catch (error) {
    if (error instanceof ReleaseUnavailableError) {
      return null;
    }

    throw error;
  }
}

export default async function Home() {
  const latestRelease = await getDownloadableRelease();
  const downloadAvailable = latestRelease !== null;
  const downloadHref = downloadAvailable ? "/download" : "#pricing";
  const downloadLabel = downloadAvailable
    ? "Download for macOS"
    : "Licensed download coming soon";

  return (
    <>
      <Nav />
      <main className="bg-[#11130f] pt-14 text-[#f5f7ef]">
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-white/10">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_35%,rgba(123,240,206,0.10),transparent_55%),radial-gradient(ellipse_at_5%_0%,rgba(217,255,114,0.09),transparent_45%)]"
          />
          <div aria-hidden="true" className="absolute inset-x-0 top-0 flex h-1">
            {people.map((p) => (
              <span key={p.id} className="flex-1" style={{ backgroundColor: p.color }} />
            ))}
          </div>

          <div className="relative mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-5 pb-20 pt-14 sm:px-6 sm:pt-20 lg:min-h-[80vh] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10 lg:pb-28 lg:pt-14">
            <div className="relative z-10 flex min-w-0 flex-col items-start">
              <Link
                href="/#speakers"
                className="reveal group mb-7 inline-flex max-w-full items-center gap-2 rounded-full border border-white/12 bg-white/[0.05] py-1 pl-1 pr-3 text-[12.5px] text-[#d7dccf] transition hover:border-[#d9ff72]/35"
              >
                <span className="rounded-full bg-[#d9ff72] px-2 py-0.5 text-[11px] font-semibold text-[#15170f]">
                  New
                </span>
                <span className="truncate">Real speaker names in every call</span>
                <ArrowRight className="size-3.5 shrink-0 transition group-hover:translate-x-0.5" />
              </Link>

              <h1
                className="reveal text-[44px] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[68px]"
                style={delay(60)}
              >
                Private meeting notes.
                <br />
                <span className={`${accent} text-[#d9ff72]`}>No subscription.</span>
              </h1>

              <p
                className="reveal mt-6 max-w-[480px] text-[18px] leading-8 text-[#d0d5c7]"
                style={delay(120)}
              >
                Records any call on your Mac, knows who said what, and writes
                the recap with the AI you already pay for.
              </p>

              <div className="reveal mt-9 w-full sm:w-auto" style={delay(180)}>
                <Link
                  href={downloadHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#d9ff72] px-7 py-4 text-[15px] font-semibold text-[#15170f] shadow-[0_10px_40px_-10px_rgba(217,255,114,0.6)] transition hover:bg-[#ecffae] sm:w-auto"
                >
                  {downloadLabel}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>

              <ul
                className="reveal mt-6 flex flex-wrap gap-x-5 gap-y-2 text-[13.5px] text-[#aeb5a8]"
                style={delay(240)}
              >
                <li className="flex items-center gap-1.5">
                  <Lock aria-hidden="true" className="size-3.5 text-[#7bf0ce]" />
                  Saved on your Mac
                </li>
                <li className="flex items-center gap-1.5">
                  <BotOff aria-hidden="true" className="size-3.5 text-[#ff8a65]" />
                  No bot in the call
                </li>
                <li className="flex items-center gap-1.5">
                  <Wallet aria-hidden="true" className="size-3.5 text-[#d9ff72]" />
                  7 free recordings
                </li>
              </ul>
            </div>

            <CallScene />
          </div>
        </section>

        {/* Pillars */}
        <section className="border-b border-white/10 bg-[#0d0f0c]">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="bg-[#0d0f0c] px-6 py-9">
                  <span
                    className="mb-5 flex size-10 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${pillar.color}1f`, color: pillar.color }}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h2 className="text-[19px] font-semibold text-[#f5f7ef]">{pillar.title}</h2>
                  <p className="mt-1.5 text-[14.5px] leading-6 text-[#aeb5a8]">{pillar.body}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Speaker names */}
        <section id="speakers" className="scroll-mt-14 border-b border-white/10 py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <SectionLabel color="#7bf0ce">Speaker names</SectionLabel>
              <h2 className={h2}>
                Not &ldquo;Speaker&nbsp;2&rdquo;.
                <br />
                <span className={`${accent} text-[#7bf0ce]`}>Priya.</span>
              </h2>
              <p className="mt-6 max-w-sm text-[17px] leading-7 text-[#c3c8ba]">
                Every line with the right name. Google Meet, Zoom, Teams, and Webex.
              </p>
            </div>
            <SpeakerCompare />
          </div>
        </section>

        {/* No subscription */}
        <section id="pricing" className="scroll-mt-14 border-b border-white/10 bg-[#0d0f0c] py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="mb-12 max-w-2xl">
              <SectionLabel color="#d9ff72">No subscription</SectionLabel>
              <h2 className={h2}>
                Pay once. Use the AI{" "}
                <span className={`${accent} text-[#d9ff72]`}>you already have.</span>
              </h2>
            </div>

            <div className="grid gap-5 lg:grid-cols-[1.35fr_1fr] lg:items-stretch">
              <div className="flex flex-col gap-5">
                <Comparison />
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border border-white/10 px-5 py-4">
                  <span className="text-[13px] text-[#9aa093]">Recaps with</span>
                  {connectors.map((c) => (
                    <span
                      key={c.title}
                      className="flex items-center gap-2 text-[14px] font-medium text-[#e4e8dc]"
                    >
                      <Image src={c.logo} alt="" width={20} height={20} className="rounded" />
                      {c.title}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col rounded-2xl border border-[#d9ff72]/30 bg-[linear-gradient(165deg,rgba(217,255,114,0.12),rgba(217,255,114,0.02)_50%,transparent)] p-7 sm:p-8">
                <div className="flex items-end gap-3">
                  <span className="text-7xl font-semibold tracking-[-0.04em] text-[#f5f7ef]">
                    {personalLicensePrice}
                  </span>
                  <span className="pb-2.5 text-[15px] text-[#c3c8ba]">once</span>
                </div>
                <p className="mt-2 text-[14px] text-[#ecffae]">7 free recordings first. No card.</p>
                <ul className="mb-8 mt-7 space-y-3">
                  {included.map((item) => (
                    <li key={item} className="flex gap-3 text-[14.5px] leading-6 text-[#e4e8dc]">
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#d9ff72]" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={downloadHref}
                  className="mt-auto flex items-center justify-center gap-2 rounded-lg bg-[#d9ff72] px-6 py-3.5 text-sm font-semibold text-[#15170f] transition hover:bg-[#ecffae]"
                >
                  {downloadAvailable ? "Try it free" : downloadLabel}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Recap */}
        <section className="border-b border-white/10 py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <SectionLabel color="#ff8a65">The recap</SectionLabel>
              <h2 className={h2}>
                Ready to <span className={`${accent} text-[#ff8a65]`}>forward.</span>
              </h2>
              <p className="mt-6 max-w-sm text-[17px] leading-7 text-[#c3c8ba]">
                Decisions, quotes, and action items, each with its owner.
              </p>
            </div>
            <RecapCard />
          </div>
        </section>

        {/* Extras */}
        <section className="border-b border-white/10 bg-[#0d0f0c] py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <h2 className={`${h2} mb-12`}>And the rest.</h2>
            <div className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
              {extras.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-4 bg-[#11130f] p-6">
                    <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-[#d9ff72]" />
                    <div>
                      <h3 className="text-[16px] font-semibold text-[#f5f7ef]">{item.title}</h3>
                      <p className="mt-1 text-[14px] leading-6 text-[#aeb5a8]">{item.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-14 py-24">
          <FAQPageSchema />
          <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-6 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <SectionLabel color="#d9ff72">FAQ</SectionLabel>
              <h2 className={h2}>Questions.</h2>
              <p className="mt-6 text-[15px] leading-7 text-[#aeb5a8]">
                Something else?{" "}
                <Link href="/support" className="text-[#ecffae] underline underline-offset-2">
                  Write to us
                </Link>
                .
              </p>
            </div>

            <Accordion className="flex flex-col gap-3">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`faq-${index}`}
                  className="rounded-xl border border-white/10 bg-[#171a14] px-5 transition-colors data-open:border-[#d9ff72]/25 data-open:bg-[#1b2016]"
                >
                  <AccordionTrigger className="py-5 text-[15px] font-semibold text-[#f5f7ef] hover:no-underline [&_[data-slot=accordion-trigger-icon]]:text-[#d9ff72]">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="pb-5 pr-7 text-sm leading-7 text-[#aeb5a8]">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Final CTA */}
        <section className="relative overflow-hidden border-t border-white/10 bg-[#0d0f0c] py-24">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(217,255,114,0.14),transparent_60%)]"
          />
          <div className="relative mx-auto flex max-w-3xl flex-col items-center px-5 text-center sm:px-6">
            <div aria-hidden="true" className="mb-8 flex -space-x-3">
              {people.map((p) => (
                <span key={p.id} className="rounded-full ring-4 ring-[#0d0f0c]">
                  <Avatar id={p.id} size={48} />
                </span>
              ))}
            </div>
            <h2 className={h2}>
              Your next meeting,{" "}
              <span className={`${accent} text-[#d9ff72]`}>on your Mac.</span>
            </h2>
            <Link
              href={downloadHref}
              className="mt-9 inline-flex items-center justify-center gap-2 rounded-lg bg-[#d9ff72] px-7 py-4 text-[15px] font-semibold text-[#15170f] shadow-[0_10px_40px_-10px_rgba(217,255,114,0.6)] transition hover:bg-[#ecffae]"
            >
              {downloadLabel}
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
            <p className="mt-4 text-[13px] text-[#8d9286]">
              7 free recordings &middot; then {personalLicensePrice} once &middot; macOS 15.7+
              {latestRelease ? ` · ${latestRelease.tag}` : ""}
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
