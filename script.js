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
            navLinks.forEach(link => link.classList.remove("active"));
            const activeLink = document.querySelector(`.nav-links a[href="#${id}"]`);
            if (activeLink) activeLink.classList.add("active");
 
            const sectionTitle = entry.target.querySelector("h2");
            if (sectionTitle) digitalScramble(sectionTitle);
            entry.target.querySelectorAll(".skill-tag").forEach(digitalScramble);
        });
    }, { root: portfolio, threshold: 0.5 });
 
    sections.forEach(section => observer.observe(section));
 
    // === 4. 3D PROJECT CAROUSEL ===
    const cards = [...document.querySelectorAll(".card")];
    const dotsBox = document.querySelector(".dots");
    const titleEl = document.querySelector(".project-title");
    const detailsEl = document.querySelector(".project-details");
    const container = document.querySelector(".carousel-container");
    let current = 0;
    let busy = false;
 
    const dots = cards.map((_, i) => {
        const dot = document.createElement("div");
        dot.className = "dot";
        dot.addEventListener("click", () => goTo(i));
        dotsBox.appendChild(dot);
        return dot;
    });
 
    function goTo(index) {
        if (busy) return;
        busy = true;
 
        const total = cards.length;
        current = (index + total) % total;
 
        cards.forEach((card, i) => {
            let d = (i - current + total) % total;
            if (d > total / 2) d -= total; // signed distance from center
 
            const pos = { 0: "center", 1: "right-1", "-1": "left-1", 2: "right-2", "-2": "left-2" }[d] || "hidden";
            card.className = `card ${pos}`;
        });
 
        dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
 
        titleEl.style.opacity = detailsEl.style.opacity = "0";
        setTimeout(() => {
            titleEl.textContent = cards[current].dataset.title;
            detailsEl.textContent = cards[current].dataset.details;
            titleEl.style.opacity = detailsEl.style.opacity = "1";
        }, 300);
 
        setTimeout(() => { busy = false; }, 800);
    }
 
    document.querySelector(".nav-arrow.left").addEventListener("click", () => goTo(current - 1));
    document.querySelector(".nav-arrow.right").addEventListener("click", () => goTo(current + 1));
    cards.forEach((card, i) => card.addEventListener("click", () => goTo(i)));
 
    // Arrow keys only while the projects section is on screen
    document.addEventListener("keydown", (e) => {
        const r = document.getElementById("projects").getBoundingClientRect();
        if (r.top > innerHeight / 2 || r.bottom < innerHeight / 2) return;
        if (e.key === "ArrowLeft") goTo(current - 1);
        if (e.key === "ArrowRight") goTo(current + 1);
    });
 
    // Swipe only on the carousel itself
    let touchStartX = 0;
    container.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    container.addEventListener("touchend", (e) => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) goTo(current + (diff > 0 ? 1 : -1));
    });
 
    goTo(0);
 
    // === 5. SECURE CONTACT LINKS ===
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
 
});
 