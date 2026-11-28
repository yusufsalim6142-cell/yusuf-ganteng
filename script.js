const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu, .nav-links');
const backToTop = document.querySelector('.back-to-top');
const dialog = document.querySelector('#content-dialog');
const dialogImage = document.querySelector('#dialog-image');
const dialogBody = document.querySelector('#dialog-body');
const dialogClose = document.querySelector('.dialog-close');
const dialogPrev = document.querySelector('.dialog-prev');
const dialogNext = document.querySelector('.dialog-next');
const galleryItems = [...document.querySelectorAll('.gallery-item')];
let currentGalleryIndex = 0;
let dialogMode = '';

const stories = {
  tim: {
    category: 'Persahabatan · 3 menit baca',
    title: 'Satu tim, banyak tawa',
    image: 'assets/tim-shelter.jpg',
    alt: 'Sekelompok sahabat berpose bersama di area berteduh',
    paragraphs: [
      'Ada tempat yang tidak kita rencanakan, tetapi justru menjadi salah satu bagian paling hangat dari perjalanan. Area berteduh itu sederhana. Hanya atap, bangku kayu, dan suara orang-orang yang terus berbicara.',
      'Kita berhenti sejenak untuk melepas lelah. Seseorang bercanda, yang lain tertawa, lalu kamera kebetulan menangkap semuanya. Tidak ada pose yang terlalu serius—dan mungkin itu yang membuat foto terasa hidup.',
      'Satu tim tidak selalu berarti sepakat dalam segala hal. Terkadang kita hanya saling menemani, berbagi cerita, dan memastikan tidak ada yang tertinggal. Tawa di sore itu adalah cara kami mengucapkan terima kasih kepada perjalanan.'
    ],
    quote: 'Teman yang baik membuat jeda terasa seperti bagian terbaik dari perjalanan.'
  },
  jalan: {
    category: 'Perjalanan · 4 menit baca',
    title: 'Di jalan, kita menemukan cerita',
    image: 'assets/perjalanan-01.jpg',
    alt: 'Sahabat berjalan bersama menikmati perjalanan',
    paragraphs: [
      'Kadang tujuan bukan hal yang paling penting. Yang tersimpan justru adalah langkah-langkah di tengah jalan: percakapan ringan, udara yang bergerak, dan seseorang yang berjalan di samping kita.',
      'Perjalanan memberi ruang untuk saling mengenal lagi. Cerita yang biasanya tersimpan di kepala akhirnya keluar satu per satu, diselingi jeda dan tawa yang tidak perlu dijelaskan.',
      'Ketika tiba, kami tidak merasa perjalanan selesai. Sebagian dari kami masih berada di jalan itu—menikmati satu sore tanpa terburu-buru.'
    ],
    quote: 'Jalan yang sama bisa menjadi cerita baru ketika ditempuh bersama.'
  },
  siang: {
    category: 'Kenangan · 2 menit baca',
    title: 'Siang yang tak kunjung usai',
    image: 'assets/kolam-02.jpg',
    alt: 'Dua sahabat bermain air di kolam',
    paragraphs: [
      'Siang itu terasa panjang dengan cara yang menyenangkan. Air, cahaya, dan suara tawa saling bertemu tanpa banyak rencana.',
      'Kami pikir masih punya banyak waktu. Namun hari selalu pandai mempercepat langkahnya ketika kita sedang bahagia. Sebelum sempat sadar, sore mulai turun.',
      'Foto ini menyimpan sebagian dari rasa yang tidak sempat kami sebut saat itu: ringan, dekat, dan sangat ingin diulang.'
    ],
    quote: 'Ada hari yang selesai terlalu cepat, tetapi sisa hangatnya bertahan lama.'
  }
};

const journals = {
  pulang: {
    category: 'Jurnal · Perjalanan',
    title: 'Pulang bukan berarti perjalanan selesai.',
    paragraphs: [
      'Saat kita pulang, tas dibuka dan debu perjalanan diperiksa satu per satu. Ada kaos yang belum kering, tiket yang terselip, dan foto yang belum sempat dipilih.',
      'Tetapi perjalanan sesungguhnya belum sepenuhnya berakhir. Cerita terus berjalan dalam percakapan, dalam foto yang dikirim berulang kali, dan dalam rencana untuk pergi lagi.',
      'Mungkin itulah arti pulang: membawa sedikit bagian dari jalan agar tidak hilang.'
    ],
    quote: 'Kita pulang dengan barang, tetapi kembali dengan cerita.'
  },
  orang: {
    category: 'Jurnal · Persahabatan',
    title: 'Orang yang tepat membuat jalan terasa singkat.',
    paragraphs: [
      'Ada orang yang hadir tanpa banyak ucapan, tetapi kehadirannya mengubah suasana. Mereka mengingatkan kita minum, tertawa, dan berhenti sebentar ketika jalan terasa terlalu panjang.',
      'Persahabatan tidak selalu tampak sebagai kejadian besar. Sering kali ia berupa hal kecil: tempat duduk yang disisakan, cerita yang didengarkan, dan kabar yang ditanyakan dengan tulus.',
      'Ketika perjalanan berakhir, orang-orang inilah yang membuatnya terasa berarti.'
    ],
    quote: 'Tujuan membawa kita pergi; persahabatan membuat kita ingin kembali.'
  },
  kembali: {
    category: 'Jurnal · Kenangan',
    title: 'Mengenang adalah cara lain untuk kembali.',
    paragraphs: [
      'Membuka album foto itu seperti membuka pintu yang lama. Tiba-tiba kita mendengar suara di dalam gambar, merasakan cuaca hari itu, dan ingat bagaimana rasanya berada di sana.',
      'Tidak semua kenangan perlu dijelaskan panjang lebar. Kadang satu potongan gambar sudah cukup untuk mengembalikan perasaan yang pernah ada.',
      'Karena itu foto disimpan. Bukan agar kita terus hidup di masa lalu, melainkan agar kita tidak kehilangan bagian dari diri yang pernah bahagia di sana.'
    ],
    quote: 'Sebuah foto kecil dapat menjadi jalan pulang yang besar.'
  }
};

document.querySelector('#year').textContent = new Date().getFullYear();

function closeMenu() {
  document.body.classList.remove('nav-open');
  header.classList.remove('nav-active');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Buka menu');
}

menuToggle.addEventListener('click', () => {
  const isOpen = document.body.classList.toggle('nav-open');
  header.classList.toggle('nav-active', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Tutup menu' : 'Buka menu');
});

navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && document.body.classList.contains('nav-open')) {
    closeMenu();
  }
});

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 24);
  backToTop.classList.toggle('visible', window.scrollY > 650);
}, { passive: true });

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item, index) => {
    item.classList.add('will-reveal');
    item.style.transitionDelay = `${Math.min(index % 3, 2) * 80}ms`;
    revealObserver.observe(item);
  });
}

const sectionLinks = [...document.querySelectorAll('.nav-links a')];
const trackedSections = sectionLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        sectionLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: '-30% 0px -60% 0px', threshold: 0 });

  trackedSections.forEach(section => sectionObserver.observe(section));
}

function setDialogImage(src, alt) {
  dialogImage.src = src;
  dialogImage.alt = alt;
}

function openDialog(mode, content, image) {
  dialogMode = mode;
  dialog.dataset.mode = mode;
  dialogBody.innerHTML = content;
  dialogImage.hidden = !image;
  if (image) {
    setDialogImage(image.src, image.alt);
  } else {
    dialogImage.removeAttribute('src');
    dialogImage.alt = '';
  }
  if (!dialog.open) dialog.showModal();
  document.body.classList.add('dialog-open');
  dialog.scrollTop = 0;
}

function openStory(key) {
  const story = stories[key];
  if (!story) return;
  openDialog('story', `
    <p class="dialog-kicker">${story.category}</p>
    <h2 id="dialog-title">${story.title}</h2>
    ${story.paragraphs.map(paragraph => `<p>${paragraph}</p>`).join('')}
    <p><em>“${story.quote}”</em></p>
  `, { src: story.image, alt: story.alt });
}

function openJournal(key) {
  const journal = journals[key];
  if (!journal) return;
  openDialog('journal', `
    <p class="dialog-kicker">${journal.category}</p>
    <h2 id="dialog-title">${journal.title}</h2>
    ${journal.paragraphs.map(paragraph => `<p>${paragraph}</p>`).join('')}
    <p><em>“${journal.quote}”</em></p>
  `);
}

function showGallery(index) {
  currentGalleryIndex = (index + galleryItems.length) % galleryItems.length;
  const item = galleryItems[currentGalleryIndex];
  const image = item.querySelector('img');
  openDialog('gallery', `
    <p class="dialog-kicker">Galeri · ${String(currentGalleryIndex + 1).padStart(2, '0')} / ${String(galleryItems.length).padStart(2, '0')}</p>
    <h2 id="dialog-title">${item.dataset.caption}</h2>
  `, { src: item.dataset.image, alt: image.alt });
}

document.querySelectorAll('[data-story]').forEach(button => {
  button.addEventListener('click', () => openStory(button.dataset.story));
});

document.querySelectorAll('[data-journal]').forEach(button => {
  button.addEventListener('click', () => openJournal(button.dataset.journal));
});

galleryItems.forEach((item, index) => {
  item.addEventListener('click', () => showGallery(index));
});

dialogClose.addEventListener('click', () => dialog.close());
dialogPrev.addEventListener('click', () => showGallery(currentGalleryIndex - 1));
dialogNext.addEventListener('click', () => showGallery(currentGalleryIndex + 1));

dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

dialog.addEventListener('close', () => {
  document.body.classList.remove('dialog-open');
  dialogImage.removeAttribute('src');
  dialogMode = '';
});

dialog.addEventListener('keydown', event => {
  if (dialogMode !== 'gallery') return;
  if (event.key === 'ArrowLeft') showGallery(currentGalleryIndex - 1);
  if (event.key === 'ArrowRight') showGallery(currentGalleryIndex + 1);
});

const newsletterForm = document.querySelector('#newsletter-form');
const formStatus = document.querySelector('#form-status');
newsletterForm.addEventListener('submit', event => {
  event.preventDefault();
  const email = new FormData(newsletterForm).get('email').trim();
  try {
    localStorage.setItem('yusufSalimEmail', email);
    formStatus.textContent = 'Alamat tersimpan di browser ini. Terima kasih sudah ikut bercerita.';
  } catch {
    formStatus.textContent = 'Browser tidak mengizinkan penyimpanan lokal. Data belum disimpan.';
  }
  newsletterForm.reset();
});
