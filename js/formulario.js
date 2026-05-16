/* ============================================================
   FORMULARIO.JS — Formulário de contacto que envia para WhatsApp
   Sem servidor, sem backend, sem email.
   ============================================================ */


/* Liga o formulário de contacto à função de envio */
function inicializarFormulario() {
    const form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        // Recolhe os dados dos campos
        const dados = {
            nome: form.querySelector('[name="nome"]').value.trim(),
            telefone: form.querySelector('[name="telefone"]').value.trim(),
            email: form.querySelector('[name="email"]')?.value.trim() || "",
            mensagem: form.querySelector('[name="mensagem"]').value.trim()
        };

        // Validação simples
        if (!dados.nome || !dados.telefone || !dados.mensagem) {
            mostrarToast("Por favor preencha os campos obrigatórios");
            return;
        }

        // Envia para o WhatsApp
        abrirWhatsApp(mensagemFormulario(dados));

        // Limpa o formulário
        form.reset();
        mostrarToast("A abrir o WhatsApp...");
    });
}
