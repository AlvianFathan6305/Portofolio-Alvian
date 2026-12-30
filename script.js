(() => {
  "use strict";

  const translations = {
    id: {
      skip_content: "Lewati ke konten utama",
      nav_home: "Home",
      nav_about: "About",
      nav_org: "Organisasi",
      nav_projects: "Portfolio",
      nav_contact: "Contact",
      hero_title: "I'm Alvian, a<br />Backend Developer",
      hero_lead:
        "Mahasiswa Teknik Informatika di Universitas Mercu Buana (IPK 3.64) dengan fokus pengembangan aplikasi web Laravel & Node.js, basis data SQL, serta jaringan komputer.",
      btn_cv: "DOWNLOAD CV",
      side_about_kicker: "ABOUT ME",
      side_about_text:
        "Mahasiswa S1 Teknik Informatika · Jakarta. Berpengalaman membangun sistem web terstruktur serta aktif di DPM & BEM Fasilkom.",
      side_about_cta: "LEARN MORE <span>→</span>",
      side_work_kicker: "MY WORK",
      side_work_text:
        "Arsitektur backend Laravel & Node.js, rancangan basis data MySQL, serta simulasi topologi jaringan multi-segmen TCP/IP.",
      side_work_cta: "BROWSE PORTFOLIO <span>→</span>",
      side_follow_kicker: "FOLLOW ME",
      about_kicker: "ABOUT ME",
      about_headline: "Menggabungkan rekayasa backend, infrastruktur jaringan, dan kepemimpinan tim.",
      about_desc:
        "Sebagai mahasiswa Teknik Informatika di Universitas Mercu Buana, saya fokus merancang sistem sisi server yang rapi serta jaringan yang andal—ditempa melalui proyek akademik dan pengalaman organisasi mahasiswa di BEM dan DPM Fasilkom.",
      stat_gpa: "IPK Kumulatif (4.00)",
      stat_team: "Panitia Pemilu Dipimpin",
      stat_prog: "Program Kerja Diaudit",
      stat_event: "Peserta Event Terkelola",
      ribbon_label: "TEKNOLOGI UTAMA",
      pillars_kicker: "NILAI YANG SAYA BAWA",
      pil1_title: "Arsitektur Backend & API",
      pil1_desc:
        "Merancang logika sisi server berpola MVC di Laravel serta layanan REST JSON asinkron di Node.js dengan validasi dan middleware autentikasi.",
      pil2_title: "Basis Data & Integritas Data",
      pil2_desc:
        "Menyusun skema tabel relasional MySQL yang ternormalisasi, foreign-key terukur, serta kueri SQL yang efisien untuk pelaporan data.",
      pil3_title: "Infrastruktur & Sistem Jaringan",
      pil3_desc:
        "Konfigurasi subnetting IPv4, perutean LAN/WAN, layanan DNS & DHCP, serta pelacakan gangguan konektivitas antar-lapisan jaringan.",
      edu_kicker: "EDUCATION",
      edu_degree: "S1 Teknik Informatika",
      edu_period: "Sep 2023 – Sep 2027",
      edu_pt1: "Aplikasi web dinamis (Laravel, Node.js, MySQL)",
      edu_pt2: "Topologi jaringan multi-segmen, DNS & DHCP",
      edu_pt3: "Aktif di lembaga DPM & BEM Fasilkom",
      smk_major: "Jurusan Electrical Avionics",
      smk_pt1: "Skematik kelistrikan aviasi & instrumen pesawat",
      smk_pt2: "Diagnostik perangkat keras & troubleshooting sistem",
      smp_desc: "Pendidikan Menengah Pertama · Jakarta Selatan",
      org_kicker: "LEADERSHIP & ORGANIZATIONS",
      sec_org: "Riwayat Organisasi",
      org_hint: "Progresi peran dari eksekusi program di BEM hingga fungsi pengawasan dan ketua pelaksana di DPM.",
      dpm_date: "Sep 2025 – Sep 2026",
      dpm_role: "Staff of Supervision Division & Ketua Pelaksana Pemilu Raya 2026",
      dpm_impact_label: "Pencapaian Utama:",
      dpm_impact_text:
        "Memimpin 15+ anggota panitia Pemilu Raya 2026 serta mengaudit kepatuhan regulasi pada 10+ program kerja organisasi fakultas.",
      dpm_pt1: "Memantau dan mengevaluasi ketercapaian 10+ program kerja organisasi mahasiswa.",
      dpm_pt2: "Supervisi langsung 10+ aktivitas kemahasiswaan & menyusun rekomendasi perbaikan.",
      dpm_pt3: "Bertanggung jawab penuh atas perencanaan dan eksekusi Pemilihan Umum Raya 2026.",
      bem_role: "Staff of Student Interests and Talents Department",
      bem_impact_label: "Pencapaian Utama:",
      bem_impact_text:
        "Mengkoordinasikan 5+ kegiatan minat bakat serta mengelola operasional Highschoolfest 2024 bagi 200+ peserta.",
      bem_pt1: "Mengkoordinasikan 5+ program pengembangan minat, bakat, dan kreativitas mahasiswa.",
      bem_pt2: "Kolaborasi media partner & operasional lapangan Highschoolfest 2024 (200+ peserta).",
      bem_pt3: "Koordinasi lintas divisi bersama 10+ rekan kepanitiaan dan perwakilan himpunan.",
      proj_kicker: "PORTFOLIO & CASE STUDIES",
      sec_projects: "Studi Kasus & Repositori",
      filter_all: "Semua",
      btn_case_open: "Arsitektur",
      btn_case_close: "Tutup",
      proj1_title: "Sistem Informasi & Manajemen Data (MVC)",
      proj1_desc:
        "Aplikasi pengelolaan data terpusat dengan autentikasi berlapis, validasi input sisi server, dan relasi tabel MySQL terstruktur.",
      proj1_sol:
        "Pemisahan logika Controller & Eloquent ORM Laravel, middleware autentikasi, dan normalisasi skema MySQL untuk integritas referensial.",
      proj2_title: "Topologi Multi-Segmen LAN/WAN",
      proj2_desc:
        "Simulasi subnetting IPv4, perutean antar segmen, serta otomasi layanan DNS dan DHCP untuk konektivitas stabil.",
      proj2_sol:
        "Alokasi blok IPv4 tiap segmen, routing LAN/WAN, DHCP pool terpusat, dan verifikasi jalur paket end-to-end.",
      proj3_title: "Layanan API Node.js & Web Statis",
      proj3_desc:
        "Endpoint RESTful ringan berbasis Node.js dengan respons JSON terstandarisasi dan portofolio cepat tanpa framework berat.",
      proj3_sol:
        "HTML/CSS/JS modular murni, sinkronisasi repositori via GitHub REST API (async/await), dan auto-deploy ke Netlify.",
      gh_heading: "Sinkronisasi Repositori GitHub",
      skills_kicker: "SKILLS & STACK",
      skill_cat1: "Backend & Web",
      skill_cat2: "Jaringan Komputer",
      skill_cat3: "Manajerial & Tim",
      hr_kicker: "UNTUK REKRUTER & HRD",
      hr_heading: "Mengapa Bekerja Bersama Saya",
      hr_intro:
        "Gambaran singkat mengenai etos kerja, daya adaptasi, dan kesiapan saya berkontribusi langsung di tim engineering maupun infrastruktur IT.",
      val1_title: "Systems Thinker",
      val1_desc: "Menghubungkan kode, basis data, dan lapisan jaringan.",
      val2_title: "Kepemimpinan Teruji",
      val2_desc: "Memimpin 15+ panitia pemilu & mengaudit 10+ proker.",
      val3_title: "Fokus & Disiplin",
      val3_desc: "Menjaga IPK 3.64 di tengah kesibukan organisasi.",
      val4_title: "Komunikasi Jelas",
      val4_desc: "Pelaporan evaluasi terstruktur & koordinasi lintas tim.",
      faq1_q: "Posisi apa yang saya tuju saat ini dan kapan saya siap bergabung?",
      faq1_a:
        "Saya terbuka untuk posisi magang (internship) maupun entry-level di bidang Backend Developer, Web Developer, atau IT/Network Support di Jakarta atau hybrid—siap berkontribusi langsung sembari menyelesaikan studi tingkat akhir.",
      faq2_q: "Bagaimana latar belakang Electrical Avionics memperkuat kemampuan IT & Backend saya?",
      faq2_a:
        "Latar belakang Electrical Avionics di SMKN 29 Jakarta melatih saya membaca skematik kompleks, mengikuti standar prosedur dengan teliti, serta melacak gangguan sistem langkah demi langkah—kebiasaan yang sangat membantu saat debugging backend dan troubleshooting jaringan.",
      faq3_q: "Bagaimana saya menjaga IPK 3.64 sambil memimpin 15+ anggota panitia?",
      faq3_a:
        "Dengan pembagian peran yang jelas, pelacakan tenggat waktu, dan manajemen jadwal yang ketat. Sebagai Ketua Pelaksana Pemilu Raya 2026 dan staf Divisi Pengawasan DPM, saya terbiasa memakai checklist terukur sehingga target kuliah dan organisasi sama-sama tuntas.",
      faq4_q: "Bagaimana pendekatan saya saat mempelajari codebase atau teknologi baru?",
      faq4_a:
        "Saya memetakan alur data terlebih dahulu (request, logika controller/service, skema database, serta jalur jaringannya), membaca dokumentasi resmi, lalu membuat purwarupa kecil sebelum mengintegrasikan perubahan dengan Git.",
      contact_kicker: "GET IN TOUCH",
      sec_contact: "Kontak",
      contact_intro: "Terbuka untuk diskusi teknis, kolaborasi proyek web/jaringan, dan peluang magang.",
      btn_copy: "Salin",
      form_title: "Kirim Pesan",
      form_note: "Langsung masuk ke alvianfathan6305@gmail.com · Dibalas maksimal 24 jam",
      form_name: "Nama Lengkap",
      form_email: "Alamat Email",
      form_subject: "Subjek Keperluan",
      form_msg: "Pesan",
      form_submit: "Kirim Pesan",
      ph_name: "Masukkan nama atau instansi Anda",
      ph_email: "nama@perusahaan.com",
      ph_subject: "Magang / Kolaborasi Proyek",
      ph_msg: "Tuliskan detail keperluan atau pesan Anda..."
    },
    en: {
      skip_content: "Skip to main content",
      nav_home: "Home",
      nav_about: "About",
      nav_org: "Leadership",
      nav_projects: "Portfolio",
      nav_contact: "Contact",
      hero_title: "I'm Alvian, a<br />Backend Developer",
      hero_lead:
        "Informatics Engineering undergraduate at Universitas Mercu Buana (GPA 3.64) specializing in Laravel & Node.js web apps, SQL databases, and computer networking.",
      btn_cv: "DOWNLOAD CV",
      side_about_kicker: "ABOUT ME",
      side_about_text:
        "Informatics Engineering student · Jakarta. Experienced in structured web systems and student governance at DPM & BEM Fasilkom.",
      side_about_cta: "LEARN MORE <span>→</span>",
      side_work_kicker: "MY WORK",
      side_work_text:
        "Laravel & Node.js backend architecture, relational MySQL databases, and multi-segment TCP/IP network simulations.",
      side_work_cta: "BROWSE PORTFOLIO <span>→</span>",
      side_follow_kicker: "FOLLOW ME",
      about_kicker: "ABOUT ME",
      about_headline: "Combining backend engineering, network infrastructure, and team leadership.",
      about_desc:
        "As an Informatics Engineering student at Universitas Mercu Buana, I focus on clean server-side architecture and reliable networks—honed through academic projects and faculty leadership at BEM & DPM Fasilkom.",
      stat_gpa: "Cumulative GPA (4.00)",
      stat_team: "Committee Members Led",
      stat_prog: "Work Programs Audited",
      stat_event: "Participants Supported",
      ribbon_label: "CORE STACK",
      pillars_kicker: "WHAT I BRING",
      pil1_title: "Backend & API Architecture",
      pil1_desc:
        "Designing clean MVC server logic in Laravel and asynchronous JSON REST endpoints in Node.js with input validation and auth middleware.",
      pil2_title: "Database & Data Integrity",
      pil2_desc:
        "Structuring normalized MySQL relational schemas, foreign-key constraints, and efficient SQL queries for reliable data reporting.",
      pil3_title: "Network & Systems Thinking",
      pil3_desc:
        "Configuring IPv4 subnetting, LAN/WAN routing, DNS & DHCP services, and isolating connectivity issues across network layers.",
      edu_kicker: "EDUCATION",
      edu_degree: "B.Sc. in Informatics Engineering",
      edu_period: "Sep 2023 – Sep 2027",
      edu_pt1: "Dynamic web apps (Laravel, Node.js, MySQL)",
      edu_pt2: "Multi-segment LAN/WAN, DNS & DHCP",
      edu_pt3: "Active in DPM & BEM Fasilkom",
      smk_major: "Electrical Avionics Department",
      smk_pt1: "Aircraft electrical schematics & avionics instruments",
      smk_pt2: "Hardware diagnostics & systematic troubleshooting",
      smp_desc: "Junior High School · South Jakarta",
      org_kicker: "LEADERSHIP & ORGANIZATIONS",
      sec_org: "Leadership Track",
      org_hint: "Progression from program execution in BEM to regulatory supervision and election leadership in DPM.",
      dpm_date: "Sep 2025 – Sep 2026",
      dpm_role: "Staff of Supervision Division & Chairperson of 2026 General Election Committee",
      dpm_impact_label: "Key Impact:",
      dpm_impact_text:
        "Led 15+ committee members for the 2026 Student General Election while auditing regulatory compliance across 10+ faculty org programs.",
      dpm_pt1: "Monitored and evaluated 10+ student organization work programs.",
      dpm_pt2: "Supervised 10+ campus activities and delivered evaluation recommendations.",
      dpm_pt3: "Directed end-to-end planning and live execution of the 2026 student election.",
      bem_role: "Staff of Student Interests and Talents Department",
      bem_impact_label: "Key Impact:",
      bem_impact_text:
        "Coordinated 5+ student talent programs and supported Highschoolfest 2024 operations for 200+ participants.",
      bem_pt1: "Coordinated 5+ student activities for interests, talents, and creativity.",
      bem_pt2: "Media partner & field operations volunteer for Highschoolfest 2024 (200+ attendees).",
      bem_pt3: "Collaborated across 10+ committee members and student org representatives.",
      proj_kicker: "PORTFOLIO & CASE STUDIES",
      sec_projects: "Case Studies & Code",
      filter_all: "All",
      btn_case_open: "Architecture",
      btn_case_close: "Close",
      proj1_title: "Information & Data System (MVC)",
      proj1_desc:
        "Centralized data management web app with layered authentication, server validation, and normalized MySQL schemas.",
      proj1_sol:
        "Laravel Controller & Eloquent ORM separation, auth middleware, and MySQL normalization for referential integrity.",
      proj2_title: "Multi-Segment LAN/WAN Topology",
      proj2_desc:
        "IPv4 subnetting simulation, inter-segment routing, and automated DNS & DHCP services for reliable connectivity.",
      proj2_sol:
        "IPv4 subnet allocation per segment, LAN/WAN routing, centralized DHCP pools, and end-to-end packet verification.",
      proj3_title: "Node.js API & Static Portfolio",
      proj3_desc:
        "Lightweight Node.js RESTful endpoints with JSON responses paired with a fast, framework-free portfolio.",
      proj3_sol:
        "Modular plain HTML/CSS/JS, live GitHub REST API sync (async/await), and automated Netlify CI/CD.",
      gh_heading: "GitHub Repository Sync",
      skills_kicker: "SKILLS & STACK",
      skill_cat1: "Backend & Web",
      skill_cat2: "Computer Networking",
      skill_cat3: "Leadership & Team",
      hr_kicker: "FOR RECRUITERS & HR",
      hr_heading: "Why Work With Me",
      hr_intro:
        "A snapshot of my work ethic, adaptability, and readiness to contribute immediately to engineering and IT infrastructure teams.",
      val1_title: "Systems Thinker",
      val1_desc: "Connects code, database, and network layers.",
      val2_title: "Proven Leadership",
      val2_desc: "Led 15+ election staff & audited 10+ programs.",
      val3_title: "Disciplined Focus",
      val3_desc: "Sustained 3.64 GPA alongside active org roles.",
      val4_title: "Clear Communicator",
      val4_desc: "Structured evaluation & cross-team alignment.",
      faq1_q: "What roles am I currently targeting and when am I available?",
      faq1_a:
        "I am open to Backend Developer, Web Developer, or IT/Network Support internships and entry-level roles in Jakarta or hybrid setups—ready to contribute immediately while completing my final academic year.",
      faq2_q: "How does my Electrical Avionics background strengthen my IT & Backend work?",
      faq2_a:
        "Studying Electrical Avionics at SMKN 29 Jakarta trained me to read complex schematics, follow strict safety checklists, and isolate hardware faults step by step—habits that translate directly into clean backend debugging and network troubleshooting.",
      faq3_q: "How did I balance a 3.64 GPA with leading 15+ committee members?",
      faq3_a:
        "Through clear delegation, milestone tracking, and strict time-blocking. As Chairperson of the 2026 Faculty General Election Committee and Supervision staff at DPM, I relied on structured checklists and transparent communication so both academic and organizational targets stayed on schedule.",
      faq4_q: "How do I approach learning a new codebase or technology stack?",
      faq4_a:
        "I start by mapping the data flow (request, controller/service logic, database schema, and network path), reading official documentation, and building small isolated prototypes before integrating changes cleanly with Git.",
      contact_kicker: "GET IN TOUCH",
      sec_contact: "Contact",
      contact_intro: "Open to technical discussions, web/networking project collaborations, and internship opportunities.",
      btn_copy: "Copy",
      form_title: "Send a Message",
      form_note: "Direct to alvianfathan6305@gmail.com · Typically replies within 24 hours",
      form_name: "Full Name",
      form_email: "Email Address",
      form_subject: "Subject",
      form_msg: "Message",
      form_submit: "Send Message",
      ph_name: "Your name or organization",
      ph_email: "name@company.com",
      ph_subject: "Internship / Project Collaboration",
      ph_msg: "Write your message or project details..."
    }
  };

  const skillDescriptions = {
    Laravel: {
      id: "Pengembangan aplikasi web skala menengah menggunakan pola arsitektur MVC, Eloquent ORM, autentikasi & middleware, serta manajemen migrasi basis data MySQL.",
      en: "Building structured web applications using Laravel MVC architecture, Eloquent ORM, middleware authentication, and MySQL schema migrations."
    },
    "Node.js": {
      id: "Membangun layanan backend asinkron dan RESTful API menggunakan runtime Node.js dengan pengelolaan rute serta respons JSON terstandarisasi.",
      en: "Building asynchronous backend services and lightweight RESTful APIs in Node.js with clean routing and standardized JSON payloads."
    },
    MySQL: {
      id: "Perancangan skema tabel relasional, normalisasi data, foreign key, serta optimasi struktur penyimpanan data transaksional.",
      en: "Relational table schema design, data normalization, foreign-key constraints, and structured transactional storage."
    },
    SQL: {
      id: "Penulisan kueri terstruktur (JOIN multi-tabel, agregasi, pengelompokan, dan filtering) untuk kebutuhan fitur maupun pelaporan aplikasi.",
      en: "Writing structured relational queries (multi-table JOINs, aggregations, filtering) for application features and data reporting."
    },
    "HTML5 & CSS3": {
      id: "Penyusunan markup semantik aksesibel dan sistem desain responsif modern berbasis CSS Grid, Flexbox, dan Custom Properties.",
      en: "Semantic, accessible markup paired with responsive CSS Grid, Flexbox, and custom design-token architectures."
    },
    JavaScript: {
      id: "Pengelolaan state antarmuka berbasis DOM, konsumsi REST API secara asinkron (Fetch/async-await), dan interaksi UI ringan tanpa library berat.",
      en: "Clean DOM state management, asynchronous REST API consumption (Fetch/async-await), and responsive vanilla ES6+ UI logic."
    },
    Git: {
      id: "Kontrol versi kode sumber, manajemen branch di GitHub, dan integrasi pipeline deployment otomatis ke Netlify.",
      en: "Source code version control, collaborative GitHub repository management, and automated Netlify CI/CD deployments."
    },
    "TCP/IP": {
      id: "Pemahaman mendalam mengenai model OSI/TCP-IP, pengalamatan IPv4, perhitungan subnetting, dan alur transmisi paket data.",
      en: "Strong command of OSI/TCP-IP layers, IPv4 addressing, subnetting calculations, and packet transmission flows."
    },
    "LAN / WAN": {
      id: "Perancangan topologi jaringan lokal maupun antar-segmen serta konfigurasi perangkat switching dan routing dasar.",
      en: "Designing local and wide-area segmented topologies alongside foundational switching and router configurations."
    },
    DNS: {
      id: "Konfigurasi sistem resolusi nama domain ke alamat IP serta pemecahan masalah konektivitas berbasis nama host.",
      en: "Configuring domain-to-IP name resolution records and diagnosing hostname-level connectivity issues."
    },
    DHCP: {
      id: "Otomatisasi distribusi alamat IP dinamis, subnet mask, default gateway, dan parameter DNS pada perangkat klien.",
      en: "Automating dynamic IP pool allocation, subnet masks, default gateways, and lease parameters across client segments."
    },
    Troubleshooting: {
      id: "Isolasi gangguan konektivitas jaringan secara sistematis menggunakan ping, traceroute, pemeriksaan tabel routing, dan verifikasi konfigurasi.",
      en: "Methodical fault isolation using ping, traceroute, interface checks, and routing table verification."
    },
    Leadership: {
      id: "Memimpin tim panitia Pemilu Raya (15+ anggota) dengan pembagian tugas, alur kerja, dan target waktu yang terukur.",
      en: "Led the 2026 Student General Election committee (15+ members) with structured task delegation and milestone tracking."
    },
    Teamwork: {
      id: "Kolaborasi efektif lintas divisi bersama rekan kepanitiaan, pengurus BEM, DPM, dan perwakilan himpunan mahasiswa.",
      en: "Cross-functional collaboration across faculty committees, BEM executives, DPM supervisors, and student representatives."
    },
    Communication: {
      id: "Menyampaikan laporan pengawasan program kerja secara objektif di DPM serta menjalin koordinasi bersama mitra eksternal.",
      en: "Delivering clear supervisory evaluation reports at DPM and coordinating effectively with external partners."
    },
    "Problem Solving": {
      id: "Analisis akar masalah secara sistematis baik saat men-debug kode/konfigurasi jaringan maupun kendala operasional di lapangan.",
      en: "Systematic root-cause analysis across backend/network debugging and live event operational challenges."
    },
    "Time Management": {
      id: "Menjaga performa akademik (IPK 3.64) tetap konsisten sembari menjalankan amanah pengawasan organisasi dan kepanitiaan.",
      en: "Maintaining a 3.64 GPA in Informatics Engineering alongside active supervisory and committee leadership roles."
    },
    "Event Management": {
      id: "Merancang konsep teknis, alur registrasi, dan koordinasi operasional acara kemahasiswaan berskala 200+ peserta.",
      en: "End-to-end technical rundown planning and on-site event execution serving 200+ participants."
    }
  };

  const htmlEl = document.documentElement;
  let currentLang = localStorage.getItem("alvian_lang_v2") || "en";
  let activeSkill = "Laravel";

  // 0. Dark / Light Theme Toggle
  const themeToggle = document.getElementById("themeToggle");
  const iconSun = document.getElementById("iconSun");
  const iconMoon = document.getElementById("iconMoon");
  const savedTheme = localStorage.getItem("alvian_theme_v1");
  const prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
  let currentTheme = savedTheme || (prefersLight ? "light" : "dark");

  function applyTheme(theme) {
    currentTheme = theme;
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("alvian_theme_v1", theme);
    if (iconSun && iconMoon) {
      iconSun.style.display = theme === "light" ? "none" : "block";
      iconMoon.style.display = theme === "light" ? "block" : "none";
    }
    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "light" ? "Switch to Dark Theme" : "Switch to Light Theme"
      );
    }
  }
  applyTheme(currentTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });
  }

  // 1. Case Study Architecture Drawers
  function updateCaseButtonsLanguage() {
    const dict = translations[currentLang];
    document.querySelectorAll(".case-toggle").forEach((btn) => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      const span = btn.querySelector("span");
      if (span) {
        span.textContent = expanded ? dict.btn_case_close : dict.btn_case_open;
      }
    });
  }

  document.querySelectorAll(".case-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextState = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(nextState));
      const card = btn.closest(".work-item");
      const details = card ? card.querySelector(".case-details") : null;
      if (details) details.hidden = !nextState;
      updateCaseButtonsLanguage();
    });
  });

  // 2b. Recruiter FAQ Accordion
  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const expanded = trigger.getAttribute("aria-expanded") === "true";
      const next = !expanded;
      trigger.setAttribute("aria-expanded", String(next));
      const body = trigger.nextElementSibling;
      if (body) body.hidden = !next;
    });
  });

  // 3. Stitch Skill Inspector Pills
  const skillDetailBox = document.getElementById("skillDetailBox");
  const skillDetailName = document.getElementById("skillDetailName");
  const skillDetailCat = document.getElementById("skillDetailCat");
  const skillDetailDesc = document.getElementById("skillDetailDesc");
  const skillPills = document.querySelectorAll(".skill-pill");

  function renderSkillDetail(skillKey, catLabel) {
    activeSkill = skillKey;
    const info = skillDescriptions[skillKey];
    if (!info || !skillDetailName || !skillDetailDesc) return;
    skillDetailBox.style.opacity = "0.45";
    setTimeout(() => {
      skillDetailName.textContent = skillKey;
      if (skillDetailCat && catLabel) skillDetailCat.textContent = catLabel;
      skillDetailDesc.textContent = info[currentLang] || info.id;
      skillDetailBox.style.opacity = "1";
    }, 90);
  }

  skillPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      skillPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      renderSkillDetail(pill.getAttribute("data-skill"), pill.getAttribute("data-cat"));
    });
  });

  // 4. Language Toggle
  const langToggle = document.getElementById("langToggle");
  const langLabel = document.getElementById("langLabel");

  function applyLanguage(lang) {
    currentLang = lang;
    htmlEl.setAttribute("lang", lang);
    langLabel.textContent = lang.toUpperCase();
    localStorage.setItem("alvian_lang_v2", lang);

    const dict = translations[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.innerHTML = dict[key];
    });

    if (skillDescriptions[activeSkill] && skillDetailDesc) {
      skillDetailDesc.textContent = skillDescriptions[activeSkill][lang];
    }

    const nameInput = document.getElementById("senderName");
    const emailInput = document.getElementById("senderEmail");
    const subjectInput = document.getElementById("senderSubject");
    const msgInput = document.getElementById("senderMessage");
    if (nameInput) nameInput.placeholder = dict.ph_name;
    if (emailInput) emailInput.placeholder = dict.ph_email;
    if (subjectInput) subjectInput.placeholder = dict.ph_subject;
    if (msgInput) msgInput.placeholder = dict.ph_msg;

    updateCaseButtonsLanguage();
  }
  applyLanguage(currentLang);

  langToggle.addEventListener("click", () => {
    applyLanguage(currentLang === "id" ? "en" : "id");
  });

  // 5. Mobile Menu, Reading Progress & Active Nav Spy
  const menuToggle = document.getElementById("menuToggle");
  const iconMenu = document.getElementById("iconMenu");
  const iconClose = document.getElementById("iconClose");
  const navLinks = document.getElementById("navLinks");
  const navShell = navLinks.closest(".nav-shell");
  const scrollBar = document.getElementById("scrollBar");
  const sections = document.querySelectorAll("main section[id]");

  function setMenuOpen(isOpen) {
    if (navShell) navShell.classList.toggle("mobile-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    if (iconMenu && iconClose) {
      iconMenu.style.display = isOpen ? "none" : "block";
      iconClose.style.display = isOpen ? "block" : "none";
    }
  }

  menuToggle.addEventListener("click", () => {
    setMenuOpen(!navShell.classList.contains("mobile-open"));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("click", (e) => {
    if (
      navShell &&
      navShell.classList.contains("mobile-open") &&
      !navShell.contains(e.target) &&
      !menuToggle.contains(e.target)
    ) {
      setMenuOpen(false);
    }
  });

  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollBar) {
        scrollBar.style.width = docHeight > 0 ? `${(scrollTop / docHeight) * 100}%` : "0%";
      }

      let activeId = "home";
      sections.forEach((sec) => {
        if (scrollTop >= sec.offsetTop - 160) {
          activeId = sec.id;
        }
      });
      navLinks.querySelectorAll("a").forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`);
      });
    },
    { passive: true }
  );

  // 6. Scroll Reveal & Metric Counter Animation
  const revealEls = document.querySelectorAll(".reveal");
  let countersAnimated = false;

  function runCounters() {
    if (countersAnimated) return;
    countersAnimated = true;
    document.querySelectorAll(".metric-big").forEach((el) => {
      const target = parseFloat(el.getAttribute("data-count"));
      const decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
      const suffix = el.getAttribute("data-suffix") || "";
      const duration = 1100;
      const start = performance.now();

      function step(now) {
        const t = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            if (entry.target.classList.contains("about-top-grid")) {
              runCounters();
            }
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // 7. Case Study Category Filter
  const filterTabs = document.querySelectorAll(".filter-tab");
  const workItems = document.querySelectorAll(".work-item");

  filterTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      filterTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const filter = tab.getAttribute("data-filter");

      workItems.forEach((item) => {
        const show = filter === "all" || item.getAttribute("data-category") === filter;
        item.style.display = show ? "block" : "none";
      });
    });
  });

  // 8. One-Click Copy Email
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyBtnLabel = document.getElementById("copyBtnLabel");
  if (copyEmailBtn && copyBtnLabel) {
    const iconCopy = copyEmailBtn.querySelector(".icon-copy");
    const iconCheck = copyEmailBtn.querySelector(".icon-check");
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("alvianfathan6305@gmail.com");
        copyEmailBtn.classList.add("copied");
        if (iconCopy) iconCopy.style.display = "none";
        if (iconCheck) iconCheck.style.display = "block";
        copyBtnLabel.textContent = currentLang === "id" ? "Tersalin" : "Copied";
        setTimeout(() => {
          copyEmailBtn.classList.remove("copied");
          if (iconCopy) iconCopy.style.display = "block";
          if (iconCheck) iconCheck.style.display = "none";
          copyBtnLabel.textContent = translations[currentLang].btn_copy;
        }, 2000);
      } catch {
        window.location.href = "mailto:alvianfathan6305@gmail.com";
      }
    });
  }

  // 9. Live GitHub Repositories Sync
  const githubGrid = document.getElementById("githubReposGrid");

  async function loadGitHubRepos() {
    try {
      const res = await fetch("https://api.github.com/users/AlvianFathan6305/repos?sort=updated&per_page=6");
      if (!res.ok) throw new Error("Request failed");
      const repos = await res.json();

      if (!Array.isArray(repos) || repos.length === 0) {
        githubGrid.innerHTML = `
          <a href="https://github.com/AlvianFathan6305" target="_blank" rel="noopener noreferrer" class="repo-row">
            <div class="min-w-0">
              <div class="repo-title">AlvianFathan6305</div>
              <div class="repo-desc">Lihat repositori kode sumber langsung di profil GitHub.</div>
            </div>
            <span class="repo-lang">GitHub ↗</span>
          </a>
        `;
        return;
      }

      githubGrid.innerHTML = "";
      repos.forEach((repo) => {
        const row = document.createElement("a");
        row.href = repo.html_url;
        row.target = "_blank";
        row.rel = "noopener noreferrer";
        row.className = "repo-row";

        const infoWrap = document.createElement("div");
        infoWrap.className = "min-w-0";

        const titleEl = document.createElement("div");
        titleEl.className = "repo-title";
        titleEl.textContent = repo.name || "Repository";
        infoWrap.appendChild(titleEl);

        if (repo.description) {
          const descEl = document.createElement("div");
          descEl.className = "repo-desc";
          descEl.textContent = repo.description;
          infoWrap.appendChild(descEl);
        }

        const langEl = document.createElement("span");
        langEl.className = "repo-lang";
        langEl.textContent = `${repo.language || "Repository"} ↗`;

        row.appendChild(infoWrap);
        row.appendChild(langEl);
        githubGrid.appendChild(row);
      });
    } catch {
      githubGrid.innerHTML = `
        <a href="https://github.com/AlvianFathan6305" target="_blank" rel="noopener noreferrer" class="repo-row">
          <div class="min-w-0">
            <div class="repo-title">github.com/AlvianFathan6305</div>
            <div class="repo-desc">Buka halaman profil GitHub untuk melihat repositori terbaru.</div>
          </div>
          <span class="repo-lang">Buka ↗</span>
        </a>
      `;
    }
  }
  loadGitHubRepos();

  // 10. Contact Form (FormSubmit + Netlify Forms Backup)
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById("sendSubmitBtn");
    const sendBtnLabel = document.getElementById("sendBtnLabel");
    const originalBtnText = sendBtnLabel ? sendBtnLabel.textContent : "";
    if (submitBtn) submitBtn.disabled = true;
    if (sendBtnLabel) sendBtnLabel.textContent = currentLang === "id" ? "Mengirim..." : "Sending...";
    formStatus.classList.remove("is-sent");
    formStatus.textContent = "";

    const formData = new FormData(contactForm);
    const name = formData.get("name");
    const email = formData.get("email");
    const subject = formData.get("subject");
    const message = formData.get("message");

    try {
      if (window.location.hostname.endsWith("netlify.app") || window.location.protocol.startsWith("http")) {
        fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(formData).toString()
        }).catch(() => { });
      }

      const res = await fetch("https://formsubmit.co/ajax/alvianfathan6305@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          Nama: name,
          Email: email,
          _replyto: email,
          _subject: `[Portfolio Alvianfathan] ${subject}`,
          Pesan: message,
          _template: "table"
        })
      });

      if (!res.ok) throw new Error("Email endpoint unavailable");

      formStatus.classList.add("is-sent");
      formStatus.textContent =
        currentLang === "id"
          ? "Pesan berhasil dikirim ke alvianfathan6305@gmail.com."
          : "Message sent directly to alvianfathan6305@gmail.com.";
      contactForm.reset();
    } catch {
      const mailto = `mailto:alvianfathan6305@gmail.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\n${message}`)}`;
      window.location.href = mailto;
      formStatus.classList.add("is-sent");
      formStatus.textContent =
        currentLang === "id"
          ? "Membuka aplikasi email menuju alvianfathan6305@gmail.com..."
          : "Opening email client to alvianfathan6305@gmail.com...";
    } finally {
      if (submitBtn) submitBtn.disabled = false;
      if (sendBtnLabel) sendBtnLabel.textContent = originalBtnText;
    }
  });

  // 11. Subtle Cursor Ambient Illumination
  if (window.matchMedia("(pointer: fine)").matches) {
    let rafPending = false;
    window.addEventListener(
      "mousemove",
      (e) => {
        if (rafPending) return;
        rafPending = true;
        requestAnimationFrame(() => {
          htmlEl.style.setProperty("--cursor-x", `${e.clientX}px`);
          htmlEl.style.setProperty("--cursor-y", `${e.clientY}px`);
          rafPending = false;
        });
      },
      { passive: true }
    );
  }

  document.getElementById("currentYear").textContent = new Date().getFullYear();
})();
