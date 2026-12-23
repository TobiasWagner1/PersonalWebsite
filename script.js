// ===== Übersetzungen =====
const translations = {
  de: {
    'nav.about': 'Über mich',
    'nav.achievements': 'Erfolge',
    'nav.cv': 'Lebenslauf',
    'nav.projects': 'Projekte',
    'nav.skills': 'Fähigkeiten',
    'nav.contact': 'Kontakt',
    'hero.title': 'Hallo, ich bin Tobias',
    'hero.subtitle': 'Herzlich Willkommen auf meiner Website!',
    'about.heading': 'Über mich',
    'about.text1':
      'Im Frühjahr 2026 habe ich meine Matura abgeschlossen und wurde dann aufgrund ein paar unglücklicher Umstände in eine Art "Gap Year" gezwungen. Im Moment nutze ich die gewonnene Zeit, um mein IT Skillset auszubauen.',
    'about.text2':
      'Ich komme von einem stark naturwissenschaftlich orientierten Hintergrund und bin fasziniert von der Schnittstelle zwischen moderner Technologie und Naturwissenschaften (Stichwort: KI bei der Proteinmodellierung). Ab nächstem Jahr werde ich in diese Richtung auch ein Studium beginnen (CSE an der ETH). Wenn sich eine passende Chance ergibt, bin ich aber bereit, das Studium dafür abzusagen, es soll kein Hindernis sein.',
    'about.text3':
      'Da ich diesen Weg zwar spannend finde, ihn durch KI aber auch in gewissem Ausmaß als bedroht sehe, bin ich auch offen für Alternativen. Im Moment experimentiere ich dementsprechend auch viel mit Startup Ideen und eigenen Projekten herum. So oder so denke ich, dass Erfahrungen im tatsächlichen Berufsalltag immer wichtiger werden, weshalb ich mich sehr über (unbezahlte) Praktika freuen würde (Kontaktformular am Ende der Seite).',
    'news.heading': 'Aktuelles',
    'news.prev': 'Zurück',
    'news.next': 'Weiter',
    'news.legocrane.title': 'Claude steuert einen LEGO-Kran',
    'news.legocrane.text': 'Ich habe einen Kran aus LEGO Mindstorms gebaut, den Claude über meine Handykamera und selbst geschriebenen Code steuert. Hier mein Bericht:',
    'news.legocrane.download': 'Report LEGO Crane.docx herunterladen',
    'news.picoradar.title': 'Raspberry Pi Pico: Ultraschall-Radar',
    'news.picoradar.text': 'Mein erstes Mikrocontroller-Projekt: ein kleines Radar, einmal in MicroPython und einmal in C. Hier mein Bericht:',
    'news.picoradar.download': 'Report Pico Radar.docx herunterladen',
    'news.higgsfield.title': 'Claude x Higgsfield',
    'news.higgsfield.text': 'Ich habe Claude mit dem KI-Videogenerator Higgsfield verbunden und damit ein Promo-Video für Squadmode erstellt. Hier mein Bericht:',
    'news.higgsfield.download': 'Report Claude x Higgsfield.docx herunterladen',
    'news.localai.title': 'Lokale KI: Experimente mit Ollama',
    'news.localai.text': 'Zwei kleine Python-Experimente mit KI-Modellen, die direkt auf meinem Laptop laufen. Hier mein Bericht:',
    'news.localai.download': 'Report Local AI.docx herunterladen',
    'news.cs50x.title': 'Harvard CS50x: Start mit (echter) Informatik',
    'news.cs50x.text': 'Nach Python ein Blick unter die Haube: C, SQL & Co. Hier meine ersten Eindrücke:',
    'news.cs50x.download': 'Report CS50x.docx herunterladen',
    'news.cs50p.title': 'Harvard CS50P (fast) abgeschlossen',
    'news.cs50p.text': 'Den Großteil von Harvards Python-Kurs CS50P habe ich abgeschlossen. Hier mein Fazit:',
    'news.cs50p.download': 'Report CS50P.docx herunterladen',
    'news.squadmode.title': 'Mein erstes SaaS: Squadmode',
    'news.squadmode.text': 'Ich habe eine erste SaaS-Applikation gebaut, vom Grundgerüst bis zum fertigen Pitch Deck (mit Claude).',
    'news.squadmode.download': 'Report Squadmode.docx herunterladen',
    'news.n8n.title': 'n8n im Test',
    'news.n8n.text': 'Ich habe n8n getestet',
    'news.n8n.download': 'Report n8n.docx herunterladen',
    'news.hermes.title': 'Testphase von Hermes Agent abgeschlossen',
    'news.hermes.text': 'Über die letzten Monate habe ich einen Hermes Agenten getestet. Hier mein Fazit:',
    'news.hermes.download': 'Report Hermes Agent.docx herunterladen',
    'achievements.heading': 'Aktuelle Erfolge',
    'achievements.erwinwenzl.title': 'Erwin Wenzl Preis',
    'achievements.erwinwenzl.text':
      'Hauptpreis in der Kategorie Schule beim Erwin Wenzl Preis 2026, dotiert mit 700 €.',
    'achievements.erwinwenzl.alt': 'Verleihung des Erwin Wenzl Preises',
    'achievements.matura.grade': '1,0',
    'achievements.matura.title': 'Matura mit 1,0',
    'achievements.matura.text': 'Abschluss der Matura mit ausgezeichnetem Erfolg (Note 1,0).',
    'achievements.hansriegel.title': 'Hans Riegel Fachpreis',
    'achievements.hansriegel.text':
      'Auszeichnung für meine Abschlussarbeit mit dem Hans Riegel Fachpreis, dotiert mit 400 €.',
    'achievements.hansriegel.download': 'Abschlussarbeit als PDF herunterladen',
    'achievements.hansriegel.alt': 'Verleihung des Hans Riegel Fachpreises',
    'achievements.youngscience.alt': 'Agarplatte mit Hemmhöfen',
    'achievements.youngscience.caption': 'Illustration',
    'achievements.youngscience.title': '3. Platz Young Science - Jugend innovativ',
    'achievements.youngscience.text':
      'Die steigende Antibiotikaresistenz von Bakterien ist eine der größten Herausforderungen der aktuellen Medizin. In einem Wahlpflichtfach hat unser Team mit alternativen Mitteln (zB. Pechsalbe) und naturwissenschaftlichen Methoden (zB. Agardiffusionstest) nach Lösungen gesucht.',
    'cv.heading': 'Lebenslauf',
    'cv.item1.date': 'Frühjahr 2026 – heute',
    'cv.item1': '"Gap Year"',
    'cv.item2.date': '2018 – 2026',
    'cv.item2': 'BRG Schloss Wagrain Vöcklabruck',
    'projects.heading': 'Projekte',
    'projects.item1.title': 'Coding Grundlagen',
    'projects.item1.text':
      'Auch wenn ich kein reiner Softwareentwickler sein möchte, halte ich gewisse Grundlagen für essenziell. Im Moment nutze ich die Harvard online Kurse CS50P und CS50x um einen Überblick für Python bzw. generell Computer Science zu bekommen.',
    'projects.item2.title': 'Künstliche Intelligenz in der Entwicklung',
    'projects.item2.text':
      'Um ein fundamentales Verständnis für die Funktionsweise von KI aufzubauen, besuche ich seit Oktober Vorlesungen des Bachelors Artificial Intelligence an der JKU.',
    'projects.item3.title': 'Künstliche Intelligenz als Anwender',
    'projects.item3.text':
      'Künstliche Intelligenz zu verstehen ist die eine Sache, sie effektiv anzuwenden die andere. Auf einem Hostinger Server habe ich einen Hermes Agenten und n8n getestet. In naher Zukunft will ich mir auch Openclaw genauer ansehen.',
    'skills.heading': 'Fähigkeiten',
    'skills.item1': 'Public Speaking',
    'skills.item2': 'Naturwissenschaften (fundiertes Wissen aufgrund Schwerpunkt in der Schule)',
    'skills.item3': 'Hoffentlich bald: Naturwissenschaften x KI',
    'contact.heading': 'Kontakt',
    'contact.name': 'Dein Name',
    'contact.email': 'Deine E-Mail',
    'contact.message': 'Deine Nachricht',
    'contact.send': 'Senden',
    'contact.sending': 'Wird gesendet...',
    'contact.success': 'Danke für deine Nachricht! Ich melde mich bald bei dir.',
    'contact.error':
      'Da ist leider etwas schiefgelaufen. Schreib mir gerne direkt an tobmowagner@gmail.com.',
  },
  en: {
    'nav.about': 'About',
    'nav.achievements': 'Achievements',
    'nav.cv': 'CV',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',
    'hero.title': "Hi, I'm Tobias",
    'hero.subtitle': 'Welcome to my website!',
    'about.heading': 'About me',
    'about.text1':
      'In spring 2026 I finished secondary school (Matura) and, due to a few unfortunate circumstances, was then forced into a kind of "gap year". Right now I\'m using this time to build up my IT skillset.',
    'about.text2':
      'I come from a strongly science-oriented background and am fascinated by the intersection of modern technology and the natural sciences (keyword: AI in protein modeling). Starting next year I\'ll begin a degree in this direction (CSE at ETH). If a fitting opportunity comes up, though, I\'m willing to call off the degree for it, it shouldn\'t be an obstacle.',
    'about.text3':
      'While I find this path exciting, I also see it as threatened by AI to a certain extent, so I\'m open to alternatives as well. Accordingly, I\'m currently experimenting a lot with startup ideas and my own projects. Either way, I believe that experience in an actual work environment is becoming more and more important, which is why I\'d be very happy about (unpaid) internships (contact form at the bottom of the page).',
    'news.heading': 'Latest',
    'news.prev': 'Previous',
    'news.next': 'Next',
    'news.legocrane.title': 'Claude controls a LEGO crane',
    'news.legocrane.text': 'I built a crane from LEGO Mindstorms that Claude controls using my phone camera and its own code. Here is my report:',
    'news.legocrane.download': 'Download LEGO Crane report (.docx)',
    'news.picoradar.title': 'Raspberry Pi Pico: ultrasonic radar',
    'news.picoradar.text': 'My first microcontroller project: a small radar, written once in MicroPython and once in C. Here is my report:',
    'news.picoradar.download': 'Download Pico Radar report (.docx)',
    'news.higgsfield.title': 'Claude x Higgsfield',
    'news.higgsfield.text': 'I connected Claude to the AI video generator Higgsfield and used it to create a promo video for Squadmode. Here is my report:',
    'news.higgsfield.download': 'Download Claude x Higgsfield report (.docx)',
    'news.localai.title': 'Local AI: Experiments with Ollama',
    'news.localai.text': 'Two small Python experiments with AI models running directly on my laptop. Here is my report:',
    'news.localai.download': 'Download Local AI report (.docx)',
    'news.cs50x.title': 'Harvard CS50x: Starting with (real) CS',
    'news.cs50x.text': 'After Python, a look under the hood: C, SQL & co. Here are my first impressions:',
    'news.cs50x.download': 'Download CS50x report (.docx)',
    'news.cs50p.title': 'Harvard CS50P (almost) completed',
    'news.cs50p.text': "I've completed most of Harvard's Python course CS50P. Here are my conclusions:",
    'news.cs50p.download': 'Download CS50P report (.docx)',
    'news.squadmode.title': 'My first SaaS: Squadmode',
    'news.squadmode.text': 'I built my first SaaS application, from the basic framework to the finished pitch deck (with Claude).',
    'news.squadmode.download': 'Download Squadmode report (.docx)',
    'news.n8n.title': 'Testing n8n',
    'news.n8n.text': 'I tested n8n',
    'news.n8n.download': 'Download n8n report (.docx)',
    'news.hermes.title': 'Hermes Agent testing phase completed',
    'news.hermes.text': 'Over the past few months, I tested a Hermes agent. Here are my conclusions:',
    'news.hermes.download': 'Download Hermes Agent report (.docx)',
    'achievements.heading': 'Recent Achievements',
    'achievements.erwinwenzl.title': 'Erwin Wenzl Preis',
    'achievements.erwinwenzl.text':
      'Main prize in the School category of the Erwin Wenzl Preis 2026, with prize money of €700.',
    'achievements.erwinwenzl.alt': 'Erwin Wenzl Preis award ceremony',
    'achievements.matura.grade': '1.0',
    'achievements.matura.title': 'Graduated with a perfect 1.0',
    'achievements.matura.text':
      'Graduated from secondary school (Matura) with distinction, achieving the top grade of 1.0.',
    'achievements.hansriegel.title': 'Hans Riegel Fachpreis',
    'achievements.hansriegel.text':
      'Awarded the Hans Riegel Fachpreis for my final thesis, with prize money of €400.',
    'achievements.hansriegel.download': 'Download thesis (PDF)',
    'achievements.hansriegel.alt': 'Hans Riegel Fachpreis award ceremony',
    'achievements.youngscience.alt': 'Agar plate with inhibition zones',
    'achievements.youngscience.caption': 'Illustration',
    'achievements.youngscience.title': '3rd place Young Science - Jugend innovativ',
    'achievements.youngscience.text':
      "Rising antibiotic resistance in bacteria is one of the biggest challenges facing modern medicine. In an elective course, our team searched for solutions using alternative remedies (e.g. pitch ointment) and scientific methods (e.g. agar diffusion tests).",
    'cv.heading': 'CV',
    'cv.item1.date': 'Spring 2026 – present',
    'cv.item1': '"Gap Year"',
    'cv.item2.date': '2018 – 2026',
    'cv.item2': 'BRG Schloss Wagrain Vöcklabruck',
    'projects.heading': 'Projects',
    'projects.item1.title': 'Coding fundamentals',
    'projects.item1.text':
      "Even though I don't want to become a pure software developer, I consider certain fundamentals essential. Right now I'm using Harvard's online courses CS50P and CS50x to get an overview of Python and computer science in general.",
    'projects.item2.title': 'AI in development',
    'projects.item2.text':
      "To build a fundamental understanding of how AI works, I've been attending lectures from the Artificial Intelligence bachelor's program at JKU since October.",
    'projects.item3.title': 'AI as a user',
    'projects.item3.text':
      "Understanding artificial intelligence is one thing, using it effectively is another. I tested a Hermes agent and n8n on a Hostinger server. In the near future I also want to take a closer look at Openclaw.",
    'skills.heading': 'Skills',
    'skills.item1': 'Public speaking',
    'skills.item2': 'Natural sciences (solid knowledge from my school specialization)',
    'skills.item3': 'Hopefully soon: natural sciences x AI',
    'contact.heading': 'Contact',
    'contact.name': 'Your name',
    'contact.email': 'Your email',
    'contact.message': 'Your message',
    'contact.send': 'Send',
    'contact.sending': 'Sending...',
    'contact.success': "Thanks for your message! I'll get back to you soon.",
    'contact.error': 'Something went wrong. Feel free to email me directly at tobmowagner@gmail.com.',
  },
};

function applyLanguage(lang) {
  const dict = translations[lang] || translations.de;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const key = el.getAttribute('data-i18n-alt');
    if (dict[key] !== undefined) {
      el.setAttribute('alt', dict[key]);
    }
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (dict[key] !== undefined) {
      el.setAttribute('aria-label', dict[key]);
    }
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  try {
    localStorage.setItem('preferredLanguage', lang);
  } catch (e) {
    // localStorage evtl. nicht verfügbar - kein Problem, Auswahl gilt nur für diesen Besuch
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Sprache laden (gespeicherte Auswahl oder Deutsch als Standard)
  let savedLang = 'de';
  try {
    savedLang = localStorage.getItem('preferredLanguage') || 'de';
  } catch (e) {
    savedLang = 'de';
  }
  applyLanguage(savedLang);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  // Mobiles Hamburger-Menü
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('active');
      navToggle.classList.toggle('active', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navToggle.setAttribute('aria-label', isOpen ? 'Menü schließen' : 'Menü öffnen');
    });

    // Menü automatisch schließen, wenn ein Link angeklickt wird
    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Menü öffnen');
      });
    });
  }

  // Aktuelles-Slider (Pfeile + Wischen)
  const newsTrack = document.getElementById('news-track');
  const newsPrev = document.getElementById('news-prev');
  const newsNext = document.getElementById('news-next');

  if (newsTrack && newsPrev && newsNext) {
    const step = () => {
      const card = newsTrack.querySelector('.sample');
      const gap = parseFloat(getComputedStyle(newsTrack).columnGap) || 0;
      return card ? card.getBoundingClientRect().width + gap : newsTrack.clientWidth;
    };

    const updateArrows = () => {
      const maxScroll = newsTrack.scrollWidth - newsTrack.clientWidth;
      newsPrev.parentElement.hidden = maxScroll <= 2;
      newsPrev.disabled = newsTrack.scrollLeft <= 2;
      newsNext.disabled = newsTrack.scrollLeft >= maxScroll - 2;
    };

    newsPrev.addEventListener('click', () => newsTrack.scrollBy({ left: -step(), behavior: 'smooth' }));
    newsNext.addEventListener('click', () => newsTrack.scrollBy({ left: step(), behavior: 'smooth' }));
    newsTrack.addEventListener('scroll', updateArrows, { passive: true });
    window.addEventListener('resize', updateArrows);
    updateArrows();
  }

  // Kontaktformular
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const currentLang = document.documentElement.lang === 'en' ? 'en' : 'de';
      const t = translations[currentLang];

      const submitButton = contactForm.querySelector('button[type="submit"]');
      const formData = new FormData(contactForm);

      submitButton.disabled = true;
      submitButton.textContent = t['contact.sending'];
      formStatus.textContent = '';
      formStatus.className = 'form-status';

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' },
        });

        if (response.ok) {
          formStatus.textContent = t['contact.success'];
          formStatus.classList.add('success');
          contactForm.reset();
        } else {
          throw new Error('Formspree hat einen Fehler zurückgegeben.');
        }
      } catch (error) {
        formStatus.textContent = t['contact.error'];
        formStatus.classList.add('error');
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = t['contact.send'];
      }
    });
  }
});