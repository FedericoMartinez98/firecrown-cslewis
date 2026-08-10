# 📖 Cristianismo Puro e Simples — C. S. Lewis

<div align="center">

  [![Live Demo](https://img.shields.io/badge/Live_Demo-Vercel-black?style=for-the-badge&logo=vercel)](https://firecrown-cslewis.vercel.app)
  [![JavaScript](https://img.shields.io/badge/Vanilla_JS-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
  [![HTML5](https://img.shields.io/badge/HTML5-Semantic-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
  [![CSS3](https://img.shields.io/badge/CSS3-Luxury_Design_System-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
  [![Web Audio](https://img.shields.io/badge/Web_Audio-API_&_Neural_TTS-D4AF37?style=for-the-badge)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)

  <br />

  <p align="center">
    <strong>Experiência digital imersiva e interativa dedicada ao clássico atemporal da apologética cristã do século XX.</strong>
  </p>

  <p align="center">
    <a href="#-recursos-principais">Recursos</a> •
    <a href="#-tecnologias-utilizadas">Tecnologias</a> •
    <a href="#-arquitetura-do-projeto">Arquitetura</a> •
    <a href="#-como-executar-localmente">Executar</a> •
    <a href="#-deploy">Deploy</a>
  </p>

</div>

---

## ✨ Visão Geral

Este projeto é uma landing page de alta fidelidade visual para a obra-prima de **C.S. Lewis**, *Cristianismo Puro e Simples* (Editora Thomas Nelson Brasil). 

Construído com base na filosofia de design anti-genérico (*taste-skill*), o site une estética nobre (Dark Obsidian & Ouro Clássico), tipografia refinada (*Cinzel* e *Cormorant Garamond*), scrollytelling cinematográfico e simulações de áudio histórico com vozes neurais de inteligência artificial.

---

## 🚀 Recursos Principais

### 1. 🎞️ Scrollytelling de Alta Precisão (60 FPS)
* Vídeo em primeiro plano controlado frame a frame pela rolagem da página (*GOP=1 / All-Intra keyframes*).
* Efeito de recorte suave (*feathered alpha mask*) e pedestal de luz que integra o livro diretamente na interface.
* Suporte a controle tátil no mobile: deslize com o dedo na tela para abrir e folhear o livro.

### 2. 🎙️ Simulador de Transmissão BBC 1941 com Voz Neural de IA
* 4 episódios históricos narrados com **Voz Neural de Alta Fidelidade** (*Microsoft Azure Neural Engine*).
* Osciloscópio de ondas sonoras em tempo real desenhado em `<canvas>`.
* Interruptor de **Efeito Rádio de Época 1940**: sintetiza ruído de agulha e estalos autênticos de vinil via *Web Audio API*.

### 3. 🏛️ Arquitetura dos 4 Livros em Um Só Volume
* Navegador dinâmico com alternância fluida entre os quatro blocos temáticos:
  * **Livro I:** *O Certo e o Errado como Chave para a Compreensão do Universo*
  * **Livro II:** *No que Acreditam os Cristãos*
  * **Livro III:** *A Conduta Cristã & As Virtudes*
  * **Livro IV:** *Além da Personalidade (Doutrina da Trindade)*

### 4. ⚖️ Visualizador do Trilema de Lewis
* Árvore de decisão lógica interativa sobre as reivindicações de Jesus Cristo: *Lunático*, *Mentiroso* ou *Senhor*.

### 5. 🖼️ Gerador de Cards Sociais HD (1080x1080)
* Gerador dinâmico de artes para redes sociais via HTML5 Canvas.
* Renderização sob demanda com tipografia de luxo e download instantâneo em PNG de alta resolução.

### 6. 📊 Guia de Leitura Interativo (33 Capítulos)
* Checklist completo de todos os capítulos da obra com cálculo de porcentagem em tempo real.
* Salva o progresso automaticamente no `localStorage`.
* Animação comemorativa de confetes dourados ao atingir 100% da leitura.

### 7. 🌓 Sistema de Temas (Dark / Light Mode)
* Paleta padrão em *Dark Obsidian & Gold* e modo alternativo em *Alabaster Parchment*.

---

## 🛠️ Tecnologias Utilizadas

* **Estrutura:** HTML5 Semântico, Metatags OpenGraph e SEO avançado.
* **Estilização:** CSS3 Moderno, Variáveis CSS, Glassmorphism, Gradientes HSL e Máscaras Radiais.
* **Lógica & Animações:** Vanilla JavaScript (ES6+), `requestAnimationFrame`, `IntersectionObserver`.
* **Áudio:** Web Audio API (filtros de frequência e ruído rosa de vinil) + HTML5 Audio.
* **Gráficos:** HTML5 Canvas 2D (Visualizador de áudio e Cards 1080x1080).
* **Processamento de Vídeo:** FFmpeg (Codificação intra-frame H.264 GOP-1 com `+faststart`).

---

## 📁 Estrutura de Arquivos

```
firecrown-cslewis/
├── assets/
│   ├── audio/                      # Áudios com voz neural de estúdio
│   │   ├── bbc_episode_1.mp3
│   │   ├── bbc_episode_2.mp3
│   │   ├── bbc_episode_3.mp3
│   │   └── bbc_episode_4.mp3
│   ├── f0.jpg                      # Poster em alta definição para iOS Safari
│   ├── hero-bg.png                 # Cenário de fundo
│   └── hero-video-keyframes.mp4    # Vídeo otimizado com all-intra keyframes
├── index.html                      # Marcação completa e acessível
├── styles.css                      # Design system e responsividade mobile
├── app.js                          # Motores interativos e física de scroll
├── package.json                    # Metadados do projeto
└── README.md                       # Documentação do repositório
```

---

## 💻 Como Executar Localmente

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/FedericoMartinez98/firecrown-cslewis.git
   cd firecrown-cslewis
   ```

2. **Abra o arquivo diretamente no navegador:**
   * Dê duplo clique em `index.html` ou abra via Live Server no VS Code:
   ```bash
   npx serve .
   ```

3. Acesse `http://localhost:3000` no seu navegador.

---

## 🌐 Deploy

O projeto é 100% estático e compatível com qualquer CDN global:

### Vercel
```bash
npx vercel --prod
```

### Netlify
```bash
npx netlify deploy --prod
```

---

## 📚 Créditos e Referências

* **Autor da Obra:** Clive Staples Lewis (1898–1963).
* **Edição Brasileira:** Editora Thomas Nelson Brasil.
* **Tradução:** Gabriele Greggersen.
* **Design & Desenvolvimento:** [Federico Martinez](https://github.com/FedericoMartinez98).

---

<div align="center">
  <sub>"O Filho de Deus se fez homem para possibilitar que os homens se tornassem filhos de Deus." — C.S. Lewis</sub>
</div>
