// Daftar pilihan mood yang bisa dipilih user
export const moodOptions = [
  { mood: "Happy",   emoji: "😄", score: 5, color: "#4ade80" },
  { mood: "Excited", emoji: "🤩", score: 5, color: "#f97316" },
  { mood: "Relaxed", emoji: "😌", score: 4, color: "#a78bfa" },
  { mood: "Neutral", emoji: "😐", score: 3, color: "#facc15" },
  { mood: "Sad",     emoji: "😢", score: 2, color: "#60a5fa" },
  { mood: "Angry",   emoji: "😠", score: 2, color: "#fb7185" },
  { mood: "Stressed",emoji: "😰", score: 1, color: "#f87171" },
  { mood: "Tired",   emoji: "😴", score: 1, color: "#94a3b8" },
];

// Deskripsi otomatis per mood
export const moodDescriptions = {
  Happy:   "Kamu sedang dalam kondisi terbaik! Energi positif mengalir deras.",
  Excited: "Antusias dan penuh semangat! Waktu yang tepat untuk hal-hal baru.",
  Relaxed: "Tenang dan damai. Tubuh dan pikiranmu sedang beristirahat dengan baik.",
  Neutral: "Kondisi stabil dan seimbang. Tidak ada yang perlu dikhawatirkan.",
  Sad:     "Perasaan sedih itu normal. Beri dirimu waktu untuk merasakan dan pulih.",
  Angry:   "Napas dalam-dalam. Emosi ini valid, tapi jangan biarkan menguasaimu.",
  Stressed:"Tekanan terasa berat. Ambil satu langkah kecil pada satu waktu.",
  Tired:   "Istirahat itu produktif. Tubuhmu butuh recharge sekarang.",
};

export const scoreLabels = ["", "Sangat Buruk", "Buruk", "Biasa", "Baik", "Sangat Baik"];

// Data awal (seed) untuk history — akan dioverride oleh localStorage
export const initialMoods = [
  { id: 1, date: "2026-06-01", day: "Senin",  mood: "Happy",   emoji: "😄", score: 5, color: "#4ade80", note: "Hari yang menyenangkan, semua berjalan lancar." },
  { id: 2, date: "2026-06-02", day: "Selasa", mood: "Neutral",  emoji: "😐", score: 3, color: "#facc15", note: "Hari biasa, tidak ada yang spesial." },
  { id: 3, date: "2026-06-03", day: "Rabu",   mood: "Sad",     emoji: "😢", score: 2, color: "#60a5fa", note: "Merasa sedikit sedih tanpa alasan yang jelas." },
  { id: 4, date: "2026-06-04", day: "Kamis",  mood: "Excited", emoji: "🤩", score: 5, color: "#f97316", note: "Sangat bersemangat karena ada berita baik!" },
  { id: 5, date: "2026-06-05", day: "Jumat",  mood: "Stressed",emoji: "😰", score: 1, color: "#f87171", note: "Banyak deadline menumpuk, cukup melelahkan." },
  { id: 6, date: "2026-06-06", day: "Sabtu",  mood: "Relaxed", emoji: "😌", score: 4, color: "#a78bfa", note: "Akhir pekan yang tenang, rebahan seharian." },
];

// Quotes motivasi
export const motivationQuotes = [
  { id: 1, quote: "Setiap hari adalah kesempatan baru untuk menjadi versi terbaik dari dirimu.", author: "Unknown" },
  { id: 2, quote: "Kebahagiaan bukan tujuan, melainkan cara hidup yang harus kita pilih setiap hari.", author: "Aristoteles" },
  { id: 3, quote: "Jangan biarkan suasana hati mengendalikan hidupmu, kamulah yang mengendalikannya.", author: "Unknown" },
  { id: 4, quote: "Dalam setiap badai, ada pelangi yang menunggumu di ujung jalan.", author: "Unknown" },
  { id: 5, quote: "Pikiran positif menghasilkan kehidupan positif. Mulailah dari dalam dirimu.", author: "Unknown" },
  { id: 6, quote: "Senyummu adalah sumber energi terbesar yang kamu miliki hari ini.", author: "Unknown" },
  { id: 7, quote: "Kamu lebih kuat dari yang kamu kira, dan lebih berani dari yang kamu bayangkan.", author: "A.A. Milne" },
];
