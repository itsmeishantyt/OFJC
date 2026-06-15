import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/shared/PageHero";
import { SectionHeader } from "../components/shared/SectionHeader";
import { Target, Eye, Heart, Award, Users, Sparkles } from "lucide-react";
import principal from "../assets/principal.jpg";
import campusAerial from "../assets/campus-aerial.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About OFJC — Vision, Leadership & History" },
      { name: "description", content: "Learn about Orient Flower Senior Secondary School — our mission, values, leadership and 20-year journey in Biswanath, Assam." },
      { property: "og:title", content: "About Orient Flower Senior Secondary School" },
      { property: "og:description", content: "Mission, vision, leadership and the story behind OFJC." },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

const VALUES = [
  { icon: Award, t: "Excellence", d: "Pursuing the highest standards in every classroom and every field." },
  { icon: Heart, t: "Compassion", d: "Building a campus where every child feels safe and respected." },
  { icon: Users, t: "Community", d: "Honouring our place in Biswanath through service and partnership." },
  { icon: Sparkles, t: "Integrity", d: "Doing the right thing — in study, in sport, in life." },
];

const TIMELINE = [
  { year: "2004", title: "Founded", text: "Orient Flower Junior College opens its doors as the first private junior college in Biswanath District." },
  { year: "2008", title: "AHSEC Recognition", text: "Formally recognised by the Assam Higher Secondary Education Council." },
  { year: "2012", title: "Science Stream Expanded", text: "Dedicated Physics, Chemistry and Biology laboratories inaugurated." },
  { year: "2017", title: "Hostel Facilities", text: "Separate boys' and girls' hostels open to support students from neighbouring districts." },
  { year: "2024", title: "Two Decades Strong", text: "Celebrating 20 years of educating the next generation of leaders." },
];

function About() {
  return (
    <>
      <PageHero
        eyebrow="About OFJC"
        title="Two decades of nurturing scholars in the heart of Biswanath."
        description="A close-knit, AHSEC-affiliated institution where rigorous academics meet genuine care for every student."
        image={campusAerial}
      />

      {/* Mission/Vision */}
      <section className="py-24 lg:py-32">
        <div className="container-page grid md:grid-cols-2 gap-6">
          {[
            { icon: Target, label: "Our Mission", body: "To prepare confident, ethical young women and men who pursue knowledge with curiosity, act with integrity, and contribute meaningfully to their communities." },
            { icon: Eye, label: "Our Vision", body: "To be the most trusted senior secondary institution in upper Assam — known for academic excellence, character formation, and an unwavering commitment to every learner." },
          ].map((b) => (
            <div key={b.label} className="rounded-2xl border border-border bg-card p-8 lg:p-10">
              <div className="grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground">
                <b.icon className="h-5 w-5" />
              </div>
              <h2 className="mt-6 font-display text-2xl sm:text-3xl text-primary">{b.label}</h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-surface">
        <div className="container-page">
          <SectionHeader eyebrow="Core Values" title="The four pillars of an OFJC education." />
          <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v) => (
              <div key={v.t} className="rounded-2xl bg-card border border-border p-7 text-center hover:border-accent transition">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent-soft text-primary">
                  <v.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl text-primary">{v.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principal */}
      <section className="py-24 lg:py-32">
        <div className="container-page grid lg:grid-cols-[1fr_1.4fr] gap-12 items-center">
          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl gradient-gold opacity-30 blur-2xl" aria-hidden />
            <img src={principal} alt="Principal of OFJC" loading="lazy" className="relative aspect-[4/5] w-full object-cover rounded-2xl shadow-elegant" />
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-light">Principal's Message</div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl text-primary">"Every child arrives with a quiet brilliance. Our job is to make sure it is seen."</h2>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>
                At Orient Flower, we measure success not only in board results — though we are proud of those — but
                in the quiet moments: a shy student answering a question, a young scientist running her first
                experiment, a debater finding her voice.
              </p>
              <p>
                I invite you to visit our campus, meet our faculty and see the warmth that defines us. Whether your
                child joins us in Class IX or for the higher secondary years, you can expect honesty, attention
                and genuine partnership from our team.
              </p>
            </div>
            <div className="mt-8 border-l-4 border-accent pl-5">
              <div className="font-display text-xl text-primary">Mrs. Meenadevi Bhattacharya</div>
              <div className="text-sm text-muted-foreground">Principal · Orient Flower Senior Secondary School</div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 lg:py-32 bg-surface">
        <div className="container-page">
          <SectionHeader eyebrow="Our Journey" title="Milestones in two decades of teaching." />
          <div className="mt-16 max-w-3xl mx-auto relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-border md:left-1/2" aria-hidden />
            <div className="space-y-12">
              {TIMELINE.map((t, i) => (
                <div key={t.year} className={`relative md:grid md:grid-cols-2 md:gap-12 ${i % 2 === 0 ? "" : "md:[&>*:first-child]:order-2"}`}>
                  <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-8" : "md:pl-8"}`}>
                    <div className="font-display text-3xl text-accent">{t.year}</div>
                    <h3 className="mt-2 font-display text-xl text-primary">{t.title}</h3>
                    <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{t.text}</p>
                  </div>
                  <div className="hidden md:block" />
                  <div className="absolute left-4 top-1.5 -translate-x-1/2 grid h-3 w-3 rounded-full bg-accent ring-4 ring-surface md:left-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mandatory disclosure */}
      <section className="py-24">
        <div className="container-page">
          <SectionHeader eyebrow="Mandatory Disclosure" title="Affiliation & institutional details." />
          <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-card">
            <table className="w-full text-sm">
              <tbody>
                {[
                  ["Name of the Institution", "Orient Flower Senior Secondary School"],
                  ["Affiliation", "Assam Higher Secondary Education Council (AHSEC)"],
                  ["Permission", "Permitted by DPI, Govt. of Assam"],
                  ["Registration", "Reg. under Societies Registration Act XXI, 1860"],
                  ["Classes", "IX – XII (Arts, Science, Commerce)"],
                  ["Year of Establishment", "2004"],
                  ["Address", "Kochgaon, Biswanath Chariali, Assam – 784176"],
                  ["Principal", "Mrs. Meenadevi Bhattacharya"],
                  ["Status", "Tobacco-Free Campus · Anti-Ragging Campus"],
                ].map(([k, v], i) => (
                  <tr key={k} className={i % 2 ? "bg-surface" : ""}>
                    <th className="text-left p-4 lg:p-5 font-semibold text-primary w-1/3 align-top">{k}</th>
                    <td className="p-4 lg:p-5 text-muted-foreground">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
