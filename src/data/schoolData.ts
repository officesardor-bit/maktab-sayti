export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: "users" | "microscope" | "trophy" | "globe";
}

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image: string;
  fullText: string;
}

export interface LifeFeedItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
}

export interface TeacherItem {
  id: string;
  name: string;
  subject: string;
  experience: string;
  qualification: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  isDirector?: boolean;
}

export interface AdmissionStep {
  step: number;
  title: string;
  description: string;
}

export interface VirtualTourSlide {
  id: string;
  title: string;
  description: string;
  image: string;
}

export const SCHOOL_INFO = {
  shortName: "N1 IDUM",
  fullName: "1-sonli ixtisoslashtirilgan davlat umumta'lim maktabi",
  phone: "+998 71 123 45 67",
  email: "info@idum.uz",
  address: "Toshkent shahri, Yunusobod tumani, Amir Temur ko'chasi, 45-uy",
  workHours: "Dushanba – Shanba: 08:00 – 17:30",
  socials: {
    telegram: "https://t.me",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
  },
};

export const HERO_DATA = {
  title: "Kelajagingizni biz bilan quring!",
  subtitle:
    "N1 IDUMda zamonaviy ta'lim standartlari, tajribali ustozlar jamoasi va har bir o'quvchining iqtidorini ro'yobga chiqaruvchi innovatsion muhit mujassam.",
  primaryCta: "Batafsil",
  secondaryCta: "Virtual sayohat",
  collageImage: "/images/hero-students.jpg",
};

export const WHY_US_FEATURES: FeatureItem[] = [
  {
    id: "teachers",
    title: "Tajribali o'qituvchilar",
    description:
      "Oliy toifali, xalqaro sertifikatlarga ega va respublika olimpiada g'oliblarini tayyorlagan ustozlar.",
    iconName: "users",
  },
  {
    id: "labs",
    title: "Zamonaviy laboratoriyalar",
    description:
      "Fizika, kimyo, biologiya va IT yo'nalishlari bo'yicha eng so'nggi o'quv jihozlari bilan ta'minlangan xonalar.",
    iconName: "microscope",
  },
  {
    id: "clubs",
    title: "To'garaklar va sport",
    description:
      "Robototexnika, shaxmat, debat klublari hamda basketbol, futbol va suzish bo'yicha sport seksiyalari.",
    iconName: "trophy",
  },
  {
    id: "international",
    title: "Xalqaro hamkorlik",
    description:
      "Xorijiy maktablar bilan almashinuv dasturlari, IELTS va xalqaro STEM olimpiadalariga tayyorgarlik.",
    iconName: "globe",
  },
];

export const FEATURED_NEWS: NewsItem[] = [
  {
    id: "news-1",
    title: "O'quvchilarimiz respublika fan olimpiadasida g'olib bo'ldi",
    excerpt:
      "Matematika va informatika yo'nalishlarida 4 nafar o'quvchimiz faxrli birinchi va ikkinchi o'rinlarni qo'lga kiritdi.",
    date: "20-noyabr, 2026",
    category: "Yutuqlar",
    image: "/images/lab-news.jpg",
    fullText:
      "N1 IDUMning 10- va 11-sinf o'quvchilari respublika bosqichidagi fan olimpiadasida yuksak natija ko'rsatdi. Xususan, informatika va amaliy matematika bo'yicha jamoamiz 2 ta oltin va 2 ta kumush medal bilan taqdirlandi.",
  },
  {
    id: "news-2",
    title: "Yangi o'quv yili uchun zamonaviy STEM markazi ochildi",
    excerpt:
      "Maktabimizda 3D-printerlar, robototexnika to'plamlari va tezkor kompyuterlar bilan jihozlangan yangi laboratoriya ishga tushdi.",
    date: "14-noyabr, 2026",
    category: "Yangilik",
    image: "/images/school-building.jpg",
    fullText:
      "Yangi STEM markazida o'quvchilar darsdan tashqari vaqtlarda muhandislik loyihalarini yaratish, dasturlash va sun'iy intellekt asoslarini amaliy tarzda o'rganish imkoniyatiga ega bo'lishdi.",
  },
];

export const SCHOOL_LIFE_FEED: LifeFeedItem[] = [
  {
    id: "life-1",
    title: "Kuzgi kitobxonlik haftaligi yakunlandi",
    excerpt: "Eng faol kitobxon sinflar maxsus diplom va sovg'alar bilan taqdirlandi.",
    date: "18-noyabr, 2026",
    image: "/images/gallery-library.svg",
  },
  {
    id: "life-2",
    title: "Ota-onalar bilan ochiq muloqot uchrashuvi",
    excerpt: "Chorak yakunlari va o'quvchilarning akademik o'sishi yuzasidan davra suhbati o'tkazildi.",
    date: "11-noyabr, 2026",
    image: "/images/gallery-meeting.svg",
  },
  {
    id: "life-3",
    title: "Maktablararo shaxmat turnirida birinchi o'rin",
    excerpt: "Tuman bosqichida maktabimiz terma jamoasi mutlaq g'oliblikni qo'lga kiritdi.",
    date: "05-noyabr, 2026",
    image: "/images/gallery-chess.svg",
  },
];

export const TEACHERS: TeacherItem[] = [
  {
    id: "teacher-1",
    name: "E. Shodmonova",
    subject: "Informatika",
    experience: "12 yillik tajriba",
    qualification: "Oliy toifali ustoz",
    image: "/images/teacher-1.svg",
  },
  {
    id: "teacher-2",
    name: "O. Usmonov",
    subject: "Matematika",
    experience: "15 yillik tajriba",
    qualification: "Xalqaro olimpiada treneri",
    image: "/images/teacher-2.svg",
  },
  {
    id: "teacher-3",
    name: "M. Karimova",
    subject: "Ona tili",
    experience: "10 yillik tajriba",
    qualification: "Oliy toifali filolog",
    image: "/images/teacher-3.svg",
  },
  {
    id: "teacher-4",
    name: "B. Alimov",
    subject: "Tarix",
    experience: "14 yillik tajriba",
    qualification: "Metodist o'qituvchi",
    image: "/images/teacher-4.svg",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gal-1",
    title: "IT va robototexnika darslari",
    category: "Laboratoriya",
    image: "/images/lab-news.jpg",
  },
  {
    id: "gal-2",
    title: "Maktab jamoasi tadbiri",
    category: "Tadbirlar",
    image: "/images/school-team.jpg",
  },
  {
    id: "gal-3",
    title: "Zamonaviy maktab binosi",
    category: "Kampus",
    image: "/images/school-building.jpg",
  },
  {
    id: "gal-4",
    title: "Kutubxona va mutolaa zali",
    category: "Ta'lim",
    image: "/images/gallery-library.svg",
  },
];

export const SCHOOL_STATS: StatItem[] = [
  { id: "stat-1", value: "1500+", label: "O'quvchilar" },
  { id: "stat-2", value: "80+", label: "Ustozlar" },
  { id: "stat-3", value: "50+", label: "Sinfxonalar" },
  { id: "stat-4", value: "100+", label: "Yutuqlar" },
];

export const LEADERSHIP: LeadershipMember[] = [
  {
    id: "dir-1",
    name: "M. Qodirov",
    role: "Maktab direktori",
    bio: "20 yillik pedagogik va boshqaruv tajribasiga ega, ta'lim sifatini oshirish bo'yicha qator loyihalar muallifi.",
    image: "/images/leader-director.svg",
    isDirector: true,
  },
  {
    id: "dep-1",
    name: "D. Rahimova",
    role: "O'quv ishlari bo'yicha o'rinbosar",
    bio: "O'quv dasturlari, fan olimpiadalari va dars jarayonlari sifatini nazorat qilishga mas'ul.",
    image: "/images/leader-deputy-1.svg",
  },
  {
    id: "dep-2",
    name: "J. Usmonov",
    role: "Ma'naviy-ma'rifiy ishlar bo'yicha o'rinbosar",
    bio: "Tarbiyaviy tadbirlar, to'garaklar faoliyati va o'quvchilarning ijtimoiy tashabbuslarini qo'llab-quvvatlaydi.",
    image: "/images/leader-deputy-2.svg",
  },
  {
    id: "dep-3",
    name: "S. Xolmatov",
    role: "Innovatsiya va IT bo'yicha o'rinbosar",
    bio: "Raqamli ta'lim platformalari, E-kundalik tizimi va zamonaviy laboratoriyalarni rivojlantiradi.",
    image: "/images/leader-deputy-3.svg",
  },
];

export const REQUIRED_DOCUMENTS: string[] = [
  "O'quvchining tug'ilganlik haqida guvohnomasi (nusxa)",
  "086-U shaklidagi tibbiy ma'lumotnoma va emlash kartasi",
  "Oldingi sinf baholar tabeli yoki o'qish joyidan ma'lumotnoma",
  "3x4 sm o'lchamdagi 4 dona rangli fotosurat",
  "Ota-ona (yoki qonuniy vakil) pasporti nusxasi va ariza",
];

export const ADMISSION_STEPS: AdmissionStep[] = [
  {
    step: 1,
    title: "Arizani topshirish",
    description:
      "Onlayn shaklni to'ldiring yoki maktab qabul komissiyasiga kerakli hujjatlarni taqdim eting.",
  },
  {
    step: 2,
    title: "Suhbatdan o'tish",
    description:
      "O'quvchining bilim darajasi va qiziqishlarini aniqlash uchun suhbat hamda diagnostik sinov o'tkaziladi.",
  },
  {
    step: 3,
    title: "Natija",
    description:
      "Muvaffaqiyatli o'tgan o'quvchilar ro'yxati e'lon qilinadi va sinflarga qabul rasmiylashtiriladi.",
  },
];

export const VIRTUAL_TOUR_SLIDES: VirtualTourSlide[] = [
  {
    id: "tour-1",
    title: "Zamonaviy o'quv binosi va hovli",
    description:
      "Yorug', keng va xavfsiz hududga ega 3 qavatli zamonaviy kampus binosi.",
    image: "/images/school-building.jpg",
  },
  {
    id: "tour-2",
    title: "STEM va kompyuter laboratoriyalari",
    description:
      "Yuqori tezlikdagi internet, interaktiv doskalar va robototexnika jihozlari.",
    image: "/images/lab-news.jpg",
  },
  {
    id: "tour-3",
    title: "Ahil ustozlar va o'quvchilar jamoasi",
    description:
      "Har bir o'quvchiga individual yondashuv va qo'llab-quvvatlovchi muhit.",
    image: "/images/school-team.jpg",
  },
];
