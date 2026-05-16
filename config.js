/* ============================================================
   ⚙️  CONFIG.JS — CENTRO DE PERSONALIZAÇÃO DO PROJETO
   ============================================================

   Este é o ÚNICO arquivo que tens de editar para personalizar
   a landing page para um novo negócio.

   90% das mudanças acontecem aqui. Os outros arquivos (HTML,
   CSS, JS) raramente precisam de ser tocados.

   COMO USAR:
   1. Edita os valores entre aspas " "
   2. Não apagues vírgulas nem chavetas { }
   3. Salva o arquivo e atualiza o navegador
   ============================================================ */


const CONFIG = {

    /* ========================================================
       1. INFORMAÇÕES DO NEGÓCIO
       ======================================================== */
    negocio: {
        nome: "Nome do Negócio",              // Ex: "Brie Space HBO"
        slogan: "Slogan curto e impactante",  // Ex: "Floricultura em Luanda"
        logoTexto: "N",                       // Letra única do logo circular
        copyright: "© 2026 Nome do Negócio. Todos os direitos reservados."
    },


    /* ========================================================
       2. CONTACTOS (CRÍTICO — usado em todos os botões)
       ======================================================== */
    contactos: {
        // ⚠️ NÚMERO DE WHATSAPP — formato internacional, sem + nem espaços
        // Angola: 244 + número (ex: "244923456789")
        // Brasil: 55 + número (ex: "5511987654321")
        // Portugal: 351 + número (ex: "351912345678")
        whatsapp: "244900000000",

        telefone: "+244 900 000 000",
        email: "contacto@negocio.com",
        endereco: "Luanda, Angola",

        // Redes sociais (deixe vazio "" para esconder)
        instagram: "https://instagram.com/seu_negocio",
        facebook: "https://facebook.com/seu_negocio",
        tiktok: "",
        youtube: ""
    },


    /* ========================================================
       3. HORÁRIO DE FUNCIONAMENTO
       ======================================================== */
    horario: {
        semana: "Seg — Sex: 09h às 18h",
        sabado: "Sábado: 09h às 14h",
        domingo: "Domingo: Fechado"
    },


    /* ========================================================
       4. TEMA VISUAL — CORES E FONTES
       ========================================================
       Escolhe UMA das paletas disponíveis trocando o valor:

       "elegante"   → Preto + dourado + off-white (luxo, joalharia, advocacia)
       "romantico"  → Rosa + bege + dourado-rosé (beleza, floricultura, casamentos)
       "confianca"  → Azul-marinho + branco (saúde, finanças, tecnologia)
       "energia"    → Laranja + preto (fitness, marketing, eventos)
       "natural"    → Verde + terra + creme (orgânicos, bem-estar, sustentabilidade)
       ======================================================== */
    tema: {
        paleta: "elegante",

        // Combinação de fontes — escolha UMA:
        // "classica"     → Cormorant + Manrope (elegante, refinado)
        // "moderna"      → Space Grotesk + Inter (tech, contemporâneo)
        // "descontraida" → Fraunces + DM Sans (criativo, amigável)
        fontes: "classica"
    },


    /* ========================================================
       5. TEXTOS DO HERO (TOPO DA PÁGINA)
       ======================================================== */
    hero: {
        eyebrow: "Categoria · Tipo de Negócio",
        tituloAntes: "Headline principal com",
        tituloDestaque: "destaque",            // Esta parte fica em itálico colorido
        tituloDepois: "e final",
        subtitulo: "Subtítulo que explica o que faz, para quem e por quê. Mantenha curto (2 linhas).",
        ctaPrimario: "Ver Catálogo",
        ctaSecundario: "Falar no WhatsApp",
        badgeNumero: "500+",
        badgeTexto: "clientes satisfeitos"
    },


    /* ========================================================
       6. BARRA DE CONFIANÇA (4 DIFERENCIAIS)
       ======================================================== */
    diferenciais: [
        { icone: "⚡", titulo: "Resposta rápida",     descricao: "Atendemos em minutos" },
        { icone: "✓",  titulo: "Qualidade garantida", descricao: "Satisfação 100%" },
        { icone: "💳", titulo: "Pagamento fácil",     descricao: "Várias formas" },
        { icone: "📍", titulo: "Toda Luanda",         descricao: "Onde estiver" }
    ],


    /* ========================================================
       7. PRODUTOS / SERVIÇOS / PACOTES (CATÁLOGO)
       ========================================================

       CAMPOS DE CADA ITEM:
       - id:        identificador único (texto sem espaços nem acentos)
       - nome:      nome visível
       - categoria: "categoria1" | "categoria2" | "categoria3" (suas categorias)
       - descricao: texto curto que aparece no card
       - preco:     número em moeda local. Use 0 para "Sob consulta/orçamento"
       - imagem:    caminho da foto (ex: "images/produto-1.jpg")
       - badge:     etiqueta opcional ("NOVO", "POPULAR", "OFERTA")
       - tipo:      "produto" (vai ao carrinho) | "servico" (pede orçamento)
       ======================================================== */
    catalogoCategorias: [
        { id: "todos",      nome: "Todos" },
        { id: "categoria1", nome: "Categoria 1" },
        { id: "categoria2", nome: "Categoria 2" },
        { id: "categoria3", nome: "Categoria 3" }
    ],

    catalogo: [
        {
            id: "item-1",
            nome: "Produto/Serviço 1",
            categoria: "categoria1",
            descricao: "Descrição curta do que é, beneficio principal.",
            preco: 15000,
            imagem: "images/item-1.jpg",
            imagemFallback: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&q=80",
            badge: "POPULAR",
            tipo: "produto"
        },
        {
            id: "item-2",
            nome: "Produto/Serviço 2",
            categoria: "categoria1",
            descricao: "Descrição curta do que é, beneficio principal.",
            preco: 25000,
            imagem: "images/item-2.jpg",
            imagemFallback: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80",
            badge: "",
            tipo: "produto"
        },
        {
            id: "item-3",
            nome: "Produto/Serviço 3",
            categoria: "categoria2",
            descricao: "Descrição curta do que é, beneficio principal.",
            preco: 35000,
            imagem: "images/item-3.jpg",
            imagemFallback: "https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=600&q=80",
            badge: "NOVO",
            tipo: "produto"
        },
        {
            id: "item-4",
            nome: "Serviço Personalizado",
            categoria: "categoria3",
            descricao: "Serviço sob medida com orçamento individual.",
            preco: 0,
            imagem: "images/item-4.jpg",
            imagemFallback: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&q=80",
            badge: "",
            tipo: "servico"
        }
    ],


    /* ========================================================
       8. PACOTES / PLANOS COM PREÇOS
       ========================================================
       Útil para serviços, cursos, mensalidades.
       Use 3 planos (Básico, Recomendado, Premium é o padrão).
       ======================================================== */
    planos: [
        {
            nome: "Básico",
            preco: 50000,
            periodo: "/ mês",
            descricao: "Para quem está a começar",
            destaque: false,
            beneficios: [
                "Benefício 1",
                "Benefício 2",
                "Benefício 3",
                "Benefício 4"
            ],
            cta: "Começar"
        },
        {
            nome: "Profissional",
            preco: 120000,
            periodo: "/ mês",
            descricao: "O nosso mais escolhido",
            destaque: true,   // Plano destacado visualmente
            beneficios: [
                "Tudo do Básico",
                "Benefício 5",
                "Benefício 6",
                "Benefício 7",
                "Benefício 8"
            ],
            cta: "Escolher Plano"
        },
        {
            nome: "Premium",
            preco: 250000,
            periodo: "/ mês",
            descricao: "Solução completa",
            destaque: false,
            beneficios: [
                "Tudo do Profissional",
                "Benefício 9",
                "Benefício 10",
                "Suporte prioritário",
                "Consultoria exclusiva"
            ],
            cta: "Falar Connosco"
        }
    ],


    /* ========================================================
       9. SOBRE NÓS (HISTÓRIA E EQUIPA)
       ======================================================== */
    sobre: {
        eyebrow: "A nossa história",
        titulo: "Quem somos",
        paragrafos: [
            "Primeiro parágrafo da história do negócio. Conte como começou, quando, com que propósito.",
            "Segundo parágrafo sobre valores, missão e o que vos diferencia da concorrência."
        ],
        imagem: "images/sobre.jpg",
        imagemFallback: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=80"
    },


    /* ========================================================
       10. ESTATÍSTICAS EM DESTAQUE
       ======================================================== */
    estatisticas: [
        { numero: "500+", legenda: "Clientes atendidos" },
        { numero: "10",   legenda: "Anos no mercado" },
        { numero: "98%",  legenda: "Satisfação" },
        { numero: "24h",  legenda: "Resposta média" }
    ],


    /* ========================================================
       11. COMO FUNCIONA (3 ou 4 PASSOS)
       ======================================================== */
    passos: [
        { numero: "01", titulo: "Escolha",   descricao: "O cliente navega e escolhe o que quer." },
        { numero: "02", titulo: "Confirme",  descricao: "Envia o pedido pelo WhatsApp com um clique." },
        { numero: "03", titulo: "Receba",    descricao: "Combinamos entrega/serviço e tudo é resolvido." }
    ],


    /* ========================================================
       12. GALERIA / PORTFÓLIO
       ======================================================== */
    galeria: [
        { imagem: "images/galeria-1.jpg", legenda: "Projeto 1", fallback: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80" },
        { imagem: "images/galeria-2.jpg", legenda: "Projeto 2", fallback: "https://images.unsplash.com/photo-1530023367847-a683933f4172?w=600&q=80" },
        { imagem: "images/galeria-3.jpg", legenda: "Projeto 3", fallback: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=600&q=80" },
        { imagem: "images/galeria-4.jpg", legenda: "Projeto 4", fallback: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=600&q=80" },
        { imagem: "images/galeria-5.jpg", legenda: "Projeto 5", fallback: "https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600&q=80" },
        { imagem: "images/galeria-6.jpg", legenda: "Projeto 6", fallback: "https://images.unsplash.com/photo-1606041008023-472dfb5e530f?w=600&q=80" }
    ],


    /* ========================================================
       13. VÍDEO DE APRESENTAÇÃO
       ========================================================
       Cole o ID do YouTube (a parte depois de ?v= na URL)
       Ex: para https://youtube.com/watch?v=dQw4w9WgXcQ → "dQw4w9WgXcQ"
       Deixe vazio "" para esconder o bloco de vídeo.
       ======================================================== */
    video: {
        youtubeId: "",
        titulo: "Conheça-nos em 2 minutos",
        subtitulo: "Veja como trabalhamos"
    },


    /* ========================================================
       14. LOGOS DE CLIENTES / PARCEIROS
       ======================================================== */
    parceiros: {
        titulo: "Confiam em nós",
        logos: [
            "images/cliente-1.png",
            "images/cliente-2.png",
            "images/cliente-3.png",
            "images/cliente-4.png",
            "images/cliente-5.png"
        ]
    },


    /* ========================================================
       15. DEPOIMENTOS
       ======================================================== */
    depoimentos: [
        {
            estrelas: 5,
            texto: "Depoimento real de cliente. Mantenha entre 2 e 4 linhas. Seja específico no benefício.",
            autor: "Nome do Cliente",
            cargo: "Bairro ou cargo"
        },
        {
            estrelas: 5,
            texto: "Outro depoimento real. Foque no resultado/sentimento, não em adjetivos vazios.",
            autor: "Nome do Cliente",
            cargo: "Bairro ou cargo"
        },
        {
            estrelas: 5,
            texto: "Terceiro depoimento. Bom se vier com fotografia (substitua pela URL).",
            autor: "Nome do Cliente",
            cargo: "Bairro ou cargo"
        }
    ],


    /* ========================================================
       16. ÁREAS DE ATUAÇÃO / ENTREGA
       ======================================================== */
    areas: {
        titulo: "Onde atuamos",
        subtitulo: "Cobertura completa em Luanda",
        zonas: [
            { nome: "Zona Premium",   bairros: "Talatona · Miramar · Alvalade", tempo: "1-2h" },
            { nome: "Zona Padrão",    bairros: "Kilamba · Camama · Benfica",    tempo: "2-4h" },
            { nome: "Zona Estendida", bairros: "Viana · Cacuaco · Funda",       tempo: "3-6h" }
        ]
    },


    /* ========================================================
       17. URGÊNCIA / OFERTA LIMITADA
       ========================================================
       Bloco de pressão para conversão (use com moderação).
       ======================================================== */
    urgencia: {
        eyebrow: "Oferta por tempo limitado",
        titulo: "20% de desconto até ao fim do mês",
        descricao: "Aproveite agora — vagas limitadas.",
        cta: "Quero a oferta"
    },


    /* ========================================================
       18. PERGUNTAS FREQUENTES (FAQ)
       ======================================================== */
    faq: [
        {
            pergunta: "Qual o prazo de entrega/atendimento?",
            resposta: "Resposta clara e direta. Evite vaguezas — números e prazos concretos."
        },
        {
            pergunta: "Quais as formas de pagamento?",
            resposta: "Liste cada forma aceite. Ex: transferência, multicaixa, dinheiro à entrega."
        },
        {
            pergunta: "Como funciona a garantia?",
            resposta: "Explique a política em uma frase clara. Confiança vende mais que tudo."
        },
        {
            pergunta: "Posso cancelar ou trocar?",
            resposta: "Política de cancelamento/troca explicada. Quanto mais flexível, melhor."
        },
        {
            pergunta: "Atendem fora do horário comercial?",
            resposta: "Resposta sobre disponibilidade. WhatsApp 24h? Só em horário fixo?"
        },
        {
            pergunta: "Como agendar/encomendar?",
            resposta: "Passo a passo simples. Quanto mais fácil, mais conversões."
        }
    ],


    /* ========================================================
       19. CTA FINAL (CHAMADA À ACÇÃO ANTES DO RODAPÉ)
       ======================================================== */
    ctaFinal: {
        titulo: "Pronto para começar?",
        tituloDestaque: "começar",            // Parte em itálico colorido
        descricao: "Fale connosco agora pelo WhatsApp e receba atendimento personalizado.",
        botao: "Falar no WhatsApp"
    },


    /* ========================================================
       20. FORMULÁRIO DE CONTACTO
       ========================================================
       O formulário envia os dados directamente para o WhatsApp,
       sem precisar de backend nem servidor de email.
       ======================================================== */
    formulario: {
        titulo: "Vamos conversar",
        subtitulo: "Preencha e responderemos em minutos.",
        campos: {
            nome: "Seu nome",
            telefone: "Telefone",
            email: "Email (opcional)",
            mensagem: "Como podemos ajudar?"
        },
        botao: "Enviar pelo WhatsApp"
    }
};


/* ============================================================
   FIM DO ARQUIVO DE CONFIGURAÇÃO
   Não edite nada abaixo a menos que saiba o que faz.
   ============================================================ */
