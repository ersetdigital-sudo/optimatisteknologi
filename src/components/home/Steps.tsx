import { STEPS } from "@/data/services";

export function Steps() {
  return (
    <section id="cara" className="mx-auto max-w-[1240px] border-t-2 border-txt px-6 py-16 lg:py-20">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <h2 className="max-w-[620px] text-[34px] leading-tight font-extrabold tracking-tight lg:text-[44px]">
          Transaksi selesai dalam 4 langkah sederhana.
        </h2>
        <p className="max-w-[380px] leading-relaxed text-mut">
          Tidak perlu membuat akun atau mengunduh aplikasi. Semua proses berjalan langsung dari browser Anda.
        </p>
      </div>

      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, index) => (
          <li
            key={step.title}
            className={`rounded-2xl border-2 border-txt p-6 shadow-hard ${index === STEPS.length - 1 ? "bg-yellow" : "bg-panel"}`}
          >
            <span
              className={`mb-7 grid h-11 w-11 place-items-center rounded-xl text-lg font-extrabold ${
                index === STEPS.length - 1 ? "border-2 border-txt bg-panel" : "bg-txt text-yellow"
              }`}
            >
              {index + 1}
            </span>
            <h3 className="mb-2 text-xl font-extrabold">{step.title}</h3>
            <p className="text-[15px] leading-relaxed text-mut">{step.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
