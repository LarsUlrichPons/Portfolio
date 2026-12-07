document.addEventListener("DOMContentLoaded", () => {

    const loader = document.getElementById("loader");
    const portfolio = document.getElementById("portfolio");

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
            document.querySelectorAll(".skill-tag").forEach(digitalScramble);
        }, 500);
    }, 3000);

    // === 3. NAV ACTIVE STATE ===
    // Observes inside the scrolling wrapper. #multimedia gets its own nav link
    // automatically once you uncomment it in the HTML (no special-casing needed).
    const sections = document.querySelectorAll(".scroll-section");
    const navLinks = document.querySelectorAll(".nav-links a");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const id = entry.target.getAttribute("id");
            entry.target.classList.add("in-view"); // triggers the card reveal
            navLinks.forEach(link => link.classList.remove("active"));
            const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
            if (activeLink) activeLink.classList.add("active");

            const sectionTitle = entry.target.querySelector("h2");
            if (sectionTitle) digitalScramble(sectionTitle);
            entry.target.querySelectorAll(".skill-tag").forEach(digitalScramble);
        });
    }, { root: portfolio, threshold: 0.5 });

    sections.forEach(section => observer.observe(section));

    // === 4. SOFTWARE & GAME PROJECTS: CARDS + DETAIL MODAL ===
    // To add a project, add one object to this list. Put several screenshots in
    // `images` and the modal shows a slider with dots automatically.
    const projects = [
        {
            title: "Cliftunes",
            brief: "Web and mobile e-commerce app for Clifton Guitars with customer and admin modules.",
            meta: "PBL project · University of Makati · May 2026 · Team of 4",
            role: "Project Manager, System Analyst, Frontend & UI/UX Developer",
            thumb: "Assets/projects-logo/cliftunes_logo_2.png",
            // Add screenshots to `images`, for example: "Assets/projects/cliftunes/1.png",
            images: [
                "Assets/projects-logo/cliftunes_logo_2.png"
            ],
            detail: "A cross-platform (web and mobile) e-commerce app for Clifton Guitars, a local guitar manufacturer and retailer. It modernizes digital sales, order fulfillment, customer support, and inventory analytics through separate Customer and Admin modules.",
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
            title: "Lost",
            brief: "Single-player horror: collect 10 documents and escape.",
            thumb: "Assets/projects-logo/lost_logo.png",
            images: [
                "Assets/projects-logo/lost_logo.png"
            ],
            detail: "Lost is an atmospheric, single-player horror experience built in Unity. The game challenges players to collect 10 documents and escape the dark, abandoned hospital while evading the relentless entity.",
            features: ["Atmospheric horror", "Collect 10 documents", "Escape an abandoned hospital", "Evade a relentless entity"],
            tech: ["Unity", "Horror", "Single-player"]
        },
        {
            title: "Asylum",
            brief: "PS1-style co-op survival horror for 1–6 players with GOAP-driven enemy AI.",
            meta: "Thesis project · University of Makati · Team of 4",
            role: "Level Designer, Documentation, System Analyst, Project Manager",
            thumb: "Assets/projects-logo/asylum_logo.png",
            // Add screenshots here, for example: "Assets/projects/asylum/1.jpg",
            images: [
                "Assets/projects-logo/asylum_logo.png"
            ],
            detail: "A PC retro PlayStation 1-styled cooperative tactical survival game set in an abandoned psychiatric hospital. Enemies decide what to do with Goal-Oriented Action Planning (GOAP), and the hospital layout is shuffled every session from modular room prefabs using the Fisher-Yates algorithm.",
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
        "Tailwind CSS": "fas fa-wind", "GOAP AI": "fas fa-brain", "Multiplayer": "fas fa-users",
        "Single-player": "fas fa-user", "Horror": "fas fa-ghost", "PC": "fas fa-desktop",
        "C#": "fas fa-hashtag", "FishNet": "fas fa-network-wired", "Steamworks": "fab fa-steam",
        "Blender": "fas fa-cube", "Aseprite": "fas fa-palette", "Expo": "fas fa-mobile-screen",
        "Node.js": "fab fa-node-js", "Vercel": "fas fa-cloud", "TypeScript": "fas fa-code"
    };

    const make = (tag, cls, text) => {
        const n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text) n.textContent = text;
        return n;
    };

    const grid = document.getElementById("projGrid");
    const modal = document.getElementById("projModal");
    const sliderEl = modal.querySelector(".slider");
    const track = modal.querySelector(".slider__track");
    const sliderDots = modal.querySelector(".slider__dots");
    const pmTitle = modal.querySelector(".proj-modal__title");
    const pmDetail = modal.querySelector(".proj-modal__detail");
    const pmMeta = modal.querySelector(".proj-modal__meta");
    const pmRole = modal.querySelector(".proj-modal__role");
    const pmFeatures = modal.querySelector(".proj-modal__features");
    const pmTags = modal.querySelector(".proj-modal__tags");
    const pmClose = modal.querySelector(".proj-modal__close");
    let slide = 0, slideCount = 0, modalOpen = false, lastCard = null;

    function showSlide(n) {
        slide = (n + slideCount) % slideCount;
        track.style.transform = `translateX(-${slide * 100}%)`;
        [...sliderDots.children].forEach((d, i) => d.classList.toggle("active", i === slide));
    }

    function openProject(p, card) {
        track.replaceChildren(...p.images.map(src => {
            const s = make("div", "slider__slide");
            const im = document.createElement("img");
            im.src = src;
            im.alt = `${p.title} screenshot`;
            s.style.setProperty("--img", `url("${src}")`);
            s.append(im);
            return s;
        }));
        slideCount = p.images.length;
        sliderDots.replaceChildren(...p.images.map((_, i) => {
            const d = make("button", "slider__dot");
            d.setAttribute("aria-label", `Image ${i + 1}`);
            d.addEventListener("click", () => showSlide(i));
            return d;
        }));
        sliderEl.classList.toggle("single", slideCount < 2);

        pmTitle.textContent = p.title;
        pmDetail.textContent = p.detail;
        pmMeta.textContent = p.meta || "";
        pmRole.textContent = p.role || "";
        pmFeatures.replaceChildren(...p.features.map(f => make("li", "", f)));
        pmTags.replaceChildren(...p.tech.map(t => {
            const tag = make("span", "proj-tag");
            tag.append(make("i", tagIcons[t] || "fas fa-code"), document.createTextNode(t));
            return tag;
        }));

        showSlide(0);
        lastCard = card;
        modalOpen = true;
        portfolio.style.overflowY = "hidden"; // stop the page scrolling behind the popup
        modal.classList.add("open");
        modal.setAttribute("aria-hidden", "false");
        modal.querySelector(".proj-modal__body").scrollTop = 0;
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

    projects.forEach((p, i) => {
        const card = make("article", "proj-card");
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-haspopup", "dialog");
        card.setAttribute("aria-label", `${p.title}: view details`);
        card.style.setProperty("--i", i);

        const thumb = make("div", "proj-card__thumb");
        const img = document.createElement("img");
        img.src = p.thumb;
        img.alt = "";
        img.loading = "lazy";
        thumb.style.setProperty("--img", `url("${p.thumb}")`);
        thumb.append(img);

        const body = make("div", "proj-card__body");
        body.append(
            make("h3", "proj-card__title", p.title),
            make("p", "proj-card__brief", p.brief),
            make("span", "proj-card__more", "More details ›")
        );

        card.append(thumb, body);
        card.addEventListener("click", () => openProject(p, card));
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProject(p, card); }
        });
        grid.append(card);
    });

    pmClose.addEventListener("click", closeProject);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeProject(); });
    modal.querySelector(".slider__btn.prev").addEventListener("click", () => showSlide(slide - 1));
    modal.querySelector(".slider__btn.next").addEventListener("click", () => showSlide(slide + 1));

    document.addEventListener("keydown", (e) => {
        if (!modalOpen) return;
        if (e.key === "Escape") closeProject();
        if (e.key === "ArrowLeft") showSlide(slide - 1);
        if (e.key === "ArrowRight") showSlide(slide + 1);
        if (e.key === "Tab") { // keep keyboard focus inside the popup
            const f = [...modal.querySelectorAll("button")].filter(b => b.offsetParent !== null);
            if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
            else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
        }
    });

    let touchStartX = 0;
    sliderEl.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    sliderEl.addEventListener("touchend", (e) => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (slideCount > 1 && Math.abs(diff) > 50) showSlide(slide + (diff > 0 ? 1 : -1));
    });

    // === 5. MULTIMEDIA: COLOR GLOW + LIGHTBOX (runs only when the section is enabled) ===
    const mm = document.getElementById("multimedia");
    if (mm) {
        const tiles = mm.querySelectorAll(".tile");
        const lightbox = document.getElementById("lightbox");
        const mediaBox = lightbox.querySelector(".lightbox__media");
        const capTitle = lightbox.querySelector("h3");
        const capText = lightbox.querySelector("p");
        const closeBtn = lightbox.querySelector(".lightbox__close");
        const defaultGlow = "rgba(59, 130, 246, 0.3)";
        let lastTile = null;
        let isOpen = false;

        const setGlow = (hex) => {
            if (!hex) return mm.style.setProperty("--glow", defaultGlow);
            const n = parseInt(hex.slice(1), 16);
            mm.style.setProperty("--glow", `rgba(${n >> 16}, ${(n >> 8) & 255}, ${n & 255}, 0.4)`);
        };

        function openLightbox(tile) {
            const { type, src, desc, color } = tile.dataset;
            const title = tile.querySelector(".tile__title").textContent;
            let el;
            if (type === "video") {
                el = document.createElement("video");
                Object.assign(el, { src, controls: true, autoplay: true, playsInline: true });
            } else if (type === "embed") {
                el = document.createElement("iframe");
                Object.assign(el, { src, title, allowFullscreen: true });
                el.allow = "autoplay; fullscreen";
            } else {
                el = document.createElement("img");
                Object.assign(el, { src, alt: title });
            }
            mediaBox.replaceChildren(el);
            capTitle.textContent = title;
            capText.textContent = desc || tile.querySelector(".tile__subtitle").textContent;

            lastTile = tile;
            isOpen = true;
            setGlow(color);
            portfolio.style.overflowY = "hidden"; // stop the page scrolling behind the popup
            lightbox.classList.add("open");
            lightbox.setAttribute("aria-hidden", "false");
            closeBtn.focus();
        }

        function closeLightbox() {
            if (!isOpen) return;
            isOpen = false;
            lightbox.classList.remove("open");
            lightbox.setAttribute("aria-hidden", "true");
            mediaBox.replaceChildren(); // also stops any playing video
            portfolio.style.overflowY = "";
            setGlow(null);
            if (lastTile) lastTile.focus();
        }

        tiles.forEach(tile => {
            tile.addEventListener("mouseenter", () => !isOpen && setGlow(tile.dataset.color));
            tile.addEventListener("mouseleave", () => !isOpen && setGlow(null));
            tile.addEventListener("focus", () => !isOpen && setGlow(tile.dataset.color));
            tile.addEventListener("blur", () => !isOpen && setGlow(null));
            tile.addEventListener("click", () => openLightbox(tile));
            tile.addEventListener("keydown", (e) => {
                if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(tile); }
            });
        });

        closeBtn.addEventListener("click", closeLightbox);
        lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
        document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });
    }

    // === 6. SECURE CONTACT LINKS ===
    document.querySelectorAll(".secure-link").forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            const realLink = atob(this.getAttribute("data-secure"));
            if (realLink.startsWith("http")) {
                window.open(realLink, "_blank");
            } else {
                window.location.href = realLink;
            }
        });
    });

    // === 7. CUSTOM CURSOR (desktop mouse only; touch devices keep their normal behavior) ===
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const root = document.documentElement;
        const dot = document.createElement("div");
        const ring = document.createElement("div");
        dot.className = "cursor-dot";
        ring.className = "cursor-ring";
        document.body.append(ring, dot);
        root.classList.add("has-custom-cursor");

        const smooth = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0.18;
        const interactive = "a, button, [role='button'], .skill-tag, .social-card, .tile, .proj-card";
        let x = -100, y = -100, rx = x, ry = y, shown = false;

        document.addEventListener("mousemove", (e) => {
            x = e.clientX;
            y = e.clientY;
            dot.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            if (!shown) {
                shown = true;
                rx = x;
                ry = y;
                root.classList.add("cursor-active");
            }
        });

        // The ring trails the dot a little
        (function follow() {
            rx += (x - rx) * smooth;
            ry += (y - ry) * smooth;
            ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
            requestAnimationFrame(follow);
        })();

        document.addEventListener("mouseover", (e) => {
            root.classList.toggle("cursor-hover", !!e.target.closest(interactive));
            // Embedded videos/iframes swallow mouse events, so give them the normal cursor
            root.classList.toggle("cursor-native", !!e.target.closest("iframe, video"));
        });
        document.addEventListener("mousedown", () => root.classList.add("cursor-down"));
        document.addEventListener("mouseup", () => root.classList.remove("cursor-down"));
        root.addEventListener("mouseleave", () => root.classList.remove("cursor-active"));
        root.addEventListener("mouseenter", () => { if (shown) root.classList.add("cursor-active"); });
    }

});