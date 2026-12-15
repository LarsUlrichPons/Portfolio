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
            entry.target.classList.add("in-view"); // triggers the card reveals
            navLinks.forEach(link => link.classList.remove("active"));
            const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
            if (activeLink) activeLink.classList.add("active");

            const sectionTitle = entry.target.querySelector("h2");
            if (sectionTitle) digitalScramble(sectionTitle);
        });
    }, { root: portfolio, threshold: 0.2 });

    sections.forEach(section => observer.observe(section));

    // === 4. PROJECTS: compact cards + detail popup ===
    // To add a project, add one object. `brief` shows on the card; `detail`, `features`, `facts`,
    // `role` and the GitHub link show in the popup. Put the repo URL in `repo`.
    // Put screenshots in `screens` (until then the logo is shown).
    const GITHUB = "https://github.com/LarsUlrichPons";
    const projects = [
        {
            title: "Cliftunes", kind: "Web & Mobile · E-commerce", logo: "Assets/projects-logo/cliftunes_logo_2.png",
            repo: "", // e.g. "https://github.com/LarsUlrichPons/cliftunes"
            screens: [], // e.g. ["Assets/projects/cliftunes/1.png", "Assets/projects/cliftunes/2.png"]
            brief: "Web and mobile e-commerce app for Clifton Guitars with customer and admin modules.",
            detail: "A cross-platform (web and mobile) e-commerce app for Clifton Guitars, a local guitar manufacturer and retailer. It modernizes digital sales, order fulfillment, customer support, and inventory analytics through separate Customer and Admin modules.",
            role: "Project Manager, System Analyst, Frontend & UI/UX Developer",
            facts: [["Platform", "Web · Mobile"], ["Team", "4 members"], ["Context", "PBL project, May 2026"]],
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
            facts: [["Platform", "PC"], ["Mode", "Single-player"], ["Engine", "Unity"]],
            features: ["Atmospheric horror", "Collect 10 documents", "Escape an abandoned hospital", "Evade a relentless entity"],
            tech: ["Unity", "Horror", "Single-player"]
        },
        {
            title: "Asylum", kind: "PC · Co-op Survival Horror", logo: "Assets/projects-logo/asylum_logo.png",
            repo: "", screens: [],
            brief: "PS1-style co-op survival horror for 1–6 players with GOAP-driven enemy AI.",
            detail: "A PC retro PlayStation 1-styled cooperative tactical survival game set in an abandoned psychiatric hospital. Enemies decide what to do with Goal-Oriented Action Planning (GOAP), and the hospital layout is shuffled every session from modular room prefabs using the Fisher-Yates algorithm.",
            role: "Level Designer, Documentation, System Analyst, Project Manager",
            facts: [["Platform", "PC"], ["Players", "1–6 co-op"], ["Context", "Thesis · Team of 4"]],
            features: [
                "Steam lobbies with server-authoritative multiplayer",
                "Procedurally generated hospital from modular room prefabs",
                "Enemy AI that reacts to sight, proximity, movement noise, and microphone loudness",
                "Proximity voice chat",
                "Co-op puzzles: generator, fuse box, voltage matching, and lever sequence",
                "Escalating runs, day-night cycle, spectator mode, and an upgrade store"
            ],
            tech: ["Unity", "C#", "FishNet", "Steamworks", "GOAP AI", "Blender", "Aseprite"]
        }
    ];

    const tagIcons = {
        "React Native": "fab fa-react", "Unity": "fab fa-unity", "Supabase": "fas fa-database",
        "Tailwind CSS": "fas fa-wind", "GOAP AI": "fas fa-brain", "Single-player": "fas fa-user",
        "Horror": "fas fa-ghost", "C#": "fas fa-hashtag", "FishNet": "fas fa-network-wired",
        "Steamworks": "fab fa-steam", "Blender": "fas fa-cube", "Aseprite": "fas fa-palette",
        "Expo": "fas fa-mobile-screen", "Node.js": "fab fa-node-js", "Vercel": "fas fa-cloud", "TypeScript": "fas fa-code"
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
            <p class="proj-label"><i class="fas fa-bolt"></i> Key features</p>
            <ul class="case-points">${p.features.map(f => `<li>${f}</li>`).join("")}</ul>
            <div class="case-tags">${p.tech.map(tag).join("")}</div>
            <div class="proj-actions">
                <a class="btn btn-primary" href="${p.repo || GITHUB}" target="_blank" rel="noopener"><i class="fab fa-github"></i> ${p.repo ? "View repository" : "View GitHub profile"}</a>
            </div>`;
        lastCard = card;
        modalOpen = true;
        portfolio.style.overflowY = "hidden"; // stop the page scrolling behind the popup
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
        const shown = p.tech.slice(0, 4), extra = p.tech.length - shown.length;
        card.innerHTML = `
            <div class="proj-thumb"><img${p.screens.length ? "" : ' class="logo"'} src="${p.screens[0] || p.logo}" alt="" loading="lazy"></div>
            <div class="proj-info">
                <div class="proj-top"><span>${p.kind}</span><i class="fas fa-arrow-up-right-from-square"></i></div>
                <h3 class="proj-title">${p.title}</h3>
                <p class="proj-brief">${p.brief}</p>
                <div class="proj-tags">${shown.map(tag).join("")}${extra > 0 ? `<span class="proj-tag more">+${extra}</span>` : ""}</div>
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
        if (e.key === "Escape") closeProject();
        if (e.key === "Tab") { // keep keyboard focus inside the popup
            const f = [...modal.querySelectorAll("button, a[href]")].filter(b => b.offsetParent !== null);
            if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
            else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
        }
    });

    // === 4b. DEVELOPMENT STRENGTHS ===
    const strengths = [
        ["fas fa-display", "Responsive Front-End", "Web and mobile interfaces built with React Native, Expo, TypeScript and Tailwind CSS."],
        ["fas fa-pen-ruler", "UI/UX Design", "Layouts and user flows designed in Figma before they are built."],
        ["fas fa-gamepad", "Game Systems", "Unity and C# gameplay, GOAP enemy AI and procedurally generated levels."],
        ["fas fa-network-wired", "Multiplayer & Networking", "Steam lobbies, server-authoritative play with FishNet, and proximity voice chat."],
        ["fas fa-database", "Backend & Data", "Supabase, Node.js and Vercel behind real-time order tracking, notifications and admin reports."],
        ["fas fa-people-group", "Planning & Teamwork", "Project management, system analysis and documentation for teams of four."]
    ];
    document.getElementById("strengthGrid").innerHTML = strengths.map(([ic, t, d]) => `
        <div class="strength"><div class="strength-icon"><i class="${ic}"></i></div><h3>${t}</h3><p>${d}</p></div>`).join("");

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
        const interactive = "a, button, [role='button'], .stack-card, .chip, .proj";
        let x = -100, y = -100, rx = x, ry = y, shown = false;

        document.addEventListener("mousemove", (e) => {
            x = e.clientX;
            y = e.clientY;
            dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            if (!shown) { shown = true; rx = x; ry = y; root.classList.add("cursor-active"); }
        });

        (function follow() { // the ring trails the dot a little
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

    // === 7. CONSTELLATION BACKGROUND: a few slow stars, faint lines between neighbours, and lines that reach toward your cursor ===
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

    // === 8. ROTATING ROLE (typewriter). Edit this list to change the titles. ===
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
        setTimeout(tick, 5000); // lets "Undergrad Student" show first, after the loader
    }

    // Entrance animation: each section's contents rise in one after another when you reach it
    const reveal = sel => document.querySelectorAll(sel).forEach((el, i) => {
        el.classList.add("reveal");
        el.style.setProperty("--d", i);
    });
    reveal("#about .hero-text > *, #about .profile-card, #about .stat-card");
    reveal("#stack .sec-head");
    reveal("#projects .sec-head, #projects .proj");
    reveal("#strengths .sec-head, #strengths .strength");

reveal("#contacts h2, #contacts > p, #contacts .social-card, #contacts .contact-btn");
reveal("#contacts .sec-head, #contacts h2, #contacts > p, #contacts .social-card, #contacts .contact-btn");

    // === 9. STAT COUNTERS (count up when they first appear) ===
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

    // === 10. LEARNING STACK CARDS. Edit this list: [label shown on hover, Font Awesome icon] ===
    const stack = [
        { t: "Programming", i: "fa-regular fa-file-code", d: "Core languages and programming fundamentals",
          c: [["C#", "fas fa-hashtag"], ["TypeScript", "fas fa-code"], ["JavaScript", "fab fa-js"]] },
        { t: "Game Development", i: "fas fa-gamepad", d: "Building interactive experiences and games",
          c: [["Unity", "fab fa-unity"], ["FishNet", "fas fa-network-wired"], ["Steamworks", "fab fa-steam"]] },
        { t: "Web Development", i: "fas fa-globe", d: "Creating responsive web and mobile applications",
          c: [["HTML", "fab fa-html5"], ["CSS", "fab fa-css3-alt"], ["JavaScript", "fab fa-js"], ["React Native", "fab fa-react"], ["Tailwind CSS", "fas fa-wind"]] },
        { t: "Tools & Software", i: "fas fa-screwdriver-wrench", d: "Essential tools for development and workflow",
          c: [["Git", "fab fa-git-alt"], ["GitHub", "fab fa-github"], ["VS Code", "fas fa-terminal"], ["Figma", "fab fa-figma"]] },
        { t: "Multimedia", i: "fas fa-circle-play", d: "Editing and creating visual content",
          c: [["DaVinci Resolve", "fas fa-film"]] },
        { t: "AI Tools", i: "fas fa-brain", d: "Tools that speed up learning and building",
          c: [["ChatGPT", "fas fa-robot"], ["Claude", "fas fa-comment-dots"]] }
    ];
    // Official logos (Devicon / Simple Icons CDNs). Anything not listed falls back to its Font Awesome icon.
    const di = n => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${n}/${n}-original.svg`;
    const si = (n, hex = "") => `https://cdn.simpleicons.org/${n}${hex ? "/" + hex : ""}`;
    // OpenAI glyph from Font Awesome 7 (your page loads FA 6.4, which does not include it yet)
    const OPENAI = "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20512%20512%22%3E%3Cpath%20fill%3D%22%23ffffff%22%20d%3D%22M196.4%20185.8l0-48.6c0-4.1%201.5-7.2%205.1-9.2l97.8-56.3c13.3-7.7%2029.2-11.3%2045.6-11.3%2061.4%200%20100.4%2047.6%20100.4%2098.3%200%203.6%200%207.7-.5%2011.8L343.3%20111.1c-6.1-3.6-12.3-3.6-18.4%200L196.4%20185.8zM424.7%20375.2l0-116.2c0-7.2-3.1-12.3-9.2-15.9L287%20168.4%20329%20144.3c3.6-2%206.7-2%2010.2%200L437%20200.7c28.2%2016.4%2047.1%2051.2%2047.1%2085%200%2038.9-23%2074.8-59.4%2089.6l0%200zM166.2%20272.8l-42-24.6c-3.6-2-5.1-5.1-5.1-9.2l0-112.6c0-54.8%2042-96.3%2098.8-96.3%2021.5%200%2041.5%207.2%2058.4%2020L175.4%20108.5c-6.1%203.6-9.2%208.7-9.2%2015.9l0%20148.5%200%200zm90.4%2052.2l-60.2-33.8%200-71.7%2060.2-33.8%2060.2%2033.8%200%2071.7-60.2%2033.8zm38.7%20155.7c-21.5%200-41.5-7.2-58.4-20l100.9-58.4c6.1-3.6%209.2-8.7%209.2-15.9l0-148.5%2042.5%2024.6c3.6%202%205.1%205.1%205.1%209.2l0%20112.6c0%2054.8-42.5%2096.3-99.3%2096.3l0%200zM173.8%20366.5L76.1%20310.2c-28.2-16.4-47.1-51.2-47.1-85%200-39.4%2023.6-74.8%2059.9-89.6l0%20116.7c0%207.2%203.1%2012.3%209.2%2015.9l128%2074.2-42%2024.1c-3.6%202-6.7%202-10.2%200zm-5.6%2084c-57.9%200-100.4-43.5-100.4-97.3%200-4.1%20.5-8.2%201-12.3l100.9%2058.4c6.1%203.6%2012.3%203.6%2018.4%200l128.5-74.2%200%2048.6c0%204.1-1.5%207.2-5.1%209.2l-97.8%2056.3c-13.3%207.7-29.2%2011.3-45.6%2011.3l0%200zm127%2060.9c62%200%20113.7-44%20125.4-102.4%2057.3-14.9%2094.2-68.6%2094.2-123.4%200-35.8-15.4-70.7-43-95.7%202.6-10.8%204.1-21.5%204.1-32.3%200-73.2-59.4-128-128-128-13.8%200-27.1%202-40.4%206.7-23-22.5-54.8-36.9-89.6-36.9-62%200-113.7%2044-125.4%20102.4-57.3%2014.8-94.2%2068.6-94.2%20123.4%200%2035.8%2015.4%2070.7%2043%2095.7-2.6%2010.8-4.1%2021.5-4.1%2032.3%200%2073.2%2059.4%20128%20128%20128%2013.8%200%2027.1-2%2040.4-6.7%2023%2022.5%2054.8%2036.9%2089.6%2036.9z%22%2F%3E%3C%2Fsvg%3E";
    const logos = {
        "C#": di("csharp"), "TypeScript": di("typescript"), "JavaScript": di("javascript"),
        "Unity": si("unity", "ffffff"), "Steamworks": si("steam", "ffffff"),
        "HTML": di("html5"), "CSS": di("css3"), "React Native": di("react"), "Tailwind CSS": di("tailwindcss"),
        "Git": di("git"), "GitHub": si("github", "ffffff"), "VS Code": di("vscode"), "Figma": di("figma"),
        "DaVinci Resolve": si("davinciresolve", "ffffff"),
        "Claude": si("claude"), "ChatGPT": OPENAI
    };
    const chip = (l, ic, k) => {
        const fb = `<i class="${ic}"></i>`;
        const img = logos[l]
            ? `<img src="${logos[l]}" alt="" loading="lazy" data-fb='${fb}' onerror="this.outerHTML=this.dataset.fb">`
            : fb;
        return `<span class="chip" style="--c:${k}" title="${l}">${img}<em>${l}</em></span>`;
    };
    document.getElementById("stackGrid").innerHTML = stack.map((s, n) => `
        <div class="stack-card glow-card" style="--i:${n}">
            <div class="stack-head"><i class="${s.i}"></i><span>${s.t}</span></div>
            <p class="stack-desc">${s.d}</p>
            <div class="chips">${s.c.map(([l, ic], k) => chip(l, ic, k)).join("")}</div>
        </div>`).join("");

    // Mouse-following spotlight on cards + 3D tilt on the generated cards
    document.addEventListener("pointermove", e => {
        const card = e.target.closest && e.target.closest(".glow-card");
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - r.left) + "px");
        card.style.setProperty("--my", (e.clientY - r.top) + "px");
    });
    if (window.VanillaTilt && !reduce) {
        VanillaTilt.init(document.querySelectorAll(".stack-card"), { max: 8, speed: 500, glare: true, "max-glare": 0.12 });
    }

    // === 11. SMOOTH SECTION SNAPPING ===
    // Mouse wheel / arrow keys glide one section at a time with easing. Sections taller than
    // the screen scroll normally until you reach their edge. Touch keeps the native CSS snap.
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
        portfolio.style.scrollSnapType = "none";   // pause native snap while we animate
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

    // Returns true if it handled the scroll, false if the browser should scroll natively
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

    // Nav links and stat cards glide to their section too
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
});