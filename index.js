/* ==========================================================================
   SEOUL STUDY — Interaktiv Funksiyalar va Rasm Xavfsizligi (Vanilla JS ES6+)
   ========================================================================== */

(function () {
  "use strict";

  // Ishonchli zaxira rasmlar (rasm yuklanmasa avtomatik almashtirish uchun)
  const FALLBACK_IMAGES = [
    "https://images.unsplash.com/photo-1516321165247-4aa89a48be28?w=1920&q=85",
    "https://images.unsplash.com/photo-1528208079124-a2387f039c99?ixlib=rb-1.2.1&auto=format&fit=crop&w=750&q=80",
    "https://images.unsplash.com/photo-1519974719765-e6559eac2575?ixlib=rb-1.2.1&auto=format&fit=crop&w=750&q=80",
    "https://images.unsplash.com/photo-1495995424756-6a5a3f9e7543"
  ];

  // 6 ta asosiy kurs ma'lumotlari
  const COURSES_DATA = [
    {
      id: "korean",
      name: "Koreys tili",
      category: "language",
      categoryLabel: "Til kursi",
      description:
        "Hangul alifbosidan boshlab kundalik hayot, madaniyat va erkin muloqotgacha bosqichma-bosqich o‘rgatuvchi asosiy kurs.",
      duration: "Taxminan 6–9 oy (bosqichlarga ko‘ra, namunaviy)",
      level: "Boshlang‘ichdan o‘rta darajagacha",
      image: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e",
      alt: "Koreys tili kursiga bag‘ishlangan zamonaviy shahar va madaniyat tasviri",
      topics: [
        "Hangul harflari, to‘g‘ri talaffuz va o‘qish qoidalari",
        "Kundalik muloqot iboralari va grammatik konstruksiyalar",
        "Tinglab tushunish, nutq amaliyoti va madaniy mavzular"
      ]
    },
    {
      id: "english",
      name: "Ingliz tili",
      category: "language",
      categoryLabel: "Til kursi",
      description:
        "Zamonaviy kommunikativ metodika asosida grammatika, so‘z boyligi va jonli nutqni rivojlantiruvchi kurs.",
      duration: "Taxminan 6–8 oy (har bosqich namunaviy)",
      level: "Elementary – Upper-Intermediate",
      image: "https://images.unsplash.com/photo-1516321165247-4aa89a48be28?w=1920&q=85",
      alt: "Ingliz tili kursi uchun yorug‘ o‘quv stoli va dars tayyorlash muhiti",
      topics: [
        "Amaliy grammatika va matn tuzish ko‘nikmalari",
        "Speaking klublari va real vaziyatli rolli suhbatlar",
        "Audio materiallar bilan ishlash va talaffuzni tuzatish"
      ]
    },
    {
      id: "russian",
      name: "Rus tili",
      category: "language",
      categoryLabel: "Til kursi",
      description:
        "O‘qish, ish va kundalik muloqotda ravon so‘zlashish, savodli yozish va to‘g‘ri talaffuzga yo‘naltirilgan dastur.",
      duration: "Taxminan 5–7 oy (namunaviy reja)",
      level: "Boshlang‘ich – O‘rta daraja",
      image: "https://images.unsplash.com/photo-1528208079124-a2387f039c99?ixlib=rb-1.2.1&auto=format&fit=crop&w=750&q=80",
      alt: "Rus tili darsligi, daftarlar va o‘quv materiallari tasviri",
      topics: [
        "Fonetika, kelishiklar va gap qurilishi asoslari",
        "Rasmiy va norasmiy nutq uslublarini farqlash",
        "Matnni tushunish va erkin fikr bildirish mashqlari"
      ]
    },
    {
      id: "ielts",
      name: "IELTS tayyorlov kurslari",
      category: "exam",
      categoryLabel: "Imtihon tayyorlov",
      description:
        "Listening, Reading, Writing va Speaking bo‘limlari bo‘yicha imtihon strategiyalari va vaqtni to‘g‘ri taqsimlashga o‘rgatuvchi kurs.",
      duration: "Taxminan 3–6 oy (dastlabki darajaga qarab, namunaviy)",
      level: "Pre-Intermediate va undan yuqori",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
      alt: "IELTS imtihoniga tayyorgarlik va tahlil jarayoni tasviri",
      topics: [
        "Har 4 bo‘lim uchun maxsus savol turlari va yechim usullari",
        "Essay va grafik tahlil (Task 1 & Task 2) tuzilmasini o‘rganish",
        "Sinov testlari (mock) va natijalarni tahlil qilish"
      ]
    },
    {
      id: "topik",
      name: "TOPIK tayyorlov kurslari",
      category: "exam",
      categoryLabel: "Imtihon tayyorlov",
      description:
        "TOPIK imtihoniga maqsadli tayyorlanuvchilar uchun lug‘at, o‘qish, tinglash va yozish ko‘nikmalarini mustahkamlovchi kurs.",
      duration: "Taxminan 3–6 oy (namunaviy tayyorgarlik muddati)",
      level: "TOPIK I (1–2 daraja) va TOPIK II (3–6 daraja)",
      image: "https://images.unsplash.com/photo-1519974719765-e6559eac2575?ixlib=rb-1.2.1&auto=format&fit=crop&w=750&q=80",
      alt: "TOPIK tayyorlov kursiga oid o‘quv stoli va tayyorgarlik muhiti",
      topics: [
        "Imtihonda ko‘p uchraydigan so‘zlar va ifodalar tahlili",
        "O‘qish va tinglash bo‘limlarida tezlik va aniqlikni oshirish",
        "Namuna testlar bilan ishlash va xatolarni bartaraf etish"
      ]
    },
    {
      id: "beginner",
      name: "Boshlang‘ich til kurslari",
      category: "beginner",
      categoryLabel: "Boshlang‘ich",
      description:
        "Til o‘rganishni endi boshlayotganlar uchun sodda, bosqichma-bosqich va stresssiz kirish kursi.",
      duration: "Taxminan 2–3 oy (kirish bosqichi, namunaviy)",
      level: "0-daraja (Noldan boshlovchilar uchun)",
      image: "https://images.unsplash.com/photo-1495995424756-6a5a3f9e7543",
      alt: "Boshlang‘ich til kursida ustoz va o‘quvchi o‘rtasidagi mashg‘ulot tasviri",
      topics: [
        "Alifbo, o‘qish va asosiy kundalik so‘z boyligi",
        "Oddiy savol-javob va tanishuv gaplarini tuzish",
        "Muntazam o‘qish odatini shakllantirish"
      ]
    }
  ];

  // Rasm yuklanmasa zaxira rasmga o'tkazish mexanizmi
  function attachImageFallback(imgElement, seedIndex = 0) {
    if (!imgElement) return;
    let attempts = 0;

    imgElement.addEventListener("error", function handleError() {
      attempts += 1;
      const nextUrl = FALLBACK_IMAGES[(seedIndex + attempts) % FALLBACK_IMAGES.length];
      if (attempts <= FALLBACK_IMAGES.length && imgElement.src !== nextUrl) {
        imgElement.src = nextUrl;
      } else {
        imgElement.removeEventListener("error", handleError);
      }
    });
  }

  document.querySelectorAll("img").forEach((img, idx) => {
    attachImageFallback(img, idx);
  });

  // ========================================================================
  // 1. Mobil menyu va navigatsiya
  // ========================================================================
  const burgerBtn = document.getElementById("burgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
  const siteHeader = document.getElementById("top");

  function openMobileMenu() {
    if (!mobileDrawer || !drawerBackdrop || !burgerBtn) return;
    mobileDrawer.hidden = false;
    drawerBackdrop.hidden = false;
    burgerBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("modal-open");
    if (closeDrawerBtn) closeDrawerBtn.focus();
  }

  function closeMobileMenu() {
    if (!mobileDrawer || !drawerBackdrop || !burgerBtn) return;
    mobileDrawer.hidden = true;
    drawerBackdrop.hidden = true;
    burgerBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("modal-open");
    burgerBtn.focus();
  }

  if (burgerBtn) burgerBtn.addEventListener("click", openMobileMenu);
  if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeMobileMenu);
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", closeMobileMenu);

  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMobileMenu();
    });
  });

  // Scroll paytida header ko'rinishi va faol menyu bandi
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  function updateScrollUi() {
    const scrollY = window.scrollY;

    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", scrollY > 18);
    }

    const scrollTopBtn = document.getElementById("scrollTopBtn");
    if (scrollTopBtn) {
      scrollTopBtn.hidden = scrollY < 420;
    }

    let currentSectionId = "home";
    sections.forEach((section) => {
      const top = section.offsetTop - 130;
      const height = section.offsetHeight;
      if (scrollY >= top && scrollY < top + height) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const targetId = link.getAttribute("data-section");
      link.classList.toggle("active", targetId === currentSectionId);
    });
  }

  window.addEventListener("scroll", updateScrollUi, { passive: true });
  updateScrollUi();

  // ========================================================================
  // 2. Silliq paydo bo'lish (IntersectionObserver) va Animatsiyali Statistika
  // ========================================================================
  let statsAnimated = false;

  function animateCounters() {
    if (statsAnimated) return;
    statsAnimated = true;

    const counters = document.querySelectorAll(".stat-number");
    counters.forEach((counter) => {
      const target = parseInt(counter.getAttribute("data-target"), 10) || 0;
      const suffix = counter.getAttribute("data-suffix") || "";
      const duration = 1200;
      const startTime = performance.now();

      function step(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const currentVal = Math.round(eased * target);
        counter.textContent = `${currentVal}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(step);
        }
      }

      requestAnimationFrame(step);
    });
  }

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          if (entry.target.id === "home") {
            animateCounters();
          }
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll(".reveal-section").forEach((sec) => {
    revealObserver.observe(sec);
    const rect = sec.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      sec.classList.add("is-visible");
      if (sec.id === "home") animateCounters();
    }
  });

  // ========================================================================
  // 3. Kurslar: Render, Qidiruv va Kategoriyalar bo'yicha filtrlash
  // ========================================================================
  const coursesGrid = document.getElementById("coursesGrid");
  const courseSearchInput = document.getElementById("courseSearchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const filterPills = document.querySelectorAll(".filter-pill");
  const coursesCountText = document.getElementById("coursesCountText");
  const noCoursesState = document.getElementById("noCoursesState");
  const resetCoursesFilterBtn = document.getElementById("resetCoursesFilterBtn");

  let activeCategory = "all";
  let searchQuery = "";

  function renderCourses() {
    if (!coursesGrid) return;

    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = COURSES_DATA.filter((course) => {
      const matchesCategory = activeCategory === "all" || course.category === activeCategory;
      const matchesQuery =
        !normalizedQuery ||
        course.name.toLowerCase().includes(normalizedQuery) ||
        course.description.toLowerCase().includes(normalizedQuery) ||
        course.level.toLowerCase().includes(normalizedQuery) ||
        course.categoryLabel.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });

    coursesGrid.innerHTML = "";

    if (filtered.length === 0) {
      if (noCoursesState) noCoursesState.hidden = false;
      if (coursesCountText) coursesCountText.textContent = "0 ta kurs topildi";
      return;
    }

    if (noCoursesState) noCoursesState.hidden = true;
    if (coursesCountText) {
      coursesCountText.textContent = `${filtered.length} ta kurs ko‘rsatilmoqda`;
    }

    filtered.forEach((course, index) => {
      const card = document.createElement("article");
      card.className = "course-card";
      card.innerHTML = `
        <div class="course-img-wrap">
          <img src="${course.image}" alt="${course.alt}" loading="lazy" />
          <span class="course-category-tag">${course.categoryLabel}</span>
        </div>
        <div class="course-card-body">
          <h3 class="course-title">${course.name}</h3>
          <p class="course-desc">${course.description}</p>
          <div class="course-meta-box">
            <div class="course-meta-row">
              <span>Davomiyligi:</span>
              <strong>${course.duration}</strong>
            </div>
            <div class="course-meta-row">
              <span>Darajasi:</span>
              <strong>${course.level}</strong>
            </div>
          </div>
          <div class="course-card-actions">
            <button type="button" class="btn btn-outline btn-xs detail-course-btn" data-course-id="${course.id}">
              Batafsil ma’lumot
            </button>
            <button type="button" class="btn btn-primary btn-xs enroll-course-btn" data-course-name="${course.name}">
              Ro‘yxatdan o‘tish
            </button>
          </div>
        </div>
      `;

      const imgEl = card.querySelector("img");
      attachImageFallback(imgEl, index + 1);

      const detailBtn = card.querySelector(".detail-course-btn");
      detailBtn.addEventListener("click", () => openCourseDetailModal(course.id));

      const enrollBtn = card.querySelector(".enroll-course-btn");
      enrollBtn.addEventListener("click", () => openEnrollModal(course.name));

      coursesGrid.appendChild(card);
    });
  }

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      activeCategory = pill.getAttribute("data-filter") || "all";
      filterPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      renderCourses();
    });
  });

  if (courseSearchInput) {
    courseSearchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value || "";
      if (clearSearchBtn) {
        clearSearchBtn.hidden = searchQuery.length === 0;
      }
      renderCourses();
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
      searchQuery = "";
      if (courseSearchInput) {
        courseSearchInput.value = "";
        courseSearchInput.focus();
      }
      clearSearchBtn.hidden = true;
      renderCourses();
    });
  }

  if (resetCoursesFilterBtn) {
    resetCoursesFilterBtn.addEventListener("click", () => {
      activeCategory = "all";
      searchQuery = "";
      if (courseSearchInput) courseSearchInput.value = "";
      if (clearSearchBtn) clearSearchBtn.hidden = true;
      filterPills.forEach((p) => {
        p.classList.toggle("active", p.getAttribute("data-filter") === "all");
      });
      renderCourses();
    });
  }

  renderCourses();

  // ========================================================================
  // 4. Kurs batafsil ma'lumoti modali & Ro'yxatdan o'tish modali
  // ========================================================================
  const courseDetailModal = document.getElementById("courseDetailModal");
  const closeCourseDetailBtn = document.getElementById("closeCourseDetailBtn");
  const detailCloseSecondaryBtn = document.getElementById("detailCloseSecondaryBtn");
  const detailEnrollBtn = document.getElementById("detailEnrollBtn");

  const courseDetailImg = document.getElementById("courseDetailImg");
  const courseDetailCategory = document.getElementById("courseDetailCategory");
  const courseDetailTitle = document.getElementById("courseDetailTitle");
  const courseDetailDesc = document.getElementById("courseDetailDesc");
  const courseDetailDuration = document.getElementById("courseDetailDuration");
  const courseDetailLevel = document.getElementById("courseDetailLevel");
  const courseDetailTopics = document.getElementById("courseDetailTopics");

  let currentDetailCourseName = "";

  function openCourseDetailModal(courseId) {
    const course = COURSES_DATA.find((c) => c.id === courseId);
    if (!course || !courseDetailModal) return;

    currentDetailCourseName = course.name;
    courseDetailImg.src = course.image;
    courseDetailImg.alt = course.alt;
    courseDetailCategory.textContent = course.categoryLabel.toUpperCase();
    courseDetailTitle.textContent = course.name;
    courseDetailDesc.textContent = course.description;
    courseDetailDuration.textContent = course.duration;
    courseDetailLevel.textContent = course.level;

    courseDetailTopics.innerHTML = "";
    course.topics.forEach((topic) => {
      const li = document.createElement("li");
      li.textContent = topic;
      courseDetailTopics.appendChild(li);
    });

    courseDetailModal.hidden = false;
    document.body.classList.add("modal-open");
    if (closeCourseDetailBtn) closeCourseDetailBtn.focus();
  }

  function closeCourseDetailModal() {
    if (!courseDetailModal) return;
    courseDetailModal.hidden = true;
    if (enrollModal && enrollModal.hidden) {
      document.body.classList.remove("modal-open");
    }
  }

  if (closeCourseDetailBtn) closeCourseDetailBtn.addEventListener("click", closeCourseDetailModal);
  if (detailCloseSecondaryBtn) detailCloseSecondaryBtn.addEventListener("click", closeCourseDetailModal);
  if (courseDetailModal) {
    courseDetailModal.addEventListener("click", (e) => {
      if (e.target === courseDetailModal) closeCourseDetailModal();
    });
  }

  if (detailEnrollBtn) {
    detailEnrollBtn.addEventListener("click", () => {
      const chosen = currentDetailCourseName;
      closeCourseDetailModal();
      openEnrollModal(chosen);
    });
  }

  // Ro'yxatdan o'tish modali
  const enrollModal = document.getElementById("enrollModal");
  const closeEnrollModalBtn = document.getElementById("closeEnrollModalBtn");
  const enrollForm = document.getElementById("enrollForm");
  const enrollFullName = document.getElementById("enrollFullName");
  const enrollPhone = document.getElementById("enrollPhone");
  const enrollCourseSelect = document.getElementById("enrollCourseSelect");
  const enrollFeedback = document.getElementById("enrollFeedback");

  function openEnrollModal(preselectedCourse = "") {
    if (!enrollModal) return;
    if (enrollFeedback) {
      enrollFeedback.hidden = true;
      enrollFeedback.textContent = "";
    }
    if (enrollCourseSelect && preselectedCourse) {
      enrollCourseSelect.value = preselectedCourse;
    }
    enrollModal.hidden = false;
    document.body.classList.add("modal-open");
    if (enrollFullName) enrollFullName.focus();
  }

  function closeEnrollModal() {
    if (!enrollModal) return;
    enrollModal.hidden = true;
    document.body.classList.remove("modal-open");
  }

  document.querySelectorAll("[data-open-enroll]").forEach((btn) => {
    btn.addEventListener("click", () => openEnrollModal(""));
  });

  if (closeEnrollModalBtn) closeEnrollModalBtn.addEventListener("click", closeEnrollModal);
  if (enrollModal) {
    enrollModal.addEventListener("click", (e) => {
      if (e.target === enrollModal) closeEnrollModal();
    });
  }

  // ========================================================================
  // 5. Formalar validatsiyasi va Backend yo'qligi haqida tushunarli xabar
  // ========================================================================
  function isValidPhone(val) {
    const digits = val.replace(/[^0-9]/g, "");
    return digits.length >= 7;
  }

  function setFieldError(inputEl, errorEl, message) {
    if (inputEl) inputEl.classList.toggle("invalid", Boolean(message));
    if (errorEl) errorEl.textContent = message || "";
  }

  if (enrollForm) {
    enrollForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const fullNameVal = enrollFullName ? enrollFullName.value.trim() : "";
      const phoneVal = enrollPhone ? enrollPhone.value.trim() : "";
      const courseVal = enrollCourseSelect ? enrollCourseSelect.value : "";

      const nameErrEl = document.getElementById("enrollNameError");
      const phoneErrEl = document.getElementById("enrollPhoneError");
      const courseErrEl = document.getElementById("enrollCourseError");

      let hasError = false;

      if (fullNameVal.length < 3) {
        setFieldError(enrollFullName, nameErrEl, "Iltimos, ism va familiyangizni to‘liq kiriting.");
        hasError = true;
      } else {
        setFieldError(enrollFullName, nameErrEl, "");
      }

      if (!isValidPhone(phoneVal)) {
        setFieldError(enrollPhone, phoneErrEl, "Iltimos, to‘g‘ri telefon raqamini kiriting.");
        hasError = true;
      } else {
        setFieldError(enrollPhone, phoneErrEl, "");
      }

      if (!courseVal) {
        setFieldError(enrollCourseSelect, courseErrEl, "Iltimos, qiziqayotgan kursingizni tanlang.");
        hasError = true;
      } else {
        setFieldError(enrollCourseSelect, courseErrEl, "");
      }

      if (hasError) return;

      if (enrollFeedback) {
        enrollFeedback.hidden = false;
        enrollFeedback.innerHTML = `
          <strong>Ma’lumotlaringiz tekshirildi:</strong> ${escapeHtml(fullNameVal)} (${escapeHtml(phoneVal)}) — <strong>${escapeHtml(courseVal)}</strong> kursi uchun ariza shakli to‘ldirildi.<br />
          <span style="display:block;margin-top:6px;">
            <strong>Eslatma:</strong> Ushbu veb-saytda server (backend) va ma’lumotlar bazasi ulanmaganligi sababli ma’lumotlar tashqi serverga real yuborilmadi. Haqiqiy bog‘lanish uchun Aloqa bo‘limidagi ma’lumotlardan foydalaning.
          </span>
        `;
      }

      enrollForm.reset();
    });
  }

  // Aloqa bo'limidagi murojaat shakli
  const contactForm = document.getElementById("contactForm");
  const contactName = document.getElementById("contactName");
  const contactPhone = document.getElementById("contactPhone");
  const contactCourse = document.getElementById("contactCourse");
  const contactMessage = document.getElementById("contactMessage");
  const contactFeedback = document.getElementById("contactFeedback");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameVal = contactName ? contactName.value.trim() : "";
      const phoneVal = contactPhone ? contactPhone.value.trim() : "";
      const courseVal = contactCourse ? contactCourse.value : "Tanlanmagan";
      const msgVal = contactMessage ? contactMessage.value.trim() : "";

      const nameErr = document.getElementById("contactNameError");
      const phoneErr = document.getElementById("contactPhoneError");
      const msgErr = document.getElementById("contactMessageError");

      let valid = true;

      if (nameVal.length < 3) {
        setFieldError(contactName, nameErr, "Iltimos, ism va familiyangizni kiriting.");
        valid = false;
      } else {
        setFieldError(contactName, nameErr, "");
      }

      if (!isValidPhone(phoneVal)) {
        setFieldError(contactPhone, phoneErr, "Iltimos, aloqa uchun telefon raqamini kiriting.");
        valid = false;
      } else {
        setFieldError(contactPhone, phoneErr, "");
      }

      if (msgVal.length < 5) {
        setFieldError(contactMessage, msgErr, "Iltimos, murojaat matnini kiriting.");
        valid = false;
      } else {
        setFieldError(contactMessage, msgErr, "");
      }

      if (!valid) return;

      if (contactFeedback) {
        contactFeedback.hidden = false;
        contactFeedback.innerHTML = `
          <strong>Murojaat shakli ko‘rib chiqildi:</strong> ${escapeHtml(nameVal)} (${escapeHtml(phoneVal)}), yo‘nalish: <strong>${escapeHtml(courseVal)}</strong>.<br />
          <span style="display:block;margin-top:6px;">
            <strong>Eslatma:</strong> Loyihada backend qismi mavjud emasligi sababli xabar haqiqiy tizimga yuborilmaydi va saqlanmaydi. Sayt ishga tushirilgach backend API yoki rasmiy aloqa kanallari ulanishi mumkin.
          </span>
        `;
      }

      contactForm.reset();
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // ========================================================================
  // 6. Galereya rasmlarini kattalashtirib ko'rish (Lightbox)
  // ========================================================================
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
  const lightboxPrevBtn = document.getElementById("lightboxPrevBtn");
  const lightboxNextBtn = document.getElementById("lightboxNextBtn");

  let activeGalleryIndex = 0;

  function showGalleryImage(index) {
    if (!galleryItems.length || !lightboxImg || !lightboxCaption) return;
    activeGalleryIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeGalleryIndex];
    const img = item.querySelector("img");
    const captionStrong = item.querySelector("figcaption strong");
    const captionCat = item.querySelector("figcaption .gallery-cat");

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    const catText = captionCat ? `${captionCat.textContent} — ` : "";
    const titleText = captionStrong ? captionStrong.textContent : img.alt;
    lightboxCaption.textContent = `${catText}${titleText} (${activeGalleryIndex + 1} / ${galleryItems.length})`;
  }

  function openLightbox(index) {
    if (!lightboxModal) return;
    showGalleryImage(index);
    lightboxModal.hidden = false;
    document.body.classList.add("modal-open");
    if (lightboxCloseBtn) lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.hidden = true;
    document.body.classList.remove("modal-open");
  }

  galleryItems.forEach((item, idx) => {
    item.addEventListener("click", () => openLightbox(idx));
  });

  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener("click", closeLightbox);
  if (lightboxPrevBtn) {
    lightboxPrevBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      showGalleryImage(activeGalleryIndex - 1);
    });
  }
  if (lightboxNextBtn) {
    lightboxNextBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      showGalleryImage(activeGalleryIndex + 1);
    });
  }
  if (lightboxModal) {
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  // Klaviatura orqali Escape va o'q tugmalarini boshqarish
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightboxModal && !lightboxModal.hidden) closeLightbox();
      if (courseDetailModal && !courseDetailModal.hidden) closeCourseDetailModal();
      if (enrollModal && !enrollModal.hidden) closeEnrollModal();
      if (mobileDrawer && !mobileDrawer.hidden) closeMobileMenu();
    } else if (lightboxModal && !lightboxModal.hidden) {
      if (e.key === "ArrowLeft") showGalleryImage(activeGalleryIndex - 1);
      if (e.key === "ArrowRight") showGalleryImage(activeGalleryIndex + 1);
    }
  });

  // ========================================================================
  // 7. Yuqoriga qaytish tugmasi va joriy yil
  // ========================================================================
  const scrollTopBtn = document.getElementById("scrollTopBtn");
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();