import { CONTACTS, SITE } from "@/data/site";

export type LegalSection = {
  title: string;
  /** string = paragraf, array = daftar berpoin */
  body: (string | string[])[];
};

/** Kerangka halaman Syarat, Privasi, dan Pengembalian Dana. */
export function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <main>
      <div className="hero-bg text-white">
        <div className="mx-auto max-w-3xl px-5 py-10">
          <h1 className="text-3xl font-bold">{title}</h1>
          <p className="mt-2 text-sm text-white/85">Berlaku sejak 3 Desember 2026</p>
        </div>
      </div>

      <article className="card mx-auto my-8 max-w-3xl p-6 leading-relaxed sm:p-8">
        <p className="text-mut">{intro}</p>

        {sections.map((section, index) => (
          <section key={section.title} className="mt-7">
            <h2 className="text-lg font-semibold">
              {index + 1}. {section.title}
            </h2>
            {section.body.map((block, blockIndex) =>
              Array.isArray(block) ? (
                <ul key={blockIndex} className="mt-2 list-disc space-y-1 pl-5 text-mut">
                  {block.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p key={blockIndex} className="mt-2 text-mut">
                  {block}
                </p>
              ),
            )}
          </section>
        ))}

        {CONTACTS.length > 0 || SITE.address ? (
          <section className="mt-7 border-t border-txt/10 pt-6">
            <h2 className="text-lg font-semibold">Kontak {SITE.name}</h2>
            {SITE.address ? <p className="mt-2 text-mut">{SITE.address}</p> : null}
            {CONTACTS.map((item) => (
              <a key={item.href} href={item.href} className="mt-2 block font-semibold text-lime underline">
                {item.label}
              </a>
            ))}
          </section>
        ) : null}
      </article>
    </main>
  );
}
