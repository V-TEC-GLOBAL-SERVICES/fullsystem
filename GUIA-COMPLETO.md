# 📘 Guia Completo — Landing Page Funil de Vendas

Tutorial detalhado para personalizar a landing page para qualquer tipo de negócio.

---

## 🎯 Antes de Começar

Decida que tipo de negócio é o seu — isso define que **blocos vai usar**:

| Tipo de negócio | Blocos recomendados |
|---|---|
| **Produto físico** (loja, floricultura) | 01, 02, 03, 06, 07, 13, 11, 14, 17, 18 + carrinho |
| **Serviço** (consultor, advogado) | 01, 02, 05, 08, 09, 07, 11, 12, 14, 16, 17, 18 |
| **Curso/Infoproduto** | 01, 02, 10, 05, 07, 08, 04, 11, 14, 15, 17, 18 |
| **Negócio local** (restaurante, salão) | 01, 02, 03, 06, 09, 11, 13, 07, 14, 16, 17, 18 |

Veja na pasta `exemplos/` versões já adaptadas a cada tipo.

---

## ✏️ Personalizar Passo a Passo

### Passo 1: Configurar contactos (`config.js`)

O número de WhatsApp é o **mais importante** — todos os botões da página o usam.

```js
contactos: {
    whatsapp: "244912345678",     // Formato internacional, SEM + nem espaços
    telefone: "+244 912 345 678",
    email: "contacto@empresa.com",
    endereco: "Talatona, Luanda",
    instagram: "https://instagram.com/sua_marca",
    facebook: "https://facebook.com/sua_marca",
    tiktok: "",                   // Vazio = não aparece no rodapé
    youtube: ""
}
```

**Formato do WhatsApp por país:**
- Angola: `244` + número
- Brasil: `55` + DDD + número
- Portugal: `351` + número

---

### Passo 2: Escolher tema visual

```js
tema: {
    paleta: "romantico",   // 5 paletas
    fontes: "classica"     // 3 combinações
}
```

**Combinações de fontes:**
- `classica` → Cormorant Garamond + Manrope
- `moderna` → Space Grotesk + Inter
- `descontraida` → Fraunces + DM Sans

---

### Passo 3: Catálogo de produtos/serviços

```js
{
    id: "buque-rosas",
    nome: "Buquê de Rosas",
    categoria: "flores",
    descricao: "12 rosas vermelhas frescas.",
    preco: 18000,                  // Use 0 para "sob orçamento"
    imagem: "images/buque.jpg",
    imagemFallback: "https://...",
    badge: "POPULAR",
    tipo: "produto"                // "produto" → carrinho | "servico" → orçamento
}
```

---

### Passo 4: Planos / Pacotes

```js
planos: [
    {
        nome: "Básico",
        preco: 50000,
        periodo: "/ mês",
        descricao: "Para quem está a começar",
        destaque: false,          // true = destacado visualmente
        beneficios: ["Benefício 1", "Benefício 2"],
        cta: "Começar"
    }
]
```

> **Dica:** O plano do meio com `destaque: true` costuma vender mais.

---

### Passo 5: Depoimentos

```js
depoimentos: [
    {
        estrelas: 5,
        texto: "Depoimento real do cliente.",
        autor: "Maria Silva",
        cargo: "Talatona"
    }
]
```

> **Importante:** depoimentos reais convertem 10× mais que inventados.

---

### Passo 6: FAQ

```js
faq: [
    {
        pergunta: "Qual o prazo de entrega?",
        resposta: "Em Talatona e Miramar: 2-3 horas."
    }
]
```

---

## 🗑️ Como Apagar um Bloco

Abre o `index.html`, procura o bloco e apaga tudo entre as marcas:

```html
<!-- BLOCO 10: VÍDEO -->
... tudo isto ...
<!-- /BLOCO 10 -->
```

---

## 🖼️ Imagens

### Onde colocar:
Pasta `images/` na raiz do projeto.

### Nomes recomendados:
- `hero.jpg` (proporção 4:5, ~800×1000px)
- `sobre.jpg` (para "Sobre nós")
- `produto-1.jpg`, `produto-2.jpg`... (4:3)
- `galeria-1.jpg` a `galeria-6.jpg` (1:1)
- `cliente-1.png` (fundo transparente)

### Fallback automático:
Se a imagem não existir, é usada a URL do `imagemFallback`.
Permite ver a página funcionar antes de carregar fotos reais.

### Otimização:
- JPG para fotos, PNG para logos
- Comprimir em [tinypng.com](https://tinypng.com)
- Largura máxima: 1200px

---

## 🌐 Publicar Online (grátis)

### Opção 1: Netlify Drop (30 segundos)
1. Aceda a [app.netlify.com/drop](https://app.netlify.com/drop)
2. Arraste a pasta inteira
3. Recebe link `seusite.netlify.app`

### Opção 2: GitHub Pages
1. Crie conta em github.com
2. Crie repositório, suba os ficheiros
3. Settings → Pages → Source: main

### Opção 3: Domínio próprio
Compre domínio (~$15-30/ano) e aponte para Netlify/Vercel.

---

## 🐛 Resolução de Problemas

**"Textos não aparecem"** → Erro no `config.js`. Verifique vírgulas e chavetas.

**"Botões WhatsApp não funcionam"** → Número mal formatado. Só dígitos, sem `+` nem espaços.

**"Imagens não aparecem"** → Verifique pasta `images/` e nomes no config.

**"Página sem estilo"** → Os 5 CSS têm de estar em `css/` com os nomes exatos.

---

## 💡 Dicas de Conversão

1. **Hero com benefício, não com nome**
   - ❌ "Floricultura Bela"
   - ✅ "Flores que chegam frescas em 2 horas"

2. **Depoimentos curtos (2-3 linhas) > longos**

3. **CTA específico > genérico**
   - ❌ "Saber mais"
   - ✅ "Ver Catálogo de Buquês"

4. **Emojis com moderação** (1-2 por secção)

5. **Vídeo aumenta conversão ~30%**

6. **WhatsApp converte mais que formulário** — mantenha o botão flutuante

---

## 📐 Estrutura

```
landing-funil-base/
├── index.html              ← 18 blocos
├── config.js               ← Coração da personalização
├── css/                    ← 5 ficheiros
├── js/                     ← 5 ficheiros
├── images/                 ← Suas fotos
├── exemplos/               ← 4 versões prontas (próxima parte)
├── README.md
└── GUIA-COMPLETO.md
```

Para qualquer dúvida, releia o `config.js` — está todo comentado.
