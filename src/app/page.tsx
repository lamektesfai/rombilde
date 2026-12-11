import Image from "next/image";
import Link from "next/link";
import ScrollAnimations from "@/components/ScrollAnimations";

const stiler = [
  { navn: "Skandinavisk", bilde: "/stiler/skandinavisk.jpg" },
  { navn: "Industriell", bilde: "/stiler/industriell.jpg" },
  { navn: "Boho", bilde: "/stiler/boho.jpg" },
  { navn: "Rustikk", bilde: "/stiler/rustikk.jpg" },
];

const fakta = [
  { tall: "20–60 sek.", tekst: "fra opplastet bilde til ferdig resultat" },
  { tall: "8 stiler", tekst: "å velge mellom i bestillingsskjemaet" },
  { tall: "fra 129 kr", tekst: "per bilde, uten abonnement" },
];

const trinn = [
  {
    tall: "01",
    tittel: "Last opp et bilde",
    tekst: "Ta et bilde av rommet med mobilen – tomt eller møblert.",
  },
  {
    tall: "02",
    tittel: "Velg stil",
    tekst: "Velg romtype og innredningsstil som passer boligen din.",
  },
  {
    tall: "03",
    tittel: "Betal med Vipps",
    tekst: "Rask og trygg betaling, uten abonnement.",
  },
  {
    tall: "04",
    tittel: "Få resultatet",
    tekst: "På 20–60 sekunder: et møblert bilde klart for Finn.no.",
  },
];

const fototips = [
  {
    tittel: "Ikke bruk vidvinkel",
    tekst:
      "Unngå ultra-wide-funksjonen på mobilen. Den forvrenger rommet og gjør at bildet ikke stemmer med virkeligheten.",
  },
  {
    tittel: "Hold kameraet vannrett",
    tekst:
      "Unngå å vippe kameraet opp eller ned. Vipper du oppover, vil veggene se ut som de faller bakover.",
  },
  {
    tittel: "Ta bildet fra hoftehøyde",
    tekst:
      "Ta bildene stående, fra omtrent hoftehøyde. Det gir et naturlig perspektiv for den som ser på bildene.",
  },
  {
    tittel: "Bruk hjørnene i rommet",
    tekst:
      "Plasser deg i et hjørne av rommet. Da får du med deg mest mulig av rommet og skaper en god romfølelse.",
  },
];

const priser = [
  {
    navn: "Tomt rom",
    pris: "129 kr",
    beskrivelse: "Per bilde av et tomt rom.",
    href: "/last-opp?rom=empty",
  },
  {
    navn: "Møblert rom",
    pris: "179 kr",
    beskrivelse: "Per bilde – vi fjerner møblene digitalt før vi møblerer på nytt.",
    href: "/last-opp?rom=furnished",
  },
  {
    navn: "Boligpakke",
    pris: "449 kr",
    beskrivelse: "5 bilder samlet – vår mest populære pakke.",
    fremhevet: true,
    href: "/last-opp?pakke=boligpakke",
  },
  {
    navn: "Full pakke",
    pris: "699 kr",
    beskrivelse: "10 bilder samlet for hele boligen.",
    href: "/last-opp?pakke=fullPakke",
  },
];

const eyebrow = "font-mono text-xs uppercase tracking-[0.12em] text-ink-soft";
const h2 = "font-heading text-3xl font-bold leading-tight sm:text-[42px]";

export default function Home() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <header className="flex h-20 items-center justify-between px-6 sm:px-14">
        <Link
          href="/"
          className="font-heading text-[22px] font-bold uppercase tracking-[0.04em]"
        >
          Rombilde
        </Link>
        <nav className="hidden items-center gap-9 text-sm md:flex">
          <a href="#stiler" className="hover:text-pine">Stiler</a>
          <a href="#hvordan" className="hover:text-pine">Hvordan det funker</a>
          <a href="#priser" className="hover:text-pine">Priser</a>
        </nav>
        <Link
          href="/last-opp"
          className="bg-pine px-6 py-[11px] text-sm font-medium text-paper transition hover:bg-pine-light"
        >
          Last opp bilde
        </Link>
      </header>

      <section className="px-6 pb-16 pt-6 sm:px-14 sm:pb-[72px]">
        <div className="mx-auto grid max-w-[1260px] grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-x-6">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <span className={eyebrow}>AI-møblering for boligsalg</span>
            <h1 className="font-heading text-[40px] font-bold leading-[1.04] [text-wrap:balance] sm:text-5xl lg:text-[62px]">
              Vis boligen slik den kan bli.
            </h1>
            <p className="max-w-[440px] text-[17px] text-ink-soft">
              Last opp et bilde av et tomt eller møblert rom og få det tilbake
              møblert på under ett minutt. Laget for deg som selger uten megler.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/last-opp"
                className="bg-pine px-[30px] py-[15px] text-[15px] font-medium text-paper transition hover:bg-pine-light"
              >
                Last opp bilde
              </Link>
              <a
                href="#hvordan"
                className="border border-pine px-[30px] py-[14px] text-[15px] font-medium transition hover:bg-pine hover:text-paper"
              >
                Se hvordan det funker
              </a>
            </div>
            <div className="flex gap-3.5 pt-4">
              {stiler.map((stil) => (
                <div key={stil.navn} className="flex flex-col gap-[5px]">
                  <div className="relative h-[68px] w-[68px] sm:h-[76px] sm:w-[76px]">
                    <Image
                      src={stil.bilde}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="76px"
                    />
                  </div>
                  <span className="text-[11px] text-ink-soft">{stil.navn}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:col-span-7">
            <div className="relative h-[340px] sm:h-[520px] lg:h-[640px]">
              <Image
                src="/eksempel/etter.webp"
                alt="Ferdig AI-møblert kjøkken på loft"
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 700px, 100vw"
              />
            </div>
            <div className="absolute bottom-4 left-4 bg-paper p-2 shadow-[0_8px_28px_rgba(31,36,32,0.2)] lg:-left-10 lg:bottom-8">
              <div className="relative h-[130px] w-[104px] sm:h-[190px] sm:w-[150px]">
                <Image
                  src="/eksempel/for.jpg"
                  alt="Rommet før møblering"
                  fill
                  className="object-cover"
                  sizes="150px"
                />
              </div>
              <span className="block pt-1.5 font-mono text-[11px] uppercase tracking-[0.1em]">
                Før
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-sand-light px-6 py-12 sm:px-14">
        <div className="mx-auto grid max-w-[1260px] grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-6">
          {fakta.map((f) => (
            <div key={f.tall} className="flex flex-col gap-0.5">
              <span className="font-mono text-[28px] sm:text-[34px]">{f.tall}</span>
              <span className="text-sm text-ink-soft">{f.tekst}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="stiler" className="px-6 pb-[88px] pt-24 sm:px-14">
        <div className="mx-auto flex max-w-[1260px] flex-col gap-10">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 data-animate className={`${h2} max-w-[520px]`}>
              Samme rom i fire stiler.
            </h2>
            <p data-animate className="max-w-[360px] text-[15px] text-ink-soft">
              Flere stiler finnes i bestillingsskjemaet.
            </p>
          </div>
          <div data-animate-group className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {stiler.map((stil) => (
              <div key={stil.navn} data-animate-item className="flex flex-col gap-3">
                <div className="relative aspect-[3/4] w-full">
                  <Image
                    src={stil.bilde}
                    alt={`Kjøkken i ${stil.navn.toLowerCase()} stil`}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 300px, 50vw"
                  />
                </div>
                <span className="font-heading text-lg font-bold">{stil.navn}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="hvordan" className="bg-paper-2 px-6 py-[88px] sm:px-14">
        <div className="mx-auto flex max-w-[1260px] flex-col gap-10">
          <h2 data-animate className={h2}>Hvordan det funker</h2>
          <div
            data-animate-group
            className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            {trinn.map((steg) => (
              <div
                key={steg.tall}
                data-animate-item
                className="flex flex-col gap-2 border-t-2 border-pine pt-[18px]"
              >
                <span className="font-mono text-[28px] text-pine">{steg.tall}</span>
                <span className="font-heading text-[19px] font-bold">{steg.tittel}</span>
                <span className="text-sm text-ink-soft">{steg.tekst}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="fototips" className="px-6 py-[88px] sm:px-14">
        <div className="mx-auto flex max-w-[1260px] flex-col gap-10">
          <div className="flex flex-col gap-3">
            <h2 data-animate className={h2}>Tips for et godt bilde</h2>
            <p data-animate className="max-w-xl text-[15px] text-ink-soft">
              Resultatet blir bare så bra som bildet du starter med. Følg disse
              fire tipsene før du laster opp.
            </p>
          </div>
          <div
            data-animate-group
            className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            {fototips.map((tips, index) => (
              <div
                key={tips.tittel}
                data-animate-item
                className="flex flex-col gap-2 border-t border-line pt-[18px]"
              >
                <span className="font-mono text-sm text-ink-soft">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="font-heading text-[19px] font-bold">{tips.tittel}</span>
                <span className="text-sm text-ink-soft">{tips.tekst}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="priser" className="bg-paper-2 px-6 py-24 sm:px-14">
        <div className="mx-auto flex max-w-[1260px] flex-col gap-8">
          <h2 data-animate className={h2}>Priser</h2>
          <div data-animate-group className="flex flex-col">
            {priser.map((pakke, index) => (
              <Link
                key={pakke.navn}
                href={pakke.href}
                data-animate-item
                className={`flex items-center justify-between gap-6 transition ${
                  pakke.fremhevet
                    ? "bg-ink-soft px-6 py-[22px] text-paper"
                    : `border-t border-line py-[22px] hover:bg-sand-light/50 ${
                        index === priser.length - 1 ? "border-b" : ""
                      }`
                }`}
              >
                <span className="flex flex-col">
                  <span className="font-heading text-[21px] font-bold">{pakke.navn}</span>
                  <span
                    className={`text-sm ${pakke.fremhevet ? "text-sand-light" : "text-ink-soft"}`}
                  >
                    {pakke.beskrivelse}
                  </span>
                </span>
                <span className="font-mono text-2xl sm:text-[26px]">{pakke.pris}</span>
              </Link>
            ))}
          </div>
          <p className="text-sm text-ink-soft">
            Ingen abonnement. Du betaler kun for bildene du bruker, med Vipps.
          </p>
        </div>
      </section>

      <section
        id="last-opp"
        className="flex flex-col items-center gap-5 bg-pine px-6 py-20 text-center text-paper sm:px-14"
      >
        <h2 className="font-heading text-3xl font-bold leading-tight sm:text-[40px]">
          Klar til å møblere rommet ditt?
        </h2>
        <p className="text-base text-sand-light">
          Last opp et bilde og se forskjellen selv.
        </p>
        <Link
          href="/last-opp"
          className="bg-paper px-8 py-[15px] text-[15px] font-medium text-pine transition hover:bg-sand-light"
        >
          Kom i gang
        </Link>
      </section>

      <ScrollAnimations />

      <footer className="flex flex-col items-center justify-between gap-3 px-6 py-8 text-[13px] text-ink-soft sm:flex-row sm:px-14">
        <span>© {new Date().getFullYear()} Rombilde</span>
        <span className="flex gap-6">
          <Link href="/vilkar" className="hover:text-pine">Vilkår for kjøp</Link>
          <Link href="/personvern" className="hover:text-pine">Personvern</Link>
        </span>
      </footer>
    </main>
  );
}
