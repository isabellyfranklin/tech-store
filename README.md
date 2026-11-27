# 🖥️ Tech Store

Loja de produtos de tecnologia que consome a API pública [DummyJSON](https://dummyjson.com). O design foi criado no Figma e transformado em código com React, TypeScript e SCSS, com versões para desktop e mobile.

Projeto feito para praticar consumo de API com `fetch` e a passagem de um design do Figma para o código.

---

## 📸 Preview

<!-- Quando tiver o print, apague a linha de baixo e tire o comentário da imagem -->
> _Imagem em breve._

<!-- ![Preview do site](./docs/preview-desktop.png) -->

🔗 **Deploy:** [Ver site](https://isabellyfranklin.github.io/tech-store/)

🎨 **Design no Figma:** [Ver design](https://www.figma.com/design/vzkJiv2fiv66cLDO2GLgyh/)

---

## ✨ Funcionalidades

- Vitrine de smartphones carregados da API
- Mensagens de carregamento e de erro durante a busca dos produtos
- Preço convertido para reais, com o desconto calculado a partir da API
- Cards de produto reutilizáveis, com props tipadas
- Filtros por categoria, ordenação e paginação (visual)
- Layout responsivo (desktop e mobile), fiel ao design do Figma
- Tema dark

---

## 🛠️ Tecnologias

- React
- TypeScript
- Vite
- SCSS (CSS Modules)
- Lucide React e React Icons
- Figma
- API DummyJSON

---

## 🚀 Como rodar o projeto

```bash
# Clone o repositório
git clone https://github.com/isabellyfranklin/tech-store.git

# Entre na pasta
cd tech-store

# Instale as dependências
npm install

# Rode o projeto
npm run dev
```

Depois, abra o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

---

## 🔌 API utilizada

Os produtos vêm da [DummyJSON](https://dummyjson.com/docs/products), uma API gratuita com dados de exemplo.

| Endpoint | O que retorna |
|---|---|
| `GET /products/category/smartphones` | Lista de smartphones |

Os preços da API estão em dólar e são convertidos para reais com uma cotação fixa, apenas para fins de estudo.

---

## 📚 O que aprendi

- Buscar dados de uma API com `fetch` e `async/await` dentro do `useEffect`
- Guardar e atualizar dados na tela com `useState`
- Tratar carregamento e erro com `try / catch / finally`
- Passar dados entre componentes com props e tipar com interfaces do TypeScript
- Renderizar listas com `map` (inclusive um `map` dentro de outro) e mostrar conteúdo condicional com ternária
- Ler o Figma e transformar em CSS: diferença entre Preencher, Envolver e Fixo, padding, gap e `max-width`
- Criar layouts responsivos com flexbox, CSS Grid e media queries
- Organizar estilos com SCSS, variáveis e CSS Modules

---

## 👩‍💻 Autora

Feito por **Isabelly Franklin**

[![GitHub](https://img.shields.io/badge/GitHub-isabellyfranklin-181717?logo=github)](https://github.com/isabellyfranklin)
