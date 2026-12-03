(() => {
  "use strict";

  const translations = {
    id: {
      nav_focus: "Fokus",
      nav_about: "Pendidikan",
      nav_org: "Organisasi",
      nav_projects: "Studi Kasus",
      nav_skills: "Keahlian",
      nav_contact: "Kontak",
      nav_cv: "CV (PDF)",
      hero_status: "Terbuka untuk Magang & Posisi Entry-Level · Jakarta",
      hero_role: "Backend Web Development & Computer Networking",
      hero_lead:
        "Mahasiswa tingkat akhir Teknik Informatika di <em>Universitas Mercu Buana</em> (IPK 3.64/4.00) yang berfokus pada perancangan arsitektur backend menggunakan Laravel & Node.js, manajemen basis data SQL, serta infrastruktur jaringan TCP/IP yang andal dan terukur.",
      btn_explore: "Lihat Studi Kasus Teknis",
      btn_cv: "Unduh CV",
      stat_gpa: "IPK Kumulatif Skala 4.00",
      stat_team: "Panitia Pemilu Raya Dipimpin",
      stat_prog: "Program Kerja Diaudit & Diawasi",
      stat_event: "Peserta Event Terkelola",
      sec_focus: "Tiga Pilar Kompetensi",
      p1_title: "Rekayasa Backend & Database",
      p1_desc:
        "Perancangan arsitektur server-side berbasis MVC, pembuatan RESTful API yang terstruktur, serta optimasi skema relasional SQL untuk integritas dan kecepatan akses data.",
      p2_title: "Infrastruktur & Diagnostik Jaringan",
      p2_desc:
        "Desain topologi multi-segmen LAN/WAN, subnetting IPv4, serta konfigurasi layanan inti jaringan termasuk DNS, DHCP, dan routing untuk konektivitas yang stabil.",
      p3_title: "Tata Kelola & Kepemimpinan Tim",
      p3_desc:
        "Pengalaman memimpin tim lintas divisi, mengaudit kepatuhan program kerja organisasi, serta mengelola operasional acara skala besar secara sistematis.",
      sec_about: "Pendidikan & Latar Belakang",
      edu_hint: "Fondasi akademik teknik informatika dan rekayasa perangkat keras aviasi.",
      edu_degree: "S1 Teknik Informatika · IPK 3.64 / 4.00",
      edu_period: "Sep 2023 – Sep 2027 (Target)",
      edu_pt1: "Merancang aplikasi web berbasis pola arsitektur MVC dan pengelolaan basis data relasional MySQL.",
      edu_pt2: "Mengimplementasikan simulasi topologi jaringan multi-segmen serta konfigurasi layanan DNS dan DHCP.",
      edu_pt3: "Aktif dalam lembaga legislatif (DPM) dan eksekutif (BEM) mahasiswa Fakultas Ilmu Komputer.",
      smk_major: "Jurusan Electrical Avionics",
      smk_pt1: "Mempelajari pembacaan skematik kelistrikan aviasi dan standar keselamatan sistem instrumen pesawat.",
      smk_pt2: "Melakukan diagnostik perangkat keras, kalibrasi rangkaian elektronik, dan troubleshooting sistematis.",
      smp_desc: "Pendidikan Menengah Pertama · Jakarta Selatan",
      sec_org: "Riwayat Organisasi",
      org_hint: "Kepemimpinan, pengawasan tata kelola, dan eksekusi operasional.",
      dpm_date: "Sep 2025 – Sep 2026",
      dpm_role: "Staff of Supervision Division & Ketua Pelaksana Pemilu Raya 2026",
      dpm_impact_label: "Pencapaian Utama",
      dpm_impact_text:
        "Memimpin 15+ anggota panitia Pemilu Raya Fakultas Ilmu Komputer 2026 serta mengaudit dan mengawasi 10+ program kerja organisasi kemahasiswaan agar berjalan sesuai konstitusi.",
      dpm_pt1:
        "Memantau dan mengevaluasi ketercapaian 10+ program kerja organisasi mahasiswa terhadap standar regulasi yang telah ditetapkan.",
      dpm_pt2:
        "Melakukan supervisi langsung pada 10+ aktivitas kemahasiswaan dan menyusun rekomendasi perbaikan berbasis evaluasi lapangan.",
      dpm_pt3:
        "Bertanggung jawab penuh atas perencanaan alur, pembagian tugas 15+ panitia, serta kelancaran Pemilihan Umum Raya 2026.",
      bem_role: "Staff of Student Interests and Talents Department",
      bem_impact_label: "Pencapaian Utama",
      bem_impact_text:
        "Mengkoordinasikan 5+ kegiatan pengembangan minat dan bakat mahasiswa serta mengelola operasional Highschoolfest 2024 yang dihadiri oleh 200+ peserta.",
      bem_pt1:
        "Merancang dan mengkoordinasikan 5+ kegiatan kemahasiswaan di bidang penyaluran minat, bakat, dan kreativitas mahasiswa.",
      bem_pt2:
        "Menjalin kolaborasi media partner bersama Highschoolfest 2024 dan terjun langsung dalam tim operasional lapangan bagi 200+ peserta.",
      bem_pt3:
        "Berkoordinasi aktif dengan 10+ rekan kepanitiaan lintas divisi dan perwakilan himpunan mahasiswa agar agenda berjalan tepat waktu.",
      sec_projects: "Studi Kasus & Kode",
      proj_hint: "Implementasi arsitektur backend, jaringan, dan repositori terbuka.",
      filter_all: "Semua",
      btn_case_open: "Arsitektur",
      btn_case_close: "Tutup",
      case_prob_label: "Permasalahan",
      case_sol_label: "Pendekatan & Logika Teknis",
      proj1_title: "Sistem Informasi & Manajemen Data Berbasis Web (MVC)",
      proj1_desc:
        "Pengembangan aplikasi pengelolaan data terpusat dengan autentikasi berlapis, validasi input sisi server, dan relasi tabel MySQL yang terstruktur.",
      proj1_prob:
        "Pengelolaan data operasional secara manual rentan terhadap duplikasi entri, inkonsistensi relasi antar tabel, serta lambatnya proses pelacakan riwayat transaksi.",
      proj1_sol:
        "Menerapkan pemisahan logika bisnis pada Controller dan Eloquent ORM di Laravel, validasi request berlapis, serta normalisasi skema MySQL untuk menjaga integritas referensial.",
      proj2_title: "Perancangan Topologi Multi-Segmen LAN/WAN & Layanan Inti",
      proj2_desc:
        "Simulasi dan konfigurasi subnetting IPv4, routing antar segmen, serta penyediaan layanan DNS dan DHCP otomatis untuk efisiensi alokasi alamat jaringan.",
      proj2_sol:
        "Menghitung alokasi blok IPv4 sesuai kapasitas tiap segmen, menghubungkan antar-jaringan melalui perutean LAN/WAN, serta memvalidasi jalur paket end-to-end.",
      proj3_title: "Layanan API Node.js & Web Portfolio Statis Berperforma Tinggi",
      proj3_desc:
        "Pengembangan endpoint RESTful ringan berbasis Node.js dengan respons JSON terstandarisasi serta antarmuka statis tanpa ketergantungan library berat.",
      proj3_sol:
        "Menggunakan HTML/CSS/JS modular murni, menarik metadata repositori dinamis lewat GitHub REST API (async/await), dan terhubung ke CI/CD otomatis Netlify.",
      gh_heading: "Sinkronisasi Repositori GitHub",
      sec_skills: "Peta Keahlian",
      skill_hint: "Klik pada setiap keahlian untuk melihat detail implementasi.",
      inspector_label: "Inspektor Keahlian",
      skill_cat1: "Backend & Web",
      skill_cat2: "Jaringan Komputer",
      skill_cat3: "Manajerial & Tim",
      sec_contact: "Kontak",
      contact_heading: "Direktori Kontak",
      contact_intro: "Terbuka untuk diskusi teknis, kolaborasi proyek, dan peluang magang.",
      btn_copy: "Salin",
      form_title: "Kirim Pesan",
      form_name: "Nama Lengkap",
      form_email: "Alamat Email",
      form_subject: "Subjek Keperluan",
      form_msg: "Pesan",
      form_submit: "Kirim Pesan"
    },
    en: {
      nav_focus: "Focus",
      nav_about: "Education",
      nav_org: "Leadership",
      nav_projects: "Case Studies",
      nav_skills: "Skills",
      nav_contact: "Contact",
      nav_cv: "CV (PDF)",
      hero_status: "Open to Internships & Entry-Level Roles · Jakarta",
      hero_role: "Backend Web Development & Computer Networking",
      hero_lead:
        "Senior-year Informatics Engineering student at <em>Universitas Mercu Buana</em> (GPA 3.64/4.00) focusing on MVC backend architecture with Laravel & Node.js, relational SQL database design, and reliable TCP/IP network infrastructure.",
      btn_explore: "View Technical Case Studies",
      btn_cv: "Download CV",
      stat_gpa: "Cumulative GPA (4.00 Scale)",
      stat_team: "Election Committee Members Led",
      stat_prog: "Org Work Programs Audited",
      stat_event: "Event Participants Supported",
      sec_focus: "Core Engineering Pillars",
      p1_title: "Backend & Database Engineering",
      p1_desc:
        "Designing MVC server-side architectures, structured RESTful APIs, and normalized SQL relational schemas for data integrity and fast query execution.",
      p2_title: "Network Infrastructure & Diagnostics",
      p2_desc:
        "Designing multi-segment LAN/WAN topologies, IPv4 subnetting, and core network services including DNS, DHCP, and inter-segment routing.",
      p3_title: "Governance & Team Leadership",
      p3_desc:
        "Leading cross-functional student committees, auditing organizational compliance, and coordinating large-scale faculty event operations.",
      sec_about: "Education & Background",
      edu_hint: "Academic foundation across informatics engineering and aviation electronics.",
      edu_degree: "Bachelor of Informatics Engineering (S1) · GPA 3.64 / 4.00",
      edu_period: "Sep 2023 – Sep 2027 (Expected)",
      edu_pt1: "Designed MVC web applications integrated with normalized MySQL relational databases.",
      edu_pt2: "Implemented multi-segment network topology simulations along with DNS and DHCP service configurations.",
      edu_pt3: "Actively served in both legislative (DPM) and executive (BEM) student bodies at the Faculty of Computer Science.",
      smk_major: "Electrical Avionics Department",
      smk_pt1: "Studied aircraft electrical schematics and safety standards across avionic instrument systems.",
      smk_pt2: "Performed hardware diagnostics, electronic circuit calibration, and systematic fault troubleshooting.",
      smp_desc: "Junior High School · South Jakarta",
      sec_org: "Leadership Track",
      org_hint: "Leadership, regulatory supervision, and operational execution.",
      dpm_date: "Sep 2025 – Sep 2026",
      dpm_role: "Staff of Supervision Division & Chairperson of 2026 General Election Committee",
      dpm_impact_label: "Key Impact",
      dpm_impact_text:
        "Led 15+ committee members for the 2026 Faculty General Election while auditing and supervising 10+ student organization work programs for regulatory compliance.",
      dpm_pt1:
        "Monitored and evaluated 10+ student organization work programs against established governance regulations.",
      dpm_pt2:
        "Supervised 10+ student activities directly and delivered structured evaluation reports for continuous improvement.",
      dpm_pt3:
        "Directed end-to-end planning, role delegation across 15+ staff, and live execution of the 2026 student general election.",
      bem_role: "Staff of Student Interests and Talents Department",
      bem_impact_label: "Key Impact",
      bem_impact_text:
        "Coordinated 5+ student talent programs and supported Highschoolfest 2024 field operations serving 200+ attendees.",
      bem_pt1:
        "Planned and coordinated 5+ student initiatives focused on developing interests, talents, and creativity.",
      bem_pt2:
        "Collaborated with Highschoolfest 2024 as media partner and field operations volunteer supporting 200+ participants.",
      bem_pt3:
        "Coordinated across 10+ committee members and student organization representatives to deliver agendas on schedule.",
      sec_projects: "Case Studies & Code",
      proj_hint: "Applied backend architectures, network topologies, and open repositories.",
      filter_all: "All",
      btn_case_open: "Architecture",
      btn_case_close: "Close",
      case_prob_label: "Problem Statement",
      case_sol_label: "Technical Approach & Logic",
      proj1_title: "Web-Based Information & Data Management System (MVC)",
      proj1_desc:
        "Centralized data management web app featuring layered authentication, server-side validation, and structured MySQL table relationships.",
      proj1_prob:
        "Manual operational record-keeping risked duplicate entries, inconsistent table relations, and slow historical tracking.",
      proj1_sol:
        "Separated business logic across Laravel Controllers and Eloquent ORM, enforced layered request validation, and normalized MySQL schemas for referential integrity.",
      proj2_title: "Multi-Segment LAN/WAN Topology & Core Network Services",
      proj2_desc:
        "IPv4 subnetting simulation, inter-segment routing, and automated DNS & DHCP service provisioning for efficient address allocation.",
      proj2_sol:
        "Calculated IPv4 subnet blocks per segment capacity, configured inter-segment LAN/WAN routing, and verified end-to-end packet paths.",
      proj3_title: "Asynchronous Node.js API & High-Performance Static Portfolio",
      proj3_desc:
        "Lightweight Node.js RESTful endpoints with standardized JSON responses paired with a fast, zero-dependency static frontend.",
      proj3_sol:
        "Built modular plain HTML/CSS/JS, fetched live repository metadata via GitHub REST API (async/await), and wired automated Netlify CI/CD.",
      gh_heading: "Live GitHub Repository Sync",
      sec_skills: "Skills Matrix",
      skill_hint: "Click any skill pill to inspect implementation details.",
      inspector_label: "Skill Inspector",
      skill_cat1: "Backend & Web",
      skill_cat2: "Computer Networking",
      skill_cat3: "Leadership & Team",
      sec_contact: "Contact",
      contact_heading: "Contact Directory",
      contact_intro: "Open to technical discussions, project collaborations, and internship opportunities.",
      btn_copy: "Copy",
      form_title: "Send Message",
      form_name: "Full Name",
      form_email: "Email Address",
      form_subject: "Subject",
      form_msg: "Message",
      form_submit: "Send Message"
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
  let currentLang = localStorage.getItem("alvian_lang") || "id";
  let activeSkill = "Laravel";

  // 1. Theme Toggle
  const themeToggle = document.getElementById("themeToggle");
  const iconSun = document.getElementById("iconSun");
  const iconMoon = document.getElementById("iconMoon");
  const savedTheme = localStorage.getItem("alvian_theme") || "dark";

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    iconSun.style.display = theme === "dark" ? "block" : "none";
    iconMoon.style.display = theme === "dark" ? "none" : "block";
    localStorage.setItem("alvian_theme", theme);
  }
  applyTheme(savedTheme);

  themeToggle.addEventListener("click", () => {
    applyTheme(htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  // 2. Case Study Architecture Drawers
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
    localStorage.setItem("alvian_lang", lang);

    const dict = translations[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.innerHTML = dict[key];
    });

    if (skillDescriptions[activeSkill] && skillDetailDesc) {
      skillDetailDesc.textContent = skillDescriptions[activeSkill][lang];
    }
    updateCaseButtonsLanguage();
  }
  applyLanguage(currentLang);

  langToggle.addEventListener("click", () => {
    applyLanguage(currentLang === "id" ? "en" : "id");
  });

  // 5. Mobile Menu, Reading Progress & Active Pill Spy
  const menuToggle = document.getElementById("menuToggle");
  const iconMenu = document.getElementById("iconMenu");
  const iconClose = document.getElementById("iconClose");
  const navLinks = document.getElementById("navLinks");
  const navShell = navLinks.closest(".nav-pill-shell");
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

      let activeId = "focus";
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
    document.querySelectorAll(".metric-num").forEach((el) => {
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
            if (entry.target.classList.contains("metrics-grid")) {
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
        item.style.display = show ? (item.classList.contains("flex-between") ? "flex" : "block") : "none";
      });
    });
  });

  // 8. One-Click Copy Email
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("alvianfathan6305@gmail.com");
        copyEmailBtn.classList.add("copied");
        copyEmailBtn.textContent = currentLang === "id" ? "Tersalin ✓" : "Copied ✓";
        setTimeout(() => {
          copyEmailBtn.classList.remove("copied");
          copyEmailBtn.textContent = translations[currentLang].btn_copy;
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

      githubGrid.innerHTML = repos
        .map(
          (repo) => `
          <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="repo-row">
            <div class="min-w-0">
              <div class="repo-title">${repo.name}</div>
              ${repo.description ? `<div class="repo-desc">${repo.description}</div>` : ""}
            </div>
            <span class="repo-lang">${repo.language || "Repository"} ↗</span>
          </a>
        `
        )
        .join("");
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
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.textContent;
    submitBtn.disabled = true;
    submitBtn.textContent = currentLang === "id" ? "Mengirim..." : "Sending...";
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
        }).catch(() => {});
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
      formStatus.textContent =
        currentLang === "id"
          ? "Membuka aplikasi email menuju alvianfathan6305@gmail.com..."
          : "Opening email client to alvianfathan6305@gmail.com...";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = originalBtnText;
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
