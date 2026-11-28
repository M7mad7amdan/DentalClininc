import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpLeft,
  ChevronLeft,
  ChevronRight,
  ScanLine,
  Syringe,
  WandSparkles,
  type LucideIcon,
} from "lucide-react";
import "./Technology.css";

type TechnologyItem = {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  benefit: string;
  photo: string;
  icon: LucideIcon;
  accent: string;
};

const TECHNOLOGIES: TechnologyItem[] = [
  {
    id: "electronic-anesthesia",
    number: "01",
    category: "راحة المريض",
    title: "التخدير الإلكتروني",
    description: "تقنية تساعد على إعطاء المخدّر بطريقة مضبوطة وتدريجية أثناء العلاج.",
    benefit: "الهدف هو جعل تجربة التخدير أكثر راحة، وتخفيف التوتر المرتبط بالحقن التقليدي.",
    photo: "/Photos/Technology/ElectronicAnesthesia.jpg",
    icon: Syringe,
    accent: "#398FBE",
  },
  {
    id: "intraoral-scanner",
    number: "02",
    category: "تشخيص رقمي",
    title: "الماسح الفموي",
    description: "يساعدنا على إنشاء نموذج رقمي ثلاثي الأبعاد للأسنان وتفاصيل الفم.",
    benefit: "يُسهّل معاينة التفاصيل والتخطيط لبعض العلاجات بطريقة رقمية واضحة.",
    photo: "/Photos/Technology/IntraoralScanner.jpg",
    icon: ScanLine,
    accent: "#5EADC5",
  },
  {
    id: "digital-smile-design",
    number: "03",
    category: "تصميم الابتسامة",
    title: "التصميم الرقمي للابتسامة",
    description: "نستخدم أدوات التصميم الرقمي مثل exocad لدراسة شكل الابتسامة والتركيبات قبل تنفيذ العلاج.",
    benefit: "يساعد ذلك في مناقشة الخيارات وتوضيح الخطة العلاجية وفق تفاصيل كل حالة.",
    photo: "/Photos/Technology/DigitalSmileDesign.jpg",
    icon: WandSparkles,
    accent: "#3B7CA8",
  },
];

function TechnologyArt({ item }: { item: TechnologyItem }) {
  const [imageFailed, setImageFailed] = useState(false);
  const Icon = item.icon;

  return (
    <div className="techfd__art">
      <div className="techfd__fallback" aria-hidden="true">
        <div className="techfd__fallback-ring techfd__fallback-ring--one" />
        <div className="techfd__fallback-ring techfd__fallback-ring--two" />
        <div className="techfd__fallback-icon">
          <Icon size={70} strokeWidth={1.15} />
        </div>
        <p className="techfd__fallback-mark">DR. RAFAT MAJID</p>
      </div>
      {!imageFailed && (
        <img
          src={item.photo}
          alt=""
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="techfd__photo"
        />
      )}
      <div className="techfd__photo-shade" aria-hidden="true" />
      <div className="techfd__art-mark" aria-hidden="true">
        <Icon size={17} strokeWidth={1.8} />
        <p>{item.category}</p>
      </div>
    </div>
  );
}

export default function Technology() {
  const reducedMotion = Boolean(useReducedMotion());
  const [activeId, setActiveId] = useState(TECHNOLOGIES[0].id);
  const [isOpen, setIsOpen] = useState(false);
  const touchStart = useRef<{ x: number; y: number; time: number } | null>(null);
  const lastSwipe = useRef(0);
  const activeItem = TECHNOLOGIES.find((item) => item.id === activeId) ?? TECHNOLOGIES[0];
  const orderedCards = [activeItem, ...TECHNOLOGIES.filter((item) => item.id !== activeId)];
  const activeIndex = TECHNOLOGIES.findIndex((item) => item.id === activeId);
  const total = TECHNOLOGIES.length;

  const changeCard = (direction: -1 | 1) => {
    const nextIndex = (activeIndex + direction + total) % total;
    setActiveId(TECHNOLOGIES[nextIndex].id);
    setIsOpen(true);
  };

  const chooseCard = (id: string) => {
    if (Date.now() - lastSwipe.current < 350) return;
    if (id === activeId) {
      setIsOpen((previous) => !previous);
      return;
    }
    setActiveId(id);
    setIsOpen(true);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      changeCard(1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      changeCard(-1);
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "touch") return;
    touchStart.current = { x: event.clientX, y: event.clientY, time: event.timeStamp };
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "touch" || !touchStart.current) return;
    const distanceX = event.clientX - touchStart.current.x;
    const distanceY = event.clientY - touchStart.current.y;
    const duration = event.timeStamp - touchStart.current.time;
    touchStart.current = null;
    if (Math.abs(distanceX) > 48 && Math.abs(distanceX) > Math.abs(distanceY) * 1.2 && duration < 750) {
      lastSwipe.current = Date.now();
      changeCard(distanceX < 0 ? 1 : -1);
    }
  };

  return (
    <section
      id="technology"
      dir="rtl"
      aria-labelledby="technology-title"
      className="techfd"
      style={{ fontFamily: '"IBM Plex Sans Arabic", "Tajawal", sans-serif' }}
    >
      <div className="techfd__inner">
        <motion.div
          className="techfd__header"
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: reducedMotion ? 0 : 0.75 }}
        >
          <div className="techfd__eyebrow">
            <div className="techfd__eyebrow-line" />
            <p>تقنيات تساعدنا على العناية بأدق التفاصيل</p>
          </div>
          <h2 id="technology-title" className="techfd__title">التكنولوجيا في عياداتنا</h2>
          <p className="techfd__lead">
            نختار أدوات تساعدنا على فهم حالتك بوضوح، والتخطيط لعلاجك بعناية، وجعل زيارتك أكثر راحة.
          </p>
        </motion.div>

        <div className="techfd__composition">
          <div
            className="techfd__stage"
            data-open={isOpen ? "true" : "false"}
            aria-label="بطاقات التقنيات المستخدمة في العيادة"
            onPointerEnter={(event) => {
              if (event.pointerType !== "touch") setIsOpen(true);
            }}
            onPointerLeave={(event) => {
              if (event.pointerType !== "touch") setIsOpen(false);
            }}
            onFocus={() => setIsOpen(true)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node)) setIsOpen(false);
            }}
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => { touchStart.current = null; }}
            onKeyDown={onKeyDown}
          >
            <div className="techfd__stage-halo" aria-hidden="true" />
            {orderedCards.map((item, index) => {
              const fanPosition = index === 0 ? 0 : index % 2 === 1 ? -Math.ceil(index / 2) : Math.ceil(index / 2);
              const styles = {
                "--rest-x": `${index * -9}px`,
                "--rest-angle": `${index === 0 ? 0 : index % 2 === 0 ? -4 : 4}deg`,
                "--fan-x": `${fanPosition * 215}px`,
                "--fan-x-mobile": `${fanPosition * 91}px`,
                "--fan-angle": `${fanPosition * 15}deg`,
                "--fan-y": `${Math.abs(fanPosition) * 20}px`,
                "--accent": item.accent,
                zIndex: total - index,
              } as CSSProperties;

              return (
                <button
                  key={item.id}
                  type="button"
                  className="techfd__card"
                  data-selected={item.id === activeId ? "true" : "false"}
                  aria-pressed={item.id === activeId}
                  aria-label={`${item.title}، ${item.category}${item.id === activeId ? "، البطاقة المختارة" : "، اضغط لعرضها"}`}
                  style={styles}
                  onClick={() => chooseCard(item.id)}
                >
                  <TechnologyArt item={item} />
                  <div className="techfd__card-info">
                    <div className="techfd__card-topline">
                      <p>{item.category}</p>
                      <p>{item.number} / 0{total}</p>
                    </div>
                    <h3>{item.title}</h3>
                    <p className="techfd__card-summary">{item.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
          <p className="techfd__hint">اضغط على أي بطاقة لاستكشافها، أو اسحب للتنقل على الجوال</p>
        </div>

        <div className="techfd__bottom">
          <div className="techfd__details" aria-live="polite" aria-atomic="true">
            <div className="techfd__details-number">{activeItem.number}</div>
            <div className="techfd__details-text">
              <p className="techfd__details-kicker">كيف تفيدك هذه التقنية؟</p>
              <h3>{activeItem.title}</h3>
              <p>{activeItem.benefit}</p>
            </div>
          </div>
          <div className="techfd__toolbar">
            <div className="techfd__pagination" aria-label="التنقل بين التقنيات">
              <button type="button" onClick={() => changeCard(-1)} aria-label="التقنية السابقة">
                <ChevronRight size={22} strokeWidth={1.8} />
              </button>
              <p aria-live="polite">{String(activeIndex + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</p>
              <button type="button" onClick={() => changeCard(1)} aria-label="التقنية التالية">
                <ChevronLeft size={22} strokeWidth={1.8} />
              </button>
            </div>
            <a href="#contact" className="techfd__book-link">
              احجز موعدك
              <ArrowUpLeft size={17} strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
