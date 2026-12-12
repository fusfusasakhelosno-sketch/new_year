/* ფუსფუსა სახელოსნო — მთავარი ინტერაქტიული ლოგიკა */
(function initApp() {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  const ROLE_STORAGE_KEY = 'fusfusaSessionRole';
  const ACTIVE_GAME_DB_URL = 'https://fusfusa-newyear-default-rtdb.europe-west1.firebasedatabase.app/games/activeGame.json';
  const ACTIVE_GAME_STORAGE_KEY = 'fusfusaActiveGameV1';
  const GAME_ORDER = [2, 3, 4, 5];
  const GAME_TITLES = {
    2: '1. შეადარე და დააწყვილე',
    3: '2. იპოვე საერთო აზრი!',
    4: '3. ნაძვისხე vs ჩიჩილაკი',
    5: '4. მორთე ნაძვისხე და ჩიჩილაკი'
  };

  let activeRole = null;
  let activeRegionId = APP_DATA.regions[0].id;
  let currentActiveGame = 2;
  let activeGameUpdatedAt = 0;
  let isSyncingActiveGame = false;
  let activeGamePollTimer = null;

  let selectedLeftBtn = null;
  let draggedMatchId = null;
  let matchedPairsCount = 0;
  let quizAnsweredCorrect = new Set();

  function syncGameRolePanels(role) {
    if (role === 'student') {
      if (typeof window.setCommonView === 'function') window.setCommonView('student');
      if (typeof window.setTeamView === 'function') window.setTeamView('student');
      if (typeof window.setDecorView === 'function') window.setDecorView('student');
    } else if (role === 'monitor') {
      if (typeof window.setCommonView === 'function') window.setCommonView('monitor');
      if (typeof window.setTeamView === 'function') window.setTeamView('monitor');
      if (typeof window.setDecorView === 'function') window.setDecorView('monitor');
    }
  }

  /* --- 0. როლის არჩევა (მოსწავლე / მასწავლებელი) --- */
  function updateRoleUI(role) {
    const gate = document.getElementById('roleSelectorGate');
    const switchBtn = document.getElementById('roleSwitchBtn');
    const studentWelcome = document.getElementById('studentHomeWelcome');
    const traditionsCtaBtn = document.getElementById('traditionsCtaBtn');
    const teacherBar = document.getElementById('teacherGameControlBar');
    const studentBanner = document.getElementById('studentActiveGameBanner');

    document.body.classList.toggle('role-student', role === 'student');
    document.body.classList.toggle('role-teacher', role === 'monitor');

    if (gate) {
      gate.hidden = role === 'student' || role === 'monitor';
    }

    if (studentWelcome) {
      studentWelcome.hidden = role !== 'student';
    }

    if (traditionsCtaBtn && role === 'student') {
      traditionsCtaBtn.hidden = false;
    }

    if (teacherBar) {
      teacherBar.hidden = role !== 'monitor';
    }

    if (studentBanner) {
      studentBanner.hidden = role !== 'student';
    }

    if (switchBtn) {
      if (role === 'student') {
        switchBtn.textContent = 'როლი: მოსწავლე';
        switchBtn.classList.remove('is-teacher');
      } else if (role === 'monitor') {
        switchBtn.textContent = 'როლი: მასწავლებელი';
        switchBtn.classList.add('is-teacher');
      } else {
        switchBtn.textContent = 'როლი: არჩევა';
        switchBtn.classList.remove('is-teacher');
      }
    }

    syncGameRolePanels(role);
    syncActiveGameFromFirebase();
    initWorldGrid();
  }

  window.selectAppRole = function selectAppRole(role) {
    if (role !== 'student' && role !== 'monitor') return;
    SoundFX.playClick();
    activeRole = role;
    try {
      sessionStorage.setItem(ROLE_STORAGE_KEY, role);
    } catch (_) {}
    updateRoleUI(role);
  };

  window.openRoleSelector = function openRoleSelector() {
    SoundFX.playClick();
    const gate = document.getElementById('roleSelectorGate');
    if (gate) gate.hidden = false;
  };

  window.getAppRole = function getAppRole() {
    return activeRole;
  };

  function initRoleGate() {
    let saved = null;
    try {
      saved = sessionStorage.getItem(ROLE_STORAGE_KEY);
    } catch (_) {}

    if (saved === 'student' || saved === 'monitor') {
      activeRole = saved;
      updateRoleUI(saved);
    } else {
      activeRole = null;
      updateRoleUI(null);
    }
  }

  /* --- 1. მთავარი ეკრანების გადართვა --- */
  window.switchScreen = function switchScreen(screenId) {
    SoundFX.playClick();

    document.querySelectorAll('.screen').forEach((sec) => {
      sec.classList.remove('active');
    });
    const target = document.getElementById('screen-' + screenId);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.screen === screenId);
    });
    document.body.classList.toggle('is-earth-sim-active', screenId === 'earth-sim');
    document.body.classList.toggle('is-games-active', screenId === 'games');

    if (screenId === 'home') {
      sayMascot(
        'ეკო და ბითი',
        'გამარჯობა! მზად ხარ აღმოაჩინო, როგორ ხვდებიან ახალ წელს საქართველოსა და მსოფლიოს სხვადასხვა კუთხეში?'
      );
    } else if (screenId === 'georgia') {
      sayMascot(
        'ეკო',
        'დააჭირე საქართველოს რუკაზე მონიშნულ კუთხეებს, წაიკითხე ტრადიციები და უყურე საახალწლო ვიდეოს!'
      );
    } else if (screenId === 'world') {
      sayMascot(
        'ბითი',
        'დაათვალიერე 6 ქვეყნის საახალწლო ტრადიცია — ნახე, რამდენი საერთო გვაქვს მსოფლიოსთან!'
      );
    } else if (screenId === 'earth-sim') {
      if (typeof window.refreshEarthSimulator === 'function') {
        window.refreshEarthSimulator();
      }
      sayMascot(
        'ეკო და ბითი',
        'დაატრიალე დედამიწა ან გადააადგილე დროის სკალა და ნახე, სად დგება ახალი წელი პირველად!'
      );
    } else if (screenId === 'games') {
      syncActiveGameFromFirebase();
      sayMascot(
        'ეკო და ბითი',
        'დროა ვითამაშოთ! აირჩიე სამიდან ერთ-ერთი გამოწვევა და შეამოწმე შენი ცოდნა.'
      );
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.toggleSound = function toggleSound() {
    const isOn = SoundFX.toggle();
    const btn = document.getElementById('soundToggle');
    const label = document.getElementById('soundLabel');
    btn.setAttribute('aria-pressed', String(isOn));
    label.textContent = isOn ? 'ხმა: ჩართულია' : 'ხმა: გამორთულია';
  };

  window.toggleMascotMinimize = function toggleMascotMinimize() {
    SoundFX.playClick();
    const box = document.getElementById('mascotBox');
    const btn = document.getElementById('mascotToggleBtn');
    if (!box || !btn) return;
    const minimized = box.classList.toggle('is-minimized');
    btn.textContent = minimized ? '+' : '–';
  };

  function sayMascot(speaker, text) {
    const speakerEl = document.getElementById('mascotSpeaker');
    const textEl = document.getElementById('mascotSpeech');
    const box = document.getElementById('mascotBox');
    const btn = document.getElementById('mascotToggleBtn');
    if (speakerEl) speakerEl.textContent = speaker;
    if (textEl) textEl.textContent = text;
    if (box && box.classList.contains('is-minimized')) {
      box.classList.remove('is-minimized');
      if (btn) btn.textContent = '–';
    }
  }

  /* --- 2. ფონური თოვლის ფიფქები --- */
  function initSnowflakes() {
    const container = document.getElementById('snowContainer');
    if (!container) return;

    for (let i = 0; i < 22; i++) {
      const flake = document.createElement('div');
      flake.className = 'snowflake';
      const size = Math.round(Math.random() * 6 + 5);
      flake.style.width = size + 'px';
      flake.style.height = size + 'px';
      flake.style.left = Math.random() * 100 + 'vw';
      flake.style.animationDuration = (Math.random() * 6 + 7).toFixed(1) + 's';
      flake.style.animationDelay = (Math.random() * 5).toFixed(1) + 's';
      container.appendChild(flake);
    }
  }

  /* --- 3. ეკრანი 2: საქართველოს რუკა --- */
  function initGeorgiaMap() {
    const pinsLayer = document.getElementById('mapPinsLayer');
    const btnContainer = document.getElementById('regionButtons');
    const overviewList = document.getElementById('regionsOverviewList');
    if (!pinsLayer || !btnContainer) return;

    pinsLayer.innerHTML = '';
    btnContainer.innerHTML = '';
    if (overviewList) overviewList.innerHTML = '';

    APP_DATA.regions.forEach((reg) => {
      // რუკის SVG კვანძი და წარწერა
      const g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('class', 'map-region-node');
      g.setAttribute('data-region', reg.id);
      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', reg.title);

      const halo = document.createElementNS(SVG_NS, 'circle');
      halo.setAttribute('cx', reg.pin.x);
      halo.setAttribute('cy', reg.pin.y);
      halo.setAttribute('r', '8.5');
      halo.setAttribute('fill', 'rgba(229, 169, 60, 0.35)');

      const circle = document.createElementNS(SVG_NS, 'circle');
      circle.setAttribute('cx', reg.pin.x);
      circle.setAttribute('cy', reg.pin.y);
      circle.setAttribute('r', '4.8');
      circle.setAttribute('class', 'map-pin-circle');
      circle.setAttribute('stroke', '#FFFFFF');
      circle.setAttribute('stroke-width', '1.6');

      const labelText = document.createElementNS(SVG_NS, 'text');
      labelText.setAttribute('x', reg.pin.labelX);
      labelText.setAttribute('y', reg.pin.labelY);
      labelText.setAttribute('text-anchor', 'middle');
      labelText.setAttribute('class', 'map-region-label');
      labelText.textContent = reg.shortName;

      g.appendChild(halo);
      g.appendChild(circle);
      g.appendChild(labelText);

      g.addEventListener('click', () => selectRegion(reg.id));
      g.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectRegion(reg.id);
        }
      });
      pinsLayer.appendChild(g);

      // რეგიონის ღილაკი რუკის ქვეშ
      const btn = document.createElement('button');
      btn.className = 'region-btn';
      btn.dataset.region = reg.id;
      btn.textContent = reg.shortName;
      btn.addEventListener('click', () => selectRegion(reg.id));
      btnContainer.appendChild(btn);

      // კუთხის მოკლე მიმოხილვის ბარათი
      if (overviewList) {
        const card = document.createElement('article');
        card.className = 'region-summary-card';
        card.dataset.region = reg.id;
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.innerHTML = `
          <h4>${reg.shortName}</h4>
          <p>${reg.desc}</p>
        `;
        card.addEventListener('click', () => selectRegion(reg.id));
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            selectRegion(reg.id);
          }
        });
        overviewList.appendChild(card);
      }
    });

    selectRegion(activeRegionId, true);
  }

  function selectRegion(regionId, silent = false) {
    activeRegionId = regionId;
    const reg = APP_DATA.regions.find((r) => r.id === regionId);
    if (!reg) return;

    if (!silent) {
      SoundFX.playClick();
      const parts = reg.mascotPraise.split(': ');
      sayMascot(parts[0], parts.slice(1).join(': '));
    }

    document.querySelectorAll('.region-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.region === regionId);
    });

    document.querySelectorAll('.region-summary-card').forEach((card) => {
      card.classList.toggle('active', card.dataset.region === regionId);
    });

    document.querySelectorAll('.map-region-node').forEach((pin) => {
      const isSelected = pin.dataset.region === regionId;
      pin.classList.toggle('active', isSelected);
      const circle = pin.querySelector('.map-pin-circle');
      circle.setAttribute('fill', isSelected ? '#C83E3B' : '#1E5631');
      circle.setAttribute('r', isSelected ? '6.2' : '4.6');
    });

    const subEl = document.getElementById('regSubtitle');
    const titleEl = document.getElementById('regTitle');
    const descEl = document.getElementById('regDesc');
    const illusEl = document.getElementById('regIllustration');
    if (subEl) subEl.textContent = reg.subtitle;
    if (titleEl) titleEl.textContent = reg.title;
    if (descEl) descEl.textContent = reg.desc;
    if (illusEl) illusEl.innerHTML = reg.svg;
  }

  /* --- 4. ეკრანი 3: მსოფლიოს საახალწლო ტრადიციები --- */
  function initWorldGrid() {
    const grid = document.getElementById('worldGrid');
    if (!grid) return;
    grid.innerHTML = '';

    APP_DATA.countries.forEach((country) => {
      const card = document.createElement('article');
      card.className = 'country-card';

      const isStudentMode = activeRole === 'student';
      const mediaHtml = isStudentMode
        ? ''
        : (country.localVideo
            ? `<video class="country-local-video is-ready" controls playsinline preload="metadata" style="object-fit:contain;background:#183D24;">
                 <source src="${country.localVideo}" type="video/mp4" />
               </video>`
            : `<iframe
                 class="country-youtube-frame"
                 src="https://www.youtube.com/embed/${country.youtubeId}?rel=0&playsinline=1&autoplay=0"
                 title="${country.name} — ${country.tradition}"
                 loading="lazy"
                 allow="encrypted-media; picture-in-picture; web-share"
                 referrerpolicy="strict-origin-when-cross-origin"
                 allowfullscreen>
               </iframe>`);

      card.innerHTML = `
        <div class="video-slot">
          <div class="video-placeholder">
            ${country.iconSvg}
            <span class="video-placeholder-note">${country.name} — ვიდეო იტვირთება...</span>
          </div>
          ${mediaHtml}
        </div>
        <div class="country-body">
          <div class="country-head">
            <h3>${country.name}</h3>
          </div>
          <div class="country-tradition">${country.tradition}</div>
          <p>${country.desc}</p>
        </div>
      `;

      const localVideoEl = card.querySelector('video');
      if (localVideoEl) {
        localVideoEl.addEventListener('click', (e) => {
          e.stopPropagation();
        });
      }

      card.addEventListener('click', () => {
        SoundFX.playClick();
        if (country.id === 'scotland') {
          sayMascot('ეკო', 'დააკვირდი: შოტლანდიური „პირველი ფეხი“ ძალიან ჰგავს ქართულ მეკვლეობას!');
        } else {
          sayMascot('ბითი', `${country.name}: ${country.tradition} — რა საინტერესო ტრადიციაა!`);
        }
      });

      grid.appendChild(card);
    });
  }

  /* --- 6. ეკრანი 4: მინი-თამაშები (მასწავლებლის მიერ კონტროლირებადი გადასვლა) --- */
  function loadLocalActiveGame() {
    try {
      const raw = localStorage.getItem(ACTIVE_GAME_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      const g = parsed && Number(parsed.game);
      if (GAME_ORDER.includes(g)) {
        return { game: g, updatedAt: Number(parsed.updatedAt) || 0 };
      }
    } catch (_) {}
    return { game: 2, updatedAt: 0 };
  }

  function saveLocalActiveGame(gameNum, updatedAt) {
    try {
      localStorage.setItem(ACTIVE_GAME_STORAGE_KEY, JSON.stringify({ game: gameNum, updatedAt: updatedAt || 0 }));
    } catch (_) {}
  }

  function applyActiveGameUI(gameNum, playTransitionSound) {
    const safeGame = GAME_ORDER.includes(gameNum) ? gameNum : 2;
    const prevGame = currentActiveGame;
    currentActiveGame = safeGame;
    document.body.classList.toggle('is-decor-game-active', safeGame === 5);

    GAME_ORDER.forEach((n) => {
      const el = document.getElementById('game-' + n);
      if (el) el.hidden = n !== safeGame;
    });

    document.querySelectorAll('.game-tab-btn').forEach((b) => {
      const tabGame = Number(b.dataset.game);
      b.classList.toggle('active', tabGame === safeGame);
    });

    const title = GAME_TITLES[safeGame] || '';
    const teacherLabel = document.getElementById('teacherActiveGameLabel');
    if (teacherLabel) {
      teacherLabel.textContent = `აქტიური თამაში ყველა მოსწავლისთვის: ${title}`;
    }

    const studentTitle = document.getElementById('studentActiveGameTitle');
    if (studentTitle) {
      studentTitle.textContent = title;
    }

    const prevBtn = document.getElementById('prevGameStepBtn');
    const nextBtn = document.getElementById('nextGameStepBtn');
    if (prevBtn) prevBtn.disabled = safeGame === GAME_ORDER[0];
    if (nextBtn) nextBtn.disabled = safeGame === GAME_ORDER[GAME_ORDER.length - 1];

    document.querySelectorAll('.student-step-dot').forEach((dot) => {
      const stepGame = Number(dot.dataset.game);
      dot.classList.toggle('active', stepGame === safeGame);
      dot.classList.toggle('done', stepGame < safeGame);
    });

    if (playTransitionSound && safeGame !== prevGame) {
      const gamesScreen = document.getElementById('screen-games');
      if (gamesScreen && gamesScreen.classList.contains('active')) {
        SoundFX.playChime();
      }
    }
  }

  async function pushActiveGameToFirebase(gameNum, updatedAt) {
    isSyncingActiveGame = true;
    try {
      await fetch(ACTIVE_GAME_DB_URL, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ game: gameNum, updatedAt })
      });
    } catch (_) {
    } finally {
      isSyncingActiveGame = false;
    }
  }

  async function syncActiveGameFromFirebase() {
    if (isSyncingActiveGame) return;
    try {
      const res = await fetch(ACTIVE_GAME_DB_URL, { cache: 'no-store' });
      if (!res.ok) return;
      const json = await res.json();
      if (isSyncingActiveGame || !json) return;

      const remoteGame = typeof json === 'number' ? json : Number(json.game);
      const remoteUpdatedAt = typeof json === 'object' && json.updatedAt ? Number(json.updatedAt) : 0;
      if (!GAME_ORDER.includes(remoteGame)) return;

      if (activeRole === 'monitor' && activeGameUpdatedAt > 0 && remoteUpdatedAt < activeGameUpdatedAt) {
        return;
      }

      activeGameUpdatedAt = Math.max(activeGameUpdatedAt, remoteUpdatedAt);
      saveLocalActiveGame(remoteGame, activeGameUpdatedAt);

      if (remoteGame !== currentActiveGame) {
        applyActiveGameUI(remoteGame, activeRole === 'student');
      }
    } catch (_) {}
  }

  function initActiveGameSync() {
    const local = loadLocalActiveGame();
    activeGameUpdatedAt = local.updatedAt || 0;
    applyActiveGameUI(local.game, false);
    syncActiveGameFromFirebase();
    if (!activeGamePollTimer) {
      activeGamePollTimer = setInterval(syncActiveGameFromFirebase, 1500);
    }
  }

  window.switchGame = function switchGame(gameNum, btnEl, options) {
    const fromRemote = Boolean(options && options.fromRemote);
    if (activeRole === 'student' && !fromRemote) {
      return;
    }

    const safeGame = GAME_ORDER.includes(Number(gameNum)) ? Number(gameNum) : 2;
    if (!fromRemote) {
      SoundFX.playClick();
    }

    applyActiveGameUI(safeGame, fromRemote);
    if (activeRole) {
      syncGameRolePanels(activeRole);
    }

    if (!fromRemote) {
      activeGameUpdatedAt = Date.now();
      saveLocalActiveGame(safeGame, activeGameUpdatedAt);
      pushActiveGameToFirebase(safeGame, activeGameUpdatedAt);
    }
  };

  window.stepActiveGame = function stepActiveGame(delta) {
    if (activeRole === 'student') return;
    const idx = GAME_ORDER.indexOf(currentActiveGame);
    const nextIdx = Math.max(0, Math.min(GAME_ORDER.length - 1, idx + delta));
    if (nextIdx === idx) return;
    window.switchGame(GAME_ORDER[nextIdx]);
  };

  /* თამაში 1: შეადარე და დააწყვილე (Drag & Drop + დაწკაპუნება) */
  window.initMatchGame = function initMatchGame() {
    selectedLeftBtn = null;
    draggedMatchId = null;
    matchedPairsCount = 0;

    const leftContainer = document.getElementById('matchLeft');
    const rightContainer = document.getElementById('matchRight');
    const scoreEl = document.getElementById('matchScore');
    if (!leftContainer || !rightContainer) return;

    leftContainer.innerHTML = '';
    rightContainer.innerHTML = '';
    scoreEl.textContent = `დაწყვილებულია: 0 / ${APP_DATA.matchPairs.length}`;

    const shuffledRight = [...APP_DATA.matchPairs].sort(() => Math.random() - 0.5);

    APP_DATA.matchPairs.forEach((pair) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'match-btn';
      btn.textContent = pair.left;
      btn.dataset.id = pair.id;
      btn.draggable = true;

      btn.addEventListener('click', () => {
        SoundFX.playClick();
        document.querySelectorAll('#matchLeft .match-btn').forEach((b) => {
          b.classList.remove('selected');
        });
        btn.classList.add('selected');
        selectedLeftBtn = btn;
      });

      btn.addEventListener('dragstart', () => {
        draggedMatchId = pair.id;
        selectedLeftBtn = btn;
        btn.classList.add('selected');
      });

      btn.addEventListener('dragend', () => {
        draggedMatchId = null;
        btn.classList.remove('selected');
      });

      leftContainer.appendChild(btn);
    });

    shuffledRight.forEach((pair) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'match-btn';
      btn.textContent = pair.right;
      btn.dataset.id = pair.id;

      btn.addEventListener('click', () => handleRightMatchAttempt(btn));

      btn.addEventListener('dragover', (e) => {
        if (btn.classList.contains('matched')) return;
        e.preventDefault();
        btn.classList.add('drag-over');
      });

      btn.addEventListener('dragleave', () => {
        btn.classList.remove('drag-over');
      });

      btn.addEventListener('drop', (e) => {
        e.preventDefault();
        btn.classList.remove('drag-over');
        if (draggedMatchId) {
          handleRightMatchAttempt(btn);
        }
      });

      rightContainer.appendChild(btn);
    });
  };

  function handleRightMatchAttempt(rightBtn) {
    if (rightBtn.classList.contains('matched')) return;

    if (!selectedLeftBtn) {
      sayMascot('ბითი', 'ჯერ მარცხენა სვეტიდან აირჩიე ტრადიცია, მერე კი — ქვეყანა!');
      return;
    }

    const leftId = selectedLeftBtn.dataset.id;
    const rightId = rightBtn.dataset.id;

    if (leftId === rightId) {
      selectedLeftBtn.classList.remove('selected');
      selectedLeftBtn.classList.add('matched');
      selectedLeftBtn.draggable = false;
      rightBtn.classList.add('matched');
      selectedLeftBtn = null;
      matchedPairsCount++;

      document.getElementById('matchScore').textContent =
        `დაწყვილებულია: ${matchedPairsCount} / ${APP_DATA.matchPairs.length}`;

      if (matchedPairsCount === APP_DATA.matchPairs.length) {
        SoundFX.playSuccess();
        sayMascot('ეკო და ბითი', 'ყოჩაღ! ხუთივე ტრადიცია უშეცდომოდ დააწყვილე!');
      } else {
        SoundFX.playChime();
        sayMascot('ეკო', 'სწორია! განაგრძე დანარჩენი წყვილების პოვნა.');
      }
    } else {
      SoundFX.playGentleError();
      rightBtn.classList.add('wrong-flash');
      setTimeout(() => rightBtn.classList.remove('wrong-flash'), 450);
      sayMascot('ბითი', 'ცოტაც დაფიქრდი! ეს ტრადიცია სხვა ქვეყანას ეკუთვნის.');
    }
  }

  /* თამაში 3: იპოვე საერთო აზრი */
  window.initQuizGame = function initQuizGame() {
    quizAnsweredCorrect = new Set();
    const container = document.getElementById('quizContainer');
    const scoreEl = document.getElementById('quizScore');
    if (!container) return;

    container.innerHTML = '';
    scoreEl.textContent = `სწორი პასუხი: 0 / ${APP_DATA.quizQuestions.length}`;

    APP_DATA.quizQuestions.forEach((item, qIndex) => {
      const card = document.createElement('div');
      card.className = 'quiz-card';

      const heading = document.createElement('h4');
      heading.textContent = item.q;
      card.appendChild(heading);

      const optsWrap = document.createElement('div');
      optsWrap.className = 'quiz-options';

      const feedback = document.createElement('div');
      feedback.className = 'quiz-feedback';
      feedback.hidden = true;

      item.options.forEach((optText, optIdx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'quiz-opt';
        btn.textContent = optText;

        btn.addEventListener('click', () => {
          optsWrap.querySelectorAll('.quiz-opt').forEach((b) => {
            b.classList.remove('correct', 'wrong');
          });

          if (optIdx === item.correct) {
            btn.classList.add('correct');
            feedback.textContent = item.explanation;
            feedback.hidden = false;
            quizAnsweredCorrect.add(qIndex);
            scoreEl.textContent =
              `სწორი პასუხი: ${quizAnsweredCorrect.size} / ${APP_DATA.quizQuestions.length}`;

            if (quizAnsweredCorrect.size === APP_DATA.quizQuestions.length) {
              SoundFX.playSuccess();
              sayMascot(
                'ეკო და ბითი',
                'საოცარია! აღმოაჩინე, რომ სხვადასხვა ქვეყანაში ადამიანებს ერთნაირი კეთილი სურვილები აერთიანებთ!'
              );
            } else {
              SoundFX.playChime();
              sayMascot('ეკო', 'ზუსტია! წაიკითხე მინიშნება და გადადი შემდეგ კითხვაზე.');
            }
          } else {
            btn.classList.add('wrong');
            feedback.hidden = true;
            SoundFX.playGentleError();
            sayMascot('ბითი', 'სხვა პასუხი სცადე — გაიხსენე, რა წავიკითხეთ რუკასა და ქვეყნებზე!');
          }
        });

        optsWrap.appendChild(btn);
      });

      card.appendChild(optsWrap);
      card.appendChild(feedback);
      container.appendChild(card);
    });
  };

  /* --- კლავიატურის მხარდაჭერა მთავარ ბარათებზე --- */
  function initCardKeyboardNav() {
    document.querySelectorAll('.menu-card[role="button"]').forEach((card) => {
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          card.click();
        }
      });
    });
  }

  /* --- გაშვება --- */
  initSnowflakes();
  initGeorgiaMap();
  initWorldGrid();
  initMatchGame();
  initQuizGame();
  initCardKeyboardNav();
  initActiveGameSync();
  initRoleGate();
})();
