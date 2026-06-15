import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "../components/shared/PageHero";
import { SectionHeader } from "../components/shared/SectionHeader";
import { Building2, BookMarked, Trophy, FlaskConical, Bus, Home } from "lucide-react";
import library from "../assets/library.jpg";
import sports from "../assets/sports.jpg";
import computerLab from "../assets/computer-lab.jpg";
import campusAerial from "../assets/campus-aerial.jpg";
import heroStudents from "../assets/hero-students.jpg";

export const Route = createFileRoute("/facilities")({
  head: () => ({
    meta: [
      { title: "Facilities — Campus, Labs, Library, Sports | OFJC" },
      { name: "description", content: "Tour our facilities: serene campus, library, science and computer labs, sports grounds, hostel and transport at Orient Flower Senior Secondary School." },
      { property: "og:title", content: "OFJC Facilities" },
      { property: "og:description", content: "A serene campus with modern labs, library, sports and safe hostel facilities." },
    ],
    links: [{ rel: "canonical", href: "/facilities" }],
  }),
  component: Facilities,
});

const FACS = [
  { icon: Building2, t: "Campus", img: campusAerial, d: "Spacious, tree-lined campus tucked away from the bustle of town — a calm setting where students can focus, play and grow. Smart-board enabled classrooms with natural ventilation." },
  { icon: BookMarked, t: "Library", img: library, d: "Over 8,000 titles across reference, fiction and competitive exam prep. Dedicated silent reading room and digital periodicals for senior students." },
  { icon: FlaskConical, t: "Science & Computer Labs", img: computerLab, d: "Separate, well-stocked labs for Physics, Chemistry, Biology and a 40-station Computer Science lab with high-speed internet." },
  { icon: Trophy, t: "Sports", img: sports, d: "Full-size cricket and football grounds, volleyball and badminton courts, indoor games room and qualified coaches for inter-school events." },
  { icon: Home, t: "Hostels", img: heroStudents, d: "Separate boys' and girls' hostels with home-cooked meals, supervised study hours and round-the-clock pastoral care." },
  { icon: Bus, t: "Connectivity", img: campusAerial, d: "Safe, frequent battery-rickshaw (Tom-Tom) service connects the campus with Biswanath town — easy access from neighbouring villages." },
];

function Facilities() {
  return (
    <>
      <PageHero
        eyebrow="Facilities"
        title="A campus designed for learning, play and care."
        description="From quiet reading rooms to active sports grounds — OFJC's facilities support every dimension of a student's life."
        image={campusAerial}
      />

      <section className="py-24 lg:py-32">
        <div className="container-page">
          <SectionHeader eyebrow="Explore" title="Everything your student needs, on one calm campus." />
          <div className="mt-16 space-y-20 lg:space-y-28">
            {FACS.map((f, i) => (
              <div key={f.t} className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
                <div className="relative">
                  <div className="absolute -inset-3 rounded-2xl gradient-gold opacity-20 blur-2xl" aria-hidden />
                  <img src={f.img} alt={f.t} loading="lazy" className="relative aspect-[4/3] w-full object-cover rounded-2xl shadow-elegant" />
                </div>
                <div>
                  <div className="grid h-12 w-12 place-items-center rounded-xl bg-primary text-primary-foreground">
                    <f.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-3xl lg:text-4xl text-primary">{f.t}</h3>
                  <p className="mt-5 text-muted-foreground leading-relaxed text-lg">{f.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
