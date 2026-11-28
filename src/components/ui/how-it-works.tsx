
import { motion, useReducedMotion } from "framer-motion";

export type HowItWorksStep = {
  title: string;
  description: string;
};

type HowItWorksProps = {
  steps: Array<string | HowItWorksStep>;
  className?: string;
};

const titles = [
  "الفحص والتقييم",
  "تحديد خطة العلاج",
  "تنفيذ العلاج",
  "العناية والمتابعة",
];

const colors = [
  {
    background: "#EAF5FC",
    border: "#CAE4F4",
    accent: "#0C568C",
  },
  {
    background: "#EEF7FF",
    border: "#D0E5F8",
    accent: "#287DB7",
  },
  {
    background: "#F0F5FC",
    border: "#D4E3F0",
    accent: "#225D7D",
  },
  {
    background: "#E7F4FD",
    border: "#C8E4F5",
    accent: "#0C76AF",
  },
];

function PushPin({ color }: { color: string }) {
  return (
    <svg
      width="27"
      height="27"
      viewBox="0 0 24 24"
      fill={color}
      aria-hidden="true"
      className="mx-auto shrink-0 drop-shadow-[0_3px_3px_rgba(3,38,84,0.16)]"
    >
      <path d="M16 3a1 1 0 0 1 .117 1.993L16 5v4.764l1.894 3.789a1 1 0 0 1 .1.331L18 14v2a1 1 0 0 1-.883.993L17 17h-4v4a1 1 0 0 1-1.993.117L11 21v-4H7a1 1 0 0 1-.993-.883L6 16v-2a1 1 0 0 1 .06-.34l.046-.107L8 9.762V5a1 1 0 0 1-.117-1.993L8 3h8Z" />
    </svg>
  );
}

export default function HowItWorks({
  steps,
  className = "",
}: HowItWorksProps) {
  const reducedMotion = Boolean(useReducedMotion());

  const items = steps.map((step, index) =>
    typeof step === "string"
      ? {
          title: titles[index] ?? `المرحلة ${index + 1}`,
          description: step,
        }
      : step
  );

  const rowHeight = 208;

  const boardHeight = Math.max(
    rowHeight,
    items.length * rowHeight
  );

  const points = items.map((_, index) => ({
    x: index % 2 === 0 ? 200 : 800,
    y: rowHeight * (index + 0.5),
  }));

  const connector = points.reduce((path, point, index) => {
    if (index === 0) {
      return `M ${point.x} ${point.y}`;
    }

    const previous = points[index - 1];

    return `${path} C ${previous.x} ${
      previous.y + 85
    }, ${point.x} ${point.y - 85}, ${point.x} ${point.y}`;
  }, "");

  if (items.length === 0) return null;

  return (
    <div
      dir="rtl"
      className={`relative isolate overflow-hidden rounded-[30px] border border-[#E5EAF0] bg-white px-3 py-7 text-[#032654] sm:px-8 sm:py-10 ${className}`}
      style={{
        fontFamily:
          '"IBM Plex Sans Arabic", "Tajawal", sans-serif',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(to bottom, rgba(3,38,84,0.12) 1px, transparent 1px)",
          backgroundSize: "100% 30px",
        }}
      />

      <div className="relative mx-auto max-w-[1000px]">
        {items.length > 1 && (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
            viewBox={`0 0 1000 ${boardHeight}`}
            preserveAspectRatio="none"
            fill="none"
          >
            <motion.path
              d={connector}
              stroke="#B1C9D9"
              strokeWidth="2.2"
              strokeDasharray="8 7"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              initial={false}
              animate={{
                strokeDashoffset: reducedMotion ? 0 : -75,
              }}
              transition={
                reducedMotion
                  ? { duration: 0 }
                  : {
                      duration: 3.5,
                      ease: "linear",
                      repeat: Infinity,
                    }
              }
            />
          </svg>
        )}

        <div className="relative z-10">
          {items.map((step, index) => {
            const color = colors[index % colors.length];
            const leftSide = index % 2 === 0;
            const rotation = leftSide ? 7 : -7;

            return (
              <div
                key={`${index}-${step.title}`}
                className={`relative flex min-h-[208px] w-full items-center px-4 py-3 sm:px-8 ${
                  leftSide ? "justify-end" : "justify-start"
                }`}
              >
                <motion.article
                  initial={
                    reducedMotion
                      ? false
                      : {
                          opacity: 0,
                          y: 25,
                          rotate: rotation,
                        }
                  }
                  whileInView={{
                    opacity: 1,
                    y: 0,
                    rotate: rotation,
                  }}
                  whileHover={
                    reducedMotion
                      ? undefined
                      : {
                          y: -5,
                          rotate: 0,
                        }
                  }
                  viewport={{
                    once: true,
                    amount: 0.18,
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.55,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative z-10 shrink-0 rounded-[24px] border border-[#E0E6EC] bg-white p-2 shadow-[0_15px_25px_rgba(3,38,84,0.14)]"
                  style={{
                    width: "clamp(205px, 35%, 280px)",
                    maxWidth: "100%",
                  }}
                >
                  <div
                    className="flex min-h-[164px] flex-col rounded-[16px] border px-4 pb-5 pt-2 text-right sm:px-5"
                    style={{
                      backgroundColor: color.background,
                      borderColor: color.border,
                    }}
                  >
                    <PushPin color={color.accent} />

                    <p
                      dir="ltr"
                      className="mt-2 text-left text-[34px] font-bold leading-none"
                      style={{
                        fontFamily: "Georgia, serif",
                        color: color.accent,
                      }}
                    >
                      {String(index + 1).padStart(2, "0")}
                    </p>

                    <h3 className="mt-3 text-[16px] font-extrabold leading-[1.55] text-[#032654] sm:text-[18px]">
                      {step.title}
                    </h3>

                    <p className="mt-1.5 text-[12px] font-medium leading-[1.7] text-[#52677B] sm:text-[13px]">
                      {step.description}
                    </p>
                  </div>
                </motion.article>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
