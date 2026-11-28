import { useId, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpLeft, ChevronDown } from "lucide-react";

export type FaqItem = {
  question: string;
  answer: string;
};

export type FaqTab = {
  label: string;
  faqs: FaqItem[];
};

type FAQTabsCardProps = {
  tabs: FaqTab[];
  defaultTab?: number;
  defaultOpenIndex?: number;
  footerLabel?: string;
  onFooterClick?: () => void;
  className?: string;
};

export default function FAQTabsCard({
  tabs,
  defaultTab = 0,
  defaultOpenIndex = 0,
  footerLabel = "احجز استشارتك",
  onFooterClick,
  className = "",
}: FAQTabsCardProps) {
  const reducedMotion = Boolean(useReducedMotion());
  const id = useId().replace(/:/g, "");
  const safeTabs = tabs.length > 0 ? tabs : [{ label: "الأسئلة الشائعة", faqs: [] }];
  const [activeTab, setActiveTab] = useState(() =>
    Math.max(0, Math.min(defaultTab, safeTabs.length - 1))
  );
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex);
  const selectedTab = Math.max(0, Math.min(activeTab, safeTabs.length - 1));
  const selectedFaqs = safeTabs[selectedTab].faqs;

  return (
    <div
      dir="rtl"
      className={`w-full overflow-hidden rounded-[28px] border border-[#DDEAF3] bg-white p-4 shadow-[0_16px_55px_-35px_rgba(3,38,84,0.25)] sm:p-6 ${className}`}
    >
      <div
        role="tablist"
        aria-label="تصنيفات الأسئلة الشائعة"
        className="flex gap-1 rounded-full bg-[#EDF5FB] p-1.5"
      >
        {safeTabs.map((tab, index) => {
          const active = index === selectedTab;

          return (
            <button
              key={`${tab.label}-${index}`}
              id={`${id}-tab-${index}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={`${id}-panel-${index}`}
              onClick={() => {
                setActiveTab(index);
                setOpenIndex(defaultOpenIndex);
              }}
              className={`relative min-h-10 flex-1 rounded-full px-2 py-2 text-center text-xs font-bold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#287DB7] focus-visible:ring-offset-2 sm:text-sm ${
                active ? "text-[#032654]" : "text-[#66849A] hover:text-[#0C568C]"
              }`}
            >
              {active && (
                <motion.div
                  layoutId={`${id}-active-tab`}
                  className="absolute inset-0 rounded-full border border-[#DCE9F4] bg-white shadow-[0_4px_15px_rgba(3,38,84,0.08)]"
                  transition={
                    reducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 350, damping: 32 }
                  }
                />
              )}
              <p className="relative z-10">{tab.label}</p>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={selectedTab}
          id={`${id}-panel-${selectedTab}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${selectedTab}`}
          initial={reducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: reducedMotion ? 0 : 0.18 }}
          className="mt-4 overflow-hidden rounded-[20px] border border-[#DFEAF3]"
        >
          {selectedFaqs.map((faq, index) => {
            const open = openIndex === index;
            const answerId = `${id}-answer-${selectedTab}-${index}`;

            return (
              <div
                key={`${faq.question}-${index}`}
                className={`transition-colors duration-200 ${
                  index > 0 ? "border-t border-[#DFEAF3]" : ""
                } ${open ? "bg-[#F0F7FC]" : "bg-white hover:bg-[#F8FBFD]"}`}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={answerId}
                  onClick={() => setOpenIndex(open ? -1 : index)}
                  className="flex min-h-[68px] w-full items-center justify-between gap-4 px-4 py-4 text-right outline-none focus-visible:bg-[#E8F4FC] sm:px-6"
                >
                  <p className="text-sm font-bold leading-7 text-[#032654] sm:text-[15px]">
                    {faq.question}
                  </p>
                  <motion.div
                    animate={{ rotate: open ? 180 : 0 }}
                    transition={{ duration: reducedMotion ? 0 : 0.23 }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#D8E8F3] bg-white text-[#0C568C]"
                    aria-hidden="true"
                  >
                    <ChevronDown size={17} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      id={answerId}
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: reducedMotion ? 0 : 0.28, ease: [0.4, 0, 0.2, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 pb-5 text-sm font-medium leading-8 text-[#536D80] sm:px-6">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {onFooterClick && (
        <motion.button
          type="button"
          onClick={onFooterClick}
          whileHover={reducedMotion ? undefined : { scale: 1.012 }}
          whileTap={reducedMotion ? undefined : { scale: 0.98 }}
          className="mt-5 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-[#BDD9EA] bg-[#F5FAFD] px-5 text-sm font-bold text-[#032654] transition-colors hover:bg-[#E3F1FA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#287DB7]"
        >
          {footerLabel}
          <ArrowUpLeft size={17} aria-hidden="true" />
        </motion.button>
      )}
    </div>
  );
}
