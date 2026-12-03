import { Faq } from "@/components/home/Faq";
import { Hero } from "@/components/home/Hero";
import { ServiceGrid, type ServiceCard } from "@/components/home/ServiceGrid";
import { Steps } from "@/components/home/Steps";
import { FAQS } from "@/data/services";
import { SITE } from "@/data/site";
import { getStorefront } from "@/lib/catalog-hydrate";
import { rp } from "@/lib/format";
import type { ProductGroup } from "@/types";

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

/** Harga termurah dari sekumpulan grup, dari database bila ada. */
function from(groups: ProductGroup[]) {
  const prices = groups.flatMap((group) => group.items.map((item) => item.price));
  return prices.length ? `Mulai ${rp(Math.min(...prices))}` : "Belum tersedia";
}

async function getServices(): Promise<ServiceCard[]> {
  const { catalogs } = await getStorefront();
  const { pulsa, ewallet, game, pln, bpjs } = catalogs;

  // Tagihan PLN, PDAM, dan Internet & TV belum punya alur cek tagihan, jadi belum bisa dipesan.
  return [
    { name: "Pulsa", description: from(pulsa.groups.filter((g) => !g.operator)), href: "/pulsa", category: "isi", icon: "phone", tone: "bg-yellow" },
    { name: "Paket Data", description: from(pulsa.groups.filter((g) => g.operator)), href: "/pulsa?jenis=data", category: "isi", icon: "wifi", tone: "bg-[#c9f2df]" },
    { name: "E-Wallet", description: `${ewallet.groups.length} e-wallet · ${from(ewallet.groups)}`, href: "/ewallet", category: "isi", icon: "wallet", tone: "bg-[#cfe6ff]" },
    { name: "Top Up Game", description: `${game.groups.length} game · ${from(game.groups)}`, href: "/game", category: "isi", icon: "gamepad", tone: "bg-[#ffd3ea]" },
    { name: "Token PLN", description: from(pln.groups), href: "/pln", category: "listrik", icon: "bolt", tone: "bg-[#ffe7a3]" },
    { name: "Tagihan PLN", description: "Segera hadir", category: "listrik", icon: "document", tone: "bg-[#ffd9b3]" },
    { name: "BPJS Kesehatan", description: `Iuran ${from(bpjs.groups).toLowerCase().replace("rp", "Rp")}`, href: "/bpjs", category: "tagihan", icon: "shield", tone: "bg-[#c9f2df]" },
    { name: "PDAM", description: "Segera hadir", category: "tagihan", icon: "drop", tone: "bg-[#cfe6ff]" },
    { name: "Internet & TV", description: "Segera hadir", category: "tagihan", icon: "tv", tone: "bg-[#e2dbff]" },
  ];
}

export default async function HomePage() {
  const services = await getServices();

  return (
    <>
      <Hero />
      <ServiceGrid services={services} />
      <Steps />
      <Faq />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
    </>
  );
}
