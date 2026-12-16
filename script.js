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
            const mainName = document.querySelector(".name");
            if (mainName) digitalScramble(mainName);
        }, 500);
    }, 3000);

    // === 3. NAV ACTIVE STATE ===
    const sections = document.querySelectorAll(".scroll-section");
    const navLinks = document.querySelectorAll(".nav-links a");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            entry.target.classList.add("in-view");
            navLinks.forEach(link => link.classList.remove("active"));
            const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
            if (activeLink) activeLink.classList.add("active");

            const sectionTitle = entry.target.querySelector("h2");
            if (sectionTitle) digitalScramble(sectionTitle);
        });
    }, { root: portfolio, threshold: 0.2 });

    sections.forEach(section => observer.observe(section));

    // === 4. PROJECTS: compact cards + detail popup ===
    const GITHUB = "https://github.com/LarsUlrichPons";
    const projects = [
        {
            title: "KROOKED Clothing", kind: "Web Application · E-commerce (2023–2024)", logo: "Assets/projects-logo/krooked_logo.png",
            repo: "https://github.com/LarsUlrichPons/Krooked-Clothing-Website",
            screens: [],
            brief: "Full-stack clothing brand storefront and back-office admin dashboard built with plain PHP, MySQL, and vanilla JS.",
            detail: "Originally built as a 1st-year college Web Application project (2023–2024) and rebuilt from scratch as a full-stack portfolio piece. Features real customer accounts, saved delivery addresses, order tracking, a manual GCash/COD payment workflow with server-side validation, and a dedicated admin back office.",
            role: "Full-Stack Developer, Database Designer & UI/UX Designer",
            facts: [["Platform", "Web Application"], ["Year", "2023–2024"], ["Built with", "PHP · MySQL"]],
            features: [
                "Storefront with category filtering, live search, hover photo swaps, color swatches, and per-size stock checks",
                "Customer accounts with 6-digit e-mail verification, password reset, profile photos, saved addresses, and order status tracking",
                "4-step checkout supporting Cash on Delivery and GCash (QR code, reference number, and private receipt upload)",
                "Server-side transaction locking and price/stock validation with CSRF protection and prepared SQL statements",
                "Separate Admin back office with 7-day sales charts, low-stock restock alerts, payment receipt review, and customer account controls"
            ],
            tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"]
        },
        {
            title: "Cliftunes", kind: "Web & Mobile · E-commerce", logo: "Assets/projects-logo/cliftunes_logo.png",
            repo: "https://github.com/LarsUlrichPons/CliftonGuitars",
            screens: [],
            brief: "Web and mobile e-commerce app for Clifton Guitars with customer and admin modules.",
            detail: "A cross-platform (web and mobile) e-commerce app for Clifton Guitars, a local guitar manufacturer and retailer. It modernizes digital sales, order fulfillment, customer support, and inventory analytics through separate Customer and Admin modules.",
            role: "Project Manager, System Analyst, Frontend & UI/UX Developer",
            facts: [["Platform", "Web · Mobile"], ["Genre", "E-commerce"], ["Built with", "React Native"]],
            features: [
                "Sign-up with email verification, OTP password recovery, and profile setup",
                "Searchable catalog with category, brand, price, and stock filters",
                "Cart, wishlist, and checkout via Cash on Delivery or GCash",
                "Real-time order tracking and notifications",
                "Verified-buyer reviews, live support chat, and cancellation or refund requests",
                "Admin dashboard with KPIs, inventory management, order updates, and PDF/CSV reports"
            ],
            tech: ["TypeScript", "React Native", "Expo", "Tailwind CSS", "Supabase", "Node.js", "Vercel"]
        },
        {
            title: "Lost", kind: "PC · Horror", logo: "Assets/projects-logo/lost_logo.png",
            repo: "", screens: [],
            brief: "Single-player horror: collect 10 documents and escape.",
            detail: "Lost is an atmospheric, single-player horror experience built in Unity. The game challenges players to collect 10 documents and escape the dark, abandoned hospital while evading the relentless entity.",
            facts: [["Platform", "PC"], ["Genre", "Horror"], ["Built with", "Unity"]],
            features: ["Atmospheric horror", "Single-player experience", "Collect 10 documents", "Escape an abandoned hospital", "Evade a relentless entity"],
            tech: ["Unity"]
        },
        {
            title: "Asylum", kind: "PC · Co-op Survival Horror", logo: "Assets/projects-logo/asylum_logo.png",
            repo: "", screens: [],
            brief: "PS1-style co-op survival horror for 1–6 players with GOAP-driven enemy AI.",
            detail: "A PC retro PlayStation 1-styled cooperative tactical survival game set in an abandoned psychiatric hospital. Enemies decide what to do with Goal-Oriented Action Planning (GOAP), and the hospital layout is shuffled every session from modular room prefabs using the Fisher-Yates algorithm.",
            role: "Level Designer, Documentation, System Analyst, Project Manager",
            facts: [["Platform", "PC"], ["Genre", "Co-op survival horror"], ["Built with", "Unity"]],
            features: [
                "Steam lobbies with server-authoritative multiplayer",
                "Procedurally generated hospital from modular room prefabs",
                "Enemy AI that reacts to sight, proximity, movement noise, and microphone loudness",
                "Proximity voice chat",
                "Co-op puzzles: generator, fuse box, voltage matching, and lever sequence",
                "Escalating runs, day-night cycle, spectator mode, and an upgrade store"
            ],
            tech: ["Unity", "C#", "Steamworks"]
        }
    ];

    const tagIcons = {
        "React Native": "fab fa-react", "Unity": "fab fa-unity", "Supabase": "fas fa-database",
        "Tailwind CSS": "fas fa-wind",
        "C#": "fas fa-hashtag",
        "Steamworks": "fab fa-steam",
        "Expo": "fas fa-mobile-screen", "Node.js": "fab fa-node-js", "Vercel": "fas fa-cloud", "TypeScript": "fas fa-code",
        "PHP": "fab fa-php", "MySQL": "fas fa-database", "HTML": "fab fa-html5", "CSS": "fab fa-css3-alt", "JavaScript": "fab fa-js"
    };
    const tag = t => `<span class="proj-tag"><i class="${tagIcons[t] || "fas fa-code"}"></i>${t}</span>`;

    const modal = document.getElementById("projModal");
    const pmBody = document.getElementById("pmBody");
    const pmClose = modal.querySelector(".proj-modal__close");
    let modalOpen = false, lastCard = null;

    function openProject(p, card) {
        pmBody.innerHTML = `
            <div class="case-media${p.screens.length > 1 ? " multi" : ""}">${p.screens.length
                ? p.screens.map(s => `<img src="${s}" alt="${p.title} screenshot">`).join("")
                : `<img class="logo" src="${p.logo}" alt="${p.title} logo">`}</div>
            <div class="case-top"><span class="case-kind">${p.kind}</span></div>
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
                <a class="btn btn-primary" href="${p.repo || GITHUB}" target="_blank" rel="noopener"><i class="fab fa-github"></i> ${p.repo ? "View repository" : "View GitHub profile"}</a>
            </div>`;
        lastCard = card;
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
        if (lastCard) lastCard.focus();
    }

    const projGrid = document.getElementById("projList");
    projects.forEach(p => {
        const card = document.createElement("article");
        card.className = "proj";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-haspopup", "dialog");
        card.setAttribute("aria-label", `${p.title}: view details`);
        card.innerHTML = `
            <div class="proj-thumb"><img${p.screens.length ? "" : ' class="logo"'} src="${p.screens[0] || p.logo}" alt="" loading="lazy"></div>
            <div class="proj-info">
                <div class="proj-top"><span>${p.kind}</span><i class="fas fa-arrow-up-right-from-square"></i></div>
                <h3 class="proj-title">${p.title}</h3>
                <p class="proj-brief">${p.brief}</p>
                <div class="proj-tags">${p.tech.map(tag).join("")}</div>
            </div>`;
        card.addEventListener("click", () => openProject(p, card));
        card.addEventListener("keydown", e => {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProject(p, card); }
        });
        projGrid.append(card);
    });

    pmClose.addEventListener("click", closeProject);
    modal.addEventListener("click", e => { if (e.target === modal) closeProject(); });
    document.addEventListener("keydown", e => {
        if (!modalOpen) return;
        if (e.key === "Escape") {
            playFF7Sound("cancel");
            closeProject();
        }
        if (e.key === "Tab") {
            const f = [...modal.querySelectorAll("button, a[href]")].filter(b => b.offsetParent !== null);
            if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
            else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
        }
    });

    // === 5. SECURE CONTACT LINKS ===
    document.querySelectorAll(".secure-link").forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const realLink = atob(this.getAttribute("data-secure"));
            if (realLink.startsWith("http")) window.open(realLink, "_blank");
            else window.location.href = realLink;
        });
    });

    // === 6. CUSTOM CURSOR (desktop mouse only) ===
    if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const root = document.documentElement;
        const dot = document.createElement("div");
        const ring = document.createElement("div");
        dot.className = "cursor-dot";
        ring.className = "cursor-ring";
        document.body.append(ring, dot);
        root.classList.add("has-custom-cursor");

        const smooth = reduce ? 1 : 0.18;
        const interactive = "a, button, [role='button'], .mq-pill, .proj";
        let x = -100, y = -100, rx = x, ry = y, shown = false;

        document.addEventListener("mousemove", (e) => {
            x = e.clientX;
            y = e.clientY;
            dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            if (!shown) { shown = true; rx = x; ry = y; root.classList.add("cursor-active"); }
        });

        (function follow() {
            rx += (x - rx) * smooth;
            ry += (y - ry) * smooth;
            ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
            requestAnimationFrame(follow);
        })();

        document.addEventListener("mouseover", (e) => {
            root.classList.toggle("cursor-hover", !!e.target.closest(interactive));
            root.classList.toggle("cursor-native", !!e.target.closest("iframe, video"));
        });
        document.addEventListener("mousedown", () => root.classList.add("cursor-down"));
        document.addEventListener("mouseup", () => root.classList.remove("cursor-down"));
        root.addEventListener("mouseleave", () => root.classList.remove("cursor-active"));
        root.addEventListener("mouseenter", () => { if (shown) root.classList.add("cursor-active"); });
    }

    // === 7. CONSTELLATION BACKGROUND ===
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
        dots = Array.from({ length: n }, () => {
            const bx = (Math.random() - 0.5) * 0.25, by = (Math.random() - 0.5) * 0.25;
            return { x: Math.random() * W, y: Math.random() * H, bx, by, vx: bx, vy: by, r: Math.random() * 1.1 + 0.6 };
        });
    }

    function draw() {
        ctx.clearRect(0, 0, W, H);
        for (const d of dots) {
            d.x += d.vx; d.y += d.vy;
            if (d.x < -10) d.x = W + 10; else if (d.x > W + 10) d.x = -10;
            if (d.y < -10) d.y = H + 10; else if (d.y > H + 10) d.y = -10;
        }
        ctx.fillStyle = "rgba(126, 232, 208, 0.5)";
        for (const d of dots) { ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 6.283); ctx.fill(); }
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
    addEventListener("resize", () => { spawn(); if (reduce) draw(); });
    addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
    document.addEventListener("mouseleave", () => { mouse.x = mouse.y = -999; });
    if (reduce) draw();
    else (function loop() { if (!document.hidden) draw(); requestAnimationFrame(loop); })();

    // === 8. ROTATING ROLE (typewriter) ===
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
        setTimeout(tick, 5000);
    }

    // Entrance animation
    const reveal = sel => document.querySelectorAll(sel).forEach((el, i) => {
        el.classList.add("reveal");
        el.style.setProperty("--d", i);
    });
    reveal("#about .hero-text > *, #about .profile-card, #about .stat-card");
    reveal("#stack .sec-head, #stack .stack-filters, #stack .marquee-stage");
    reveal("#projects .sec-head, #projects .proj");
    reveal("#contacts .sec-head, #contacts .social-card, #contacts .contact-btn");

    // === 9. STAT COUNTERS ===
    function countUp(n) {
        const to = +n.dataset.count;
        if (!to || reduce) { n.textContent = to; return; }
        const t0 = performance.now();
        (function s(now) {
            const p = Math.min((now - t0) / 1200, 1);
            n.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(s);
        })(t0);
    }
    const countIO = new IntersectionObserver(es => es.forEach(en => {
        if (!en.isIntersecting) return;
        countIO.unobserve(en.target);
        countUp(en.target);
    }), { root: portfolio, threshold: 0.6 });
    document.querySelectorAll(".stat-num").forEach(n => {
        if (n.dataset.count === "auto") n.dataset.count = document.querySelectorAll(".proj").length;
        countIO.observe(n);
    });

    // === 10. LEARNING STACK MARQUEE ===
    const stackItems = [
        // Web & Programming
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

        // Game Development
        { name: "C#", cat: "game", tag: "Language", icon: "fas fa-hashtag" },
        { name: "Unity", cat: "game", tag: "Engine", icon: "fab fa-unity" },
        { name: "Steamworks", cat: "game", tag: "SDK", icon: "fab fa-steam" },

        // Tools, AI & Multimedia
        { name: "Git", cat: "tools", tag: "Version Control", icon: "fab fa-git-alt" },
        { name: "GitHub", cat: "tools", tag: "Platform", icon: "fab fa-github" },
        { name: "VS Code", cat: "tools", tag: "IDE", icon: "fas fa-terminal" },
        { name: "Figma", cat: "tools", tag: "UI/UX", icon: "fab fa-figma" },
        { name: "Vercel", cat: "tools", tag: "Deploy", icon: "fas fa-cloud" },
        { name: "DaVinci Resolve", cat: "creative", tag: "Video", icon: "fas fa-film" },
        { name: "ChatGPT", cat: "tools", tag: "AI", icon: "fa-brands fa-openai" },
        { name: "Claude", cat: "tools", tag: "AI", icon: "fas fa-comment-dots" }
    ];

    const di = n => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${n}/${n}-original.svg`;
    const si = (n, hex = "") => `https://cdn.simpleicons.org/${n}${hex ? "/" + hex : ""}`;
    const logos = {
        "C#": di("csharp"), "TypeScript": di("typescript"), "JavaScript": di("javascript"),
        "PHP": di("php"), "MySQL": di("mysql"),
        "Unity": si("unity", "ffffff"), "Steamworks": si("steam", "ffffff"),
        "HTML5": di("html5"), "CSS3": di("css3"), "React Native": di("react"), "Tailwind CSS": di("tailwindcss"),
        "Expo": si("expo", "ffffff"), "Supabase": di("supabase"), "Node.js": di("nodejs"),
        "Git": di("git"), "GitHub": si("github", "ffffff"), "VS Code": di("vscode"), "Figma": di("figma"),
        "Vercel": si("vercel", "ffffff"),
        "DaVinci Resolve": si("davinciresolve", "ffffff"),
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
        return `
            <div class="mq-pill" title="${item.name} · ${item.tag}">
                <div class="mq-icon">${visual}</div>
                <div class="mq-meta">
                    <span class="mq-name">${item.name}</span>
                    <span class="mq-tag">${item.tag}</span>
                </div>
            </div>`;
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
            return `
                <div class="mq-row${reverse ? " reverse" : ""}" style="--dur:${dur}s">
                    <div class="mq-track">${trackHTML}</div>
                    <div class="mq-track" aria-hidden="true">${trackHTML}</div>
                </div>`;
        };

        stackMarqueeEl.innerHTML = makeRow(row1, false) + makeRow(row2, true);
    }

    stackFiltersEl.innerHTML = filterTabs.map((tab, idx) => `
        <button type="button" class="stack-tab${idx === 0 ? " active" : ""}" role="tab" aria-selected="${idx === 0}" data-filter="${tab.id}">
            ${tab.label}
        </button>`).join("");

    stackFiltersEl.addEventListener("click", e => {
        const btn = e.target.closest(".stack-tab");
        if (!btn || btn.classList.contains("active")) return;
        stackFiltersEl.querySelectorAll(".stack-tab").forEach(b => {
            b.classList.remove("active");
            b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderMarquee(btn.dataset.filter);
    });

    renderMarquee("all");

    // Mouse-following spotlight on cards
    document.addEventListener("pointermove", e => {
        const card = e.target.closest && e.target.closest(".glow-card");
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });

    // === 11. SMOOTH SECTION SNAPPING ===
    const secs = [...sections];
    const topOf = s => s.getBoundingClientRect().top + portfolio.scrollTop;
    const here = () => {
        const mid = portfolio.scrollTop + portfolio.clientHeight / 2;
        return Math.max(0, secs.findIndex(s => mid >= topOf(s) && mid < topOf(s) + s.offsetHeight));
    };
    const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    let busy = false, raf = 0;

    function goTo(y, dur = 950) {
        cancelAnimationFrame(raf);
        const start = portfolio.scrollTop, delta = y - start;
        if (!delta) return;
        if (reduce) { portfolio.scrollTop = y; return; }
        busy = true;
        portfolio.style.scrollSnapType = "none";
        portfolio.style.scrollBehavior = "auto";
        const t0 = performance.now();
        (function frame(now) {
            const p = Math.min((now - t0) / dur, 1);
            portfolio.scrollTop = start + delta * ease(p);
            if (p < 1) { raf = requestAnimationFrame(frame); return; }
            portfolio.style.scrollSnapType = "";
            portfolio.style.scrollBehavior = "";
            setTimeout(() => { busy = false; }, 250);
        })(t0);
    }

    function step(dir) {
        const i = here(), s = secs[i], t = topOf(s), vh = portfolio.clientHeight, st = portfolio.scrollTop;
        if (s.offsetHeight > vh + 4) {
            if (dir > 0 && st + vh < t + s.offsetHeight - 4) return false;
            if (dir < 0 && st > t + 4) return false;
        }
        const next = secs[i + dir];
        if (!next) return true;
        goTo(dir < 0 && next.offsetHeight > vh + 4 ? topOf(next) + next.offsetHeight - vh : topOf(next));
        return true;
    }

    portfolio.addEventListener("wheel", e => {
        if (e.ctrlKey || modalOpen) return;
        if (!e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        if (busy) { e.preventDefault(); return; }
        if (step(Math.sign(e.deltaY))) e.preventDefault();
    }, { passive: false });

    addEventListener("keydown", e => {
        if (modalOpen || e.altKey || e.ctrlKey || e.metaKey) return;
        if (e.target.closest && e.target.closest("input, textarea, select")) return;
        const dir = { ArrowDown: 1, PageDown: 1, ArrowUp: -1, PageUp: -1 }[e.key];
        if (!dir) return;
        if (busy) { e.preventDefault(); return; }
        if (step(dir)) e.preventDefault();
    });

    document.querySelectorAll('a[href^="#"]').forEach(a => {
        const id = a.getAttribute("href");
        if (id.length < 2) return;
        a.addEventListener("click", e => {
            const target = document.querySelector(id);
            if (!target) return;
            e.preventDefault();
            goTo(topOf(target));
        });
    });

   // === 12. FF7 MENU SOUND EFFECTS & NAV TOGGLE ===
    const soundToggle = document.getElementById("soundToggle");
    let soundEnabled = localStorage.getItem("portfolio_sound") !== "false";
    let audioCtx = null;

    function updateSoundUI() {
        if (!soundToggle) return;
        soundToggle.classList.toggle("muted", !soundEnabled);
        soundToggle.setAttribute("aria-pressed", String(soundEnabled));
        soundToggle.title = soundEnabled ? "Sound On" : "Sound Off";
        soundToggle.innerHTML = soundEnabled
            ? '<i class="fas fa-volume-high"></i>'
            : '<i class="fas fa-volume-xmark"></i>';
    }

    // Classic FF7 PS1 Menu Chime Synthesizer ("cursor" two-tone blip & "cancel" low chime)
    function playFF7Sound(type = "cursor") {
        if (!soundEnabled) return;
        try {
            if (!audioCtx) {
                audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            }
            if (audioCtx.state === "suspended") audioCtx.resume();

            const now = audioCtx.currentTime;

            const playTone = (freq, startTime, duration, peakGain) => {
                const osc1 = audioCtx.createOscillator();
                const osc2 = audioCtx.createOscillator();
                const gain = audioCtx.createGain();

                osc1.type = "triangle";
                osc2.type = "sine";

                osc1.frequency.setValueAtTime(freq, startTime);
                osc2.frequency.setValueAtTime(freq * 2, startTime);

                gain.gain.setValueAtTime(0.001, startTime);
                gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.004);
                gain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);

                const shimmerGain = audioCtx.createGain();
                shimmerGain.gain.setValueAtTime(0.28, startTime);

                osc1.connect(gain);
                osc2.connect(shimmerGain);
                shimmerGain.connect(gain);
                gain.connect(audioCtx.destination);

                osc1.start(startTime);
                osc2.start(startTime);
                osc1.stop(startTime + duration);
                osc2.stop(startTime + duration);
            };

            if (type === "cancel") {
                // FF7 Menu Back / Close ("Bwoop" downward two-note)
                playTone(659.25, now, 0.055, 0.11);        // E5
                playTone(440.00, now + 0.038, 0.09, 0.10); // A4
            } else {
                // FF7 Menu Cursor Select ("Ti-ling!" upward C6 -> G6 fifth interval)
                playTone(1046.50, now, 0.045, 0.11);        // C6
                playTone(1567.98, now + 0.032, 0.095, 0.12); // G6
            }
        } catch (err) {
            // Safely ignore if browser blocks audio before first gesture
        }
    }

    updateSoundUI();

    if (soundToggle) {
        soundToggle.addEventListener("pointerdown", (e) => e.stopPropagation());
        soundToggle.addEventListener("click", (e) => {
            e.stopPropagation();
            soundEnabled = !soundEnabled;
            localStorage.setItem("portfolio_sound", soundEnabled);
            updateSoundUI();
            if (soundEnabled) playFF7Sound("cursor");
        });
    }

    // Play FF7 sound on ANY left-click anywhere on the screen
    document.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return; // Left-click / tap only
        if (loader && loader.style.display !== "none") return; // Skip during loading screen
        if (e.target.closest("#soundToggle")) return; // Handled by toggle button

        // Play cancel chime when closing a modal, otherwise play cursor select chime anywhere
        if (e.target.closest(".proj-modal__close") || e.target === modal) {
            playFF7Sound("cancel");
        } else {
            playFF7Sound("cursor");
        }
    });
});