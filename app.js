(function () {
    "use strict";

    const data = window.PORTFOLIO_DATA;
    const state = {
        lang: "th",
        theme: "light",
        category: "all"
    };

    const I18N = {
        th: {
            navSubtitle: "Mechatronics & Robotics Portfolio",
            navProjects: "ผลงาน",
            navExperience: "ประสบการณ์ & การศึกษา",
            navCredentials: "ฝึกอบรม & คุณวุฒิ",
            navSkills: "ทักษะ",
            navContact: "ติดต่อ",
            heroBtnProjects: "ชมผลงานทั้งหมด",
            heroBtnCreds: "คุณวุฒิ & การฝึกอบรม",
            heroBtnContact: "ช่องทางติดต่อ",
            heroCardLabel: "ENGINEER SNAPSHOT",
            heroCardTitle: "ข้อมูลสรุปความเชี่ยวชาญ",
            heroCardChip: "B.Eng. Mechatronics",
            snapEduLabel: "วุฒิการศึกษา",
            snapEduVal: "วศ.บ. เมคคาทรอนิกส์",
            snapDiagLabel: "ตรวจวัดเครื่องจักร",
            projectsKicker: "ENGINEERING PORTFOLIO",
            projectsTitle: "ผลงานและโครงงานวิศวกรรม",
            projectsDesc: "คลิกที่แต่ละการ์ดเพื่อดูรายละเอียดทางเทคนิค บทบาทหน้าที่ ภาพผลงานแยกตามส่วนงาน และเทคโนโลยีที่ใช้",
            expKicker: "EXPERIENCE",
            expTitle: "ประสบการณ์ฝึกงาน",
            eduKicker: "EDUCATION",
            eduTitle: "ข้อมูลการศึกษา",
            credKicker: "CERTIFICATIONS & TRAINING",
            credTitle: "คุณวุฒิวิชาชีพและข้อมูลฝึกอบรม",
            credDesc: "การรับรองมาตรฐานวิชาชีพด้านหุ่นยนต์และระบบอัตโนมัติ รวมถึงหลักสูตรอบรมเฉพาะทาง",
            certSubTitle: "คุณวุฒิวิชาชีพ",
            certHint: "คลิกที่การ์ดเพื่อดูเลขที่หนังสือรับรองและ QR ตรวจสอบ",
            trainSubTitle: "ข้อมูลฝึกอบรม",
            trainHint: "คลิกที่แต่ละหลักสูตรเพื่อเปิดดูใบเซอร์ / วุฒิบัตร",
            skillsKicker: "SKILLS & PROFICIENCY",
            skillsTitle: "ข้อมูลทักษะและความสามารถทางเทคนิค",
            techStackTitle: "เครื่องมือ ฮาร์ดแวร์ และซอฟต์แวร์ที่ใช้งาน",
            contactKicker: "CONTACT",
            contactTitle: "ข้อมูลติดต่อ",
            copyEmailBtn: "คัดลอกอีเมล",
            modalRoleHeading: "บทบาทและหน้าที่รับผิดชอบ",
            modalDetailsHeading: "รายละเอียดการดำเนินงาน",
            modalGalleryHeading: "ภาพผลงานแยกตามส่วนการทำงาน",
            openPdfBtn: "เปิดไฟล์ PDF ต้นฉบับ",
            downloadPdfBtn: "ดาวน์โหลด PDF",
            viewCertBtn: "ดูใบเซอร์",
            verifyQrBtn: "ดู QR รับรอง",
            rolePrefix: "หน้าที่:",
            photosUnit: "ภาพ",
            pageLabel: "หน้า",
            dateLabel: "วันที่ออกบัตร",
            certNoLabel: "เลขที่หนังสือรับรอง",
            copiedToast: "คัดลอกอีเมลเรียบร้อยแล้ว"
        },
        en: {
            navSubtitle: "Mechatronics & Robotics Portfolio",
            navProjects: "Projects",
            navExperience: "Experience & Edu",
            navCredentials: "Certifications",
            navSkills: "Skills",
            navContact: "Contact",
            heroBtnProjects: "Explore Projects",
            heroBtnCreds: "Certifications & Training",
            heroBtnContact: "Contact Me",
            heroCardLabel: "ENGINEER SNAPSHOT",
            heroCardTitle: "Profile Summary",
            heroCardChip: "B.Eng. Mechatronics",
            snapEduLabel: "Degree",
            snapEduVal: "B.Eng. Mechatronics",
            snapDiagLabel: "Machine Diagnostics",
            projectsKicker: "ENGINEERING PORTFOLIO",
            projectsTitle: "Engineering Projects & Work",
            projectsDesc: "Click any card to inspect technical details, my specific role, categorized project photos, and tools used.",
            expKicker: "EXPERIENCE",
            expTitle: "Internship Experience",
            eduKicker: "EDUCATION",
            eduTitle: "Education",
            credKicker: "CERTIFICATIONS & TRAINING",
            credTitle: "Professional Qualifications & Training",
            credDesc: "Certified robotics & automation qualifications alongside specialized technical training.",
            certSubTitle: "Professional Qualifications (TPQI)",
            certHint: "Click any card to inspect certificate number & QR verification",
            trainSubTitle: "Technical Training",
            trainHint: "Click any course to view the official certificate",
            skillsKicker: "SKILLS & PROFICIENCY",
            skillsTitle: "Skills & Technical Capabilities",
            techStackTitle: "Hardware, CAD & Software Stack",
            contactKicker: "CONTACT",
            contactTitle: "Contact Information",
            copyEmailBtn: "Copy Email",
            modalRoleHeading: "My Role & Responsibilities",
            modalDetailsHeading: "Key Contributions & Implementation",
            modalGalleryHeading: "Project Photos by Work Part",
            openPdfBtn: "Open Original PDF",
            downloadPdfBtn: "Download PDF",
            viewCertBtn: "View Certificate",
            verifyQrBtn: "Verify QR",
            rolePrefix: "Role:",
            photosUnit: "Photos",
            pageLabel: "Page",
            dateLabel: "Issued",
            certNoLabel: "Certificate No.",
            copiedToast: "Email copied to clipboard"
        }
    };

    function t(key) {
        return (I18N[state.lang] && I18N[state.lang][key]) || key;
    }

    function pick(obj, field) {
        const suffix = state.lang === "th" ? "Th" : "En";
        return obj[field + suffix] ?? obj[field] ?? "";
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function projectSvg(iconType) {
        if (iconType === "iot") {
            return `<svg class="project-svg-icon" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.5">
        <rect x="24" y="24" width="32" height="32" rx="6" fill="rgba(255,255,255,0.12)"/>
        <rect x="33" y="33" width="14" height="14" rx="2"/>
        <path d="M32 14v10M40 14v10M48 14v10M32 56v10M40 56v10M48 56v10M14 32h10M14 40h10M14 48h10M56 32h10M56 40h10M56 48h10"/>
      </svg>`;
        }
        if (iconType === "automation") {
            return `<svg class="project-svg-icon" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.5">
        <rect x="10" y="44" width="60" height="14" rx="7" fill="rgba(255,255,255,0.12)"/>
        <circle cx="20" cy="51" r="3" fill="currentColor"/>
        <circle cx="40" cy="51" r="3" fill="currentColor"/>
        <circle cx="60" cy="51" r="3" fill="currentColor"/>
        <rect x="22" y="28" width="12" height="14" rx="2"/>
        <path d="M50 18v20M44 26h12M48 18h4"/>
      </svg>`;
        }
        if (iconType === "testing") {
            return `<svg class="project-svg-icon" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.5">
        <rect x="12" y="18" width="56" height="40" rx="6" fill="rgba(255,255,255,0.12)"/>
        <path d="M18 40h10l5-12 7 22 6-15 4 5h12" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M28 64h24"/>
      </svg>`;
        }
        return `<svg class="project-svg-icon" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.5">
      <rect x="18" y="16" width="44" height="48" rx="6" fill="rgba(255,255,255,0.12)"/>
      <circle cx="40" cy="36" r="10"/>
      <path d="M40 21v4M40 47v4M25 36h4M51 36h4M28 54h24"/>
    </svg>`;
    }

    function showToast(msg) {
        const el = document.getElementById("toastMsg");
        el.textContent = msg;
        el.classList.remove("hidden");
        clearTimeout(showToast._timer);
        showToast._timer = setTimeout(() => el.classList.add("hidden"), 2600);
    }

    function applyStaticTranslations() {
        document.documentElement.lang = state.lang;
        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            const val = t(key);
            if (val.includes("<")) el.innerHTML = val;
            else el.textContent = val;
        });
        document.getElementById("langToggle").textContent = state.lang === "th" ? "EN" : "TH";
    }

    function renderProfile() {
        const p = data.profile;
        document.getElementById("brandInitials").textContent = p.initials;
        document.getElementById("brandName").textContent = state.lang === "th" ? p.nameTh : p.nameEn;
        document.getElementById("availabilityText").textContent = pick(p, "availability");
        document.getElementById("heroName").textContent = state.lang === "th" ? p.nameTh : p.nameEn;
        document.getElementById("heroSubName").textContent = state.lang === "th" ? p.nameEn : p.nameTh;
        document.getElementById("heroRole").textContent = pick(p, "role");
        document.getElementById("heroTagline").textContent = pick(p, "tagline");
        document.getElementById("heroLocation").textContent = pick(p, "location");
        document.getElementById("contactAddressText").textContent = pick(p, "location");
        document.getElementById("heroBioMini").textContent = pick(p, "bio");

        const phoneLink = document.getElementById("heroPhoneLink");
        phoneLink.textContent = p.phone;
        phoneLink.href = `tel:${p.phoneRaw}`;

        const emailLink = document.getElementById("heroEmailLink");
        emailLink.textContent = p.email;
        emailLink.href = `mailto:${p.email}`;

        document.getElementById("heroSnapshotCerts").innerHTML = (data.certifications || [])
            .map(
                (c) => `<div class="snapshot-cert-item">
          <strong>${escapeHtml(pick(c, "title"))}</strong>
          <span class="chip">${escapeHtml(c.level)}</span>
        </div>`
            )
            .join("");
    }

    function renderHighlights() {
        const grid = document.getElementById("highlightsGrid");
        grid.innerHTML = data.highlights
            .map((item) => {
                const val = state.lang === "en" && item.valueEn ? item.valueEn : item.value;
                return `<div class="highlight-item">
          <div class="highlight-value">${escapeHtml(val)}</div>
          <div class="highlight-label">${escapeHtml(pick(item, "label"))}</div>
        </div>`;
            })
            .join("");
    }

    function renderFilters() {
        const bar = document.getElementById("filterBar");
        bar.innerHTML = data.categories
            .map(
                (cat) => `<button type="button" class="filter-btn ${state.category === cat.id ? "active" : ""}" data-cat="${escapeHtml(cat.id)}">
          ${escapeHtml(pick(cat, "label"))}
        </button>`
            )
            .join("");

        bar.querySelectorAll(".filter-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                state.category = btn.getAttribute("data-cat");
                renderFilters();
                renderProjects();
            });
        });
    }

    function renderProjects() {
        const grid = document.getElementById("projectsGrid");
        const items =
            state.category === "all"
                ? data.projects
                : data.projects.filter((p) => p.category === state.category);

        grid.innerHTML = items
            .map((proj) => {
                const title = pick(proj, "title");
                const summary = pick(proj, "summary");
                const level = pick(proj, "level");
                const role = pick(proj, "role");
                const metricsHtml = (proj.metrics || [])
                    .map(
                        (m) => `<span class="metric-pill">${escapeHtml(pick(m, "label"))}: <strong>${escapeHtml(pick(m, "value"))}</strong></span>`
                    )
                    .join("");
                const tagsHtml = (proj.tags || [])
                    .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
                    .join("");

                const visualBg = `background: linear-gradient(135deg, #0f2942 0%, ${proj.accent || "#1d4ed8"} 100%)`;
                const imgHtml = proj.image
                    ? `<img src="${escapeHtml(proj.image)}" alt="${escapeHtml(title)}" loading="lazy" />`
                    : "";
                const photoCount = proj.gallery && proj.gallery.length
                    ? `<span class="project-photo-count">${proj.gallery.length} ${escapeHtml(t("photosUnit"))}</span>`
                    : "";
                const roleHtml = role
                    ? `<div class="project-role-line"><strong>${escapeHtml(t("rolePrefix"))}</strong> ${escapeHtml(role)}</div>`
                    : "";

                return `<article class="project-card" data-id="${escapeHtml(proj.id)}" tabindex="0" role="button">
          <div class="project-visual ${proj.image ? "has-image" : ""}" style="${visualBg}">
            ${imgHtml}
            <div class="project-visual-meta">
              <div class="project-visual-badge">${escapeHtml(level)}</div>
              <div class="project-visual-year">${escapeHtml(proj.year)}</div>
            </div>
            ${photoCount}
            ${proj.image ? "" : projectSvg(proj.icon)}
          </div>
          <div class="project-body">
            <h3 class="project-title">${escapeHtml(title)}</h3>
            <p class="project-summary">${escapeHtml(summary)}</p>
            ${roleHtml}
            <div class="project-metrics">${metricsHtml}</div>
            <div class="project-tags">${tagsHtml}</div>
          </div>
        </article>`;
            })
            .join("");

        grid.querySelectorAll(".project-card").forEach((card) => {
            const open = () => openProjectModal(card.getAttribute("data-id"));
            card.addEventListener("click", open);
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    open();
                }
            });
        });
    }

    function openProjectModal(id) {
        const proj = data.projects.find((p) => p.id === id);
        if (!proj) return;

        const visual = document.getElementById("modalVisual");
        visual.style.background = `linear-gradient(135deg, #0f2942 0%, ${proj.accent || "#1d4ed8"} 100%)`;
        visual.classList.toggle("has-image", Boolean(proj.image));
        visual.innerHTML = proj.image
            ? `<img src="${escapeHtml(proj.image)}" alt="${escapeHtml(pick(proj, "title"))}" class="modal-cover-img">`
            : projectSvg(proj.icon);

        document.getElementById("modalLevel").textContent = `${pick(proj, "level")} • ${proj.year}`;
        document.getElementById("modalTitle").textContent = pick(proj, "title");
        document.getElementById("modalSummary").textContent = pick(proj, "summary");

        const roleBox = document.getElementById("modalRoleBox");
        const roleText = pick(proj, "role");
        if (roleText) {
            document.getElementById("modalRoleText").textContent = roleText;
            roleBox.classList.remove("hidden");
        } else {
            roleBox.classList.add("hidden");
        }

        document.getElementById("modalMetrics").innerHTML = (proj.metrics || [])
            .map(
                (m) => `<span class="metric-pill">${escapeHtml(pick(m, "label"))}: <strong>${escapeHtml(pick(m, "value"))}</strong></span>`
            )
            .join("");

        const details = state.lang === "th" ? proj.detailsTh : proj.detailsEn;
        document.getElementById("modalDetails").innerHTML = (details || [])
            .map((line) => `<li>${escapeHtml(line)}</li>`)
            .join("");

        const gallerySection = document.getElementById("modalGallerySection");
        const galleryGrid = document.getElementById("modalGalleryGrid");
        if (proj.gallery && proj.gallery.length) {
            galleryGrid.innerHTML = proj.gallery
                .map(
                    (item) => `<figure class="gallery-part-card">
            <a href="${escapeHtml(item.src)}" target="_blank" rel="noopener" class="gallery-img-wrap" title="${escapeHtml(pick(item, "part"))}">
              <img src="${escapeHtml(item.src)}" alt="${escapeHtml(pick(item, "part"))}" loading="lazy" />
            </a>
            <figcaption class="gallery-part-body">
              <span class="gallery-part-badge">${escapeHtml(pick(item, "part"))}</span>
              <p class="gallery-part-caption">${escapeHtml(pick(item, "caption"))}</p>
            </figcaption>
          </figure>`
                )
                .join("");
            gallerySection.classList.remove("hidden");
        } else {
            galleryGrid.innerHTML = "";
            gallerySection.classList.add("hidden");
        }

        const noteEl = document.getElementById("modalNoPhotoNote");
        const noteText = pick(proj, "noPhotoNote");
        if (noteText) {
            noteEl.textContent = noteText;
            noteEl.classList.remove("hidden");
        } else {
            noteEl.classList.add("hidden");
        }

        document.getElementById("modalTags").innerHTML = (proj.tags || [])
            .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
            .join("");

        document.getElementById("projectModal").classList.remove("hidden");
        document.body.style.overflow = "hidden";
    }

    function closeProjectModal() {
        document.getElementById("projectModal").classList.add("hidden");
        if (document.getElementById("certModal").classList.contains("hidden")) {
            document.body.style.overflow = "";
        }
    }

    function openCertModal(item, kind) {
        if (!item) return;

        const isTraining = kind === "training";
        const typeText = isTraining
            ? pick(item, "type")
            : pick(item, "branch");
        const titleText = pick(item, "title");
        const issuerText = pick(item, "issuer");

        document.getElementById("certModalType").textContent = typeText;
        document.getElementById("certModalTitle").textContent = titleText;
        document.getElementById("certModalIssuer").textContent = issuerText;

        const metaPills = [];
        if (isTraining) {
            const dateVal = pick(item, "date");
            if (dateVal) metaPills.push(`<span class="metric-pill">${escapeHtml(t("dateLabel"))}: <strong>${escapeHtml(dateVal)}</strong></span>`);
            const hoursVal = pick(item, "hours");
            if (hoursVal) metaPills.push(`<span class="metric-pill"><strong>${escapeHtml(hoursVal)}</strong></span>`);
            const scoreVal = pick(item, "score");
            if (scoreVal) metaPills.push(`<span class="metric-pill">${escapeHtml(scoreVal)}</span>`);
        } else if (item.level) {
            metaPills.push(`<span class="metric-pill"><strong>${escapeHtml(item.level)}</strong></span>`);
        }
        if (item.certNo) {
            metaPills.push(`<span class="metric-pill">${escapeHtml(t("certNoLabel"))}: <strong>${escapeHtml(item.certNo)}</strong></span>`);
        }
        document.getElementById("certModalMeta").innerHTML = metaPills.join("");

        const actionsEl = document.getElementById("certModalActions");
        if (item.pdfUrl) {
            document.getElementById("certPdfOpenBtn").href = item.pdfUrl;
            document.getElementById("certPdfDownloadBtn").href = item.pdfUrl;
            actionsEl.classList.remove("hidden");
        } else {
            actionsEl.classList.add("hidden");
        }

        const pages = item.pages || [];
        const pagesEl = document.getElementById("certModalPages");
        pagesEl.innerHTML = pages
            .map((src, idx) => {
                const pageBadge = pages.length > 1
                    ? `<div class="cert-page-badge">${escapeHtml(t("pageLabel"))} ${idx + 1} / ${pages.length}</div>`
                    : "";
                return `<div class="cert-page-frame ${!isTraining ? "cert-page-qr" : ""}">
          ${pageBadge}
          <img src="${escapeHtml(src)}" alt="${escapeHtml(titleText)}" />
        </div>`;
            })
            .join("");

        document.getElementById("certModal").classList.remove("hidden");
        document.body.style.overflow = "hidden";
    }

    function closeCertModal() {
        document.getElementById("certModal").classList.add("hidden");
        if (document.getElementById("projectModal").classList.contains("hidden")) {
            document.body.style.overflow = "";
        }
    }

    function renderExperienceAndEducation() {
        const expList = document.getElementById("experienceList");
        expList.innerHTML = data.experience
            .map((item) => {
                const bullets = state.lang === "th" ? item.bulletsTh : item.bulletsEn;
                const org = state.lang === "en" && item.orgEn ? item.orgEn : item.org;
                return `<article class="timeline-card">
          <div class="timeline-head">
            <div class="timeline-role">${escapeHtml(pick(item, "role"))}</div>
            <div class="timeline-period">${escapeHtml(pick(item, "period"))}</div>
          </div>
          <div class="timeline-org">${escapeHtml(org)}</div>
          <ul class="bullet-list">
            ${bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
        </article>`;
            })
            .join("");

        const eduList = document.getElementById("educationList");
        eduList.innerHTML = data.education
            .map(
                (edu) => `<article class="edu-card">
          <div class="edu-degree">${escapeHtml(pick(edu, "degree"))}</div>
          <div class="edu-faculty">${escapeHtml(pick(edu, "faculty"))}</div>
          <div class="edu-school">${escapeHtml(pick(edu, "school"))}</div>
          <div class="edu-meta">
            <span>${escapeHtml(pick(edu, "period"))}</span>
            <span class="gpax-badge">GPAX ${escapeHtml(edu.gpax)}</span>
          </div>
        </article>`
            )
            .join("");
    }

    function renderCredentials() {
        const certList = document.getElementById("certificationsList");
        certList.innerHTML = (data.certifications || [])
            .map((cert, idx) => {
                const clickable = cert.pages && cert.pages.length;
                const certNoHtml = cert.certNo
                    ? `<div class="cert-no">${escapeHtml(cert.certNo)}</div>`
                    : "";
                const actionHtml = clickable
                    ? `<span class="cert-view-pill">${escapeHtml(t("verifyQrBtn"))} ↗</span>`
                    : "";
                return `<article class="cert-card ${clickable ? "is-clickable" : ""}" data-cert-idx="${idx}" ${clickable ? 'tabindex="0" role="button"' : ""}>
          <div class="cert-card-top">
            <div>
              <div class="cert-branch">${escapeHtml(pick(cert, "branch"))}</div>
              <div class="cert-title">${escapeHtml(pick(cert, "title"))}</div>
              ${certNoHtml}
            </div>
            ${actionHtml}
          </div>
        </article>`;
            })
            .join("");

        certList.querySelectorAll(".cert-card.is-clickable").forEach((card) => {
            const idx = Number(card.getAttribute("data-cert-idx"));
            const open = () => openCertModal(data.certifications[idx], "cert");
            card.addEventListener("click", open);
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    open();
                }
            });
        });

        const trainList = document.getElementById("trainingsList");
        trainList.innerHTML = (data.trainings || [])
            .map((tr, idx) => {
                const hasCert = Boolean(tr.pages && tr.pages.length);
                const subParts = [pick(tr, "issuer"), pick(tr, "date")].filter(Boolean);
                const subHtml = subParts.length
                    ? `<div class="train-meta">${escapeHtml(subParts.join(" • "))}</div>`
                    : "";
                const viewPill = hasCert
                    ? `<span class="cert-view-pill">${escapeHtml(t("viewCertBtn"))} ↗</span>`
                    : "";
                return `<article class="train-card ${hasCert ? "is-clickable" : ""}" data-train-idx="${idx}" ${hasCert ? 'tabindex="0" role="button"' : ""}>
          <div class="train-info">
            <div class="train-title">${escapeHtml(pick(tr, "title"))}</div>
            ${subHtml}
          </div>
          <div class="train-actions">
            <span class="train-hours">${escapeHtml(pick(tr, "hours"))}</span>
            ${viewPill}
          </div>
        </article>`;
            })
            .join("");

        trainList.querySelectorAll(".train-card.is-clickable").forEach((card) => {
            const idx = Number(card.getAttribute("data-train-idx"));
            const open = () => openCertModal(data.trainings[idx], "training");
            card.addEventListener("click", open);
            card.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    open();
                }
            });
        });
    }

    function renderSkills() {
        const profGrid = document.getElementById("proficiencyGrid");
        profGrid.innerHTML = (data.proficiencySkills || [])
            .map(
                (grp) => `<article class="skill-card">
          <h3>${escapeHtml(pick(grp, "group"))}</h3>
          <div class="proficiency-list">
            ${grp.items
                        .map(
                            (item) => `<div class="proficiency-row">
                  <span>${escapeHtml(pick(item, "name"))}</span>
                  <span class="level-badge level-${escapeHtml(item.tone || "info")}">${escapeHtml(pick(item, "level"))}</span>
                </div>`
                        )
                        .join("")}
          </div>
        </article>`
            )
            .join("");

        const grid = document.getElementById("skillsGrid");
        grid.innerHTML = data.skillGroups
            .map(
                (grp) => `<article class="skill-card">
          <h3>${escapeHtml(pick(grp, "title"))}</h3>
          <div class="skill-tags">
            ${grp.items.map((skill) => `<span class="skill-pill">${escapeHtml(skill)}</span>`).join("")}
          </div>
        </article>`
            )
            .join("");
    }

    function bindEvents() {
        document.getElementById("langToggle").addEventListener("click", () => {
            state.lang = state.lang === "th" ? "en" : "th";
            renderAll();
        });

        document.getElementById("themeToggle").addEventListener("click", () => {
            state.theme = state.theme === "light" ? "dark" : "light";
            document.documentElement.setAttribute("data-theme", state.theme);
            document.getElementById("themeIconSun").classList.toggle("hidden", state.theme === "dark");
            document.getElementById("themeIconMoon").classList.toggle("hidden", state.theme === "light");
        });

        document.getElementById("modalCloseBtn").addEventListener("click", closeProjectModal);
        document.getElementById("projectModal").addEventListener("click", (e) => {
            if (e.target.id === "projectModal") closeProjectModal();
        });

        document.getElementById("certModalCloseBtn").addEventListener("click", closeCertModal);
        document.getElementById("certModal").addEventListener("click", (e) => {
            if (e.target.id === "certModal") closeCertModal();
        });

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                closeCertModal();
                closeProjectModal();
            }
        });

        document.getElementById("copyContactBtn").addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(data.profile.email);
                showToast(t("copiedToast"));
            } catch {
                showToast(data.profile.email);
            }
        });
    }

    function renderAll() {
        applyStaticTranslations();
        renderProfile();
        renderHighlights();
        renderFilters();
        renderProjects();
        renderExperienceAndEducation();
        renderCredentials();
        renderSkills();
    }

    function init() {
        document.getElementById("footerYear").textContent = new Date().getFullYear();
        bindEvents();
        renderAll();
    }

    init();
})();
