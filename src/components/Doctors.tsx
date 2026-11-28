import { useRef, useState, type CSSProperties, type TouchEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpLeft,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  HeartPulse,
  IdCard,
  MoveHorizontal,
  RotateCcw,
  UserRound,
} from "lucide-react";
import "./Doctors.css";

export type ClinicDoctor = {
  id: string;
  name: string;
  specialty: string;
  position: string;
  summary: string;
  experience: string[];
  image: string;
  accent: string;
};

export const DEMO_DOCTORS: ClinicDoctor[] = [
  {
    id: "demo-restorative",
    name: "د. أحمد ناصر",
    specialty: "طب الأسنان الترميمي",
    position: "طبيب أسنان",
    summary: "يهتم بتقييم الأسنان ووضع خطة علاجية واضحة تراعي احتياجات المريض والمحافظة على الأسنان الطبيعية.",
    experience: ["فحص وتشخيص", "ترميم الأسنان", "خطط علاجية"],
    image: "/Photos/Doctors/demo-doctor-01.webp",
    accent: "#276E9C",
  },
  {
    id: "demo-orthodontics",
    name: "د. ليان خالد",
    specialty: "تقويم الأسنان",
    position: "أخصائية أسنان",
    summary: "تركز على دراسة الإطباق واصطفاف الأسنان ومناقشة خيارات التقويم المناسبة بعد الفحص.",
    experience: ["التقويم", "تقييم الإطباق", "متابعة الحالات"],
    image: "/Photos/Doctors/demo-doctor-02.webp",
    accent: "#5995B5",
  },
  {
    id: "demo-implants",
    name: "د. عمر حمزة",
    specialty: "زراعة الأسنان",
    position: "طبيب أسنان",
    summary: "يعمل على تقييم حالات الأسنان المفقودة ومناقشة خيارات التعويض والعلاج وفق احتياجات كل حالة.",
    experience: ["زراعة الأسنان", "التشخيص", "التخطيط العلاجي"],
    image: "/Photos/Doctors/demo-doctor-03.webp",
    accent: "#3F819B",
  },
  {
    id: "demo-pediatric",
    name: "د. سارة أمين",
    specialty: "طب أسنان الأطفال",
    position: "طبيبة أسنان",
    summary: "تهتم بجعل زيارة الطفل أكثر راحة وتقديم إرشادات واضحة للعائلة حول العناية بصحة الفم والأسنان.",
    experience: ["أسنان الأطفال", "التوعية الوقائية", "متابعة النمو"],
    image: "/Photos/Doctors/demo-doctor-04.webp",
    accent: "#7396C3",
  },
];

const CLINIC_WHATSAPP = (import.meta.env.VITE_CLINIC_WHATSAPP || "970568516515").replace(/\D/g, "");

const ease = [0.22, 1, 0.36, 1] as const;

function DoctorPortrait({ doctor }: { doctor: ClinicDoctor }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="clinic-team__portrait">
      <div className="clinic-team__portrait-fallback" aria-hidden="true">
        <UserRound size={68} strokeWidth={1} />
      </div>
      {!failed && (
        <img
          src={doctor.image}
          alt={`صورة توضيحية لشخصية تجريبية: ${doctor.name}`}
          loading="lazy"
          decoding="async"
          draggable={false}
          onError={() => setFailed(true)}
        />
      )}
      <div className="clinic-team__portrait-overlay" aria-hidden="true" />
      {/* <p className="clinic-team__portrait-caption">صورة تجريبية</p> */}
    </div>
  );
}

type BadgeProps = {
  doctor: ClinicDoctor;
  index: number;
  selected: boolean;
  flipped: boolean;
  reducedMotion: boolean;
  onChoose: () => void;
  canChoose?: () => boolean;
};

function DoctorBadge({
  doctor,
  index,
  selected,
  flipped,
  reducedMotion,
  onChoose,
  canChoose,
}: BadgeProps) {
  return (
    <motion.div
      className={`clinic-team__lanyard ${selected ? "clinic-team__lanyard--selected" : ""}`}
      style={{ "--doctor-accent": doctor.accent } as CSSProperties}
      initial={reducedMotion ? false : { opacity: 0, y: -18, rotate: index % 2 === 0 ? -1.6 : 1.6 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reducedMotion ? 0 : 0.85, delay: reducedMotion ? 0 : index * 0.1, ease }}
      whileHover={reducedMotion ? undefined : { y: -4, rotate: index % 2 === 0 ? 0.65 : -0.65 }}
    >
      <div className="clinic-team__lanyard-ring" aria-hidden="true" />
      <div className="clinic-team__lanyard-strap" aria-hidden="true">
        <div />
      </div>
      <div className="clinic-team__lanyard-clip" aria-hidden="true">
        <div />
      </div>

      <div className="clinic-team__card-scene">
        <motion.button
          type="button"
          className="clinic-team__card"
          aria-label={`${doctor.name}، ${doctor.specialty}. ${flipped ? "عرض الصورة" : "عرض معلومات الطبيب"}`}
          aria-pressed={flipped}
          onClick={() => {
            if (canChoose && !canChoose()) return;
            onChoose();
          }}
          initial={false}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 190, damping: 23 }}
        >
          <div className="clinic-team__face clinic-team__face--front">
            <div className="clinic-team__badge-head">
              <IdCard size={15} strokeWidth={1.8} aria-hidden="true" />
              <p>الطاقم الطبي</p>
              <p className="clinic-team__badge-number">{String(index + 1).padStart(2, "0")}</p>
            </div>
            <DoctorPortrait doctor={doctor} />
            <div className="clinic-team__card-identity">
              <p className="clinic-team__card-name">{doctor.name}</p>
              <p className="clinic-team__card-specialty">{doctor.specialty}</p>
              <div className="clinic-team__card-bottom">
                <p>DR. RAFAT MAJID CLINIC</p>
                <RotateCcw size={14} aria-hidden="true" />
              </div>
            </div>
          </div>

          <div className="clinic-team__face clinic-team__face--back">
            <div className="clinic-team__badge-head">
              <HeartPulse size={16} strokeWidth={1.7} aria-hidden="true" />
              <p>تعرّف على الطبيب</p>
              <p className="clinic-team__badge-number">{String(index + 1).padStart(2, "0")}</p>
            </div>
            <div className="clinic-team__back-content">
              <p className="clinic-team__back-label">{doctor.position}</p>
              <h3>{doctor.name}</h3>
              <p className="clinic-team__back-role">{doctor.specialty}</p>
              <div className="clinic-team__back-rule" />
              <p className="clinic-team__back-description">{doctor.summary}</p>
              <div className="clinic-team__back-tags">
                {doctor.experience.map((tag) => (
                  <p key={tag}>{tag}</p>
                ))}
              </div>
              <p className="clinic-team__back-hint">اضغط لإظهار الصورة مجددًا</p>
            </div>
          </div>
        </motion.button>
      </div>
    </motion.div>
  );
}

export default function Doctors() {
  const reducedMotion = Boolean(useReducedMotion());
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [flippedId, setFlippedId] = useState<string | null>(null);
  const [direction, setDirection] = useState(1);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const lastSwipe = useRef(0);
  const selected = DEMO_DOCTORS[selectedIndex];

  const choose = (index: number) => {
    setSelectedIndex(index);
    setFlippedId((previous) => (previous === DEMO_DOCTORS[index].id ? null : DEMO_DOCTORS[index].id));
  };

  const goTo = (index: number) => {
    const next = (index + DEMO_DOCTORS.length) % DEMO_DOCTORS.length;
    setDirection(next === selectedIndex ? 1 : index > selectedIndex ? 1 : -1);
    setSelectedIndex(next);
    setFlippedId(null);
  };

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStart.current = {
      x: event.touches[0].clientX,
      y: event.touches[0].clientY,
    };
  };

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.x;
    const dy = event.changedTouches[0].clientY - start.y;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      lastSwipe.current = Date.now();
      goTo(selectedIndex + (dx < 0 ? 1 : -1));
    }
  };

  const whatsappLink = `https://wa.me/${CLINIC_WHATSAPP}?text=${encodeURIComponent(
    `مرحبًا، أود الاستفسار عن موعد مسبق مع ${selected.name} في عيادات د. رأفت ماجد.`,
  )}`;

  return (
    <section
      id="specialists"
      dir="rtl"
      aria-labelledby="clinic-team-title"
      className="clinic-team"
      style={{ fontFamily: '"IBM Plex Sans Arabic", "Tajawal", sans-serif' }}
    >
      <div className="clinic-team__ambient" aria-hidden="true" />
      <div className="clinic-team__container">
        <motion.header
          className="clinic-team__intro"
          initial={reducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: reducedMotion ? 0 : 0.75, ease }}
        >
          <p className="clinic-team__eyebrow">العناية تبدأ بمن تثق بهم</p>
          <h2 id="clinic-team-title">الأطباء <em>والأخصائيون</em></h2>
          <p className="clinic-team__subtitle">
            تعرّف على فريق الرعاية الطبية، واكتشف مجالات الاهتمام لكل طبيب.
            اختر البطاقة واقلبها لتقرأ التفاصيل.
          </p>
          
        </motion.header>

        <div className="clinic-team__desktop" aria-label="بطاقات الفريق الطبي">
          <div className="clinic-team__rail" aria-hidden="true" />
          <div className="clinic-team__grid">
            {DEMO_DOCTORS.map((doctor, index) => (
              <DoctorBadge
                key={doctor.id}
                doctor={doctor}
                index={index}
                selected={index === selectedIndex}
                flipped={flippedId === doctor.id}
                reducedMotion={reducedMotion}
                onChoose={() => choose(index)}
              />
            ))}
          </div>
          <div className="clinic-team__desktop-hint">
            <RotateCcw size={16} aria-hidden="true" />
            <p>اضغط على أي بطاقة لقلبها ومعرفة المزيد</p>
          </div>
        </div>

        <div className="clinic-team__mobile" aria-label="استعراض الأطباء بالسحب">
          <div className="clinic-team__rail" aria-hidden="true" />
          <div
            className="clinic-team__mobile-stage"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.div
                key={selected.id}
                custom={direction}
                initial={reducedMotion ? false : { opacity: 0, x: direction * 70, rotate: direction * 5 }}
                animate={{ opacity: 1, x: 0, rotate: 0 }}
                exit={reducedMotion ? undefined : { opacity: 0, x: direction * -70, rotate: direction * -5 }}
                transition={{ duration: reducedMotion ? 0 : 0.35, ease }}
                className="clinic-team__mobile-item"
              >
                <DoctorBadge
                  doctor={selected}
                  index={selectedIndex}
                  selected
                  flipped={flippedId === selected.id}
                  reducedMotion={reducedMotion}
                  onChoose={() => choose(selectedIndex)}
                  canChoose={() => Date.now() - lastSwipe.current > 350}
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="clinic-team__mobile-controls">
            <button type="button" onClick={() => goTo(selectedIndex - 1)} aria-label="الطبيب السابق">
              <ChevronRight size={21} />
            </button>
            <div className="clinic-team__mobile-pagination" aria-label="اختر الطبيب">
              {DEMO_DOCTORS.map((doctor, index) => (
                <button
                  key={doctor.id}
                  type="button"
                  aria-label={`عرض ${doctor.name}`}
                  aria-current={index === selectedIndex ? "true" : undefined}
                  onClick={() => goTo(index)}
                  className={index === selectedIndex ? "clinic-team__dot--active" : ""}
                />
              ))}
            </div>
            <button type="button" onClick={() => goTo(selectedIndex + 1)} aria-label="الطبيب التالي">
              <ChevronLeft size={21} />
            </button>
          </div>
          <div className="clinic-team__swipe-hint">
            <MoveHorizontal size={17} aria-hidden="true" />
            <p>اسحب للتنقل، واضغط على البطاقة لقلبها</p>
          </div>
        </div>

        <motion.div
          className="clinic-team__selection"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: reducedMotion ? 0 : 0.7, ease }}
        >
          <div className="clinic-team__selection-info" aria-live="polite">
            <p className="clinic-team__selection-kicker">الطبيب المختار</p>
            <h3>{selected.name}</h3>
            <p className="clinic-team__selection-role">{selected.specialty}</p>
            <p className="clinic-team__selection-note">معاينة الأخصائيين تكون بموعد مسبق، ويُنسَّق الموعد عبر العيادة.</p>
          </div>
          <div className="clinic-team__selection-actions">
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="clinic-team__cta-primary">
              <CalendarDays size={19} aria-hidden="true" />
              <p>احجز مع الأخصائي</p>
              <ArrowUpLeft size={17} aria-hidden="true" />
            </a>
            <a href="#contact" className="clinic-team__cta-secondary">نموذج طلب موعد</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
