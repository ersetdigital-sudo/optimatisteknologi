import { QuickTopup } from "@/components/home/QuickTopup";
import { STEPS } from "@/data/services";

const COLORS = ["#2563eb", "#b45309", "#047857"];

export function Steps() {
  return (
    <section id="isi" className="scroll-mt-20 bg-[#eaf1fd]">
      <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 py-16 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-bold sm:text-3xl">Cara membeli</h2>
          <ol className="mt-8 grid gap-4">
            {STEPS.map((step, index) => (
              <li key={step.title} className="card flex gap-4 p-5">
                <span
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg font-bold text-white"
                  style={{ background: COLORS[index] }}
                >
                  {index + 1}
                </span>
                <div>
                  <p className="font-semibold">{step.title}</p>
                  <p className="mt-1 text-sm text-mut">{step.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <QuickTopup />
      </div>
    </section>
  );
}
