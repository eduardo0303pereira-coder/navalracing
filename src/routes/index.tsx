import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Gauge, Wrench, Cpu, Flame, Phone, MapPin, Instagram, ArrowUpRight, CheckCircle2, ClipboardCheck, Settings2, Flag, Expand, X, ChevronLeft, ChevronRight } from "lucide-react";
import hero from "@/assets/hero.jpg";
import engine from "@/assets/engine.jpg";
import storefront from "@/assets/naval-storefront.jpeg.asset.json";
import workbench from "@/assets/naval-workbench.jpeg.asset.json";
import team from "@/assets/naval-team.jpeg.asset.json";
import motorcycles from "@/assets/naval-motorcycles.jpeg.asset.json";
import entranceMat from "@/assets/naval-entrance-mat.jpeg.asset.json";
import motorcycleDetail from "@/assets/naval-motorcycle-detail.jpeg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Naval Racing — Preparação e Performance Automotiva" },
      { name: "description", content: "Preparação automotiva, remap, turbo, manutenção esportiva e acerto de performance. Conheça a Naval Racing." },
      { property: "og:title", content: "Naval Racing — Preparação e Performance Automotiva" },
      { property: "og:description", content: "Engenharia, preparação e performance automotiva." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  { icon: Cpu, title: "Remap e eletrônica", text: "Reprogramação de central e ajustes eletrônicos pensados para o conjunto do veículo." },
  { icon: Flame, title: "Turbo e motor", text: "Projetos turbo, preparação interna e montagem de motores com foco em desempenho." },
  { icon: Gauge, title: "Suspensão e freios", text: "Acertos de suspensão e sistemas de freio para entregar controle e segurança." },
  { icon: Wrench, title: "Manutenção esportiva", text: "Revisões e cuidados específicos para veículos preparados e de alta performance." },
];

const gallery = [
  { src: storefront.url, title: "Nossa fachada", alt: "Fachada da oficina Naval Racing" },
  { src: workbench.url, title: "Estrutura e ferramentas", alt: "Bancada e ferramentas da oficina Naval Racing" },
  { src: team.url, title: "Quem faz a Naval", alt: "Equipe Naval Racing na entrada da oficina" },
  { src: motorcycles.url, title: "Performance de verdade", alt: "Motocicletas esportivas dentro da oficina Naval Racing" },
  { src: entranceMat.url, title: "Nossa identidade", alt: "Tapete com a marca Naval Racing na entrada da oficina" },
  { src: motorcycleDetail.url, title: "Cuidado em cada detalhe", alt: "Detalhe de motocicleta com a marca Naval Racing" },
];

const steps = [
  { icon: ClipboardCheck, number: "01", title: "Diagnóstico", text: "Entendemos o veículo, seu estado atual e o objetivo do projeto." },
  { icon: Settings2, number: "02", title: "Planejamento", text: "Definimos a melhor solução técnica para o uso e a proposta do cliente." },
  { icon: Wrench, number: "03", title: "Execução", text: "Realizamos os serviços e ajustes de acordo com o projeto aprovado." },
  { icon: Flag, number: "04", title: "Acerto final", text: "Conferimos o conjunto e buscamos o melhor equilíbrio entre desempenho e confiabilidade." },
];

function Index() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedPhoto = selectedIndex === null ? null : gallery[selectedIndex] ?? null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedIndex(null);
      if (event.key === "ArrowLeft") {
        setSelectedIndex((current) => current === null ? null : (current - 1 + gallery.length) % gallery.length);
      }
      if (event.key === "ArrowRight") {
        setSelectedIndex((current) => current === null ? null : (current + 1) % gallery.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="absolute inset-x-0 top-0 z-20 border-b border-white/10 bg-background/35 px-6 backdrop-blur-md md:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between py-5">
          <a href="#inicio" className="font-display text-xl font-bold uppercase tracking-widest">Naval<span className="text-primary">Racing</span></a>
          <nav className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-widest text-white/80 lg:flex">
            <a className="transition hover:text-primary" href="#servicos">Serviços</a>
            <a className="transition hover:text-primary" href="#galeria">Galeria</a>
            <a className="transition hover:text-primary" href="#diferenciais">Diferenciais</a>
            <a className="transition hover:text-primary" href="#processo">Como funciona</a>
            <a className="transition hover:text-primary" href="#sobre">Sobre</a>
            <a className="transition hover:text-primary" href="#contato">Contato</a>
          </nav>
          <a href="#contato" className="rounded-sm bg-primary px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-foreground transition hover:bg-primary/90">Solicitar orçamento <ArrowUpRight className="ml-1 inline h-4 w-4" /></a>
        </div>
      </header>

      <main>
        <section id="inicio" className="relative flex min-h-[92vh] items-end overflow-hidden">
          <img src={hero} alt="Carro esportivo na oficina Naval Racing" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/65 to-background/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/25" />
          <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 pt-40 md:px-12 md:pb-28">
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.32em] text-primary"><span className="h-px w-10 bg-primary" /> Preparação e performance automotiva</p>
            <h1 className="max-w-4xl font-display text-5xl font-bold uppercase leading-[0.95] md:text-7xl lg:text-8xl">Mais potência.<br /><span className="text-primary">Zero improviso.</span></h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">Cada carro tem um objetivo. Cada projeto merece um plano técnico, execução cuidadosa e acerto pensado para entregar performance de verdade.</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#contato" className="rounded-sm bg-primary px-7 py-4 font-display text-sm font-bold uppercase tracking-widest text-primary-foreground transition hover:bg-primary/90">Agende sua avaliação <ArrowUpRight className="ml-2 inline h-4 w-4" /></a>
              <a href="#servicos" className="rounded-sm border border-white/30 px-7 py-4 font-display text-sm font-bold uppercase tracking-widest text-white transition hover:border-primary hover:text-primary">Conheça os serviços</a>
            </div>
          </div>
        </section>

        <section id="diferenciais" className="border-y border-border bg-card">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4 md:px-12">
            {[
              ["Diagnóstico técnico", "O projeto começa entendendo o carro."],
              ["Planejamento", "Soluções alinhadas ao objetivo do veículo."],
              ["Execução cuidadosa", "Atenção aos detalhes em cada etapa."],
              ["Acerto de performance", "Foco no equilíbrio do conjunto."],
            ].map(([title, text]) => (
              <div key={title} className="flex gap-4">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />
                <div><h3 className="font-display text-lg font-bold uppercase">{title}</h3><p className="mt-1 text-sm text-muted-foreground">{text}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section id="servicos" className="mx-auto max-w-7xl px-6 py-24 md:px-12">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-primary">O que fazemos</p>
            <h2 className="font-display text-4xl font-bold uppercase md:text-6xl">Performance em cada detalhe.</h2>
            <p className="mt-5 text-muted-foreground">Da manutenção ao projeto de preparação, soluções para quem busca mais do seu veículo.</p>
          </div>
          <div className="mt-12 grid gap-px bg-border sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <article key={s.title} className="group bg-background p-8 transition hover:bg-card">
                <div className="flex items-center justify-between"><s.icon className="h-9 w-9 text-primary" /><span className="font-display text-sm text-muted-foreground">0{i + 1}</span></div>
                <h3 className="mt-9 font-display text-2xl font-bold uppercase">{s.title}</h3>
                <p className="mt-3 min-h-20 leading-relaxed text-muted-foreground">{s.text}</p>
                <a href="#contato" className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary">Tenho interesse <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" /></a>
              </article>
            ))}
          </div>
        </section>

        <section id="galeria" className="border-y border-border bg-card px-6 py-24 md:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-primary">Galeria</p>
                <h2 className="font-display text-4xl font-bold uppercase md:text-6xl">Por dentro da Naval Racing.</h2>
                <p className="mt-5 text-muted-foreground">Estrutura, equipe e paixão por performance. Conheça um pouco do nosso dia a dia.</p>
              </div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Toque em uma foto para ampliar</p>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
              {gallery.map((photo, index) => (
                <button
                  key={photo.title}
                  type="button"
                  onClick={() => setSelectedIndex(index)}
                  className="group relative aspect-[3/4] overflow-hidden bg-background text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
                  aria-label={`Ampliar foto: ${photo.title}`}
                >
                  <img src={photo.src} alt={photo.alt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/5 to-transparent" />
                  <span className="absolute right-3 top-3 rounded-sm bg-background/70 p-2 text-foreground backdrop-blur-sm transition group-hover:bg-primary group-hover:text-primary-foreground">
                    <Expand className="h-4 w-4" />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 p-4 font-display text-sm font-bold uppercase tracking-wide text-foreground md:p-5 md:text-lg">{photo.title}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="processo" className="bg-card px-6 py-24 md:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-primary">Do primeiro contato ao acerto</p>
              <h2 className="font-display text-4xl font-bold uppercase md:text-6xl">Seu projeto, passo a passo.</h2>
              <p className="mt-5 text-muted-foreground">Transparência e critério técnico em cada fase do trabalho.</p>
            </div>
            <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div key={step.number} className="border-t border-border pt-6">
                  <div className="flex items-center justify-between"><span className="font-display text-4xl font-bold text-primary/70">{step.number}</span><step.icon className="h-6 w-6 text-primary" /></div>
                  <h3 className="mt-7 font-display text-2xl font-bold uppercase">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="sobre" className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:px-12">
          <div className="relative">
            <img src={engine} alt="Preparação de motor na Naval Racing" loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <div className="absolute -bottom-4 -right-4 hidden h-24 w-24 border-b-2 border-r-2 border-primary md:block" />
          </div>
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-primary">Sobre a Naval Racing</p>
            <h2 className="font-display text-4xl font-bold uppercase md:text-6xl">Paixão por carros. Compromisso com técnica.</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">Acreditamos que performance não combina com improviso. Por isso, cada projeto começa com diagnóstico, passa por planejamento e recebe atenção em cada etapa da execução.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">Nosso foco é entender o que você espera do seu carro e trabalhar em uma solução coerente com esse objetivo.</p>
            <a href="#contato" className="mt-8 inline-flex items-center gap-2 border-b border-primary pb-2 text-sm font-bold uppercase tracking-widest text-primary">Converse com a equipe <ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </section>

        <section className="relative overflow-hidden bg-primary px-6 py-16 text-primary-foreground md:px-12">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div><p className="text-xs font-bold uppercase tracking-[0.3em] opacity-75">Vamos tirar seu projeto do papel?</p><h2 className="mt-3 max-w-2xl font-display text-3xl font-bold uppercase md:text-5xl">O próximo passo da sua performance começa aqui.</h2></div>
            <a href="#contato" className="shrink-0 rounded-sm bg-background px-7 py-4 font-display text-sm font-bold uppercase tracking-widest text-foreground transition hover:opacity-90">Fale com a Naval <ArrowUpRight className="ml-2 inline h-4 w-4" /></a>
          </div>
        </section>

        <section id="contato" className="mx-auto max-w-7xl px-6 py-24 md:px-12">
          <div className="grid gap-12 md:grid-cols-[1fr_0.8fr]">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-primary">Entre em contato</p>
              <h2 className="font-display text-4xl font-bold uppercase md:text-6xl">Vamos conversar sobre seu carro?</h2>
              <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">Conte um pouco sobre seu veículo e o que você deseja fazer. Nossa equipe poderá orientar os próximos passos para avaliar seu projeto.</p>
            </div>
            <div className="space-y-6 border-t border-border pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0">
              <div className="flex items-center gap-4"><Phone className="h-6 w-6 shrink-0 text-primary" /><div><p className="text-xs uppercase tracking-widest text-muted-foreground">Telefone / WhatsApp</p><span className="mt-1 block font-semibold">(00) 00000-0000</span></div></div>
              <div className="flex items-center gap-4"><MapPin className="h-6 w-6 shrink-0 text-primary" /><div><p className="text-xs uppercase tracking-widest text-muted-foreground">Localização</p><span className="mt-1 block font-semibold">Endereço da oficina</span></div></div>
              <div className="flex items-center gap-4"><Instagram className="h-6 w-6 shrink-0 text-primary" /><div><p className="text-xs uppercase tracking-widest text-muted-foreground">Instagram</p><span className="mt-1 block font-semibold">@navalracing</span></div></div>
              <a href="#inicio" className="inline-flex items-center gap-2 pt-3 text-xs font-bold uppercase tracking-widest text-primary">Voltar ao início <ArrowUpRight className="h-4 w-4" /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border px-6 py-8 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
          <span className="font-display font-bold uppercase tracking-widest text-foreground">Naval<span className="text-primary">Racing</span></span>
          <span>© Naval Racing. Todos os direitos reservados.</span>
        </div>
      </footer>

      {selectedPhoto && selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 p-4 backdrop-blur-md md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`Foto ampliada: ${selectedPhoto.title}`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedIndex(null);
          }}
        >
          <div className="flex max-h-full w-full max-w-5xl flex-col">
            <div className="mb-3 flex items-center justify-between gap-4">
              <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{String(selectedIndex + 1).padStart(2, "0")} / {String(gallery.length).padStart(2, "0")}</span>
              <button autoFocus type="button" onClick={() => setSelectedIndex(null)} className="rounded-sm border border-border bg-card p-2 text-foreground transition hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label="Fechar foto ampliada">
                <X className="h-6 w-6" />
              </button>
            </div>
            <img src={selectedPhoto.src} alt={selectedPhoto.alt} className="min-h-0 w-full flex-1 object-contain" />
            <div className="mt-4 flex items-center justify-between gap-4">
              <button type="button" onClick={() => setSelectedIndex((selectedIndex - 1 + gallery.length) % gallery.length)} className="rounded-sm border border-border p-3 text-foreground transition hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label="Foto anterior">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <p className="text-center font-display text-lg font-bold uppercase tracking-wide md:text-2xl">{selectedPhoto.title}</p>
              <button type="button" onClick={() => setSelectedIndex((selectedIndex + 1) % gallery.length)} className="rounded-sm border border-border p-3 text-foreground transition hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label="Próxima foto">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
