
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpLeft,
  Search,
  Stethoscope,
} from "lucide-react";
import { treatments } from "../data/treatments";

export default function TreatmentCatalog() {
  const [search, setSearch] = useState("");
  const reducedMotion = Boolean(useReducedMotion());

  const filtered = treatments.filter((treatment) =>
    `${treatment.title} ${treatment.tagline}`.includes(
      search.trim()
    )
  );

  return (
    <section
      dir="rtl"
      className="min-h-screen bg-[#F8FAFC] px-5 pb-24 pt-[130px] text-[#032654] sm:px-8 lg:pt-[160px]"
      style={{
        fontFamily:
          '"IBM Plex Sans Arabic", "Tajawal", sans-serif',
      }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <Link
            to="/#services"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#287DB7]"
          >
            <ArrowUpLeft size={18} />
            العودة للرئيسية
          </Link>

          <p className="mt-9 text-sm font-bold text-[#287DB7]">
            خدماتنا العلاجية والتجميلية
          </p>

          <h1 className="mt-3 text-5xl font-bold sm:text-6xl">
            علاجاتنا
          </h1>

          <p className="mt-6 text-base leading-9 text-[#587287] sm:text-lg">
            تعرّف على العلاجات المتاحة في عياداتنا،
            والخطوات العامة لكل علاج، ثم تواصل معنا
            لمناقشة احتياجاتك.
          </p>
        </div>

        <div className="relative mt-10 max-w-xl">
          <Search
            size={22}
            className="absolute right-5 top-1/2 -translate-y-1/2 text-[#287DB7]"
          />

          <input
            type="search"
            aria-label="البحث عن علاج"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="ابحث عن علاج..."
            className="h-16 w-full rounded-2xl border border-[#D6E6F1] bg-white pr-14 pl-5 text-base outline-none transition-colors focus:border-[#287DB7]"
          />
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((treatment, index) => (
            <motion.div
              key={treatment.slug}
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, y: 25 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: reducedMotion ? 0 : 0.55,
                delay: reducedMotion ? 0 : index * 0.035,
              }}
            >
              <Link
                to={`/treatments/${treatment.slug}`}
                className="group flex min-h-[270px] h-full flex-col justify-between rounded-[28px] border border-[#DFEAF3] bg-white p-7 shadow-[0_15px_45px_-35px_rgba(3,38,84,0.25)] transition-all duration-300 hover:-translate-y-1 hover:border-[#9ACCE9] hover:shadow-[0_25px_55px_-35px_rgba(3,38,84,0.3)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF5FC] text-[#287DB7]">
                    <Stethoscope size={27} />
                  </div>

                  <p className="text-sm font-bold text-[#B1D3E7]">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                </div>

                <div>
                  <h2 className="text-xl font-bold leading-9">
                    {treatment.title}
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-[#60788A]">
                    {treatment.tagline}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-bold text-[#0C568C]">
                    اقرأ تفاصيل العلاج
                    <ArrowUpLeft
                      size={18}
                      className="transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filtered.length === 0 && (
          <p
            role="status"
            className="mt-10 rounded-2xl bg-white p-8 text-center text-[#587287]"
          >
            ما لقينا علاجًا مطابقًا لبحثك.
          </p>
        )}
      </div>
    </section>
  );
}
