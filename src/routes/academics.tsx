import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHero } from "../components/shared/PageHero";
import { SectionHeader } from "../components/shared/SectionHeader";
import { BookOpen, FlaskConical, Calculator, Download, GraduationCap } from "lucide-react";
import heroStudents from "../assets/hero-students.jpg";

export const Route = createFileRoute("/academics")({
  head: () => ({
    meta: [
      { title: "Academics — Arts, Science & Commerce | OFJC" },
      { name: "description", content: "Curriculum details for Classes IX–XII at OFJC: Arts, Science and Commerce streams, examination policy and recent board results." },
      { property: "og:title", content: "Academics at Orient Flower Senior Secondary School" },
      { property: "og:description", content: "Curriculum, departments and AHSEC results for OFJC." },
    ],
    links: [{ rel: "canonical", href: "/academics" }],
  }),
  component: Academics,
});

const STREAMS = {
  Arts: {
    icon: BookOpen,
    subjects: ["English", "Alternative English / MIL", "Political Science", "History", "Education", "Economics", "Logic & Philosophy"],
    desc: "A breadth-first stream that builds critical thinking, communication and a deep understanding of society. Ideal for careers in civil services, law, journalism and the humanities.",
  },
  Science: {
    icon: FlaskConical,
    subjects: ["English", "MIL", "Physics", "Chemistry", "Biology / Mathematics", "Computer Science", "Statistics (Optional)"],
    desc: "A practical-first programme with strong laboratory time. Prepares students for medicine, engineering, pure sciences and research careers.",
  },
  Commerce: {
    icon: Calculator,
    subjects: ["English", "MIL", "Accountancy", "Business Studies", "Economics", "Mathematics", "Banking (Optional)"],
    desc: "A modern Commerce curriculum that introduces students to accounting principles, business strategy and financial literacy — a launchpad for CA, BBA, finance and entrepreneurship.",
  },
} as const;

const DEPARTMENTS = [
  { name: "Sciences", hod: "Dr. Anjali Deka", focus: "Inquiry-based labs, NEET / JEE foundation" },
  { name: "Mathematics", hod: "Mr. Bipul Sarma", focus: "Concept clarity, problem-solving methodology" },
  { name: "Languages", hod: "Ms. Priyanka Goswami", focus: "Comprehension, composition and oration" },
  { name: "Social Sciences", hod: "Mr. Rakesh Kalita", focus: "Civic awareness, research projects" },
  { name: "Commerce", hod: "Mrs. Mridusmita Borah", focus: "Live case studies, financial literacy" },
  { name: "Computer Science", hod: "Mr. Kaustabh Hazarika", focus: "Programming, computational thinking" },
];

const RESULTS = [
  { year: "2025", class: "Class XII (AHSEC)", pass: "97%", topper: "Anushka Saikia — 96.4%" },
  { year: "2024", class: "Class XII (AHSEC)", pass: "94%", topper: "Rituraj Bora — 95.8%" },
  { year: "2025", class: "Class X (SEBA)", pass: "98%", topper: "Pranjali Das — 92%" },
];

function Academics() {
  const [stream, setStream] = useState<keyof typeof STREAMS>("Science");
  const S = STREAMS[stream];

  return (
    <>
      <PageHero
        eyebrow="Academics"
        title="Curriculum that challenges. Teaching that listens."
        description="An AHSEC-aligned programme delivered by faculty who measure success one student at a time."
        image={heroStudents}
      />

      {/* Streams tabs */}
      <section className="py-24 lg:py-32">
        <div className="container-page">
          <SectionHeader eyebrow="Higher Secondary Streams" title="Choose your pathway for Class XI & XII." />
          <div className="mt-12 flex flex-wrap justify-center gap-2 sm:gap-3">
            {(Object.keys(STREAMS) as Array<keyof typeof STREAMS>).map((k) => {
              const Icon = STREAMS[k].icon;
              const active = stream === k;
              return (
                <button
                  key={k}
                  onClick={() => setStream(k)}
                  className={`inline-flex items-center gap-2 rounded-full px-5 sm:px-6 py-3 text-sm font-semibold transition ${
                    active ? "bg-primary text-primary-foreground shadow-card" : "bg-secondary text-foreground/70 hover:bg-accent-soft"
                  }`}
                >
                  <Icon className="h-4 w-4" /> {k} Stream
                </button>
              );
            })}
          </div>

          <div key={stream} className="mt-12 grid lg:grid-cols-2 gap-10 items-start reveal">
            <div className="rounded-2xl border border-border bg-card p-8 lg:p-10">
              <div className="text-xs font-semibold uppercase tracking-widest text-accent">{stream} Stream</div>
              <h3 className="mt-3 font-display text-3xl text-primary">An overview</h3>
              <p className="mt-5 text-muted-foreground leading-relaxed">{S.desc}</p>
              <div className="mt-8 rounded-xl bg-accent-soft p-5">
                <div className="text-xs uppercase tracking-widest text-primary font-semibold">Affiliated to</div>
                <div className="mt-1 font-display text-lg text-primary">Assam Higher Secondary Education Council</div>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-surface p-8 lg:p-10">
              <h3 className="font-display text-2xl text-primary">Subjects offered</h3>
              <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {S.subjects.map((sub) => (
                  <li key={sub} className="flex items-center gap-3 rounded-lg bg-card border border-border px-4 py-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    <span className="text-sm font-medium text-foreground">{sub}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-24 bg-surface">
        <div className="container-page">
          <SectionHeader eyebrow="Departments" title="The teams behind every classroom." />
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEPARTMENTS.map((d) => (
              <div key={d.name} className="rounded-2xl border border-border bg-card p-7 hover:shadow-card hover:-translate-y-1 transition">
                <div className="grid h-11 w-11 place-items-center rounded-lg bg-primary/10 text-primary">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl text-primary">{d.name}</h3>
                <div className="mt-2 text-sm text-foreground"><span className="text-muted-foreground">HOD: </span>{d.hod}</div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{d.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Examination & results */}
      <section className="py-24 lg:py-32">
        <div className="container-page grid lg:grid-cols-2 gap-12">
          <div>
            <SectionHeader align="left" eyebrow="Examination" title="A calendar built for steady learning." description="Two unit tests, one half-yearly and one annual examination — paced so that students master concepts before they move on." />
            <ul className="mt-8 space-y-4">
              {[
                ["Unit Test I", "Late July"],
                ["Half-Yearly", "Mid September"],
                ["Unit Test II", "Late November"],
                ["Annual / Pre-Board", "February"],
              ].map(([k, v]) => (
                <li key={k} className="flex items-center justify-between rounded-xl border border-border bg-card px-5 py-4">
                  <span className="font-semibold text-primary">{k}</span>
                  <span className="text-sm text-muted-foreground">{v}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeader align="left" eyebrow="Board Results" title="Consistent results, year after year." />
            <div className="mt-8 space-y-4">
              {RESULTS.map((r) => (
                <div key={r.class + r.year} className="rounded-xl border border-border bg-card p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-widest text-accent">{r.year}</div>
                      <div className="mt-1 font-display text-lg text-primary">{r.class}</div>
                    </div>
                    <div className="font-display text-3xl text-primary">{r.pass}</div>
                  </div>
                  <div className="mt-3 text-sm text-muted-foreground">School Topper: <span className="font-semibold text-foreground">{r.topper}</span></div>
                </div>
              ))}
              <a href="#" className="inline-flex items-center gap-2 mt-2 text-sm font-semibold text-primary hover:text-primary-light">
                <Download className="h-4 w-4" /> Download full result summary (PDF)
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
