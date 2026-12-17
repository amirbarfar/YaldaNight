"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toPng } from "html-to-image";

interface ScrollInvitationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TORN_EDGE_CLIP =
  "polygon(1.5% 0%, 98.5% 0%, 100% 4%, 98.2% 9%, 99.6% 15%, 97.8% 21%, 99.5% 27%, 98.1% 33%, 100% 39%, 97.9% 46%, 99.4% 52%, 98.3% 58%, 99.8% 64%, 97.6% 71%, 99.3% 78%, 98.4% 84%, 100% 91%, 98.1% 96%, 98.8% 100%, 1.2% 100%, 0% 95%, 1.8% 89%, 0.4% 83%, 2.1% 76%, 0.2% 69%, 1.9% 62%, 0.5% 56%, 2.2% 49%, 0.3% 42%, 1.7% 35%, 0.1% 28%, 2% 21%, 0.4% 14%, 1.6% 7%)";

export function ScrollInvitationModal({
  isOpen,
  onClose,
}: ScrollInvitationModalProps) {
  const [guestName, setGuestName] = useState("");
  const [senderName, setSenderName] = useState("");
  const [isDownloading, setIsDownloading] = useState(false);
  const [copied, setCopied] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleDownloadScroll = async () => {
    if (!scrollRef.current || isDownloading) return;
    setIsDownloading(true);
    try {
      const dataUrl = await toPng(scrollRef.current, {
        cacheBust: true,
        pixelRatio: 3,
      });
      const link = document.createElement("a");
      link.download = "yalda-ancient-scroll.png";
      link.href = dataUrl;
      link.click();
    } finally {
      setIsDownloading(false);
    }
  };

  const handleCopyInvite = async () => {
    const guest = guestName.trim() || "دوستِ جان";
    const sender = senderName.trim() ? `از طرف ${senderName.trim()}` : "";
    const url = window.location.href;
    const text = `دعوت‌نامهٔ کهنِ شب یلدا\n\n${guest} عزیز، تو را به بلندترین شب سال، قصه‌گویی شاهنامه و تفال به دیوان حافظ دعوت می‌کنم. ${sender}\n\n${url}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#18120E]/70 backdrop-blur-sm p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scaleY: 0.18 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0, scaleY: 0.18 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full my-auto origin-center"
          >
            <div
              ref={scrollRef}
              dir="rtl"
              style={{ fontFamily: "var(--font-vazirmatn), sans-serif" }}
              className="p-2"
            >
              <div className="relative z-20 h-6 mx-1 rounded-full bg-gradient-to-b from-[#6F4B27] via-[#4A2F15] to-[#2B1909] shadow-[0_6px_14px_rgba(0,0,0,0.45)] flex items-center justify-between px-0.5">
                <span className="w-4 h-8 rounded-full bg-gradient-to-r from-[#8D6B2E] to-[#4A3212] border border-[#C6A259]/60 shadow-md" />
                <span className="w-4 h-8 rounded-full bg-gradient-to-l from-[#8D6B2E] to-[#4A3212] border border-[#C6A259]/60 shadow-md" />
              </div>

              <div
                style={{
                  clipPath: TORN_EDGE_CLIP,
                  backgroundColor: "#E5CFA3",
                  backgroundImage:
                    "radial-gradient(circle at 18% 22%, rgba(139, 90, 43, 0.22) 0%, transparent 45%), radial-gradient(circle at 84% 76%, rgba(120, 72, 28, 0.28) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(250, 240, 215, 0.45) 0%, rgba(188, 146, 86, 0.25) 100%)",
                  boxShadow:
                    "inset 0 0 46px rgba(82, 46, 14, 0.48), inset 0 0 14px rgba(48, 24, 6, 0.4)",
                }}
                className="relative mx-4 -my-1 px-8 sm:px-11 py-10 text-center text-[#2B1A0E]"
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.14]"
                  style={{
                    backgroundImage:
                      "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                  }}
                />

                <div className="pointer-events-none absolute top-1/2 inset-x-4 h-px bg-[#5C3616]/20" />
                <div className="pointer-events-none absolute top-[28%] inset-x-6 h-px bg-[#5C3616]/12" />
                <div className="pointer-events-none absolute top-[74%] inset-x-6 h-px bg-[#5C3616]/12" />

                <svg
                  viewBox="0 0 200 200"
                  className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-56 h-56 opacity-[0.07] text-[#4B2B11]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  aria-hidden="true"
                >
                  <circle cx="100" cy="100" r="82" strokeDasharray="4 6" />
                  <circle cx="100" cy="100" r="54" />
                  <path d="M100 10 V190 M10 100 H190 M36 36 L164 164 M164 36 L36 164" />
                </svg>

                <span
                  className="pointer-events-none absolute top-10 left-12 w-2.5 h-2 rounded-full bg-[#683E1B]/25 rotate-12"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute bottom-20 right-10 w-3.5 h-2.5 rounded-full bg-[#683E1B]/20 -rotate-12"
                  aria-hidden="true"
                />

                <div className="relative z-10 space-y-5">
                  <span className="inline-block text-[11px] font-bold text-[#7B1826] tracking-[0.16em]">
                    فرمانِ مهر و روشنایی • سی‌ام آذر
                  </span>

                  <h3 className="font-display text-3xl sm:text-4xl text-[#241409]">
                    به نامِ خالقِ سپیده‌دم
                  </h3>

                  <p className="text-sm sm:text-[15px] leading-8 text-[#362112] font-medium">
                    ای{" "}
                    <span className="font-black text-[#7B1826] underline decoration-[#7B1826]/40 underline-offset-4">
                      {guestName.trim() || "دوستِ گرامی"}
                    </span>
                    ، امشب بلندترین شبِ سال است؛ شبی که نیاکانِ ما تا طلوع
                    خورشید بیدار می‌ماندند. تو را به شب‌نشینیِ گرمِ یلدا، انار
                    یاقوتی، حکایت‌های شاهنامه و گشودنِ دیوان حافظ فرامی‌خوانم تا
                    روشنایی را در کنارِ هم پاس بداریم.
                  </p>

                  {senderName.trim() && (
                    <p className="text-xs sm:text-sm font-bold text-[#5E3A16]">
                      به امضایِ مهر: {senderName.trim()}
                    </p>
                  )}

                  <div className="pt-2 flex flex-col items-center">
                    <div className="relative w-18 h-18 flex items-center justify-center">
                      <svg
                        viewBox="0 0 80 80"
                        className="w-full h-full drop-shadow-[0_4px_8px_rgba(40,10,12,0.45)]"
                        aria-hidden="true"
                      >
                        <path
                          d="M40 6 C50 5, 58 10, 64 17 C72 22, 75 32, 72 42 C76 52, 69 63, 60 68 C53 75, 42 76, 33 72 C22 74, 13 67, 10 57 C4 48, 6 36, 11 27 C12 16, 22 9, 32 8 Z"
                          fill="#7D1422"
                          stroke="#530B14"
                          strokeWidth="1.5"
                        />
                        <circle
                          cx="40"
                          cy="40"
                          r="23"
                          fill="none"
                          stroke="#C99F4D"
                          strokeOpacity="0.55"
                          strokeWidth="1"
                          strokeDasharray="2 3"
                        />
                      </svg>
                      <span className="absolute text-[10px] font-bold text-[#F5E7C8] leading-tight text-center">
                        مُهرِ
                        <br />
                        شب چله
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative z-20 h-6 mx-1 rounded-full bg-gradient-to-b from-[#6F4B27] via-[#4A2F15] to-[#2B1909] shadow-[0_6px_14px_rgba(0,0,0,0.45)] flex items-center justify-between px-0.5">
                <span className="w-4 h-8 rounded-full bg-gradient-to-r from-[#8D6B2E] to-[#4A3212] border border-[#C6A259]/60 shadow-md" />
                <span className="w-4 h-8 rounded-full bg-gradient-to-l from-[#8D6B2E] to-[#4A3212] border border-[#C6A259]/60 shadow-md" />
              </div>
            </div>

            <div className="mt-4 rounded-2xl bg-main/95 border border-gold/40 p-4 space-y-3 shadow-2xl">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  maxLength={28}
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="نام مهمان (مثلاً: سارا جان)"
                  className="border-b border-gold/45 bg-transparent py-2 px-1 text-xs sm:text-sm text-primary placeholder:text-secondary/60 focus:border-ruby focus:outline-none"
                />
                <input
                  type="text"
                  maxLength={28}
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="نام شما (فرستنده)"
                  className="border-b border-gold/45 bg-transparent py-2 px-1 text-xs sm:text-sm text-primary placeholder:text-secondary/60 focus:border-ruby focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleDownloadScroll}
                    disabled={isDownloading}
                    className="rounded-full bg-ruby px-5 py-2 text-xs font-bold text-[#FAF6EE] hover:bg-ruby/90 disabled:opacity-60 cursor-pointer"
                  >
                    {isDownloading ? "در حال ساخت..." : "دانلود طومار (PNG)"}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyInvite}
                    className="text-xs font-medium text-primary border-b border-gold/50 pb-0.5 hover:text-ruby cursor-pointer"
                  >
                    {copied ? "متن و لینک کپی شد ✓" : "کپی متن و لینک"}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="text-xs text-secondary hover:text-primary cursor-pointer"
                >
                  بستن
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
