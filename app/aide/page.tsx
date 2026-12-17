import type { Metadata } from "next";
import { Accordion } from "@/components/Accordion";
import { ContactForm } from "@/components/ContactForm";
import { Container, PageHeader, SectionTitle } from "@/components/ui";
import { faq } from "@/content/catalog";

export const metadata: Metadata = {
  title: "Aide et contact",
  description:
    "Garantie, compatibilité des pièces, reprise, livraison, retours : nos réponses. Une question ? Réponse en moins de 24 heures.",
  alternates: { canonical: "/aide" },
};

export default function AidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.flatMap((g) =>
      g.items.map((i) => ({
        "@type": "Question",
        name: i.q,
        acceptedAnswer: { "@type": "Answer", text: i.a },
      })),
    ),
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageHeader eyebrow="Aide" title="Une question ? Nous répondons.">
        <p>
          Les réponses aux questions les plus fréquentes. Sinon, écrivez-nous : réponse en moins de
          24 heures.
        </p>
      </PageHeader>
      <Container className="py-12 lg:py-16">
        <div className="space-y-12">
          {faq.map((group) => (
            <section
              key={group.topic}
              aria-labelledby={`faq-${group.topic}`}
              className="grid gap-6 lg:grid-cols-12"
            >
              <h2
                id={`faq-${group.topic}`}
                className="font-display text-display-sm font-bold text-ink lg:col-span-4"
              >
                {group.topic}
              </h2>
              <div className="lg:col-span-8">
                <Accordion items={group.items} />
              </div>
            </section>
          ))}
        </div>
      </Container>
      <section
        id="contact"
        aria-labelledby="contact-title"
        className="scroll-mt-24 border-t border-line bg-sand/50 py-16 lg:py-24"
      >
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionTitle id="contact-title" eyebrow="Contact" title="Nous écrire.">
              <p>Notre engagement : une réponse en moins de 24 heures.</p>
            </SectionTitle>
          </div>
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}
