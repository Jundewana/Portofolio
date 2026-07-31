document.addEventListener("DOMContentLoaded", function () {
    document.querySelector(".hamburger").addEventListener("click", function () {
      document.querySelector(".nav-list").classList.toggle("active");
    });

    function renderProjects(filter) {
      const container = document.getElementById("projects-list");
      if (!container || typeof projectsData === "undefined") return;

      const filtered =
        !filter || filter === "all"
          ? projectsData
          : projectsData.filter((project) => project.category === filter);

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
        <div class="project" data-aos="zoom-in-up" data-aos-delay="${delay}">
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
    }

    renderProjects("all");

    function staggerSkills() {
      document.querySelectorAll(".skills").forEach((group) => {
        group.querySelectorAll(".skill").forEach((skill, index) => {
          skill.setAttribute("data-aos-delay", Math.min(index * 40, 300));
        });
      });
    }
    staggerSkills();

    if (window.AOS) AOS.refresh();

    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", function () {
        filterButtons.forEach((b) => b.classList.remove("active"));
        this.classList.add("active");
        renderProjects(this.dataset.filter);
        if (window.AOS) AOS.refresh();
      });
    });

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

    
  });
  