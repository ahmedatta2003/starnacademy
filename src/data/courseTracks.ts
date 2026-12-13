export interface PublicCourseTrack {
  id: string;
  ar: string;
  en: string;
  durationAr: string;
  durationEn: string;
  detailAr: string;
  detailEn: string;
  tone: string;
}

export const publicCourseTracks: PublicCourseTrack[] = [
  {
    id: "genius",
    ar: "كورس العباقرة",
    en: "Genius Course",
    durationAr: "شهران",
    durationEn: "2 months",
    detailAr: "برمجة متقدمة",
    detailEn: "Advanced coding",
    tone: "bg-turquoise/10 border-turquoise/30",
  },
  {
    id: "future-stars",
    ar: "كورس نجوم المستقبل",
    en: "Future Stars Course",
    durationAr: "٤ شهور",
    durationEn: "4 months",
    detailAr: "بداية مثالية",
    detailEn: "Perfect start",
    tone: "bg-purple/10 border-purple/30",
  },
  {
    id: "diploma",
    ar: "كورس الدبلومة",
    en: "Diploma Course",
    durationAr: "٦ شهور",
    durationEn: "6 months",
    detailAr: "من الصفر للاحتراف",
    detailEn: "Zero to pro",
    tone: "bg-coral/10 border-coral/30",
  },
];