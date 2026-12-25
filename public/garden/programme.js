const panel = document.querySelector('dialog');
const reader = document.querySelector('#reader');
const back = document.querySelector('#back');
const names = ['Sa', 'Re', 'Re', 'Ga', 'Ga', 'Ma', 'Ma', 'Pa', 'Dha', 'Dha', 'Ni', 'Ni'];
// All concert examples share one tonic, with equal-tempered semitone offsets.
const saHz = 440 * 2 ** (-10 / 12); // B3
const pitchHz = semitones => saHz * 2 ** (semitones / 12);

let playback;

// Shape broadband noise without a resonant pitch. Smaller filter weights soften the attack.
function dryStroke(weight, attackMs, decay, gain) {
  const noise = new Float32Array(1920);
  let filtered = 0;
  for (let i = 0; i < noise.length; i++) {
    filtered += weight * (Math.random() * 2 - 1 - filtered);
    noise[i] = filtered;
  }
  return { noise, attack: attackMs / 1000, decay, gain };
}

// Tuning is relative to Sa. Shorter decay and weaker overtones damp the closed strokes.
const bolSounds = {
  Dhin: { offset: 0, decay: 4.3, gain: .37, brightness: .44, upperOctave: .14, lowSaGain: .29 },
  Tin: { offset: 12, decay: 9, gain: .30, brightness: 0, attackGain: 0 },
  Dha: { offset: -17, decay: 9, gain: .18, brightness: .55, saGain: .57, lowSaGain: .29 },
  Ge: { offset: -17, decay: 7, gain: .18, brightness: .37, saGain: .57 },
  Tu: { offset: 2, decay: 6, gain: .45, brightness: .33, lowSaGain: .29 },
  Na: { offset: 0, decay: 6, gain: .40, brightness: .12, upperOctave: .32 },
  Ti:  dryStroke(.96, .45, 130, .49),
  Ra:  dryStroke(.61, 1.5,  80, .59),
  Ki:  dryStroke(.80, .30, 195, .66),
  Ṭa:  dryStroke(.48, .75, 105, .79),
  Kat: dryStroke(.72, .40, 125, .68),
  Ta: { offset: 0, decay: 20, gain: .40, brightness: .03, upperOctave: .14, attackGain: .05 }
};

function renderBol(wav, rate, start, end, bol) {
  const sound = bolSounds[bol];
  if (sound.noise) {
    const size = Math.min(end - start, sound.noise.length);
    for (let i = 0; i < size; i++) {
      const t = i / rate;
      const envelope = Math.min(1, t / sound.attack, (size - i) / 100) * Math.exp(-sound.decay * t);
      wav.setInt16(44 + 2 * (start + i), Math.round(28000 * sound.gain * sound.noise[i] * envelope), true);
    }
    return;
  }
  const hz = pitchHz(sound.offset);
  const duration = (end - start) / rate;
  for (let j = start; j < end; j++) {
    const t = (j - start) / rate;
    const phase = 2 * Math.PI * hz * t;
    const fade = Math.min(1, t / .001, (duration - t) / .022);
    const ring = Math.sin(phase) * Math.exp(-sound.decay * t);
    const harmonics = Math.sin(2 * phase) + .55 * Math.sin(3 * phase) + .3 * Math.sin(4.02 * phase);
    const attack = (sound.attackGain ?? .15) * Math.sin(2 * Math.PI * 1250 * t) * Math.exp(-150 * t);
    let sample = sound.gain * (ring + sound.brightness * harmonics * Math.exp(-2 * sound.decay * t)) + attack;
    if (sound.saGain) sample += sound.saGain * Math.sin(2 * Math.PI * saHz * t) * Math.exp(-sound.decay * t);
    if (sound.upperOctave) sample += sound.upperOctave * Math.sin(2 * phase) * Math.exp(-sound.decay * t);
    if (sound.lowSaGain) sample += sound.lowSaGain * Math.sin(Math.PI * saHz * t) * Math.exp(-sound.decay * t);
    wav.setInt16(44 + 2 * j, Math.round(28000 * fade * sample), true);
  }
}

// Render a short mono WAV on demand so a tap starts normal media playback.
function makeClip(example) {
  const rhythm = !!example.beats;
  // Each phrase break occupies one silent step in both the audio and the notation.
  const notes = example.phrases?.flatMap((group, i) => i ? [null, ...group] : group) ?? example.notes;
  const interval = rhythm ? 60 / example.baseTempo : notes.length === 1 ? 1.4 : 0.52;
  const count = rhythm ? example.beats.length * (example.maatra == null ? 2 : 1) : notes.length;
  const rate = rhythm ? 24000 : 22000;
  const length = Math.round(rate * interval);
  const bytes = count * length * 2;
  const wav = new DataView(new ArrayBuffer(44 + bytes));
  const tag = (offset, text) => {
    for (let i = 0; i < text.length; i++) wav.setUint8(offset + i, text.charCodeAt(i));
  };
  tag(0, 'RIFF');
  wav.setUint32(4, 36 + bytes, true);
  tag(8, 'WAVEfmt ');
  wav.setUint32(16, 16, true);
  wav.setUint16(20, 1, true); // PCM
  wav.setUint16(22, 1, true); // mono
  wav.setUint32(24, rate, true);
  wav.setUint32(28, rate * 2, true);
  wav.setUint16(32, 2, true);
  wav.setUint16(34, 16, true);
  tag(36, 'data');
  wav.setUint32(40, bytes, true);

  for (let i = 0; i < count; i++) {
    if (rhythm) {
      const strokes = example.beats[i % example.beats.length];
      const boundary = k => i * length + Math.round(k * length / strokes.length);
      strokes.forEach((bol, k) => renderBol(wav, rate, boundary(k), boundary(k + 1), bol));
      continue;
    }
    if (notes[i] === null) continue;
    const pitch = pitchHz(notes[i]);
    for (let j = 0; j < length; j++) {
      const t = j / rate;
      const phase = 2 * Math.PI * pitch * t;
      // Upper harmonics make the low notes easier to hear on small speakers.
      const tone = Math.sin(phase) + .35 * Math.sin(2 * phase) + .18 * Math.sin(3 * phase);
      const envelope = Math.min(1, t / .025, (interval - t) / .075) * Math.exp(-1.4 * t);
      wav.setInt16(44 + 2 * (i * length + j), Math.round(12500 * envelope * tone), true);
    }
  }
  return { interval, count, notes, blob: new Blob([wav], { type: 'audio/wav' }) };
}

function stopAudio() {
  if (!playback) return;
  const { player, button, label, container, frame, stopPulse } = playback;
  playback = null;
  if (player) {
    cancelAnimationFrame(frame);
    player.pause();
    URL.revokeObjectURL(player.src);
  } else {
    stopPulse();
  }
  if (label !== null) {
    button.textContent = label;
    button.classList.remove('playing');
  }
  button.removeAttribute('aria-pressed');
  container.querySelectorAll('.active').forEach(el => el.classList.remove('active'));
}

async function play(container, example, button, pathKeys) {
  const toggleOff = playback?.button === button && !button.matches('[data-swara], [data-maatra]');
  stopAudio();
  if (toggleOff) return;

  const player = new Audio();
  const single = button.hasAttribute('data-swara');
  const phrase = button.hasAttribute('data-phrase');
  const individual = single || phrase || example.maatra != null;
  const label = individual ? null : button.textContent;
  const session = { player, button, label, container };
  playback = session;
  function failed() {
    if (playback !== session) return;
    stopAudio();
    container.querySelector('[role=status]').textContent = 'Audio unavailable. Please try again.';
  }
  try {
    const { interval, count, notes, blob } = makeClip(example);
    container.querySelector('[role=status]').textContent = '';
    const symbols = pathKeys || (single ? [button] : (phrase ? button : container).querySelectorAll('.sequence span, [data-swara], .rhythm button'));
    // Use the same rests as the audio, without consuming a written swara.
    let next = 0;
    const steps = notes ? notes.map(note => note === null ? null : symbols[next++]) : symbols;
    player.onerror = failed;
    player.onended = player.onpause = () => {
      if (playback === session) stopAudio();
    };
    player.src = URL.createObjectURL(blob);
    if (example.beats) {
      // The playhead and highlights share the same clock even when the tempo changes.
      player.preservesPitch = true;
      player.defaultPlaybackRate = player.playbackRate = container.querySelector('input').valueAsNumber / example.baseTempo;
    }
    if (individual) button.setAttribute('aria-pressed', 'true');
    else {
      button.textContent = 'Stop';
      button.classList.add('playing');
    }
    await player.play();

    let active;
    let activeStroke;
    function highlight() {
      if (playback !== session) return;
      const position = player.currentTime / interval;
      // Only wrap between taal cycles, never at the end of the clip.
      if (position >= count) return;
      const index = Math.floor(position) % steps.length;
      const step = steps[example.maatra ?? index];
      if (step !== active) {
        active?.classList.remove('active');
        step?.classList.add('active');
        active = step;
      }
      const beat = example.beats && step.querySelector('b');
      if (beat) {
        const stroke = beat.children[Math.floor((position % 1) * beat.children.length)];
        if (stroke !== activeStroke) {
          activeStroke?.classList.remove('active');
          stroke.classList.add('active');
          activeStroke = stroke;
        }
      }
      session.frame = requestAnimationFrame(highlight);
    }
    highlight();
  } catch {
    failed();
  }
}

const komalDegrees = [1, 3, 8, 10];

function swaraSymbol(note) {
  const degree = (note + 12) % 12;
  const lowerCase = degree === 5 || komalDegrees.includes(degree);
  const name = lowerCase ? names[degree].toLowerCase() : names[degree];
  if (note >= 24) return `<span class="double-octave">${name}</span>`;
  const dot = note < 0 ? '\u0323' : note >= 12 ? '\u0307' : '';
  return `<span>${(name[0] + dot + name.slice(1)).normalize('NFC')}</span>`;
}

function swaraLabel(note) {
  const degree = (note + 12) % 12;
  const octave = note >= 24 ? 'Two octaves above ' : note < 0 ? 'Lower ' : note >= 12 ? 'Upper ' : '';
  const variant = komalDegrees.includes(degree) ? 'Komal ' : degree === 6 ? 'Tivra ' : degree === 5 ? 'Shuddha ' : '';
  return octave + variant + names[degree];
}

function setupLaya(container) {
  container.className = 'demo';
  container.innerHTML = `
    <p class="listening-prompt" id="laya-hint" style="text-align: center">Move slider to adjust laya.</p>
    <button type="button">Play Laya</button>
    <label class="tempo">Slower
      <input type="range" min="0" max="1200" aria-label="Laya speed" aria-describedby="laya-hint">
      Faster
    </label>
    <output aria-live="polite"></output>
    <div role="status"></div>`;
  const slider = container.querySelector('input');
  const button = container.querySelector('button');
  const indicator = container.querySelector('output');
  const status = container.querySelector('[role=status]');
  let clock, timer, nextBeat;
  // Each laya occupies an equal stretch of the slider with its own logarithmic scale.
  const bands = [
    { name: 'Vilambit', min: 16, max: 80 },
    { name: 'Madhya', min: 81, max: 150 },
    { name: 'Drut', min: 151, max: 240 }
  ];
  const width = slider.max / bands.length;
  const initialBpm = location.hash === '#vilambit' ? examples.cycle.baseTempo
    : location.hash === '#drut' ? examples.teentaal.baseTempo : 96;
  const initialIndex = bands.findIndex(band => initialBpm <= band.max);
  const initial = bands[initialIndex];
  const fraction = Math.log(initialBpm / initial.min) / Math.log(initial.max / initial.min);
  slider.value = Math.round(width * (initialIndex + fraction));
  let period;

  slider.oninput = () => {
    const position = slider.valueAsNumber / width;
    const index = Math.min(Math.floor(position), bands.length - 1);
    const { name, min, max } = bands[index];
    const speed = Math.round(min * (max / min) ** (position - index));
    if (indicator.value !== name) indicator.value = name;
    slider.setAttribute('aria-valuetext', name);
    // Preserve progress through the beat while the slider moves.
    const newPeriod = 60 / speed;
    if (clock) {
      const now = clock.currentTime;
      const lastBeat = nextBeat - period;
      nextBeat = lastBeat > now ? lastBeat + newPeriod : now + (nextBeat - now) * newPeriod / period;
    }
    period = newPeriod;
  };
  slider.oninput();

  function schedule() {
    const now = clock.currentTime;
    if (nextBeat > now + .06) return;
    const start = Math.max(now, nextBeat);
    const tone = clock.createOscillator();
    const envelope = clock.createGain();
    tone.frequency.value = 2 * saHz;
    envelope.gain.setValueAtTime(0, start);
    envelope.gain.linearRampToValueAtTime(.45, start + .003);
    envelope.gain.exponentialRampToValueAtTime(.0001, start + .18);
    tone.connect(envelope).connect(clock.destination);
    tone.start(start);
    tone.stop(start + .19);
    nextBeat = start + period;
  }

  function stopPulse() {
    clearInterval(timer);
    clock?.close();
    clock = null;
  }
  button.onclick = async () => {
    const stopping = playback?.button === button;
    stopAudio();
    if (stopping) return;
    const session = { container, button, label: button.textContent, stopPulse };
    playback = session;
    status.textContent = '';
    button.textContent = 'Stop';
    button.classList.add('playing');
    try {
      clock = new AudioContext();
      await clock.resume();
      if (playback !== session) return;
      nextBeat = clock.currentTime;
      schedule();
      timer = setInterval(schedule, 25);
    } catch {
      if (playback !== session) return;
      stopAudio();
      status.textContent = 'Audio unavailable. Please try again.';
    }
  };
}

function setupDemo(container) {
  if (container.dataset.demo === 'laya') return setupLaya(container);
  const example = examples[container.dataset.demo];
  const status = '<div role="status"></div>';
  const scale = container.closest('.scales');
  if (scale || example.interactive) {
    container.className = 'demo';
    const keys = example.notes.map(note => {
      const label = swaraLabel(note);
      return `<button type="button" data-swara="${note}" aria-label="${label}">${swaraSymbol(note)}</button>`;
    });
    const prompt = scale ? '' : '<p class="listening-prompt">Tap a swara to hear it.</p>';
    container.innerHTML = `${prompt}<div class="swara-keys" role="group" aria-label="${example.label}">${keys.join('')}</div>
      <button type="button" class="play-all">Play ${example.label}</button>${status}`;
    for (const key of container.querySelectorAll('[data-swara]')) {
      key.onclick = () => play(container, { notes: [Number(key.dataset.swara)] }, key);
    }
    const all = container.querySelector('.play-all');
    const articleScale = container.closest('#reader') && location.hash === '#bhimpalasi' && ['up', 'down'].includes(container.dataset.demo);
    if (articleScale || (location.hash === '#swara' && container.dataset.demo === 'swaras')) {
      all.remove();
      return;
    }
    all.onclick = () => play(container, example, all);
    return;
  }
  if (example.phrases) {
    container.className = 'demo';
    const keys = example.phrases.map((group, i) =>
      `<button type="button" data-phrase="${i}" aria-label="Play phrase ${i + 1}: ${group.map(swaraLabel).join(' ')}">
        ${group.map(swaraSymbol).join(' ')}
      </button>`);
    container.insertAdjacentHTML('beforeend', `
      <p class="listening-prompt">Tap a phrase to hear it.</p>
      <div class="sequence phrase-keys" role="group" aria-label="${example.label}">${keys.join('')}</div>
      <button type="button" class="play-all">Play all ${keys.length} phrases</button>${status}`);
    for (const key of container.querySelectorAll('[data-phrase]')) {
      key.onclick = () => play(container, { notes: example.phrases[key.dataset.phrase] }, key);
    }
    const all = container.querySelector('.play-all');
    all.onclick = () => play(container, example, all);
    return;
  }
  let sequence;
  if (example.notes) {
    sequence = example.notes.map(swaraSymbol).join('');
  } else {
    const groupSize = example.beats.length / example.gestures.length;
    sequence = example.gestures.map((gesture, i) => {
      const start = i * groupSize;
      const beats = example.beats.slice(start, start + groupSize).map((strokes, j) =>
        `<button type="button" data-maatra="${start + j}" aria-label="Play maatra ${start + j + 1}, ${j === 0 ? gesture + ', ' : ''}${strokes.join(' ')}">${start + j + 1} <b>${strokes.map(bol => `<i>${bol}</i>`).join('')}</b></button>`).join('');
      return `<div><small aria-hidden="true">${gesture}</small>${beats}</div>`;
    }).join('');
  }
  container.className = 'demo';
  container.insertAdjacentHTML('beforeend', `<button type="button">Play ${example.label}</button>
    <div class="sequence ${example.gestures ? 'rhythm' : ''}">${sequence}</div>${status}`);
  if (example.beats) {
    const rhythm = container.querySelector('.rhythm');
    container.prepend(rhythm);
    rhythm.insertAdjacentHTML('afterend', '<p class="listening-prompt">Try clapping and waving along with the taal.</p>');
    container.querySelector('[role=status]').insertAdjacentHTML('beforebegin', `
      <label class="tempo">Slower
        <input type="range" min="${example.minTempo}" max="${example.maxTempo}" step="1" value="${example.tempo ?? example.baseTempo}" aria-label="${example.name} tempo">
        Faster
      </label>`);
    for (const key of container.querySelectorAll('[data-maatra]')) {
      const maatra = Number(key.dataset.maatra);
      key.onclick = () => play(container, { ...example, beats: [example.beats[maatra]], maatra }, key);
    }
    const slider = container.querySelector('input');
    slider.oninput = () => {
      example.tempo = slider.valueAsNumber;
      if (playback?.container === container) {
        playback.player.playbackRate = example.tempo / example.baseTempo;
      }
    };
  }
  const button = container.querySelector(':scope > button');
  button.onclick = () => play(container, example, button);
}

function setupMountain(container) {
  const up = examples.up.notes;
  const down = examples.down.notes;
  const notes = [...up, ...down.slice(1)];
  const summit = up.length - 1;
  // Rows are swaras, so skipping Re and Dha leaves their levels empty on ascent.
  const levels = [...down, up[0]];
  const group = container.querySelector('.swara-keys');
  levels.forEach((note, row) => {
    if (up.includes(note)) return;
    const gap = document.createElement('span');
    gap.className = 'skipped';
    gap.setAttribute('aria-hidden', 'true');
    gap.style.setProperty('--level', row);
    gap.dataset.side = -1;
    group.append(gap);
  });
  const keys = notes.map((note, i) => {
    const row = levels.indexOf(note);
    const key = document.createElement('button');
    key.type = 'button';
    key.dataset.swara = note;
    key.style.setProperty('--level', row);
    key.dataset.side = Math.sign(i - summit);
    key.setAttribute('aria-label', swaraLabel(note));
    key.innerHTML = swaraSymbol(note);
    key.onclick = () => play(container, { notes: [note] }, key);
    group.append(key);
    return key;
  });
  // Keep the two ni circles apart on phones. Shorten the first vertical
  // step to compensate, so every diagonal step has the same length.
  const layout = () => {
    const { width, height } = group.getBoundingClientRect();
    if (!width) return;
    const rows = levels.length - 1;
    const rise = height / rows;
    const first = Math.max(width / (2 * rows), keys[summit].getBoundingClientRect().width * .62);
    const run = (width / 2 - first) / (rows - 1);
    const firstRise = Math.sqrt(rise ** 2 + run ** 2 - first ** 2);
    for (const item of group.children) {
      const row = Number(item.style.getPropertyValue('--level'));
      const offset = row ? first + (row - 1) * run : 0;
      item.style.left = (width / 2 + item.dataset.side * offset) + 'px';
      item.style.top = (row ? firstRise + (row - 1) * rise : 0) + 'px';
    }
  };
  layout();
  new ResizeObserver(layout).observe(group);
  for (const button of container.querySelectorAll('[data-path]')) {
    const path = button.dataset.path;
    const sequence = path === 'up' ? keys.slice(0, summit + 1)
      : path === 'down' ? keys.slice(summit) : keys;
    const example = path === 'all' ? { notes } : examples[path];
    button.onclick = () => play(container, example, button, sequence);
  }
}

const listen = document.querySelector('#listen');
setupMountain(listen.querySelector('.mountain'));
listen.querySelectorAll('[data-demo]').forEach(setupDemo);
// Keep the companion usable even when the browser blocks session storage.
function readPreference(key) {
  try { return sessionStorage.getItem('garden:' + key); }
  catch { return null; }
}

function savePreference(key, value) {
  try { sessionStorage.setItem('garden:' + key, value); }
  catch { /* The current selection still works for this page. */ }
}

const phraseSection = listen.querySelector('details');
phraseSection.open = readPreference('phrases') === 'open';
phraseSection.addEventListener('toggle', event => {
  savePreference('phrases', phraseSection.open ? 'open' : 'closed');
  if (!event.target.open && event.target.contains(playback?.container)) stopAudio();
});

const indexLabels = {
  bhimpalasi: 'Bhimpalasi',
  vilambit: 'Vilambit',
  drut: 'Drut',
  'vilambit-bandish': 'Vilambit Bandish',
  'drut-bandish': 'Drut Bandish'
};

function indexLinks(key) {
  return `<a href="#${key}">${indexLabels[key] ?? guides[key].title}</a>`;
}

function indexSections(groups) {
  return groups.map(([heading, keys, more]) =>
    `<section><h3>${heading}</h3>
      <div>${keys.map(indexLinks).join('')}</div>
      ${more ? `<a class="dive-link" href="#${more}">${guides[more].title} <span aria-hidden="true">→</span></a>` : ''}
    </section>`
  ).join('');
}

guides['dive-deep'] = {
  title: 'Dive Deep', category: 'Explore',
  body: `<nav class="index deep-index" aria-label="Musical topics">${indexSections(deepGroups)}</nav>`,
  related: []
};

document.querySelector('#explore .index').innerHTML = indexSections(guideGroups)
  + '<section><h3><a class="dive-link" href="#listening">Recommended Listening <span aria-hidden="true">→</span></a></h3></section>';

// One selector controls every stanza of its bandish. Wider layouts show all three.
for (const movement of document.querySelectorAll('.movement')) {
  const lyrics = movement.querySelector('.lyrics');
  if (!lyrics) continue;
  const options = document.createElement('div');
  options.className = 'lyric-options';
  options.setAttribute('role', 'group');
  options.setAttribute('aria-label', movement.querySelector('h3').textContent + ' lyrics');
  const preference = 'lyrics:' + movement.id;
  const blocks = movement.querySelectorAll('.lyrics-block');
  function select(version) {
    for (const block of blocks) block.classList.toggle('selected', block.classList.contains(version));
    for (const button of options.children) button.setAttribute('aria-pressed', button.dataset.version === version);
  }
  for (const [version, label] of Object.entries({ devanagari: 'Hindi', transliteration: 'Romanised', translation: 'English' })) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.dataset.version = version;
    button.onclick = () => {
      select(version);
      savePreference(preference, version);
    };
    options.append(button);
  }
  const saved = readPreference(preference);
  select(['devanagari', 'translation'].includes(saved) ? saved : 'transliteration');
  lyrics.before(options);
}

// Match each verse to the romanised text after wrapping and font loading.
function fitLyrics(verse) {
  const reference = verse.querySelector('.transliteration p');
  const height = reference.getBoundingClientRect().height;
  if (!height) return;
  for (const text of verse.querySelectorAll('.devanagari p, .translation p')) {
    text.style.removeProperty('font-size');
    text.style.removeProperty('line-height');
    const minimum = text.closest('.translation') ? 1.32 : 1.48;
    const initial = parseFloat(getComputedStyle(text).fontSize);
    const floor = Math.min(initial, Math.max(14, initial - 2));
    // Respect larger user text settings. The shared grid can grow if necessary.
    for (let size = initial; ; size = Math.max(floor, size - .5)) {
      text.style.fontSize = size + 'px';
      text.style.lineHeight = minimum;
      const lines = Math.round(text.getBoundingClientRect().height / (size * minimum));
      const leading = height / lines;
      if (leading >= size * minimum || size <= floor) {
        text.style.lineHeight = Math.max(minimum, leading / size);
        break;
      }
    }
  }
}
const lyricResize = new ResizeObserver(entries => {
  for (const entry of entries) fitLyrics(entry.target.closest('.lyrics'));
});
document.querySelectorAll('.transliteration p').forEach(p => lyricResize.observe(p));
document.fonts.ready.then(() => document.querySelectorAll('.lyrics').forEach(fitLyrics));

const chapters = document.querySelector('.chapters');
const links = [...chapters.querySelectorAll('a')];
const destinations = links.map(link => document.querySelector(link.hash));
function markChapter() {
  const edge = chapters.offsetHeight + 20;
  const active = destinations.findLastIndex(section => section.getBoundingClientRect().top <= edge);
  const current = links[Math.max(0, active)];
  if (current.hasAttribute('aria-current')) return;
  chapters.querySelector('[aria-current]')?.removeAttribute('aria-current');
  current.setAttribute('aria-current', 'location');
}
window.addEventListener('scroll', markChapter, { passive: true });
window.addEventListener('resize', markChapter);
markChapter();

const closeButton = document.querySelector('#close');
const toTop = document.querySelector('#to-top');

const main = document.querySelector('main');

function readingArea() {
  if (panel.open) return reader;
  return document.scrollingElement;
}

function updateReadingProgress() {
  const area = readingArea();
  const distance = area.scrollHeight - area.clientHeight;
  const progress = distance > 0 ? Math.min(1, Math.max(0, area.scrollTop / distance)) : 0;
  const indicator = panel.open ? toTop : chapters;
  indicator.style.setProperty('--progress', progress);
  toTop.hidden = panel.open
    ? distance < area.clientHeight / 2 || area.scrollTop < 48
    : area.scrollTop < area.clientHeight / 2;
}

toTop.onclick = () => {
  const area = readingArea();
  const heading = area.querySelector('h1, h2');
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  area.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
};
for (const target of [window, reader]) {
  target.addEventListener('scroll', updateReadingProgress, { passive: true });
}
window.addEventListener('resize', updateReadingProgress);
window.addEventListener('pageshow', updateReadingProgress);
// Expanding phrases or switching lyrics can change the page height without a scroll.
const readingResize = new ResizeObserver(updateReadingProgress);
readingResize.observe(main);
readingResize.observe(reader);

// Each article has its own history entry. Close returns to the original programme entry.
let opener;
const positions = new Map();
let currentKey;

// Keep positions per visit so a newly opened article always starts at the top.
function saveReadingPosition() {
  if (!currentKey || !panel.open) return;
  const position = { top: reader.scrollTop };
  const sections = reader.querySelectorAll('.recording-section');
  if (sections.length) position.expanded = Array.from(sections, section => section.open);
  positions.set(currentKey, position);
  try {
    sessionStorage.setItem('garden:scroll:' + currentKey, JSON.stringify(position));
  } catch {
    // The in-memory position still works when tab storage is unavailable.
  }
}

function readingPosition() {
  if (!currentKey) return null;
  if (positions.has(currentKey)) return positions.get(currentKey);
  try {
    const saved = JSON.parse(sessionStorage.getItem('garden:scroll:' + currentKey));
    return typeof saved === 'number' ? { top: saved } : saved;
  } catch {
    return null;
  }
}

function render() {
  stopAudio();
  saveReadingPosition();
  const id = location.hash.slice(1);
  const state = history.state;
  currentKey = state?.guideKey;
  if (!Object.hasOwn(guides, id)) {
    panel.close();
    main.append(toTop);
    updateReadingProgress();
    opener?.focus({ preventScroll: true });
    opener = null;
    return;
  }
  const guide = guides[id];
  back.hidden = !(state?.depth > 1);
  document.querySelector('#category').textContent = guide.category;
  const footer = guide.related.length ? `<footer><h3>Explore further</h3>${guide.related.map(key =>
      `<a href="#${key}">${guides[key].title} ›</a>`).join('')}</footer>` : '';
  reader.innerHTML = `<h2 id="topic" tabindex="-1">${guide.title}</h2>${guide.body}${footer}`;
  const position = readingPosition();
  // Restore expanded sections before applying the saved scroll offset.
  reader.querySelectorAll('.recording-section').forEach((section, index) => {
    section.open = position?.expanded?.[index] ?? section.open;
    section.addEventListener('toggle', updateReadingProgress);
  });
  reader.querySelectorAll('[data-demo]').forEach(setupDemo);
  panel.append(toTop);
  if (!panel.open) panel.showModal();
  reader.querySelector('h2').focus({ preventScroll: true });
  reader.scrollTop = position?.top ?? 0;
  updateReadingProgress();
}

function closeGuide() {
  if (history.state?.depth) history.go(-history.state.depth);
  else {
    history.replaceState(null, '', location.pathname + location.search);
    render();
  }
}
document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  if (link.target) stopAudio();
  if (!Object.hasOwn(guides, link.hash.slice(1))) return;
  event.preventDefault();
  if (!panel.open) opener = link;
  history.pushState({ depth: (history.state?.depth || 0) + 1, guideKey: Date.now() }, '', link.hash);
  render();
});
back.onclick = () => history.back();
closeButton.onclick = closeGuide;
panel.oncancel = event => { event.preventDefault(); closeGuide(); };
panel.onclick = event => { if (event.target === panel) closeGuide(); };
window.addEventListener('popstate', render);
function suspendReader() {
  saveReadingPosition();
  stopAudio();
}
document.addEventListener('visibilitychange', () => { if (document.hidden) suspendReader(); });
window.addEventListener('pagehide', suspendReader);
if (Object.hasOwn(guides, location.hash.slice(1)) && !history.state?.depth) {
  const hash = location.hash;
  history.replaceState(null, '', location.pathname + location.search);
  history.pushState({ depth: 1, guideKey: Date.now() }, '', hash);
}
render();

// Only the header handles swipe dismissal so scrolling the article stays native.
const handle = panel.querySelector('header');
let touchStart;
handle.onpointerdown = event => {
  if (event.pointerType !== 'touch' || event.target.closest('button') || innerWidth >= 680) return;
  handle.setPointerCapture(event.pointerId);
  touchStart = event.clientY;
};
handle.onpointerup = event => {
  if (event.clientY - touchStart > 60) closeGuide();
  touchStart = undefined;
};
handle.onpointercancel = () => { touchStart = undefined; };
