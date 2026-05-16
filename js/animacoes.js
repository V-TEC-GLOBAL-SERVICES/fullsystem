/* ============================================================
   ANIMACOES.JS — Animações de scroll, header, menu mobile, toast
   ============================================================ */


/* Observa elementos com classe .reveal e anima-os ao aparecer */
function observarElementos() {
    const elementos = document.querySelectorAll(".reveal:not(.visible)");
    if (elementos.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    elementos.forEach(el => observer.observe(el));
}


/* Mostra notificação flutuante */
function mostrarToast(mensagem) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = mensagem;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
}


/* Adiciona sombra ao header ao rolar */
function inicializarHeader() {
    const header = document.getElementById("header");
    if (!header) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 20) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
}


/* Menu mobile (hambúrguer) */
function inicializarMenuMobile() {
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
        nav.classList.toggle("active");
    });

    // Fecha menu ao clicar num link
    nav.querySelectorAll(".nav__link").forEach(link => {
        link.addEventListener("click", () => nav.classList.remove("active"));
    });
}


/* Marca elementos para animar ao aparecer */
function marcarElementosParaAnimar() {
    const seletores = [
        ".section-header",
        ".step",
        ".testimonial",
        ".area",
        ".plan",
        ".faq__item",
        ".trust__item",
        ".stats__item",
        ".gallery__item",
        ".product"
    ];

    document.querySelectorAll(seletores.join(",")).forEach(el => {
        if (!el.classList.contains("reveal")) {
            el.classList.add("reveal");
        }
    });
}
