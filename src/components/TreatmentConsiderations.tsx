import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpLeft, ShieldCheck } from "lucide-react";

export type TreatmentConsiderationsProps = {
  benefits: string[];
  treatmentTitle?: string;
  onBook?: () => void;
};

const palettes = [
  {
    accent: "#0C568C",
    light: "#C4E5F7",
    gradientId: "consideration-blue",
    background: "from-[#DCEEF9]/70 via-white/85 to-[#F2FAFE]/80",
    tag: "bg-[#E4F2FB] text-[#0C568C]",
  },
  {
    accent: "#287DB7",
    light: "#9DCDEA",
    gradientId: "consideration-sky",
    background: "from-[#EAF5FC]/80 via-white/90 to-[#DFF0FC]/70",
    tag: "bg-[#EAF5FD] text-[#287DB7]",
  },
  {
    accent: "#225D7D",
    light: "#A9D5E9",
    gradientId: "consideration-deep",
    background: "from-[#DFF0FA]/75 via-white/90 to-[#EDF8FE]/80",
    tag: "bg-[#E6F1F8] text-[#225D7D]",
  },
];

function HalfCircle({
  index,
  total,
  accent,
  light,
  gradientId,
  reducedMotion,
}: {
  index: number;
  total: number;
  accent: string;
  light: string;
  gradientId: string;
  reducedMotion: boolean;
}) {
  const progress = (index + 1) / total;

  return (
    <div className="relative mx-auto mt-7 w-full max-w-[255px] pb-8">
      <svg
        viewBox="0 0 240 140"
        className="block w-full overflow-visible"
        role="img"
        aria-label={`المحور ${index + 1} من ${total}`}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={light} />
            <stop offset="100%" stopColor={accent} />
          </linearGradient>
        </defs>
        <path
          d="M 30 116 A 90 90 0 0 1 210 116"
          fill="none"
          stroke="#D8E6EF"
          strokeWidth="15"
          strokeLinecap="round"
          pathLength={1}
        />
        <motion.path
          d="M 30 116 A 90 90 0 0 1 210 116"
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth="15"
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray="1 1"
          initial={reducedMotion ? { strokeDashoffset: 1 - progress } : { strokeDashoffset: 1 }}
          whileInView={{ strokeDashoffset: 1 - progress }}
          viewport={{ once: true, amount: 0.65 }}
          transition={{ duration: reducedMotion ? 0 : 1.15, ease: [0.2, 0.8, 0.2, 1], delay: reducedMotion ? 0 : index * 0.15 }}
        />
      </svg>
      <div className="absolute inset-x-0 bottom-2 flex flex-col items-center justify-end text-center">
        <p dir="ltr" className="text-[36px] font-extrabold leading-none tracking-tight text-[#032654] sm:text-[40px]">
          {String(index + 1).padStart(2, "0")}
          <small className="ml-1.5 text-[15px] font-semibold text-[#7590A3]">
            / {String(total).padStart(2, "0")}
          </small>
        </p>
        <p className="mt-1 text-xs font-bold text-[#54738A]">ترتيب محور الاهتمام</p>
      </div>
    </div>
  );
}

export default function TreatmentConsiderations({
  benefits,
  treatmentTitle,
  onBook,
}: TreatmentConsiderationsProps) {
  const reducedMotion = Boolean(useReducedMotion());

  if (benefits.length === 0) return null;

  return (
    <section
      aria-labelledby="benefits-title"
      dir="rtl"
      className="relative isolate overflow-hidden bg-[#F6FAFD] px-4 py-16 text-[#032654] sm:px-8 sm:py-20 lg:py-24"
      style={{ fontFamily: '"IBM Plex Sans Arabic", "Tajawal", sans-serif' }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_85%_0%,rgba(107,186,239,0.13),transparent_55%)]" />
      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reducedMotion ? 0 : 0.65 }}
          className="mx-auto mb-10 max-w-3xl text-center sm:mb-14"
        >
          <p className="text-sm font-bold text-[#287DB7]">عن الخدمة</p>
          <h2 id="benefits-title" className="mt-3 text-3xl font-extrabold leading-[1.4] sm:text-4xl">
            ما الذي نراعيه في هذا العلاج؟
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm font-medium leading-8 text-[#5C7487] sm:text-base">
            لكل حالة تفاصيلها؛ نقيّم هذه الجوانب خلال الفحص ونناقش الخيارات المناسبة معك قبل وضع الخطة العلاجية.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
          {benefits.map((benefit, index) => {
            const palette = palettes[index % palettes.length];
            const gradientId = `${palette.gradientId}-${index}`;

            return (
              <motion.article
                key={`${index}-${benefit}`}
                initial={reducedMotion ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: reducedMotion ? 0 : 0.62, delay: reducedMotion ? 0 : index * 0.1 }}
                className="group relative flex h-full flex-col overflow-hidden rounded-[30px] border border-white/90 bg-white/65 p-2 shadow-[0_20px_48px_-30px_rgba(3,38,84,0.24),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-xl transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_28px_55px_-29px_rgba(3,38,84,0.28)]"
              >
                <div className={`relative flex flex-1 flex-col rounded-[23px] border border-[#DBEBF5] bg-gradient-to-br ${palette.background} px-5 py-6 sm:px-7 sm:py-7`}>
                  <div aria-hidden="true" className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-white/50 blur-2xl" />
                  <header className="relative flex min-h-[58px] items-start justify-between gap-3">
                    <h3 className="max-w-[230px] text-lg font-extrabold leading-[1.6] text-[#032654] sm:text-xl">
                      {benefit}
                    </h3>
                    <p className={`shrink-0 rounded-full px-3 py-1.5 text-[11px] font-bold ${palette.tag}`}>
                      محور {index + 1}
                    </p>
                  </header>

                  <HalfCircle
                    index={index}
                    total={benefits.length}
                    accent={palette.accent}
                    light={palette.light}
                    gradientId={gradientId}
                    reducedMotion={reducedMotion}
                  />

                  <p className="mt-5 min-h-[72px] text-center text-sm font-medium leading-8 text-[#587186]">
                    نأخذ هذا الجانب في الحسبان عند تقييم حالتك ومناقشة خيارات العلاج.
                  </p>

                  <div className="mt-auto pt-6">
                    <Link
                      to="/#contact"
                      onClick={onBook}
                      className="group/link flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#BDD9EB] bg-white/85 px-5 text-sm font-bold text-[#032654] shadow-[0_6px_16px_-12px_rgba(3,38,84,0.4)] transition-colors hover:border-[#0C568C] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287DB7]"
                      aria-label={`استفسر عن ${benefit}${treatmentTitle ? ` ضمن ${treatmentTitle}` : ""}`}
                    >
                      استفسر عن هذا الجانب
                      <ArrowUpLeft size={17} aria-hidden="true" className="transition-transform group-hover/link:-translate-x-0.5 group-hover/link:-translate-y-0.5" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="mx-auto mt-8 flex max-w-3xl items-start justify-center gap-2 text-center text-xs font-medium leading-7 text-[#637E90]">
          <ShieldCheck size={17} aria-hidden="true" className="mt-1 shrink-0 text-[#287DB7]" />
          <p>المؤشر يوضّح ترتيب المحاور فقط، ولا يمثّل نسبة نجاح أو تقييمًا طبيًا.</p>
        </div>
      </div>
    </section>
  );
}
