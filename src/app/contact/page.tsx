"use client";

import type { FormEvent } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";

import { ContactCharacter } from "@/components/sections/contact-character";

const contactDetails = [
  {
    icon: Mail,
    label: "Email",
    value: "rajkarthi040@gmail.com",
    href: "mailto:rajkarthi040@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 88385 45538",
    href: "tel:+918838545538",
  },
  {
    icon: Globe,
    label: "LinkedIn",
    value: "Connect professionally",
    href: "https://linkedin.com/in/karthis-5a5b291a4",
  },
];

function handleEnquiry(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const formData = new FormData(event.currentTarget);

  const name = String(formData.get("name") ?? "");
  const email = String(formData.get("email") ?? "");
  const phone = String(formData.get("phone") ?? "");
  const subject = String(formData.get("subject") ?? "");
  const message = String(formData.get("message") ?? "");

  const emailSubject = encodeURIComponent(
    subject || `Portfolio enquiry from ${name}`,
  );

  const emailBody = encodeURIComponent(
    `Hello Karthi,\n\n${message}\n\n` +
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Phone: ${phone || "Not provided"}`,
  );

  window.location.href = `mailto:rajkarthi040@gmail.com?subject=${emailSubject}&body=${emailBody}`;
}

export default function ContactPage() {
  return (
    <main className="overflow-hidden">
      {/* Hero */}
      <section className="container-shell section-space">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div data-reveal>
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 px-4 py-2 text-sm font-medium">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
              Available for opportunities
            </span>

            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
              Let's connect
            </p>

            <h1 className="display-heading max-w-3xl">
              Have an idea?
              <span className="block text-primary">Let's make it happen.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground">
              Looking for a frontend developer or WordPress developer? Have a
              website project, collaboration idea, or job opportunity? I'd love
              to hear from you.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#enquiry-form"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-white transition hover:scale-[1.03] hover:opacity-90"
              >
                Make an enquiry
                <ArrowDown size={18} />
              </a>

              <a
                href="tel:+918838545538"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-semibold transition hover:border-primary hover:text-primary"
              >
                <Phone size={18} />
                Call me
              </a>
            </div>

            <div className="mt-8 flex items-center gap-3 text-sm text-muted-foreground">
              <MapPin size={17} className="text-primary" />
              Erode, Tamil Nadu, India
            </div>
          </div>

          {/* Interactive 3D character */}
          <div className="relative" data-reveal>
            <div className="absolute left-1/2 top-10 z-10 -translate-x-1/2 rounded-2xl border border-border bg-background/90 px-5 py-3 text-center shadow-lg backdrop-blur">
              <p className="text-sm font-semibold">Hey there! 👋</p>
              <p className="mt-1 text-xs text-muted-foreground">
                How can I help you today?
              </p>
            </div>

            <ContactCharacter />

            <div className="mx-auto -mt-5 flex w-fit items-center gap-2 rounded-full border border-border bg-background/80 px-4 py-2 text-xs text-muted-foreground backdrop-blur">
              <MessageCircle size={14} className="text-primary" />
              Your friendly contact assistant
            </div>
          </div>
        </div>
      </section>

      {/* Contact details */}
      <section className="container-shell pb-20">
        <div className="grid gap-4 md:grid-cols-3">
          {contactDetails.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.label}
                href={item.href}
                target={item.label === "LinkedIn" ? "_blank" : undefined}
                rel={item.label === "LinkedIn" ? "noreferrer" : undefined}
                className="group rounded-2xl border border-border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/50"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon size={22} />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="mt-1 break-all font-semibold">{item.value}</p>
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="shrink-0 text-muted-foreground transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                  />
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Enquiry form */}
      <section id="enquiry-form" className="container-shell section-space">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div data-reveal>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-primary">
              Start a conversation
            </p>

            <h2 className="display-heading">
              Tell me what you're
              <span className="block text-primary">working on.</span>
            </h2>

            <p className="mt-6 max-w-md leading-8 text-muted-foreground">
              Share a few details about your project, requirements, or
              opportunity. I'll get back to you as soon as possible.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 size={19} className="text-primary" />
                <span className="text-sm">Website development enquiries</span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle2 size={19} className="text-primary" />
                <span className="text-sm">
                  Frontend and React opportunities
                </span>
              </div>

              <div className="flex items-center gap-3">
                <CheckCircle2 size={19} className="text-primary" />
                <span className="text-sm">
                  WordPress and WooCommerce projects
                </span>
              </div>
            </div>
          </div>

          <form
            id="contact-form"
            onSubmit={handleEnquiry}
            className="rounded-3xl border border-border bg-card p-6 shadow-sm sm:p-8"
            data-reveal
          >
            <div className="mb-8">
              <h3 className="text-2xl font-bold">Send an enquiry</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Fill in the details below to get in touch.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium"
                >
                  Your name *
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  autoComplete="name"
                  required
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition placeholder:text-muted-foreground/70 focus:border-primary"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium"
                >
                  Email address *
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition placeholder:text-muted-foreground/70 focus:border-primary"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-2 block text-sm font-medium"
                >
                  Phone number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="+91"
                  autoComplete="tel"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition placeholder:text-muted-foreground/70 focus:border-primary"
                />
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block text-sm font-medium"
                >
                  Enquiry type *
                </label>
                <select
                  id="subject"
                  name="subject"
                  required
                  defaultValue=""
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 outline-none transition focus:border-primary"
                >
                  <option value="" disabled>
                    Select an option
                  </option>
                  <option value="Job opportunity">Job opportunity</option>
                  <option value="Website development">
                    Website development
                  </option>
                  <option value="WordPress development">
                    WordPress development
                  </option>
                  <option value="React / Frontend project">
                    React / Frontend project
                  </option>
                  <option value="Freelance collaboration">
                    Freelance collaboration
                  </option>
                  <option value="Other enquiry">Other</option>
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="message"
                className="mb-2 block text-sm font-medium"
              >
                Your message *
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Tell me about your requirements..."
                required
                className="w-full resize-y rounded-xl border border-border bg-background px-4 py-3 outline-none transition placeholder:text-muted-foreground/70 focus:border-primary"
              />
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-semibold text-white transition hover:scale-[1.01] hover:opacity-90 sm:w-auto"
            >
              Send enquiry
              <Send size={17} />
            </button>

            <p className="mt-4 text-xs leading-6 text-muted-foreground">
              Submitting opens your default email application with your enquiry
              details pre-filled. This website does not directly send or store
              your message.
            </p>
          </form>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="container-shell pb-24">
        <div className="rounded-3xl bg-primary px-6 py-12 text-center text-white sm:px-12">
          <h2 className="text-3xl font-bold sm:text-4xl">
            Have something in mind?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-white/80">
            Let's discuss your next project or career opportunity.
          </p>

          <a
            href="mailto:rajkarthi040@gmail.com"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-semibold text-primary transition hover:scale-105"
          >
            Email me
            <ArrowUpRight size={18} />
          </a>
        </div>
      </section>
    </main>
  );
}
