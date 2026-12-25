// Each inner array fills one beat. The same strokes drive the labels and audio.
const ektaalBeats = [
  ['Dhin'], ['Dhin'], ['Dha', 'Ge'], ['Ti', 'Ra', 'Ki', 'Ṭa'],
  ['Tu'], ['Na'], ['Kat'], ['Ta'],
  ['Dha', 'Ge'], ['Ti', 'Ra', 'Ki', 'Ṭa'], ['Dhin'], ['Na']
];
const teentaalBeats = [
  ['Dha'], ['Dhin'], ['Dhin'], ['Dha'],
  ['Dha'], ['Dhin'], ['Dhin'], ['Dha'],
  ['Dha'], ['Tin'], ['Tin'], ['Ta'],
  ['Ta'], ['Dhin'], ['Dhin'], ['Dha']
];

// The numbers in the melody examples are semitones from Sa.
const guides = {
  bhimpalasi: {
    title: 'Raag Bhimpalasi', category: 'Melody',
    body: `
      <p>Bhimpalasi is a <a href="#raag">raag</a> that belongs to the <a href="#thaat">Kaafi Thaat</a>. It is typically performed in the late afternoon or early evening.</p>

      <p>Sa is the home <a href="#swara">swara</a>. The Aaroha (ascent) skips Re and Dha. All swaras are present in the Avaroha (descent).</p>
      <p><small>These simple sounds outline the swaras of Bhimpalasi. Listen for how the performers slide and bend between them.</small></p>
      <p class="listening-prompt">Tap a <a href="#swara">swara</a> to hear it.</p>
      <div class="scales">
        <div>
          <small>Aaroha (ascent)</small>
          <div data-demo="up"></div>
        </div>
        <div>
          <small>Avaroha (descent)</small>
          <div data-demo="down"></div>
        </div>
      </div>
      <div class="notation"><a href="#swara">Why are some swaras in lowercase?</a></div>
      <div data-demo="phrase">
        <h3>The Language of Bhimpalasi</h3>
      </div>
      <h3>Further Listening</h3>
      <a href="https://www.youtube.com/watch?v=XcjpdHfFOjw" target="_blank" rel="noopener">Shri Omkarnath Havaldar teaches Raag Bhimpalasi (vocal) · YouTube</a>
      <a href="https://www.youtube.com/watch?v=zzKtwjVY1ZA" target="_blank" rel="noopener">Pandit Ravi Shankar plays Raag Bhimpalasi (sitar) · YouTube</a>`,
    related: ['raag', 'thaat', 'swara', 'aalaap', 'jod', 'omkarnath', 'ektaal', 'listening']
  },
  ektaal: {
    title: 'Ektaal', category: 'Rhythm',
    body: `
      <p>Ektaal is a <a href="#taal">taal</a> consisting of twelve maatras (beats). Each maatra can be subdivided into smaller units.</p>
      <p>It can be recognised by the following characteristic pattern of <a href="#tabla">bols</a> (percussive syllables).</p>
      <p class="listening-prompt">Tap a maatra to hear it.</p>
      <div data-demo="cycle"></div>
      <p><small>These simple sounds illustrate the rhythmic pattern. Listen for the much greater variety of sounds produced by the tabla in performance.<br><strong>Guide to Listening:</strong> Listen for the four strokes in TiRaKiṬa.</small></p>`,
    related: ['taal', 'teentaal', 'tabla', 'naman', 'bandish', 'laya', 'bhimpalasi']
  },
  anirudh: {
    title: 'Anirudh Venkatesh', category: 'Cello',
    body: `
      <p>Anirudh is a Bengaluru-based music practitioner, composer and teacher.</p>
      <p>After leaving his job at Flipkart to pursue music, Anirudh spent three years at a <a href="#lineage">gurukul</a>, and now learns <a href="#hindustani-classical-music">Hindustani classical music</a> from <a href="#omkarnath">Shri Omkarnath Havaldar</a>.</p>
      <p>He teaches voice, instruments, <a href="#taal">rhythm</a> and <a href="#bandish">composition</a>, and shares musical experiments under the name <a href="https://trianglehead.in/" target="_blank" rel="noopener">Trianglehead</a>.</p>
      <a href="https://www.youtube.com/@trianglehead" target="_blank" rel="noopener">Watch Trianglehead on YouTube</a>
      <a href="https://soundinsight.substack.com/" target="_blank" rel="noopener">Read Anirudh’s essays in Sound Insight</a>
      <a href="https://www.instagram.com/a.trianglehead?evlk=MWVnaTZ3Znl5MGw1cA%3D%3D&amp;utm_source=qr" target="_blank" rel="noopener">Find Anirudh on Instagram</a>
      <a href="https://trianglehead.in/bio" target="_blank" rel="noopener">Read his full bio</a>`,
    related: ['cello', 'omkarnath', 'akhilesh', 'naman', 'pranav', 'bhimpalasi', 'ektaal', 'hindustani-classical-music']
  }
};

const bhimpalasiSwaras = [0, 2, 3, 5, 7, 9, 10];
const examples = {
  twelveSwaras: { label: 'all twelve swaras', notes: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11] },
  swaras: { label: 'all seven swaras', notes: bhimpalasiSwaras, interactive: true },
  threeOctaves: {
    label: 'all swaras',
    notes: [-12, 0, 12].flatMap(offset => bhimpalasiSwaras.map(note => note + offset)).concat(24)
  },
  up: { label: 'Aaroha', notes: [-2, 0, 3, 5, 7, 10, 12] },
  down: { label: 'Avaroha', notes: [12, 10, 9, 7, 5, 3, 2, 0] },
  phrase: {
    label: 'The Language of Bhimpalasi',
    phrases: [
      [-2, 0],
      [-5, -2, 0, 3, 5],
      [3, 5, 7, 10, 9, 7],
      [5, 7, 3],
      [2, -2, 0, 5],
      [7, 3, 5, 7, 10],
      [10, 12, 15, 14, 12],
      [12, 14, 10, 9, 7],
      [7, 10, 12],
      [12, 10, 9, 7],
      [7, 9, 5, 7, 3, 5],
      [5, 3, 2, 0]
    ]
  },
  cycle: { name: 'Ektaal', minTempo: 16, maxTempo: 23, baseTempo: 20, label: 'two cycles of Ektaal', gestures: ['Clap', 'Wave', 'Clap', 'Wave', 'Clap', 'Clap'], beats: ektaalBeats },
  teentaal: { name: 'Teentaal', minTempo: 160, maxTempo: 180, baseTempo: 170, label: 'two cycles of Teentaal', gestures: ['Clap', 'Clap', 'Wave', 'Clap'], beats: teentaalBeats }
};

// Short programme notes for the first pass through the listening guides.
function note(title, category, text, related, demo) {
  // One newline breaks a line. A blank line starts a new paragraph.
  const body = text.trim()
    .replace(/\r\n?/g, '\n')
    .split(/\n(?:[ \t]*\n)+/)
    .map(paragraph => `<p>${paragraph.trim().replaceAll('\n', '<br>')}</p>`)
    .join('\n');
  let player = demo ? `<div data-demo="${demo}"></div>` : '';
  if (demo === 'swaras') {
    player = `<div class="scales">
      <p class="listening-prompt">Tap a swara to hear it.</p>
      ${player}
    </div>`;
  }
  return { title, category, body: body + player, related };
}

Object.assign(guides, {
  'hindustani-classical-music': note('Hindustani Classical Music', 'Introduction',
    `Hindustani classical music is an evolving musical tradition of the Indian subcontinent, tracing its roots back thousands of years.

    At its core, it lays out an <a href="#improvisation">improvisational</a> framework based on two fundamental pillars: <a href="#raag">raag</a> and <a href="#taal">taal</a>. The raag is a melodic framework while the taal is a rhythmic framework.

    Practitioners learn by listening to and being instructed by their teachers, traditionally in the <a href="#lineage">guru-shishya parampara</a>.

    Learning through <a href="#improvisation">improvisation</a> forms a major part of a seeker’s musical journey, in addition to learning from the wider student community.

    In this concert, the musicians explore a raag called <a href="#bhimpalasi">Bhimpalasi</a> and two taals - <a href="#ektaal">Ektaal</a> and <a href="#teentaal">Teentaal</a>.`,
    ['raag', 'taal', 'improvisation', 'lineage', 'bhimpalasi', 'bandish', 'listening']),
  raag: note('Raag', 'Melody',
    `A raag is the expression of emotion through melody.

    It uses five or more of the basic seven <a href="#swara">swaras</a>: Sa, Re, Ga, Ma, Pa, Dha, and Ni. Sa is the home swara, serving as a resting place in almost every raag.

    A raag's identity is established in the mind of the listener by exploring the characteristic relationships among the raag's <a href="#swara">swaras</a>. The raag's identity is the bridge that connects the artist and the listener, allowing them to share a musical experience.

    In this concert, the artists explore <a href="#bhimpalasi">Raag Bhimpalasi</a>.`,
    ['bhimpalasi', 'swara', 'thaat', 'aalaap', 'bandish', 'improvisation']),
  swara: {
    title: 'Swara', category: 'Melody',
    body: `
      <p>A swara is an inherently appealing, resonant utterance. The seven basic swara names are Sa, Re, Ga, Ma, Pa, Dha and Ni. Some swaras have multiple variants.</p>
      <p><strong>Why are some swaras written in lowercase and others in uppercase?</strong></p>
      <p>Including all basic variants, there are twelve swaras.</p>
      <div class="scales">
        <p class="listening-prompt">Tap a swara to hear it.</p>
        <div data-demo="twelveSwaras"></div>
      </div>
      <p>Wherever a swara has two variants, the lower one is represented by a lowercase letter and the higher one by an uppercase letter.</p>
      <p><strong>Bhimpalasi’s swaras</strong></p>
      <p>Here are the swara variants used in <a href="#bhimpalasi">Raag Bhimpalasi</a>.</p>
      <div class="scales">
        <p class="listening-prompt">Tap a swara to hear it.</p>
        <div data-demo="swaras"></div>
      </div>
      <p><strong>What do the dots above and below swaras mean?</strong></p>
      <p>The above sequence can be repeated in both higher and lower directions.</p>
      <div class="scales">
        <p class="listening-prompt">Tap a swara to hear it.</p>
        <div data-demo="threeOctaves"></div>
      </div>
      <p>A dot above a swara indicates a higher version of the swara (Ṡa). A dot below indicates the lower version (ṇi).</p>`,
    related: ['bhimpalasi', 'raag', 'thaat', 'samvaad', 'tanpura']
  },
  samvaad: note('Samvaad', 'Melody',
    `Samvaad, which means “to speak in unison” or “to converse,” occurs when a <a href="#swara">swara</a> is precisely in tune with the <a href="#tanpura">tanpura</a>.

    It is generally perceived as the practitioner’s swara uniting with the sound of the tanpura to create a larger musical whole.`,
    ['swara', 'tanpura', 'raag', 'nada-yoga']),
  thaat: note('Thaat', 'Melody',
    `A thaat is a way of grouping <a href="#raag">raags</a> by the <a href="#swara">swaras</a> they use. Two raags can belong to the same thaat and still sound quite different.

    In <a href="#hindustani-classical-music">Hindustani classical music</a>, there are ten thaats. Each raag belongs to one thaat.

    Here are the seven swaras of the Kaafi Thaat, which is the parent thaat of <a href="#bhimpalasi">Raag Bhimpalasi</a>.`,
    ['raag', 'bhimpalasi'], 'swaras'),
  taal: note('Taal', 'Rhythm',
    `A taal is an expression of time through cyclic action.

    The two primary actions used to express a taal are the hand-clap (taali) and the hand-wave (khaali). The duration between any two actions can be divided into beats called maatras.

    When a taal is performed on a percussive instrument such as the <a href="#tabla">tabla</a>, it can be recognised by its characteristic sequence of percussive sounds (ṭheka). These sounds have oral analogues such as Dha, Dhin, Kat, Ta, Na, Ge, etc.

    The first maatra of a taal is called the sam, and is the home maatra of the taal. While <a href="#improvisation">improvising</a> within a taal, a practitioner aims to return to the sam using the primary refrain (mukhda) of the <a href="#bandish">composition</a>.

    In this concert, the artists explore two taals: <a href="#ektaal">Ektaal</a> and <a href="#teentaal">Teentaal</a>.`,
    ['laya', 'ektaal', 'teentaal', 'tabla', 'bandish', 'improvisation']),
  teentaal: {
    title: 'Teentaal', category: 'Rhythm',
    body: `
      <p>Teentaal is a <a href="#taal">taal</a> consisting of sixteen maatras (beats), arranged in four groups of four. Each maatra can be subdivided into smaller units.</p>
      <p>It can be recognised by the following characteristic pattern of <a href="#tabla">bols</a> (percussive syllables).</p>
      <p class="listening-prompt">Tap a maatra to hear it.</p>
      <div data-demo="teentaal"></div>
      <p><small>These simple sounds illustrate the rhythmic pattern. Listen for the much greater variety of sounds produced by the tabla in performance.<br><strong>Guide to Listening:</strong> Notice how the sound thins out for part of the second half of the taal.</small></p>`,
    related: ['taal', 'ektaal', 'tabla', 'naman', 'bandish', 'laya', 'bhimpalasi']
  },
  aalaap: note('Aalaap', 'Programme',
    `The aalaap is a slow, meditative exploration of a <a href="#raag">raag</a> at the start of a <a href="#hindustani-classical-music">Hindustani classical</a> performance.

In the absence of any rhythmic pulse or accompaniment, the listener is invited to dwell on the <a href="#swara">swaras</a> of the raag as the aalaap unfolds.`,
    ['bhimpalasi', 'swara', 'tanpura', 'improvisation', 'jod']),
  jod: note('Jod', 'Programme',
    `The jod is the natural extension of the <a href="#aalaap">aalaap</a>, continuing the exploration of the <a href="#raag">raag</a>, but with the addition of a steady rhythmic pulse.

The jod, while still relatively slow, introduces the listener to rhythmic emphasis and phrasing.`,
    ['aalaap', 'bhimpalasi', 'improvisation', 'cello', 'veena', 'bandish']),
  bandish: note('Bandish', 'Programme',
    `Bandish, meaning “binding together”, refers to a melodic composition in <a href="#hindustani-classical-music">Hindustani classical music</a>.

Its name derives from the fact that it is a fixed composition set to (bound to) a <a href="#raag">raag</a>, a <a href="#taal">taal</a> and possibly some lines of poetry.`,
    ['laya', 'bhimpalasi', 'ektaal', 'teentaal', 'improvisation']),
  laya: note('Laya', 'Tempo',
    `Laya is the speed of the underlying rhythmic pulse.

A slow laya is called vilambit, a fast one is called drut, while the laya between them is called madhya.

In this concert, Vilambit <a href="#ektaal">Ektaal</a> is Ektaal played at a slow laya, while Drut <a href="#teentaal">Teentaal</a> is nothing but Teentaal played at a fast laya.`,
    ['taal', 'ektaal', 'teentaal', 'bandish'], 'laya'),
  improvisation: note('Improvisation', 'Listening',
    `Spontaneous creation using any and all materials at hand is the basis of improvisation.

    In <a href="#hindustani-classical-music">Hindustani classical music</a>, the <a href="#raag">raag</a> and <a href="#taal">taal</a> provide a framework for improvisation.`,
    ['aalaap', 'jod', 'raag', 'taal', 'bandish']),
  akhilesh: note('Akhilesh Magal', 'Veena',
    `Akhilesh studies the <a href="#veena">veena</a> in the Carnatic tradition under Vidushi Hema Rajaraman and <a href="#hindustani-classical-music">Hindustani classical vocal music</a> under <a href="#omkarnath">Shri Omkarnath Havaldar</a>. His musical interests lie at the confluence of these two traditions, with a particular interest in music as a contemplative practice.

An environmental engineer by training, he is the founder of Climate Dot, a not-for-profit organisation dedicated to addressing climate change. He writes on philosophy and the inner life at <a href="https://www.akhileshmagal.in/" target="_blank" rel="noopener">www.akhileshmagal.in</a>.`,
    ['veena', 'omkarnath', 'anirudh', 'pranav', 'jod']),
  naman: note('Naman Bafna', 'Tabla',
    `Naman Bafna is an electronics engineer and learns <a href="#tabla">tabla</a> from <a href="#kiran">Shri Kiran Yavagal</a>.`,
    ['tabla', 'kiran', 'pranav', 'ektaal', 'teentaal']),
  pranav: note('Pranav Bharadwaj', 'Tanpura',
    `Pranav is an industrial designer who learns <a href="#hindustani-classical-music">Hindustani vocal music</a> from <a href="#omkarnath">Shri Omkarnath Havaldar</a>. He answers yes to the question “How much can you deadlift?” and has mentioned his distaste for overly long lifespans.`,
    ['tanpura', 'omkarnath', 'anirudh', 'akhilesh', 'naman']),
  omkarnath: {
    title: 'Shri Omkarnath Havaldar',
    category: 'Guru',
    body: `
      <p>Shri Omkarnath Havaldar is a <a href="#hindustani-classical-music">Hindustani classical</a> vocalist, composer and teacher.</p>
      <p>He is the founder of the <a href="https://www.instagram.com/omkarnathhavaldar_musicacademy?dmpr=MTdoZ2ZmZXQ0MjduNg==" target="_blank" rel="noopener">Omkarnath Havaldar Music Academy</a> (OHMA), Bengaluru, through which he nurtures the next generation of classical musicians and carries forward the <a href="#lineage">guru-shishya parampara</a>.</p>
      <p>He was initiated into music by his father, <a href="https://en.wikipedia.org/wiki/Nagaraja_Rao_Havaldar" target="_blank" rel="noopener">Pt. Dr. Nagaraj Rao Havaldar</a>. He received further training from <a href="https://en.wikipedia.org/wiki/Madhav_Gudi" target="_blank" rel="noopener">Pt. Madhava Gudi</a> of the Kirana gharana and <a href="https://www.parrikar.org/vpl/catalogue/hindustani/panchakshari-mattigatti/" target="_blank" rel="noopener">Pt. Panchakshari Swami Mattigatti</a> of the Jaipur-Atrauli gharana. He also studied Dhrupad and Khayal under the guidance of <a href="https://www.thehindu.com/entertainment/music/tribute-to-pt-indudhar-nirody-the-quintessential-guru-and-prolific-performer/article71527036.ece" target="_blank" rel="noopener">Pt. Indudhar Nirody</a> of the Agra and Gwalior gharanas.</p>
      <p>A postgraduate in music and a graded artiste of All India Radio and Doordarshan, he is the recipient of several honours, including the Kishora Pratibha Puraskar and the Pandit Mallikarjuna Mansur Youth Award. He is also a designer of Indian musical instruments, including <a href="#tanpura">tanpuras</a> and swarmandals.</p>
      <p>Through concert initiatives taken up by OHMA, such as Aarohi, Swara Prabhat and Swara Saannidhya Sangeeta Mahotsava, Shri Omkarnath Havaldar creates performance opportunities for emerging musicians and presents established artistes.</p>
      <p>Three of the performers in this concert, <a href="#anirudh">Anirudh Venkatesh</a>, <a href="#akhilesh">Akhilesh Magal</a> and <a href="#pranav">Pranav Bharadwaj</a>, are students of Shri Omkarnath Havaldar.</p>
      <a href="https://www.youtube.com/watch?v=XcjpdHfFOjw" target="_blank" rel="noopener">Shri Omkarnath Havaldar teaches Raag Bhimpalasi (vocal) · YouTube</a>
      <a href="https://www.youtube.com/@OmkarnathHavaldar/videos" target="_blank" rel="noopener">Watch Shri Omkarnath Havaldar on YouTube</a>
      <a href="https://www.instagram.com/omkarnathhavaldar_musicacademy?dmpr=MTdoZ2ZmZXQ0MjduNg==" target="_blank" rel="noopener">Find OHMA on Instagram</a>
      <a href="https://www.facebook.com/61575041831083/" target="_blank" rel="noopener">Find OHMA on Facebook</a>`,
    related: ['anirudh', 'akhilesh', 'pranav', 'lineage', 'nada-yoga', 'bhimpalasi']
  },
  kiran: note('Shri Kiran Yavagal', 'Guru',
    `Shri Kiran Yavagal is a <a href="#hindustani-classical-music">Hindustani classical</a> <a href="#tabla">tabla</a> artiste, soloist, accompanist and teacher.

He was initiated into tabla by his father, <a href="https://www.ravindrayavagal.com/pandit-ji_1/biography" target="_blank" rel="noopener">Pt. Ravindra Yavagal</a>, a recipient of the Sangeet Natak Akademi Award. He received further training from Shri Udayraj Karpur, Shri M. Nagesh, <a href="https://www.thehindu.com/arts/Majestically-mellow/article16815534.ece" target="_blank" rel="noopener">Pt. Sheshagiri Hangal</a> and <a href="https://www.yogeshsamsi.com/about" target="_blank" rel="noopener">Pt. Yogesh Samsi</a> of the Punjab gharana.

A postgraduate in tabla, he is an ‘A’ graded artiste of All India Radio and Doordarshan and a recipient of the national scholarship instituted by the Centre for Cultural Resources and Training (CCRT), Government of India.

His musical engagements extend beyond Hindustani classical music to Kathak, Carnatic percussion ensembles and intercultural musical collaborations.

Alongside his performing career, Shri Kiran Yavagal teaches the tabla at Yavagal Academy, Bengaluru, carrying forward his family’s musical legacy and nurturing emerging tabla artistes.

<a href="#naman">Naman Bafna</a>, the tabla artiste in this concert, is a student of Shri Kiran Yavagal.`,
    ['naman', 'tabla', 'lineage']),
  lineage: note('Guru-Shishya Parampara', 'Teachers',
    `The guru-shishya parampara is a long-standing Indian tradition of transmitting knowledge from teacher (guru) to student (shishya) across generations.

In <a href="#hindustani-classical-music">Hindustani classical music</a>, much of the art is transmitted orally. Through repeated listening, imitation and practice, the student gradually imbibes musical nuances that are difficult to communicate through words or notation.

Over time, the student develops an individual musical expression while carrying forward the tradition inherited from the guru.

Traditionally, students lived with their guru in a gurukul, participating in the daily life of the guru and learning from the wider community of students.

A significant part of the learning takes place outside formal instruction, simply by being in the presence of the guru and observing how they engage with music.

<a href="#omkarnath">Shri Omkarnath Havaldar</a>, the teacher of three of this concert’s artists, carries forward the work of his musical ancestors through his academy, <a href="https://www.instagram.com/omkarnathhavaldar_musicacademy?dmpr=MTdoZ2ZmZXQ0MjduNg==" target="_blank" rel="noopener">Omkarnath Havaldar Music Academy</a> (OHMA).

<a href="#kiran">Shri Kiran Yavagal</a>, <a href="#naman">Naman Bafna</a>’s teacher, carries forward his rich musical legacy through his work at Yavagal Academy.`,
    ['omkarnath', 'kiran', 'hindustani-classical-music']),
  cello: note('Cello', 'Instrument',
    `The cello is a four-stringed instrument that is played by drawing a bow across its strings.

It is relatively large in size, and can produce a range of <a href="#swara">swaras</a> that overlaps substantially with that of the human voice.

Traditionally, the left hand’s fingers are used to press the string at various points to create different swaras. Alternatively, the left hand’s fingers can rest against the sides of the strings to aid in creating the expressive slides used in <a href="#hindustani-classical-music">Hindustani classical music</a>.`,
    ['anirudh', 'veena', 'aalaap', 'jod', 'swara']),
  veena: note('Veena', 'Instrument',
    `The veena is a class of ancient Indian stringed instruments.

The Saraswati veena, a South Indian variety of veena, has four main playing strings and three subsidiary strings across its long, hollow neck that ends in a round base.

The four main strings are plucked with plectrums worn on the index and middle fingers of the right hand, while the other three strings are played with the little or ring fingers.

While the Saraswati veena is played chiefly in a South Indian classical style, this concert features it in a <a href="#hindustani-classical-music">Hindustani classical</a> context.`,
    ['akhilesh', 'cello', 'tabla', 'jod']),
  tabla: note('Tabla', 'Instrument',
    `The tabla is a pair of hand drums differing in size and shape.

The smaller drum, called the daayaan (or confusingly enough, the tabla), creates sounds with more treble and tonality. The bigger drum, called the baayaan or daggaa, creates sounds richer in bass.

By using the fingers and palms of both hands in complex ways, a tabla player can create a wide variety of sounds, each of which has an equivalent pronounceable syllable known as bol.

The tabla is the primary percussion instrument in <a href="#hindustani-classical-music">Hindustani classical music</a>.`,
    ['naman', 'taal', 'ektaal', 'teentaal']),
  tanpura: note('Tanpura', 'Instrument',
    `The tanpura (or tambura) is a four-stringed instrument played by plucking its strings with one’s fingers.

The special construction of the tanpura allows it to create a complex sonic soundscape that acts as the backdrop for a <a href="#hindustani-classical-music">Hindustani classical music</a> performance.

The tuning and playing of a tanpura require a high degree of skill, with the smallest imprecision leading to a harsh, dissonant sound.

The practitioner aims to be in <a href="#samvaad">samvaad</a> with the tanpura in the course of exploring a <a href="#raag">raag</a>.`,
    ['pranav', 'samvaad', 'swara', 'raag', 'nada-yoga', 'omkarnath', 'bhimpalasi']),
  bhakti: note('Bhakti', 'Poetry',
    `Bhakti is a Sanskrit word meaning devotion. In the Indian musical tradition, bhakti is often depicted as a personal relationship between the devotee and the divine.

In the <a href="#vilambit">vilambit</a> <a href="#bandish">bandish</a> presented at this concert, the sound of Krishna’s flute draws the devotee away from the concerns of everyday life.`,
    ['bandish', 'nada-yoga']),
  'nada-yoga': note('Naada Yoga', 'Poetry',
    `Naada Yoga is a meditative practice in which sound is used as a means of turning one's attention inwards.

Aahata Naada is audible sound produced by physical vibration. Anaahata Naada, meaning “unstruck sound”, is the inner sound perceived in deep meditation.

In the <a href="#drut">drut</a> <a href="#bandish">bandish</a>, the practitioner seeks to discover Anaahata Naada through contemplation of Aahata Naada.`,
    ['tanpura', 'veena', 'bhakti']),
  listening: {
    title: 'Recommended Listening', category: 'Recordings',
    body: `<a href="https://youtube.com/playlist?list=PLCmx0EfOGQGk&amp;si=V_oeZxSE7cCnmBHv" target="_blank" rel="noopener">Listen to the full playlist on YouTube</a>
      <details class="recording-section" open>
        <summary><h3>Learn Bhimpalasi</h3></summary>
      <a class="recording" href="https://www.youtube.com/watch?v=XcjpdHfFOjw" target="_blank" rel="noopener"><span>Omkarnath Havaldar teaches Bhimpalasi</span> <time datetime="PT282S">4:42</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=Svx0LeoXteY" target="_blank" rel="noopener"><span>Divya Shenoy teaches Bhimpalasi</span> <time datetime="PT993S">16:33</time></a>
      </details>
      <details class="recording-section">
        <summary><h3>Bhimpalasi</h3></summary>
      <a class="recording" href="https://www.youtube.com/watch?v=rpO_KT_Fsq4" target="_blank" rel="noopener"><span>Sultan Khan&nbsp;· Sarangi&nbsp;· Bhimpalasi</span> <time datetime="PT1254S">20:54</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=780FNl9vnhw" target="_blank" rel="noopener"><span>Rashid Khan&nbsp;· Vocal&nbsp;· Bhimpalasi</span> <time datetime="PT2394S">39:54</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=nnt_fpn4_fg" target="_blank" rel="noopener"><span>Bismillah Khan&nbsp;· Shehnai&nbsp;· Bhimpalasi</span> <time datetime="PT1315S">21:55</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=yfMHiTIm-zc" target="_blank" rel="noopener"><span>Debasmita Bhattacharya&nbsp;· Sarod&nbsp;· Bhimpalasi</span> <time datetime="PT648S">10:48</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=haqJOrj3bEw" target="_blank" rel="noopener"><span>Ranadhir Roy&nbsp;· Esraj&nbsp;· Bhimpalasi</span> <time datetime="PT2310S">38:30</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=iZSLIAEsawE" target="_blank" rel="noopener"><span>Zia Mohiuddin Dagar&nbsp;· Rudra Veena&nbsp;· Bhimpalasi</span> <time datetime="PT659S">10:59</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=kGshSs6eH8I" target="_blank" rel="noopener"><span>Hariprasad Chaurasia&nbsp;· Bansuri&nbsp;· Bhimpalasi</span> <time datetime="PT4567S">1:16:07</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=zzKtwjVY1ZA" target="_blank" rel="noopener"><span>Ravi Shankar&nbsp;· Sitar&nbsp;· Bhimpalasi</span> <time datetime="PT729S">12:09</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=apXXxyOGOhQ" target="_blank" rel="noopener"><span>Mita Nag &amp; Rimpa Siva&nbsp;· Sitar &amp; Tabla&nbsp;· Bhimpalasi</span> <time datetime="PT2451S">40:51</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=YdHe4dTc4Dw" target="_blank" rel="noopener"><span>Nikhil Banerjee&nbsp;· Sitar&nbsp;· Bhimpalasi</span> <time datetime="PT2138S">35:38</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=-lzurpNhpIQ" target="_blank" rel="noopener"><span>Bhimsen Joshi&nbsp;· Vocal&nbsp;· Bhimpalasi</span> <time datetime="PT1766S">29:26</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=OBWoroYDvxU" target="_blank" rel="noopener"><span>Debashish Bhattacharya&nbsp;· Slide Guitar&nbsp;· Bhimpalasi</span> <time datetime="PT4702S">1:18:22</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=ddimw49-waw" target="_blank" rel="noopener"><span>Kishori Amonkar&nbsp;· Vocal&nbsp;· Bhimpalasi</span> <time datetime="PT3152S">52:32</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=T18dKx2ic7k" target="_blank" rel="noopener"><span>Manali Bose &amp; Emon Sarkar&nbsp;· Vocal &amp; Tabla&nbsp;· Bhimpalasi</span> <time datetime="PT515S">8:35</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=0enhwDMbgEU" target="_blank" rel="noopener"><span>Malini Rajurkar&nbsp;· Vocal&nbsp;· Bhimpalasi</span> <time datetime="PT1810S">30:10</time></a>
      </details>
      <details class="recording-section">
        <summary><h3>Other Raags</h3></summary>
      <h4 class="recording-group">Ahir Bhairav</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=AkeJcgZC4zU" target="_blank" rel="noopener"><span>Lakshmi Shankar&nbsp;· Vocal&nbsp;· Ahir Bhairav</span> <time datetime="PT1288S">21:28</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=SNH-fYD0O9c" target="_blank" rel="noopener"><span>Janani Kulkarni Deshpande&nbsp;· Vocal&nbsp;· Ahir Bhairav</span> <time datetime="PT1960S">32:40</time></a>
      <h4 class="recording-group">Asavari</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=jZ3-eTPGeQM" target="_blank" rel="noopener"><span>Bade Ghulam Ali Khan&nbsp;· Vocal&nbsp;· Asavari</span> <time datetime="PT2804S">46:44</time></a>
      <h4 class="recording-group">Bageshree Kanhra</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=S1ooRXcJx6A" target="_blank" rel="noopener"><span>N. Rajam&nbsp;· Violin&nbsp;· Bageshree Kanhra</span> <time datetime="PT1778S">29:38</time></a>
      <h4 class="recording-group">Basant Bahar</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=oYk_RFLA2Vc" target="_blank" rel="noopener"><span>Kesarbai Kerkar&nbsp;· Vocal&nbsp;· Basant Bahar</span> <time datetime="PT1091S">18:11</time></a>
      <h4 class="recording-group">Bhairav</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=AYCWrO_XPs0" target="_blank" rel="noopener"><span>Omkarnath Havaldar&nbsp;· Vocal&nbsp;· Bhairav</span> <time datetime="PT5143S">1:25:43</time></a>
      <h4 class="recording-group">Bhairavi</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=T-gtqeUPiaQ" target="_blank" rel="noopener"><span>Sharan Rani&nbsp;· Sarod&nbsp;· Bhairavi</span> <time datetime="PT1196S">19:56</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=Qyj8QF5-6Fs" target="_blank" rel="noopener"><span>Kesarbai Kerkar&nbsp;· Vocal&nbsp;· Bhairavi</span> <time datetime="PT219S">3:39</time></a>
      <h4 class="recording-group">Bhatiyar</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=zKbf6i6Lwfs" target="_blank" rel="noopener"><span>Parveen Sultana &amp; Dilshad Khan&nbsp;· Vocal&nbsp;· Bhatiyar</span> <time datetime="PT1292S">21:32</time></a>
      <h4 class="recording-group">Bhoopali</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=e95HDnxKf3g" target="_blank" rel="noopener"><span>Nazakat Ali Khan &amp; Salamat Ali Khan&nbsp;· Vocal&nbsp;· Bhoopali</span> <time datetime="PT1648S">27:28</time></a>
      <h4 class="recording-group">Bhoopeshwari</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=YfGV7wba1x0" target="_blank" rel="noopener"><span>Ashwini Bhide&nbsp;· Vocal&nbsp;· Bhoopeshwari</span> <time datetime="PT1079S">17:59</time></a>
      <h4 class="recording-group">Bihag</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=GFsVsYoBYlU" target="_blank" rel="noopener"><span>Senior Dagar Brothers&nbsp;· Vocal&nbsp;· Bihag</span> <time datetime="PT1690S">28:10</time></a>
      <h4 class="recording-group">Chhayanat</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=GTABRog1K9c" target="_blank" rel="noopener"><span>Malvika Kanan&nbsp;· Vocal&nbsp;· Chhayanat &amp; Meera Bhajan</span> <time datetime="PT1682S">28:02</time></a>
      <h4 class="recording-group">Darbari</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=i6ikrHs39RE" target="_blank" rel="noopener"><span>Nikhil Banerjee&nbsp;· Sitar&nbsp;· Darbari</span> <time datetime="PT2345S">39:05</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=C9vUW4CYzLo" target="_blank" rel="noopener"><span>Jake Charkey&nbsp;· Cello&nbsp;· Darbari</span> <time datetime="PT611S">10:11</time></a>
      <h4 class="recording-group">Jaunpuri</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=b9MBljh89SQ" target="_blank" rel="noopener"><span>Jyoti Hegde&nbsp;· Rudra Veena&nbsp;· Jaunpuri</span> <time datetime="PT368S">6:08</time></a>
      <h4 class="recording-group">Jog</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=9FrOItGM5yU" target="_blank" rel="noopener"><span>Zakir Hussain &amp; Rakesh Chaurasia&nbsp;· Tabla &amp; Bansuri&nbsp;· Jog</span> <time datetime="PT14408S">4:00:08</time></a>
      <h4 class="recording-group">Kirwani</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=1NnV779-v9s" target="_blank" rel="noopener"><span>Shivkumar Sharma &amp; Zakir Hussain&nbsp;· Santoor &amp; Tabla&nbsp;· Kirwani</span> <time datetime="PT3635S">1:00:35</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=2ugBEbILDyE" target="_blank" rel="noopener"><span>Bhaskar Das &amp; Manas Kumar&nbsp;· Bansuri &amp; Violin&nbsp;· Kirwani</span> <time datetime="PT3306S">55:06</time></a>
      <h4 class="recording-group">Malkauns</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=vMidQAtLxLU" target="_blank" rel="noopener"><span>Amir Khan&nbsp;· Vocal&nbsp;· Malkauns</span> <time datetime="PT1294S">21:34</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=1KqpR1HO8mM" target="_blank" rel="noopener"><span>D. K. Datar&nbsp;· Violin&nbsp;· Malkauns</span> <time datetime="PT1526S">25:26</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=MisUVjwwwQo" target="_blank" rel="noopener"><span>Pelva Naik&nbsp;· Vocal&nbsp;· Malkauns</span> <time datetime="PT908S">15:08</time></a>
      <h4 class="recording-group">Maru Bihag</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=1zNuemR7KeA" target="_blank" rel="noopener"><span>Prabha Atre&nbsp;· Vocal&nbsp;· Maru Bihag</span> <time datetime="PT1238S">20:38</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=wmgBE1siShY" target="_blank" rel="noopener"><span>Gajananbuwa Joshi&nbsp;· Violin&nbsp;· Maru Bihag</span> <time datetime="PT2710S">45:10</time></a>
      <h4 class="recording-group">Multani</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=kJVJOPkBZPM" target="_blank" rel="noopener"><span>Brij Bhushan Kabra &amp; Zakir Hussain&nbsp;· Slide Guitar &amp; Tabla&nbsp;· Multani &amp; Dhun</span> <time datetime="PT2694S">44:54</time></a>
      <h4 class="recording-group">Nand</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=W3kCjgrStW8" target="_blank" rel="noopener"><span>Omkarnath Havaldar&nbsp;· Vocal&nbsp;· Nand</span> <time datetime="PT501S">8:21</time></a>
      <h4 class="recording-group">Nat Bhairav</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=WpaJLGN9MDY" target="_blank" rel="noopener"><span>Manik Khan&nbsp;· Sarod&nbsp;· Nat Bhairav</span> <time datetime="PT2078S">34:38</time></a>
      <h4 class="recording-group">Sampoorna Malkauns</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=Co2KGOkEbyc" target="_blank" rel="noopener"><span>Kesarbai Kerkar&nbsp;· Vocal&nbsp;· Sampoorna Malkauns</span> <time datetime="PT843S">14:03</time></a>
      <h4 class="recording-group">Shree</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=Xg0kQFV18cI" target="_blank" rel="noopener"><span>D. V. Paluskar&nbsp;· Vocal&nbsp;· Shree</span> <time datetime="PT1093S">18:13</time></a>
      <h4 class="recording-group">Tilak Kamod</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=ZAU5ytweMAg" target="_blank" rel="noopener"><span>Rajan &amp; Sajan Mishra&nbsp;· Vocal&nbsp;· Tilak Kamod</span> <time datetime="PT1812S">30:12</time></a>
      <h4 class="recording-group">Todi</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=6CXDLya310M" target="_blank" rel="noopener"><span>Rashid Khan&nbsp;· Vocal&nbsp;· Todi</span> <time datetime="PT2429S">40:29</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=xvrghiQBhAQ" target="_blank" rel="noopener"><span>Roshanara Begum&nbsp;· Vocal&nbsp;· Todi</span> <time datetime="PT1500S">25:00</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=d6By70If6R0" target="_blank" rel="noopener"><span>Senior Dagar Brothers&nbsp;· Vocal&nbsp;· Todi</span> <time datetime="PT2295S">38:15</time></a>
      <h4 class="recording-group">Yaman</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=AjpXALQRwZ0" target="_blank" rel="noopener"><span>Kumar Gandharva&nbsp;· Vocal&nbsp;· Yaman</span> <time datetime="PT3483S">58:03</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=1qDb2E5HrKc" target="_blank" rel="noopener"><span>Nirmalya Dey&nbsp;· Vocal&nbsp;· Yaman</span> <time datetime="PT1493S">24:53</time></a>
      </details>
      <details class="recording-section">
        <summary><h3>Ektaal</h3></summary>
      <a class="recording" href="https://www.youtube.com/watch?v=SlSpZj5Z4lE" target="_blank" rel="noopener"><span>Anindo Chatterjee&nbsp;· Tabla&nbsp;· Ektaal</span> <time datetime="PT701S">11:41</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=EIveiOwrDiI" target="_blank" rel="noopener"><span>Ojas Adhiya&nbsp;· Tabla&nbsp;· Ektaal</span> <time datetime="PT453S">7:33</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=fRfOFpysVn0" target="_blank" rel="noopener"><span>Suresh Talwalkar&nbsp;· Tabla&nbsp;· Ektaal in Sohini</span> <time datetime="PT1188S">19:48</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=cp82_PUMt7Y" target="_blank" rel="noopener"><span>Alla Rakha&nbsp;· Tabla&nbsp;· Ektaal</span> <time datetime="PT380S">6:20</time></a>
      </details>
      <details class="recording-section">
        <summary><h3>Teentaal</h3></summary>
      <a class="recording" href="https://www.youtube.com/watch?v=6innZXdWHC0" target="_blank" rel="noopener"><span>Zakir Hussain&nbsp;· Tabla&nbsp;· Teentaal</span> <time datetime="PT1929S">32:09</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=b2-ufLej5ug" target="_blank" rel="noopener"><span>Yogesh Samsi&nbsp;· Tabla&nbsp;· Teentaal</span> <time datetime="PT640S">10:40</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=CaXdUbBIEGA" target="_blank" rel="noopener"><span>Kedarnath Havaldar&nbsp;· Tabla&nbsp;· Teentaal</span> <time datetime="PT1032S">17:12</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=S8zdTie5mWg" target="_blank" rel="noopener"><span>Karthik Bhat&nbsp;· Tabla&nbsp;· Teentaal</span> <time datetime="PT251S">4:11</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=ocZE8G9qWVk" target="_blank" rel="noopener"><span>Gurumurthy Vaidya &amp; Rupak Vaidya&nbsp;· Pakhawaj &amp; Tabla&nbsp;· Teentaal</span> <time datetime="PT826S">13:46</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=-joBrjbWGlU" target="_blank" rel="noopener"><span>Bernhard Schimpelsberger&nbsp;· Drums&nbsp;· Teentaal</span> <time datetime="PT319S">5:19</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=QlWU56pZUbI" target="_blank" rel="noopener"><span>Taufiq Qureshi&nbsp;· Djembe&nbsp;· Teentaal</span> <time datetime="PT2322S">38:42</time></a>
      </details>
      <details class="recording-section">
        <summary><h3>Other Taals</h3></summary>
      <h4 class="recording-group">Chautaal</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=imuWVv9RjhI" target="_blank" rel="noopener"><span>Ravishankar Upadhyay&nbsp;· Pakhawaj&nbsp;· Chautaal</span> <time datetime="PT2777S">46:17</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=NyTrKSOialg" target="_blank" rel="noopener"><span>Raja Chhatrapati&nbsp;· Pakhawaj&nbsp;· Chautaal</span> <time datetime="PT420S">7:00</time></a>
      <h4 class="recording-group">Dhamar</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=Np8cypmLlxI" target="_blank" rel="noopener"><span>Mohan Shyam Sharma&nbsp;· Pakhawaj&nbsp;· Dhamar</span> <time datetime="PT1762S">29:22</time></a>
      <h4 class="recording-group">Jhaptaal</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=la_bXZemMcM" target="_blank" rel="noopener"><span>Kumar Bose&nbsp;· Tabla&nbsp;· Jhaptaal</span> <time datetime="PT2935S">48:55</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=Y8ohQ_147bU" target="_blank" rel="noopener"><span>Yashwant Vaishnav&nbsp;· Tabla&nbsp;· Jhaptaal</span> <time datetime="PT3271S">54:31</time></a>
      <h4 class="recording-group">Pancham Sawari</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=kglLQThvEpw" target="_blank" rel="noopener"><span>Alla Rakha &amp; Zakir Hussain&nbsp;· Tabla&nbsp;· Pancham Sawari</span> <time datetime="PT1649S">27:29</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=pcVJQBvC5gw" target="_blank" rel="noopener"><span>Anindo Chatterjee&nbsp;· Tabla&nbsp;· Pancham Sawari</span> <time datetime="PT1131S">18:51</time></a>
      <h4 class="recording-group">Punjabi Dhamar</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=HK7sVDWo7pk" target="_blank" rel="noopener"><span>Yogesh Samsi&nbsp;· Tabla&nbsp;· Punjabi Dhamar</span> <time datetime="PT1168S">19:28</time></a>
      <h4 class="recording-group">Rupak</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=4W-702m0rmo" target="_blank" rel="noopener"><span>Shahbaz Hussain &amp; Sabir Khan&nbsp;· Tabla &amp; Sarangi&nbsp;· Rupak</span> <time datetime="PT1231S">20:31</time></a>
      <a class="recording" href="https://www.youtube.com/watch?v=CNEp9tfb7Dc" target="_blank" rel="noopener"><span>Bernhard Schimpelsberger&nbsp;· Drums&nbsp;· Rupak</span> <time datetime="PT608S">10:08</time></a>
      <h4 class="recording-group">Shiva Taal</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=aV97AuCRyeI" target="_blank" rel="noopener"><span>Taufiq Qureshi&nbsp;· Djembe&nbsp;· Shiva Taal</span> <time datetime="PT1418S">23:38</time></a>
      <h4 class="recording-group">Tevra</h4>
      <a class="recording" href="https://www.youtube.com/watch?v=BHWKs4rrOpQ" target="_blank" rel="noopener"><span>Mohan Shyam Sharma&nbsp;· Pakhawaj&nbsp;· Tevra</span> <time datetime="PT423S">7:03</time></a>
      </details>`,
    related: ['bhimpalasi', 'omkarnath', 'kiran', 'aalaap', 'jod']
  }
});

const guideGroups = [
  ['The Performers', ['anirudh', 'akhilesh', 'naman', 'pranav']],
  ['Their Teachers', ['omkarnath', 'kiran', 'lineage']],
  ['The Instruments', ['cello', 'veena', 'tabla', 'tanpura']],
  ['The Poetry', ['bhakti', 'nada-yoga']],
  ['Musical Foundations', ['hindustani-classical-music', 'raag', 'taal', 'bandish', 'improvisation'], 'dive-deep']
];

const deepGroups = [
  ['Tone', ['swara', 'samvaad', 'thaat', 'bhimpalasi']],
  ['Time', ['laya', 'vilambit', 'drut', 'ektaal', 'teentaal']],
  ['Concert Elements', ['aalaap', 'jod', 'vilambit-bandish', 'drut-bandish']]
];

// Keep previously shared programme links working.
guides.kaafi = guides.thaat;
guides.kafi = guides.thaat;
guides.alaap = guides.aalaap;
guides.jor = guides.jod;
guides.vilambit = guides.laya;
guides.drut = guides.laya;
guides['ahata-nada'] = guides['nada-yoga'];
guides['anahata-nada'] = guides['nada-yoga'];
