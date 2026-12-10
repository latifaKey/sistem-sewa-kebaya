// Official Studio Configuration for Jahitbaju Qatalog × Sewa Kebaya Padang (by @eragumala)

export const STUDIO_CONFIG = {
  name: "Jahitbaju Qatalog",
  tagline: "@jahitbaju_qatalog × @sewa_kebayapadang",
  logoUrl: "/images/qatalog/logo_qkp.jpg",
  logoFullUrl: "/images/qatalog/logo_qkp.jpg",
  heroTitle: "Sewa Baju Pengantin &",
  heroHighlight: "Adat Minang",
  heroTitleSuffix: "Elegan di Padang.",
  heroDesc:
    "by @eragumala — Menyewakan baju pengantin, adat Minang (Suntiang & Tikuluak), kebaya akad, gown putih, prewedding, serta layanan jahit baju wisuda & bridesmaid di Padang.",
  address: "Perum. Graha Bunga Mas Blok N 18, Dadok Tunggul Hitam, Kec. Koto Tangah, Padang",
  studio1: "Perum. Graha Bunga Mas Blok N 18, Dadok Tunggul Hitam, Kec. Koto Tangah, Padang",
  studio2: "",
  city: "Padang, Sumatera Barat",
  admin1Name: "Admin Fast 1",
  admin1Role: "Pemesanan & Cek Tanggal",
  whatsappNumber: "62895619455501",
  whatsappDisplay: "+62 895-6194-55501",
  admin2Name: "Admin Fast 2",
  admin2Role: "Fitting & Jahit Custom",
  whatsappNumber2: "6281277948731",
  whatsappDisplay2: "+62 812-7794-8731",
  ownerWhatsapp: "62895627033743",
  ownerWhatsappDisplay: "+62 895-6270-33743",
  instagram: "@jahitbaju_qatalog",
  instagramUrl: "https://www.instagram.com/jahitbaju_qatalog",
  ownerInstagram: "@eragumala",
  ownerInstagramUrl: "https://www.instagram.com/eragumala",
  tiktok: "@sewa_kebayapadang",
  tiktokUrl: "https://www.tiktok.com/@sewa_kebayapadang",
  catalogUrl: "https://www.instagram.com/jahitbaju_qatalog",
  openingHours: "Senin - Minggu: 09:00 - 18:00 WIB (Fitting by Appointment)",
  dpType: "percent", // "percent" | "fixed"
  dpPercent: 50,
  downPaymentDefault: 200000,
  rentalDurationDays: 3,
  extraDayPrice: 50000,
  lateFeePerDay: 50000,
  policies: {
    freeResize: true,
    freeLaundry: true,
    outOfTownShipping: true,
    requireKtp: true
  },
  facilities: [
    {
      id: "freeResize",
      title: "Jahit & Penyesuaian Ukuran",
      desc: "Layanan fitting & penyesuaian ukuran (resize) maupun jahit custom baju wisuda dan bridesmaid.",
      enabled: true
    },
    {
      id: "freeLaundry",
      title: "Terima Bersih (Dry Clean)",
      desc: "Pelanggan tidak perlu mencuci busana adat/kebaya setelah acara — perawatan payet & beludru ditangani studio.",
      enabled: true
    },
    {
      id: "outOfTownShipping",
      title: "Kolaborasi MUA & Prewedding",
      desc: "Dipercaya puluhan MUA & fotografer profesional di Padang & Sumatera Barat untuk akad, resepsi, & prewed.",
      enabled: true
    },
    {
      id: "requireKtp",
      title: "Fitting Studio Padang",
      desc: "Kunjungi studio kami di Perum. Graha Bunga Mas Blok N 18, Dadok Tunggul Hitam, Padang (by appointment).",
      enabled: true
    }
  ],
  terms: [
    "Info & pembokingan resmi hanya melalui Admin Fast 1 (+62 895-6194-55501), Admin Fast 2 (+62 812-7794-8731), atau WA Owner (+62 895-6270-33743).",
    "Durasi sewa paket standar adalah 3 hari (H-1 Pengambilan, Hari H Acara, H+1 Pengembalian).",
    "Penguncian jadwal sewa busana pengantin, adat Minang, dan prewedding dilakukan setelah konfirmasi DP melalui WhatsApp Admin.",
    "Tersedia juga layanan jahit custom baju wisuda, kebaya modern, dan seragam bridesmaid — konsultasikan model & ukuran langsung via WA.",
    "Dilarang mencuci atau menyetrika sendiri busana beludru, songket, payet, dan kebaya yang disewa. Perawatan ditangani oleh studio.",
    "Kunjungi studio untuk sesi fitting langsung di Perum. Graha Bunga Mas Blok N 18, Dadok Tunggul Hitam, Padang."
  ]
};

export const INITIAL_TESTIMONIALS = [
  {
    id: "testi-1",
    name: "Riska Anjelina",
    event: "Prewedding Adat Minang • Padang",
    kebaya: "Baju Adat Minang Maroon Silver (JBQ-03)",
    quote:
      "Busana adat Minangnya mewah banget, payet dan tikuluaknya super rapi saat dipakai foto prewedding bareng MUA. Pelayanan Admin Fast-nya juga ramah!"
  },
  {
    id: "testi-2",
    name: "Niken Angela",
    event: "Prewedding Studio • Padang",
    kebaya: "Baju Adat Minang Burgundy Gold (JBQ-09)",
    quote:
      "Baju beludrunya bersih, wangi, dan jatuhnya pas banget di badan. Pilihan warna adat Minang dan akad di Jahitbaju Qatalog × Sewa Kebaya Padang lengkap sekali."
  },
  {
    id: "testi-3",
    name: "Arisa D.",
    event: "Photoshoot Gadih Minang • Sumbar",
    kebaya: "Gadih Minang Fuchsia Gold (JBQ-05)",
    quote:
      "Warna fuchsianya cerah elegan di kamera, sulaman emasnya halus banget. Rekomen banget buat sewa pengantin maupun jahit kebaya wisuda di Padang!"
  }
];

export const INITIAL_FAQS = [
  {
    id: "faq-1",
    q: "Bagaimana cara cek harga & memesan busana di Jahitbaju Qatalog × Sewa Kebaya Padang?",
    a: "Pilih busana yang Anda suka di katalog, klik untuk melihat detail & foto, lalu klik tombol hijau WhatsApp Admin Fast 1 atau Admin Fast 2 (atau salin link produknya). Format pesan + link produk otomatis terisi agar admin langsung memberi info harga & ketersediaan."
  },
  {
    id: "faq-2",
    q: "Nomor WhatsApp mana yang aktif untuk booking?",
    a: "Gunakan Admin Fast 1 (+62 895-6194-55501), Admin Fast 2 (+62 812-7794-8731), atau WA Owner terbaru (+62 895-6270-33743). Nomor lama 082389433134 sudah tidak aktif/error."
  },
  {
    id: "faq-3",
    q: "Selain sewa baju pengantin & adat Minang, apakah menerima jahit kebaya?",
    a: "Ya! Sesuai layanan kami di @jahitbaju_qatalog by @eragumala, kami melayani sewa baju pengantin, adat Minang, prewedding, gown putih, serta jahit custom baju wisuda dan bridesmaid."
  },
  {
    id: "faq-4",
    q: "Di mana lokasi studio untuk fitting langsung di Padang?",
    a: "Studio kami berlokasi di Perum. Graha Bunga Mas Blok N 18, Dadok Tunggul Hitam, Padang, Sumatera Barat. Silakan buat janji fitting dulu via WhatsApp Admin sebelum datang."
  },
  {
    id: "faq-5",
    q: "Apakah busana yang disewa harus dicuci dulu sebelum dikembalikan?",
    a: "Tidak perlu dan dilarang mencuci sendiri agar bahan beludru, payet kristal, songket, dan aksesoris adat tetap awet. Perawatan pembersihan ditangani langsung oleh studio."
  }
];

// Standalone internal financial ledger for Admin (not tied to public storefront checkout)
export const INITIAL_FINANCE_ENTRIES = [
  {
    id: "FIN-101",
    date: "2026-12-09",
    kind: "income",
    category: "Sewa Busana",
    itemCode: "JBQ-02",
    itemName: "Couple Adat Minang Maroon Gold Suntiang",
    partyName: "Riska Anjelina",
    amount: 850000,
    note: "Deal via Admin Fast 1 — Lunas"
  },
  {
    id: "FIN-102",
    date: "2026-12-08",
    kind: "income",
    category: "Sewa Busana",
    itemCode: "JBQ-01",
    itemName: "Couple Akad Blush Pink & Beskap Ivory",
    partyName: "Aulia Rahmawati",
    amount: 750000,
    note: "Paket akad 3 hari — Lunas"
  },
  {
    id: "FIN-103",
    date: "2026-12-07",
    kind: "income",
    category: "Jahit Custom",
    itemCode: "-",
    itemName: "Jahit Kebaya Wisuda & Rok Songket",
    partyName: "Nadia Putri",
    amount: 450000,
    note: "Custom ukuran via Admin Fast 2"
  },
  {
    id: "FIN-104",
    date: "2026-12-06",
    kind: "expense",
    category: "Laundry & Dry Clean",
    itemCode: "-",
    itemName: "Dry Clean 4 Set Busana Adat & Beludru",
    partyName: "Laundry Mitra Padang",
    amount: 180000,
    note: "Perawatan pasca sewa prewedding"
  },
  {
    id: "FIN-105",
    date: "2026-12-05",
    kind: "expense",
    category: "Bahan & Payet",
    itemCode: "-",
    itemName: "Restock Payet Kristal Emas & Benang Jahit",
    partyName: "Toko Bahan Pasar Raya",
    amount: 220000,
    note: "Untuk perbaikan payet & pesanan jahit"
  }
];
