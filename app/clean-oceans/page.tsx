import type { Metadata } from "next";
import { ButtonLink, Container } from "@/components/ui";
import Image from "next/image";
import { images } from "@/content/images";

export const metadata: Metadata = {
  title: "ZERO x Clean Oceans",
  description:
    "Une coque bleue en plastique marin recyclé, collecté avec l'association Clean Oceans. 100 % des revenus nets reversés.",
  alternates: { canonical: "/clean-oceans" },
};

const steps = [
  {
    title: "Collecter",
    text: "L'association Clean Oceans collecte les déchets plastiques en mer.",
  },
  {
    title: "Trier et recycler",
    text: "Le plastique est trié, nettoyé puis transformé en granulés recyclés.",
  },
  {
    title: "Fabriquer",
    text: "Au Japon, ces granulés deviennent une coque bleue frappée du logo ゼロ.",
  },
  { title: "Reverser", text: "100 % des revenus nets de la coque sont reversés à l'association." },
];

export default function CleanOceansPage() {
  return (
    <div className="bg-ocean text-paper">
      <Container className="grid items-center gap-12 py-16 lg:grid-cols-12 lg:py-24">
        <div className="lg:col-span-7">
          <p className="text-small font-semibold uppercase tracking-eyebrow text-sand">
            ZERO x Clean Oceans
          </p>
          <h1 className="mt-4 font-display text-display-xl font-black text-paper">
            Une coque bleue, née de la mer.
          </h1>
          <p className="mt-6 max-w-prose text-[1.1875rem] text-ocean-light">
            Nous avons créé avec l&apos;association Clean Oceans une coque en plastique marin
            recyclé. Elle s&apos;installe sur tous les ZERO, et 100 % de ses revenus nets financent
            la collecte.
          </p>
          <ButtonLink href="/accessoires" variant="light" className="mt-8">
            Voir la coque
          </ButtonLink>
        </div>
        <div className="lg:col-span-5">
          <Image
            src={images.cleanOceansPlage.src}
            width={images.cleanOceansPlage.width}
            height={images.cleanOceansPlage.height}
            alt={images.cleanOceansPlage.alt}
            priority
            sizes="(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw"
            className="h-auto w-full rounded-card"
          />
        </div>
      </Container>

      <section aria-labelledby="story" className="border-t border-paper/20 py-16 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="story" className="font-display text-display-lg font-black text-paper">
              L&apos;histoire du partenariat
            </h2>
          </div>
          <div className="max-w-prose space-y-4 text-ocean-light lg:col-span-7">
            <p>
              Un téléphone durable ne suffit pas si ses matériaux viennent de ressources neuves. En
              cherchant un plastique recyclé pour nos coques, nous avons rencontré Clean Oceans, une
              association qui collecte les plastiques marins.
            </p>
            <p>
              De cette rencontre est née une coque bleue, la couleur de la mer, frappée du logo
              ゼロ. Elle rappelle qu&apos;un objet peut avoir une seconde vie, comme les modules
              d&apos;un ZERO.
            </p>
          </div>
        </Container>
      </section>

      <section aria-labelledby="how" className="border-t border-paper/20 py-16 lg:py-24">
        <Container>
          <h2 id="how" className="font-display text-display-lg font-black text-paper">
            De la plage à votre téléphone
          </h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="border-t border-paper/30 pt-6">
                <span className="font-display text-display-md font-black text-sand">{i + 1}</span>
                <h3 className="mt-4 font-display text-display-sm font-bold text-paper">
                  {s.title}
                </h3>
                <p className="mt-2 text-ocean-light">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </div>
  );
}
