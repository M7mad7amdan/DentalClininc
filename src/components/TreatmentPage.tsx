import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpLeft,
  CalendarDays,
  ChevronLeft,
  CircleHelp,
  HeartPulse,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { getTreatment, treatments, type Treatment } from "../data/treatments";
import HowItWorks from "./ui/how-it-works";
import TreatmentConsiderations from "./TreatmentConsiderations";
import FAQTabsCard, { type FaqTab } from "./ui/faq-tabs-card";

const EASE = [0.22, 1, 0.36, 1] as const;
const WHATSAPP_NUMBER = String(import.meta.env.VITE_CLINIC_WHATSAPP || "970568516515").replace(/\D/g, "");
const SHOW_DEMO_PHOTOS = import.meta.env.DEV || import.meta.env.VITE_CLINIC_SHOW_DEMO_PHOTOS === "true";

const DEMO_PHOTOS: Record<string, string> = {
  "decay": "https://images.pexels.com/photos/6502345/pexels-photo-6502345.jpeg?auto=compress&cs=tinysrgb&w=1100",
  "nerve": "https://images.pexels.com/photos/6627694/pexels-photo-6627694.jpeg?auto=compress&cs=tinysrgb&w=1100",
  "implant": "https://images.pexels.com/photos/4687905/pexels-photo-4687905.jpeg?auto=compress&cs=tinysrgb&w=1100",
  "crown": "https://images.pexels.com/photos/12712256/pexels-photo-12712256.jpeg?auto=compress&cs=tinysrgb&w=1100",
  "filling": "https://images.pexels.com/photos/31786503/pexels-photo-31786503.jpeg?auto=compress&cs=tinysrgb&w=1100",
  "gum": "https://images.pexels.com/photos/5794074/pexels-photo-5794074.jpeg?auto=compress&cs=tinysrgb&w=1100",
  "braces": "https://images.pexels.com/photos/6502309/pexels-photo-6502309.jpeg?auto=compress&cs=tinysrgb&w=1100",
  "whitening": "https://images.pexels.com/photos/33748059/pexels-photo-33748059.jpeg?auto=compress&cs=tinysrgb&w=1100",
  "bone": "https://images.pexels.com/photos/6502306/pexels-photo-6502306.jpeg?auto=compress&cs=tinysrgb&w=1100",
  "hollywood": "https://images.pexels.com/photos/6627599/pexels-photo-6627599.jpeg?auto=compress&cs=tinysrgb&w=1100",
  "rehabilitation": "https://images.pexels.com/photos/4269365/pexels-photo-4269365.jpeg?auto=compress&cs=tinysrgb&w=1100",
  "digital-smile": "https://images.pexels.com/photos/4687288/pexels-photo-4687288.jpeg?auto=compress&cs=tinysrgb&w=1100",
  "prosthetics": "https://images.pexels.com/photos/6502631/pexels-photo-6502631.jpeg?auto=compress&cs=tinysrgb&w=1100",
  "pediatric": "https://images.pexels.com/photos/9951394/pexels-photo-9951394.jpeg?auto=compress&cs=tinysrgb&w=1100",
};

function ToothGraphic({ number }: { number: string }) {
  return (
    <svg viewBox="0 0 420 450" role="img" aria-label="رسم توضيحي رمزي لطب الأسنان" className="h-full w-full max-w-[380px] drop-shadow-[0_30px_35px_rgba(3,38,84,0.11)]">
      <defs>
        <linearGradient id="treatment-enamel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#E9F5FD" />
          <stop offset="100%" stopColor="#C2DFEF" />
        </linearGradient>
        <linearGradient id="treatment-blue" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6BBAEF" />
          <stop offset="100%" stopColor="#145C90" />
        </linearGradient>
      </defs>
      <circle cx="208" cy="218" r="178" fill="none" stroke="#87BDE0" strokeWidth="1" strokeDasharray="5 12" opacity="0.65" />
      <circle cx="208" cy="218" r="149" fill="#F8FCFF" opacity="0.56" />
      <path d="M137 110 C89 94 68 129 80 201 C88 254 112 296 120 355 C124 388 145 404 162 383 C171 372 176 323 186 306 C196 289 221 289 231 308 C241 329 242 372 258 384 C280 402 296 380 301 352 C308 295 337 252 342 198 C349 126 322 94 277 109 C249 118 229 136 208 133 C183 132 162 119 137 110Z" fill="url(#treatment-enamel)" stroke="#7EAAC8" strokeWidth="3" />
      <path d="M136 145 C167 153 186 170 208 166 C230 168 254 153 278 144" stroke="#9CCBE9" strokeWidth="4" fill="none" opacity="0.72" strokeLinecap="round" />
      <path d="M155 235 C179 252 237 255 263 236" stroke="#D5EBF9" strokeWidth="5" fill="none" strokeLinecap="round" />
      <circle cx="92" cy="110" r="19" fill="#FFFFFF" stroke="#B9DCED" strokeWidth="2" />
      <path d="M84 110 H100 M92 102 V118" stroke="#287DB7" strokeWidth="2" strokeLinecap="round" />
      <circle cx="325" cy="312" r="28" fill="url(#treatment-blue)" />
      <path d="M313 312 L322 321 L337 303" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="35" y="375" width="110" height="43" rx="21" fill="white" stroke="#DCEAF3" />
      <text x="90" y="401" textAnchor="middle" fontSize="16" fontWeight="700" fill="#032654">{number}</text>
    </svg>
  );
}

function TreatmentVisual({ treatment, index }: { treatment: Treatment; index: number }) {
  const [failed, setFailed] = useState(false);
  const demoImage = SHOW_DEMO_PHOTOS && !treatment.image ? DEMO_PHOTOS[treatment.slug] : undefined;
  const displayImage = treatment.image || demoImage;
  const isDemoImage = Boolean(demoImage && !treatment.image);

  useEffect(() => {
    setFailed(false);
  }, [treatment.slug]);

  return (
    <div className="relative isolate mx-auto aspect-[1.05] w-full max-w-[520px] overflow-hidden rounded-[34px] border border-white/80 bg-[#DCEEF9] shadow-[0_32px_90px_-48px_rgba(3,38,84,0.5)] sm:aspect-[1.12] lg:aspect-[0.99]">
      {displayImage && !failed ? (
        <img src={displayImage} alt={`صورة ${isDemoImage ? "تجريبية مخزنية" : "توضيحية"} لعلاج ${treatment.title}`} loading="eager" decoding="async" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <>
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_27%_19%,#FFFFFF_0%,#EDF8FE_30%,#C9E5F6_75%,#B5DAEF_100%)]" />
          <div aria-hidden="true" className="absolute -right-20 -top-20 h-60 w-60 rounded-full border-[34px] border-white/20" />
          <div className="absolute inset-2 flex items-center justify-center px-6 py-8 sm:inset-4">
            <ToothGraphic number={String(index + 1).padStart(2, "0")} />
          </div>
        </>
      )}
      {isDemoImage && !failed && (
        <p className="absolute right-4 top-4 z-10 rounded-full border border-white/60 bg-[#032654]/85 px-4 py-2 text-xs font-bold text-white backdrop-blur-md">
          صورة تجريبية للعرض فقط
        </p>
      )}
      <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between gap-3 rounded-2xl border border-white/80 bg-white/85 px-4 py-3 backdrop-blur-xl sm:bottom-6 sm:left-6 sm:right-6 sm:px-5">
        <div className="min-w-0">
          <p className="text-xs font-bold text-[#3B84B4]">عيادات د. رأفت ماجد</p>
          <p className="mt-0.5 text-sm font-bold text-[#032654]">العناية تبدأ بفهم حالتك</p>
        </div>
        <Stethoscope className="shrink-0 text-[#0C568C]" size={23} aria-hidden="true" />
      </div>
    </div>
  );
}

export default function TreatmentPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const treatment = getTreatment(slug);
  const reduced = Boolean(useReducedMotion());

  useEffect(() => {
    document.title = treatment ? `${treatment.title} | عيادات د. رأفت ماجد` : "العلاج غير موجود | عيادات د. رأفت ماجد";
    return () => {
      document.title = "عيادات د. رأفت ماجد";
    };
  }, [treatment]);

  const chooseForBooking = () => {
    if (!treatment) return;
    try {
      window.sessionStorage.setItem("selectedDentalService", treatment.title);
    } catch {
      return;
    }
    window.dispatchEvent(new CustomEvent("dental-service-selected", { detail: treatment.title }));
  };

  if (!treatment) {
    return (
      <section dir="rtl" className="min-h-[65vh] bg-[#F8FAFC] px-5 pb-24 pt-40 text-center text-[#032654]">
        <div className="mx-auto max-w-xl rounded-[30px] border border-[#DBE8F2] bg-white px-6 py-16 shadow-sm">
          <p className="text-5xl font-bold text-[#287DB7]">404</p>
          <h1 className="mt-5 text-2xl font-bold">هذه الصفحة غير موجودة</h1>
          <p className="mt-4 text-[#56738A]">تأكد من الرابط أو استعرض العلاجات المتاحة في العيادة.</p>
          <Link to="/treatments" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#032654] px-6 py-3 font-bold text-white">جميع العلاجات <ArrowUpLeft size={18} /></Link>
        </div>
      </section>
    );
  }

  const treatmentIndex = treatments.findIndex((item) => item.slug === treatment.slug);
  const related = treatment.related.map((id) => getTreatment(id)).filter((item): item is Treatment => Boolean(item));
  const faqTabs: FaqTab[] = [
    {
      label: "عن العلاج",
      faqs: [
        ...treatment.questions,
        {
          question: "كيف أعرف إذا كان هذا العلاج مناسبًا لي؟",
          answer: "يحدد الطبيب مدى ملاءمة العلاج بعد الفحص ومراجعة حالتك ومناقشة البدائل المتاحة.",
        },
        {
          question: "هل خطوات العلاج نفسها عند جميع المرضى؟",
          answer: "الخطوات المعروضة تعريفية، وقد تختلف التفاصيل وعدد الزيارات حسب التشخيص واحتياجات كل حالة.",
        },
      ],
    },
    {
      label: "الحجز والمتابعة",
      faqs: [
        {
          question: "كيف أحجز موعدًا للاستشارة؟",
          answer: "يمكنك تعبئة نموذج التواصل في الموقع، أو التواصل مع العيادة عبر واتساب أو الاتصال المباشر لتنسيق الموعد.",
        },
        {
          question: "هل يمكن تحديد الخطة العلاجية قبل الفحص؟",
          answer: "الموقع يقدم معلومات عامة عن العلاجات؛ أما الخطة المناسبة فتُحدد بعد الفحص والتشخيص.",
        },
        {
          question: "هل أحتاج إلى متابعة بعد العلاج؟",
          answer: "تختلف احتياجات المتابعة بحسب العلاج والحالة، ويوضح الطبيب إرشادات العناية والمتابعة المناسبة لك.",
        },
      ],
    },
  ];
  const reveal = (delay = 0) => ({
    initial: reduced ? false : { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduced ? 0 : 0.72, delay: reduced ? 0 : delay, ease: EASE },
  });

  return (
    <div dir="rtl" className="overflow-hidden bg-[#F8FAFC] text-[#032654]" style={{ fontFamily: '"IBM Plex Sans Arabic", "Tajawal", sans-serif' }}>
      <section className="relative isolate px-4 pb-16 pt-[114px] sm:px-8 sm:pb-20 sm:pt-[145px] lg:pb-28 lg:pt-[165px]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[78%] bg-[linear-gradient(180deg,#F0F8FE_0%,#F8FAFC_100%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-14">
          <div>
            <motion.nav {...reveal(0.03)} aria-label="مسار التنقل" className="mb-7 flex flex-wrap items-center gap-2 text-xs font-semibold text-[#567790] sm:text-sm">
              <Link to="/" className="transition-colors hover:text-[#032654]">الرئيسية</Link>
              <ChevronLeft size={15} aria-hidden="true" />
              <Link to="/treatments" className="transition-colors hover:text-[#032654]">علاجاتنا</Link>
              <ChevronLeft size={15} aria-hidden="true" />
              <p className="font-bold text-[#0C568C]">{treatment.title}</p>
            </motion.nav>

            <motion.div {...reveal(0.09)} className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#CDE5F4] bg-white/85 px-4 py-2 text-xs font-bold text-[#287DB7] sm:text-sm">
              <Sparkles size={16} aria-hidden="true" />
              تفاصيل العلاج
            </motion.div>
            <motion.h1 {...reveal(0.16)} className="max-w-3xl text-[clamp(2.25rem,7vw,4.5rem)] font-bold leading-[1.36] tracking-tight">
              {treatment.title}
            </motion.h1>
            <motion.p {...reveal(0.22)} className="mt-4 text-lg font-bold leading-9 text-[#247AAE] sm:text-xl">{treatment.tagline}</motion.p>
            <motion.p {...reveal(0.29)} className="mt-5 max-w-[670px] text-[15px] font-medium leading-[2.1] text-[#4A6479] sm:text-[17px]">{treatment.intro}</motion.p>
            <motion.div {...reveal(0.36)} className="mt-8 flex flex-wrap gap-3">
              <Link to="/#contact" onClick={chooseForBooking} className="group inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full bg-[#032654] px-6 text-sm font-bold text-white shadow-[0_13px_25px_rgba(3,38,84,0.17)] transition-colors hover:bg-[#0C568C] sm:min-h-[56px] sm:px-8 sm:text-base">
                <CalendarDays size={18} aria-hidden="true" />
                اطلب موعدًا لهذا العلاج
              </Link>
              <Link to="/treatments" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-[#BFD6E7] bg-white px-5 text-sm font-bold text-[#032654] transition-colors hover:bg-[#E9F5FD] sm:px-7 sm:text-base">
                جميع العلاجات <ArrowUpLeft size={17} aria-hidden="true" />
              </Link>
            </motion.div>
          </div>
          <motion.div {...reveal(0.14)} className="min-w-0">
            <TreatmentVisual treatment={treatment} index={treatmentIndex} />
          </motion.div>
        </div>
      </section>

      <TreatmentConsiderations benefits={treatment.benefits} treatmentTitle={treatment.title} onBook={chooseForBooking} />

      <section aria-labelledby="journey-title" className="bg-[#F8FAFC] px-4 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-14">
            <p className="text-sm font-bold text-[#287DB7]">رحلة العلاج</p>
            <h2 id="journey-title" className="mt-3 text-3xl font-bold leading-[1.4] sm:text-4xl">
              كيف تتم رحلة العلاج؟
            </h2>
            <p className="mt-4 text-sm leading-8 text-[#60788A] sm:text-base">
              نتبع خطوات مدروسة تبدأ بفهم حالتك وتنتهي بإرشادات العناية والمتابعة. قد تختلف التفاصيل وعدد الزيارات حسب التشخيص.
            </p>
          </div>
          <HowItWorks steps={treatment.steps} />
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="bg-white px-4 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-start gap-9 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold text-[#287DB7]">
              <CircleHelp size={17} aria-hidden="true" />
              أسئلة شائعة
            </p>
            <h2 id="faq-heading" className="mt-3 text-3xl font-bold leading-[1.4] sm:text-4xl">
              أسئلة قد تخطر ببالك
            </h2>
            <p className="mt-4 max-w-md text-sm leading-8 text-[#60788A] sm:text-base">
              اختر موضوع السؤال واستكشف الإجابات بشكل سريع. هذه المعلومات للتوعية العامة ولا تغني عن الفحص السريري.
            </p>
          </div>
          <FAQTabsCard
            key={treatment.slug}
            tabs={faqTabs}
            footerLabel="احجز استشارة لهذا العلاج"
            onFooterClick={() => {
              chooseForBooking();
              navigate("/#contact");
            }}
          />
        </div>
      </section>

      <section aria-labelledby="related-heading" className="px-4 py-16 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-[#287DB7]">قد يهمك أيضًا</p>
              <h2 id="related-heading" className="mt-2 text-3xl font-bold sm:text-4xl">علاجات ذات صلة</h2>
            </div>
            <Link to="/treatments" className="inline-flex items-center gap-1 text-sm font-bold text-[#0C568C] hover:underline">عرض كل العلاجات <ArrowUpLeft size={17} aria-hidden="true" /></Link>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <Link key={item.slug} to={`/treatments/${item.slug}`} className="group flex min-h-[160px] flex-col justify-between rounded-[23px] border border-[#DEE9F2] bg-white p-6 transition-[transform,box-shadow] hover:-translate-y-1 hover:shadow-[0_20px_50px_-35px_rgba(3,38,84,0.4)]">
                <div className="flex items-center justify-between gap-2 text-[#438CB8]"><HeartPulse size={22} aria-hidden="true" /><ArrowUpLeft size={19} aria-hidden="true" className="transition-transform group-hover:-translate-x-1 group-hover:-translate-y-1" /></div>
                <h3 className="mt-4 text-base font-bold leading-7 text-[#032654] sm:text-lg">{item.title}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="treatment-cta-title" className="relative isolate overflow-hidden bg-[#EAF5FC] px-4 py-16 sm:px-8 sm:py-20">
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#A9D6F0]/30 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-[30px] bg-[#032654] p-7 text-white sm:p-10 lg:flex-row lg:items-center lg:p-12">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-sm font-bold text-[#9ED7F8]"><ShieldCheck size={18} aria-hidden="true" /> رأيك وخياراتك جزء من القرار</p>
            <h2 id="treatment-cta-title" className="mt-3 text-2xl font-bold leading-[1.5] sm:text-3xl">حابب تعرف إذا هذا العلاج مناسب لحالتك؟</h2>
            <p className="mt-3 text-sm leading-8 text-[#D9EAF7] sm:text-base">تواصل معنا لحجز فحص ومناقشة الخيارات العلاجية المتاحة.</p>
          </div>
          <div className="flex w-full shrink-0 flex-wrap gap-3 lg:w-auto">
            <Link to="/#contact" onClick={chooseForBooking} className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-[#032654] transition-colors hover:bg-[#D8EDF9] lg:flex-none"><CalendarDays size={18} /> احجز موعدك</Link>
            <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`مرحبًا، أود الاستفسار عن ${treatment.title} لدى عيادات د. رأفت ماجد.`)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-white/40 px-5 text-sm font-bold text-white transition-colors hover:bg-white/10 lg:flex-none"><MessageCircle size={18} /> واتساب</a>
          </div>
        </div>
      </section>
    </div>
  );
}
