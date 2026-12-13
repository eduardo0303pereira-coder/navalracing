import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Gauge, Wrench, Cpu, Flame, Phone, MapPin, Instagram, ArrowUpRight, CheckCircle2, ClipboardCheck, Settings2, Flag, Expand, X, ChevronLeft, ChevronRight, Star, Clock, Mail } from "lucide-react";
import logo from "@/assets/naval-logo.webp";
import storefront from "@/assets/naval-storefront.jpeg.asset.json";
import workbench from "@/assets/naval-workbench.jpeg.asset.json";
import team from "@/assets/naval-team.jpeg.asset.json";
import motorcycles from "@/assets/naval-motorcycles.jpeg.asset.json";
import entranceMat from "@/assets/naval-entrance-mat.jpeg.asset.json";
import motorcycleDetail from "@/assets/naval-motorcycle-detail.jpeg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Naval Racing — Oficina Especializada em Motos" },
      { name: "description", content: "Oficina especializada em motocicletas: manutenção, preparação, performance e peças. Conheça a Naval Racing." },
      { property: "og:title", content: "Naval Racing — Oficina Especializada em Motos" },
      { property: "og:description", content: "Serviços, performance e peças para motocicletas." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  { icon: Wrench, title: "Revisão de motocicletas", text: "Revisão e manutenção para cuidar da sua moto e acompanhar suas necessidades." },
  { icon: Cpu, title: "Diagnóstico eletrônico", text: "Diagnóstico eletrônico com scanner para auxiliar na identificação de falhas." },
  { icon: Settings2, title: "Manutenção preventiva e corretiva", text: "Cuidados mecânicos para conservação, funcionamento e correção de problemas." },
  { icon: Gauge, title: "Freios e componentes", text: "Troca de óleo e filtros, substituição de velas, revisão dos freios e avaliação de componentes." },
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
  { icon: ClipboardCheck, number: "01", title: "Diagnóstico", text: "Entendemos a motocicleta, seu estado atual e o que você precisa." },
  { icon: Settings2, number: "02", title: "Planejamento", text: "Alinhamos os serviços às necessidades da moto e ao objetivo do cliente." },
  { icon: Wrench, number: "03", title: "Execução", text: "Executamos os serviços e ajustes combinados." },
  { icon: Flag, number: "04", title: "Acerto final", text: "Conferimos o serviço e verificamos os pontos envolvidos na execução." },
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
          <a href="#inicio" className="flex items-center" aria-label="Naval Racing - início"><img src={logo} alt="Naval Racing" className="h-10 w-auto object-contain md:h-12" /></a>
          <nav className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-widest text-white/80 lg:flex">
            <a className="transition hover:text-primary" href="#servicos">Serviços</a>\n            <a className="transition hover:text-primary" href="#pecas">Peças</a>\n            <a className="transition hover:text-primary" href="#avaliacoes">Avaliações</a>
            <a className="transition hover:text-primary" href="#galeria">Galeria</a>
            <a className="transition hover:text-primary" href="#marcas">Marcas</a>
            <a className="transition hover:text-primary" href="#processo">Como funciona</a>
            <a className="transition hover:text-primary" href="#sobre">Sobre</a>
            <a className="transition hover:text-primary" href="#contato">Contato</a>
          </nav>
          <a href="#contato" className="rounded-sm bg-primary px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-foreground transition hover:bg-primary/90">Solicitar orçamento <ArrowUpRight className="ml-1 inline h-4 w-4" /></a>
        </div>
      </header>

      <main>
        <section id="inicio" className="relative flex min-h-[92vh] items-end overflow-hidden">
          <img src={motorcycles.url} alt="Motocicletas na oficina Naval Racing" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/65 to-background/15" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/25" />
          <div className="relative mx-auto w-full max-w-7xl px-6 pb-20 pt-40 md:px-12 md:pb-28">
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.32em] text-primary"><span className="h-px w-10 bg-primary" /> Naval Racing</p>
            <h1 className="max-w-4xl font-display text-5xl font-bold uppercase leading-[0.95] md:text-7xl lg:text-8xl">Experiência que move.<br /><span className="text-primary">Confiança que acelera.</span></h1>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-white/75 md:text-lg">Mais de 25 anos de experiência no universo das motocicletas. A Naval Racing trabalha com revisão, manutenção e diagnóstico, unindo experiência, tecnologia e conhecimento técnico. Soluções para diferentes fabricantes, com foco em qualidade, confiança e atendimento personalizado.</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#contato" className="rounded-sm bg-primary px-7 py-4 font-display text-sm font-bold uppercase tracking-widest text-primary-foreground transition hover:bg-primary/90">Solicite um orçamento <ArrowUpRight className="ml-2 inline h-4 w-4" /></a>
              <a href="#servicos" className="rounded-sm border border-white/30 px-7 py-4 font-display text-sm font-bold uppercase tracking-widest text-white transition hover:border-primary hover:text-primary">Conheça os serviços</a>
            </div>
          </div>
        </section>

        <section id="diferenciais" className="border-y border-border bg-card">
          <div className="mx-auto grid max-w-7xl gap-8 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4 md:px-12">
            {[
              ["Diagnóstico técnico", "Entendemos a moto e a necessidade do cliente."],
              ["Planejamento", "Serviços adequados ao uso e ao objetivo da moto."],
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

        <section id="marcas" className="border-y border-border bg-background px-6 py-20 md:px-12">
          <div className="mx-auto max-w-7xl text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-primary">Marcas atendidas</p>
            <h2 className="font-display text-4xl font-bold uppercase md:text-5xl">Experiência com diferentes fabricantes.</h2>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {["BMW Motorrad", "Triumph", "Yamaha", "MV Agusta", "Ducati", "Harley-Davidson", "Suzuki", "Moto Morini"].map((brand) => <span key={brand} className="border border-border px-5 py-3 font-display text-sm font-bold uppercase tracking-wide">{brand}</span>)}
            </div>
            <p className="mt-6 text-sm text-muted-foreground">Consulte nossa equipe para confirmar o atendimento para sua marca e modelo.</p>
          </div>
        </section>

        <section id="pecas" className="mx-auto max-w-7xl px-6 py-20 md:px-12">
          <div className="grid gap-10 md:grid-cols-2 md:items-center">
            <div><p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-primary">Peças e acessórios</p><h2 className="font-display text-4xl font-bold uppercase md:text-5xl">Tudo para a manutenção e conservação da sua motocicleta.</h2><p className="mt-5 text-muted-foreground">Consulte disponibilidade e valores diretamente com nossa equipe.</p><a href="https://wa.me/5521964909083?text=Ol%C3%A1%2C%20gostaria%20de%20consultar%20pe%C3%A7as%20e%20acess%C3%B3rios." target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 bg-primary px-6 py-3 text-sm font-bold uppercase tracking-widest text-primary-foreground">Consultar pelo WhatsApp <ArrowUpRight className="h-4 w-4" /></a></div>
            <div className="grid grid-cols-2 gap-3">{["Óleos e lubrificantes", "Filtros de óleo e ar", "Velas de ignição", "Peças de reposição", "Acessórios para motos", "Componentes de manutenção"].map((item) => <div key={item} className="flex min-h-24 items-center gap-3 border border-border bg-card p-4"><CheckCircle2 className="h-5 w-5 shrink-0 text-primary" /><span className="font-semibold">{item}</span></div>)}</div>
          </div>
        </section>

        <section id="galeria" className="border-y border-border bg-card px-6 py-24 md:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-primary">Galeria</p>
                <h2 className="font-display text-4xl font-bold uppercase md:text-6xl">Por dentro da Naval Racing.</h2>
                <p className="mt-5 text-muted-foreground">Naval Racing em movimento: nossa estrutura, equipe, motocicletas e o dia a dia da oficina.</p>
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
            <img src={team.url} alt="Equipe Naval Racing na entrada da oficina" loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <div className="absolute -bottom-4 -right-4 hidden h-24 w-24 border-b-2 border-r-2 border-primary md:block" />
          </div>
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-primary">Sobre a Naval Racing</p>
            <h2 className="font-display text-4xl font-bold uppercase md:text-6xl">Paixão por motos. Compromisso com técnica.</h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">A Naval Racing construiu sua trajetória com experiência e compromisso no segmento motociclístico. Somos especializados em revisão, manutenção preventiva e corretiva, diagnóstico eletrônico e serviços mecânicos gerais, especialmente em motocicletas de média e alta cilindrada.</p>
            <p className="mt-4 leading-relaxed text-muted-foreground">Nosso compromisso é oferecer qualidade, transparência e confiança em cada atendimento.</p>
            <a href="#contato" className="mt-8 inline-flex items-center gap-2 border-b border-primary pb-2 text-sm font-bold uppercase tracking-widest text-primary">Converse com a equipe <ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </section>

        <section id="avaliacoes" className="border-y border-border bg-card px-6 py-20 md:px-12">
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
            <div><p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-primary">Avaliações e feedback</p><h2 className="font-display text-4xl font-bold uppercase md:text-5xl">A confiança de nossos clientes faz parte da nossa história.</h2><p className="mt-5 text-muted-foreground">Sua opinião é muito importante para nós. Confira as avaliações no Google e compartilhe sua experiência com a Naval Racing.</p><a href="https://www.google.com/maps/search/?api=1&query=Naval+Racing+Itaipava+Petr%C3%B3polis" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 border-b border-primary pb-2 text-sm font-bold uppercase tracking-widest text-primary">Ver avaliações no Google <ArrowUpRight className="h-4 w-4" /></a></div>
            <form onSubmit={sendFeedback} className="space-y-4 border border-border bg-background p-6">
              <h3 className="font-display text-2xl font-bold uppercase">Conte como foi sua experiência</h3>
              <label className="block text-sm font-semibold">Nome<input required value={feedback.name} onChange={(e) => setFeedback({...feedback,name:e.target.value})} className="mt-2 w-full border border-border bg-card px-4 py-3 outline-none focus:border-primary" placeholder="Seu nome" /></label>
              <label className="block text-sm font-semibold">Sua nota<select value={feedback.rating} onChange={(e) => setFeedback({...feedback,rating:e.target.value})} className="mt-2 w-full border border-border bg-card px-4 py-3 outline-none focus:border-primary">{[5,4,3,2,1].map(n=><option key={n} value={n}>{n} estrela{n>1?"s":""}</option>)}</select></label>
              <label className="block text-sm font-semibold">Comentário<textarea required rows={3} value={feedback.comment} onChange={(e) => setFeedback({...feedback,comment:e.target.value})} className="mt-2 w-full border border-border bg-card px-4 py-3 outline-none focus:border-primary" placeholder="Escreva seu comentário" /></label>
              <button type="submit" className="w-full bg-primary px-6 py-3 text-sm font-bold uppercase tracking-widest text-primary-foreground">Enviar feedback pelo WhatsApp</button>
              <p className="text-xs text-muted-foreground">Seu comentário será enviado à equipe pelo WhatsApp. Para publicar uma avaliação pública, utilize o link do Google.</p>
            </form>
          </div>
        </section>

        <section className="relative overflow-hidden bg-primary px-6 py-16 text-primary-foreground md:px-12">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div><p className="text-xs font-bold uppercase tracking-[0.3em] opacity-75">Vamos tirar seu projeto do papel?</p><h2 className="mt-3 max-w-2xl font-display text-3xl font-bold uppercase md:text-5xl">Sua próxima revisão começa aqui.</h2></div>
            <a href="#contato" className="shrink-0 rounded-sm bg-background px-7 py-4 font-display text-sm font-bold uppercase tracking-widest text-foreground transition hover:opacity-90">Fale com a Naval <ArrowUpRight className="ml-2 inline h-4 w-4" /></a>
          </div>
        </section>

        <section id="orcamento" className="bg-card px-6 py-24 md:px-12">
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2">
            <div><p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-primary">Solicite um orçamento</p><h2 className="font-display text-4xl font-bold uppercase md:text-6xl">Sua próxima revisão começa aqui.</h2><p className="mt-6 leading-relaxed text-muted-foreground">Informe os dados da sua motocicleta e o serviço desejado. Nossa equipe receberá sua solicitação pelo WhatsApp.</p></div>
            <form onSubmit={sendQuote} className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold">Nome<input required value={quote.name} onChange={(e)=>setQuote({...quote,name:e.target.value})} className="mt-2 w-full border border-border bg-background px-4 py-3 outline-none focus:border-primary" placeholder="Seu nome" /></label>
              <label className="text-sm font-semibold">Marca e modelo da moto<input required value={quote.bike} onChange={(e)=>setQuote({...quote,bike:e.target.value})} className="mt-2 w-full border border-border bg-background px-4 py-3 outline-none focus:border-primary" placeholder="Ex.: BMW S 1000 RR" /></label>
              <label className="text-sm font-semibold">Ano<input required value={quote.year} onChange={(e)=>setQuote({...quote,year:e.target.value})} className="mt-2 w-full border border-border bg-background px-4 py-3 outline-none focus:border-primary" placeholder="Ano da moto" /></label>
              <label className="text-sm font-semibold">Serviço desejado<input required value={quote.service} onChange={(e)=>setQuote({...quote,service:e.target.value})} className="mt-2 w-full border border-border bg-background px-4 py-3 outline-none focus:border-primary" placeholder="Revisão, diagnóstico..." /></label>
              <label className="text-sm font-semibold sm:col-span-2">Descrição da necessidade<textarea rows={4} value={quote.details} onChange={(e)=>setQuote({...quote,details:e.target.value})} className="mt-2 w-full border border-border bg-background px-4 py-3 outline-none focus:border-primary" placeholder="Conte um pouco sobre o que sua moto precisa" /></label>
              <button type="submit" className="sm:col-span-2 flex items-center justify-center gap-2 bg-primary px-6 py-4 text-sm font-bold uppercase tracking-widest text-primary-foreground">Solicitar orçamento pelo WhatsApp <ArrowUpRight className="h-4 w-4" /></button>
            </form>
          </div>
        </section>

        <section id="contato" className="mx-auto max-w-7xl px-6 py-24 md:px-12">
          <div className="grid gap-12 md:grid-cols-[1fr_0.8fr]">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-primary">Entre em contato</p>
              <h2 className="font-display text-4xl font-bold uppercase md:text-6xl">Vamos conversar sobre sua moto?</h2>
              <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">Conte qual é a sua moto e o serviço que procura. Nossa equipe poderá orientar os próximos passos.</p>
            </div>
            <div className="space-y-6 border-t border-border pt-8 md:border-l md:border-t-0 md:pl-10 md:pt-0">
              <div className="flex items-center gap-4"><Phone className="h-6 w-6 shrink-0 text-primary" /><div><p className="text-xs uppercase tracking-widest text-muted-foreground">Telefone / WhatsApp</p><span className="mt-1 block font-semibold">(21) 96490-9083</span></div></div>
              <div className="flex items-center gap-4"><MapPin className="h-6 w-6 shrink-0 text-primary" /><div><p className="text-xs uppercase tracking-widest text-muted-foreground">Localização</p><span className="mt-1 block font-semibold">Estrada União e Indústria, 8786 – Itaipava, Petrópolis/RJ</span></div></div>
              <div className="flex items-center gap-4"><Instagram className="h-6 w-6 shrink-0 text-primary" /><div><p className="text-xs uppercase tracking-widest text-muted-foreground">Instagram</p><span className="mt-1 block font-semibold">@navalracingbr</span></div></div>
              <div className="flex items-start gap-4"><Clock className="h-6 w-6 shrink-0 text-primary" /><div><p className="text-xs uppercase tracking-widest text-muted-foreground">Horário de funcionamento</p><span className="mt-1 block font-semibold">Segunda a sexta: 08h às 18h</span><span className="block font-semibold">Sábado: 09h às 12h</span></div></div>
              <a href="https://www.google.com/maps/search/?api=1&query=Estrada+Uni%C3%A3o+e+Ind%C3%BAstria%2C+8786%2C+Itaipava%2C+Petr%C3%B3polis%2C+RJ" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 pt-3 text-xs font-bold uppercase tracking-widest text-primary">Ver localização no mapa <ArrowUpRight className="h-4 w-4" /></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border px-6 py-8 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
          <img src={logo} alt="Naval Racing" className="h-10 w-auto object-contain" />
          <span>Experiência que move. Confiança que acelera. · © Naval Racing. Todos os direitos reservados.</span>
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
