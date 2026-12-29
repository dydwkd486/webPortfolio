(() => {
  const content = window.portfolioContent;
  const art = window.portfolioArt;
  const $ = (selector) => document.querySelector(selector);

  const escapeHtml = (value = "") =>
    String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");

  const linkAttrs = (link) =>
    `href="${escapeHtml(link.href)}"` +
    (link.href.startsWith("http") ? ' target="_blank" rel="noreferrer"' : "") +
    (link.download ? " download" : "");

  const icons = {
    email: '<rect x="3" y="5" width="18" height="14" rx="4"/><path d="M4 8l8 6 8-6"/>',
    github: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.500 6l-3 12"/>',
    resume: '<path d="M14 3H8a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8zM14 3v5h5M9 13h6M9 17h4"/>',
  };

  const renderText = () => {
    document.title = content.meta.title;
    $('meta[name="description"]').setAttribute("content", content.meta.description);

    document.querySelectorAll("[data-text]").forEach((node) => {
      const value = node.dataset.text.split(".").reduce((data, key) => data?.[key], content.profile);
      if (value) node.textContent = value;
    });

    document.querySelectorAll("[data-link]").forEach((node) => {
      const link = content.contactLinks.find((item) => item.id === node.dataset.link);
      if (link) node.href = link.href;
    });

    $("#year").textContent = new Date().getFullYear();
  };

  const renderWork = () => {
    $("#gallery").innerHTML = content.projects
      .map(
        (project, index) => `
          <article class="piece">
            <button class="piece-open" type="button" data-project="${index}" aria-haspopup="dialog">
              <span class="piece-picture">${art[project.art]}</span>
              <span class="piece-head">
                <span class="piece-title">${escapeHtml(project.name)}</span>
                <span class="piece-more">자세히</span>
              </span>
              <span class="piece-summary">${escapeHtml(project.summary)}</span>
              <span class="piece-meta">${escapeHtml(project.period)}, ${escapeHtml(project.badge)}</span>
            </button>
          </article>`,
      )
      .join("");

    $("#footer-work").innerHTML = content.projects
      .map((project, index) => `<li><a href="#work" data-project="${index}">${escapeHtml(project.name)}</a></li>`)
      .join("");
  };

  const renderCareer = () => {
    $("#career-list").innerHTML = content.career
      .map(
        (item) => `
          <li>
            <div><strong>${escapeHtml(item.company)}</strong><time>${escapeHtml(item.period)}</time></div>
            <div>
              <p>${escapeHtml(item.summary)}</p>
              <ul>${item.roles.map((role) => `<li>${escapeHtml(role)}</li>`).join("")}</ul>
            </div>
          </li>`,
      )
      .join("");
  };

  const renderContact = () => {
    $("#channels").innerHTML = content.contactLinks
      .map(
        (link) => `
          <a class="channel" ${linkAttrs(link)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">${icons[link.id]}</svg>
            <strong>${escapeHtml(link.label)}</strong>
            <span>${escapeHtml(link.note)}</span>
          </a>`,
      )
      .join("");

    $("#footer-contact").innerHTML = content.contactLinks
      .map((link) => `<li><a ${linkAttrs(link)}>${escapeHtml(link.label)}</a></li>`)
      .join("");
  };

  const detailMarkup = (project) => {
    const { images = [], drawingCaption, overview, tasks, result } = project.detail;
    const shots = images.length
      ? images
          .map(
            (image) => `
              <figure>
                <a href="${escapeHtml(image.src)}" target="_blank" title="원본 크기로 보기">
                  <img src="${escapeHtml(image.src)}" alt="${escapeHtml(image.alt)}" />
                </a>
                <figcaption>${escapeHtml(image.caption)}</figcaption>
              </figure>`,
          )
          .join("")
      : `<figure><div class="drawing">${art[project.art]}</div><figcaption>${escapeHtml(drawingCaption)}</figcaption></figure>`;

    return `
      <div class="detail-bar">
        <span>${escapeHtml(project.badge)}, ${escapeHtml(project.period)}</span>
        <button class="detail-close" type="button" aria-label="닫기" data-close>
          <svg viewBox="0 0 18 18" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15"/></svg>
        </button>
      </div>
      <div class="detail-body" tabindex="-1">
        <h2 id="detail-title">${escapeHtml(project.title)}</h2>
        <p class="detail-overview">${escapeHtml(project.description)}</p>
        <div class="shots">${shots}</div>
        <div class="detail-columns">
          <div><h3>맡은 일</h3><ul>${tasks.map((task) => `<li>${escapeHtml(task)}</li>`).join("")}</ul></div>
          <div><h3>어떻게 풀었나</h3><p>${escapeHtml(overview)}</p></div>
          <div><h3>기여한 부분</h3><p>${escapeHtml(project.impact)}</p></div>
          <div><h3>성과와 배운 점</h3><p>${escapeHtml(result)}</p></div>
        </div>
        <ul class="stack" aria-label="사용 기술">${project.pills.map((pill) => `<li>${escapeHtml(pill)}</li>`).join("")}</ul>
      </div>`;
  };

  const bindDetail = () => {
    const dialog = $("#detail");

    document.addEventListener("click", (event) => {
      const opener = event.target.closest("[data-project]");
      if (opener) {
        event.preventDefault();
        dialog.innerHTML = detailMarkup(content.projects[Number(opener.dataset.project)]);
        document.documentElement.style.overflow = "hidden";
        dialog.showModal();
        return;
      }
      // 닫기 버튼 또는 팝업 바깥
      if (event.target.closest("[data-close]") || event.target === dialog) dialog.close();
    });

    dialog.addEventListener("close", () => {
      document.documentElement.style.overflow = "";
    });
  };

  // 서버가 없으므로 메일 앱에 내용을 채워 엽니다.
  const bindForm = () => {
    const form = $("#message-form");
    const messages = {
      name: () => "이름을 적어 주세요.",
      email: (field) =>
        field.validity.valueMissing ? "답장받을 이메일을 적어 주세요." : "이메일 형식을 확인해 주세요. 예: you@example.com",
      message: () => "메시지를 적어 주세요.",
    };
    const fields = Object.keys(messages).map((name) => form.elements[name]);

    const check = (field) => {
      const ok = field.checkValidity() && field.value.trim() !== "";
      field.setAttribute("aria-invalid", String(!ok));
      $(`#e-${field.name}`).textContent = ok ? "" : messages[field.name](field);
      return ok;
    };

    fields.forEach((field) =>
      field.addEventListener("input", () => {
        if (field.getAttribute("aria-invalid") === "true") check(field);
      }),
    );

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const wrong = fields.filter((field) => !check(field));
      if (wrong.length) {
        wrong[0].focus();
        return;
      }
      const [name, email, message] = fields.map((field) => field.value.trim());
      const address = content.contactLinks.find((link) => link.id === "email").href;
      const subject = encodeURIComponent(`[포트폴리오] ${name}님의 메시지`);
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
      window.location.href = `${address}?subject=${subject}&body=${body}`;
      $("#form-status").textContent = "메일 앱이 열리지 않으면 위의 이메일 주소로 보내 주세요.";
    });
  };

  const bindHeroSize = () => {
    const picture = $(".hero-picture");
    new ResizeObserver(() => {
      $("#hero-size").textContent = `${Math.round(picture.clientWidth)} × ${Math.round(picture.clientHeight)}`;
    }).observe(picture);
  };

  const bindRise = () => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".piece").forEach((piece) => {
      piece.classList.add("will-rise");
      observer.observe(piece);
    });
  };

  renderText();
  renderWork();
  renderCareer();
  renderContact();
  bindDetail();
  bindForm();
  bindHeroSize();
  bindRise();
})();
