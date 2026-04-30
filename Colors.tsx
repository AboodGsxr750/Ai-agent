import { motion } from "framer-motion";
import SlideFrame from "@/components/SlideFrame";

const colors = [
  {
    name: "الأصفر",
    en: "Yellow",
    hex: "#ca8a04",
    light: "#fef3c7",
    effect: "أعلى جذب بصري جانبي",
    use: "التنبيهات / Highlights",
  },
  {
    name: "الأحمر",
    en: "Red",
    hex: "#dc2626",
    light: "#fee2e2",
    effect: "أعلى إحساس بالعجلة والإلحاح",
    use: '"احجز الآن" / التحذيرات',
  },
  {
    name: "الأخضر",
    en: "Green",
    hex: "#059669",
    light: "#d1fae5",
    effect: "أكثر لون مريح ويوحي بالأمان",
    use: "أزرار CTA / تأكيدات النجاح",
  },
  {
    name: "البرتقالي",
    en: "Orange",
    hex: "#ea580c",
    light: "#fed7aa",
    effect: "طاقة وانتباه عالي",
    use: "العروض / الإعلانات / الترويج",
  },
];

export default function Colors() {
  return (
    <SlideFrame variant="default" pageNumber={15}>
      <div className="w-full h-full flex flex-col px-32 pt-32 pb-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <div
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full mb-4"
            style={{
              background: "rgba(217,119,6,0.08)",
              border: "1px solid rgba(217,119,6,0.25)",
            }}
          >
            <span
              className="text-base font-semibold tracking-wider"
              style={{ color: "#d97706" }}
            >
              لمسة احترافية
            </span>
          </div>
          <h2 className="text-6xl font-black mb-3" style={{ color: "#0f172a" }}>
            كيف نستخدم <span className="gold-text">الألوان</span> لزيادة الاستجابة
          </h2>
          <p className="text-xl" style={{ color: "#64748b" }}>
            علم نفس الألوان مطبق داخل العرض نفسه
          </p>
        </motion.div>

        <div className="grid grid-cols-4 gap-5 mb-8">
          {colors.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-3xl overflow-hidden flex flex-col"
              style={{
                background: "#ffffff",
                border: `1px solid ${c.hex}40`,
                boxShadow: `0 12px 40px ${c.hex}15`,
              }}
            >
              <div
                className="h-32 flex items-center justify-center relative overflow-hidden"
                style={{ background: c.hex }}
              >
                <div
                  className="absolute inset-x-6 bottom-4 h-2 rounded-full"
                  style={{ background: "rgba(255,255,255,0.4)" }}
                />
                <div
                  className="absolute inset-x-10 bottom-9 h-2 rounded-full"
                  style={{ background: "rgba(255,255,255,0.25)" }}
                />
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-baseline justify-between mb-2">
                  <h3 className="text-2xl font-black" style={{ color: "#0f172a" }}>
                    {c.name}
                  </h3>
                  <span className="text-sm font-mono" style={{ color: "#94a3b8" }}>
                    {c.en}
                  </span>
                </div>
                <p className="text-xs font-mono mb-4" style={{ color: c.hex }}>
                  {c.hex}
                </p>

                <div className="space-y-3 flex-1">
                  <div>
                    <p
                      className="text-xs font-bold uppercase tracking-wider mb-1"
                      style={{ color: "#94a3b8" }}
                    >
                      الأثر النفسي
                    </p>
                    <p className="text-sm leading-snug" style={{ color: "#0f172a" }}>
                      {c.effect}
                    </p>
                  </div>
                  <div>
                    <p
                      className="text-xs font-bold uppercase tracking-wider mb-1"
                      style={{ color: "#94a3b8" }}
                    >
                      يُستخدم في
                    </p>
                    <p className="text-sm leading-snug" style={{ color: "#475569" }}>
                      {c.use}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="rounded-2xl p-6 flex items-center gap-6"
          style={{
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
          }}
        >
          <div
            className="text-lg font-bold whitespace-nowrap"
            style={{ color: "#1e3a8a" }}
          >
            تطبيق عملي داخل هذا العرض:
          </div>
          <div className="flex-1 flex flex-wrap items-center gap-3">
            {[
              { label: "التنبيهات بالأصفر", color: "#ca8a04", bg: "#fef3c7" },
              { label: "المشاكل والخسائر بالأحمر", color: "#dc2626", bg: "#fee2e2" },
              { label: "زر الحجز بالأخضر", color: "#059669", bg: "#d1fae5" },
              { label: "الندرة بالبرتقالي", color: "#ea580c", bg: "#fed7aa" },
            ].map((tag, i) => (
              <span
                key={i}
                className="px-4 py-2 rounded-lg text-sm font-bold"
                style={{ background: tag.bg, color: tag.color, border: `1px solid ${tag.color}50` }}
              >
                {tag.label}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="text-center text-lg mt-4"
          style={{ color: "#475569" }}
        >
          كل لون له هدف بيعي محدد —{" "}
          <span className="font-bold" style={{ color: "#d97706" }}>
            يوجه عين العميل لاتخاذ القرار
          </span>
        </motion.p>
      </div>
    </SlideFrame>
  );
}
