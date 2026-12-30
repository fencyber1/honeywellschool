import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, MessageCircle, Send, X, type LucideIcon } from "lucide-react";
import { useId, useState, type FormEvent, type ReactNode } from "react";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const iconTileClass =
  "grid size-11 shrink-0 place-items-center rounded-lg bg-highlight/10 text-highlight ring-1 ring-highlight/15";

export function IconTile({ icon: Icon, className }: { icon: LucideIcon; className?: string }) {
  return (
    <span className={cn(iconTileClass, className)}>
      <Icon className="size-5" aria-hidden="true" />
    </span>
  );
}

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 size-[26rem] rounded-full bg-accent/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/4 size-80 rounded-full bg-gold/10 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:py-24">
        <div className={image ? "lg:col-span-7" : "lg:col-span-9"}>
          <Badge
            variant="outline"
            className="border-primary-foreground/25 bg-primary-foreground/10 px-3 py-1 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-primary-foreground"
          >
            {eyebrow}
          </Badge>
          <h1 className="mt-5 max-w-4xl font-display text-4xl font-black leading-[0.98] tracking-[-0.02em] sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-primary-foreground/75 sm:text-lg">
            {intro}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link to="/contact">
                Contact Admissions <ArrowRight />
              </Link>
            </Button>
            {children}
          </div>
        </div>
        {image ? (
          <div className="lg:col-span-5">
            <Card className="overflow-hidden border-primary-foreground/15 bg-primary-foreground/10 p-2 shadow-2xl shadow-black/25 backdrop-blur">
              <img
                src={image}
                alt={imageAlt ?? "Honeywell School"}
                width={1280}
                height={900}
                className="aspect-[4/3] w-full rounded-lg object-cover"
              />
            </Card>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function Section({
  eyebrow,
  title,
  intro,
  children,
  dark = false,
  className,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "bg-background py-16 text-foreground sm:py-20",
        dark && "dark",
        className,
      )}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-highlight">
            {eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-black leading-[1.05] tracking-[-0.02em] sm:text-4xl lg:text-[2.6rem]">
            {title}
          </h2>
          {intro ? (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">{intro}</p>
          ) : null}
        </div>
        <Separator className="mb-10 mt-8 opacity-70" />
        {children}
      </div>
    </section>
  );
}

export function FeatureCard({
  icon,
  title,
  children,
}: {
  icon?: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <Card className="h-full transition-colors duration-300 hover:border-accent/40">
      <CardHeader className="gap-4">
        {icon ? <IconTile icon={icon} /> : null}
        <CardTitle className="text-lg font-extrabold leading-snug">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-relaxed text-muted-foreground">{children}</p>
      </CardContent>
    </Card>
  );
}

export function StepCard({
  step,
  icon,
  title,
  children,
}: {
  step: string;
  icon?: LucideIcon;
  title: string;
  children: ReactNode;
}) {
  return (
    <Card className="h-full transition-colors duration-300 hover:border-accent/40">
      <CardHeader className="gap-4">
        <div className="flex items-center justify-between gap-3">
          {icon ? <IconTile icon={icon} /> : null}
          <Badge variant="secondary" className="font-bold tabular-nums">
            {step}
          </Badge>
        </div>
        <CardTitle className="text-xl font-black leading-snug">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-sm leading-relaxed text-muted-foreground">{children}</p>
      </CardContent>
    </Card>
  );
}

export function Callout({
  title,
  children,
  action,
}: {
  title: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <Alert role="note" className="border-accent/25 bg-card p-6 sm:p-8">
      <AlertTitle className="mb-0 font-display text-xl font-black leading-snug tracking-[-0.01em] sm:text-2xl">
        {title}
      </AlertTitle>
      <AlertDescription className="mt-3 flex flex-col gap-5">
        <div className="max-w-3xl text-base leading-relaxed text-muted-foreground">
          {children}
        </div>
        {action}
      </AlertDescription>
    </Alert>
  );
}

export function CheckCard({ children }: { children: ReactNode }) {
  return (
    <Card className="h-full">
      <CardContent className="flex items-start gap-3 p-4 text-sm font-semibold leading-snug">
        <Check className="mt-0.5 size-4 shrink-0 text-highlight" aria-hidden="true" />
        <span>{children}</span>
      </CardContent>
    </Card>
  );
}

export function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-2.5 leading-relaxed">
      <Check
        className="mt-1 size-4 shrink-0 text-highlight"
        aria-hidden="true"
      />
      <span>{children}</span>
    </li>
  );
}

export function ContactForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);
  const uid = useId();
  const fieldId = (name: string) => `${uid}-${name}`;

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    const get = (name: string) => String(values.get(name) ?? "").trim();
    const lines = [
      "Hello Honeywell School \u2014 admission enquiry",
      "",
      `Parent: ${get("name")}`,
      `Phone: ${get("phone")}`,
      `Email: ${get("email")}`,
      `Class: ${get("class")}`,
      `Branch: ${get("branch")}`,
    ];
    if (!compact) {
      lines.push("");
      lines.push(`Message: ${get("message")}`);
    }
    window.open(
      `https://wa.me/233244362657?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener",
    );
    setSent(true);
  }

  return (
    <Card className="border-border/80 bg-card/95 shadow-xl backdrop-blur-sm">
      <form onSubmit={submit} noValidate={false}>
        <CardHeader className="gap-1.5">
          <CardTitle className="text-xl font-black">Send an enquiry</CardTitle>
          <CardDescription>
            Opens WhatsApp with your message ready to send to admissions.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor={fieldId("name")}>Parent name</Label>
              <Input
                id={fieldId("name")}
                required
                name="name"
                autoComplete="name"
                placeholder="Your name"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor={fieldId("email")}>Email</Label>
              <Input
                id={fieldId("email")}
                required
                type="email"
                name="email"
                autoComplete="email"
                placeholder="yourname@gmail.com"
              />
            </div>
          </div>
          <div className="grid gap-2">
            <Label htmlFor={fieldId("phone")}>Phone number</Label>
            <Input
              id={fieldId("phone")}
              required
              type="tel"
              inputMode="tel"
              name="phone"
              autoComplete="tel"
              placeholder="024 436 2657"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor={fieldId("class")}>Class of interest</Label>
              <Select name="class" defaultValue="Creche">
                <SelectTrigger id={fieldId("class")}>
                  <SelectValue placeholder="Choose a class" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Creche">Creche</SelectItem>
                  <SelectItem value="Nursery">Nursery</SelectItem>
                  <SelectItem value="Preschool">Preschool</SelectItem>
                  <SelectItem value="Not sure yet">Not sure yet</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor={fieldId("branch")}>Preferred branch</Label>
              <Select name="branch" defaultValue="Airport Residential Area">
                <SelectTrigger id={fieldId("branch")}>
                  <SelectValue placeholder="Choose a branch" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Airport Residential Area">
                    Airport Residential Area
                  </SelectItem>
                  <SelectItem value="Palm Valley Estates, Oyarifa">
                    Palm Valley Estates, Oyarifa
                  </SelectItem>
                  <SelectItem value="Not sure yet">Not sure yet</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          {!compact ? (
            <div className="grid gap-2">
              <Label htmlFor={fieldId("message")}>How can we help?</Label>
              <Textarea
                id={fieldId("message")}
                required
                name="message"
                rows={4}
                className="resize-none"
                placeholder="Tell us about your child and what you would like to know."
              />
            </div>
          ) : null}
          <Button
            type="submit"
            size="lg"
            className="mt-1 w-full bg-accent text-accent-foreground hover:bg-accent/90"
          >
            <Send /> Send to Admissions
          </Button>
        </CardContent>
        <CardFooter className="flex flex-col gap-3">
          {sent ? (
            <Alert className="w-full border-growth/40 bg-growth/10">
              <AlertDescription className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <Check className="size-4 shrink-0 text-growth" />
                WhatsApp is opening — press send there to reach admissions.
              </AlertDescription>
            </Alert>
          ) : (
            <p className="text-center text-xs text-muted-foreground">
              Prefer to talk? Call 024 436 2657 or 055 941 9530.
            </p>
          )}
        </CardFooter>
      </form>
    </Card>
  );
}

const answers = [
  [
    "How do I apply?",
    "Visit Admissions for the four-step application guide and enquiry form.",
  ],
  [
    "Can I tour the campus?",
    "Yes. Use Contact Admissions to request a weekday visit.",
  ],
  [
    "What ages do you serve?",
    "We welcome children from 6 months to 5 years — call 024 436 2657 or 055 941 9530 and we will help with class placement.",
  ],
] as const;

export function AdmissionsChat() {
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState("Choose a common question below.");

  return (
    <div className="fixed bottom-24 right-4 z-40 hidden sm:block lg:bottom-6">
      {open ? (
        <Card
          id="admissions-chat-panel"
          className="mb-3 w-[min(22rem,calc(100vw-2rem))] overflow-hidden shadow-2xl"
        >
          <CardHeader className="flex-row items-start justify-between gap-3 pb-3">
            <div className="flex flex-col gap-1">
              <CardTitle className="text-base font-black">Admissions assistant</CardTitle>
              <CardDescription>Quick answers before you call.</CardDescription>
            </div>
            <Button
              type="button"
              size="icon"
              variant="ghost"
              className="-mr-2 -mt-2 shrink-0"
              onClick={() => setOpen(false)}
              aria-label="Close admissions assistant"
            >
              <X />
            </Button>
          </CardHeader>
          <CardContent className="flex flex-col gap-3 pt-0">
            <Alert className="border-accent/20 bg-muted">
              <AlertDescription className="text-sm leading-relaxed text-foreground">
                {answer}
              </AlertDescription>
            </Alert>
            <Separator />
            <div className="flex flex-col gap-2">
              {answers.map(([question, response]) => (
                <Button
                  key={question}
                  type="button"
                  variant="outline"
                  className="h-auto justify-start whitespace-normal py-2.5 text-left"
                  onClick={() => setAnswer(response)}
                >
                  {question}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      ) : null}
      <Button
        type="button"
        onClick={() => setOpen((value) => !value)}
        size="icon"
        className="ml-auto size-12 rounded-full bg-accent text-accent-foreground shadow-xl hover:bg-accent/90"
        aria-label={open ? "Close admissions assistant" : "Open admissions assistant"}
        aria-expanded={open}
        aria-controls="admissions-chat-panel"
      >
        {open ? <X /> : <MessageCircle />}
      </Button>
    </div>
  );
}

export function StatGrid({
  items,
}: {
  items: Array<[string, string]>;
  dark?: boolean;
}) {
  return (
    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([value, label]) => (
        <Card key={label}>
          <CardContent className="p-5">
            <dt className="font-display text-3xl font-black tracking-[-0.02em]">{value}</dt>
            <dd className="mt-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {label}
            </dd>
          </CardContent>
        </Card>
      ))}
    </dl>
  );
}
