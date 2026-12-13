import { createFileRoute } from "@tanstack/react-router";
import { Gauge, Wrench, Cpu, Flame, Phone, MapPin, Instagram } from "lucide-react";
import hero from "@/assets/hero.jpg";
import engine from "@/assets/engine.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Naval Racing — Preparação e Performance Automotiva" },
      { name: "description", content: "Naval Racing: preparação de motores, remap, turbo e acerto de suspensão para quem leva performance a sério." },
      { property: "og:title", content: "Naval Racing — Preparação e Performance Automotiva" },
      { property: "og:description", content: "Preparação de motores, remap, turbo e suspensão." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  { icon: Cpu, title: "Remap e eletrônica", text: "Reprogramação de central com aferição em dinamômetro." },
  { icon: Flame, title: "Turbo e motor", text: "Kits turbo, forjados e montagem completa de motor." },
  { icon: Gauge, title: "Suspensão e freios", text: "Acerto de suspensão, coilovers e freios de alta performance." },
  { icon: Wrench, title: "Manutenção esportiva", text: "Revisões específicas para carros preparados e de pista." },
];

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-5 md:px-12">
        <span className="font-display text-xl font-bold uppercase tracking-widest">Naval<span className="text-primary">Racing</span></span>
        <a href="#contato" className="rounded-sm bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Orçamento</a>
      </header>

      <section className="relative flex min-h-[90vh] items-end overflow-hidden">
        <img src={hero} alt="Carro esportivo na oficina Naval Racing" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-background via-background/60 to-transparent" />
        <div className="relative px-6 pb-20 md:px-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-primary">Oficina de preparação • TESTE DE SINCRONIZAÇÃO</p>
          <h1 className="max-w-3xl font-display text-5xl font-bold uppercase leading-none md:text-8xl">Mais potência. Zero improviso.</h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">Preparação automotiva com engenharia, dinamômetro e paixão por velocidade.</p>
          <a href="#contato" className="mt-8 inline-block rounded-sm bg-primary px-8 py-4 font-display text-lg uppercase tracking-wider text-primary-foreground hover:bg-primary/90">Agende sua avaliação</a>
        </div>
      </section>

      <section className="px-6 py-24 md:px-12">
        <h2 className="font-display text-4xl font-bold uppercase md:text-5xl">Serviços</h2>
        <div className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div key={s.title} className="bg-background p-8">
              <s.icon className="h-8 w-8 text-primary" />
              <h3 className="mt-6 font-display text-2xl uppercase">{s.title}</h3>
              <p className="mt-3 text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid items-center gap-12 bg-card px-6 py-24 md:grid-cols-2 md:px-12">
        <img src={engine} alt="Mecânico preparando motor turbo" loading="lazy" className="w-full rounded-sm object-cover" />
        <div>
          <h2 className="font-display text-4xl font-bold uppercase md:text-5xl">Sobre a Naval Racing</h2>
          <p className="mt-6 text-lg text-muted-foreground">Cada projeto começa com diagnóstico e termina no dinamômetro. Trabalhamos com peças de qualidade e acerto sob medida para rua, arrancada ou pista.</p>
          <div className="mt-10 grid grid-cols-3 gap-6">
            {[["+500", "carros preparados"], ["10", "anos de pista"], ["100%", "aferido em dino"]].map(([n, l]) => (
              <div key={l}><div className="font-display text-4xl text-primary">{n}</div><div className="text-sm text-muted-foreground">{l}</div></div>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="px-6 py-24 md:px-12">
        <h2 className="font-display text-4xl font-bold uppercase md:text-5xl">Fale com a gente</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="flex items-center gap-4"><Phone className="h-6 w-6 shrink-0 text-primary" /><span>(00) 00000-0000</span></div>
          <div className="flex items-center gap-4"><MapPin className="h-6 w-6 shrink-0 text-primary" /><span>Endereço da oficina</span></div>
          <div className="flex items-center gap-4"><Instagram className="h-6 w-6 shrink-0 text-primary" /><span>@navalracing</span></div>
        </div>
      </section>

      <footer className="border-t border-border px-6 py-8 text-sm text-muted-foreground md:px-12">© Naval Racing. Todos os direitos reservados.</footer>
    </div>
  );
}
