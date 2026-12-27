import {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { ArrowUpRight, Check, Copy, RotateCcw, Send } from "lucide-react";
import { BentoCard } from "./BentoCard";

type ContactIntent = "collab" | "role" | "speaking" | "hi";
type SubmitStatus = "idle" | "submitting" | "success" | "error";

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

const INTENTS: ContactIntent[] = ["collab", "role", "speaking", "hi"];

const INTENT_META: Record<
  ContactIntent,
  { label: string; placeholder: string }
> = {
  collab: {
    label: "Build / Collab",
    placeholder: "Got a wild hackathon idea, fest site, or ML dataset?",
  },
  role: {
    label: "Internship / Role",
    placeholder: "Tell me about the team, stack, and what we'd be shipping...",
  },
  speaking: {
    label: "Speaking / GDG",
    placeholder: "Event, panel, debate, or community collab details...",
  },
  hi: {
    label: "Just saying hi",
    placeholder: "Drop a quick hello, meme, or LeetCode tip...",
  },
};

const EMAIL = "your.email@example.com"; // <-- Replace with your email

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/your-username" },
  { label: "LinkedIn", href: "https://linkedin.com/in/your-username" },
  { label: "LeetCode", href: "https://leetcode.com/u/your-username" },
  { label: "Instagram", href: "https://instagram.com/code_masala" },
];

export function ContactSection() {
  const [intent, setIntent] = useState<ContactIntent>("collab");
  const [form, setForm] = useState<ContactFormData>({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState<string>("");

  // Client-only live IST clock (safe for static prerendering)
  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());
      setIstTime(formatted);
    };

    updateClock();
    const timer = setInterval(updateClock, 30_000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  // One typed handler for BOTH <input> and <textarea>
  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          subject: `[Portfolio · ${INTENT_META[intent].label}] from ${form.name}`,
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });

      const data = await response.json();
      if (data.success) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <BentoCard title="Ping Me" className="md:col-span-4">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
        {/* Left Column: Minimal Vibe, Live Clock, Copy Email & Social Pills */}
        <div className="flex flex-col justify-between gap-6 md:col-span-2">
          <div>
            <h3 className="text-2xl font-bold tracking-tight">
              Let&apos;s build something fast.
            </h3>

            {/* Live IST Time Pill */}
            <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-100 px-3 py-1 font-mono text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{istTime ? `${istTime} IST` : "IST · India"}</span>
            </div>

            {/* One-Click Copy Email Button */}
            <div className="mt-5">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group flex w-full items-center justify-between rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-left font-mono text-xs transition-all hover:border-emerald-500/50 active:scale-[0.98] dark:border-zinc-800 dark:bg-zinc-950/60"
              >
                <span className="truncate text-zinc-700 dark:text-zinc-300">
                  {copied ? "Copied to clipboard!" : EMAIL}
                </span>
                {copied ? (
                  <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                ) : (
                  <Copy className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-zinc-900 dark:group-hover:text-zinc-100" />
                )}
              </button>
            </div>
          </div>

          {/* Compact Social Dock */}
          <div className="flex flex-wrap gap-2">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:border-zinc-400 hover:text-zinc-950 dark:border-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600 dark:hover:text-white"
              >
                {social.label}
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Right Column: Interactive Quick-Ping Form or 200 OK Receipt */}
        <div className="md:col-span-3">
          {status === "success" ? (
            <div className="flex h-full flex-col justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-5 font-mono">
              <div>
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  STATUS 200 OK
                </p>
                <p className="mt-2 font-sans text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                  Packet delivered to Divyam&apos;s inbox.
                </p>
                <p className="mt-1 font-sans text-sm text-zinc-600 dark:text-zinc-400">
                  I usually reply within a few hours.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg border border-zinc-300 px-3 py-1.5 font-sans text-xs font-medium transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Send another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              {/* Clickable Intent Chips */}
              <div className="flex flex-wrap gap-1.5">
                {INTENTS.map((item) => {
                  const active = intent === item;
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setIntent(item)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-all active:scale-95 ${
                        active
                          ? "bg-emerald-500 text-zinc-950"
                          : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
                      }`}
                    >
                      {INTENT_META[item].label}
                    </button>
                  );
                })}
              </div>

              {/* Compact Side-by-Side Name & Email */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-sm outline-none transition-colors focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-950/60"
                />
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@domain.com"
                  className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-sm outline-none transition-colors focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-950/60"
                />
              </div>

              {/* Dynamic Placeholder Textarea */}
              <textarea
                name="message"
                required
                rows={3}
                value={form.message}
                onChange={handleChange}
                placeholder={INTENT_META[intent].placeholder}
                className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-emerald-500 dark:border-zinc-800 dark:bg-zinc-950/60"
              />

              <div className="flex items-center justify-between gap-3">
                {status === "error" ? (
                  <p className="text-xs text-red-500">
                    Failed to send — copy my email on the left instead.
                  </p>
                ) : (
                  <span className="font-mono text-[11px] text-zinc-500">
                    Zero spam · Straight to Gmail
                  </span>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-all hover:bg-zinc-800 active:scale-95 disabled:opacity-50 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  {status === "submitting" ? "Sending..." : "Send"}
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </BentoCard>
  );
}