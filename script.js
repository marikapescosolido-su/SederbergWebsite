const root = document.documentElement;
const story = document.querySelector('.scroll-story');
const researchNarrative = document.querySelector('.research-narrative');
const computerStory = document.querySelector('.computer-story');
const peopleSection = document.querySelector('.people-section');
const typedWord = document.querySelector('.typed-word');
const landingTyped = document.querySelector('.landing-typed');
const chapters = document.querySelectorAll('.narrative-chapter');
const personCards = document.querySelectorAll('.person[data-person], .album-profile[data-person]');
const peopleGrid = document.querySelector('.people-grid');
const alumniAlbum = document.querySelector('.alumni-album');
const albumBook = document.querySelector('.album-book');
const albumSheets = document.querySelectorAll('.album-sheet');
const albumCaptionLabels = document.querySelectorAll('.album-caption small');
const alumniSearchInput = document.querySelector('#alumni-search-input');
const alumniSearchResults = document.querySelector('#alumni-search-results');
const profileDialog = document.querySelector('.person-dialog');
const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const mapRange = (value, start, end) => clamp((value - start) / (end - start));
const ease = value => 1 - Math.pow(1 - value, 3);
const smoothStep = value => value * value * (3 - 2 * value);

const profileData = {
  audrey: {
    name: 'Audrey Sederberg', role: 'Principal Investigator · Georgia Tech', image: 'assets/images/audrey-sederberg.jpg',
    description: 'I am a physicist-turned-computational neuroscientist interested in how the brain processes information at the microcircuit level. Making sense of complex, high-dimensional datasets requires new ways of looking at biological data. To do so, I draw on techniques from physics and machine learning.'
  },
  avishek: {
    name: 'Avishek Chatterjee', role: 'Postdoc · University of Minnesota', image: 'assets/images/avishek-chatterjee.jpg',
    description: 'I aim to explore how mathematical models intersect with our understanding of cognitive processes in complex decision-making tasks and the criticality of the brain in studying the network of neurons and their phase transitions. Beyond the code and brainwaves, you’ll catch me with a camera in hand, trying to freeze time one snapshot at a time.'
  },
  keith: {
    name: 'Keith Van Antwerp', role: 'Research Engineer · Georgia Tech', image: 'assets/images/keith-van-antwerp.jpg',
    description: 'I explore neural structure-function in the mouse cortex through latent dynamics of spiking neural activity as a feature to predict or be predicted by digital 3D brain cell atlas area (structural) features.'
  },
  sam: {
    name: 'Sam Brunson', role: 'Graduate Student · University of Minnesota', image: 'assets/images/sam-brunson.jpg',
    description: 'I am a graduate student interested in using computational modeling to understand how various regions of the brain contribute to cognitive processes, and how those processes are interrupted in mental illnesses such as schizophrenia. I use techniques including Hidden Markov Modeling to analyze neural population data from nonhuman primates performing cognitive tasks. When I’m not in lab, I enjoy cooking, hiking, crocheting, and reading.'
  },
  rachel: {
    name: 'Rachel Dick', role: 'Graduate Student · University of Minnesota', image: 'assets/images/rachel-dick.jpeg',
    description: 'I am a graduate student exploring how individual neurons in the medial prefrontal cortex become disconnected as a result of NMDA receptor loss, which is a biomarker of schizophrenia. My work leverages single-cell measurements from patch clamp electrophysiology recordings to inform network-level estimates of population activity using computational models of the brain. I am passionate about enhancing our basic science understanding of psychiatric disorders in order to guide the development of better treatments for patients. Outside the lab, I love baking elaborate desserts, running with friends, doing grassroots democracy organizing, and tending to my small jungle of houseplants.'
  },
  joe: {
    name: 'Joe Emerson', role: 'Graduate Student · University of Minnesota', image: 'assets/images/joe-emerson.jpg',
    description: 'I am a PhD candidate working on understanding the mechanisms of visual perception. My primary focus lies in constructing detailed, implementation-level computational models of the primary visual cortex. This work is informed by cutting-edge neuroimaging techniques, notably 2-photon calcium imaging and functional magnetic resonance imaging. My projects are particularly centered on understanding how scene context affects the representation of local visual features. This research offers valuable insights into visual processing, specifically by illuminating the visual system’s remarkable capacity for prediction and inference. Outside of the lab, I’m an experienced percussionist and a novice guitarist, and enjoy playing rock and folk music.'
  },
  luna: {
    name: 'Luna Kettlewell', role: 'Graduate Student · University of Minnesota', image: 'assets/images/luna-kettlewell.jpg',
    description: 'I’m a computationally-focused graduate student interested in how the brain develops networks that can perceive the world. In my free time, you can find me baking bread, playing a video game, or climbing a wall somewhere.'
  },
  shane: {
    name: 'M. Shane Li', role: 'Research Scientist · Georgia Tech', image: 'assets/images/shane-li.jpg',
    description: 'I graduated from Emory University in 2024 with a degree in Philosophy and Neuroscience & Behavioral Biology. I am currently investigating how different cell types affect latent dynamics in spike activity. I am also interested in brain waves, memory as well as philosophy of science and modern European philosophy. In my free time, I like reading, watching movies, going on walks, and spending time with my cat.'
  },
  vanessa: {
    name: 'Vanessa Morgan', role: 'Graduate Student · University of Minnesota', image: 'assets/images/vanessa-morgan.png',
    description: 'I’m a PhD student in the Graduate Program in Neuroscience, and I joined the lab in the summer of 2023. My research interests involve understanding neural dynamics and how these dynamics are different in autism. I’m particularly interested in accomplishing this using computational modeling and high field fMRI data. I’m a proudly autistic woman, and I try to integrate values held within neurodivergent communities into my work. I attended Hartwick College as a first-generation undergraduate, receiving a B.S. in computer science and a B.A. in psychology. Between then and grad school, I worked as a post-baccalaureate fellow at the NIH studying reinforcement learning in rhesus macaques. Outside of the lab, my interests include (both reading and writing) science fiction, bike rides (when the weather permits), and sewing.'
  },
  jennifer: {
    name: 'Jennifer Fenton', role: 'Undergraduate Researcher · Georgia Tech', image: 'assets/images/jennifer-fenton.jpg',
    description: 'I am a 5th-year computer science undergrad with a history in neuroscience. Currently, I am exploring how activity in different brain regions correlate to cognitive processes during tasks involving working memory.'
  },
  dessi: {
    name: 'Dessi Pinson', role: 'Undergraduate Researcher · Georgia Tech', image: 'assets/images/dessi-pinson.png',
    description: 'I am a pre-med undergraduate majoring in Neuroscience. I study auditory predictive processing using reservoir computing, and I am conducting a human EEG study to examine how brain responses compare to model predictions.'
  },
  anuk: {
    name: 'Anuk Dias', role: 'Undergraduate Researcher · University of Minnesota / Georgia Tech', image: 'assets/images/anuk-dias.jpg',
    description: 'I am an undergraduate pursuing degrees in Psychology and Computer Science. I am studying latent dynamics in the brain and how they might be related to critical brain processes. I’m broadly interested in understanding the processes in which the brain can transform electrical and chemical information into complex behavior. Outside of the lab, I love reading (especially literary fiction and fantasy), climbing rock walls and trees, and playing new card games.'
  },
  eslam: {
    name: 'Eslam Abdelaleem', role: 'Postdoc · Georgia Tech', image: 'assets/images/eslam-abdelaleem.jpg',
    description: 'Salam! I’m Eslam, and I work at the intersection of physics, biology, neuroscience, computer science, data science, and probably other fields. My current research focuses on making sense of high-dimensional neural recordings—figuring out what really matters in the data and building simple yet accurate models to describe it. I earned my undergraduate degree from Zewail City, Egypt, in 2019, where I worked on machine learning models for auditory attention and ran Monte Carlo simulations for my graduation project (because what’s physics without a little randomness?). Then, I went down the rabbit hole of theoretical physics and neural networks during my Ph.D. at Emory University under Dr. Ilya Nemenman supervision, focusing on information-theoretic approaches to dimensionality reduction—among other things. Basically, I explored better ways to compress and interpret complex data while staying true to the underlying physics. When I’m not wrangling data or tweaking models, I’m probably wondering why I learned High Valyrian during the pandemic lock down—or trying to convince people that physics and neuroscience are just two sides of the same coin.'
  },
  sina: {
    name: 'Sina Dabiri', role: 'PhD Candidate · Georgia Tech / Emory University', image: 'assets/images/sina-dabiri.jpg',
    description: 'I am a PhD candidate in Biomedical Engineering at Georgia Tech and Emory University, working at the intersection of computational neuroscience and neural signal processing. I develop and evaluate dimensionality reduction frameworks to study latent neural dynamics in human EEG recordings, with a focus on temporal expectation and brain-computer interfaces.'
  },
  benyuan: {
    name: 'Benyuan Liu', role: 'PhD Candidate · Georgia Tech', image: 'assets/images/benyuan-liu.jpg', imagePosition: '50% 50%',
    description: "I'm Benyuan Liu, a Ph.D. candidate in the School of Physics at Georgia Tech. I use tools from statistical physics, nonlinear dynamics, and field theory, together with machine learning, to study how large populations of neurons act together. My current work asks what scaling laws in neural activity really tell us about the brain, how networks in the visual cortex respond to stimuli, and how seizure dynamics connect across scales."
  },
  seongeun: {
    name: 'Seongeun Chung', role: 'Graduate Student · Georgia Tech', image: 'assets/images/seongeun-chung.jpg',
    description: 'Hi everyone, my name is Seongeun Chung! I’m a physics Ph.D. student interested in the low-dimensional structures present in many types of brain activity. I am currently focused on applying topological data analysis to quantify the geometrical structures in the visual representation of neural recordings. My favorite hobbies are martial arts, weightlifting, and playing bass!'
  },
  lina: {
    name: 'Lina Tewala', role: 'MD/PhD Student · Emory University / Georgia Tech', image: 'assets/images/lina-tewala.jpg',
    description: 'Hi! I am Lina, an MD/PhD student in the Emory/Georgia Tech Biomedical Engineering program. In the Sederberg lab, I am developing nonlinear information-theoretic methods for neuroimaging data analysis. I received my bachelor’s degree in biophysics from Johns Hopkins University, where I worked on research projects in quantum computing and machine learning in medicine. Outside of research, I love to bake cakes and French pastries.'
  },
  yungying: {
    name: 'Yung-Ying Chen', role: 'Graduate Student · Georgia Tech', image: 'assets/images/yung-ying-chen.jpg', imagePosition: '66% 30%',
    descriptionHtml: 'Hi, I am Yung-Ying! I am a Physics Ph.D. student interested in how <strong>the</strong> structure of population neural dynamics <strong>supports</strong> learning in brains and machines. Previously, I received my M.S. in Biomedical Engineering <strong>from Carnegie Mellon University</strong>, focusing on computational neuroscience.'
  },
  ruixuan: {
    name: 'Ruixuan Deng', role: 'Graduate Student · Georgia Tech', image: 'assets/images/ruixuan-deng.jpg',
    descriptionHtml: 'Hi! I am a Ph.D. student in Psychology (Cognition &amp; Brain Science) and a Georgia Tech AI4Science Fellow.<br><br>I study how large language models organize what they know. Using sparse autoencoders and causal interventions, I look for <em>modular, composable structure</em> inside model activations, and I draw on cognitive neuroscience to inform <em>AI safety</em>.<br><br>Before Georgia Tech, I received an M.S. in Applied Statistics from the University of Michigan, and a B.Eng. in Biomedical Engineering with a second major in Mathematics from Tsinghua University.'
  },
  marika: {
    name: 'Marika Pescosolido', role: 'Undergraduate Researcher · Georgia Tech', image: 'assets/images/marika-pescosolido.jpg', imagePosition: '50% 27%',
    description: 'Ciao! I am Marika Pescosolido (GT ’30), and I am from Italy and North Macedonia! I am currently majoring in Physics, with minors in Computation & Cognition and Aerospace Engineering. I joined the MaTRIX Lab in January 2026 and I am currently working with Lina on an information-theoretic approach to multimodal brain imaging. In my free time, I enjoy swimming and talking with people!'
  }
};

let ticking = false;

function renderAlbum() {
  if (!alumniAlbum || !albumSheets.length) return;
  const turnablePages = Math.max(0, albumSheets.length - 1);
  const rect = alumniAlbum.getBoundingClientRect();
  const travel = Math.max(1, alumniAlbum.offsetHeight - window.innerHeight);
  const progress = reducedMotion.matches ? 1 : clamp((70 - rect.top) / travel);
  const albumOpen = smoothStep(mapRange(progress, .06, .18));
  alumniAlbum.style.setProperty('--album-progress', progress.toFixed(4));
  alumniAlbum.style.setProperty('--album-open', albumOpen.toFixed(4));
  if (albumBook) {
    const startLeft = parseFloat(getComputedStyle(albumBook).marginLeft) || 0;
    const targetLeft = window.innerWidth / 2;
    albumBook.style.setProperty('--album-x', `${Math.max(0, targetLeft - startLeft) * albumOpen}px`);
  }

  albumSheets.forEach((sheet, index) => {
    sheet.style.zIndex = String(albumSheets.length - index);
    sheet.style.setProperty('--sheet-index', String(index));
    if (index >= turnablePages) return;
    const start = .28 + (index * .56 / turnablePages);
    const end = .28 + ((index + 1) * .56 / turnablePages);
    const turn = smoothStep(mapRange(progress, start, end));
    sheet.style.setProperty('--page-turn', turn.toFixed(4));
    const turned = turn > .5;
    sheet.classList.toggle('is-turned', turned);
    const frontGrid = sheet.querySelector(':scope > .album-photo-grid');
    const backFace = sheet.querySelector(':scope > .album-page-back');
    if (frontGrid) frontGrid.setAttribute('aria-hidden', String(turned));
    if (backFace) backFace.setAttribute('aria-hidden', String(!turned));
    sheet.querySelectorAll(':scope > .album-photo-grid .album-profile').forEach(button => {
      button.tabIndex = turned ? -1 : 0;
    });
    sheet.querySelectorAll(':scope > .album-page-back .album-profile').forEach(button => {
      button.tabIndex = turned ? 0 : -1;
    });
    if (turned) sheet.style.zIndex = String(albumSheets.length + index);
  });
}

function renderStory() {
  ticking = false;
  const scrollY = window.scrollY;
  header.classList.toggle('scrolled', scrollY > 40);
  renderAlbum();

  if (reducedMotion.matches) {
    if (typedWord) typedWord.textContent = 'people';
    root.style.setProperty('--people-progress', '1');
    personCards.forEach(card => card.style.setProperty('--portrait-color', '1'));
    return;
  }

  if (story) {
    const rect = story.getBoundingClientRect();
    const travel = Math.max(1, story.offsetHeight - window.innerHeight);
    const progress = clamp(-rect.top / travel);
    const rolling = mapRange(progress, 0.08, 0.92);
    const exiting = ease(mapRange(progress, 0.06, 0.52));
    const revealing = ease(mapRange(progress, 0.7, 0.94));

    root.style.setProperty('--progress', progress.toFixed(4));
    root.style.setProperty('--roll', rolling.toFixed(4));
    root.style.setProperty('--exit', exiting.toFixed(4));
    root.style.setProperty('--reveal', revealing.toFixed(4));
  }

  if (researchNarrative) {
    const rect = researchNarrative.getBoundingClientRect();
    const travel = Math.max(1, researchNarrative.offsetHeight - window.innerHeight);
    const progress = clamp(-rect.top / travel);
    const brainExit = ease(mapRange(progress, 0.91, 1));
    root.style.setProperty('--research-progress', progress.toFixed(4));
    root.style.setProperty('--brain-exit', brainExit.toFixed(4));
  }

  if (computerStory) {
    const rect = computerStory.getBoundingClientRect();
    const travel = Math.max(1, computerStory.offsetHeight - window.innerHeight);
    const progress = clamp(-rect.top / travel);
    const zoomOut = ease(mapRange(progress, 0.03, 0.32));
    const typeProgress = mapRange(progress, 0.31, 0.57);
    const screenContentOpacity = 1 - ease(mapRange(progress, 0.30, 0.41));
    const wordOpacity = ease(mapRange(progress, 0.43, 0.67));
    const zoomIn = smoothStep(mapRange(progress, 0.70, 0.985));
    const hardwareOpacity = clamp(zoomOut * (1 - zoomIn));
    const frameOpacity = 1 - smoothStep(mapRange(progress, 0.73, 0.985));
    const captionIn = ease(mapRange(progress, 0.13, 0.28));
    const captionOut = ease(mapRange(progress, 0.47, 0.61));
    const captionOpacity = clamp(captionIn * (1 - captionOut));
    const computerScale = 1.18 - (0.46 * zoomOut) + (0.94 * zoomIn);
    const word = 'people';

    root.style.setProperty('--computer-progress', progress.toFixed(4));
    root.style.setProperty('--computer-scale', computerScale.toFixed(4));
    root.style.setProperty('--hardware-opacity', hardwareOpacity.toFixed(4));
    root.style.setProperty('--frame-opacity', frameOpacity.toFixed(4));
    root.style.setProperty('--screen-content-opacity', screenContentOpacity.toFixed(4));
    root.style.setProperty('--word-opacity', wordOpacity.toFixed(4));
    root.style.setProperty('--caption-opacity', captionOpacity.toFixed(4));
    if (typedWord) typedWord.textContent = word.slice(0, Math.ceil(typeProgress * word.length));
  }

  if (peopleSection) {
    const rect = peopleSection.getBoundingClientRect();
    const sectionHeight = Math.max(1, peopleSection.offsetHeight);
    const entryProgress = clamp((window.innerHeight - rect.top) / sectionHeight);
    const progress = entryProgress * entryProgress;
    const atmosphereProgress = mapRange(progress, 0, .9);
    root.style.setProperty('--people-progress', atmosphereProgress.toFixed(4));

    personCards.forEach(card => {
      const image = card.querySelector('.person-image');
      const imageRect = (image || card).getBoundingClientRect();
      const imageCenter = imageRect.top + imageRect.height * .5;
      const travel = window.innerHeight - imageCenter;
      const colorProgress = smoothStep(mapRange(travel, 0, window.innerHeight * .5));
      card.style.setProperty('--portrait-color', colorProgress.toFixed(4));
    });
  }
}

function requestRender() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(renderStory);
}

function drawPeopleWire() {
  if (!peopleGrid) return;
  const cards = [...peopleGrid.querySelectorAll(':scope > .person')];
  if (!cards.length) return;

  const gridRect = peopleGrid.getBoundingClientRect();
  const leftHang = Math.max(100, gridRect.left + 32);
  const rightHang = Math.max(100, window.innerWidth - gridRect.right + 32);
  const svgWidth = peopleGrid.clientWidth + leftHang + rightHang;
  const svgHeight = peopleGrid.offsetHeight;
  const rows = [];

  cards.forEach(card => {
    const top = card.offsetTop;
    let row = rows.find(candidate => Math.abs(candidate.top - top) < 8);
    if (!row) {
      row = { top, cards: [] };
      rows.push(row);
    }
    row.cards.push(card);
  });

  const namespace = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(namespace, 'svg');
  svg.classList.add('people-wire');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('viewBox', `0 0 ${svgWidth} ${svgHeight}`);
  svg.style.left = `${-leftHang}px`;
  svg.style.width = `${svgWidth}px`;
  svg.style.height = `${svgHeight}px`;

  rows.forEach((row, rowIndex) => {
    const amplitude = 5 + (rowIndex % 4) * 1.5;
    const phase = .75 + rowIndex * 1.31;
    const baseY = row.top - 7;
    const firstCard = row.cards[0];
    const lastCard = row.cards[row.cards.length - 1];
    const firstClipCenter = leftHang + firstCard.offsetLeft + firstCard.offsetWidth / 2;
    const lastClipCenter = leftHang + lastCard.offsetLeft + lastCard.offsetWidth / 2;
    const startX = rowIndex === 0 ? 0 : firstClipCenter;
    const endX = rowIndex === rows.length - 1 ? svgWidth : lastClipCenter;
    const points = Array.from({ length: 9 }, (_, index) => {
      const x = startX + ((endX - startX) / 8) * index;
      const wave = Math.sin(index * 1.37 + phase) * amplitude;
      const ripple = Math.cos(index * .73 + phase * 1.8) * 2;
      return { x, y: baseY + wave + ripple };
    });

    let pathData = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`;
    for (let index = 1; index < points.length - 1; index += 1) {
      const point = points[index];
      const next = points[index + 1];
      const midX = (point.x + next.x) / 2;
      const midY = (point.y + next.y) / 2;
      pathData += ` Q ${point.x.toFixed(1)} ${point.y.toFixed(1)} ${midX.toFixed(1)} ${midY.toFixed(1)}`;
    }
    const last = points[points.length - 1];
    pathData += ` T ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;

    const shadow = document.createElementNS(namespace, 'path');
    shadow.classList.add('wire-shadow');
    shadow.setAttribute('d', pathData);
    svg.appendChild(shadow);

    const highlight = document.createElementNS(namespace, 'path');
    highlight.classList.add('wire-highlight');
    highlight.setAttribute('d', pathData);
    highlight.setAttribute('transform', 'translate(0 3.5)');
    svg.appendChild(highlight);
  });

  peopleGrid.querySelector('.people-wire')?.remove();
  peopleGrid.prepend(svg);
}

menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
  document.body.classList.toggle('menu-open', open);
});

navigation.addEventListener('click', event => {
  if (!event.target.closest('a')) return;
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.classList.remove('open');
  document.body.classList.remove('menu-open');
});

function startLandingTyping() {
  if (!landingTyped) return;
  const title = 'MaTRIX Laboratory';
  if (reducedMotion.matches) {
    landingTyped.textContent = title;
    return;
  }
  let index = 0;
  const typeNext = () => {
    landingTyped.textContent = title.slice(0, index);
    if (index <= title.length) {
      index += 1;
      window.setTimeout(typeNext, index === 1 ? 340 : 82);
    }
  };
  typeNext();
}

function fitProfileRole() {
  if (!profileDialog?.open) return;
  const role = profileDialog.querySelector('.profile-role');
  if (!role) return;
  const available = role.clientWidth;
  if (!available) return;
  role.querySelectorAll('span').forEach(line => {
    line.style.fontSize = '';
    const measured = line.scrollWidth;
    if (measured <= available) return;
    const baseSize = parseFloat(getComputedStyle(line).fontSize);
    const fittedSize = Math.max(8, baseSize * (available / measured) * .98);
    line.style.fontSize = `${fittedSize.toFixed(2)}px`;
  });
}

function fitAlbumCaptions() {
  albumCaptionLabels.forEach(label => {
    label.style.fontSize = '';
    const available = label.parentElement.clientWidth;
    const measured = label.scrollWidth;
    if (!available || measured <= available) return;
    const baseSize = parseFloat(getComputedStyle(label).fontSize);
    const fittedSize = Math.max(4, baseSize * (available / measured) * .96);
    label.style.fontSize = `${fittedSize.toFixed(2)}px`;
  });
}

function renderProfileRole(roleElement, value) {
  const [title, ...affiliationParts] = value.split(' · ');
  const titleLine = document.createElement('span');
  titleLine.className = 'profile-role-title';
  titleLine.textContent = title;
  roleElement.replaceChildren(titleLine);
  if (!affiliationParts.length) return;
  const affiliationLine = document.createElement('span');
  affiliationLine.className = 'profile-affiliation';
  affiliationLine.textContent = affiliationParts.join(' · ');
  roleElement.append(affiliationLine);
}

function openProfile(key) {
  const profile = profileData[key];
  if (!profile || !profileDialog) return;
  const image = profileDialog.querySelector('.profile-image');
  image.src = profile.image;
  image.alt = profile.name;
  image.style.objectPosition = profile.imagePosition || '';
  renderProfileRole(profileDialog.querySelector('.profile-role'), profile.role);
  profileDialog.querySelector('#profile-name').textContent = profile.name;
  const description = profileDialog.querySelector('.profile-description');
  if (profile.descriptionHtml) description.innerHTML = profile.descriptionHtml;
  else description.textContent = profile.description;
  profileDialog.showModal();
  document.body.classList.add('profile-open');
  requestAnimationFrame(fitProfileRole);
}

personCards.forEach(card => card.addEventListener('click', () => openProfile(card.dataset.person)));

if (alumniSearchInput && alumniSearchResults) {
  const alumniDirectory = Array.from(document.querySelectorAll('.album-profile[data-person]'))
    .map(card => ({ key: card.dataset.person, name: profileData[card.dataset.person]?.name || card.querySelector('strong')?.textContent || '' }))
    .filter((entry, index, entries) => entry.name && entries.findIndex(candidate => candidate.key === entry.key) === index)
    .sort((a, b) => {
      const firstName = name => name.trim().split(/\s+/).find(part => !/^[A-Z]\.$/.test(part)) || name;
      return firstName(a.name).localeCompare(firstName(b.name)) || a.name.localeCompare(b.name);
    });

  const renderAlumniSearch = () => {
    const query = alumniSearchInput.value.trim().toLocaleLowerCase();
    alumniSearchResults.replaceChildren();
    if (!query) {
      alumniSearchResults.hidden = true;
      alumniSearchInput.setAttribute('aria-expanded', 'false');
      return;
    }
    const matches = alumniDirectory.filter(entry => entry.name.toLocaleLowerCase().includes(query));
    if (!matches.length) {
      const empty = document.createElement('p');
      empty.className = 'alumni-search-empty';
      empty.textContent = 'No alumni found with that name.';
      alumniSearchResults.append(empty);
    } else {
      matches.forEach(entry => {
        const result = document.createElement('button');
        result.type = 'button';
        result.className = 'alumni-search-result';
        result.setAttribute('role', 'option');
        result.textContent = entry.name;
        result.addEventListener('click', () => {
          openProfile(entry.key);
          alumniSearchResults.hidden = true;
          alumniSearchInput.setAttribute('aria-expanded', 'false');
        });
        alumniSearchResults.append(result);
      });
    }
    alumniSearchResults.hidden = false;
    alumniSearchInput.setAttribute('aria-expanded', 'true');
  };

  alumniSearchInput.addEventListener('input', renderAlumniSearch);
  alumniSearchInput.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      alumniSearchInput.value = '';
      renderAlumniSearch();
    }
    if (event.key === 'Enter') alumniSearchResults.querySelector('.alumni-search-result')?.click();
  });
}

profileDialog?.querySelector('.profile-close')?.addEventListener('click', () => profileDialog.close());
profileDialog?.addEventListener('click', event => {
  if (event.target === profileDialog) profileDialog.close();
});
profileDialog?.addEventListener('close', () => document.body.classList.remove('profile-open'));

window.addEventListener('scroll', requestRender, { passive: true });
window.addEventListener('resize', () => {
  requestRender();
  drawPeopleWire();
  fitProfileRole();
  fitAlbumCaptions();
});
window.addEventListener('load', () => {
  drawPeopleWire();
  fitAlbumCaptions();
}, { once: true });
reducedMotion.addEventListener?.('change', requestRender);

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const chapterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in-view');
      if (entry.target.dataset.region && researchNarrative) {
        researchNarrative.dataset.active = entry.target.dataset.region;
      }
    });
  }, { threshold: 0.42 });
  chapters.forEach(chapter => chapterObserver.observe(chapter));
} else {
  chapters.forEach(chapter => chapter.classList.add('in-view'));
}

startLandingTyping();
drawPeopleWire();
fitAlbumCaptions();
renderStory();
