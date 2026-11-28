import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpLeft, CalendarDays, MapPin } from "lucide-react";

const CLINIC_IMAGE = "/Photos/HeroSection/ClinicImg.jpeg";
const DOCTOR_IMAGE = "/Photos/HeroSection/DoctorImg.JPEG";
const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reducedMotion = Boolean(useReducedMotion());
  const [doctorImageError, setDoctorImageError] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "4%"]);

  const entrance = (delay: number, distance = 22) => ({
    initial: reducedMotion ? false : { opacity: 0, y: distance },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: reducedMotion ? 0 : 0.85,
      delay: reducedMotion ? 0 : delay,
      ease: EASE,
    },
  });

  return (
    <>
      <section
        id="home"
        dir="rtl"
        aria-labelledby="clinic-hero-title"
        className="relative isolate scroll-mt-[82px] bg-[#F8FAFC] pt-[82px] text-[#032654] sm:scroll-mt-[90px] sm:pt-[90px]"
        style={{ fontFamily: '"IBM Plex Sans Arabic", "Tajawal", sans-serif' }}
      >
        <div ref={heroRef} className="relative isolate overflow-hidden bg-[#DFEAF2] lg:min-h-[680px]">
          <motion.div
            aria-hidden="true"
            className="relative h-[clamp(200px,54vw,340px)] overflow-hidden lg:absolute lg:inset-0 lg:h-auto"
            initial={reducedMotion ? false : { opacity: 0.6, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reducedMotion ? 0 : 1.4, ease: EASE }}
          >
            <motion.img
              src={CLINIC_IMAGE}
              alt=""
              fetchPriority="high"
              decoding="async"
              style={{ y: reducedMotion ? 0 : imageY, scale: reducedMotion ? 1 : 1.1 }}
              className="h-full w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#032654]/25 via-transparent to-transparent lg:hidden" />
            <div className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(270deg,rgba(248,250,252,0.96)_0%,rgba(248,250,252,0.88)_28%,rgba(248,250,252,0.5)_52%,rgba(248,250,252,0.04)_86%)] lg:block" />
          </motion.div>

          <div className="relative z-10 -mt-7 flex flex-col rounded-t-[28px] bg-[#F8FAFC] px-5 pb-9 sm:-mt-9 sm:px-9 sm:pb-12 lg:mx-auto lg:mt-0 lg:grid lg:min-h-[680px] lg:max-w-[1500px] lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.8fr)] lg:items-center lg:gap-8 lg:rounded-none lg:bg-transparent lg:px-14 lg:py-14 xl:px-20">
            <motion.figure
              {...entrance(0.3, 26)}
              className="group relative z-10 mx-auto -mt-12 flex w-full max-w-[640px] items-end gap-3.5 sm:-mt-14 sm:gap-5 lg:col-start-2 lg:row-start-1 lg:mt-0 lg:block lg:max-w-[390px] lg:justify-self-center lg:overflow-hidden lg:rounded-[28px] lg:shadow-[0_18px_50px_rgba(3,38,84,0.16)] lg:ring-1 lg:ring-[#6BBAEF]/30"
            >
              <div className="relative h-[104px] w-[84px] shrink-0 overflow-hidden rounded-[18px] border-[3px] border-[#F8FAFC] bg-[#DCEAF4] shadow-[0_8px_22px_rgba(3,38,84,0.14)] min-[400px]:h-[116px] min-[400px]:w-[94px] sm:h-[136px] sm:w-[110px] sm:rounded-[22px] lg:aspect-[4/5] lg:h-auto lg:w-full lg:rounded-none lg:border-0 lg:shadow-none">
                {!doctorImageError ? (
                  <img
                    src={DOCTOR_IMAGE}
                    alt="الدكتور رأفت ماجد"
                    loading="eager"
                    decoding="async"
                    onError={() => setDoctorImageError(true)}
                    className="absolute inset-0 h-full w-full object-cover object-[center_20%] motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out lg:group-hover:scale-[1.03]"
                  />
                ) : (
                  <div role="status" className="absolute inset-0 flex items-center justify-center px-2 text-center text-xs font-medium leading-6 text-[#032654]">
                    صورة الدكتور غير متاحة
                  </div>
                )}
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(180deg,transparent_52%,rgba(3,38,84,0.88)_100%)] lg:block" />
              </div>
              <figcaption className="pb-1 text-right lg:absolute lg:inset-x-0 lg:bottom-0 lg:p-6 lg:pb-6">
                <p className="text-base font-bold leading-7 text-[#032654] sm:text-xl lg:text-[22px] lg:text-white">عيادات د. رأفت ماجد</p>
                <p className="text-[13px] font-medium leading-6 text-[#0C568C] sm:text-sm lg:text-[#E4F2FB]">طب وتجميل الأسنان</p>
              </figcaption>
            </motion.figure>

            <div className="mx-auto mt-5 w-full max-w-[640px] text-right sm:mt-7 lg:col-start-1 lg:row-start-1 lg:mx-0 lg:mt-0 lg:max-w-[760px]">
              <motion.h1
                {...entrance(0.12, 30)}
                id="clinic-hero-title"
                className="text-[clamp(2rem,9.2vw,2.75rem)] font-bold leading-[1.25] tracking-tight text-[#032654] sm:text-5xl lg:text-[clamp(3.4rem,4.7vw,5rem)]"
              >
                دقّة تستحق ثقتك
              </motion.h1>

              <motion.svg
                {...entrance(0.24, 10)}
                viewBox="0 0 380 35"
                fill="none"
                className="mt-1 h-4 w-[150px] text-[#0C568C] sm:h-7 sm:w-[250px] lg:w-[325px]"
                aria-hidden="true"
              >
                <motion.path
                  d="M8 27 C104 3 277 3 372 27"
                  stroke="currentColor"
                  strokeWidth="2.7"
                  strokeLinecap="round"
                  initial={reducedMotion ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: reducedMotion ? 0 : 1.2, delay: reducedMotion ? 0 : 0.4, ease: EASE }}
                />
              </motion.svg>

              <motion.p
                {...entrance(0.34)}
                className="mt-3 max-w-[34rem] text-[15px] font-medium leading-8 text-[#31516B] sm:mt-5 sm:text-lg sm:leading-9 lg:max-w-[650px] lg:text-xl"
              >
                عناية متكاملة بأسنانك في بيئة مريحة، تجمع بين الخبرة السريرية والتقنيات الحديثة والاهتمام بكل التفاصيل.
              </motion.p>

              <motion.div
                {...entrance(0.44)}
                className="mt-5 grid grid-cols-[1.1fr_1fr] gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:gap-4"
              >
                <a
                  href="#contact"
                  className="group inline-flex min-h-[48px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#032654] px-3 text-[13px] font-bold text-white shadow-[0_12px_26px_rgba(3,38,84,0.18)] transition-[transform,background-color,box-shadow] duration-300 hover:bg-[#0C568C] hover:shadow-[0_16px_32px_rgba(3,38,84,0.24)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6BBAEF] motion-safe:hover:-translate-y-0.5 min-[380px]:text-sm sm:min-h-[58px] sm:gap-2 sm:px-8 sm:text-base"
                >
                  <CalendarDays size={17} aria-hidden="true" />
                  احجز موعدك
                </a>
                <a
                  href="#results"
                  className="group inline-flex min-h-[48px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#032654]/30 bg-white px-3 text-[13px] font-bold text-[#032654] transition-[transform,background-color,border-color] duration-300 hover:border-[#0C568C] hover:bg-[#F1F7FB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6BBAEF] motion-safe:hover:-translate-y-0.5 min-[380px]:text-sm sm:min-h-[58px] sm:gap-2 sm:px-8 sm:text-base"
                >
                  شاهد حالاتنا
                  <ArrowUpLeft size={17} aria-hidden="true" className="transition-transform duration-300 motion-safe:group-hover:-translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                </a>
              </motion.div>

              <motion.div
                {...entrance(0.54)}
                className="mt-5 flex items-center gap-2 border-t border-[#032654]/10 pt-4 text-[13px] font-semibold text-[#315B79] sm:mt-8 sm:text-sm lg:max-w-[650px]"
              >
                <MapPin size={16} aria-hidden="true" className="text-[#0C568C]" />
                <p>رام الله، فلسطين</p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="vision"
        dir="rtl"
        aria-labelledby="clinic-vision-title"
        className="scroll-mt-[88px] bg-[#F7FBFE] px-5 py-14 text-[#032654] sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        style={{ fontFamily: '"IBM Plex Sans Arabic", "Tajawal", sans-serif' }}
      >
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[minmax(240px,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: reducedMotion ? 0 : 0.72, ease: EASE }}
            className="lg:border-l lg:border-[#CFE6F5] lg:pl-9"
          >
            <p className="mb-3 text-sm font-bold text-[#3488BD]">تعرّف على رؤيتنا</p>
            <h2 id="clinic-vision-title" className="text-4xl font-bold leading-[1.35] sm:text-5xl lg:text-[3.5rem]">
              رؤيتنا
            </h2>
            <div aria-hidden="true" className="mt-5 h-[3px] w-20 rounded-full bg-[#6BBAEF]" />
            <p className="mt-6 max-w-sm text-xl font-semibold leading-9 text-[#235B82] sm:text-2xl">
              دقّة تستحق ثقتك.
            </p>
          </motion.div>

          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.13 }}
            transition={{ duration: reducedMotion ? 0 : 0.82, delay: reducedMotion ? 0 : 0.1, ease: EASE }}
            className="max-w-[830px] space-y-7 text-[15px] font-medium leading-[2.15] text-[#37546A] sm:text-[17px] sm:leading-[2.3] lg:text-[18px]"
          >
            <p>
              عيادات الدكتور رأفت ماجد تجمع بين العلم والخبرة السريرية وتقنيات طبّ الأسنان الرقمي الحديثة. نبدأ بالاستماع إليك لنفهم ما يزعجك وما تتمنّى الوصول إليه. وبعد فحص شامل وتشخيص دقيق، نشرح لك ما نراه ونناقش معك الخيارات، لنرسم معًا خطة علاج تراعي تفاصيل حالتك وأولوياتك، وتحافظ على أسنانك الطبيعية كلّما أمكن.
            </p>
            <p>
              وراحتك تبدأ من لحظة حجز موعدك. نهتمّ بوقتك، وبدفء الاستقبال، وبأجواء العيادة حتى رائحتها. وأثناء العلاج، نوضّح لك كل خطوة ونختار التقنيات المناسبة لتخفيف الألم والقلق. هكذا نكسب ثقتك، حين تعرف لماذا نوصي بعلاجك، وتشارك في قراره، وتلمس أثر هذه العناية في كل زيارة.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}