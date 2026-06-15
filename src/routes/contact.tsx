import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "../components/shared/PageHero";
import { MapPin, Phone, Mail, Clock, CheckCircle } from "lucide-react";
import campus from "../assets/hero-campus.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact OFJC — Visit, Call or Write to Us" },
      { name: "description", content: "Get in touch with Orient Flower Senior Secondary School, Kochgaon, Biswanath Chariali, Assam." },
      { property: "og:title", content: "Contact Orient Flower Senior Secondary School" },
      { property: "og:description", content: "Address, phone, email and contact form for OFJC, Biswanath." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="We'd love to hear from you."
        description="Visit the campus, give us a call, or drop us a message — our team is happy to help."
        image={campus}
      />

      <section className="py-24 lg:py-32">
        <div className="container-page grid lg:grid-cols-[1fr_1.2fr] gap-12">
          <div className="space-y-5">
            {[
              { icon: MapPin, t: "Address", v: "Kochgaon, Biswanath Chariali\nAssam – 784176, India" },
              { icon: Phone, t: "Phone", v: "+91 94351-83808\n+91 70022-64590" },
              { icon: Mail, t: "Email", v: "meenadevi.ofjc@gmail.com" },
              { icon: Clock, t: "Office Hours", v: "Monday – Saturday\n9:00 AM – 4:00 PM" },
            ].map((c) => (
              <div key={c.t} className="flex gap-5 rounded-2xl border border-border bg-card p-6">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary text-primary-foreground">
                  <c.icon className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-display text-lg text-primary">{c.t}</div>
                  <div className="mt-1 text-sm text-muted-foreground whitespace-pre-line">{c.v}</div>
                </div>
              </div>
            ))}
          </div>

          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            className="rounded-2xl border border-border bg-card p-8 lg:p-10 space-y-5"
          >
            <h2 className="font-display text-2xl text-primary">Send us a message</h2>
            {sent ? (
              <div className="py-10 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-success/15 text-success">
                  <CheckCircle className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-display text-2xl text-primary">Message sent!</h3>
                <p className="mt-2 text-muted-foreground">We'll be in touch soon.</p>
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Name" name="name" required />
                  <Field label="Email" name="email" type="email" required />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Phone" name="phone" type="tel" />
                  <Field label="Subject" name="subject" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Message</label>
                  <textarea required rows={5} className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <button className="w-full rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary-light transition">
                  Send Message
                </button>
              </>
            )}
          </form>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-page">
          <div className="overflow-hidden rounded-2xl border border-border shadow-card">
            <iframe
              title="OFJC Location"
              src="https://www.google.com/maps?q=Biswanath+Chariali,+Assam&output=embed"
              className="w-full h-[420px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium mb-1.5">{label}{required && <span className="text-destructive"> *</span>}</label>
      <input id={name} name={name} type={type} required={required} className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
    </div>
  );
}
