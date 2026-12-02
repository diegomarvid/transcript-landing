import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  AudioLines,
  Calendar,
  Check,
  Clock,
  Keyboard,
  LifeBuoy,
  Mic,
  ShieldCheck,
  Users,
  Video,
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
  title: "Transcript - Meeting notes that know who said what, private on your Mac",
  description:
    "Transcript records any call on your Mac, puts real names on every line from Google Meet, Zoom, Teams, and Webex, and turns the meeting into a recap with decisions and owners. No bot joins. Local Whisper. Your own AI.",
  keywords: [
    "speaker identification",
    "who said what meeting transcript",
    "speaker names Google Meet transcript",
    "Zoom transcript with speaker names",
    "Teams meeting transcription Mac",
    "meeting recaps",
    "AI meeting notes without a bot",
    "Mac meeting recorder",
    "Whisper transcription",
    "private meeting transcription",
  ],
});

type Speaker = {
  id: string;
  name: string;
  initials: string;
  color: string;
};

const speakers: Speaker[] = [
  { id: "priya", name: "Priya Shah", initials: "PS", color: "#7bf0ce" },
  { id: "tom", name: "Tom Becker", initials: "TB", color: "#ff8a65" },
  { id: "you", name: "You", initials: "You", color: "#d9ff72" },
  { id: "ana", name: "Ana Ruiz", initials: "AR", color: "#7ea6ff" },
];

const speakerById = Object.fromEntries(speakers.map((s) => [s.id, s])) as Record<
  string,
  Speaker
>;

// Where each person talks on the hero's call timeline, as [start%, end%].
const speakerTimeline: Record<string, [number, number][]> = {
  priya: [
    [3, 17],
    [41, 52],
    [74, 80],
  ],
  tom: [
    [18, 31],
    [53, 60],
  ],
  you: [
    [32, 40],
    [61, 73],
    [81, 86],
  ],
  ana: [
    [9, 12],
    [87, 95],
  ],
};

const callLines = [
  {
    time: "12:04",
    who: "priya",
    generic: "Speaker 2",
    text: "If annual billing ships first, finance can close the quarter on it.",
  },
  {
    time: "12:11",
    who: "tom",
    generic: "Speaker 3",
    text: "Then let's hold the seat discount until we see churn.",
  },
  {
    time: "12:19",
    who: "you",
    generic: "Speaker 1",
    text: "Agreed. I'll send the revised pricing sheet by Friday.",
  },
  {
    time: "12:26",
    who: "ana",
    generic: "Speaker 4",
    text: "Copy me on it. Legal needs to see the new terms.",
  },
];

const callApps = ["Google Meet", "Zoom", "Microsoft Teams", "Webex"];

const speakerPoints = [
  {
    icon: Users,
    title: "Real names, right from the call",
    body: "Zoom, Google Meet, Microsoft Teams, and Webex, in the desktop app or in Chrome. Every line gets the person who said it, in 1-on-1s and group calls alike.",
  },
  {
    icon: Mic,
    title: "Your words are always yours",
    body: "Your voice is kept apart from everyone else's in any call app, even a Slack huddle or a FaceTime call, so nothing you said lands on someone else.",
  },
  {
    icon: ShieldCheck,
    title: "Worked out on your Mac",
    body: "Voices are told apart on-device. No bot joins the call, nothing is added to your browser, and no audio is uploaded to do it.",
  },
  {
    icon: Calendar,
    title: "Full names from the invite",
    body: "Connect Google Calendar and first names become full names, matched to the people on the meetings you accepted.",
  },
];

const connectors = [
  {
    title: "Codex",
    desc: "Sign in with ChatGPT. Strong structure and follow-up extraction.",
    logo: "/provider-codex.png",
    logoAlt: "Codex",
    accent: "border-[#7ea6ff]/25 bg-[#7ea6ff]/10",
  },
  {
    title: "Claude Code",
    desc: "Uses your Claude subscription. Long-form synthesis and nuanced notes.",
    logo: "/provider-claude.png",
    logoAlt: "Claude",
    accent: "border-[#d97757]/25 bg-[#d97757]/10",
  },
  {
    title: "Gemini",
    desc: "Your Gemini key, or Antigravity with no API key at all.",
    logo: "/provider-gemini.png",
    logoAlt: "Gemini",
    accent: "border-[#7bf0ce]/25 bg-[#7bf0ce]/10",
  },
  {
    title: "OpenAI",
    desc: "Bring an API key when you want direct model calls.",
    logo: "/provider-openai.png",
    logoAlt: "OpenAI",
    accent: "border-white/15 bg-white/10",
  },
];

const privacyPoints = [
  "Recordings live in a folder on your Mac, not on our servers.",
  "Whisper transcribes on-device. No per-minute transcription bill.",
  "Recaps go straight from your Mac to the AI you pick. Nothing sits in between.",
  "One glossary keeps names, products, and jargon spelled right.",
];

const overlayAlerts = [
  {
    label: "Meeting started",
    title: "Weekly product sync",
    detail: "You have not joined yet",
    icon: Video,
    accent: "text-[#7bf0ce]",
    iconBg: "bg-[#7bf0ce]/12 border-[#7bf0ce]/25",
    actions: ["Skip meeting", "Later", "Join"],
    primaryAction: "Join",
  },
  {
    label: "Meeting starting",
    title: "Customer check-in",
    detail: "Starts in 4 minutes",
    icon: Calendar,
    accent: "text-[#f4c95d]",
    iconBg: "bg-[#f4c95d]/12 border-[#f4c95d]/25",
    actions: ["Skip meeting", "Later", "Join"],
    primaryAction: "Join",
  },
  {
    label: "Call audio detected",
    title: "Start recording?",
    detail: "Mic and system audio are active",
    icon: Mic,
    accent: "text-[#ff8a65]",
    iconBg: "bg-[#ff8a65]/12 border-[#ff8a65]/25",
    actions: ["Skip", "Later", "Record"],
    primaryAction: "Record",
  },
];

const included = [
  "Unlimited recordings on one Mac",
  "Real speaker names in Meet, Zoom, Teams, and Webex",
  "Local Whisper transcription and dictation",
  "Recaps with Codex, Claude Code, Gemini, or OpenAI",
  "Calendar overlays, Google Drive backup, and the CLI",
];

const faqs = [
  {
    question: "How does Transcript know who is speaking?",
    answer:
      "Transcript combines several signals on your Mac to tell voices apart and match each one to a person in the call. No bot joins the meeting, nothing is installed in your browser, and no audio leaves your Mac to do it. The result is a transcript and a recap with real names, and action items with real owners.",
  },
  {
    question: "Which call apps get real speaker names?",
    answer:
      "Google Meet, Zoom, Microsoft Teams, and Webex, in their desktop apps or in Google Chrome. Every other call (Slack huddles, FaceTime, browser calls, anything your Mac can play) is still recorded and transcribed, with your own voice kept apart from everyone else's.",
  },
  {
    question: "How much does Transcript cost?",
    answer:
      "A one-time $50 license for one Mac. Every Mac starts with 7 free recordings with everything unlocked: download the app and it works, no card and no account. After that, the core flow can cost nothing extra if you already pay for Claude or ChatGPT: Whisper runs locally, and recaps can use Claude Code or Codex through the subscription you already have instead of another monthly notes subscription.",
  },
  {
    question: "Do I need an API key?",
    answer:
      "No. Codex and Claude Code use your existing ChatGPT or Claude sign-in, and Antigravity writes recaps with no key at all. If you prefer direct model calls through Gemini or OpenAI, paste your own API key and that usage stays on your account.",
  },
  {
    question: "Does my meeting audio stay private?",
    answer:
      "Recordings are saved locally on your Mac, Whisper transcription runs on-device, and telling speakers apart happens on-device too. When you generate a recap, the transcript goes directly from your Mac to the AI provider you chose. Transcript does not run a backend that processes your meetings.",
  },
  {
    question: "What do I get after a meeting?",
    answer:
      "The recording, a transcript with names on every line, and a recap with topics, key quotes, decisions, and action items with owners. Sessions are named after what was discussed, linked to the calendar event, tagged, and optionally backed up to Google Drive.",
  },
  {
    question: "What if my microphone or AirPods drop mid-call?",
    answer:
      "Transcript keeps recording the other side of the call, tries to bring your microphone back, switches to the Mac's own microphone when a headset keeps dropping, and alerts you right away. If the Mac crashes or the app is force-quit, the recording is recovered the next time it opens.",
  },
  {
    question: "Can I use it without a meeting bot?",
    answer:
      "Yes, that is the only way it works. Nothing joins the meeting, asks the host for permission, or shows up as an extra participant. Transcript records from your Mac, which is why it works across call apps without extensions or per-platform setup.",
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
            href="/#speakers"
            className="hidden transition-colors hover:text-white md:inline"
          >
            Speaker names
          </Link>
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

function SpeakerName({ id, className = "" }: { id: string; className?: string }) {
  const speaker = speakerById[id];
  return (
    <span className={`font-semibold ${className}`} style={{ color: speaker.color }}>
      {speaker.name}
    </span>
  );
}

function CallScene() {
  const activeSpeaker = "ana";

  return (
    <div aria-hidden="true" className="relative min-w-0 lg:pl-4">
      <div
        className="reveal relative overflow-hidden rounded-xl border border-white/10 bg-[#161914] shadow-2xl shadow-black/50"
        style={delay(150)}
      >
        <div className="flex h-10 items-center justify-between gap-3 border-b border-white/10 bg-black/20 px-4">
          <div className="flex min-w-0 items-center gap-2">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#ff6b55]" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#ffca57]" />
            <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#78df78]" />
            <span className="ml-3 truncate text-[12px] text-[#aeb5a8]">
              Pricing review with Northwind
            </span>
          </div>
          <span className="flex shrink-0 items-center gap-1.5 rounded-full border border-[#ff6b55]/30 bg-[#ff6b55]/10 px-2.5 py-1 font-mono text-[10px] text-[#ffb4a6]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#ff6b55]" />
            REC 24:31
          </span>
        </div>

        <div className="p-4 sm:p-5 sm:pb-20">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex -space-x-1.5">
              {speakers.map((speaker) => (
                <span
                  key={speaker.id}
                  className={`flex h-8 min-w-8 items-center justify-center rounded-full border-2 border-[#161914] px-1.5 text-[10px] font-semibold ${
                    speaker.id === activeSpeaker ? "speaking-ring" : ""
                  }`}
                  style={
                    {
                      backgroundColor: speaker.color,
                      color: "#11130f",
                      "--ring-color": speaker.color,
                    } as CSSProperties
                  }
                >
                  {speaker.initials}
                </span>
              ))}
            </div>
            <span className="rounded-md border border-white/10 bg-black/25 px-2.5 py-1 text-[11px] text-[#aeb5a8]">
              Google Meet &middot; 4 people
            </span>
          </div>

          <div className="mb-4 space-y-2 rounded-lg border border-white/[0.07] bg-black/20 p-3">
            {speakers.map((speaker, row) => (
              <div key={speaker.id} className="flex items-center gap-3">
                <span
                  className="w-[68px] shrink-0 truncate text-[11px] font-medium"
                  style={{ color: speaker.color }}
                >
                  {speaker.name.split(" ")[0]}
                </span>
                <div className="relative h-2 flex-1 rounded-full bg-white/[0.05]">
                  {speakerTimeline[speaker.id].map(([start, end], index) => (
                    <span
                      key={start}
                      className="bar-grow absolute inset-y-0 rounded-full"
                      style={{
                        left: `${start}%`,
                        width: `${end - start}%`,
                        backgroundColor: speaker.color,
                        ...delay(400 + row * 90 + index * 120),
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            {callLines.map((line, index) => (
              <div
                key={line.time}
                className="reveal grid grid-cols-[42px_1fr] gap-3 text-[13px] leading-5"
                style={delay(900 + index * 160)}
              >
                <span className="pt-px font-mono text-[11px] text-[#6f7569]">
                  {line.time}
                </span>
                <p className="text-[#d7dccf]">
                  <SpeakerName id={line.who} />
                  <span className="text-[#6f7569]">: </span>
                  {line.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        className="reveal relative z-10 mx-3 -mt-3 rounded-xl border border-[#d9ff72]/20 bg-[#1b1f17]/95 p-4 shadow-2xl shadow-black/60 backdrop-blur sm:absolute sm:-bottom-[110px] sm:right-[-12px] sm:mx-0 sm:mt-0 sm:w-[300px]"
        style={delay(1700)}
      >
        <p className="mb-3 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d9ff72]">
          Recap &middot; Action items
          <span className="font-mono font-normal normal-case tracking-normal text-[#6f7569]">
            auto
          </span>
        </p>
        <ul className="space-y-2.5 text-[12.5px] leading-5 text-[#d7dccf]">
          <li className="flex gap-2">
            <Check className="mt-0.5 size-3.5 shrink-0 text-[#d9ff72]" />
            <span>
              <SpeakerName id="you" /> sends the revised pricing sheet by Friday
            </span>
          </li>
          <li className="flex gap-2">
            <Check className="mt-0.5 size-3.5 shrink-0 text-[#7ea6ff]" />
            <span>
              <SpeakerName id="ana" /> reviews the new terms with legal
            </span>
          </li>
          <li className="flex gap-2">
            <Check className="mt-0.5 size-3.5 shrink-0 text-[#7bf0ce]" />
            <span>
              Decision: annual billing ships first (<SpeakerName id="priya" />)
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}

function BeforeAfter() {
  return (
    <div aria-hidden="true" className="grid gap-3 sm:grid-cols-2">
      <div className="rounded-xl border border-white/[0.07] bg-[#141612] p-4 sm:p-5">
        <p className="mb-4 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6f7569]">
          Typical transcript
          <span className="rounded border border-white/10 px-1.5 py-0.5 font-mono font-normal normal-case tracking-normal">
            ?
          </span>
        </p>
        <div className="space-y-3">
          {callLines.map((line) => (
            <p key={line.time} className="text-[13px] leading-5 text-[#7d8377]">
              <span className="font-semibold text-[#9aa093]">{line.generic}</span>
              <span>: </span>
              {line.text}
            </p>
          ))}
        </div>
      </div>
      <div className="relative rounded-xl border border-[#d9ff72]/25 bg-[#181c15] p-4 shadow-xl shadow-black/30 sm:p-5">
        <p className="mb-4 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-[#d9ff72]">
          Transcript
          <span className="flex items-center gap-1 rounded border border-[#d9ff72]/25 bg-[#d9ff72]/10 px-1.5 py-0.5 font-mono font-normal normal-case tracking-normal text-[#ecffae]">
            <Check className="size-3" /> names
          </span>
        </p>
        <div className="space-y-3">
          {callLines.map((line) => (
            <p key={line.time} className="text-[13px] leading-5 text-[#d7dccf]">
              <SpeakerName id={line.who} />
              <span className="text-[#6f7569]">: </span>
              {line.text}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

function RecapCard() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-xl border border-white/10 bg-[#161914] shadow-2xl shadow-black/40"
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-black/20 px-5 py-3">
        <div>
          <p className="text-[11px] text-[#8d9286]">Recap &middot; 32 min &middot; 4 people</p>
          <p className="mt-0.5 text-base font-semibold text-[#f5f7ef]">
            Pricing review with Northwind
          </p>
        </div>
        <span className="rounded-md border border-[#d9ff72]/20 px-2.5 py-1 font-mono text-[11px] text-[#ecffae]">
          Whisper + Claude Code
        </span>
      </div>
      <div className="grid gap-5 p-5 text-[13px] leading-6 text-[#c7cdbf] sm:grid-cols-2">
        <section>
          <h3 className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8d9286]">
            Decisions
          </h3>
          <ul className="list-disc space-y-1 pl-4 marker:text-[#d9ff72]">
            <li>Annual billing ships before the seat discount.</li>
            <li>Discount waits for next month&rsquo;s churn numbers.</li>
          </ul>
        </section>
        <section>
          <h3 className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8d9286]">
            Action items
          </h3>
          <ol className="list-decimal space-y-1 pl-4 marker:text-[#d9ff72]">
            <li>
              <SpeakerName id="you" />: revised pricing sheet, Friday.
            </li>
            <li>
              <SpeakerName id="ana" />: legal review of new terms.
            </li>
            <li>
              <SpeakerName id="tom" />: churn report before the next call.
            </li>
          </ol>
        </section>
        <section className="sm:col-span-2">
          <h3 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8d9286]">
            Key quotes
          </h3>
          <blockquote className="border-l-2 border-[#7bf0ce]/60 pl-3 text-[#f5f7ef]">
            &ldquo;If annual billing ships first, finance can close the quarter
            on it.&rdquo;
            <span className="mt-0.5 block text-[12px]">
              <SpeakerName id="priya" />
              <span className="text-[#8d9286]"> &middot; 12:04</span>
            </span>
          </blockquote>
        </section>
      </div>
    </div>
  );
}

function OverlayPreview() {
  return (
    <div
      data-overlay-preview
      aria-hidden="true"
      className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0b0d0a] p-3"
    >
      <div className="overflow-hidden rounded-[10px] border border-white/10 bg-[#11130f]">
        <div className="flex h-9 items-center justify-between border-b border-white/10 bg-black/25 px-4">
          <div className="flex items-center gap-2 text-[11px] text-[#8d9286]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff6b55]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#ffca57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#78df78]" />
            <span className="ml-3">Transcript overlays</span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[11px] text-[#8d9286]">
            <Clock aria-hidden="true" className="size-3.5" />
            09:56
          </div>
        </div>

        <div className="relative overflow-hidden bg-[radial-gradient(circle_at_20%_14%,rgba(123,240,206,0.13),transparent_28%),linear-gradient(135deg,#11130f,#0d0f0c)] p-3 sm:p-5">
          <div className="relative flex flex-col gap-3">
            {overlayAlerts.map((alert, index) => {
              const Icon = alert.icon;
              const isPrimary = index === 0;

              return (
                <div
                  key={alert.label}
                  className={`border backdrop-blur-xl ${
                    isPrimary
                      ? "rounded-[24px] border-white/10 bg-black/85 px-4 py-3.5 shadow-xl shadow-black/40 sm:rounded-full sm:px-3 sm:py-2.5"
                      : "ml-4 rounded-full border-white/[0.08] bg-black/45 px-3 py-2 opacity-75 sm:ml-8"
                  }`}
                >
                  <div
                    className={`flex gap-3 ${
                      isPrimary
                        ? "flex-col sm:flex-row sm:items-center sm:justify-between"
                        : "items-center justify-between"
                    }`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div
                        className={`flex shrink-0 items-center justify-center rounded-full border ${
                          isPrimary ? "size-9" : "size-8"
                        } ${alert.iconBg}`}
                      >
                        <Icon
                          aria-hidden="true"
                          className={`${isPrimary ? "size-4.5" : "size-4"} ${alert.accent}`}
                        />
                      </div>
                      <div className="min-w-0">
                        <p className={`text-[11px] font-semibold ${alert.accent}`}>
                          {alert.label}
                        </p>
                        <p
                          className={`text-sm font-semibold text-[#f5f7ef] ${
                            isPrimary ? "sm:truncate" : "truncate"
                          }`}
                        >
                          {alert.title}
                        </p>
                        {isPrimary && (
                          <p className="text-[11px] leading-4 text-[#8d9286]">
                            {alert.detail}
                          </p>
                        )}
                      </div>
                    </div>

                    <div
                      className={`flex shrink-0 gap-2 ${
                        isPrimary ? "w-full flex-wrap justify-end sm:w-auto" : ""
                      }`}
                    >
                      {(isPrimary ? alert.actions : [alert.primaryAction]).map(
                        (action) => (
                          <span
                            key={action}
                            className={`inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-[12px] font-semibold ${
                              action === alert.primaryAction
                                ? "bg-[#0a84ff] text-white"
                                : "bg-white/12 text-[#f5f7ef]"
                            }`}
                          >
                            {isPrimary &&
                            (action === "Skip meeting" || action === "Skip") ? (
                              <X aria-hidden="true" className="size-3" />
                            ) : null}
                            {action}
                          </span>
                        ),
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function MicAlertPreview() {
  return (
    <div
      aria-hidden="true"
      className="rounded-xl border border-white/10 bg-[#0b0d0a] p-3"
    >
      <div className="rounded-[10px] border border-[#f4c95d]/25 bg-[#1a1812] p-4">
        <div className="flex items-start gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[#f4c95d]/30 bg-[#f4c95d]/12">
            <Mic className="size-4 text-[#f4c95d]" />
          </span>
          <div className="min-w-0 text-[12.5px] leading-5">
            <p className="font-semibold text-[#f5f7ef]">AirPods stopped sending audio</p>
            <p className="text-[#aeb5a8]">
              Switched to MacBook microphone. The call is still recording.
            </p>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 font-mono text-[11px] text-[#8d9286]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#ff6b55]" />
          REC 41:07
          <span className="ml-auto rounded-full bg-[#7bf0ce]/12 px-2 py-0.5 text-[#bdfbea]">
            mic recovered
          </span>
        </div>
      </div>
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
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_30%,rgba(123,240,206,0.09),transparent_55%),radial-gradient(ellipse_at_10%_0%,rgba(217,255,114,0.08),transparent_45%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.025)_0,rgba(255,255,255,0.025)_1px,transparent_1px,transparent_72px)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 flex h-1"
          >
            {speakers.map((speaker) => (
              <span key={speaker.id} className="flex-1" style={{ backgroundColor: speaker.color }} />
            ))}
          </div>

          <div className="relative mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-14 px-5 pb-24 pt-14 sm:px-6 sm:pt-20 lg:min-h-[78vh] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10 lg:pb-28 lg:pt-16">
            <div className="relative z-10 flex min-w-0 flex-col items-start">
              <Link
                href="/#speakers"
                className="reveal group mb-6 inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1 pl-1 pr-3 text-[12.5px] text-[#c3c8ba] transition hover:border-[#d9ff72]/30"
              >
                <span className="rounded-full bg-[#d9ff72] px-2 py-0.5 text-[11px] font-semibold text-[#15170f]">
                  New
                </span>
                <span className="truncate">
                  Real speaker names in Meet, Zoom, Teams &amp; Webex
                </span>
                <ArrowRight className="size-3.5 shrink-0 transition group-hover:translate-x-0.5" />
              </Link>

              <h1
                className="reveal max-w-[14ch] text-[42px] font-semibold leading-[1.02] tracking-[-0.025em] sm:text-6xl lg:text-[64px]"
                style={delay(60)}
              >
                Meeting notes that know{" "}
                <span className="font-display text-[1.1em] font-normal italic tracking-normal text-[#d9ff72]">
                  who said what.
                </span>
              </h1>

              <p
                className="reveal mt-6 max-w-[540px] text-[17px] leading-7 text-[#c3c8ba]"
                style={delay(120)}
              >
                Transcript records any call on your Mac, puts real names on the
                transcript, and turns the conversation into a recap with
                decisions and owners. No bot joins the call, and transcription
                runs on your Mac.
              </p>

              <div
                className="reveal mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
                style={delay(180)}
              >
                <Link
                  href={downloadHref}
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-[#d9ff72] px-6 py-3.5 text-sm font-semibold text-[#15170f] shadow-[0_8px_30px_-8px_rgba(217,255,114,0.5)] transition hover:bg-[#ecffae]"
                >
                  {downloadLabel}
                </Link>
                <Link
                  href="/#speakers"
                  className="inline-flex items-center justify-center gap-2 rounded-md border border-white/15 px-6 py-3.5 text-sm font-semibold text-[#f5f7ef] transition hover:border-white/30 hover:bg-white/[0.04]"
                >
                  See how it names speakers
                </Link>
              </div>

              <p className="reveal mt-5 text-[13px] text-[#8d9286]" style={delay(240)}>
                7 free recordings, no card, no account &middot; then{" "}
                {personalLicensePrice} once &middot; macOS 15.7+
                {latestRelease ? ` · ${latestRelease.tag}` : ""}
              </p>
            </div>

            <CallScene />
          </div>
        </section>

        {/* Works with */}
        <section className="border-b border-white/10 bg-[#0d0f0c]">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-7 sm:px-6 md:flex-row md:items-center md:justify-between">
            <p className="text-[13px] text-[#8d9286]">Real speaker names in</p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
              {callApps.map((app) => (
                <span
                  key={app}
                  className="text-[17px] font-semibold tracking-[-0.01em] text-[#d7dccf]"
                >
                  {app}
                </span>
              ))}
            </div>
            <p className="text-[13px] text-[#8d9286] md:max-w-[260px] md:text-right">
              Records anything else your Mac can play.
            </p>
          </div>
        </section>

        {/* Speaker names */}
        <section id="speakers" className="scroll-mt-14 border-b border-white/10 py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
              <div>
                <SectionLabel color="#7bf0ce">Speaker identification</SectionLabel>
                <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-5xl">
                  Not &ldquo;Speaker&nbsp;2&rdquo;.{" "}
                  <span className="font-display text-[1.1em] font-normal italic tracking-normal text-[#7bf0ce]">
                    Priya.
                  </span>
                </h2>
                <p className="mt-6 max-w-md text-[15px] leading-7 text-[#aeb5a8]">
                  Most transcribers hand you Speaker&nbsp;1, Speaker&nbsp;2 and
                  leave the guessing to you. Transcript works out who is really
                  talking in the call and puts their name on what they said,
                  accurately enough that action items come out with the right
                  owner.
                </p>
              </div>
              <BeforeAfter />
            </div>

            <div className="mt-16 grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {speakerPoints.map((point) => {
                const Icon = point.icon;
                return (
                  <div key={point.title} className="bg-[#11130f] p-6">
                    <Icon aria-hidden="true" className="mb-4 size-5 text-[#7bf0ce]" />
                    <h3 className="mb-2 text-[15px] font-semibold text-[#f5f7ef]">
                      {point.title}
                    </h3>
                    <p className="text-[13.5px] leading-6 text-[#aeb5a8]">{point.body}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Recap */}
        <section className="border-b border-white/10 bg-[#0d0f0c] py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <SectionLabel color="#d9ff72">The recap</SectionLabel>
              <h2 className="max-w-md text-4xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-5xl">
                A recap you can forward as is.
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-7 text-[#aeb5a8]">
                Topics, decisions, key quotes, and action items, each tied to
                the person behind it. Every session is named after what was
                discussed, linked to its calendar event, and backed up to
                Google Drive if you want.
              </p>
            </div>
            <RecapCard />
          </div>
        </section>

        {/* Your AI + privacy */}
        <section className="border-b border-white/10 py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <SectionLabel color="#ff8a65">Private by design</SectionLabel>
                <h2 className="max-w-md text-4xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-5xl">
                  Your Mac. Your AI.{" "}
                  <span className="font-display text-[1.1em] font-normal italic tracking-normal text-[#ff8a65]">
                    Your meetings.
                  </span>
                </h2>
                <ul className="mt-8 space-y-4">
                  {privacyPoints.map((point) => (
                    <li key={point} className="flex gap-3 text-[15px] leading-6 text-[#c7cdbf]">
                      <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#ff8a65]" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="mb-4 text-[13px] text-[#8d9286]">
                  Recaps with the AI you already pay for
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  {connectors.map((connector) => (
                    <div
                      key={connector.title}
                      className="rounded-xl border border-white/10 bg-[#171a14] p-5 transition hover:border-white/20"
                    >
                      <div className="mb-3 flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${connector.accent}`}
                        >
                          <Image
                            src={connector.logo}
                            alt={connector.logoAlt}
                            width={26}
                            height={26}
                            className="rounded-md"
                          />
                        </div>
                        <h3 className="text-base font-semibold text-[#f5f7ef]">
                          {connector.title}
                        </h3>
                      </div>
                      <p className="text-[13.5px] leading-6 text-[#aeb5a8]">
                        {connector.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Reliability */}
        <section className="border-b border-white/10 bg-[#0d0f0c] py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <div className="mb-12 max-w-2xl">
              <SectionLabel color="#f4c95d">Never miss a meeting</SectionLabel>
              <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-5xl">
                It catches the meeting, and it keeps it.
              </h2>
            </div>

            <div className="grid gap-4 lg:grid-cols-[1.25fr_1fr]">
              <div className="flex flex-col rounded-xl border border-white/10 bg-[#141612] p-6">
                <div className="mb-6 max-w-lg">
                  <h3 className="mb-2 flex items-center gap-2 text-[17px] font-semibold text-[#f5f7ef]">
                    <Calendar aria-hidden="true" className="size-4.5 text-[#7bf0ce]" />
                    Nudges for the meeting you forgot
                  </h3>
                  <p className="text-[14px] leading-6 text-[#aeb5a8]">
                    A reminder before the call, a nudge if it started without
                    you, and an offer to record as soon as call audio starts.
                  </p>
                </div>
                <div className="mt-auto">
                  <OverlayPreview />
                </div>
              </div>

              <div className="grid gap-4">
                <div className="flex flex-col rounded-xl border border-white/10 bg-[#141612] p-6">
                  <h3 className="mb-2 flex items-center gap-2 text-[17px] font-semibold text-[#f5f7ef]">
                    <LifeBuoy aria-hidden="true" className="size-4.5 text-[#f4c95d]" />
                    A recording that doesn&rsquo;t get lost
                  </h3>
                  <p className="mb-5 text-[14px] leading-6 text-[#aeb5a8]">
                    If your mic or AirPods drop, Transcript keeps recording the
                    call, falls back to the Mac&rsquo;s mic, and tells you at
                    once. After a crash, the recording comes back on the next
                    launch.
                  </p>
                  <MicAlertPreview />
                </div>
                <div className="rounded-xl border border-white/10 bg-[#141612] p-6">
                  <h3 className="mb-2 flex items-center gap-2 text-[17px] font-semibold text-[#f5f7ef]">
                    <Keyboard aria-hidden="true" className="size-4.5 text-[#7ea6ff]" />
                    Dictation in any app
                  </h3>
                  <p className="text-[14px] leading-6 text-[#aeb5a8]">
                    Hold a shortcut, talk, let go. Whisper writes it on your
                    Mac and pastes it wherever your cursor is, with your
                    glossary&rsquo;s spelling.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Archive */}
        <section className="border-b border-white/10 py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <div>
              <SectionLabel color="#7ea6ff">Agent-ready archive</SectionLabel>
              <h2 className="max-w-md text-4xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-5xl">
                Ask Codex or Claude Code about any meeting.
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-7 text-[#aeb5a8]">
                Meetings are plain local files: recordings, named transcripts,
                recaps, and tags. The bundled CLI lets your agent search by
                customer, topic, or week, compare calls, and draft the
                follow-up from the source. It runs on{" "}
                <Link href="/linux" className="text-[#c9d8ff] underline underline-offset-2">
                  Linux servers
                </Link>{" "}
                too.
              </p>
            </div>

            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#12150f]">
              <div className="flex items-center justify-between border-b border-white/10 bg-black/20 px-4 py-3">
                <span className="flex items-center gap-2 font-mono text-[12px] text-[#8d9286]">
                  <AudioLines aria-hidden="true" className="size-3.5" />
                  local archive
                </span>
                <span className="rounded bg-[#7ea6ff]/10 px-2 py-1 text-[11px] text-[#c9d8ff]">
                  bundled CLI
                </span>
              </div>

              <div className="grid gap-4 p-4">
                <div className="rounded-lg border border-[#7ea6ff]/20 bg-[#7ea6ff]/[0.07] p-4">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9fbcff]">
                    You ask
                  </p>
                  <p className="text-[13.5px] leading-6 text-[#dfe6d8]">
                    Find every meeting I had with Northwind this week. What did
                    each person commit to? Draft the follow-up email.
                  </p>
                </div>

                <code className="block overflow-x-auto whitespace-nowrap rounded-lg border border-white/10 bg-black/30 p-4 font-mono text-[12px] leading-6 text-[#ecffae]">
                  <span className="text-[#6f7569]">$</span> transcript list --date 2026/12/01 --json
                  <br />
                  <span className="text-[#6f7569]">$</span> transcript recap latest --provider claude
                  <br />
                  <span className="text-[#6f7569]">$</span> transcript export latest --format pdf
                </code>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="scroll-mt-14 border-b border-white/10 bg-[#0d0f0c] py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-6 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <SectionLabel color="#d9ff72">Pricing</SectionLabel>
              <h2 className="max-w-md text-4xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-5xl">
                Pay once. Use the AI you{" "}
                <span className="font-display text-[1.1em] font-normal italic tracking-normal text-[#d9ff72]">
                  already have.
                </span>
              </h2>
              <p className="mt-6 max-w-md text-[15px] leading-7 text-[#aeb5a8]">
                No monthly notes subscription and no per-minute bill.
                Transcription runs on your Mac, and recaps ride on the ChatGPT
                or Claude plan you already pay for.
              </p>
            </div>

            <div className="relative rounded-2xl border border-[#d9ff72]/25 bg-[linear-gradient(160deg,rgba(217,255,114,0.09),rgba(217,255,114,0.02)_45%,transparent)] p-7 sm:p-8">
              <div className="flex items-end gap-3">
                <span className="text-6xl font-semibold tracking-[-0.03em] text-[#f5f7ef]">
                  {personalLicensePrice}
                </span>
                <span className="pb-2 text-[14px] text-[#aeb5a8]">once &middot; one Mac</span>
              </div>
              <p className="mt-2 text-[14px] text-[#ecffae]">
                Start with 7 free recordings, everything unlocked.
              </p>
              <ul className="mt-7 space-y-3">
                {included.map((item) => (
                  <li key={item} className="flex gap-3 text-[14px] leading-6 text-[#d7dccf]">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[#d9ff72]" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href={downloadHref}
                className="mt-8 flex items-center justify-center gap-2 rounded-md bg-[#d9ff72] px-6 py-3.5 text-sm font-semibold text-[#15170f] transition hover:bg-[#ecffae]"
              >
                {downloadAvailable ? "Download and try it free" : downloadLabel}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <p className="mt-3 text-center text-[12px] text-[#8d9286]">
                No card, no account. Buy the license inside the app when you&rsquo;re ready.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-14 py-24">
          <FAQPageSchema />
          <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-6 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <SectionLabel color="#d9ff72">FAQ</SectionLabel>
              <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-5xl">
                Before you download.
              </h2>
              <p className="mt-6 text-[15px] leading-7 text-[#aeb5a8]">
                Something else? Write to{" "}
                <Link href="/support" className="text-[#ecffae] underline underline-offset-2">
                  support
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
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_120%,rgba(217,255,114,0.12),transparent_60%)]"
          />
          <div className="relative mx-auto flex max-w-3xl flex-col items-center px-5 text-center sm:px-6">
            <div aria-hidden="true" className="mb-8 flex -space-x-2">
              {speakers.map((speaker) => (
                <span
                  key={speaker.id}
                  className="flex size-10 items-center justify-center rounded-full border-2 border-[#0d0f0c] text-[11px] font-semibold"
                  style={{ backgroundColor: speaker.color, color: "#11130f" }}
                >
                  {speaker.initials}
                </span>
              ))}
            </div>
            <h2 className="text-4xl font-semibold leading-[1.05] tracking-[-0.02em] sm:text-5xl">
              Your next meeting, with a{" "}
              <span className="font-display text-[1.1em] font-normal italic tracking-normal text-[#d9ff72]">
                name on every line.
              </span>
            </h2>
            <Link
              href={downloadHref}
              className="mt-9 inline-flex items-center justify-center gap-2 rounded-md bg-[#d9ff72] px-7 py-3.5 text-sm font-semibold text-[#15170f] shadow-[0_8px_30px_-8px_rgba(217,255,114,0.5)] transition hover:bg-[#ecffae]"
            >
              {downloadLabel}
            </Link>
            <p className="mt-4 text-[13px] text-[#8d9286]">
              7 free recordings. Then {personalLicensePrice} once.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
