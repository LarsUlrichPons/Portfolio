document.addEventListener("DOMContentLoaded", () => {

    const loader = document.getElementById("loader");
    const portfolio = document.getElementById("portfolio");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    // === 1. DIGITAL SCRAMBLE EFFECT ===
    const scrambleLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+1234567890";
    function digitalScramble(element) {
        if (!element.dataset.value) element.dataset.value = element.innerText;
        const originalText = element.dataset.value;
        let iterations = 0;

        clearInterval(element.scrambleInterval);
        element.scrambleInterval = setInterval(() => {
            element.innerText = originalText.split("")
                .map((letter, index) => {
                    if (letter === " ") return " ";
                    if (index < iterations) return originalText[index];
                    return scrambleLetters[Math.floor(Math.random() * scrambleLetters.length)];
                })
                .join("");

            if (iterations >= originalText.length) {
                clearInterval(element.scrambleInterval);
                element.innerText = originalText;
            }
            iterations += 1 / 2;
        }, 30);
    }

    // === 2. LOADING SCREEN ===
    setTimeout(() => {
        loader.style.opacity = "0";
        setTimeout(() => {
            loader.style.display = "none";
            portfolio.style.display = "block";
            document.getElementById("about").classList.add("in-view");
            const mainName = document.querySelector(".name");
            if (mainName) digitalScramble(mainName);
        }, 500);
    }, 2200);

    // === 3. NAVBAR GLASSMORPHISM, ACTIVE STATE & SCROLL REVEAL ===
    const navbar = document.getElementById("navbar");
    const homeSection = document.getElementById("about");
    const sections = document.querySelectorAll(".scroll-section");

    portfolio.addEventListener("scroll", () => {
        if (!navbar || !homeSection) return;
        const threshold = Math.max(80, homeSection.offsetHeight - 140);
        navbar.classList.toggle("scrolled", portfolio.scrollTop > threshold);
    });

    const sectionIO = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("in-view");
            const id = entry.target.getAttribute("id");
            const navTarget = id === "videos" ? "projects" : id;
            const activeLink = document.querySelector(`.nav-links > li > a[href="#${navTarget}"]`);
            if (activeLink) {
                document.querySelectorAll(".nav-links > li > a").forEach(link => link.classList.remove("active"));
                activeLink.classList.add("active");
            }
            const title = entry.target.querySelector("h2");
            if (title) digitalScramble(title);
        });
    }, { root: portfolio, threshold: 0.15 });

    sections.forEach(s => sectionIO.observe(s));

    // === 4. PROJECTS SHOWCASE (DEVELOPMENT) ===
    const GITHUB = "https://github.com/LarsUlrichPons";
    const projects = [
        {
            title: "KAZUHA Fanpage", kind: "Web · Editorial Tribute", logo: "Assets/projects-logo/kazuha.png",
            repo: "https://github.com/LarsUlrichPons/kazuha-fanpage",
            brief: "A minimalist, magazine-style editorial fanpage for Nakamura Kazuha (LE SSERAFIM), built with React, TypeScript, Vite, and Tailwind CSS.",
            detail: "A responsive single-page editorial tribute site dedicated to Nakamura Kazuha of LE SSERAFIM. Designed to feel like a modern print magazine with a full-viewport hero cutout, custom monogram splash screen, scroll-reveal animations, and clickable Spotify discography links.",
            role: "Design, Frontend & UI/UX",
            year: "2026",
            facts: [["Platform", "Web Application"], ["Style", "Editorial / Magazine"], ["Built with", "React · Vite"]],
            features: [
                "Full-viewport editorial hero with layered serif typography and ambient radial gradients",
                "Custom ZUHA monogram SVG logo, favicon, and animated click-to-skip intro screen",
                "Alternating career timeline, 4:5 gallery grid, and curated milestone updates",
                "Interactive album discography cards linking directly to Spotify"
            ],
            tech: ["React", "TypeScript", "Vite", "Tailwind CSS"]
        },
        {
            title: "KROOKED Clothing", kind: "Web · E-commerce (PBL)", logo: "Assets/projects-logo/krooked_logo.png",
            repo: "https://github.com/LarsUlrichPons/Krooked-Clothing-Website",
            brief: "PBL project for Web Application — a full-stack clothing storefront and admin dashboard built with plain PHP, MySQL, and vanilla JS.",
            detail: "A Problem-Based Learning (PBL) web application project similar in scope to Cliftunes, delivering a complete customer storefront and back-office admin dashboard for a clothing brand using plain PHP, MySQL, and vanilla JavaScript.",
            role: "Full-Stack, Database & UI/UX",
            year: "2023–2024",
            facts: [["Platform", "Web Application"], ["Type", "PBL Project"], ["Built with", "PHP · MySQL"]],
            features: [
                "Storefront with category filtering, live search, hover photo swaps, and per-size stock checks",
                "Customer accounts with 6-digit e-mail verification, password reset, and order tracking",
                "4-step checkout supporting Cash on Delivery and GCash receipt upload",
                "Separate Admin back office with 7-day sales charts and receipt review"
            ],
            tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"]
        },
        {
            title: "Cliftunes", kind: "Web & Mobile · E-commerce", logo: "Assets/projects-logo/cliftunes_logo.png",
            repo: "https://github.com/LarsUlrichPons/CliftonGuitars",
            brief: "Cross-platform web and mobile e-commerce app for Clifton Guitars with dedicated customer and admin modules.",
            detail: "A cross-platform e-commerce app for Clifton Guitars modernizing digital sales, order fulfillment, and inventory analytics.",
            role: "PM, System Analyst & Frontend",
            year: "2026",
            facts: [["Platform", "Web · Mobile"], ["Genre", "E-commerce"], ["Built with", "React Native"]],
            features: [
                "Sign-up with email verification and OTP password recovery",
                "Searchable catalog with category, brand, price, and stock filters",
                "Cart, wishlist, and checkout via Cash on Delivery or GCash",
                "Admin dashboard with KPIs, inventory management, and PDF/CSV reports"
            ],
            tech: ["TypeScript", "React Native", "Expo", "Supabase"]
        },
        {
            title: "Lost", kind: "PC · Horror", logo: "Assets/projects-logo/lost_logo.png",
            repo: "",
            brief: "Atmospheric single-player horror game where you collect 10 documents and escape an abandoned hospital.",
            detail: "Lost is an atmospheric, single-player horror experience built in Unity where players collect 10 documents while evading a relentless entity.",
            role: "Game Developer",
            year: "2025",
            facts: [["Platform", "PC"], ["Genre", "Horror"], ["Built with", "Unity"]],
            features: ["Atmospheric horror", "Single-player experience", "Collect 10 documents", "Escape an abandoned hospital"],
            tech: ["Unity", "C#"]
        },
        {
            title: "Asylum", kind: "PC · Co-op Survival Horror", logo: "Assets/projects-logo/asylum_logo.png",
            repo: "",
            brief: "PS1-style co-op survival horror for 1–6 players with GOAP-driven enemy AI and procedural hospital layouts.",
            detail: "A PC retro PlayStation 1-styled cooperative tactical survival game set in an abandoned psychiatric hospital.",
            role: "Level Designer, Analyst & PM",
            year: "2026",
            facts: [["Platform", "PC"], ["Genre", "Co-op survival horror"], ["Built with", "Unity"]],
            features: [
                "Steam lobbies with server-authoritative multiplayer",
                "Procedurally generated hospital from modular room prefabs",
                "Enemy AI reacting to sight, proximity, and microphone loudness",
                "Proximity voice chat and co-op puzzles"
            ],
            tech: ["Unity", "C#", "Steamworks"]
        }
    ];

    const tagIcons = {
        "React": "fab fa-react", "React Native": "fab fa-react", "Unity": "fab fa-unity",
        "Supabase": "fas fa-database", "C#": "fas fa-hashtag", "Steamworks": "fab fa-steam",
        "Expo": "fas fa-mobile-screen", "TypeScript": "fas fa-code", "PHP": "fab fa-php",
        "MySQL": "fas fa-database", "HTML": "fab fa-html5", "CSS": "fab fa-css3-alt",
        "JavaScript": "fab fa-js", "Tailwind CSS": "fas fa-wind", "Vite": "fas fa-bolt"
    };
    const tag = t => `<span class="proj-tag"><i class="${tagIcons[t] || "fas fa-code"}"></i>${t}</span>`;

    const modal = document.getElementById("projModal");
    const pmBody = document.getElementById("pmBody");
    const pmClose = modal.querySelector(".proj-modal__close");
    let modalOpen = false;

    function openProject(p) {
        pmBody.innerHTML = `
            <div class="case-media"><img src="${p.logo}" alt="${p.title}"></div>
            <span class="case-kind">${p.kind}</span>
            <h3 class="case-title" id="pmTitle">${p.title}</h3>
            <p class="case-sum">${p.detail}</p>
            ${p.role ? `<p class="case-role"><b>My role:</b> ${p.role}</p>` : ""}
            <dl class="case-facts">${p.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>
            <p class="proj-label">Key features</p>
            <ul class="case-points">${p.features.map(f => `<li>${f}</li>`).join("")}</ul>
            <div class="case-tech">
                <p class="proj-label"><i class="fas fa-layer-group"></i> Technologies Used</p>
                <div class="case-tags">${p.tech.map(tag).join("")}</div>
            </div>
            <div class="proj-actions">
                <a class="btn btn-primary" href="${p.repo || GITHUB}" target="_blank" rel="noopener"><i class="fab fa-github"></i> ${p.repo ? "Source Code" : "View GitHub"}</a>
            </div>`;
        modalOpen = true;
        portfolio.style.overflowY = "hidden";
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        pmBody.scrollTop = 0;
        pmClose.focus();
    }

    function closeProject() {
        if (!modalOpen) return;
        modalOpen = false;
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
        portfolio.style.overflowY = "";
    }

    const projStage = document.getElementById("projStage");
    const projThumbs = document.getElementById("projThumbs");
    const projPrev = document.getElementById("projPrev");
    const projNext = document.getElementById("projNext");
    let projIdx = 0;

    function renderProjShowcase() {
        const p = projects[projIdx];
        projStage.innerHTML = `
            <div class="sc-media">
                <img src="${p.logo}" alt="${p.title}">
            </div>
            <div class="sc-info">
                <h3 class="sc-title">${p.title}</h3>
                <span class="sc-badge">${p.kind}</span>
                <p class="sc-desc">${p.brief}</p>
                <div class="sc-meta">
                    ${p.role ? `<div class="sc-meta-row"><span>Role</span><span>${p.role}</span></div>` : ""}
                    ${p.year ? `<div class="sc-meta-row"><span>Year</span><span>${p.year}</span></div>` : ""}
                </div>
                <div class="sc-tags">${p.tech.map(t => `<span class="sc-tag">${t}</span>`).join("")}</div>
                <div class="sc-actions">
                    <button type="button" class="sc-btn primary" id="openCaseStudy">Overview <i class="fa-solid fa-arrow-right"></i></button>
                    <a href="${p.repo || GITHUB}" target="_blank" rel="noopener" class="sc-btn"><i class="fab fa-github"></i> ${p.repo ? "GitHub" : "Profile"}</a>
                </div>
            </div>`;

        projThumbs.innerHTML = projects.map((item, i) => `
            <button type="button" class="sc-thumb${i === projIdx ? " active" : ""}" data-idx="${i}" role="tab" aria-selected="${i === projIdx}">
                <img src="${item.logo}" alt="${item.title}" loading="lazy">
                <span>${item.title}</span>
            </button>`).join("");

        projPrev.disabled = projects.length <= 1;
        projNext.disabled = projects.length <= 1;
        document.getElementById("openCaseStudy").addEventListener("click", () => openProject(p));
    }

    projPrev.addEventListener("click", () => { projIdx = (projIdx - 1 + projects.length) % projects.length; renderProjShowcase(); });
    projNext.addEventListener("click", () => { projIdx = (projIdx + 1) % projects.length; renderProjShowcase(); });
    projThumbs.addEventListener("click", e => {
        const btn = e.target.closest(".sc-thumb");
        if (!btn) return;
        projIdx = Number(btn.dataset.idx);
        renderProjShowcase();
    });
    renderProjShowcase();

    pmClose.addEventListener("click", closeProject);
    modal.addEventListener("click", e => { if (e.target === modal) closeProject(); });
    document.addEventListener("keydown", e => {
        if (modalOpen && e.key === "Escape") { playFF7Sound("cancel"); closeProject(); }
    });

    // === 5. VIDEO EDITING SHOWCASE (INLINE EMBED) ===
    const videos = [
        {
            title: "Algorithm and Complexity Short Form",
            cat: "Short Form",
            duration: "0:46",
            tool: "DaVinci Resolve",
            youtubeId: "h1kDocukc5k",
            thumb: "https://img.youtube.com/vi/h1kDocukc5k/hqdefault.jpg",
            desc: "A concise 46-second breakdown of the core algorithm and complexity concepts applied in our Elective 2 project, edited with tight pacing for quick, clear storytelling.",
            url: "https://youtube.com/shorts/h1kDocukc5k"
        }
    ];

    const vidStage = document.getElementById("vidStage");
    const vidThumbs = document.getElementById("vidThumbs");
    const vidPrev = document.getElementById("vidPrev");
    const vidNext = document.getElementById("vidNext");
    let vidIdx = 0;

    function renderVidShowcase() {
        const v = videos[vidIdx];
        const mediaHTML = v.youtubeId
            ? `<iframe
                    src="https://www.youtube.com/embed/${v.youtubeId}?rel=0"
                    title="${v.title}"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowfullscreen>
               </iframe>`
            : `<img src="${v.thumb}" alt="${v.title}">`;

        vidStage.innerHTML = `
            <div class="sc-media">
                ${mediaHTML}
            </div>
            <div class="sc-info">
                <h3 class="sc-title">${v.title}</h3>
                <span class="sc-badge">${v.cat}</span>
                <p class="sc-desc">${v.desc}</p>
                <div class="sc-meta">
                    <div class="sc-meta-row"><span>Tool</span><span>${v.tool}</span></div>
                    <div class="sc-meta-row"><span>Length</span><span>${v.duration}</span></div>
                </div>
                <div class="sc-tags">
                    <span class="sc-tag">${v.cat}</span>
                    <span class="sc-tag">${v.tool}</span>
                </div>
                <div class="sc-actions">
                    <a href="${v.url}" target="_blank" rel="noopener" class="sc-btn primary"><i class="fab fa-youtube"></i> Watch on YouTube</a>
                </div>
            </div>`;

        vidThumbs.innerHTML = videos.map((item, i) => `
            <button type="button" class="sc-thumb${i === vidIdx ? " active" : ""}" data-idx="${i}" role="tab" aria-selected="${i === vidIdx}">
                <img src="${item.thumb}" alt="${item.title}" loading="lazy">
                <span>${item.title}</span>
            </button>`).join("");

        vidPrev.disabled = videos.length <= 1;
        vidNext.disabled = videos.length <= 1;
    }

    vidPrev.addEventListener("click", () => { vidIdx = (vidIdx - 1 + videos.length) % videos.length; renderVidShowcase(); });
    vidNext.addEventListener("click", () => { vidIdx = (vidIdx + 1) % videos.length; renderVidShowcase(); });
    vidThumbs.addEventListener("click", e => {
        const btn = e.target.closest(".sc-thumb");
        if (!btn) return;
        vidIdx = Number(btn.dataset.idx);
        renderVidShowcase();
    });
    renderVidShowcase();

    // === 6. LEARNING STACK MARQUEE ===
    const stackItems = [
        { name: "HTML5", cat: "dev", tag: "Web", icon: "fab fa-html5" },
        { name: "CSS3", cat: "dev", tag: "Web", icon: "fab fa-css3-alt" },
        { name: "JavaScript", cat: "dev", tag: "Language", icon: "fab fa-js" },
        { name: "TypeScript", cat: "dev", tag: "Language", icon: "fas fa-code" },
        { name: "PHP", cat: "dev", tag: "Backend", icon: "fab fa-php" },
        { name: "MySQL", cat: "dev", tag: "Database", icon: "fas fa-database" },
        { name: "React Native", cat: "dev", tag: "Mobile & Web", icon: "fab fa-react" },
        { name: "Tailwind CSS", cat: "dev", tag: "Styling", icon: "fas fa-wind" },
        { name: "Expo", cat: "dev", tag: "Mobile", icon: "fas fa-mobile-screen" },
        { name: "Supabase", cat: "dev", tag: "Backend", icon: "fas fa-database" },
        { name: "Node.js", cat: "dev", tag: "Runtime", icon: "fab fa-node-js" },
        { name: "C#", cat: "game", tag: "Language", icon: "fas fa-hashtag" },
        { name: "Unity", cat: "game", tag: "Engine", icon: "fab fa-unity" },
        { name: "Steamworks", cat: "game", tag: "SDK", icon: "fab fa-steam" },
        { name: "Git", cat: "tools", tag: "Version Control", icon: "fab fa-git-alt" },
        { name: "GitHub", cat: "tools", tag: "Platform", icon: "fab fa-github" },
        { name: "VS Code", cat: "tools", tag: "IDE", icon: "fas fa-terminal" },
        { name: "Figma", cat: "tools", tag: "UI/UX", icon: "fab fa-figma" },
        { name: "Vercel", cat: "tools", tag: "Deploy", icon: "fas fa-cloud" },
        { name: "DaVinci Resolve", cat: "creative", tag: "Video", icon: "fas fa-film" },
        { name: "ChatGPT", cat: "tools", tag: "AI", icon: "fa-brands fa-openai" },
        { name: "Claude", cat: "tools", tag: "AI", icon: "fas fa-comment-dots" }
    ];

    const metricProjects = document.getElementById("metricProjects");
    const metricTools = document.getElementById("metricTools");
    if (metricProjects) metricProjects.textContent = projects.length;
    if (metricTools) metricTools.textContent = stackItems.length;

    const di = n => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${n}/${n}-original.svg`;
    const si = (n, hex = "") => `https://cdn.simpleicons.org/${n}${hex ? "/" + hex : ""}`;
    const logos = {
        "C#": di("csharp"), "TypeScript": di("typescript"), "JavaScript": di("javascript"),
        "PHP": di("php"), "MySQL": di("mysql"), "Unity": si("unity", "ffffff"),
        "Steamworks": si("steam", "ffffff"), "HTML5": di("html5"), "CSS3": di("css3"),
        "React Native": di("react"), "Tailwind CSS": di("tailwindcss"), "Expo": si("expo", "ffffff"),
        "Supabase": di("supabase"), "Node.js": di("nodejs"), "Git": di("git"),
        "GitHub": si("github", "ffffff"), "VS Code": di("vscode"), "Figma": di("figma"),
        "Vercel": si("vercel", "ffffff"), "DaVinci Resolve": si("davinciresolve", "ffffff"),
        "Claude": si("claude")
    };

    const filterTabs = [
        { id: "all", label: "All Stack" },
        { id: "dev", label: "Web & Mobile" },
        { id: "game", label: "Game Dev" },
        { id: "tools", label: "Tools & AI" },
        { id: "creative", label: "Multimedia" }
    ];

    const stackFiltersEl = document.getElementById("stackFilters");
    const stackMarqueeEl = document.getElementById("stackMarquee");

    function buildPill(item) {
        const fb = `<i class="${item.icon}"></i>`;
        const visual = logos[item.name]
            ? `<img src="${logos[item.name]}" alt="" loading="lazy" data-fb='${fb}' onerror="this.outerHTML=this.dataset.fb">`
            : fb;
        return `<div class="mq-pill"><div class="mq-icon">${visual}</div><div class="mq-meta"><span class="mq-name">${item.name}</span><span class="mq-tag">${item.tag}</span></div></div>`;
    }

    function renderMarquee(filter = "all") {
        const items = filter === "all" ? stackItems : stackItems.filter(i => i.cat === filter);
        let base = [...items];
        while (base.length < 8) base = base.concat(items);
        const mid = Math.ceil(base.length / 2);
        const row1 = base.slice(0, mid);
        const row2 = base.slice(mid).length ? base.slice(mid) : [...row1].reverse();

        const makeRow = (list, reverse = false) => {
            const trackHTML = list.map(buildPill).join("");
            const dur = Math.max(22, list.length * 3.8);
            return `<div class="mq-row${reverse ? " reverse" : ""}" style="--dur:${dur}s"><div class="mq-track">${trackHTML}</div><div class="mq-track" aria-hidden="true">${trackHTML}</div></div>`;
        };
        stackMarqueeEl.innerHTML = makeRow(row1, false) + makeRow(row2, true);
    }

    stackFiltersEl.innerHTML = filterTabs.map((tab, idx) => `
        <button type="button" class="stack-tab${idx === 0 ? " active" : ""}" data-filter="${tab.id}">${tab.label}</button>`).join("");

    stackFiltersEl.addEventListener("click", e => {
        const btn = e.target.closest(".stack-tab");
        if (!btn) return;
        stackFiltersEl.querySelectorAll(".stack-tab").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderMarquee(btn.dataset.filter);
    });
    renderMarquee("all");

    // === 7. SECURE CONTACT LINKS ===
    document.querySelectorAll(".secure-link").forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const realLink = atob(this.getAttribute("data-secure"));
            if (realLink.startsWith("http")) window.open(realLink, "_blank");
            else window.location.href = realLink;
        });
    });

    // === 8. SMOOTH ANCHOR LINKS ===
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        const id = a.getAttribute("href");
        if (id.length < 2) return;
        a.addEventListener("click", e => {
            const target = document.querySelector(id);
            if (!target) return;
            e.preventDefault();
            target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
        });
    });

    // === 9. CUSTOM CURSOR ===
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const root = document.documentElement;
        const dot = document.createElement("div");
        const ring = document.createElement("div");
        dot.className = "cursor-dot";
        ring.className = "cursor-ring";
        document.body.append(ring, dot);
        root.classList.add("has-custom-cursor");

        let x = -100, y = -100, rx = x, ry = y, shown = false;
        document.addEventListener("mousemove", (e) => {
            x = e.clientX; y = e.clientY;
            dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            if (!shown) { shown = true; rx = x; ry = y; root.classList.add("cursor-active"); }
        });
        (function follow() {
            rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
            ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
            requestAnimationFrame(follow);
        })();
        document.addEventListener("mouseover", (e) => {
            root.classList.toggle("cursor-hover", !!e.target.closest("a, button, .sc-thumb, .sc-arrow, .sc-btn"));
        });
    }

    // === 10. CONSTELLATION BACKGROUND ===
    const cv = document.createElement("canvas");
    cv.id = "bg-canvas";
    document.body.prepend(cv);
    const ctx = cv.getContext("2d");
    const mouse = { x: -999, y: -999 };
    let W, H, dots = [];

    function spawn() {
        const dpr = Math.min(devicePixelRatio || 1, 2);
        W = innerWidth; H = innerHeight;
        cv.width = W * dpr; cv.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const n = Math.max(25, Math.min(70, Math.round(W * H / 22000)));
        dots = Array.from({ length: n }, () => ({
            x: Math.random() * W, y: Math.random() * H,
            vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25, r: Math.random() * 1.1 + 0.6
        }));
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);
        for (const d of dots) {
            d.x += d.vx; d.y += d.vy;
            if (d.x < -10) d.x = W + 10; else if (d.x > W + 10) d.x = -10;
            if (d.y < -10) d.y = H + 10; else if (d.y > H + 10) d.y = -10;
            ctx.fillStyle = "rgba(126, 232, 208, 0.5)";
            ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283); ctx.fill();
        }
        ctx.lineWidth = 1;
        for (let i = 0; i < dots.length; i++) {
            const a = dots[i];
            for (let j = i + 1; j < dots.length; j++) {
                const b = dots[j], dist = Math.hypot(a.x - b.x, a.y - b.y);
                if (dist < 110) {
                    ctx.strokeStyle = `rgba(126, 232, 208, ${(1 - dist / 110) * 0.14})`;
                    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                }
            }
            const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
            if (md < 150) {
                ctx.strokeStyle = `rgba(43, 140, 255, ${(1 - md / 150) * 0.35})`;
                ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
            }
        }
    }

    spawn();
    addEventListener("resize", spawn);
    addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
    if (reduce) draw(); else (function loop() { if (!document.hidden) draw(); requestAnimationFrame(loop); })();

    // === 11. ROTATING ROLE ===
    const roles = ["Undergrad Student", "Gamer", "Front-End Developer", "UI/UX Designer", "Game Developer", "Video Editor"];
    const roleEl = document.getElementById("roleText");
    if (roleEl && !reduce) {
        let r = 0, c = roles[0].length, deleting = true;
        const tick = () => {
            const word = roles[r];
            c += deleting ? -1 : 1;
            roleEl.textContent = word.slice(0, c);
            let delay = deleting ? 35 : 75;
            if (!deleting && c === word.length) { deleting = true; delay = 1600; }
            else if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; delay = 300; }
            setTimeout(tick, delay);
        };
        setTimeout(tick, 4500);
    }

    // === 12. FF7 SOUND EFFECTS ===
    const soundToggle = document.getElementById("soundToggle");
    let soundEnabled = localStorage.getItem("portfolio_sound") !== "false";
    let audioCtx = null;

    function updateSoundUI() {
        if (!soundToggle) return;
        soundToggle.classList.toggle("muted", !soundEnabled);
        soundToggle.setAttribute("aria-pressed", String(soundEnabled));
        soundToggle.innerHTML = soundEnabled ? '<i class="fas fa-volume-high"></i>' : '<i class="fas fa-volume-xmark"></i>';
    }

    function playFF7Sound(type = "cursor") {
        if (!soundEnabled) return;
        try {
            if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            if (audioCtx.state === "suspended") audioCtx.resume();
            const now = audioCtx.currentTime;
            const playTone = (freq, startTime, duration, peakGain) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = "triangle";
                osc.frequency.setValueAtTime(freq, startTime);
                gain.gain.setValueAtTime(0.001, startTime);
                gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.004);
                gain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);
                osc.connect(gain); gain.connect(audioCtx.destination);
                osc.start(startTime); osc.stop(startTime + duration);
            };
            if (type === "cancel") { playTone(659.25, now, 0.055, 0.11); playTone(440.00, now + 0.038, 0.09, 0.10); }
            else { playTone(1046.50, now, 0.045, 0.11); playTone(1567.98, now + 0.032, 0.095, 0.12); }
        } catch (err) {}
    }

    updateSoundUI();
    if (soundToggle) {
        soundToggle.addEventListener("pointerdown", e => e.stopPropagation());
        soundToggle.addEventListener("click", e => {
            e.stopPropagation();
            soundEnabled = !soundEnabled;
            localStorage.setItem("portfolio_sound", soundEnabled);
            updateSoundUI();
            if (soundEnabled) playFF7Sound("cursor");
        });
    }
    document.addEventListener("pointerdown", e => {
        if (e.button !== 0 || (loader && loader.style.display !== "none") || e.target.closest("#soundToggle")) return;
        playFF7Sound(e.target.closest(".proj-modal__close") || e.target === modal ? "cancel" : "cursor");
    });
});