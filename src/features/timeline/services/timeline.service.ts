import {
  AudioShowcaseItem,
  GatheringPillar,
  SofrehSymbol,
  WinterMilestone,
} from "../types/timeline.types";

export const WINTER_MILESTONES: WinterMilestone[] = [
  {
    id: "yalda-night",
    date: "۳۰ آذر",
    title: "شب چله",
    note: "لحظه انقلاب زمستانی؛ پیروزی نخستین بارقهٔ نور بر درازترین شب سال.",
  },
  {
    id: "cheleh-bozorg",
    date: "۱ دی تا ۱۰ بهمن",
    title: "چله بزرگ",
    note: "چهل روز نخستِ سرمای استوار که با سفره‌های رنگین، انار و گردِ کرسی گرم می‌شد.",
  },
  {
    id: "sadeh",
    date: "۱۰ بهمن",
    title: "جشن سده",
    note: "افروختن آتشِ بزرگ در نیمهٔ زمستان، پنجاه روز و پنجاه شب پیش از نوروز.",
  },
  {
    id: "cheleh-koochak",
    date: "۱۰ تا ۳۰ بهمن",
    title: "چله کوچک",
    note: "بیست روز پایانی سرما؛ گذر آرام به روزهای روشن‌تر و بیداری دوباره خاک.",
  },
];

export const SOFREH_SYMBOLS: SofrehSymbol[] = [
  {
    name: "انار سرخ",
    meaning:
      "تاج انار و دانه‌های یاقوتیِ آن نماد خورشید و برکت بود؛ شکافتن انار در شب چله نشانه گشوده‌شدن آسمان به روی روشنایی است.",
    accent: "border-ruby/45 text-ruby",
  },
  {
    name: "هندوانه",
    meaning:
      "نگه‌داشتن هندوانه از تابستان تا شب چله رسم ذخیرهٔ گرمای خورشید بود تا تن و جان در برابر سرمای زمستان ایمن بماند.",
    accent: "border-gold/50 text-gold",
  },
  {
    name: "آجیل شیرین",
    meaning:
      "پسته، بادام، گردو، کشمش و توت خشک برای شیرین‌کامی و گشایش کارها بر سفره می‌نشست تا سال پیش رو پر از مهر و تندرستی باشد.",
    accent: "border-ruby/45 text-primary",
  },
];

export const GATHERING_PILLARS: GatheringPillar[] = [
  {
    title: "کرسی و هم‌دلی",
    detail: "پیر و جوان زیر یک لحافِ گرم، در برابر سوز زمستان هم‌نفس می‌شدند.",
  },
  {
    title: "نقلِ شاهنامه",
    detail: "قصه‌های رستم و سیمرغ، امید و ایستادگی را به نسل تازه می‌سپردند.",
  },
  {
    title: "تفال به حافظ",
    detail: "غزلی از لسان‌الغیب برای نیت سال نو، پایانِ شاعرانه شب چله بود.",
  },
];

export const AUDIO_SHOWCASE_ITEMS: AudioShowcaseItem[] = [
  {
    kind: "iframe",
    id: "shajarian-yalda",
    tabLabel: "آوای استاد شجریان",
    title: "آوای شب یلدا با صدای استاد شجریان",
    subtitle: "لحظه‌ای ماندگار با صدای جاودانهٔ استاد محمدرضا شجریان از ساندکلاد",
    iframeTitle: "شب چله - شب یلدا با صدای استاد شجریان",
    embedUrl:
      "https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/pedram-nafisi-415777884/shabe-chele-shabe-yalda&color=%239b1b30&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&show_teaser=false&visual=false",
  },
  {
    kind: "audio",
    id: "amirparsa-podcast",
    tabLabel: "پادکست امیرپارسا",
    title: "پادکست رادیو صبح جمعه با نشاط — امیرپارسا",
    subtitle: "قسمت چهل و هفتم: «ای صاحب فال!» • آخرین قسمت فصل اول",
    episodeTitle: "قسمت چهل و هفتم — ای صاحب فال!",
    channelName: "رادیو صبح جمعه با نشاط • امیرپارسا",
    audioUrl: "https://s3.castbox.fm/23/d9/8f/b5255e46668b5c4bff4b2de8b5.mp3",
    coverImage: "/images/podcast-cover.jpg",
    externalUrl: "https://castbox.fm/vd/1036824072",
    externalLabel: "باز کردن در کست‌باکس ↗",
  },
];
