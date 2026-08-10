/**
 * CRISTIANISMO PURO E SIMPLES — C.S. LEWIS
 * Interactive Engine: 3D Tilt Physics, Keyframe Video Scrubbing, BBC Speech & Vinyl Audio Synthesis,
 * Dynamic 4-Books Explorer, Canvas Social Card Generator, Reading Progress Tracker, Scroll Reveals.
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. THEME TOGGLE (DARK / LIGHT MODE)
     ========================================================================== */
  const themeToggle = document.getElementById('themeToggle');
  const htmlElement = document.documentElement;

  const savedTheme = localStorage.getItem('csl_theme') || 'dark';
  htmlElement.className = savedTheme;

  themeToggle?.addEventListener('click', () => {
    const isDark = htmlElement.classList.contains('dark');
    const newTheme = isDark ? 'light' : 'dark';
    htmlElement.className = newTheme;
    localStorage.setItem('csl_theme', newTheme);
  });

  /* ==========================================================================
     2. MOBILE DRAWER NAVIGATION
     ========================================================================== */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const drawerClose = document.getElementById('drawerClose');
  const mobileLinks = document.querySelectorAll('.m-link, .m-cta');

  function openDrawer() {
    mobileDrawer?.classList.add('open');
    drawerOverlay?.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling when menu is open
  }

  function closeDrawer() {
    mobileDrawer?.classList.remove('open');
    drawerOverlay?.classList.remove('active');
    document.body.style.overflow = '';
  }

  mobileMenuBtn?.addEventListener('click', openDrawer);
  drawerClose?.addEventListener('click', closeDrawer);
  drawerOverlay?.addEventListener('click', closeDrawer);

  mobileLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  /* ==========================================================================
     3. SCROLL-DRIVEN FOREGROUND VIDEO SCRUBBING ENGINE (KEYFRAME-PERFECT)
     ========================================================================== */
  const heroScrollContainer = document.getElementById('heroScrollContainer');
  const heroScrubVideo = document.getElementById('heroScrubVideo');
  const videoPageIndicator = document.getElementById('videoPageIndicator');

  let targetVideoTime = 0;
  let videoDuration = 10;
  let isVideoReady = false;
  let isTicking = false;

  if (heroScrubVideo) {
    heroScrubVideo.muted = true;
    heroScrubVideo.setAttribute('playsinline', '');
    heroScrubVideo.setAttribute('webkit-playsinline', '');

    const initVideoMetadata = () => {
      if (heroScrubVideo.duration && !isNaN(heroScrubVideo.duration)) {
        videoDuration = heroScrubVideo.duration;
      }
      isVideoReady = true;
    };

    heroScrubVideo.addEventListener('loadedmetadata', initVideoMetadata);
    heroScrubVideo.addEventListener('canplay', initVideoMetadata);
    if (heroScrubVideo.readyState >= 1) {
      initVideoMetadata();
    }

    // Kickstart hardware video decoding on iOS Safari
    const playPromise = heroScrubVideo.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        heroScrubVideo.pause();
        heroScrubVideo.currentTime = 0;
        initVideoMetadata();
      }).catch(() => {
        heroScrubVideo.load();
      });
    }

    function updateVideoOnScroll() {
      if (!heroScrollContainer) {
        isTicking = false;
        return;
      }

      const rect = heroScrollContainer.getBoundingClientRect();
      const scrollDistance = heroScrollContainer.offsetHeight - window.innerHeight;

      if (scrollDistance <= 0) {
        isTicking = false;
        return;
      }

      // Calculate progress strictly bounded between 0.0 and 1.0
      const currentScroll = -rect.top;
      const progress = Math.min(Math.max(currentScroll / scrollDistance, 0), 1);

      targetVideoTime = progress * videoDuration;

      // Update Dynamic Page Indicator Badge on the Book
      if (videoPageIndicator) {
        if (progress < 0.12) {
          videoPageIndicator.textContent = 'Edição Capa Dura • Role para abrir';
        } else if (progress < 0.38) {
          videoPageIndicator.textContent = 'Abrindo o Livro...';
        } else if (progress < 0.75) {
          videoPageIndicator.textContent = 'Folheando os 4 Livros e Capítulos...';
        } else if (progress < 0.95) {
          videoPageIndicator.textContent = 'Páginas em Exibição...';
        } else {
          videoPageIndicator.textContent = 'Obra Pronta • Role para continuar ↓';
        }
      }

      // Instant frame scrub without seek locking on keyframe GOP 1 video
      if (isVideoReady && heroScrubVideo.readyState >= 2 && !heroScrubVideo.seeking) {
        const delta = Math.abs(heroScrubVideo.currentTime - targetVideoTime);
        if (delta > 0.02) {
          heroScrubVideo.currentTime = targetVideoTime;
        }
      }

      isTicking = false;
    }

    const requestTick = () => {
      if (!isTicking) {
        requestAnimationFrame(updateVideoOnScroll);
        isTicking = true;
      }
    };

    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', requestTick, { passive: true });

    // Initial check
    updateVideoOnScroll();
  }

  /* ==========================================================================
     4. INTERACTIVE TILT PHYSICS ON FOREGROUND BOOK STAGE
     ========================================================================== */
  const bookVideoStage = document.getElementById('bookVideoStage');
  const foregroundVideo = document.querySelector('.hero-foreground-video');

  if (bookVideoStage && foregroundVideo) {
    bookVideoStage.addEventListener('mousemove', (e) => {
      const rect = bookVideoStage.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -10;
      const rotateY = ((x - centerX) / centerX) * 12;

      foregroundVideo.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });

    bookVideoStage.addEventListener('mouseleave', () => {
      foregroundVideo.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
    });

    // Touch Drag & Swipe Scrubbing on Mobile Phones
    let touchStartX = 0;
    let touchStartTime = 0;
    let isTouching = false;

    bookVideoStage.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1 && heroScrubVideo) {
        touchStartX = e.touches[0].clientX;
        touchStartTime = heroScrubVideo.currentTime;
        isTouching = true;
      }
    }, { passive: true });

    bookVideoStage.addEventListener('touchmove', (e) => {
      if (!isTouching || e.touches.length !== 1 || !heroScrubVideo) return;
      const currentX = e.touches[0].clientX;
      const deltaX = currentX - touchStartX;
      const scrubRatio = deltaX / 220; // 220px swipe scrubs through the whole book
      const newTime = Math.min(Math.max(touchStartTime + scrubRatio * videoDuration, 0), videoDuration);

      if (heroScrubVideo.readyState >= 2) {
        heroScrubVideo.currentTime = newTime;
      }

      const progress = newTime / videoDuration;
      if (videoPageIndicator) {
        if (progress < 0.12) {
          videoPageIndicator.textContent = 'Edição Capa Dura • Deslize para folhear';
        } else if (progress < 0.38) {
          videoPageIndicator.textContent = 'Abrindo o Livro...';
        } else if (progress < 0.75) {
          videoPageIndicator.textContent = 'Folheando os 4 Livros...';
        } else if (progress < 0.95) {
          videoPageIndicator.textContent = 'Páginas em Exibição...';
        } else {
          videoPageIndicator.textContent = 'Obra Pronta • Role para continuar ↓';
        }
      }
    }, { passive: true });

    bookVideoStage.addEventListener('touchend', () => {
      isTouching = false;
    });
  }

  /* ==========================================================================
     5. BBC 1941 BROADCAST SIMULATOR & NEURAL AI AUDIO ENGINE
     ========================================================================== */
  const audioToggleBtn = document.getElementById('audioToggleBtn');
  const playIcon = document.getElementById('playIcon');
  const pauseIcon = document.getElementById('pauseIcon');
  const audioButtonText = document.getElementById('audioButtonText');
  const trackTitleDisplay = document.getElementById('trackTitleDisplay');
  const trackTimeDisplay = document.getElementById('trackTimeDisplay');
  const trackSelect = document.getElementById('trackSelect');
  const liveTranscript = document.getElementById('liveTranscript');
  const waveformCanvas = document.getElementById('waveformCanvas');
  const vintageCrackToggle = document.getElementById('vintageCrackToggle');

  const broadcastTracks = [
    {
      title: 'Episódio 1: A Lei da Natureza Humana e o Certo/Errado',
      duration: '00:26',
      audioSrc: 'assets/audio/bbc_episode_1.mp3',
      transcript: '"Todo homem ouve com frequência pessoas brigando. Às vezes isso soa cômico, às vezes ofensivo; mas de qualquer modo, acho que podemos aprender algo muito importante ouvindo as coisas que elas dizem. Elas dizem frases como: \'Como você se sentiria se alguém fizesse isso com você?\' ou \'Dê-me um pedaço, eu lhe dei do meu!\'... A pessoa que fala não está simplesmente dizendo que a conduta do outro não lhe agrada. Ela está apelando para um padrão de comportamento universal: a Lei Moral da Natureza Humana."'
    },
    {
      title: 'Episódio 2: A Grande Invasão em Território Ocupado',
      duration: '00:19',
      audioSrc: 'assets/audio/bbc_episode_2.mp3',
      transcript: '"O cristianismo afirma que este universo está em guerra civil. Este mundo é um território ocupado pelo inimigo. O cristianismo é a história de como o Rei legítimo desembarcou em segredo — poderíamos dizer, disfarçado — e nos conclama a tomar parte em uma grande campanha de sabotagem e redenção cósmica."'
    },
    {
      title: 'Episódio 3: O Grande Pecado — A Anatomia do Orgulho',
      duration: '00:24',
      audioSrc: 'assets/audio/bbc_episode_3.mp3',
      transcript: '"Existe um vício do qual nenhum homem no mundo está livre; do qual todo homem tem profunda repulsa quando o vê nos outros. Trata-se do Orgulho ou Auto-suficiência. O orgulho é essencialmente competitivo por natureza. Não se orgulha de ser rico, mas de ser mais rico que o vizinho; não de ser inteligente, mas de ser mais inteligente que os outros."'
    },
    {
      title: 'Episódio 4: Fazer vs Gerar — Os Primeiros Passos na Trindade',
      duration: '00:25',
      audioSrc: 'assets/audio/bbc_episode_4.mp3',
      transcript: '"Gerar é ser pai de algo da mesma natureza. Um homem gera um bebê humano; um pássaro choca um passarinho. Mas quando você faz uma estátua, você não gerou uma estátua — você a esculpiu. O que Deus gera é Deus, que é o Filho. Mas quando Deus faz o homem, Ele o faz como uma criatura finita. O propósito da encarnação é transformar criaturas feitas em verdadeiros filhos gerados de Deus."'
    }
  ];

  let isPlaying = false;
  let animationFrameId = null;
  let webAudioCtx = null;
  let crackleNoiseNode = null;
  let crackleGainNode = null;
  const neuralAudio = new Audio();
  neuralAudio.preload = 'auto';

  // Real-time Synthesized Vinyl Crackle (Web Audio API)
  function initVinylCrackle() {
    if (webAudioCtx) return;
    try {
      const AudioCtxClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtxClass) return;
      webAudioCtx = new AudioCtxClass();

      const bufferSize = webAudioCtx.sampleRate * 2;
      const noiseBuffer = webAudioCtx.createBuffer(1, bufferSize, webAudioCtx.sampleRate);
      const output = noiseBuffer.getChannelData(0);

      // Generate subtle vinyl surface static + sporadic pops
      for (let i = 0; i < bufferSize; i++) {
        let sample = (Math.random() * 2 - 1) * 0.015;
        if (Math.random() < 0.0006) {
          sample += (Math.random() * 2 - 1) * 0.15; // Vinyl pop
        }
        output[i] = sample;
      }

      crackleNoiseNode = webAudioCtx.createBufferSource();
      crackleNoiseNode.buffer = noiseBuffer;
      crackleNoiseNode.loop = true;

      const bandpass = webAudioCtx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.value = 1200;
      bandpass.Q.value = 2.0;

      crackleGainNode = webAudioCtx.createGain();
      crackleGainNode.gain.value = 0.07;

      crackleNoiseNode.connect(bandpass);
      bandpass.connect(crackleGainNode);
      crackleGainNode.connect(webAudioCtx.destination);
      crackleNoiseNode.start(0);
    } catch (e) {
      console.warn('Web Audio not initialized:', e);
    }
  }

  function toggleCrackleVolume(enable) {
    if (!crackleGainNode || !webAudioCtx) return;
    if (webAudioCtx.state === 'suspended') {
      webAudioCtx.resume();
    }
    crackleGainNode.gain.setTargetAtTime(enable ? 0.07 : 0, webAudioCtx.currentTime, 0.05);
  }

  // Setup Canvas Waveform Visualizer
  const ctx = waveformCanvas ? waveformCanvas.getContext('2d') : null;

  function drawWaveform(active) {
    if (!ctx || !waveformCanvas) return;

    ctx.clearRect(0, 0, waveformCanvas.width, waveformCanvas.height);
    const width = waveformCanvas.width;
    const height = waveformCanvas.height;

    ctx.lineWidth = 2;
    ctx.strokeStyle = active ? '#D4AF37' : 'rgba(212, 175, 55, 0.25)';
    ctx.beginPath();

    const time = Date.now() * 0.006;
    const numBars = 48;
    const barWidth = width / numBars;

    for (let i = 0; i < numBars; i++) {
      const x = i * barWidth;
      let barHeight;

      if (active) {
        barHeight = Math.sin(time + i * 0.35) * Math.cos(time * 0.4 + i * 0.25) * (height / 2.3);
        barHeight += (Math.random() - 0.5) * 14;
      } else {
        barHeight = Math.sin(i * 0.2) * 4;
      }

      const y = height / 2 + barHeight;
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }

      ctx.fillStyle = active ? 'rgba(212, 175, 55, 0.4)' : 'rgba(212, 175, 55, 0.05)';
      ctx.fillRect(x + 2, height / 2, barWidth - 4, barHeight);
    }

    ctx.stroke();

    if (active) {
      animationFrameId = requestAnimationFrame(() => drawWaveform(true));
    }
  }

  drawWaveform(false);

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  neuralAudio.addEventListener('timeupdate', () => {
    if (trackTimeDisplay && neuralAudio.duration) {
      const current = formatTime(neuralAudio.currentTime);
      const total = formatTime(neuralAudio.duration);
      trackTimeDisplay.textContent = `${current} / ${total}`;
    }
  });

  neuralAudio.addEventListener('ended', () => {
    stopNeuralAudio();
  });

  neuralAudio.addEventListener('error', () => {
    stopNeuralAudio();
  });

  function startNeuralAudio() {
    const selectedIdx = parseInt(trackSelect?.value, 10) || 0;
    const currentTrack = broadcastTracks[selectedIdx];

    neuralAudio.src = currentTrack.audioSrc;
    neuralAudio.play().then(() => {
      isPlaying = true;
      playIcon?.classList.add('hidden');
      pauseIcon?.classList.remove('hidden');
      if (audioButtonText) audioButtonText.textContent = 'Pausar Transmissão';
      
      if (vintageCrackToggle?.checked) {
        initVinylCrackle();
        toggleCrackleVolume(true);
      }
      drawWaveform(true);
    }).catch(e => {
      console.warn('Playback error:', e);
    });
  }

  function stopNeuralAudio() {
    neuralAudio.pause();
    isPlaying = false;
    playIcon?.classList.remove('hidden');
    pauseIcon?.classList.add('hidden');
    if (audioButtonText) audioButtonText.textContent = 'Ouvir Excertos das Palestras de Lewis';
    toggleCrackleVolume(false);
    if (animationFrameId) cancelAnimationFrame(animationFrameId);
    drawWaveform(false);
  }

  audioToggleBtn?.addEventListener('click', () => {
    if (isPlaying) {
      stopNeuralAudio();
    } else {
      startNeuralAudio();
    }
  });

  trackSelect?.addEventListener('change', (e) => {
    const selectedIdx = parseInt(e.target.value, 10) || 0;
    const track = broadcastTracks[selectedIdx];
    if (trackTitleDisplay) trackTitleDisplay.textContent = track.title;
    if (trackTimeDisplay) trackTimeDisplay.textContent = `00:00 / ${track.duration}`;
    if (liveTranscript) liveTranscript.textContent = track.transcript;

    if (isPlaying) {
      startNeuralAudio();
    }
  });

  vintageCrackToggle?.addEventListener('change', (e) => {
    if (isPlaying) {
      if (e.target.checked) {
        initVinylCrackle();
        toggleCrackleVolume(true);
      } else {
        toggleCrackleVolume(false);
      }
    }
  });

  /* ==========================================================================
     6. THE 4 BOOKS INTERACTIVE ARCHITECTURE WITH SMOOTH CROSSFADE
     ========================================================================== */
  const booksData = {
    1: {
      part: "LIVRO I",
      title: "O Certo e o Errado como Chave para a Compreensão do Universo",
      desc: "Lewis parte da observação mais elementar do cotidiano: as discussões humanas sobre justiça, direitos e deveres. Ele demonstra que todos os homens possuem em suas consciências uma Lei Moral universal da qual não conseguem fugir — e que aponta para um Legislador além do mundo material.",
      chapters: [
        "A lei da natureza humana",
        "Algumas objeções",
        "A realidade da lei",
        "O que há por trás da lei",
        "Temos motivos para nos sentirmos inquietos"
      ],
      quote: "A Lei Moral não nos ensina sobre o que os seres humanos de fato fazem, mas sim sobre o que eles *deveriam* fazer. Ela aponta para um Poder que está acima do Universo.",
      cite: "— Livro I, Capítulo 4"
    },
    2: {
      part: "LIVRO II",
      title: "No que Acreditam os Cristãos",
      desc: "Nesta seção, Lewis aborda as duas visões rivais de Deus (Panteísmo vs. Cristianismo), o problema do Mal e do Livre-Arbítrio, a rebelião cósmica e a resposta de Deus através da Encarnação redentora em Jesus Cristo.",
      chapters: [
        "As noções rivais de Deus",
        "A invasão",
        "A terrível alternativa (O Trilema)",
        "O contágio perfeito",
        "A conclusão prática"
      ],
      quote: "Deus criou coisas com livre-arbítrio porque um mundo de criaturas livres é o único mundo onde pode haver o mais alto amor e a verdadeira alegria.",
      cite: "— Livro II, Capítulo 3"
    },
    3: {
      part: "LIVRO III",
      title: "A Conduta Cristã",
      desc: "A moralidade explicada através da metáfora dos navios em comboio. Lewis detalha as Virtudes Cardeais (Prudência, Temperança, Justiça, Fortaleza), a Moralidade Social, o Perdão, a Fé e o célebre capítulo sobre o Orgulho.",
      chapters: [
        "As três partes da moralidade",
        "As virtudes cardeais",
        "A moralidade social",
        "A moralidade e a psicanálise",
        "A moralidade sexual",
        "O casamento cristão",
        "O perdão",
        "O grande pecado (O Orgulho)",
        "A caridade",
        "A esperança",
        "A fé (Partes 1 e 2)"
      ],
      quote: "Se você quer descobrir o quanto é orgulhoso, a maneira mais fácil é perguntar a si mesmo: 'O quanto me incomoda quando as pessoas me ignoram ou não me dão valor?'",
      cite: "— Livro III, Capítulo 8"
    },
    4: {
      part: "LIVRO IV",
      title: "Além da Personalidade ou Primeiros Passos na Doutrina da Trindade",
      desc: "O cume teológico da obra. Lewis explica a distinção fundamental entre *Bios* (vida biológica) e *Zoe* (vida divina espiritual), como a Trindade opera no dia a dia da oração e o processo pelo qual Deus transforma homens comuns em 'pequenos Cristos'.",
      chapters: [
        "Fazer e gerar",
        "O Deus trino",
        "Tempo e além do tempo",
        "O bom contágio",
        "Os teimosos soldadinhos de chumbo",
        "Vamos fingir",
        "O cristianismo é difícil ou fácil?",
        "Contar o custo",
        "Pessoas novas"
      ],
      quote: "O Filho de Deus se fez homem para possibilitar que os homens se tornassem filhos de Deus.",
      cite: "— Livro IV, Capítulo 1"
    }
  };

  const bookDetailDisplay = document.getElementById('bookDetailDisplay');
  const bookTabBtns = document.querySelectorAll('.book-tab-btn');

  function renderBookDetail(bookId) {
    const data = booksData[bookId];
    if (!data || !bookDetailDisplay) return;

    bookDetailDisplay.innerHTML = `
      <div class="book-content-grid">
        <div class="book-main-col">
          <span class="book-part-tag">${data.part}</span>
          <h3 class="book-part-title">${data.title}</h3>
          <p class="book-part-desc">${data.desc}</p>
          
          <h4 style="font-family: var(--font-display); font-size: 0.95rem; color: var(--gold-light); margin-bottom: 0.75rem; text-transform: uppercase; letter-spacing: 0.06em;">Capítulos deste Livro:</h4>
          <div class="book-chapters-list">
            ${data.chapters.map((ch, idx) => `
              <div class="chapter-pill-item">
                <span class="chapter-num">${String(idx + 1).padStart(2, '0')}</span>
                <span>${ch}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="book-sidebar-col">
          <div class="book-sidebar-quote">
            <blockquote>"${data.quote}"</blockquote>
            <cite>${data.cite}</cite>
          </div>
        </div>
      </div>
    `;
  }

  bookTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      bookTabBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      const bookNum = btn.getAttribute('data-book');
      renderBookDetail(bookNum);
    });
  });

  // Initial Render Book I
  renderBookDetail(1);

  /* ==========================================================================
     7. QUOTES GALLERY & CANVAS SOCIAL CARD GENERATOR (FONT-READY)
     ========================================================================== */
  const quotesList = [
    {
      text: "Se encontro em mim um desejo que nenhuma experiência deste mundo pode satisfazer, a explicação mais provável é que fui feito para outro mundo.",
      tag: "desejo",
      source: "Livro III: A Conduta Cristã"
    },
    {
      text: "O homem orgulhoso está sempre olhando para baixo, para as coisas e para as pessoas; e, é claro, enquanto você estiver olhando para baixo, não poderá ver o que está acima de você.",
      tag: "orgulho",
      source: "Livro III: O Grande Pecado"
    },
    {
      text: "A fé é a arte de reter as coisas em que a sua razão um dia concordou, a despeito das mudanças do seu humor e das suas emoções.",
      tag: "fe",
      source: "Livro III: A Fé"
    },
    {
      text: "O Filho de Deus se fez homem para possibilitar que os homens se tornassem filhos de Deus.",
      tag: "fe",
      source: "Livro IV: Fazer e Gerar"
    },
    {
      text: "A Lei Moral não nos diz o que nós de fato fazemos, mas nos diz o que nós devemos fazer.",
      tag: "moral",
      source: "Livro I: A Lei da Natureza Humana"
    },
    {
      text: "Deus não quer apenas algo de você; Ele quer você por inteiro. Ele não veio para podar os seus ramos, mas para derrubar a árvore inteira e plantar a Sua vida.",
      tag: "desejo",
      source: "Livro IV: Pessoas Novas"
    }
  ];

  const quotesGrid = document.getElementById('quotesGrid');
  const quoteFilters = document.getElementById('quoteFilters');
  const cardModal = document.getElementById('cardModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const quoteCardCanvas = document.getElementById('quoteCardCanvas');
  const downloadCardBtn = document.getElementById('downloadCardBtn');

  function renderQuotes(filter = 'todos') {
    if (!quotesGrid) return;
    const filtered = filter === 'todos' ? quotesList : quotesList.filter(q => q.tag === filter);

    quotesGrid.innerHTML = filtered.map((q, idx) => `
      <div class="quote-card reveal-on-scroll">
        <blockquote class="quote-body">"${q.text}"</blockquote>
        <div class="quote-footer">
          <span class="quote-tag-badge">${q.source}</span>
          <div class="quote-actions">
            <button class="quote-action-btn copy-btn" data-text="${encodeURIComponent(q.text)}" title="Copiar Frase" aria-label="Copiar Frase">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
            </button>
            <button class="quote-action-btn share-btn" data-index="${idx}" title="Gerar Card Social HD" aria-label="Gerar Card Social">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
            </button>
          </div>
        </div>
      </div>
    `).join('');

    // Attach Copy Handlers
    document.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const text = decodeURIComponent(btn.getAttribute('data-text'));
        navigator.clipboard.writeText(`"${text}" — C.S. Lewis, Cristianismo Puro e Simples`).then(() => {
          btn.innerHTML = '✓';
          setTimeout(() => {
            btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>';
          }, 1500);
        });
      });
    });

    // Attach Canvas Generator Handlers
    document.querySelectorAll('.share-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const index = parseInt(btn.getAttribute('data-index'), 10);
        const quote = filtered[index];
        generateQuoteImage(quote);
        cardModal?.classList.add('open');
      });
    });
  }

  quoteFilters?.addEventListener('click', (e) => {
    if (e.target.classList.contains('filter-btn')) {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      const tag = e.target.getAttribute('data-tag');
      renderQuotes(tag);
    }
  });

  renderQuotes('todos');

  modalCloseBtn?.addEventListener('click', () => {
    cardModal?.classList.remove('open');
  });

  cardModal?.addEventListener('click', (e) => {
    if (e.target === cardModal) {
      cardModal.classList.remove('open');
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && cardModal?.classList.contains('open')) {
      cardModal.classList.remove('open');
    }
  });

  function wrapText(context, text, x, y, maxWidth, lineHeight) {
    const words = text.split(' ');
    let line = '';
    for (let n = 0; n < words.length; n++) {
      const testLine = line + words[n] + ' ';
      const metrics = context.measureText(testLine);
      const testWidth = metrics.width;
      if (testWidth > maxWidth && n > 0) {
        context.fillText(line, x, y);
        line = words[n] + ' ';
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    context.fillText(line, x, y);
    return y;
  }

  function generateQuoteImage(quote) {
    if (!quoteCardCanvas) return;
    const c = quoteCardCanvas.getContext('2d');
    const size = 1080;
    quoteCardCanvas.width = size;
    quoteCardCanvas.height = size;

    // Ensure fonts are loaded before canvas draw
    document.fonts.ready.then(() => {
      // Background Gradient (Deep Obsidian Navy)
      const bgGrad = c.createRadialGradient(size / 2, size / 2, 50, size / 2, size / 2, 700);
      bgGrad.addColorStop(0, '#141D32');
      bgGrad.addColorStop(1, '#070B12');
      c.fillStyle = bgGrad;
      c.fillRect(0, 0, size, size);

      // Decorative Golden Framing
      c.strokeStyle = 'rgba(212, 175, 55, 0.4)';
      c.lineWidth = 4;
      c.strokeRect(60, 60, size - 120, size - 120);

      c.strokeStyle = 'rgba(212, 175, 55, 0.15)';
      c.lineWidth = 1;
      c.strokeRect(76, 76, size - 152, size - 152);

      // Monogram / Header
      c.fillStyle = '#D4AF37';
      c.font = 'bold 32px Cinzel, serif';
      c.textAlign = 'center';
      c.fillText('C. S.  L E W I S', size / 2, 160);

      c.fillStyle = 'rgba(255, 255, 255, 0.6)';
      c.font = '20px Plus Jakarta Sans, sans-serif';
      c.fillText('CRISTIANISMO PURO E SIMPLES', size / 2, 200);

      // Ornamental Divider
      c.fillStyle = '#D4AF37';
      c.fillText('✦  ✦  ✦', size / 2, 250);

      // Quote Body
      c.fillStyle = '#F8FAFC';
      c.font = 'italic 46px Cormorant Garamond, serif';
      c.textAlign = 'center';
      const quoteText = `“${quote.text}”`;
      wrapText(c, quoteText, size / 2, 420, 840, 65);

      // Bottom Attribution
      c.fillStyle = '#D4AF37';
      c.font = 'bold 24px Plus Jakarta Sans, sans-serif';
      c.fillText(quote.source.toUpperCase(), size / 2, 920);

      c.fillStyle = 'rgba(255, 255, 255, 0.4)';
      c.font = '18px Plus Jakarta Sans, sans-serif';
      c.fillText('Thomas Nelson Brasil • Edição de Luxo', size / 2, 960);
    });
  }

  downloadCardBtn?.addEventListener('click', () => {
    if (!quoteCardCanvas) return;
    const link = document.createElement('a');
    link.download = 'cs-lewis-citacao.png';
    link.href = quoteCardCanvas.toDataURL('image/png');
    link.click();
  });

  /* ==========================================================================
     8. READING PROGRESS TRACKER (33 CHAPTERS) WITH GOLDEN CONFETTI BURST
     ========================================================================== */
  const all33Chapters = [
    // Livro 1 (5 capítulos)
    { id: 'ch1', book: 'Livro I: O Certo e o Errado', title: '1. A lei da natureza humana' },
    { id: 'ch2', book: 'Livro I: O Certo e o Errado', title: '2. Algumas objeções' },
    { id: 'ch3', book: 'Livro I: O Certo e o Errado', title: '3. A realidade da lei' },
    { id: 'ch4', book: 'Livro I: O Certo e o Errado', title: '4. O que há por trás da lei' },
    { id: 'ch5', book: 'Livro I: O Certo e o Errado', title: '5. Temos motivos para nos sentirmos inquietos' },
    // Livro 2 (5 capítulos)
    { id: 'ch6', book: 'Livro II: A Fé Cristã', title: '6. As noções rivais de Deus' },
    { id: 'ch7', book: 'Livro II: A Fé Cristã', title: '7. A invasão' },
    { id: 'ch8', book: 'Livro II: A Fé Cristã', title: '8. A terrível alternativa (O Trilema)' },
    { id: 'ch9', book: 'Livro II: A Fé Cristã', title: '9. O contágio perfeito' },
    { id: 'ch10', book: 'Livro II: A Fé Cristã', title: '10. A conclusão prática' },
    // Livro 3 (12 capítulos)
    { id: 'ch11', book: 'Livro III: A Conduta Cristã', title: '11. As três partes da moralidade' },
    { id: 'ch12', book: 'Livro III: A Conduta Cristã', title: '12. As virtudes cardeais' },
    { id: 'ch13', book: 'Livro III: A Conduta Cristã', title: '13. A moralidade social' },
    { id: 'ch14', book: 'Livro III: A Conduta Cristã', title: '14. A moralidade e a psicanálise' },
    { id: 'ch15', book: 'Livro III: A Conduta Cristã', title: '15. A moralidade sexual' },
    { id: 'ch16', book: 'Livro III: A Conduta Cristã', title: '16. O casamento cristão' },
    { id: 'ch17', book: 'Livro III: A Conduta Cristã', title: '17. O perdão' },
    { id: 'ch18', book: 'Livro III: A Conduta Cristã', title: '18. O grande pecado (O Orgulho)' },
    { id: 'ch19', book: 'Livro III: A Conduta Cristã', title: '19. A caridade' },
    { id: 'ch20', book: 'Livro III: A Conduta Cristã', title: '20. A esperança' },
    { id: 'ch21', book: 'Livro III: A Conduta Cristã', title: '21. A fé (Parte 1)' },
    { id: 'ch22', book: 'Livro III: A Conduta Cristã', title: '22. A fé (Parte 2)' },
    // Livro 4 (11 capítulos)
    { id: 'ch23', book: 'Livro IV: Além da Personalidade', title: '23. Fazer e gerar' },
    { id: 'ch24', book: 'Livro IV: Além da Personalidade', title: '24. O Deus trino' },
    { id: 'ch25', book: 'Livro IV: Além da Personalidade', title: '25. Tempo e além do tempo' },
    { id: 'ch26', book: 'Livro IV: Além da Personalidade', title: '26. O bom contágio' },
    { id: 'ch27', book: 'Livro IV: Além da Personalidade', title: '27. Os teimosos soldadinhos de chumbo' },
    { id: 'ch28', book: 'Livro IV: Além da Personalidade', title: '28. Vamos fingir' },
    { id: 'ch29', book: 'Livro IV: Além da Personalidade', title: '29. O cristianismo é difícil ou fácil?' },
    { id: 'ch30', book: 'Livro IV: Além da Personalidade', title: '30. Contar o custo' },
    { id: 'ch31', book: 'Livro IV: Além da Personalidade', title: '31. Pessoas novas' }
  ];

  const chaptersAccordion = document.getElementById('chaptersAccordion');
  const circularProgress = document.getElementById('circularProgress');
  const progressPercent = document.getElementById('progressPercent');
  const progressCaption = document.getElementById('progressCaption');
  const resetProgressBtn = document.getElementById('resetProgressBtn');

  function getStoredProgress() {
    try {
      return JSON.parse(localStorage.getItem('csl_read_progress') || '{}');
    } catch {
      return {};
    }
  }

  function triggerCelebrationConfetti() {
    let confettiCanvas = document.getElementById('confettiCanvas');
    if (!confettiCanvas) {
      confettiCanvas = document.createElement('canvas');
      confettiCanvas.id = 'confettiCanvas';
      document.body.appendChild(confettiCanvas);
    }

    const c = confettiCanvas.getContext('2d');
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

    const particles = [];
    const colors = ['#D4AF37', '#F3D37A', '#FFFFFF', '#AA8022', '#E11D48'];

    for (let i = 0; i < 120; i++) {
      particles.push({
        x: Math.random() * confettiCanvas.width,
        y: Math.random() * confettiCanvas.height * 0.5 - confettiCanvas.height * 0.2,
        r: Math.random() * 6 + 3,
        d: Math.random() * 120,
        color: colors[Math.floor(Math.random() * colors.length)],
        tilt: Math.floor(Math.random() * 10) - 10,
        tiltAngle: 0,
        tiltAngleInc: (Math.random() * 0.07) + 0.05
      });
    }

    let animationId;
    let frames = 0;

    function render() {
      c.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      frames++;

      particles.forEach(p => {
        p.tiltAngle += p.tiltAngleInc;
        p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
        p.x += Math.sin(p.d);
        p.tilt = Math.sin(p.tiltAngle) * 15;

        c.beginPath();
        c.lineWidth = p.r / 2;
        c.strokeStyle = p.color;
        c.moveTo(p.x + p.tilt + p.r, p.y);
        c.lineTo(p.x + p.tilt, p.y + p.tilt + p.r);
        c.stroke();
      });

      if (frames < 200) {
        animationId = requestAnimationFrame(render);
      } else {
        c.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        cancelAnimationFrame(animationId);
      }
    }

    render();
  }

  function saveProgress(state) {
    localStorage.setItem('csl_read_progress', JSON.stringify(state));
    updateProgressUI();
  }

  function updateProgressUI() {
    const state = getStoredProgress();
    const checkedCount = Object.values(state).filter(Boolean).length;
    const total = all33Chapters.length;
    const percentage = Math.round((checkedCount / total) * 100);

    if (progressPercent) progressPercent.textContent = `${percentage}%`;
    if (progressCaption) progressCaption.textContent = `${checkedCount} de ${total} capítulos`;

    if (circularProgress) {
      const degrees = (percentage / 100) * 360;
      circularProgress.style.background = `conic-gradient(var(--gold-primary) ${degrees}deg, var(--bg-card) ${degrees}deg)`;
    }

    if (percentage === 100) {
      triggerCelebrationConfetti();
    }
  }

  function renderChaptersTracker() {
    if (!chaptersAccordion) return;
    const state = getStoredProgress();

    // Group by book
    const grouped = {};
    all33Chapters.forEach(ch => {
      if (!grouped[ch.book]) grouped[ch.book] = [];
      grouped[ch.book].push(ch);
    });

    chaptersAccordion.innerHTML = Object.entries(grouped).map(([bookName, list], gIdx) => `
      <div class="accordion-group reveal-on-scroll">
        <div class="accordion-head" data-group="${gIdx}">
          <h4>${bookName}</h4>
          <span style="color: var(--gold-light); font-size: 0.85rem; font-weight: 700;">${list.filter(c => state[c.id]).length}/${list.length} lidos</span>
        </div>
        <div class="accordion-body">
          ${list.map(c => `
            <label class="chapter-checkbox-label">
              <input type="checkbox" data-id="${c.id}" ${state[c.id] ? 'checked' : ''}>
              <span>${c.title}</span>
            </label>
          `).join('')}
        </div>
      </div>
    `).join('');

    // Attach Checkbox Events
    chaptersAccordion.querySelectorAll('input[type="checkbox"]').forEach(input => {
      input.addEventListener('change', (e) => {
        const id = e.target.getAttribute('data-id');
        const state = getStoredProgress();
        state[id] = e.target.checked;
        saveProgress(state);
        renderChaptersTracker(); // Re-render counters
      });
    });

    updateProgressUI();
  }

  resetProgressBtn?.addEventListener('click', () => {
    if (confirm('Deseja realmente zerar o seu progresso de leitura?')) {
      localStorage.removeItem('csl_read_progress');
      renderChaptersTracker();
    }
  });

  renderChaptersTracker();

  /* ==========================================================================
     9. SCROLL REVEAL (INTERSECTION OBSERVER)
     ========================================================================== */
  const revealElements = document.querySelectorAll(
    '.radio-player-card, .trilemma-card, .bento-tile, .author-card-grid, .review-card, .tracker-wrapper, .cta-banner-card'
  );

  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => {
    el.classList.add('reveal-on-scroll');
    revealObserver.observe(el);
  });

  /* ==========================================================================
     10. STICKY FLOATING BUY BAR WITH FOOTER COLLISION AVOIDANCE
     ========================================================================== */
  const stickyBuyBar = document.getElementById('stickyBuyBar');
  const heroSection = document.getElementById('hero');
  const siteFooter = document.querySelector('.site-footer');

  window.addEventListener('scroll', () => {
    if (!heroSection || !stickyBuyBar) return;
    const heroBottom = heroSection.getBoundingClientRect().bottom;
    const footerTop = siteFooter ? siteFooter.getBoundingClientRect().top : 999999;

    // Show when past hero, but hide before crashing into the footer
    if (heroBottom < 0 && footerTop > window.innerHeight) {
      stickyBuyBar.classList.add('visible');
      stickyBuyBar.setAttribute('aria-hidden', 'false');
    } else {
      stickyBuyBar.classList.remove('visible');
      stickyBuyBar.setAttribute('aria-hidden', 'true');
    }
  }, { passive: true });

});
