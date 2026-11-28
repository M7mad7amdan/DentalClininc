import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpLeft, CalendarDays, MapPin } from "lucide-react";

const CLINIC_IMAGE = "/Photos/HeroSection/ClinicImg.jpeg";
const DOCTOR_IMAGE = "/Photos/HeroSection/DoctorImg.JPEG";
const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reducedMotion = Boolean(useReducedMotion());
  const [doctorImageError, setDoctorImageError] = useState(false);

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
        <div className="relative isolate overflow-hidden bg-[#DFEAF2] lg:min-h-[620px]">
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 z-0"
            initial={reducedMotion ? false : { opacity: 0.6, scale: 1.045 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reducedMotion ? 0 : 1.55, ease: EASE }}
          >
            <img
              src={CLINIC_IMAGE}
              alt=""
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </motion.div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-[linear-gradient(180deg,rgba(248,251,254,0.96)_0%,rgba(246,250,253,0.91)_40%,rgba(235,246,252,0.75)_75%,rgba(234,246,254,0.65)_100%)] lg:bg-[linear-gradient(270deg,rgba(250,250,248,0.96)_0%,rgba(250,250,248,0.87)_26%,rgba(250,250,248,0.48)_51%,rgba(250,250,248,0.04)_85%)]"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-36 bg-gradient-to-t from-[#DDE9F1]/40 to-transparent"
          />

          <div className="relative z-10 mx-auto grid w-full max-w-[1500px] items-center gap-5 px-5 pb-8 pt-7 sm:gap-8 sm:px-9 sm:pb-12 sm:pt-10 lg:min-h-[680px] lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.8fr)] lg:gap-8 lg:px-14 lg:pb-14 lg:pt-12 xl:px-20">
            <div className="mx-auto w-full max-w-[760px] text-right lg:mx-0">
              <motion.p
                {...entrance(0.08)}
                className="mb-3 text-[11px] font-bold tracking-[0.01em] text-[#2879AA] sm:mb-4 sm:text-base lg:mb-6"
              >
                عيادات د. رأفت ماجد · طب وتجميل الأسنان
              </motion.p>

              <motion.h1
                {...entrance(0.18, 30)}
                id="clinic-hero-title"
                className="max-w-[360px] text-[clamp(2.25rem,9vw,3.1rem)] font-bold leading-[1.25] tracking-tight text-[#032654] sm:max-w-none sm:text-[clamp(3.4rem,6.1vw,5.1rem)] lg:text-[clamp(3.4rem,4.7vw,5rem)]"
              >
                دقّة تستحق ثقتك
              </motion.h1>

              <motion.svg
                {...entrance(0.3, 12)}
                viewBox="0 0 380 35"
                fill="none"
                className="mt-1 h-5 w-[180px] text-[#398FC5] sm:mt-2 sm:h-8 sm:w-[290px] lg:w-[325px]"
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
                {...entrance(0.37)}
                className="mt-3 max-w-[650px] text-[14px] font-medium leading-[1.85] text-[#31516B] sm:mt-5 sm:text-lg sm:leading-9 lg:text-xl"
              >
                عناية متكاملة بأسنانك في بيئة مريحة، تجمع بين الخبرة السريرية والتقنيات الحديثة والاهتمام بكل التفاصيل.
              </motion.p>

              <motion.div
                {...entrance(0.49)}
                className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-9 sm:flex sm:flex-wrap sm:gap-4"
              >
                <a
                  href="#contact"
                  className="group inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full bg-[#032654] px-2.5 text-[12px] font-bold text-white shadow-[0_14px_28px_rgba(3,38,84,0.18)] transition-[transform,background-color,box-shadow] duration-300 hover:-translate-y-1 hover:bg-[#125C92] hover:shadow-[0_17px_35px_rgba(3,38,84,0.24)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6BBAEF] sm:min-h-[58px] sm:gap-2 sm:px-8 sm:text-base"
                >
                  <CalendarDays size={18} aria-hidden="true" />
                  احجز موعدك
                </a>
                <a
                  href="#results"
                  className="group inline-flex min-h-[46px] items-center justify-center gap-1 rounded-full border border-[#032654]/35 bg-white/75 px-2.5 text-[12px] font-bold text-[#032654] backdrop-blur-sm transition-[transform,background-color] duration-300 hover:-translate-y-1 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6BBAEF] sm:min-h-[58px] sm:gap-2 sm:px-8 sm:text-base"
                >
                  شاهد حالاتنا
                  <ArrowUpLeft size={18} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1" />
                </a>
              </motion.div>

              <motion.div
                {...entrance(0.6)}
                className="mt-4 flex items-center gap-2 text-[11px] font-semibold text-[#315B79] sm:mt-8 sm:text-sm"
              >
                <MapPin size={16} aria-hidden="true" />
                <p>رام الله، فلسطين</p>
              </motion.div>
            </div>

            <motion.div
              initial={false}
              whileHover={reducedMotion ? undefined : { y: -5 }}
              transition={{ type: "spring", stiffness: 240, damping: 26 }}
              className="relative mx-auto w-full max-w-[470px] lg:w-full lg:max-w-[370px] xl:max-w-[390px]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 -bottom-3 hidden h-14 rounded-full bg-[#032654]/20 blur-2xl lg:block"
              />
              <div className="relative flex h-[144px] w-full overflow-hidden rounded-[22px] border border-white/85 bg-[#F8FCFF]/95 shadow-[0_14px_38px_rgba(3,38,84,0.15)] ring-1 ring-[#80B6D7]/25 sm:h-[174px] lg:hidden">
                <div className="relative z-10 flex w-[59%] flex-col justify-center px-5 py-4 text-right sm:px-7">
                  <div aria-hidden="true" className="mb-3 h-[2px] w-8 rounded-full bg-[#4EA4D5]" />
                  <p className="text-[10px] font-bold text-[#4388B3] sm:text-xs">فريق العيادة</p>
                  <p className="mt-1 text-[18px] font-bold leading-7 text-[#032654] sm:text-2xl">د. رأفت ماجد</p>
                  <p className="mt-1 text-[11px] font-medium text-[#456782] sm:text-sm">طب وتجميل الأسنان</p>
                </div>
                <div className="absolute inset-y-0 left-0 w-[47%] overflow-hidden bg-[#DCEAF4]">
                  {!doctorImageError ? (
                    <img
                      src={DOCTOR_IMAGE}
                      alt="الدكتور رأفت ماجد"
                      loading="eager"
                      decoding="async"
                      onLoad={() => setDoctorImageError(false)}
                      onError={() => setDoctorImageError(true)}
                      className="h-full w-full object-cover object-[center_21%]"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center px-2 text-center text-xs font-medium text-[#032654]" role="status">صورة الدكتور غير متاحة</div>
                  )}
                </div>
                <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[33%] w-[20%] bg-gradient-to-r from-transparent to-[#F8FCFF]" />
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[22px] ring-1 ring-inset ring-white/55" />
              </div>
              <div className="group relative hidden overflow-hidden rounded-[26px] border border-white/90 bg-[#DCEAF4] shadow-[0_20px_65px_rgba(3,38,84,0.2)] ring-1 ring-[#81B3D5]/40 sm:rounded-[30px] lg:block">
                <div className="relative aspect-[0.84] w-full overflow-hidden sm:aspect-[0.82] lg:aspect-[0.79]">
                  {!doctorImageError ? (
                    <img
                      src={DOCTOR_IMAGE}
                      alt="الدكتور رأفت ماجد"
                      loading="eager"
                      decoding="async"
                      onLoad={() => setDoctorImageError(false)}
                      onError={() => setDoctorImageError(true)}
                      className="absolute inset-0 block h-full w-full object-cover object-[center_19%] opacity-100 transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm font-semibold leading-7 text-[#032654]" role="status">
                      تعذّر تحميل صورة الدكتور. تأكد أن اسم الملف هو DoctorImg.JPEG داخل public/Photos/HeroSection
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_47%,rgba(3,38,84,0.05)_63%,rgba(3,38,84,0.87)_100%)]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[9px] rounded-[19px] border border-white/25 sm:inset-[11px] sm:rounded-[23px]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-5 pb-5 text-right sm:px-6 sm:pb-6">
                    <div aria-hidden="true" className="mb-2 h-[2px] w-10 rounded-full bg-[#9AD7F4]" />
                    <p className="text-lg font-bold text-white sm:text-[22px]">د. رأفت ماجد</p>
                    <p className="mt-1 text-xs font-medium text-[#E4F2FB] sm:text-sm">طب وتجميل الأسنان</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section
        id="vision"
        dir="rtl"
        aria-labelledby="clinic-vision-title"
        className="scroll-mt-[88px] bg-[#F7FBFE] px-5 py-16 text-[#032654] sm:px-8 sm:py-20 lg:px-12 lg:py-24"
        style={{ fontFamily: '"IBM Plex Sans Arabic", "Tajawal", sans-serif' }}
      >
        <div className="mx-auto grid max-w-7xl gap-9 lg:grid-cols-[minmax(240px,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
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
