/* ============================================================
   MAIN.JS — Orquestrador principal
   Aplica configurações, popula textos, inicializa funcionalidades
   ============================================================ */


/* ============================================================
   APLICAR TEMA E FONTES NO BODY
   ============================================================ */
function aplicarTema() {
    const body = document.body;

    // Remove qualquer tema/fonte anterior
    body.className = body.className.replace(/\btema-\S+/g, "").replace(/\bfontes-\S+/g, "").trim();

    // Aplica os novos do config
    body.classList.add(`tema-${CONFIG.tema.paleta}`);
    body.classList.add(`fontes-${CONFIG.tema.fontes}`);
}


/* ============================================================
   PREENCHER TEXTOS DA PÁGINA A PARTIR DO CONFIG
   ============================================================ */
function preencherTextos() {

    // ---- TÍTULO DA PÁGINA E LOGO ----
    document.title = `${CONFIG.negocio.nome} — ${CONFIG.negocio.slogan}`;

    document.querySelectorAll(".logo__mark").forEach(el => el.textContent = CONFIG.negocio.logoTexto);
    document.querySelectorAll(".logo__text").forEach(el => el.textContent = CONFIG.negocio.nome);

    // ---- HERO ----
    setHTML(".hero__eyebrow", CONFIG.hero.eyebrow);
    setHTML(".hero__title", `${CONFIG.hero.tituloAntes} <em>${CONFIG.hero.tituloDestaque}</em> ${CONFIG.hero.tituloDepois}`);
    setText(".hero__subtitle", CONFIG.hero.subtitulo);
    setText(".hero__cta-primary", CONFIG.hero.ctaPrimario);
    setText(".hero__cta-secondary", CONFIG.hero.ctaSecundario);
    setText(".hero__badge strong", CONFIG.hero.badgeNumero);
    setText(".hero__badge span", CONFIG.hero.badgeTexto);

    // ---- BARRA DE CONFIANÇA ----
    const trustGrid = document.querySelector(".trust__grid");
    if (trustGrid && CONFIG.diferenciais) {
        trustGrid.innerHTML = CONFIG.diferenciais.map(d => `
            <div class="trust__item">
                <div class="trust__icon">${d.icone}</div>
                <div>
                    <h3>${d.titulo}</h3>
                    <p>${d.descricao}</p>
                </div>
            </div>
        `).join("");
    }

    // ---- ESTATÍSTICAS ----
    const statsGrid = document.querySelector(".stats__grid");
    if (statsGrid && CONFIG.estatisticas) {
        statsGrid.innerHTML = CONFIG.estatisticas.map(s => `
            <div class="stats__item">
                <strong>${s.numero}</strong>
                <span>${s.legenda}</span>
            </div>
        `).join("");
    }

    // ---- SOBRE NÓS ----
    if (CONFIG.sobre) {
        setText(".about__eyebrow", CONFIG.sobre.eyebrow);
        setText(".about__title", CONFIG.sobre.titulo);
        const aboutText = document.querySelector(".about__content .about__text");
        if (aboutText) {
            aboutText.innerHTML = CONFIG.sobre.paragrafos.map(p => `<p>${p}</p>`).join("");
        }
        const aboutImg = document.querySelector(".about__image img");
        if (aboutImg) {
            aboutImg.src = CONFIG.sobre.imagem;
            aboutImg.setAttribute("onerror", `this.src='${CONFIG.sobre.imagemFallback}'`);
        }
    }

    // ---- COMO FUNCIONA ----
    const stepsContainer = document.querySelector(".steps");
    if (stepsContainer && CONFIG.passos) {
        stepsContainer.innerHTML = CONFIG.passos.map(p => `
            <div class="step">
                <div class="step__number">${p.numero}</div>
                <h3>${p.titulo}</h3>
                <p>${p.descricao}</p>
            </div>
        `).join("");
    }

    // ---- PLANOS ----
    const plansGrid = document.querySelector(".plans__grid");
    if (plansGrid && CONFIG.planos) {
        plansGrid.innerHTML = CONFIG.planos.map(plano => `
            <div class="plan ${plano.destaque ? 'plan--featured' : ''}">
                <h3 class="plan__name">${plano.nome}</h3>
                <p class="plan__desc">${plano.descricao}</p>
                <div class="plan__price">
                    <strong>${formatarPreco(plano.preco)}</strong>
                    <span>${plano.periodo}</span>
                </div>
                <ul class="plan__benefits">
                    ${plano.beneficios.map(b => `<li>${b}</li>`).join("")}
                </ul>
                <button class="btn btn--primary btn--full"
                        onclick="abrirWhatsApp(mensagemPlano('${plano.nome}', ${plano.preco}))">
                    ${plano.cta}
                </button>
            </div>
        `).join("");
    }

    // ---- GALERIA ----
    const galleryGrid = document.querySelector(".gallery__grid");
    if (galleryGrid && CONFIG.galeria) {
        galleryGrid.innerHTML = CONFIG.galeria.map(g => `
            <div class="gallery__item">
                <img src="${g.imagem}" alt="${g.legenda}" onerror="this.src='${g.fallback}'">
            </div>
        `).join("");
    }

    // ---- VÍDEO ----
    if (CONFIG.video && CONFIG.video.youtubeId) {
        const videoWrapper = document.querySelector(".video__wrapper");
        if (videoWrapper) {
            videoWrapper.innerHTML = `
                <iframe src="https://www.youtube.com/embed/${CONFIG.video.youtubeId}"
                        title="${CONFIG.video.titulo}"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowfullscreen></iframe>
            `;
        }
    }

    // ---- DEPOIMENTOS ----
    const testimonialsGrid = document.querySelector(".testimonials__grid");
    if (testimonialsGrid && CONFIG.depoimentos) {
        testimonialsGrid.innerHTML = CONFIG.depoimentos.map(d => `
            <div class="testimonial">
                <div class="stars">${"★".repeat(d.estrelas)}</div>
                <p>"${d.texto}"</p>
                <div class="testimonial__author">
                    <strong>${d.autor}</strong>
                    <span>${d.cargo}</span>
                </div>
            </div>
        `).join("");
    }

    // ---- ÁREAS DE ATUAÇÃO ----
    const areasGrid = document.querySelector(".areas__grid");
    if (areasGrid && CONFIG.areas) {
        setText(".areas__title", CONFIG.areas.titulo);
        setText(".areas__subtitle", CONFIG.areas.subtitulo);
        areasGrid.innerHTML = CONFIG.areas.zonas.map(z => `
            <div class="area">
                <h3>${z.nome}</h3>
                <p>${z.bairros}</p>
                <span class="area__time">Entrega em ${z.tempo}</span>
            </div>
        `).join("");
    }

    // ---- URGÊNCIA ----
    if (CONFIG.urgencia) {
        setText(".urgency__eyebrow", CONFIG.urgencia.eyebrow);
        setText(".urgency__title", CONFIG.urgencia.titulo);
        setText(".urgency__desc", CONFIG.urgencia.descricao);
        setText(".urgency__cta", CONFIG.urgencia.cta);
    }

    // ---- FAQ ----
    const faqList = document.querySelector(".faq__list");
    if (faqList && CONFIG.faq) {
        faqList.innerHTML = CONFIG.faq.map(item => `
            <details class="faq__item">
                <summary>${item.pergunta}</summary>
                <p>${item.resposta}</p>
            </details>
        `).join("");
    }

    // ---- CTA FINAL ----
    if (CONFIG.ctaFinal) {
        const titulo = CONFIG.ctaFinal.titulo.replace(
            CONFIG.ctaFinal.tituloDestaque,
            `<em>${CONFIG.ctaFinal.tituloDestaque}</em>`
        );
        setHTML(".final-cta__title", titulo);
        setText(".final-cta__desc", CONFIG.ctaFinal.descricao);
        setText(".final-cta__btn", CONFIG.ctaFinal.botao);
    }

    // ---- FORMULÁRIO DE CONTACTO ----
    if (CONFIG.formulario) {
        setText(".contact__title", CONFIG.formulario.titulo);
        setText(".contact__subtitle", CONFIG.formulario.subtitulo);
        setPlaceholder('[name="nome"]', CONFIG.formulario.campos.nome);
        setPlaceholder('[name="telefone"]', CONFIG.formulario.campos.telefone);
        setPlaceholder('[name="email"]', CONFIG.formulario.campos.email);
        setPlaceholder('[name="mensagem"]', CONFIG.formulario.campos.mensagem);
        setText(".contact__submit", CONFIG.formulario.botao);
    }

    // ---- RODAPÉ ----
    setText(".footer__slogan", CONFIG.negocio.slogan);
    setText(".footer__phone", "📞 " + CONFIG.contactos.telefone);
    setText(".footer__email", "✉ " + CONFIG.contactos.email);
    setText(".footer__address", "📍 " + CONFIG.contactos.endereco);
    setText(".footer__hours-week", CONFIG.horario.semana);
    setText(".footer__hours-saturday", CONFIG.horario.sabado);
    setText(".footer__hours-sunday", CONFIG.horario.domingo);
    setText(".footer__copyright", CONFIG.negocio.copyright);

    // Links de redes sociais (esconde se vazio)
    setSocialLink(".social__instagram", CONFIG.contactos.instagram);
    setSocialLink(".social__facebook", CONFIG.contactos.facebook);
    setSocialLink(".social__tiktok", CONFIG.contactos.tiktok);
    setSocialLink(".social__youtube", CONFIG.contactos.youtube);
}


/* ============================================================
   FUNÇÕES AUXILIARES PARA POPULAR TEXTOS
   ============================================================ */
function setText(seletor, valor) {
    const el = document.querySelector(seletor);
    if (el && valor !== undefined) el.textContent = valor;
}

function setHTML(seletor, valor) {
    const el = document.querySelector(seletor);
    if (el && valor !== undefined) el.innerHTML = valor;
}

function setPlaceholder(seletor, valor) {
    const el = document.querySelector(seletor);
    if (el && valor !== undefined) el.placeholder = valor;
}

function setSocialLink(seletor, url) {
    const el = document.querySelector(seletor);
    if (!el) return;
    if (url && url.trim() !== "") {
        el.href = url;
        el.style.display = "";
    } else {
        el.style.display = "none";
    }
}


/* ============================================================
   LIGAR TODOS OS BOTÕES DE WHATSAPP DA PÁGINA
   ============================================================ */
function ligarBotoesWhatsApp() {
    const msgGenerica = mensagemGenerica();
    const linkGenerico = gerarLinkWhatsApp(msgGenerica);

    // Todos os botões que devem abrir WhatsApp com mensagem genérica
    document.querySelectorAll('[data-whatsapp="generico"]').forEach(el => {
        el.href = linkGenerico;
        el.target = "_blank";
    });

    // Botão de urgência (mensagem específica)
    document.querySelectorAll('[data-whatsapp="urgencia"]').forEach(el => {
        const msg = `Olá ${CONFIG.negocio.nome}! 🎁\n\n` +
                    `Vi a oferta no site e tenho interesse. Pode dar-me mais detalhes?\n\nObrigado(a)!`;
        el.href = gerarLinkWhatsApp(msg);
        el.target = "_blank";
    });
}


/* ============================================================
   INICIALIZAÇÃO PRINCIPAL
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {

    // 1. Aplica tema e fontes do config
    aplicarTema();

    // 2. Preenche todos os textos a partir do config
    preencherTextos();

    // 3. Inicializa catálogo (se a secção existe)
    if (document.getElementById("catalog-grid")) {
        renderizarAbas();
        renderizarCatalogo("todos");
        atualizarCarrinho();
    }

    // 4. Inicializa carrinho lateral (se existe)
    const cartBtn = document.getElementById("cart-btn");
    const cartClose = document.getElementById("cart-close");
    const cartOverlay = document.getElementById("cart-overlay");
    const cartCheckout = document.getElementById("cart-checkout");

    if (cartBtn) cartBtn.addEventListener("click", abrirCarrinho);
    if (cartClose) cartClose.addEventListener("click", fecharCarrinho);
    if (cartOverlay) cartOverlay.addEventListener("click", fecharCarrinho);
    if (cartCheckout) cartCheckout.addEventListener("click", finalizarPedido);

    // 5. Liga formulário de contacto
    inicializarFormulario();

    // 6. Liga todos os botões de WhatsApp
    ligarBotoesWhatsApp();

    // 7. Header com sombra ao rolar
    inicializarHeader();

    // 8. Menu mobile
    inicializarMenuMobile();

    // 9. Animações ao rolar
    marcarElementosParaAnimar();
    observarElementos();
});
