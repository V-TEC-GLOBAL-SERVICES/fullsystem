# 🚀 Landing Page Base — Funil de Vendas

Estrutura reutilizável para criar landing pages de funil de vendas com integração WhatsApp.

## ⚡ Início Rápido (5 minutos)

### Passo 1 — Copie a pasta
Duplique esta pasta inteira e renomeie para o seu projecto (ex: `floricultura-luanda/`).

### Passo 2 — Edite o `config.js`
Abra `config.js` e edite estes campos essenciais:

```js
negocio: {
    nome: "O seu negócio",
    slogan: "Frase curta"
}

contactos: {
    whatsapp: "244923456789",   // ⚠️ SEM o + nem espaços
    telefone: "+244 923 456 789",
    email: "contacto@negocio.com"
}

tema: {
    paleta: "elegante",          // ou: romantico, confianca, energia, natural
    fontes: "classica"           // ou: moderna, descontraida
}
```

### Passo 3 — Remova blocos que não usa
Abra `index.html` e apague os blocos desnecessários. Cada um está demarcado:

```html
<!-- BLOCO 08 — PACOTES -->
<section>...</section>
<!-- /BLOCO 08 -->
```

Basta apagar tudo entre os comentários.

### Passo 4 — Substitua imagens
Coloque as fotos na pasta `images/`. Se faltar alguma, será carregada uma de exemplo automaticamente.

### Passo 5 — Publique
Arraste a pasta para [app.netlify.com/drop](https://app.netlify.com/drop). Pronto.

---

## 📁 Estrutura

```
├── index.html              ← Mestra com 18 blocos
├── config.js               ← Personalização (90% das edições)
├── css/  (5 ficheiros)     ← Estilos
├── js/   (5 ficheiros)     ← Funcionalidades
├── images/                 ← Suas fotos
├── exemplos/               ← 4 exemplos prontos
└── GUIA-COMPLETO.md        ← Tutorial detalhado
```

## 🎨 Paletas

| Paleta | Cores | Para |
|--------|-------|------|
| `elegante` | Preto + dourado | Luxo, advocacia |
| `romantico` | Rosa + bege | Floricultura, beleza |
| `confianca` | Azul-marinho | Saúde, finanças |
| `energia` | Laranja + preto | Fitness, eventos |
| `natural` | Verde + terra | Orgânicos, bem-estar |

## 📚 Exemplos

A pasta `exemplos/` tem 4 implementações completas: produto físico, serviço, curso, negócio local.

Para entender tudo a fundo, leia `GUIA-COMPLETO.md`.
