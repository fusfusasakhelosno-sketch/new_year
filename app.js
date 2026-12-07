/* ფუსფუსა სახელოსნო — მთავარი ინტერაქტიული ლოგიკა */
(function initApp() {
  const SVG_NS = 'http://www.w3.org/2000/svg';

  let activeRegionId = APP_DATA.regions[0].id;
  let activeDecorTool = 'berry';
  let ornamentCount = 0;

  let selectedLeftBtn = null;
  let draggedMatchId = null;
  let matchedPairsCount = 0;
  let quizAnsweredCorrect = new Set();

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

    if (screenId === 'home') {
      sayMascot(
        'ეკო და ბითი',
        'გამარჯობა! მზად ხარ აღმოაჩინო, როგორ ხვდებიან ახალ წელს საქართველოსა და მსოფლიოს სხვადასხვა კუთხეში?'
      );
    } else if (screenId === 'georgia') {
      sayMascot(
        'ეკო',
        'დააჭირე საქართველოს რუკაზე მონიშნულ კუთხეებს, შემდეგ კი მორთე შენი ჩიჩილაკი!'
      );
    } else if (screenId === 'world') {
      sayMascot(
        'ბითი',
        'დაათვალიერე 6 ქვეყნის საახალწლო ტრადიცია — ნახე, რამდენი საერთო გვაქვს მსოფლიოსთან!'
      );
    } else if (screenId === 'games') {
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

    document.getElementById('regSubtitle').textContent = reg.subtitle;
    document.getElementById('regTitle').textContent = reg.title;
    document.getElementById('regDesc').textContent = reg.desc;
    document.getElementById('regIllustration').innerHTML = reg.svg;

    const quote = document.getElementById('mekvleQuote');
    quote.hidden = true;
  }

  window.showMekvle = function showMekvle() {
    SoundFX.playChime();
    const quote = document.getElementById('mekvleQuote');
    quote.hidden = false;
    sayMascot(
      'ეკო',
      'რა კეთილი დალოცვაა! მეკვლეს სახლში სიხარული, სითბო და ბარაქა შეაქვს.'
    );
  };

  /* --- 4. ჩიჩილაკის მორთვა --- */
  window.selectDecorTool = function selectDecorTool(type, btnEl) {
    SoundFX.playClick();
    activeDecorTool = type;
    document.querySelectorAll('.decor-tool').forEach((b) => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
  };

  function placeOrnamentAt(x, y, type) {
    const layer = document.getElementById('ornamentsLayer');
    if (!layer) return;

    // მოვაქციოთ კოორდინატები ჩიჩილაკის კონუსის ფარგლებში
    const clampedY = Math.max(54, Math.min(210, y));
    const halfWidth = ((clampedY - 34) / 182) * 58 + 6;
    const clampedX = Math.max(120 - halfWidth, Math.min(120 + halfWidth, x));

    let node;
    if (type === 'berry') {
      node = document.createElementNS(SVG_NS, 'g');
      const c1 = document.createElementNS(SVG_NS, 'circle');
      c1.setAttribute('cx', clampedX - 2.5);
      c1.setAttribute('cy', clampedY);
      c1.setAttribute('r', '5.5');
      c1.setAttribute('fill', '#C83E3B');
      c1.setAttribute('stroke', '#8F2422');
      c1.setAttribute('stroke-width', '1.2');

      const c2 = document.createElementNS(SVG_NS, 'circle');
      c2.setAttribute('cx', clampedX + 4);
      c2.setAttribute('cy', clampedY + 3);
      c2.setAttribute('r', '4.8');
      c2.setAttribute('fill', '#D94B48');
      c2.setAttribute('stroke', '#8F2422');
      c2.setAttribute('stroke-width', '1.2');

      node.appendChild(c1);
      node.appendChild(c2);
    } else if (type === 'leaf') {
      node = document.createElementNS(SVG_NS, 'ellipse');
      node.setAttribute('cx', clampedX);
      node.setAttribute('cy', clampedY);
      node.setAttribute('rx', '9');
      node.setAttribute('ry', '4.8');
      node.setAttribute('fill', '#1E5631');
      node.setAttribute('stroke', '#133A20');
      node.setAttribute('stroke-width', '1.2');
      const angle = Math.round(Math.random() * 50 - 25);
      node.setAttribute('transform', `rotate(${angle} ${clampedX} ${clampedY})`);
    } else {
      node = document.createElementNS(SVG_NS, 'rect');
      node.setAttribute('x', clampedX - 5.5);
      node.setAttribute('y', clampedY - 5.5);
      node.setAttribute('width', '11');
      node.setAttribute('height', '11');
      node.setAttribute('rx', '3.5');
      node.setAttribute('fill', '#E5A93C');
      node.setAttribute('stroke', '#9A6B16');
      node.setAttribute('stroke-width', '1.3');
    }

    node.setAttribute('class', 'ornament-pop');
    layer.appendChild(node);
    ornamentCount++;
    updateOrnamentCounter();
    SoundFX.playTone(580 + (ornamentCount % 6) * 45, 0.09, 'triangle', 0.1);

    if (ornamentCount === 5) {
      sayMascot('ბითი', 'შენი ჩიჩილაკი უკვე ძალიან ლამაზი გამოდის! კიდევ დაამატე სამკაულები.');
    } else if (ornamentCount === 10) {
      SoundFX.playSuccess();
      sayMascot('ეკო', 'ბრავო! ნამდვილი სადღესასწაულო გურული ჩიჩილაკი შექმენი!');
    }
  }

  function updateOrnamentCounter() {
    const el = document.getElementById('ornamentCount');
    if (el) el.textContent = 'სამკაული: ' + ornamentCount;
  }

  function initChichilakiCanvas() {
    const svg = document.getElementById('chichilakiSvg');
    if (!svg) return;

    svg.addEventListener('click', (event) => {
      const rect = svg.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 240;
      const y = ((event.clientY - rect.top) / rect.height) * 270;
      placeOrnamentAt(x, y, activeDecorTool);
    });
  }

  window.quickAddOrnament = function quickAddOrnament() {
    const y = Math.random() * 145 + 60;
    const halfWidth = ((y - 34) / 182) * 52;
    const x = 120 + (Math.random() * 2 - 1) * halfWidth;
    placeOrnamentAt(x, y, activeDecorTool);
  };

  window.undoOrnament = function undoOrnament() {
    const layer = document.getElementById('ornamentsLayer');
    if (!layer || !layer.lastElementChild) return;
    layer.removeChild(layer.lastElementChild);
    ornamentCount = Math.max(0, ornamentCount - 1);
    updateOrnamentCounter();
    SoundFX.playClick();
  };

  window.clearOrnaments = function clearOrnaments() {
    const layer = document.getElementById('ornamentsLayer');
    if (layer) layer.innerHTML = '';
    ornamentCount = 0;
    updateOrnamentCounter();
    SoundFX.playClick();
  };

  /* --- 5. ეკრანი 3: მსოფლიოს საახალწლო ტრადიციები --- */
  function initWorldGrid() {
    const grid = document.getElementById('worldGrid');
    if (!grid) return;
    grid.innerHTML = '';

    APP_DATA.countries.forEach((country) => {
      const card = document.createElement('article');
      card.className = 'country-card';

      card.innerHTML = `
        <div class="video-slot">
          <div class="video-placeholder">
            ${country.iconSvg}
            <span class="video-placeholder-note">${country.name} — ვიდეო იტვირთება...</span>
          </div>
          <iframe
            class="country-youtube-frame"
            src="https://www.youtube.com/embed/${country.youtubeId}?rel=0&playsinline=1"
            title="${country.name} — ${country.tradition}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen>
          </iframe>
        </div>
        <div class="country-body">
          <div class="country-head">
            <h3>${country.name}</h3>
          </div>
          <div class="country-tradition">${country.tradition}</div>
          <p>${country.desc}</p>
          <a class="country-yt-link" href="${country.youtubeUrl}" target="_blank" rel="noopener noreferrer">
            გახსნა YouTube-ზე
          </a>
        </div>
      `;

      const ytLink = card.querySelector('.country-yt-link');
      if (ytLink) {
        ytLink.addEventListener('click', (e) => {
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

  /* --- 6. ეკრანი 4: მინი-თამაშები --- */
  window.switchGame = function switchGame(gameNum, btnEl) {
    SoundFX.playClick();
    [2, 3, 4].forEach((n) => {
      const el = document.getElementById('game-' + n);
      if (el) el.hidden = n !== gameNum;
    });
    document.querySelectorAll('.game-tab-btn').forEach((b) => b.classList.remove('active'));
    if (btnEl) btnEl.classList.add('active');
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
  initChichilakiCanvas();
  initWorldGrid();
  initMatchGame();
  initQuizGame();
  initCardKeyboardNav();
})();
