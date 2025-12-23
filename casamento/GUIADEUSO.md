
# Guia de Personalização do Site de Casamento

Este guia vai te ajudar a personalizar o design (cores, fontes) e ativar os módulos do site (como a aba de Padrinhos) de forma muito simples.

---

## 1. Módulos e Funcionalidades (Ativar/Desativar Abas)

O site funciona com "fases". Você pode esconder ou mostrar abas inteiras editando apenas um arquivo.

**Arquivo para editar:**  
`src/config/features.js`

**Como fazer:**
Abra o arquivo e procure por `active: true` ou `active: false`.

- `true`: A aba aparece no site.
- `false`: A aba fica escondida.

**Exemplo:**
Para liberar a aba de **Padrinhos**, mude:
```javascript
GROOMSMEN: {
    id: 'groomsmen',
    active: true, // <-- Mudei de false para true
    routes: ['/groomsmen']
},
```

---

## 2. Cores da Identidade Visual

As cores usadas em todo o site estão centralizadas em um único lugar. Se você mudar a cor aqui, ela muda em todos os botões, textos e fundos automaticamente.

**Arquivo para editar:**  
`tailwind.config.js`

**Onde mudar:**
Procure pela seção `colors`.

```javascript
colors: {
    'wedding-off-white': '#F8F8F8', // Fundo principal (quase branco)
    'wedding-sage': '#A9B4A0',      // Verde sálvia (cor destaque)
    'wedding-gold': '#B8860B',      // Dourado (títulos e detalhes)
    'wedding-charcoal': '#36454F',  // Cinza escuro (textos)
    'wedding-pink': '#C4979C',      // Rosa (detalhes extras)
},
```

Para trocar uma cor, basta pegar o código HEX da cor que você quer (ex: `#FF0000` para vermelho) e substituir ali.

---

## 3. Fontes (Tipografia)

As fontes vêm do Google Fonts.

**Arquivos para editar:**
1.  `src/index.css`: Para importar a nova fonte do Google.
2.  `tailwind.config.js`: Para dizer ao site para usar essa fonte.

**Estrutura Atual:**
- **Títulos (Serif):** *Playfair Display* (Elegante, clássica)
- **Textos (Sans):** *Montserrat* (Moderna, legível)

---

## 4. Textos e Imagens

- **Nomes do Casal e Local:**
  - Editar em: `src/pages/Landing.jsx` (Página de capa)
  - Editar em: `src/layouts/ProtectedLayout.jsx` (Rodapé das outras páginas)
  - Editar em: `src/components/Navbar.jsx` (Logo I & S)

- **Textos da Página Inicial:**
  - Editar em: `src/pages/Landing.jsx`

- **Textos dos Padrinhos:**
  - Editar em: `src/pages/Groomsmen.jsx`

---
**Precisa de ajuda?** É só pedir para a IA: "Mude a cor principal para Azul Royal" ou "Ative a aba de Presentes".
