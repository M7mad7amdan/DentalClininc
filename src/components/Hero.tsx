import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpLeft, Award, BookOpenCheck, CalendarDays, ChevronLeft, GraduationCap, MapPin, Plus, X } from "lucide-react";

const CLINIC_IMAGE = "/Photos/HeroSection/ClinicImg.jpeg";
const DOCTOR_IMAGE = "/Photos/HeroSection/DoctorImg.JPEG";
const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reducedMotion = Boolean(useReducedMotion());
  const [doctorImageError, setDoctorImageError] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const profileTriggerRef = useRef<HTMLButtonElement>(null);
  const profileCloseRef = useRef<HTMLButtonElement>(null);
  const profileDialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!profileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => profileCloseRef.current?.focus());

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setProfileOpen(false);
        return;
      }

      if (event.key !== "Tab") return;
      const dialog = profileDialogRef.current;
      if (!dialog) return;
      const items = Array.from(dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      ));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      requestAnimationFrame(() => profileTriggerRef.current?.focus({ preventScroll: true }));
    };
  }, [profileOpen]);

  const navigateFromProfile = (sectionId: string) => {
    setProfileOpen(false);
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    if (element) window.history.replaceState(null, "", `#${sectionId}`);
  };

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
        <div
          ref={heroRef}
          className="relative isolate overflow-hidden bg-[#F8FAFC] lg:grid lg:min-h-[680px] lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.8fr)] lg:items-center lg:gap-8 lg:px-14 lg:py-14 xl:px-20 2xl:px-40"
        >
          <div className="relative z-10 px-5 pt-6 sm:px-9 sm:pt-10 lg:col-start-1 lg:row-start-1 lg:p-0">
            <div className="mx-auto w-full max-w-[640px] text-right lg:mx-0 lg:max-w-[760px]">
              <motion.h1
                {...entrance(0.1, 30)}
                id="clinic-hero-title"
                className="text-[clamp(2.1rem,9.6vw,2.9rem)] font-bold leading-[1.25] tracking-tight text-[#032654] sm:text-5xl lg:text-[clamp(3.4rem,4.7vw,5rem)]"
              >
                دقّة تستحق ثقتك
              </motion.h1>

              <motion.svg
                {...entrance(0.22, 10)}
                viewBox="0 0 380 35"
                fill="none"
                className="mt-1 hidden h-7 w-[250px] text-[#0C568C] sm:block lg:w-[325px]"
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
                {...entrance(0.3)}
                className="mt-3 max-w-[34rem] text-[15px] font-medium leading-8 text-[#31516B] sm:mt-5 sm:text-lg sm:leading-9 lg:max-w-[650px] lg:text-xl"
              >
                عناية متكاملة بأسنانك في بيئة مريحة، تجمع بين الخبرة السريرية والتقنيات الحديثة والاهتمام بكل التفاصيل.
              </motion.p>

              <motion.div
                {...entrance(0.4)}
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
            </div>
          </div>

          <div className="relative mt-7 h-[clamp(320px,90vw,440px)] lg:contents">
            <svg
              aria-hidden="true"
              viewBox="0 0 375 70"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 top-[18%] h-[22%] w-full text-[#6BBAEF] lg:hidden"
              fill="none"
            >
              <motion.path
                d="M0 68 C95 6 280 6 375 68"
                stroke="currentColor"
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                initial={reducedMotion ? false : { pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: reducedMotion ? 0 : 1.6, delay: reducedMotion ? 0 : 0.5, ease: EASE }}
              />
            </svg>

            <motion.div
              aria-hidden="true"
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: reducedMotion ? 0 : 1.3, delay: reducedMotion ? 0 : 0.15, ease: EASE }}
              className="absolute inset-x-0 bottom-0 top-[26%] z-0 overflow-hidden bg-[#DFEAF2] [clip-path:ellipse(78%_100%_at_50%_100%)] lg:inset-0 lg:[clip-path:none]"
            >
              <motion.img
                src={CLINIC_IMAGE}
                alt=""
                fetchPriority="high"
                decoding="async"
                style={{ y: reducedMotion ? 0 : imageY, scale: reducedMotion ? 1 : 1.1 }}
                className="h-full w-full object-cover object-center"
              />
              <div className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(270deg,rgba(248,250,252,0.96)_0%,rgba(248,250,252,0.88)_28%,rgba(248,250,252,0.5)_52%,rgba(248,250,252,0.04)_86%)] lg:block" />
            </motion.div>

            <figure className="absolute inset-x-5 bottom-4 z-10 flex items-end gap-3 sm:inset-x-9 sm:bottom-6 lg:relative lg:inset-auto lg:bottom-auto lg:col-start-2 lg:row-start-1 lg:block lg:w-full lg:max-w-[390px] lg:justify-self-center">
              <div aria-hidden="true" className="pointer-events-none absolute -inset-3 hidden rounded-t-full rounded-b-[36px] border border-white/70 lg:block" />
              <div className="relative shrink-0">
                <div className="group relative aspect-[3/4] h-[clamp(190px,56vw,260px)] overflow-hidden rounded-t-full rounded-b-[20px] border-[3px] border-white bg-[#DCEAF4] shadow-[0_14px_34px_rgba(3,38,84,0.2)] lg:aspect-[4/5] lg:h-auto lg:w-full lg:rounded-b-[28px] lg:border-[5px]">
                  <motion.div
                    initial={reducedMotion ? false : { clipPath: "inset(100% 0% 0% 0%)" }}
                  animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                  transition={{ duration: reducedMotion ? 0 : 1.1, delay: reducedMotion ? 0 : 0.55, ease: EASE }}
                  className="absolute inset-0"
                >
                  {!doctorImageError ? (
                    <img
                      src={DOCTOR_IMAGE}
                      alt="الدكتور رأفت ماجد"
                      loading="eager"
                      decoding="async"
                      onError={() => setDoctorImageError(true)}
                      className="h-full w-full object-cover object-[center_18%] motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out lg:group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div role="status" className="flex h-full items-center justify-center px-2 text-center text-xs font-medium leading-6 text-[#032654]">
                      صورة الدكتور غير متاحة
                    </div>
                  )}
                </motion.div>
                </div>

                <motion.button
                  ref={profileTriggerRef}
                  type="button"
                  aria-label="تعرّف على د. رأفت ماجد"
                  aria-haspopup="dialog"
                  aria-expanded={profileOpen}
                  onClick={() => setProfileOpen(true)}
                  initial={reducedMotion ? false : { opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 1.2, ease: EASE }}
                  whileHover={reducedMotion ? undefined : { scale: 1.08 }}
                  whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                  className="group/profile absolute -left-4 top-[27%] z-30 flex h-12 w-12 items-center justify-center rounded-full border-[3px] border-white bg-[#032654] text-white shadow-[0_8px_25px_rgba(3,38,84,0.28)] outline-offset-4 transition-colors hover:bg-[#0C568C] focus-visible:outline-2 focus-visible:outline-[#6BBAEF] sm:-left-5 sm:h-14 sm:w-14 lg:-left-7 lg:top-[43%] lg:h-[62px] lg:w-[62px]"
                >
                  <Plus size={23} strokeWidth={2.3} className="transition-transform duration-300 group-hover/profile:rotate-90" aria-hidden="true" />
                  <div className="pointer-events-none absolute left-[calc(100%+12px)] top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-full border border-[#DDEBF4] bg-white px-4 py-2 text-xs font-bold text-[#032654] opacity-0 shadow-[0_8px_20px_rgba(3,38,84,0.12)] transition-opacity duration-300 group-hover/profile:opacity-100 group-focus-visible/profile:opacity-100 lg:block">
                    تعرّف على د. رأفت
                  </div>
                </motion.button>
              </div>

              <motion.figcaption
                {...entrance(0.95, 14)}
                className="min-w-0 max-w-[320px] flex-1 rounded-2xl border border-white/70 bg-white/80 px-3.5 py-3 text-right shadow-[0_8px_24px_rgba(3,38,84,0.12)] backdrop-blur-md sm:px-4 lg:absolute lg:inset-x-6 lg:bottom-6 lg:max-w-none lg:flex-none lg:rounded-[20px] lg:px-5 lg:py-4"
              >
                <p className="text-[14px] font-bold leading-6 text-[#032654] sm:text-base lg:text-lg">عيادات د. رأفت ماجد</p>
                <p className="text-[12px] font-medium leading-5 text-[#0C568C] sm:text-[13px] lg:text-sm">طب وتجميل الأسنان</p>
                <div className="mt-2 flex items-center gap-1.5 border-t border-[#032654]/10 pt-2 text-[12px] font-semibold text-[#315B79] sm:text-[13px]">
                  <MapPin size={14} aria-hidden="true" className="shrink-0 text-[#0C568C]" />
                  <p>رام الله، فلسطين</p>
                </div>
              </motion.figcaption>
            </figure>
          </div>
        </div>
      </section>


      {typeof document !== "undefined" && createPortal(
        <AnimatePresence>
          {profileOpen && (
            <div className="fixed inset-0 z-[200]" dir="rtl" style={{ fontFamily: '"IBM Plex Sans Arabic", "Tajawal", sans-serif' }}>
              <motion.button
                type="button"
                aria-label="إغلاق نبذة الدكتور"
                className="absolute inset-0 h-full w-full cursor-default bg-[#021A35]/70 backdrop-blur-[5px]"
                onClick={() => setProfileOpen(false)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.28 }}
              />
              <motion.div
                ref={profileDialogRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="doctor-profile-title"
                aria-describedby="doctor-profile-description"
                initial={reducedMotion ? false : isMobile ? { y: "100%" } : { x: "-100%" }}
                animate={{ x: 0, y: 0 }}
                exit={reducedMotion ? { opacity: 0 } : isMobile ? { y: "100%" } : { x: "-100%" }}
                transition={{ duration: reducedMotion ? 0 : 0.48, ease: EASE }}
                className="absolute inset-x-0 bottom-0 flex max-h-[92dvh] flex-col overflow-hidden rounded-t-[30px] border border-white/80 bg-[#F8FBFE] text-[#032654] shadow-[0_-20px_70px_rgba(3,38,84,0.18)] md:inset-x-auto md:bottom-0 md:left-0 md:top-0 md:h-full md:max-h-none md:w-full md:max-w-[480px] md:rounded-none md:border-r md:border-white/30 md:shadow-[20px_0_80px_rgba(3,38,84,0.2)]"
              >
                <div className="mx-auto mt-3 h-1.5 w-12 shrink-0 rounded-full bg-[#B3CDE0] md:hidden" aria-hidden="true" />
                <div className="flex shrink-0 items-center justify-between border-b border-[#E1ECF4] px-5 py-4 sm:px-8">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#356C92]">
                    <BookOpenCheck size={19} aria-hidden="true" />
                    تعرّف على طبيبك
                  </div>
                  <button
                    ref={profileCloseRef}
                    type="button"
                    onClick={() => setProfileOpen(false)}
                    aria-label="إغلاق"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DAE8F2] bg-white text-[#032654] transition-colors hover:bg-[#E9F5FC] focus-visible:outline-2 focus-visible:outline-[#287DB7]"
                  >
                    <X size={20} aria-hidden="true" />
                  </button>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 pb-7 pt-6 sm:px-8 sm:pt-8">
                  <div className="flex items-center gap-4">
                    <div className="h-[92px] w-[80px] shrink-0 overflow-hidden rounded-[16px] bg-[#DCEAF4] shadow-[0_6px_18px_rgba(3,38,84,0.12)] sm:h-[112px] sm:w-[96px]">
                      {!doctorImageError ? (
                        <img src={DOCTOR_IMAGE} alt="" className="h-full w-full object-cover object-[center_15%]" />
                      ) : (
                        <div className="flex h-full items-center justify-center text-center text-xs">صورة الدكتور</div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="mb-1 text-xs font-bold tracking-wide text-[#287DB7]">طب وتجميل الأسنان</p>
                      <h2 id="doctor-profile-title" className="text-[24px] font-bold leading-[1.4] sm:text-[29px]">د. رأفت ماجد</h2>
                      <p className="mt-1 text-sm font-medium text-[#52728B]">عيادات د. رأفت ماجد · رام الله</p>
                    </div>
                  </div>

                  <div className="my-7 h-px bg-[#DFE9F2]" aria-hidden="true" />

                  <h3 className="text-lg font-bold sm:text-xl">نبذة عن الدكتور</h3>
                  <p id="doctor-profile-description" className="mt-3 text-[14px] font-medium leading-[2.05] text-[#47647A] sm:text-[15px]">
                    يهتم د. رأفت ماجد بالتشخيص الدقيق وشرح خيارات العلاج للمريض، مع التركيز على راحة المراجع واستخدام التقنيات المناسبة لكل حالة. وتوثّق شهاداته مشاركته في برامج تدريبية بمجالات مختلفة من طب الأسنان.
                  </p>

                  <div className="mt-6 rounded-[21px] border border-[#DCE9F3] bg-white p-4 sm:p-5">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF7FC] text-[#0C568C]">
                        <GraduationCap size={21} aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-[#6B8498]">المؤهل الأكاديمي</p>
                        <p className="mt-1 text-base font-bold leading-7">جامعة عين شمس</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <h3 className="mb-3 flex items-center gap-2 text-base font-bold">
                      <Award size={19} className="text-[#287DB7]" aria-hidden="true" />
                      مجالات التدريب والخبرة
                    </h3>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {[
                        "تصميم الابتسامة الرقمي",
                        "زراعة الأسنان",
                        "علاج عصب الأسنان",
                        "القشور التجميلية",
                      ].map((field) => (
                        <div key={field} className="rounded-xl border border-[#E0EBF3] bg-white px-3.5 py-3 text-[13px] font-semibold leading-6 text-[#315B79]">
                          {field}
                        </div>
                      ))}
                    </div>
                  </div>

                  <p className="mt-5 text-xs font-medium leading-6 text-[#72899B]">
                    يمكن الاطلاع على شهادات الدورات والبرامج التدريبية ضمن قسم الشهادات والخبرات.
                  </p>
                </div>

                <div className="grid shrink-0 grid-cols-2 gap-3 border-t border-[#E1ECF4] bg-white/95 px-5 py-4 pb-[max(16px,env(safe-area-inset-bottom))] sm:px-8">
                  <button
                    type="button"
                    onClick={() => navigateFromProfile("certificates")}
                    className="inline-flex min-h-[50px] items-center justify-center gap-1.5 rounded-xl border border-[#CADFEB] bg-white px-2 text-[12px] font-bold text-[#032654] transition-colors hover:bg-[#EDF7FC] focus-visible:outline-2 focus-visible:outline-[#287DB7] sm:text-sm"
                  >
                    الشهادات والخبرات
                    <ChevronLeft size={16} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateFromProfile("contact")}
                    className="inline-flex min-h-[50px] items-center justify-center gap-1.5 rounded-xl bg-[#032654] px-2 text-[12px] font-bold text-white transition-colors hover:bg-[#0C568C] focus-visible:outline-2 focus-visible:outline-[#6BBAEF] sm:text-sm"
                  >
                    احجز موعدك
                    <CalendarDays size={16} aria-hidden="true" />
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body
      )}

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