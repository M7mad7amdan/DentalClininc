import { useEffect, useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpLeft,
  CalendarDays,
  Check,
  Clock3,
  MapPin,
  MessageCircle,
  Music2,
  Navigation,
  PhoneCall,
  Send,
  ShieldCheck,
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
} from "react-icons/fa6";

const SERVICES = [
  "علاج تسوس الأسنان",
  "علاج عصب الأسنان (البسيط والمتقدم)",
  "زراعة الأسنان",
  "فينيرز وتلبيس زركون",
  "الحشوات التجميلية والعلاجية",
  "تجميل وعلاج اللثة",
  "تقويم الأسنان مع أخصائي",
  "تبييض الأسنان بالليزر",
  "زراعة العظم (البسيطة والمتقدمة)",
  "تجميل الأسنان (القشور الخزفية وابتسامة هوليود)",
  "إعادة تأهيل الفم والأسنان الشاملة",
  "تصميم الابتسامة الرقمي (DSD)",
  "تركيبات وتلبيسات الأسنان",
  "علاجات الأطفال",
  "استشارة عامة",
];

const CONTACT_PHONE = String(import.meta.env.VITE_CLINIC_PHONE || "+970568516515").trim();
const WHATSAPP_NUMBER = String(import.meta.env.VITE_CLINIC_WHATSAPP || "970568516515")
  .replace(/\D/g, "");
const CLINIC_ADDRESS = "الماصيون، رام الله، فلسطين";
const CLINIC_HOURS = String(import.meta.env.VITE_CLINIC_HOURS || "").trim();
const CUSTOM_MAP_URL = String(import.meta.env.VITE_CLINIC_MAP_URL || "").trim();
const MAP_SEARCH_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("عيادات د. رأفت ماجد، الماصيون، رام الله، فلسطين")}`;
const MAP_URL = /^https:\/\//i.test(CUSTOM_MAP_URL) ? CUSTOM_MAP_URL : MAP_SEARCH_URL;

const SOCIAL_LINKS = [
  {
    name: "فيسبوك",
    url: String(import.meta.env.VITE_CLINIC_FACEBOOK || "").trim(),
    icon: FaFacebookF,
  },
  {
    name: "إنستغرام",
    url: String(import.meta.env.VITE_CLINIC_INSTAGRAM || "").trim(),
    icon: FaInstagram,
  },
  {
    name: "تيك توك",
    url: String(import.meta.env.VITE_CLINIC_TIKTOK || "").trim(),
    icon: Music2,
  },
].filter((link) => /^https:\/\//i.test(link.url));

const EASE = [0.22, 1, 0.36, 1] as const;

const fieldContainer =
  "relative overflow-hidden rounded-2xl border border-[#D8E5EF] bg-[#F8FBFE] transition-colors duration-200 focus-within:border-[#3188BD] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#6BBAEF]/15";

const fieldInput =
  "w-full min-w-0 bg-transparent px-4 py-3.5 text-[15px] font-medium text-[#032654] outline-none placeholder:text-[#8295A8] sm:px-5";

type BookingForm = {
  service: string;
  name: string;
  phone: string;
  notes: string;
};

export default function Booking() {
  const reducedMotion = Boolean(useReducedMotion());
  const [form, setForm] = useState<BookingForm>({
    service: "",
    name: "",
    phone: "",
    notes: "",
  });
  const [error, setError] = useState("");
  const [callbackRequested, setCallbackRequested] = useState(false);

  const digits = form.phone.replace(/\D/g, "");
  const phoneValid = digits.length >= 7 && digits.length <= 15;
  const completed = [Boolean(form.service), Boolean(form.name.trim()), phoneValid].filter(Boolean).length;
  const progress = Math.round((completed / 3) * 100);

  useEffect(() => {
    const loadSelectedService = () => {
      try {
        const selected = sessionStorage.getItem("selectedDentalService");
        if (selected && SERVICES.includes(selected)) {
          setForm((current) => ({ ...current, service: selected }));
        }
      } catch {
        return;
      }
    };

    const handleSelectedService = (event: Event) => {
      const selected = (event as CustomEvent<string>).detail;
      if (typeof selected === "string" && SERVICES.includes(selected)) {
        setForm((current) => ({ ...current, service: selected }));
      } else {
        loadSelectedService();
      }
    };

    loadSelectedService();
    window.addEventListener("hashchange", loadSelectedService);
    window.addEventListener("dental-service-selected", handleSelectedService);

    return () => {
      window.removeEventListener("hashchange", loadSelectedService);
      window.removeEventListener("dental-service-selected", handleSelectedService);
    };
  }, []);

  useEffect(() => {
    const fillCallbackRequest = (event?: Event) => {
      let requested = event?.type === "clinic-callback-request";
      try {
        if (sessionStorage.getItem("clinicCallbackRequest") === "1") {
          requested = true;
          sessionStorage.removeItem("clinicCallbackRequest");
        }
      } catch {
        return;
      }

      if (!requested) return;
      setCallbackRequested(true);
      setForm((current) => ({
        ...current,
        service: current.service || "استشارة عامة",
        notes: current.notes.trim()
          ? current.notes
          : "أفضّل أن تتواصل معي العيادة هاتفيًا لتنسيق الموعد.",
      }));
    };

    fillCallbackRequest();
    window.addEventListener("clinic-callback-request", fillCallbackRequest);
    return () => window.removeEventListener("clinic-callback-request", fillCallbackRequest);
  }, []);

  const updateField = (field: keyof BookingForm, value: string) => {
    setForm((current) => ({ ...current, [field]: value }));
    if (error) setError("");
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!form.service || !form.name.trim() || !phoneValid) {
      setError("يرجى اختيار الخدمة وإدخال الاسم ورقم هاتف صحيح لإكمال الطلب.");
      return;
    }

    if (!/^[1-9]\d{6,14}$/.test(WHATSAPP_NUMBER)) {
      setError("رقم واتساب العيادة غير صالح. يرجى التواصل هاتفيًا.");
      return;
    }

    const message = [
      "مرحبًا، أود طلب موعد في عيادات د. رأفت ماجد.",
      "",
      `الخدمة المطلوبة: ${form.service}`,
      `الاسم الكامل: ${form.name.trim()}`,
      `رقم الهاتف: ${form.phone.trim()}`,
      callbackRequested ? "نوع الطلب: أفضّل معاودة الاتصال بي" : "",
      form.notes.trim() ? `ملاحظات: ${form.notes.trim()}` : "",
      "",
      "يرجى التواصل معي لتنسيق موعد مناسب. شكرًا لكم.",
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    const tab = window.open(url, "_blank");
    if (tab) {
      tab.opener = null;
    } else {
      window.location.assign(url);
    }
  };

  const entrance = (delay: number, distance = 18) => ({
    initial: reducedMotion ? false : { opacity: 0, y: distance },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: reducedMotion ? 0 : 0.7, delay: reducedMotion ? 0 : delay, ease: EASE },
  });

  return (
    <section
      id="contact"
      dir="rtl"
      aria-labelledby="clinic-contact-heading"
      className="relative isolate scroll-mt-[90px] overflow-hidden bg-[#F5F9FC] px-4 py-16 text-[#032654] sm:px-6 sm:py-20 lg:px-10 lg:py-24"
      style={{ fontFamily: '"IBM Plex Sans Arabic", "Tajawal", sans-serif' }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#BBDFF3]/30 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#BBDFF3]/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <motion.header {...entrance(0)} className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
          <div className="mx-auto mb-4 inline-flex items-center gap-2 rounded-full border border-[#D5E7F3] bg-white px-4 py-2 text-xs font-bold text-[#276B9A] sm:text-sm">
            <MessageCircle size={16} aria-hidden="true" />
            تواصل معنا
          </div>
          <h2 id="clinic-contact-heading" className="text-[clamp(2rem,6.5vw,3.7rem)] font-bold leading-[1.45] tracking-tight">
            موعدك يبدأ من هنا
          </h2>
          <div aria-hidden="true" className="mx-auto mt-4 h-[3px] w-20 rounded-full bg-[#6BBAEF]" />
          <p className="mx-auto mt-5 max-w-2xl text-[15px] font-medium leading-8 text-[#4C6479] sm:text-lg sm:leading-9">
            اختر العلاج الذي يناسبك واترك بياناتك، أو تواصل مباشرة مع العيادة. سنساعدك في تنسيق الموعد المناسب.
          </p>
        </motion.header>

        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(300px,0.78fr)] lg:gap-7">
          <motion.div {...entrance(0.06)} className="min-w-0 overflow-hidden rounded-[26px] border border-[#E1EAF1] bg-white p-5 shadow-[0_24px_70px_-48px_rgba(3,38,84,0.4)] sm:rounded-[32px] sm:p-9 lg:p-10">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#3280AF]">نموذج طلب موعد</p>
                <h3 className="mt-2 text-2xl font-bold leading-normal sm:text-[32px]">خلّينا نرتّب زيارتك</h3>
                <p className="mt-2 text-sm font-medium leading-7 text-[#62798C] sm:text-base">
                  بيانات بسيطة لتجهيز رسالة الحجز عبر واتساب.
                </p>
              </div>
              <div aria-hidden="true" className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E9F5FC] text-[#0C568C] sm:h-14 sm:w-14">
                <CalendarDays size={25} />
              </div>
            </div>

            <div className="mt-7 rounded-2xl border border-[#E5EFF5] bg-[#F7FBFE] px-4 py-4 sm:mt-8 sm:px-5">
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-sm font-bold text-[#365872]">اكتمال البيانات الأساسية</p>
                <p className="text-sm font-bold tabular-nums text-[#0C568C]">{progress}%</p>
              </div>
              <div
                role="progressbar"
                aria-label="اكتمال بيانات طلب الموعد"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-[6px] overflow-hidden rounded-full bg-[#DBEAF4]"
              >
                <motion.div
                  initial={false}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: reducedMotion ? 0 : 0.45, ease: EASE }}
                  className="h-full rounded-full bg-[#287DB7]"
                />
              </div>
              <p className="mt-2 text-xs font-medium leading-6 text-[#62798C]">
                {completed === 3 ? "البيانات الأساسية مكتملة، يمكنك إرسال طلبك." : "أكمل الخدمة والاسم ورقم الهاتف للمتابعة."}
              </p>
            </div>

            {callbackRequested && (
              <div role="status" className="mt-6 rounded-2xl border border-[#BEDDEC] bg-[#ECF7FD] px-4 py-3.5 text-sm font-medium leading-7 text-[#15547D]">
                اخترت طلب معاودة الاتصال. أكمل بياناتك وأرسل الرسالة عبر واتساب حتى يصل طلبك للعيادة.
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-7 space-y-5 sm:mt-8 sm:space-y-6">
              <div>
                <label htmlFor="booking-service" className="mb-2 block text-sm font-bold sm:text-base">العلاج المطلوب *</label>
                <div className={fieldContainer}>
                  <select
                    id="booking-service"
                    name="service"
                    required
                    value={form.service}
                    onChange={(event) => updateField("service", event.target.value)}
                    className={`${fieldInput} min-h-[54px] cursor-pointer appearance-none`}
                  >
                    <option value="" disabled>اختر العلاج أو نوع الاستشارة</option>
                    {SERVICES.map((service) => <option key={service} value={service}>{service}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 sm:gap-4">
                <div>
                  <label htmlFor="booking-name" className="mb-2 block text-sm font-bold sm:text-base">الاسم الكامل *</label>
                  <div className={fieldContainer}>
                    <input
                      id="booking-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={90}
                      autoComplete="name"
                      value={form.name}
                      onChange={(event) => updateField("name", event.target.value)}
                      placeholder="الاسم الكامل"
                      className={`${fieldInput} min-h-[54px]`}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="booking-phone" className="mb-2 block text-sm font-bold sm:text-base">رقم الهاتف *</label>
                  <div className={fieldContainer}>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      dir="ltr"
                      value={form.phone}
                      onChange={(event) => updateField("phone", event.target.value)}
                      placeholder="05XXXXXXXX"
                      className={`${fieldInput} min-h-[54px] text-left`}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="booking-notes" className="mb-2 block text-sm font-bold sm:text-base">ملاحظات إضافية (اختياري)</label>
                <div className={fieldContainer}>
                  <textarea
                    id="booking-notes"
                    name="notes"
                    rows={3}
                    maxLength={800}
                    value={form.notes}
                    onChange={(event) => updateField("notes", event.target.value)}
                    placeholder="احكِ لنا باختصار كيف يمكننا مساعدتك"
                    className={`${fieldInput} min-h-[118px] resize-y leading-7`}
                  />
                </div>
              </div>

              {error && (
                <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold leading-7 text-red-700">
                  {error}
                </p>
              )}

              <motion.button
                type="submit"
                whileHover={reducedMotion ? undefined : { y: -2 }}
                whileTap={reducedMotion ? undefined : { scale: 0.985 }}
                className="group flex min-h-[57px] w-full items-center justify-between gap-3 rounded-2xl bg-[#032654] px-5 text-white shadow-[0_12px_25px_rgba(3,38,84,0.16)] transition-colors hover:bg-[#0C568C] sm:min-h-[62px] sm:px-6"
              >
                <div className="flex items-center gap-3">
                  <Send size={19} aria-hidden="true" />
                  <p className="text-sm font-bold sm:text-base">إرسال طلب الموعد عبر واتساب</p>
                </div>
                <ArrowUpLeft size={20} aria-hidden="true" className="transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.button>

              <div className="flex items-start gap-2 text-xs font-medium leading-6 text-[#607588] sm:text-sm">
                <ShieldCheck size={17} className="mt-1 shrink-0 text-[#3B86B5]" aria-hidden="true" />
                <p>الطلب لا يؤكد الموعد تلقائيًا؛ بعد إرسال الرسالة تتواصل العيادة معك حسب المواعيد المتاحة.</p>
              </div>
            </form>
          </motion.div>

          <motion.aside {...entrance(0.13)} className="min-w-0 space-y-5">
            <div className="relative overflow-hidden rounded-[26px] bg-[#032654] p-6 text-white shadow-[0_22px_50px_-30px_rgba(3,38,84,0.55)] sm:rounded-[30px] sm:p-8">
              <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-20 h-56 w-56 rounded-full border-[35px] border-white/[0.04]" />
              <p className="relative text-sm font-medium text-[#B5DBF4]">تفضّل التواصل المباشر؟</p>
              <h3 className="relative mt-2 text-2xl font-bold leading-normal">نحن هنا لمساعدتك</h3>
              <p className="relative mt-3 text-sm leading-7 text-[#D8EAF6]">
                اتصل بنا أو راسلنا عبر واتساب للاستفسار عن العلاجات والمواعيد.
              </p>

              <div className="relative mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                <a
                  href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`}
                  className="flex min-h-[54px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-3 text-sm font-bold text-white transition-colors hover:bg-white/20"
                >
                  <PhoneCall size={18} aria-hidden="true" />
                  اتصال مباشر
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[54px] items-center justify-center gap-2 rounded-xl bg-white px-3 text-sm font-bold text-[#032654] transition-colors hover:bg-[#EAF5FC]"
                >
                  <MessageCircle size={19} aria-hidden="true" />
                  واتساب
                </a>
              </div>
              <p dir="ltr" className="relative mt-5 text-center text-lg font-semibold tracking-wide text-[#E4F5FF]">
                {CONTACT_PHONE}
              </p>
            </div>

            <div className="rounded-[26px] border border-[#E0EBF2] bg-white p-6 sm:rounded-[30px] sm:p-8">
              <h3 className="text-xl font-bold">زورونا في العيادة</h3>
              <div className="mt-6 space-y-6">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E9F5FC] text-[#287DB7]">
                    <MapPin size={20} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold">العنوان</p>
                    <p className="mt-1 text-sm font-medium leading-7 text-[#5D7489]">{CLINIC_ADDRESS}</p>
                    <a
                      href={MAP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-[#0C568C] underline decoration-[#B5DDF3] underline-offset-4 hover:text-[#287DB7]"
                    >
                      <Navigation size={15} aria-hidden="true" />
                      {CUSTOM_MAP_URL && MAP_URL === CUSTOM_MAP_URL ? "فتح موقع العيادة على الخريطة" : "البحث عن العيادة على الخريطة"}
                      <ArrowUpLeft size={14} aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="h-px bg-[#E8F0F5]" aria-hidden="true" />

                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E9F5FC] text-[#287DB7]">
                    <Clock3 size={20} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold">ساعات الدوام</p>
                    <p className="mt-1 whitespace-pre-line text-sm font-medium leading-7 text-[#5D7489]">
                      {CLINIC_HOURS || "يرجى التواصل مع العيادة لمعرفة ساعات الدوام وتأكيد المواعيد."}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {SOCIAL_LINKS.length > 0 && (
              <div className="rounded-[26px] border border-[#E0EBF2] bg-white p-6 sm:rounded-[30px] sm:p-8">
                <h3 className="text-xl font-bold">تابع عياداتنا</h3>
                <p className="mt-2 text-sm font-medium leading-7 text-[#607588]">أخبار العيادة ونصائح العناية بابتسامتك.</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {SOCIAL_LINKS.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`صفحة عيادات د. رأفت ماجد على ${social.name}`}
                        className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#D7E7F1] bg-[#F7FBFE] px-3.5 text-sm font-bold text-[#0C568C] transition-colors hover:border-[#8EC7E9] hover:bg-[#EAF6FD]"
                      >
                        <Icon size={18} aria-hidden="true" />
                        {social.name}
                      </a>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex items-center gap-2 rounded-2xl border border-[#DBEAF4] bg-[#EAF5FC] px-4 py-3.5 text-sm font-semibold leading-7 text-[#245F88]">
              <Check size={18} className="shrink-0" aria-hidden="true" />
              معاينة الأخصائيين تحتاج إلى موعد مسبق.
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
