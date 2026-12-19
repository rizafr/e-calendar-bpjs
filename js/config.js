/*
 * Site content. Add a period's assets here as they arrive:
 *   visual  - hero image for the period (media/...)
 *   video   - calendar animation (mp4). Without it, the calendar is drawn in HTML.
 *   poster  - still frame for the video (shown before it plays / reduced motion)
 *   qr      - "Scan di sini" card image
 *   title, body - text for the blue band (HTML allowed in body)
 *   notes   - date notes under each month. color: "red" (libur) or "blue" (pengingat)
 *             iconFor: day numbers that get the iuran-reminder shield in the drawn calendar
 */
window.CONFIG = {
  year: 2027,

  home: {
    cover: { src: "media/home-cover.jpg", alt: "JMO dan BPJS Ketenagakerjaan 2027: pekerja Indonesia dari berbagai sektor" },
    // Cut from assets/LIMA PROGRAM JAMINAN so they can wrap on small screens.
    programs: [
      { src: "media/program-jkk.png", name: "Jaminan Kecelakaan Kerja" },
      { src: "media/program-jkm.png", name: "Jaminan Kematian" },
      { src: "media/program-jht.png", name: "Jaminan Hari Tua" },
      { src: "media/program-jp.png", name: "Jaminan Pensiun" },
      { src: "media/program-jkp.png", name: "Jaminan Kehilangan Pekerjaan" }
    ],
    jmo: { src: "media/home-jmo.jpg", alt: "JMO Super Apps: satu genggaman untuk beragam kemudahan. Download JMO sekarang di Google Play dan App Store." }
  },

  segments: {
    heading: "Segmen Pekerja yang Dilindungi <strong>BPJS Ketenagakerjaan</strong>",
    items: ["Penerima Upah (PU)", "Bukan Penerima Upah (BPU)", "Jasa Konstruksi (Jakon)", "Pekerja Migran Indonesia (PMI)"]
  },

  // Desktop: hotspots over media/contact.jpg, in % of the image box.
  // Mobile: the same items as white cut-outs (media/contact-*.png) that wrap.
  // Check the URLs before going live.
  contactLinks: [
    { label: "Facebook BPJS Ketenagakerjaan", href: "https://www.facebook.com/BPJSTKinfo", img: "media/contact-facebook.png", left: 17.8, width: 13.6 },
    { label: "Instagram bpjs.ketenagakerjaan", href: "https://www.instagram.com/bpjs.ketenagakerjaan", img: "media/contact-instagram.png", left: 32.0, width: 12.8 },
    { label: "YouTube BPJS Ketenagakerjaan", href: "https://www.youtube.com/@BPJSTKinfo", img: "media/contact-youtube.png", left: 45.6, width: 13.6 },
    { label: "X @BPJSTKinfo", href: "https://x.com/BPJSTKinfo", img: "media/contact-x.png", left: 60.7, width: 9.3 },
    { label: "www.bpjsketenagakerjaan.go.id", href: "https://www.bpjsketenagakerjaan.go.id", img: "media/contact-web.png", left: 72.0, width: 15.5 }
  ],
  contactBadge: { src: "media/contact-175.png", alt: "175 tahun jaminan sosial" },
  contactHotspot: { top: 20, height: 28 },

  periods: [
    {
      id: "jan-feb", label: "JAN - FEB", months: [0, 1],
      visual: { src: "media/jan-feb-visual.jpg", alt: "Petugas BPJS Ketenagakerjaan bersama pekerja: Host-to-Host, Petugas Siap Membantu, Proses Klaim Mudah, Kemudahan Pendaftaran, Layanan Proaktif, Layanan Tanpa Henti" },
      video: "media/jan-feb-calendar.mp4",
      poster: "media/jan-feb-calendar-poster.jpg",
      qr: "media/qr-jan-feb.png",
      title: "Mengiringi Langkah Pekerja Tanpa Sekat dan Batas",
      body: "Dalam setiap langkah dan perjalanan pekerja, perlindungan selalu hadir menyertai. BPJS Ketenagakerjaan terus berupaya menjangkau berbagai segmen pekerja, menjadi bagian dari perjalanan menuju masa depan yang lebih aman. Didukung integrasi <em>Host-to-Host</em>, data kepesertaan perusahaan terhubung secara otomatis dengan SIPP BPJS Ketenagakerjaan, sehingga informasi yang tersaji lebih terkini, akurat, dan valid.",
      notes: {
        0: [
          { day: 1, color: "red", text: "Tahun Baru 2027 Masehi" },
          { day: 5, color: "red", text: "Isra Mikraj Nabi Muhammad SAW 1448 H" },
          { day: 31, color: "blue", text: "Ayo bayar iuran tepat waktu" }
        ],
        1: [
          { day: 6, color: "red", text: "Tahun Baru Imlek 2578 Kongzili" },
          { day: 28, color: "blue", text: "Ayo bayar iuran tepat waktu" }
        ]
      }
    },
    // The periods below have no visual, video, QR or copy yet. Their calendars are
    // drawn in HTML. Holiday notes are left empty until the official 2027 list is in.
    { id: "mar-apr", label: "MAR - APR", months: [2, 3] },
    { id: "mei-jun", label: "MEI - JUN", months: [4, 5] },
    { id: "jul-ags", label: "JUL - AGS", months: [6, 7] },
    { id: "sep-okt", label: "SEP - OKT", months: [8, 9] },
    { id: "nov-des", label: "NOV - DES", months: [10, 11] }
  ]
};
