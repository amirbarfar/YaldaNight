"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { toPng } from "html-to-image";

interface ScrollInvitationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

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
        backgroundColor: "#FAF6EE",
      });
      const link = document.createElement("a");
      link.download = "yalda-invitation-scroll.png";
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
    const text = `دعوت‌نامه شب یلدا\n\n${guest} عزیز، تو را به بلندترین شب سال، قصه‌گویی شاهنامه و تفال به دیوان حافظ دعوت می‌کنم. ${sender}\n\n${url}`;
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary/50 backdrop-blur-sm p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, scaleY: 0.25 }}
            animate={{ opacity: 1, scaleY: 1 }}
            exit={{ opacity: 0, scaleY: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full my-auto origin-center"
          >
            <div ref={scrollRef} dir="rtl" style={{ fontFamily: "var(--font-vazirmatn), sans-serif" }}>
              <div className="h-5 mx-2 rounded-full bg-gradient-to-b from-[#D5B263] via-[#B48932] to-[#7D5B18] shadow-md flex items-center justify-between px-1">
                <span className="w-3 h-7 rounded-full bg-[#6A4A12] border border-[#E7CB83]" />
                <span className="w-3 h-7 rounded-full bg-[#6A4A12] border border-[#E7CB83]" />
              </div>

              <div className="mx-5 bg-[#F4EAD5] text-[#1F1A17] border-x-2 border-[#A67C26]/45 px-7 sm:px-10 py-8 text-center relative shadow-[0_24px_60px_rgba(31,26,23,0.22)]">
                <div className="absolute inset-3 border border-[#A67C26]/30 pointer-events-none" />

                <div className="relative z-10 space-y-5">
                  <span className="inline-block text-[11px] font-bold text-[#9B1B30] tracking-widest">
                    دعوت‌نامهٔ کهنِ شب چله
                  </span>

                  <h3 className="text-2xl sm:text-3xl font-black text-[#1F1A17]">
                    به نامِ روشنایی و مهر
                  </h3>

                  <p className="text-sm sm:text-base leading-8 text-[#3A312A]">
                    <span className="font-bold text-[#9B1B30]">
                      {guestName.trim() || "دوستِ جان"}
                    </span>
                    ، امشب بلندترین شبِ سال است؛ شبِ زایشِ دوباره خورشید. تو را
                    به هم‌نشینیِ گرمِ شب یلدا، انار و قصه‌های شاهنامه و گرفتنِ
                    فالِ حافظ دعوت می‌کنم تا روشنایی را کنار هم جشن بگیریم.
                  </p>

                  {senderName.trim() && (
                    <p className="text-xs sm:text-sm font-bold text-[#A67C26]">
                      با مهرِ فراوان، {senderName.trim()}
                    </p>
                  )}

                  <div className="pt-2 flex flex-col items-center">
                    <div className="w-14 h-14 rounded-full bg-[#9B1B30] text-[#FAF6EE] flex items-center justify-center shadow-[0_4px_14px_rgba(155,27,48,0.4)] border-2 border-[#D4AF37]/70">
                      <span className="text-[10px] font-bold leading-tight text-center">
                        مُهرِ
                        <br />
                        یلدا
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="h-5 mx-2 rounded-full bg-gradient-to-b from-[#D5B263] via-[#B48932] to-[#7D5B18] shadow-md flex items-center justify-between px-1">
                <span className="w-3 h-7 rounded-full bg-[#6A4A12] border border-[#E7CB83]" />
                <span className="w-3 h-7 rounded-full bg-[#6A4A12] border border-[#E7CB83]" />
              </div>
            </div>

            <div className="mt-5 rounded-2xl bg-main/95 border border-gold/35 p-4 space-y-3 shadow-xl">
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
