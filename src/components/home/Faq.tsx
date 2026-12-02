import Link from "next/link";
import { FAQS } from "@/data/services";
import { CONTACTS } from "@/data/site";

export function Faq() {
  // Tombol CS hanya bila kontaknya sudah diisi.
  const contact = CONTACTS[0];

  return (
    <section id="faq" className="mx-auto max-w-[1240px] scroll-mt-6 border-t-2 border-txt px-6 py-16 lg:py-20">
      <div className="grid items-start gap-12 lg:grid-cols-[.8fr_1.2fr]">
        <div className="rounded-[18px] bg-txt p-8 text-panel lg:sticky lg:top-6">
          <h3 className="mb-2.5 text-2xl font-extrabold">Masih ada pertanyaan?</h3>
          <p className="mb-6 leading-relaxed text-panel/75">
            {contact
              ? "Tim kami siap membantu jika transaksi Anda mengalami kendala atau membutuhkan konfirmasi."
              : "Cek status transaksi Anda kapan saja dengan nomor pesanan."}
          </p>
          <Link href={contact?.href ?? "/cek"} className="btn border-yellow bg-yellow text-txt shadow-none">
            {contact ? "Hubungi Customer Service" : "Lacak Pesanan"}
          </Link>
        </div>

        <div>
          <h2 className="mb-6 text-[34px] leading-tight font-extrabold tracking-tight lg:text-[44px]">
            Pertanyaan yang sering diajukan
          </h2>
          {FAQS.map((item, index) => (
            <details
              key={item.q}
              open={index === 0}
              className="group mb-3.5 overflow-hidden rounded-[14px] border-2 border-txt bg-panel open:shadow-[5px_5px_0_#111]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-[17px] font-bold [&::-webkit-details-marker]:hidden">
                {item.q}
                <span aria-hidden="true" className="grid h-[30px] w-[30px] shrink-0 place-items-center rounded-lg bg-yellow text-2xl leading-none">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="px-6 pb-5 leading-relaxed text-mut">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
