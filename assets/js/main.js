document.addEventListener("DOMContentLoaded", function () {
    document.querySelector(".hamburger").addEventListener("click", function () {
      document.querySelector(".nav-list").classList.toggle("active");
    });

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---- Modal ----
    const modalOverlay = document.getElementById("modal-overlay");
    const modalContent = document.getElementById("modal-content");
    const modalClose = document.getElementById("modal-close");

    function showModal(html) {
      modalContent.innerHTML = html;
      modalOverlay.classList.add("active");
      document.body.style.overflow = "hidden";
    }

    function closeModal() {
      modalOverlay.classList.remove("active");
      document.body.style.overflow = "";
    }

    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modalOverlay) {
      modalOverlay.addEventListener("click", function (event) {
        if (event.target === modalOverlay) closeModal();
      });
    }
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeModal();
    });

    function buildProjectModalContent(project) {
      const imageHtml = project.image
        ? `<img src="${project.image}" alt="${project.title}" class="modal-img" />`
        : `<div class="modal-img project-img-placeholder">${project.emoji || "💻"}</div>`;

      const tagsHtml =
        project.tags && project.tags.length
          ? `<div class="project-tags">${project.tags
              .map((tag) => `<span class="tag">${tag}</span>`)
              .join("")}</div>`
          : "";

      const linkHtml = project.link
        ? `<a rel="noopener" href="${project.link}" class="btn btn-block" target="_blank">View Project</a>`
        : `<span class="btn btn-block btn-disabled">${project.linkLabel || "No public link yet"}</span>`;

      return `
        ${imageHtml}
        ${tagsHtml}
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        ${linkHtml}
      `;
    }

    // ---- Tilt effect (mouse-follow 3D tilt on cards) ----
    function enableTilt(selector) {
      if (prefersReducedMotion) return;
      document.querySelectorAll(selector).forEach((card) => {
        card.addEventListener("mousemove", function (event) {
          const rect = card.getBoundingClientRect();
          const x = event.clientX - rect.left;
          const y = event.clientY - rect.top;
          const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -6;
          const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 6;
          card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-0.1875rem)`;
        });
        card.addEventListener("mouseleave", function () {
          card.style.transform = "";
        });
      });
    }

    // ---- Projects ----
    let currentProjects = [];

    function renderProjects(filter) {
      const container = document.getElementById("projects-list");
      if (!container || typeof projectsData === "undefined") return;

      const filtered =
        !filter || filter === "all"
          ? projectsData
          : projectsData.filter((project) => project.category === filter);

      currentProjects = filtered;

      container.innerHTML = filtered
        .map((project, index) => {
          const imageHtml = project.image
            ? `<img src="${project.image}" alt="${project.title}" class="project-img" loading="lazy" />`
            : `<div class="project-img project-img-placeholder">${project.emoji || "💻"}</div>`;

          const linkHtml = project.link
            ? `<a rel="noopener" href="${project.link}" class="btn btn-block" target="_blank">View Project</a>`
            : `<span class="btn btn-block btn-disabled">${project.linkLabel || "No public link yet"}</span>`;

          const tagsHtml =
            project.tags && project.tags.length
              ? `<div class="project-tags">${project.tags
                  .map((tag) => `<span class="tag">${tag}</span>`)
                  .join("")}</div>`
              : "";

          const delay = Math.min(index * 80, 400);

          return `
        <div class="project" data-aos="zoom-in-up" data-aos-delay="${delay}" data-index="${index}">
          ${imageHtml}
          <div class="project-text">
            ${tagsHtml}
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            ${linkHtml}
          </div>
        </div>
      `;
        })
        .join("");

      enableTilt("#projects-list .project");
    }

    renderProjects("all");

    const projectsList = document.getElementById("projects-list");
    if (projectsList) {
      projectsList.addEventListener("click", function (event) {
        if (event.target.closest("a, .btn-disabled")) return;
        const card = event.target.closest(".project");
        if (!card) return;
        const project = currentProjects[Number(card.dataset.index)];
        if (project) showModal(buildProjectModalContent(project));
      });
    }

    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", function () {
        filterButtons.forEach((b) => b.classList.remove("active"));
        this.classList.add("active");
        renderProjects(this.dataset.filter);
        if (window.AOS) AOS.refresh();
      });
    });

    function staggerSkills() {
      document.querySelectorAll(".skills").forEach((group) => {
        group.querySelectorAll(".skill").forEach((skill, index) => {
          skill.setAttribute("data-aos-delay", Math.min(index * 40, 300));
        });
      });
    }
    staggerSkills();

    if (window.AOS) AOS.refresh();

    const yearEl = document.getElementById("current-year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    function typeEffect(element, speed, callback) {
      const text = element.innerHTML;
      element.innerHTML = "";
      let i = 0;
      const timer = setInterval(function () {
        if (i < text.length) {
          element.append(text.charAt(i));
          i++;
        } else {
          clearInterval(timer);
          if (callback) callback();
        }
      }, speed);
    }

    function addDots(element, interval) {
      let dots = "";
      setInterval(function () {
        if (dots.length < 3) {
          dots += ".";
        } else {
          dots = "";
        }
        element.innerHTML = element.innerHTML.replace(/\.*$/, dots);
      }, interval);
    }

    const title = document.getElementById("jumbotron-title");
    const description = document.getElementById("jumbotron-description");

    typeEffect(title, 100);
    setTimeout(() => {
      typeEffect(description, 100, () => {
        addDots(description, 500);
      });
    }, title.innerHTML.length * 100 + 500);

    const btnRedirect = document.querySelectorAll('a[href^="#"]');
    const navbarHeight = document.querySelector("nav").offsetHeight;

    btnRedirect.forEach((btn) => {
      btn.addEventListener("click", function (event) {
        event.preventDefault();
        const targetId = this.getAttribute("href").substring(1);
        const targetElement = document.getElementById(targetId);
        const targetPosition =
          targetElement.getBoundingClientRect().top +
          window.scrollY -
          navbarHeight -
          20;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });

        document.querySelector(".nav-list").classList.remove("active");
      });
    });

    // ---- Scrollspy: highlight active nav link ----
    const sections = ["about", "skills", "projects", "personal-info", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const navLinks = document.querySelectorAll(".nav-list a");

    function updateActiveNavLink() {
      let activeId = sections[0] ? sections[0].id : null;
      let bestOffset = -Infinity;
      const scrollPosition = window.scrollY + navbarHeight + 40;

      // Pick the section closest to (but not past) the current scroll position —
      // not just the last match in list order, since aside sections (Personal Info,
      // Contact) sit beside a shorter column and have a much smaller offsetTop than
      // Projects further down the main column.
      sections.forEach((section) => {
        if (section.offsetTop <= scrollPosition && section.offsetTop > bestOffset) {
          activeId = section.id;
          bestOffset = section.offsetTop;
        }
      });

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + activeId);
      });
    }

    // ---- Scroll progress bar + back-to-top button ----
    const scrollProgress = document.getElementById("scroll-progress");
    const backToTop = document.getElementById("back-to-top");

    function updateScrollUI() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      if (scrollProgress) scrollProgress.style.width = progress + "%";
      if (backToTop) backToTop.classList.toggle("visible", scrollTop > 400);

      updateActiveNavLink();
    }

    window.addEventListener("scroll", updateScrollUI);
    updateScrollUI();

    if (backToTop) {
      backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  });
