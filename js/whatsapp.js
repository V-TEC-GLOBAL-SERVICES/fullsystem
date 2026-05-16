/* ============================================================
   WHATSAPP.JS — Geração de mensagens e links para WhatsApp
   Centraliza toda a lógica de comunicação via WhatsApp
   ============================================================ */


/* Gera link completo do WhatsApp com mensagem pré-preenchida */
function gerarLinkWhatsApp(mensagem) {
    const numero = CONFIG.contactos.whatsapp;
    const textoCodificado = encodeURIComponent(mensagem);
    return `https://wa.me/${numero}?text=${textoCodificado}`;
}


/* Mensagem genérica (botão flutuante, hero, CTA final) */
function mensagemGenerica() {
    return `Olá ${CONFIG.negocio.nome}! 👋\n\n` +
           `Visitei o site e gostaria de mais informações sobre os vossos serviços.\n\n` +
           `Obrigado(a)!`;
}


/* Mensagem de pedido do carrinho (produtos físicos) */
function mensagemPedidoCarrinho(itens) {
    let msg = `Olá ${CONFIG.negocio.nome}! 🛒\n\nGostaria de encomendar:\n\n`;

    itens.forEach(item => {
        const subtotal = item.preco * item.qty;
        msg += `• ${item.qty}× ${item.nome} — ${formatarPreco(subtotal)}\n`;
    });

    const total = itens.reduce((s, i) => s + (i.preco * i.qty), 0);
    msg += `\n*Total: ${formatarPreco(total)}*\n\n`;
    msg += `Aguardo confirmação de disponibilidade e detalhes de entrega. Obrigado(a)!`;

    return msg;
}


/* Mensagem de pedido de orçamento (serviços) */
function mensagemOrcamento(nomeServico) {
    return `Olá ${CONFIG.negocio.nome}! 📋\n\n` +
           `Tenho interesse no serviço de *${nomeServico}* e gostaria de receber um orçamento personalizado.\n\n` +
           `Aguardo retorno para conversarmos sobre os detalhes.\n\nObrigado(a)!`;
}


/* Mensagem de interesse em plano (assinaturas, mensalidades) */
function mensagemPlano(nomePlano, preco) {
    return `Olá ${CONFIG.negocio.nome}! ⭐\n\n` +
           `Tenho interesse no plano *${nomePlano}* (${formatarPreco(preco)}).\n\n` +
           `Gostaria de saber mais detalhes e como começar.\n\nObrigado(a)!`;
}


/* Mensagem do formulário de contacto */
function mensagemFormulario(dados) {
    let msg = `Olá ${CONFIG.negocio.nome}! 📩\n\n`;
    msg += `Nome: ${dados.nome}\n`;
    msg += `Telefone: ${dados.telefone}\n`;
    if (dados.email) msg += `Email: ${dados.email}\n`;
    msg += `\nMensagem:\n${dados.mensagem}\n\nAguardo retorno!`;
    return msg;
}


/* Abrir WhatsApp com mensagem (atalho) */
function abrirWhatsApp(mensagem) {
    window.open(gerarLinkWhatsApp(mensagem), "_blank");
}


/* Formatar preço com moeda local */
function formatarPreco(valor) {
    return valor.toLocaleString("pt-AO") + " Kz";
}
