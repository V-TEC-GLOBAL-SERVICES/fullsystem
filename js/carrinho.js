/* ============================================================
   CARRINHO.JS — Gestão do carrinho de compras
   Para negócios com produtos físicos. Persiste em localStorage.
   ============================================================ */


// Estado do carrinho (carregado do navegador se existir)
let carrinho = JSON.parse(localStorage.getItem("funil-cart") || "[]");


/* Salva o carrinho no navegador */
function salvarCarrinho() {
    localStorage.setItem("funil-cart", JSON.stringify(carrinho));
}


/* Renderiza os produtos do catálogo (filtrados por categoria) */
function renderizarCatalogo(categoria = "todos") {
    const grid = document.getElementById("catalog-grid");
    if (!grid) return;

    const produtos = categoria === "todos"
        ? CONFIG.catalogo
        : CONFIG.catalogo.filter(p => p.categoria === categoria);

    grid.innerHTML = produtos.map(p => {
        const isServico = p.tipo === "servico" || p.preco === 0;
        const precoHtml = isServico
            ? `<span class="product__price product__price--quote">Sob orçamento</span>`
            : `<span class="product__price">${formatarPreco(p.preco)}</span>`;

        const botaoHtml = isServico
            ? `<button class="product__btn" onclick="pedirOrcamento('${p.id}')">Pedir Orçamento</button>`
            : `<button class="product__btn" onclick="adicionarAoCarrinho('${p.id}')">Adicionar</button>`;

        const badgeHtml = p.badge
            ? `<span class="badge badge--solid product__badge">${p.badge}</span>`
            : "";

        return `
            <article class="product reveal">
                <div class="product__image">
                    ${badgeHtml}
                    <img src="${p.imagem}" alt="${p.nome}"
                         onerror="this.src='${p.imagemFallback}'">
                </div>
                <div class="product__body">
                    <span class="product__category">${p.categoria}</span>
                    <h3 class="product__name">${p.nome}</h3>
                    <p class="product__desc">${p.descricao}</p>
                    <div class="product__footer">
                        ${precoHtml}
                        ${botaoHtml}
                    </div>
                </div>
            </article>
        `;
    }).join("");

    // Reaplica animações nos novos elementos
    if (typeof observarElementos === "function") observarElementos();
}


/* Renderiza as abas de categoria */
function renderizarAbas() {
    const tabsContainer = document.querySelector(".catalog__tabs");
    if (!tabsContainer) return;

    tabsContainer.innerHTML = CONFIG.catalogoCategorias.map((cat, i) => `
        <button class="tab ${i === 0 ? 'active' : ''}" data-category="${cat.id}">
            ${cat.nome}
        </button>
    `).join("");

    // Liga clique nas abas
    tabsContainer.querySelectorAll(".tab").forEach(tab => {
        tab.addEventListener("click", () => {
            tabsContainer.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            renderizarCatalogo(tab.dataset.category);
        });
    });
}


/* Adiciona produto ao carrinho */
function adicionarAoCarrinho(idProduto) {
    const produto = CONFIG.catalogo.find(p => p.id === idProduto);
    if (!produto) return;

    const existente = carrinho.find(i => i.id === idProduto);
    if (existente) {
        existente.qty++;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem,
            imagemFallback: produto.imagemFallback,
            qty: 1
        });
    }

    salvarCarrinho();
    atualizarCarrinho();
    mostrarToast(`${produto.nome} adicionado ao carrinho ✓`);

    // Animação no contador
    const contador = document.getElementById("cart-count");
    if (contador) {
        contador.classList.remove("pulse");
        void contador.offsetWidth;
        contador.classList.add("pulse");
    }
}


/* Altera quantidade (+1 ou -1) */
function alterarQuantidade(idProduto, delta) {
    const item = carrinho.find(i => i.id === idProduto);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
        carrinho = carrinho.filter(i => i.id !== idProduto);
    }

    salvarCarrinho();
    atualizarCarrinho();
}


/* Remove item do carrinho */
function removerDoCarrinho(idProduto) {
    carrinho = carrinho.filter(i => i.id !== idProduto);
    salvarCarrinho();
    atualizarCarrinho();
}


/* Atualiza interface do carrinho (contador, lista, total) */
function atualizarCarrinho() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");
    const checkoutBtn = document.getElementById("cart-checkout");

    if (!cartItems || !cartCount || !cartTotal || !checkoutBtn) return;

    const totalUnidades = carrinho.reduce((s, i) => s + i.qty, 0);
    cartCount.textContent = totalUnidades;
    cartCount.style.display = totalUnidades > 0 ? "grid" : "none";

    const valorTotal = carrinho.reduce((s, i) => s + (i.preco * i.qty), 0);
    cartTotal.textContent = formatarPreco(valorTotal);

    checkoutBtn.disabled = carrinho.length === 0;

    if (carrinho.length === 0) {
        cartItems.innerHTML = `<p class="cart__empty">O carrinho está vazio.<br>Adicione os seus favoritos!</p>`;
        return;
    }

    cartItems.innerHTML = carrinho.map(item => `
        <div class="cart-item">
            <div class="cart-item__image">
                <img src="${item.imagem}" alt="${item.nome}"
                     onerror="this.src='${item.imagemFallback}'">
            </div>
            <div class="cart-item__info">
                <div class="cart-item__name">${item.nome}</div>
                <div class="cart-item__price">${formatarPreco(item.preco * item.qty)}</div>
                <div class="cart-item__controls">
                    <button class="qty-btn" onclick="alterarQuantidade('${item.id}', -1)">−</button>
                    <span class="cart-item__qty">${item.qty}</span>
                    <button class="qty-btn" onclick="alterarQuantidade('${item.id}', 1)">+</button>
                    <button class="cart-item__remove" onclick="removerDoCarrinho('${item.id}')">Remover</button>
                </div>
            </div>
        </div>
    `).join("");
}


/* Finaliza pedido — envia tudo para WhatsApp */
function finalizarPedido() {
    if (carrinho.length === 0) return;
    abrirWhatsApp(mensagemPedidoCarrinho(carrinho));
}


/* Pedido de orçamento para serviços */
function pedirOrcamento(idProduto) {
    const produto = CONFIG.catalogo.find(p => p.id === idProduto);
    if (!produto) return;
    abrirWhatsApp(mensagemOrcamento(produto.nome));
}


/* Abrir / fechar carrinho lateral */
function abrirCarrinho() {
    const cart = document.getElementById("cart");
    const overlay = document.getElementById("cart-overlay");
    if (cart) cart.classList.add("active");
    if (overlay) overlay.classList.add("active");
    document.body.classList.add("no-scroll");
}

function fecharCarrinho() {
    const cart = document.getElementById("cart");
    const overlay = document.getElementById("cart-overlay");
    if (cart) cart.classList.remove("active");
    if (overlay) overlay.classList.remove("active");
    document.body.classList.remove("no-scroll");
}
