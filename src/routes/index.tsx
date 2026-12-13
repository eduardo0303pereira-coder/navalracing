import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Wrench, Cpu, Gauge, ShieldCheck, MapPin, Phone, Instagram, ArrowUpRight, ChevronLeft, ChevronRight, X, Star, Clock, MessageCircle } from "lucide-react";
import storefront from "@/assets/naval-storefront.jpeg.asset.json";
import workbench from "@/assets/naval-workbench.jpeg.asset.json";
import team from "@/assets/naval-team.jpeg.asset.json";
import motorcycles from "@/assets/naval-motorcycles.jpeg.asset.json";
import entranceMat from "@/assets/naval-entrance-mat.jpeg.asset.json";
import motorcycleDetail from "@/assets/naval-motorcycle-detail.jpeg.asset.json";
import logo from "@/assets/naval-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "NAVAL RACING" },
    { name: "description", content: "NAVAL RACING — Experiência que move. Confiança que acelera." },
    { property: "og:title", content: "NAVAL RACING" },
    { property: "og:description", content: "Experiência que move. Confiança que acelera." },
    { property: "og:type", content: "website" },
    { property: "og:image", content: "https://navalracing.lovable.app/og-image.png" },
    { property: "og:image:alt", content: "Logo oficial Naval Racing" },
    { name: "twitter:card", content: "summary" },
    { name: "twitter:title", content: "NAVAL RACING" },
    { name: "twitter:description", content: "Experiência que move. Confiança que acelera." },
    { name: "twitter:image", content: "https://navalracing.lovable.app/og-image.png" },
  ] }),
  component: Index,
});

const photos = [
  { src: storefront.url, alt: "Fachada da Naval Racing", title: "Nossa fachada" },
  { src: workbench.url, alt: "Bancada e ferramentas da oficina", title: "Nossa estrutura" },
  { src: motorcycles.url, alt: "Motocicletas na oficina", title: "Motos na oficina" },
  { src: team.url, alt: "Equipe Naval Racing", title: "Nossa equipe" },
  { src: motorcycleDetail.url, alt: "Detalhe de motocicleta", title: "Detalhes" },
  { src: entranceMat.url, alt: "Identidade visual Naval Racing", title: "Nossa marca" },
];

const services = [
  ["Revisão e manutenção", "Preventiva e corretiva.", Wrench],
  ["Diagnóstico eletrônico", "Scanner e avaliação técnica.", Cpu],
  ["Freios e componentes", "Inspeção e substituição de componentes.", ShieldCheck],
  ["Óleo, filtros e velas", "Itens essenciais para a manutenção.", Gauge],
] as const;

const brands = ["BMW Motorrad", "Triumph", "Yamaha", "MV Agusta", "Ducati", "Harley-Davidson", "Suzuki", "Moto Morini"];
const whatsapp = "5521964909083";

function Index() {
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const current = photoIndex === null ? null : photos[photoIndex];
  const [form, setForm] = useState({ name: "", bike: "", year: "", service: "", details: "" });
  const [feedback, setFeedback] = useState({ name: "", rating: "5", comment: "" });

  const sendWhatsApp = (message: string) => window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  const submitQuote = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendWhatsApp(`Olá, Naval Racing! Gostaria de solicitar um orçamento.\nNome: ${form.name}\nMoto: ${form.bike}\nAno: ${form.year}\nServiço: ${form.service}\nDetalhes: ${form.details}`);
  };
  const submitFeedback = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendWhatsApp(`Olá! Meu feedback sobre a Naval Racing:\nNome: ${feedback.name}\nNota: ${feedback.rating}/5\nComentário: ${feedback.comment}`);
  };

  return <div className="min-h-screen bg-background text-foreground">
    <header className="sticky top-0 z-40 border-b border-white/10 bg-background/95 px-4 shadow-lg backdrop-blur-md md:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 py-2.5">
        <a href="#inicio" aria-label="Naval Racing - início" className="flex shrink-0 items-center"><img src={logo.url} alt="Naval Racing" className="h-11 w-auto md:h-14" fetchPriority="high" /></a>
        <nav className="hidden items-center gap-5 text-sm font-semibold lg:flex">
          {[
            ["Serviços", "#servicos"], ["Sobre nós", "#sobre"], ["Marcas", "#marcas"], ["Galeria", "#galeria"], ["Contato", "#contato"]
          ].map(([item, href]) => <a key={item} href={href} className="py-3 text-white/85 transition hover:text-primary">{item}</a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a href="https://wa.me/5521964909083?text=Ol%C3%A1%2C%20Naval%20Racing!%20Vim%20pelo%20site." target="_blank" rel="noreferrer" aria-label="Abrir WhatsApp da Naval Racing" className="inline-flex min-h-11 items-center justify-center gap-2 border border-primary px-3 text-xs font-bold text-white transition hover:bg-primary/15 sm:px-4">
            <MessageCircle className="h-5 w-5 text-primary" /><span className="hidden sm:inline">WhatsApp</span>
          </a>
          <a href="#orcamento" className="inline-flex min-h-11 items-center justify-center gap-1 bg-primary px-3 text-xs font-bold uppercase text-primary-foreground transition hover:brightness-110 sm:px-4">Orçamento <ArrowUpRight className="h-4 w-4" /></a>
        </div>
      </div>
      <nav aria-label="Atalhos do site" className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto border-t border-white/10 py-1.5 lg:hidden">
        {[
          ["Serviços", "#servicos"], ["Sobre nós", "#sobre"], ["Marcas", "#marcas"], ["Galeria", "#galeria"], ["Peças", "#pecas"], ["Avaliações", "#avaliacoes"], ["Contato", "#contato"]
        ].map(([item, href]) => <a key={item} href={href} className="min-h-10 shrink-0 px-3 py-2 text-sm font-semibold text-white/85 transition hover:bg-white/10 hover:text-primary">{item}</a>)}
      </nav>
    </header>

    <main>
      <section id="inicio" className="relative flex min-h-[88vh] items-end overflow-hidden md:min-h-[90vh]">
        <img src={motorcycles.url} alt="Motocicletas na Naval Racing" className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/55 to-background/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 pt-32 md:px-10 md:pb-20">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-primary">Oficina especializada em motocicletas</p>
          <h1 className="max-w-3xl font-display text-4xl font-bold uppercase leading-[1.02] sm:text-6xl md:text-7xl">Experiência que move.<br/><span className="text-primary">Confiança que acelera.</span></h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 md:text-base">Mais de 25 anos de experiência em revisão, manutenção e diagnóstico de motocicletas.</p>
          <div className="mt-7">
            <a href="#servicos" className="inline-flex items-center gap-2 border border-white/50 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:border-primary hover:text-primary">Ver serviços <ArrowUpRight className="h-4 w-4"/></a>
          </div>
        </div>
      </section>

      <section id="servicos" className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div><p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-primary">O que fazemos</p><h2 className="font-display text-3xl font-bold uppercase md:text-5xl">Nossos serviços</h2></div>
          <a href="#orcamento" className="text-xs font-bold uppercase tracking-wider text-primary">Pedir orçamento <ArrowUpRight className="inline h-4 w-4" /></a>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(([title, desc, Icon]) => <article key={title} className="border border-border bg-card p-5 transition hover:border-primary/60"><Icon className="h-7 w-7 text-primary"/><h3 className="mt-5 font-display text-lg font-bold uppercase">{title}</h3><p className="mt-1 text-sm text-muted-foreground">{desc}</p></article>)}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">Também realizamos serviços mecânicos gerais e avaliação de componentes.</p>
      </section>

      <section id="sobre" className="bg-card">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 py-12 md:grid-cols-[1fr_1fr] md:items-center md:gap-12 md:px-10 md:py-16">
          <div className="relative overflow-hidden">
            <img src={team.url} alt="Hélio, conhecido como Naval, e equipe Naval Racing" loading="lazy" className="aspect-[3/4] w-full object-cover object-[center_68%] md:aspect-[4/3] md:object-center"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"/>
          </div>
          <div className="py-1">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-primary">Nossa história</p>
            <h2 className="font-display text-4xl font-bold uppercase leading-[1.02] md:text-5xl">Mais de <span className="text-primary">25 anos</span> sobre duas rodas.</h2>
            <p className="mt-3 text-sm font-bold uppercase tracking-wider text-muted-foreground">Experiência que faz história.</p>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-white/85 md:text-lg">
              <p>A Naval Racing nasceu da paixão pela mecânica e do conhecimento construído por Hélio, conhecido como Naval, ao longo de anos de experiência em concessionárias e especializações no setor motociclístico.</p>
              <p>Com o sonho de construir seu próprio negócio, deu início a essa trajetória há mais de 25 anos. Desde então, já atendemos mais de 1.000 clientes, construindo uma história baseada em experiência, dedicação e confiança.</p>
              <p>Hoje, seguimos juntos, como equipe Naval Racing, mantendo o compromisso de oferecer qualidade e cuidado em cada motocicleta que passa por nossas mãos.</p>
            </div>
            <div className="mt-7 flex flex-wrap gap-8 border-t border-white/15 pt-5">
              <div><p className="font-display text-3xl font-bold text-primary">25+</p><p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Anos de experiência</p></div>
              <div><p className="font-display text-3xl font-bold text-primary">1.000+</p><p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Clientes atendidos</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="marcas" className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-16">
        <div className="text-center"><p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-primary">Marcas atendidas</p><h2 className="font-display text-3xl font-bold uppercase md:text-5xl">Experiência multimarcas</h2></div>
        <div className="mt-8 flex flex-wrap justify-center gap-2">{brands.map((brand) => <span key={brand} className="border border-border bg-card px-4 py-3 text-xs font-bold uppercase tracking-wide sm:text-sm">{brand}</span>)}</div>
        <p className="mt-4 text-center text-xs text-muted-foreground">Consulte a disponibilidade para sua marca e modelo.</p>
      </section>

      <section id="pecas" className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 py-12 md:grid-cols-[1fr_1.3fr] md:items-center md:px-10">
          <div><p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-primary">Peças e acessórios</p><h2 className="font-display text-3xl font-bold uppercase md:text-4xl">Manutenção em dia, com as peças certas.</h2><a href="https://wa.me/5521964909083?text=Ol%C3%A1%2C%20gostaria%20de%20consultar%20pe%C3%A7as%20e%20acess%C3%B3rios." target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">Consultar disponibilidade <ArrowUpRight className="h-4 w-4"/></a></div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{["Óleos e lubrificantes", "Filtros", "Velas", "Peças de reposição", "Acessórios", "Componentes"].map((item) => <div key={item} className="border border-border px-3 py-4 text-sm font-semibold">{item}</div>)}</div>
        </div>
      </section>

      <section id="galeria" className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-primary">Nosso espaço</p><h2 className="font-display text-3xl font-bold uppercase md:text-5xl">Naval Racing em movimento</h2></div><a href="https://instagram.com/navalracingbr" target="_blank" rel="noreferrer" className="text-xs font-bold uppercase tracking-wider text-primary">@navalracingbr <ArrowUpRight className="inline h-4 w-4"/></a></div>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3">{photos.map((photo, i) => <button key={photo.title} onClick={() => setPhotoIndex(i)} className="group relative aspect-[4/3] overflow-hidden bg-card text-left"><img src={photo.src} alt={photo.alt} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/><span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"/><span className="absolute bottom-3 left-3 text-xs font-bold uppercase tracking-wider text-white">{photo.title}</span></button>)}</div>
      </section>

      <section id="avaliacoes" className="bg-card">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-2 md:px-10">
          <div><p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-primary">Avaliações</p><h2 className="font-display text-3xl font-bold uppercase md:text-4xl">A confiança dos nossos clientes importa.</h2><p className="mt-3 text-sm text-muted-foreground">Confira as avaliações no Google e conte como foi sua experiência.</p><a href="https://www.google.com/maps/search/?api=1&query=Naval+Racing+Itaipava+Petr%C3%B3polis" target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary">Ver avaliações no Google <ArrowUpRight className="h-4 w-4"/></a></div>
          <form onSubmit={submitFeedback} className="grid gap-3 sm:grid-cols-2">
            <input required aria-label="Nome" placeholder="Seu nome" value={feedback.name} onChange={e=>setFeedback({...feedback,name:e.target.value})} className="border border-border bg-background px-3 py-3 text-sm"/>
            <select aria-label="Nota" value={feedback.rating} onChange={e=>setFeedback({...feedback,rating:e.target.value})} className="border border-border bg-background px-3 py-3 text-sm">{[5,4,3,2,1].map(n=><option key={n} value={n}>{n} estrela{n>1?"s":""}</option>)}</select>
            <textarea required aria-label="Comentário" placeholder="Seu comentário" rows={2} value={feedback.comment} onChange={e=>setFeedback({...feedback,comment:e.target.value})} className="border border-border bg-background px-3 py-3 text-sm sm:col-span-2"/>
            <button className="bg-primary px-4 py-3 text-xs font-bold uppercase tracking-wider text-primary-foreground sm:col-span-2">Enviar feedback pelo WhatsApp</button>
          </form>
        </div>
      </section>

      <section id="orcamento" className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-16">
        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
          <div><p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-primary">Solicite um orçamento</p><h2 className="font-display text-3xl font-bold uppercase md:text-5xl">Sua próxima revisão começa aqui.</h2><p className="mt-3 text-sm text-muted-foreground">Preencha os dados e envie sua solicitação pelo WhatsApp.</p></div>
          <form onSubmit={submitQuote} className="grid gap-3 sm:grid-cols-2">
            <input required placeholder="Nome" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="border border-border bg-card px-3 py-3 text-sm"/>
            <input required placeholder="Marca e modelo da moto" value={form.bike} onChange={e=>setForm({...form,bike:e.target.value})} className="border border-border bg-card px-3 py-3 text-sm"/>
            <input placeholder="Ano (opcional)" value={form.year} onChange={e=>setForm({...form,year:e.target.value})} className="border border-border bg-card px-3 py-3 text-sm"/>
            <input required placeholder="Serviço desejado" value={form.service} onChange={e=>setForm({...form,service:e.target.value})} className="border border-border bg-card px-3 py-3 text-sm"/>
            <textarea placeholder="Descreva brevemente o que sua moto precisa" rows={3} value={form.details} onChange={e=>setForm({...form,details:e.target.value})} className="border border-border bg-card px-3 py-3 text-sm sm:col-span-2"/>
            <button className="bg-primary px-5 py-4 text-xs font-bold uppercase tracking-wider text-primary-foreground sm:col-span-2">Solicitar orçamento pelo WhatsApp <ArrowUpRight className="ml-1 inline h-4 w-4"/></button>
          </form>
        </div>
      </section>

      <section id="contato" className="border-t border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-2 md:px-10">
          <div><p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-primary">Onde estamos</p><h2 className="font-display text-3xl font-bold uppercase md:text-4xl">Itaipava, Petrópolis – RJ.</h2><p className="mt-3 text-sm text-muted-foreground">Estrada União e Indústria, 8786 – Itaipava, Petrópolis/RJ</p><a className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary" href="https://www.google.com/maps/search/?api=1&query=Estrada+Uni%C3%A3o+e+Ind%C3%BAstria%2C+8786%2C+Itaipava%2C+Petr%C3%B3polis%2C+RJ" target="_blank" rel="noreferrer">Abrir localização <ArrowUpRight className="h-4 w-4"/></a></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <a href="https://wa.me/5521964909083" target="_blank" rel="noreferrer" className="flex items-center gap-3"><Phone className="h-5 w-5 text-primary"/><span className="font-sans text-base font-bold tracking-tight tabular-nums text-white md:text-lg" style={{ fontFamily: "Arial, Helvetica, sans-serif" }}>(21) 96490-9083</span></a>
            <a href="https://instagram.com/navalracingbr" target="_blank" rel="noreferrer" className="flex items-center gap-3"><Instagram className="h-5 w-5 text-primary"/><span className="text-sm font-semibold">@navalracingbr</span></a>
            <div className="flex items-start gap-3 sm:col-span-2"><Clock className="h-5 w-5 text-primary"/><p className="text-sm">Segunda a sexta: 08h às 18h<br/>Sábado: 09h às 12h</p></div>
          </div>
        </div>
      </section>
    </main>

    <footer className="border-t border-border px-5 py-6 md:px-10"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row"><img src={logo.url} alt="Naval Racing" loading="lazy" className="h-7 w-auto"/><span className="text-xs text-muted-foreground">Experiência que move. Confiança que acelera. © Naval Racing.</span></div></footer>

    {photoIndex !== null && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4" role="dialog" aria-modal="true" aria-label="Galeria de fotos" onClick={e=>{if(e.target===e.currentTarget)setPhotoIndex(null);}}>
      <div className="flex max-h-full w-full max-w-5xl flex-col items-center gap-3">
        <div className="flex w-full justify-end"><button onClick={()=>setPhotoIndex(null)} aria-label="Fechar" className="p-2 text-white"><X/></button></div>
        {current && <><img src={current.src} alt={current.alt} className="max-h-[75vh] w-full object-contain"/>
        <div className="flex w-full items-center justify-between text-white"><button onClick={()=>setPhotoIndex(index => index === null ? 0 : (index - 1 + photos.length) % photos.length)} aria-label="Foto anterior" className="p-2"><ChevronLeft/></button><span className="text-sm font-bold uppercase">{current.title}</span><button onClick={()=>setPhotoIndex(index => index === null ? 0 : (index + 1) % photos.length)} aria-label="Próxima foto" className="p-2"><ChevronRight/></button></div></>}
      </div>
    </div>}
  </div>;
}
