import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "../components/shared/PageHero";
import { SectionHeader } from "../components/shared/SectionHeader";
import { ClipboardList, FileSearch, UserCheck, MessageSquare, CheckCircle, CreditCard, Download, Check } from "lucide-react";
import campusAerial from "../assets/campus-aerial.jpg";

export const Route = createFileRoute("/admissions")({
  head: () => ({
    meta: [
      { title: "Admissions 2026–27 — Orient Flower Senior Secondary School" },
      { name: "description", content: "Admission process, eligibility, fee structure and online enquiry for Classes IX–XII at OFJC, Biswanath Chariali." },
      { property: "og:title", content: "Admissions at OFJC" },
      { property: "og:description", content: "Apply for Arts, Science or Commerce streams at OFJC for the 2026–27 session." },
    ],
    links: [{ rel: "canonical", href: "/admissions" }],
  }),
  component: Admissions,
});

const STEPS = [
  { icon: ClipboardList, t: "Enquiry", d: "Submit the online enquiry form or call the admissions office." },
  { icon: FileSearch, t: "Application", d: "Collect and submit the admission form with required documents." },
  { icon: UserCheck, t: "Assessment", d: "Subject-appropriate written test for Class IX, XI applicants." },
  { icon: MessageSquare, t: "Interaction", d: "Friendly interview with the candidate and parents." },
  { icon: CheckCircle, t: "Confirmation", d: "Receive your admission offer letter and joining instructions." },
  { icon: CreditCard, t: "Fee Payment", d: "Complete fee payment to confirm your seat." },
];

const DOCS = [
  "Birth certificate (photocopy)",
  "Previous school transfer certificate",
  "Last marksheet (Class VIII or X)",
  "Aadhaar card of student and parent",
  "Four recent passport-size photographs",
  "Caste / category certificate (if applicable)",
];

const FEES = [
  { class: "Class IX – X", admission: "On request", tuition: "Affordable monthly", note: "Inclusive of academic materials" },
  { class: "Class XI – XII (Arts)", admission: "On request", tuition: "Affordable monthly", note: "Stream-wise fee applies" },
  { class: "Class XI – XII (Science)", admission: "On request", tuition: "Affordable monthly", note: "Includes lab access" },
  { class: "Class XI – XII (Commerce)", admission: "On request", tuition: "Affordable monthly", note: "Includes resource kit" },
];

function Admissions() {
  const [done, setDone] = useState(false);

  return (
    <>
      <PageHero
        eyebrow="Admissions 2026–27"
        title="Apply for a place at OFJC."
        description="A simple, transparent admission process for students entering Class IX, X, XI or XII."
        image={campusAerial}
      />

      {/* Process */}
      <section className="py-24 lg:py-32">
        <div className="container-page">
          <SectionHeader eyebrow="The Process" title="Six steps from enquiry to enrolment." />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {STEPS.map((s, i) => (
              <div key={s.t} className="relative rounded-2xl border border-border bg-card p-7 hover:border-accent transition">
                <div className="absolute -top-4 left-7 grid h-9 w-9 place-items-center rounded-full bg-accent text-accent-foreground font-display text-sm font-bold shadow-card">
                  {i + 1}
                </div>
                <div className="grid h-12 w-12 mt-2 place-items-center rounded-xl bg-primary/10 text-primary">
                  <s.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl text-primary">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility + Documents */}
      <section className="py-24 bg-surface">
        <div className="container-page grid lg:grid-cols-2 gap-10">
          <div className="rounded-2xl bg-card border border-border p-8 lg:p-10">
            <h3 className="font-display text-2xl text-primary">Eligibility</h3>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Admission is offered on the basis of previous academic record and a brief assessment.
              Students should have successfully completed the immediately preceding class from a recognised institution.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                ["Class IX", "Pass in Class VIII"],
                ["Class XI (Arts / Commerce)", "Pass in HSLC / Class X"],
                ["Class XI (Science)", "Minimum 50% aggregate in Science & Maths"],
              ].map(([k, v]) => (
                <li key={k} className="flex items-center justify-between border-b border-border pb-3 last:border-0">
                  <span className="font-semibold text-primary">{k}</span>
                  <span className="text-muted-foreground">{v}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-card border border-border p-8 lg:p-10">
            <h3 className="font-display text-2xl text-primary">Documents required</h3>
            <ul className="mt-6 space-y-3">
              {DOCS.map((d) => (
                <li key={d} className="flex items-start gap-3 text-sm">
                  <Check className="h-4 w-4 text-accent mt-0.5 shrink-0" /> {d}
                </li>
              ))}
            </ul>
            <a href="#" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-light">
              <Download className="h-4 w-4" /> Download admission form (PDF)
            </a>
          </div>
        </div>
      </section>

      {/* Fees */}
      <section className="py-24 lg:py-32">
        <div className="container-page">
          <SectionHeader eyebrow="Fee Structure" title="Transparent and affordable." description="Exact figures are shared during the admission interaction. Scholarships are available for deserving students." />
          <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-card">
            <table className="w-full text-sm">
              <thead className="bg-primary text-primary-foreground">
                <tr>
                  <th className="p-4 text-left">Class / Stream</th>
                  <th className="p-4 text-left">Admission Fee</th>
                  <th className="p-4 text-left">Tuition</th>
                  <th className="p-4 text-left hidden md:table-cell">Notes</th>
                </tr>
              </thead>
              <tbody>
                {FEES.map((f, i) => (
                  <tr key={f.class} className={i % 2 ? "bg-surface" : ""}>
                    <td className="p-4 font-semibold text-primary">{f.class}</td>
                    <td className="p-4 text-muted-foreground">{f.admission}</td>
                    <td className="p-4 text-muted-foreground">{f.tuition}</td>
                    <td className="p-4 text-muted-foreground hidden md:table-cell">{f.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Enquiry form */}
      <section className="py-24 lg:py-32 bg-surface">
        <div className="container-page grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <SectionHeader align="left" eyebrow="Online Enquiry" title="Start your application today." description="Share a few details and our admissions team will reach out within one working day." />
            <div className="mt-8 space-y-4 text-sm">
              <div className="rounded-xl bg-card border border-border p-5">
                <div className="font-semibold text-primary">Admissions Office</div>
                <div className="text-muted-foreground mt-1">Mon – Sat · 9:00 AM – 4:00 PM</div>
              </div>
              <Link to="/contact" className="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-light">
                Prefer to visit? Plan a campus tour →
              </Link>
            </div>
          </div>
          <form
            onSubmit={(e) => { e.preventDefault(); setDone(true); }}
            className="rounded-2xl border border-border bg-card p-8 lg:p-10 space-y-5"
          >
            {done ? (
              <div className="py-10 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-success/15 text-success">
                  <CheckCircle className="h-7 w-7" />
                </div>
                <h3 className="mt-5 font-display text-2xl text-primary">Thank you!</h3>
                <p className="mt-2 text-muted-foreground">We've received your enquiry. Our admissions team will be in touch shortly.</p>
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Parent's Name" name="parent" required />
                  <Field label="Student's Name" name="student" required />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Mobile" name="mobile" type="tel" required />
                  <Field label="Email" name="email" type="email" required />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1.5">Class applying for</label>
                    <select required className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                      <option value="">Select…</option>
                      <option>Class IX</option><option>Class X</option>
                      <option>Class XI – Arts</option><option>Class XI – Science</option><option>Class XI – Commerce</option>
                    </select>
                  </div>
                  <Field label="How did you hear about us?" name="source" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">Message (optional)</label>
                  <textarea rows={4} className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <button type="submit" className="w-full rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground hover:bg-primary-light transition">
                  Submit Enquiry
                </button>
              </>
            )}
          </form>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-foreground mb-1.5">{label}{required && <span className="text-destructive"> *</span>}</label>
      <input id={name} name={name} type={type} required={required} className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
    </div>
  );
}
