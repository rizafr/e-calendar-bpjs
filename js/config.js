/*
 * Site content. Each period has:
 *   visual   - looping hero animation (mp4) and its poster still (also the full-size view)
 *   video    - looping calendar animation; poster is its still frame
 *   qr       - "Scan di sini" card image
 *   title, body - text for the blue band (HTML allowed in body)
 *   benefits - checklist under the calendar; an item may be [text, [sub-items]]
 *   notes    - date notes under each month. color: "red" (libur) or "blue" (pengingat)
 */
// Videos are served from the Cloudflare R2 bucket "temp-bucket". media/ keeps the
// same files: set this to "media/" to serve them from the site itself.
var VIDEO = "https://ecalendar-media.gomigrant.co.id/e-calendar-bpjs/";

window.CONFIG = {
  year: 2027,

  home: {
    cover: { video: VIDEO + "home-cover.mp4", poster: "media/home-cover.jpg", alt: "JMO dan BPJS Ketenagakerjaan 2027: pekerja Indonesia dari berbagai sektor" },
    // Cut from assets/LIMA PROGRAM JAMINAN so they can wrap on small screens.
    programs: [
      { src: "media/program-jkk.png", name: "Jaminan Kecelakaan Kerja" },
      { src: "media/program-jkm.png", name: "Jaminan Kematian" },
      { src: "media/program-jht.png", name: "Jaminan Hari Tua" },
      { src: "media/program-jp.png", name: "Jaminan Pensiun" },
      { src: "media/program-jkp.png", name: "Jaminan Kehilangan Pekerjaan" }
    ],
    jmo: { video: VIDEO + "home-jmo.mp4", poster: "media/home-jmo.jpg", alt: "JMO Super Apps: satu genggaman untuk beragam kemudahan. Download JMO sekarang di Google Play dan App Store." }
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
      visual: { video: VIDEO + "jan-feb-hero.mp4", poster: "media/jan-feb-hero.jpg", alt: "Petugas BPJS Ketenagakerjaan bersama pekerja: Host-to-Host, Petugas Siap Membantu, Proses Klaim Mudah, Kemudahan Pendaftaran, Layanan Proaktif, Layanan Tanpa Henti" },
      video: VIDEO + "jan-feb-calendar.mp4",
      poster: "media/jan-feb-calendar-poster.jpg",
      qr: "media/qr-jan-feb.png",
      title: "Mengiringi Langkah Pekerja Tanpa Sekat dan Batas",
      body: "Dalam setiap langkah dan perjalanan pekerja, perlindungan selalu hadir menyertai. BPJS Ketenagakerjaan terus berupaya menjangkau berbagai segmen pekerja, menjadi bagian dari perjalanan menuju masa depan yang lebih aman. Didukung integrasi <em>Host-to-Host</em>, data kepesertaan perusahaan terhubung secara otomatis dengan SIPP BPJS Ketenagakerjaan, sehingga informasi yang tersaji lebih terkini, akurat, dan valid.",
      benefits: {
        heading: "Segmen Pekerja yang Dilindungi <strong>BPJS Ketenagakerjaan</strong>",
        items: [
          "Penerima Upah (PU)",
          "Bukan Penerima Upah (BPU)",
          "Jasa Konstruksi (Jakon)",
          "Pekerja Migran Indonesia (PMI)"
        ]
      },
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
    {
      id: "mar-apr", label: "MAR - APR", months: [2, 3],
      visual: { video: VIDEO + "mar-apr-hero.mp4", poster: "media/mar-apr-hero.jpg", alt: "Pekerja di Warung Bu Sri menunjukkan aplikasi: Bisa Auto Debet, Pembayaran Mudah, Skema Iuran Fleksibel" },
      video: VIDEO + "mar-apr-calendar.mp4",
      poster: "media/mar-apr-calendar-poster.jpg",
      qr: "media/qr-mar-apr.png",
      title: "Iuran yang Fleksibel dan Ringan",
      body: "Setiap langkah dan perjuangan layak mendapat perlindungan. Kini, semua sektor pekerja dapat menjadi bagian dari BPJS Ketenagakerjaan dengan skema iuran yang fleksibel dan ringan.",
      benefits: {
        heading: "Manfaat Program <strong>Jaminan Kecelakaan Kerja (JKK)</strong><sup>*</sup>",
        items: [
          "Perlindungan di perjalanan dan tempat kerja",
          "Perawatan tanpa batas biaya sesuai kebutuhan medis",
          "Santunan kematian akibat kecelakaan kerja 48x upah",
          "Santunan cacat total tetap 56x upah",
          "Layanan <em>home care</em> maksimal Rp20 juta",
          "Bantuan beasiswa maksimal Rp174 juta untuk 2 anak",
          "Santunan tidak mampu bekerja selama 12 bulan pertama diberikan 100% upah dan mulai bulan 13 s.d. sembuh diberikan 50% upah"
        ],
        footnote: "*Syarat dan ketentuan berlaku"
      },
      notes: {
        2: [
          { day: 8, color: "red", text: "Hari Raya Nyepi (Tahun Baru Saka 1949)" },
          { day: "10-11", color: "red", text: "Hari Raya Idul Fitri 1448 Hijriah" },
          { day: 26, color: "red", text: "Wafat Yesus Kristus" },
          { day: 28, color: "red", text: "Hari Paskah" },
          { day: 31, color: "blue", text: "Ayo bayar iuran tepat waktu" }
        ],
        3: [
          { day: 30, color: "blue", text: "Ayo bayar iuran tepat waktu" }
        ]
      }
    },
    {
      id: "mei-jun", label: "MEI - JUN", months: [4, 5],
      visual: { video: VIDEO + "mei-jun-hero.mp4?v=2", poster: "media/mei-jun-hero.jpg", alt: "Values Beyond Protection: manfaat program JKK, JKM, JHT, JP, JKP, rumah impian dengan program MLT, dan pelatihan PEKA" },
      video: VIDEO + "mei-jun-calendar.mp4",
      poster: "media/mei-jun-calendar-poster.jpg",
      qr: "media/qr-mei-jun.png",
      title: "Values Beyond Protection",
      body: "BPJS Ketenagakerjaan hadir mendampingi peserta dan keluarganya secara berkelanjutan, mulai dari sebelum risiko terjadi, memberikan perlindungan saat risiko terjadi, hingga menghadirkan nilai tambah melalui peningkatan kompetensi, produktivitas, dan kemandirian peserta serta keluarganya.",
      benefits: {
        heading: "Manfaat Program <strong>Jaminan Hari Tua (JHT)</strong>",
        items: [
          "Tabungan untuk persiapan hari tua berupa akumulasi iuran ditambah dengan hasil pengembangan."
        ]
      },
      notes: {
        4: [
          { day: 1, color: "red", text: "Hari Buruh Internasional" },
          { day: 6, color: "red", text: "Kenaikan Yesus Kristus" },
          { day: 17, color: "red", text: "Hari Raya Idul Adha 1448 Hijriah" },
          { day: 20, color: "red", text: "Hari Raya Waisak 2571 BE" },
          { day: 31, color: "blue", text: "Ayo bayar iuran tepat waktu" }
        ],
        5: [
          { day: 1, color: "red", text: "Hari Lahir Pancasila" },
          { day: 6, color: "red", text: "Tahun Baru Islam 1449 Hijriah" },
          { day: 30, color: "blue", text: "Ayo bayar iuran tepat waktu" }
        ]
      }
    },
    {
      id: "jul-ags", label: "JUL - AGS", months: [6, 7],
      visual: { video: VIDEO + "jul-ags-hero.mp4?v=2", poster: "media/jul-ags-hero.jpg", alt: "Penyerahan penghargaan Jamsostek STAR di pabrik: Zero Accident, ESG, Insentif, Legitimasi Bagi Setiap Perusahaan" },
      video: VIDEO + "jul-ags-calendar.mp4",
      poster: "media/jul-ags-calendar-poster.jpg",
      qr: "media/qr-jul-ags.png",
      title: "Standar Baru Legitimasi Bisnis dan Investasi Sosial",
      body: "Jamsostek STAR menjadi salah satu upaya memperkuat perlindungan pekerja dengan mendorong perusahaan memastikan seluruh pekerja terlindungi, menjaga kepesertaan tetap aktif, menjangkau pekerja di seluruh rantai ekosistem, serta menerapkan prosedur kerja yang aman guna mewujudkan lingkungan kerja produktif, meminimalkan risiko kecelakaan kerja (<em>Zero Accident</em>), dan memastikan perlindungan berjalan menyeluruh dan berkelanjutan.",
      benefits: {
        heading: "Manfaat Program <strong>Jaminan Kematian (JKM)</strong><sup>*</sup>",
        items: [
          ["Total manfaat santunan Rp42 juta berupa:", ["Santunan kematian Rp20 juta", "Biaya pemakaman Rp10 juta", "Santunan berkala Rp12 juta (dibayarkan sekaligus)"]],
          "Bantuan beasiswa maks. Rp174 juta untuk 2 anak"
        ],
        footnote: "*Syarat dan ketentuan berlaku"
      },
      notes: {
        6: [
          { day: 31, color: "blue", text: "Ayo bayar iuran tepat waktu" }
        ],
        7: [
          { day: 15, color: "red", text: "Maulid Nabi Muhammad SAW" },
          { day: 17, color: "red", text: "Hari Kemerdekaan Republik Indonesia" },
          { day: 31, color: "blue", text: "Ayo bayar iuran tepat waktu" }
        ]
      }
    },
    {
      id: "sep-okt", label: "SEP - OKT", months: [8, 9],
      visual: { video: VIDEO + "sep-okt-hero.mp4", poster: "media/sep-okt-hero.jpg", alt: "Pejabat daerah menyerahkan kartu kepada petani, di tengah pekerja dan keluarga Indonesia" },
      video: VIDEO + "sep-okt-calendar.mp4?v=2",
      poster: "media/sep-okt-calendar-poster.jpg",
      qr: "media/qr-sep-okt.png",
      title: "Sebagai Instrumen Kemakmuran Bangsa",
      body: "BPJS Ketenagakerjaan menjadi wujud kehadiran negara dalam meningkatkan kesejahteraan pekerja dan keluarganya. Melalui perlindungan dari berbagai risiko kerja dan sosial-ekonomi, program ini menjaga ketahanan ekonomi keluarga, mendukung produktivitas pekerja, serta mendorong pembangunan bangsa. Didukung pemerintah, perluasan perlindungan sosial turut mencegah kemiskinan baru dan mendorong pengentasan kemiskinan.",
      benefits: {
        heading: "Manfaat Program <strong>Jaminan Kehilangan Pekerjaan (JKP)</strong>",
        items: [
          "Bantuan uang tunai",
          "Informasi lowongan kerja",
          "Pelatihan kerja"
        ]
      },
      notes: {
        8: [
          { day: 30, color: "blue", text: "Ayo bayar iuran tepat waktu" }
        ],
        9: [
          { day: 31, color: "blue", text: "Ayo bayar iuran tepat waktu" }
        ]
      }
    },
    {
      id: "nov-des", label: "NOV - DES", months: [10, 11],
      visual: { video: VIDEO + "nov-des-hero.mp4", poster: "media/nov-des-hero.jpg", alt: "Toko bunga penerima manfaat program PEKA: Produktif, Pelatihan, Profit" },
      video: VIDEO + "nov-des-calendar.mp4",
      poster: "media/nov-des-calendar-poster.jpg",
      qr: "media/qr-nov-des.png",
      title: "Bangkit Merajut Kemandirian Menuju Kesejahteraan Berkelanjutan",
      body: "Melalui Program Pemberdayaan Ekonomi dan Kemandirian Penerima Manfaat (PEKA), BPJS Ketenagakerjaan membantu ahli waris dan penerima manfaat mengembangkan kemandirian ekonomi melalui pelatihan, pendampingan, dan dukungan usaha. Dengan demikian, santunan yang diterima dapat menjadi modal untuk membangun masa depan yang lebih sejahtera.",
      benefits: {
        heading: "Manfaat Program <strong>Jaminan Pensiun (JP)</strong>",
        items: [
          "Manfaat Pensiun Hari Tua",
          "Manfaat Pensiun Janda/Duda",
          "Manfaat Pensiun Cacat",
          "Manfaat Pensiun Anak",
          "Manfaat Pensiun Orang Tua"
        ]
      },
      notes: {
        10: [
          { day: 30, color: "blue", text: "Ayo bayar iuran tepat waktu" }
        ],
        11: [
          { day: 25, color: "red", text: "Hari Raya Natal" },
          { day: 26, color: "red", text: "Isra Mikraj Nabi Muhammad SAW 1449 H" },
          { day: 31, color: "blue", text: "Ayo bayar iuran tepat waktu" }
        ]
      }
    }
  ]
};
