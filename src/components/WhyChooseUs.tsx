
"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpLeft, ChevronLeft, ChevronRight } from "lucide-react";
import {
  HoverSlider,
  HoverSliderImage,
  HoverSliderImageWrap,
  TextStaggerHover,
  useHoverSliderContext,
} from "@/components/animated-slideshow";

const features = [
  {
    id: "listening",
    title: "عناية تبدأ بالاستماع",
    description: "نبدأ بفهم احتياجك وأسئلتك، لأن كل ابتسامة لها تفاصيلها الخاصة.",
    imageUrl:
      "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "صورة توضيحية مرتبطة بالعناية بالأسنان",
  },
  {
    id: "clarity",
    title: "شرح واضح لكل خطوة",
    description:
      "نركّز على توضيح الخيارات العلاجية والخطوات المقترحة بلغة بسيطة ومفهومة.",
    imageUrl:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "صورة توضيحية لطبيب أسنان في بيئة طبية",
  },
  {
    id: "attention",
    title: "اهتمام بالتفاصيل",
    description:
      "من تقييم الحالة إلى مناقشة النتيجة المرجوة، نهتم بالتفاصيل التي تصنع فرقًا.",
    imageUrl:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "صورة توضيحية لبيئة عناية بالأسنان",
  },
  {
    id: "comfort",
    title: "تواصل مريح وبسيط",
    description:
      "نوفر طريقة مباشرة للاستفسار عن الخدمات وبدء تنسيق موعدك عبر واتساب.",
    imageUrl:
      "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=1200&q=85",
    imageAlt: "صورة توضيحية مرتبطة بتجربة مراجعة الأسنان",
  },
];

function FeatureHeading() {
  const { activeSlide, changeSlide } = useHoverSliderContext();
  const reducedMotion = Boolean(useReducedMotion());

  const previous = () => {
    changeSlide((activeSlide - 1 + features.length) % features.length);
  };

  const next = () => {
    changeSlide((activeSlide + 1) % features.length);
  };

  return (
    <header>
      <div className="mb-5 flex items-center gap-3 text-sm font-bold text-[#287DB7]">
        <div
          aria-hidden="true"
          className="h-[2px] w-9 rounded-full bg-[#6BBAEF]"
        />
        <p>التفاصيل تصنع الفرق</p>
      </div>

      <div className="flex items-end justify-between gap-3 sm:gap-5">
        <h2
          id="why-choose-us-heading"
          className="min-w-0 text-[clamp(1.9rem,7.4vw,3rem)] font-bold leading-[1.35] tracking-tight text-[#032654] lg:text-[56px]"
        >
          لماذا تختارنا؟
        </h2>

        <div
          className="flex shrink-0 items-center gap-2 pb-1"
          role="group"
          aria-label="التنقل بين مميزات العيادة"
        >
          <motion.button
            type="button"
            aria-label="الميزة السابقة"
            onClick={previous}
            whileTap={reducedMotion ? undefined : { scale: 0.92 }}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#BFD8E9] bg-white text-[#032654] shadow-[0_5px_14px_rgba(3,38,84,0.07)] transition-colors hover:border-[#032654] hover:bg-[#E8F4FC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287DB7] sm:h-12 sm:w-12"
          >
            <ChevronRight size={22} aria-hidden="true" />
          </motion.button>

          <motion.button
            type="button"
            aria-label="الميزة التالية"
            onClick={next}
            whileTap={reducedMotion ? undefined : { scale: 0.92 }}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#032654] text-white shadow-[0_7px_18px_rgba(3,38,84,0.15)] transition-colors hover:bg-[#0C568C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287DB7] sm:h-12 sm:w-12"
          >
            <ChevronLeft size={22} aria-hidden="true" />
          </motion.button>
        </div>
      </div>
    </header>
  );
}

function DesktopFeatures() {
  const { activeSlide } = useHoverSliderContext();
  const reducedMotion = Boolean(useReducedMotion());

  return (
    <div className="mt-9 hidden border-t border-[#DFE8F1] lg:block">
      {features.map((feature, index) => {
        const active = activeSlide === index;

        return (
          <div key={feature.id} className="border-b border-[#DFE8F1] py-5">
            <div className="flex items-center gap-4">
              <p
                className={`w-8 shrink-0 text-sm font-bold tabular-nums ${
                  active ? "text-[#2375AE]" : "text-[#94A3B8]"
                }`}
              >
                {String(index + 1).padStart(2, "0")}
              </p>

              <TextStaggerHover
                index={index}
                text={feature.title}
                className="min-w-0 flex-1 text-[27px] font-bold leading-[1.45] tracking-tight xl:text-[31px]"
              />

              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{
                  rotate: active ? -45 : 0,
                  backgroundColor: active ? "#032654" : "#EAF5FD",
                  color: active ? "#FFFFFF" : "#6485A0",
                }}
                transition={{ duration: reducedMotion ? 0 : 0.3 }}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
              >
                <ArrowUpLeft size={20} />
              </motion.div>
            </div>

            <AnimatePresence initial={false}>
              {active && (
                <motion.p
                  key={feature.id}
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, height: 0, y: -4 }
                  }
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={
                    reducedMotion
                      ? { opacity: 0, height: 0 }
                      : { opacity: 0, height: 0, y: -4 }
                  }
                  transition={{ duration: reducedMotion ? 0 : 0.28 }}
                  className="mr-12 overflow-hidden text-base font-medium leading-8 text-[#52657A]"
                >
                  {feature.description}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        );
      })}

      <p className="mt-5 text-sm font-medium text-[#64748B]">
        مرّر على العنوان أو اضغط عليه لتغيير الصورة.
      </p>
    </div>
  );
}

function FeatureVisual() {
  const { activeSlide } = useHoverSliderContext();
  const reducedMotion = Boolean(useReducedMotion());
  const selected = features[activeSlide] ?? features[0];

  return (
    <div className="min-w-0">
      <div className="relative h-[340px] overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-[#E7F1F9] shadow-[0_20px_50px_-25px_rgba(3,38,84,0.24)] min-[400px]:h-[390px] sm:h-[460px] lg:h-[550px] lg:rounded-[36px]">
        <HoverSliderImageWrap>
          {features.map((feature, index) => (
            <HoverSliderImage
              key={feature.id}
              index={index}
              imageUrl={feature.imageUrl}
              alt={feature.imageAlt}
              loading={index === 0 ? "eager" : "lazy"}
              decoding="async"
            />
          ))}
        </HoverSliderImageWrap>

        <p className="pointer-events-none absolute right-4 top-4 z-20 rounded-full border border-white/35 bg-[#032654]/75 px-3 py-1.5 text-[11px] font-bold text-white backdrop-blur-sm lg:hidden">
          صورة للعرض
        </p>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#021B38]/95 via-[#021B38]/70 to-transparent px-5 pb-6 pt-20 text-white sm:px-7 lg:hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selected.id}
              initial={reducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: -8 }
              }
              transition={{ duration: reducedMotion ? 0 : 0.24 }}
            >
              <h3 className="text-xl font-bold leading-8 sm:text-2xl">
                {selected.title}
              </h3>
              <p className="mt-1 max-w-md text-sm font-medium leading-7 text-[#E2F1FB]">
                {selected.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <p
        dir="ltr"
        aria-live="polite"
        className="mt-4 text-right text-sm font-bold tabular-nums text-[#287DB7]"
      >
        {String(activeSlide + 1).padStart(2, "0")}
        {" / "}
        {String(features.length).padStart(2, "0")}
      </p>
    </div>
  );
}

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      dir="rtl"
      aria-labelledby="why-choose-us-heading"
      className="relative scroll-mt-28 bg-[#F8FAFC] px-4 pb-20 pt-20 text-[#032654] sm:px-6 sm:pt-24 lg:px-10 lg:py-28"
      style={{
        fontFamily: '"IBM Plex Sans Arabic", "Tajawal", sans-serif',
      }}
    >
      <HoverSlider className="mx-auto grid max-w-7xl items-start gap-7 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14">
        <div className="min-w-0 lg:col-start-1 lg:row-start-1">
          <FeatureHeading />
          <DesktopFeatures />
        </div>

        <div className="min-w-0 lg:col-start-2 lg:row-start-1 lg:pt-4">
          <FeatureVisual />
        </div>
      </HoverSlider>
    </section>
  );
}
