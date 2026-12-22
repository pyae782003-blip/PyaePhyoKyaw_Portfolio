/**
 * PYAE PHYO KYAW (PETER) - PERSONAL PORTFOLIO SCRIPT
 * Modern, Interactive, Dark/Red/White Themed Experience
 */

document.addEventListener('DOMContentLoaded', () => {
  initParticleCanvas();
  initTypingEffect();
  initNavbarScroll();
  initMobileMenu();
  initSkillFilter();
  initAiChatSimulator();
  initProjectModals();
  initCvModal();
  initClipboardAndContact();
  // === New Enhancements ===
  initEaglePet();
  initCursorGlow();
  initScrollReveal();
  initAiTicker();
});

/* ===================================================================
   1. AMBIENT PARTICLE CANVAS (Red / White Constellation)
   =================================================================== */
function initParticleCanvas() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = Math.min(Math.floor(window.innerWidth / 18), 70);

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.7;
      this.vy = (Math.random() - 0.5) * 0.7;
      this.radius = Math.random() * 2 + 1;
      // Alternate between neon crimson red and bright white
      this.color = Math.random() > 0.4 ? 'rgba(255, 36, 66, ' : 'rgba(255, 255, 255, ';
      this.alpha = Math.random() * 0.5 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color + this.alpha + ')';
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    // Draw connecting lines between nearby particles
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          const lineAlpha = (1 - dist / 120) * 0.15;
          ctx.strokeStyle = `rgba(255, 36, 66, ${lineAlpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    particles.forEach((p) => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(render);
  }

  render();
}

/* ===================================================================
   2. TYPING EFFECT IN HERO
   =================================================================== */
function initTypingEffect() {
  const typingEl = document.getElementById('typing-text');
  if (!typingEl) return;

  const phrases = [
    'AI Content Creator',
    'Generative Video & Kling AI Production',
    'AI Architecture & Conversational Engineering',
    'Creative Design (Figma, Canva & CapCut)',
    'Double Degree Graduate (First Class Honours)',
    'Strategic AI Integration & Workflows'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 70;

  function type() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typingEl.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 35;
    } else {
      typingEl.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 80;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at end
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 500; // Pause before next word
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* ===================================================================
   3. NAVBAR SCROLL & ACTIVE LINK HIGHLIGHTING
   =================================================================== */
function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-item');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll spy
    let currentSection = '';
    sections.forEach((sec) => {
      const secTop = sec.offsetTop - 140;
      const secHeight = sec.offsetHeight;
      if (window.scrollY >= secTop && window.scrollY < secTop + secHeight) {
        currentSection = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ===================================================================
   4. MOBILE NAVIGATION TOGGLE & BACKDROP
   =================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const backdrop = document.getElementById('nav-backdrop');
  if (!toggleBtn || !navMenu) return;

  function closeMenu() {
    navMenu.classList.remove('open');
    if (backdrop) backdrop.classList.remove('active');
    document.body.classList.remove('nav-locked');
    const icon = toggleBtn.querySelector('i');
    if (icon) icon.className = 'fa-solid fa-bars';
  }

  function openMenu() {
    navMenu.classList.add('open');
    if (backdrop) backdrop.classList.add('active');
    document.body.classList.add('nav-locked');
    const icon = toggleBtn.querySelector('i');
    if (icon) icon.className = 'fa-solid fa-xmark';
  }

  toggleBtn.addEventListener('click', () => {
    if (navMenu.classList.contains('open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  if (backdrop) {
    backdrop.addEventListener('click', closeMenu);
  }

  navMenu.querySelectorAll('.nav-item').forEach((item) => {
    item.addEventListener('click', closeMenu);
  });

  const mobileContactBtn = document.getElementById('mobile-contact-btn');
  if (mobileContactBtn) {
    mobileContactBtn.addEventListener('click', closeMenu);
  }
}

/* ===================================================================
   5. SKILL FILTERING TABS
   =================================================================== */
function initSkillFilter() {
  const tabs = document.querySelectorAll('.skill-tab');
  const cards = document.querySelectorAll('.skill-card');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      cards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || filter === cat) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 20);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(10px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

/* ===================================================================
   6. INTERACTIVE AI CHAT SIMULATOR (PETER'S PERSONA)
   =================================================================== */
function initAiChatSimulator() {
  const chatForm = document.getElementById('chat-form');
  const chatInput = document.getElementById('chat-input');
  const chatMessages = document.getElementById('chat-messages');
  if (!chatForm || !chatInput || !chatMessages) return;

  // Preset knowledge base about Peter
  const knowledge = {
    education: `🎓 <strong>Academic Credentials &amp; Degrees (Completed Double Degree):</strong><br>
    • <strong>B.Sc. Business Computing &amp; Information Systems:</strong> University of Central Lancashire — <strong>First Class Honours</strong><br>
    • <strong>Bachelor in Digital Innovation Technology (DTI):</strong> Kasem Bundit University — <strong>GPA 3.51 / 4.0</strong><br>
    • <strong>NCC Level 5 Diploma:</strong> Strategy First University (2024–2025) — <strong>GPA 4.0 / 4.0</strong><br>
    • <strong>NCC Level 4 Diploma:</strong> Strategy First University (2023–2024) — <strong>GPA 3.87 / 4.0</strong><br>
    • <strong>General Educational Development (GED):</strong> Crown Education (2022–2023) — Completed 30 March 2023`,

    studio: `🎬 <strong>Experience &amp; Generative Video Production:</strong><br>
    • <strong>AI Content Creator · Burmese AI Studio (3 months):</strong> Produced AI-generated content for the studio, applying generative video and visual tools within a collaborative creative workflow.<br>
    • <strong>Kling AI Visual Production:</strong> Produces story videos, high-conversion advertisements, and immersive music-video narratives.<br>
    • <strong>Portfolio:</strong> <a href="https://pyaephyokyaw2026.netlify.app/" target="_blank" style="color:#ff2442;text-decoration:underline;">https://pyaephyokyaw2026.netlify.app/</a>`,

    skills: `🤖 <strong>Technical &amp; Soft Skills:</strong><br>
    • <strong>AI Architecture &amp; Conversational Engineering:</strong> Building custom chatbots with Gemini, ChatGPT, Claude, and DeepSeek for seamless user interaction and automation.<br>
    • <strong>Generative Video &amp; Visual Production:</strong> Kling AI for story videos, high-conversion advertisements, and immersive music-video narratives.<br>
    • <strong>Creative Design &amp; Multimedia Tooling:</strong> Expert in Figma, Canva, and CapCut.<br>
    • <strong>Strategic AI Integration &amp; Workflows:</strong> Orchestrating emerging technologies and creative workflows.<br>
    • <strong>Soft Skills:</strong> Project Management, Teamwork, Time Management, Leadership, Effective Communication, Critical Thinking.<br>
    • <strong>Languages:</strong> Myanmar (Native), English (Intermediate).`,

    contact: `📬 <strong>Direct Contact Channels:</strong><br>
    • <strong>Phone:</strong> +66 98 795 9883<br>
    • <strong>Email:</strong> pyae782003@gmail.com<br>
    • <strong>Telegram:</strong> <a href="https://t.me/Pyae_Phyo_2003" target="_blank" style="color:#ff2442;">@Pyae_Phyo_2003</a><br>
    • <strong>Address:</strong> The Origin Interchange 209, Bangkok, Thailand<br>
    • <strong>Portfolio:</strong> <a href="https://pyaephyokyaw2026.netlify.app/" target="_blank" style="color:#ff2442;">pyaephyokyaw2026.netlify.app</a>`
  };

  function getAiResponse(userText) {
    const q = userText.toLowerCase();

    if (q.includes('edu') || q.includes('degree') || q.includes('gpa') || q.includes('university') || q.includes('uclan') || q.includes('school') || q.includes('honour')) {
      return knowledge.education;
    }
    if (q.includes('burmese') || q.includes('studio') || q.includes('experience') || q.includes('work') || q.includes('video') || q.includes('kling') || q.includes('ad') || q.includes('music') || q.includes('portfolio')) {
      return knowledge.studio;
    }
    if (q.includes('skill') || q.includes('model') || q.includes('gemini') || q.includes('claude') || q.includes('deepseek') || q.includes('chatgpt') || q.includes('tech') || q.includes('figma') || q.includes('canva') || q.includes('capcut') || q.includes('lang')) {
      return knowledge.skills;
    }
    if (q.includes('contact') || q.includes('hire') || q.includes('email') || q.includes('phone') || q.includes('telegram') || q.includes('reach') || q.includes('talk') || q.includes('address') || q.includes('location')) {
      return knowledge.contact;
    }

    return `Thank you for asking! Peter is an experienced <strong>AI Content Creator</strong> based in Bangkok, Thailand with a completed double degree (<strong>First Class Honours</strong> at University of Central Lancashire &amp; <strong>GPA 3.51/4.0</strong> in DTI at Kasem Bundit University). He worked at <strong>Burmese AI Studio</strong> and specializes in <strong>Kling AI</strong> video production and custom chatbots (Gemini, ChatGPT, Claude, DeepSeek). Feel free to ask about his education, experience, skills, or contact info!`;
  }

  function appendMessage(sender, htmlContent) {
    const msgDiv = document.createElement('div');
    msgDiv.className = `chat-msg ${sender === 'user' ? 'user-msg' : 'ai-msg'}`;

    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'chat-avatar';
    avatarDiv.innerHTML = sender === 'user' ? '<i class="fa-solid fa-user"></i>' : '<i class="fa-solid fa-robot"></i>';

    const bubbleDiv = document.createElement('div');
    bubbleDiv.className = 'chat-bubble';
    bubbleDiv.innerHTML = htmlContent;

    msgDiv.appendChild(avatarDiv);
    msgDiv.appendChild(bubbleDiv);
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function handleUserPrompt(promptText) {
    appendMessage('user', `<p>${escapeHtml(promptText)}</p>`);

    // Show simulated AI thinking
    const thinkingDiv = document.createElement('div');
    thinkingDiv.className = 'chat-msg ai-msg thinking';
    thinkingDiv.id = 'thinking-indicator';
    thinkingDiv.innerHTML = `
      <div class="chat-avatar"><i class="fa-solid fa-robot"></i></div>
      <div class="chat-bubble">
        <span class="typing-cursor">Searching Peter's Knowledge Base... <i class="fa-solid fa-gear fa-spin text-red"></i></span>
      </div>
    `;
    chatMessages.appendChild(thinkingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    setTimeout(() => {
      const indicator = document.getElementById('thinking-indicator');
      if (indicator) indicator.remove();

      const reply = getAiResponse(promptText);
      appendMessage('ai', `<p>${reply}</p>`);
    }, 600);
  }

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = chatInput.value.trim();
    if (!text) return;
    chatInput.value = '';
    handleUserPrompt(text);
  });

  // Quick prompt buttons
  document.querySelectorAll('.quick-prompt-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const prompt = btn.getAttribute('data-prompt');
      if (prompt) handleUserPrompt(prompt);
    });
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.innerText = text;
  return div.innerHTML;
}

/* ===================================================================
   7. PROJECT DETAILS MODALS
   =================================================================== */
function initProjectModals() {
  const modal = document.getElementById('project-modal');
  const closeBtn = document.getElementById('close-project-btn');
  const modalTitle = document.getElementById('modal-project-title');
  const modalContent = document.getElementById('modal-project-content');
  if (!modal || !closeBtn || !modalContent) return;

  const projectData = {
    studio: {
      title: 'AI Content Creator — Burmese AI Studio (3 Months)',
      image: 'assets/img/kling_video.jpg',
      content: `
        <div style="margin-bottom: 20px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,36,66,0.3);">
          <img src="assets/img/kling_video.jpg" style="width: 100%; display: block;" alt="Burmese AI Studio Content Production">
        </div>
        <h4 style="font-size: 1.25rem; color: #fff; margin-bottom: 10px;">Experience Overview</h4>
        <p style="color: #9aa1b5; margin-bottom: 16px; line-height: 1.7;">
          Worked as an <strong>AI Content Creator</strong> at <strong>Burmese AI Studio</strong> for 3 months, producing AI-generated content for the studio by applying generative video and visual tools within a collaborative creative workflow.
        </p>
        <h4 style="font-size: 1.1rem; color: #fff; margin-bottom: 10px;">Core Contributions:</h4>
        <ul style="color: #f1f3f9; padding-left: 20px; margin-bottom: 20px; line-height: 1.8;">
          <li><strong>AI-Generated Content:</strong> Created engaging generative video and visual assets tailored to studio briefs.</li>
          <li><strong>Generative Video &amp; Visual Tooling:</strong> Applied Kling AI, Figma, Canva, and CapCut across end-to-end production.</li>
          <li><strong>Collaborative Workflow:</strong> Worked closely with creative teammates to balance technical precision with innovative aesthetics.</li>
        </ul>
        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
          <a href="https://pyaephyokyaw2026.netlify.app/" target="_blank" rel="noopener noreferrer" class="btn-primary-glow btn-sm">
            <i class="fa-solid fa-globe"></i> View Portfolio
          </a>
        </div>
      `
    },
    architecture: {
      title: 'AI Architecture & Conversational Engineering',
      image: 'assets/img/ai_architecture.jpg',
      content: `
        <div style="margin-bottom: 20px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,36,66,0.3);">
          <img src="assets/img/ai_architecture.jpg" style="width: 100%; display: block;" alt="AI Architecture">
        </div>
        <h4 style="font-size: 1.25rem; color: #fff; margin-bottom: 10px;">Architectural Highlights</h4>
        <p style="color: #9aa1b5; margin-bottom: 16px; line-height: 1.7;">
          Building custom chatbots with <strong>Gemini, ChatGPT, Claude, and DeepSeek</strong> for seamless user interaction and workflow automation, balancing technical precision with practical business impact.
        </p>
        <h4 style="font-size: 1.1rem; color: #fff; margin-bottom: 10px;">Key Engineering Features:</h4>
        <ul style="color: #f1f3f9; padding-left: 20px; margin-bottom: 20px; line-height: 1.8;">
          <li><strong>Multi-Model Chatbot Engineering:</strong> Orchestrating Gemini, ChatGPT, Claude, and DeepSeek for reliable, context-aware conversations.</li>
          <li><strong>Strategic AI Workflows:</strong> Connecting emerging AI tools into automated creative and operational pipelines.</li>
          <li><strong>Seamless User Interaction:</strong> Designing responsive, structured conversational experiences that solve business challenges.</li>
        </ul>
        <a href="#contact" class="btn-primary-glow btn-sm" onclick="document.getElementById('project-modal').classList.remove('open')">
          <i class="fa-regular fa-envelope"></i> Inquire About Custom Chatbot Architecture
        </a>
      `
    },
    kling: {
      title: 'Generative Video & Visual Production — Kling AI',
      image: 'assets/img/kling_video.jpg',
      content: `
        <div style="margin-bottom: 20px; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,36,66,0.3);">
          <img src="assets/img/kling_video.jpg" style="width: 100%; display: block;" alt="Kling AI Video Production">
        </div>
        <h4 style="font-size: 1.25rem; color: #fff; margin-bottom: 10px;">Creative Workflow &amp; Methodology</h4>
        <p style="color: #9aa1b5; margin-bottom: 16px; line-height: 1.7;">
          Using <strong>Kling AI</strong> to produce story videos, high-conversion advertisements, and immersive music-video narratives, backed by expert creative design and multimedia tooling in <strong>Figma, Canva, and CapCut</strong>.
        </p>
        <h4 style="font-size: 1.1rem; color: #fff; margin-bottom: 10px;">Production Capabilities:</h4>
        <ul style="color: #f1f3f9; padding-left: 20px; margin-bottom: 20px; line-height: 1.8;">
          <li><strong>Story Videos &amp; Music-Video Narratives:</strong> Crafting immersive, AI-driven digital storytelling with consistent visuals.</li>
          <li><strong>High-Conversion Advertisements:</strong> Producing visually compelling commercial content tailored for engagement.</li>
          <li><strong>Design &amp; Post-Production:</strong> Turning complex ideas into polished deliverables with Figma, Canva, and CapCut.</li>
        </ul>
        <a href="https://pyaephyokyaw2026.netlify.app/" target="_blank" rel="noopener noreferrer" class="btn-primary-glow btn-sm">
          <i class="fa-solid fa-globe"></i> Visit Portfolio
        </a>
      `
    }
  };

  document.querySelectorAll('.view-details-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-project');
      const data = projectData[key];
      if (!data) return;

      modalTitle.innerHTML = `<i class="fa-solid fa-film text-red"></i> ${data.title}`;
      modalContent.innerHTML = data.content;
      modal.classList.add('open');
    });
  });

  closeBtn.addEventListener('click', () => modal.classList.remove('open'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });
}

/* ===================================================================
   8. CV MODAL & PRINT HANDLER
   =================================================================== */
function initCvModal() {
  const cvModal = document.getElementById('cv-modal');
  const openBtn = document.getElementById('open-cv-btn');
  const mobileOpenBtn = document.getElementById('mobile-cv-btn');
  const closeBtn = document.getElementById('close-cv-btn');
  const printBtn = document.getElementById('print-cv-btn');
  const navMenu = document.getElementById('nav-menu');
  const backdrop = document.getElementById('nav-backdrop');
  if (!cvModal) return;

  function openModal() {
    cvModal.classList.add('open');
    if (navMenu) navMenu.classList.remove('open');
    if (backdrop) backdrop.classList.remove('active');
    document.body.classList.remove('nav-locked');
    const toggleBtn = document.getElementById('mobile-toggle');
    if (toggleBtn) {
      const icon = toggleBtn.querySelector('i');
      if (icon) icon.className = 'fa-solid fa-bars';
    }
  }

  if (openBtn) openBtn.addEventListener('click', openModal);
  if (mobileOpenBtn) mobileOpenBtn.addEventListener('click', openModal);

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      cvModal.classList.remove('open');
    });
  }

  cvModal.addEventListener('click', (e) => {
    if (e.target === cvModal) cvModal.classList.remove('open');
  });

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

/* ===================================================================
   9. CLIPBOARD COPY, TOAST NOTIFICATION & CONTACT FORM
   =================================================================== */
function initClipboardAndContact() {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-message');

  function showToast(message) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }

  // Copy buttons
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    const textToCopy = btn.getAttribute('data-copy');
    if (textToCopy) {
      btn.addEventListener('click', () => {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Copied to clipboard: "${textToCopy}"`);
          const icon = btn.querySelector('i');
          if (icon) {
            const originalClass = icon.className;
            icon.className = 'fa-solid fa-check text-red';
            setTimeout(() => {
              icon.className = originalClass;
            }, 1800);
          }
        });
      });
    }
  });

  // Download CV toast feedback
  document.querySelectorAll('a[download]').forEach((btn) => {
    btn.addEventListener('click', () => {
      showToast('Downloading Pyae Phyo Kyaw (Peter) CV PDF...');
    });
  });

  // Contact form submission handler
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value;
      const subject = document.getElementById('contact-subject').value;

      showToast(`Thank you, ${name}! Your message regarding "${subject}" has been received.`);
      contactForm.reset();

      // Open mail client pre-filled optionally
      const mailtoLink = `mailto:pyae782003@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("From: " + name + " (" + email + ")\n\nHello Peter,\n")}`;
      setTimeout(() => {
        window.location.href = mailtoLink;
      }, 1200);
    });
  }
}

/* ===================================================================
   10. MAJESTIC SOARING EAGLE COMPANION — Aerial Gliding, Thermal Swoops & Screeches
   =================================================================== */
function initEaglePet() {
  const container = document.getElementById('eagle-pet-container') || document.getElementById('cat-pet-container');
  const pet = document.getElementById('eagle-pet') || document.getElementById('cat-pet');
  const speech = document.getElementById('eagle-speech') || document.getElementById('cat-speech');
  const toggleBtn = document.getElementById('eagle-toggle-btn') || document.getElementById('cat-toggle-btn');
  const tooltip = document.getElementById('eagle-btn-tooltip') || document.getElementById('cat-btn-tooltip');
  const flightWrapper = pet ? pet.querySelector('.eagle-flight-wrapper') : null;
  if (!container || !pet || !toggleBtn) return;

  const dogGreetings = [
    "Trot trot trot... 🐶 Just on my daily walk!",
    "Waddle waddle! 🐾 Normal dog on a normal walk!",
    "Sniff sniff... 🐶 Smelling some clean AI code!",
    "Arf! 🐶 Walking along Peter's awesome portfolio!",
    "Bork bork! 🐶 Double degree graduate with First Class Honours! 🎓🐾",
    "Click me for a happy acrobatic backflip! 🐶✨",
    "Did somebody say prompt engineering?! *pant pant* 🐶👅",
    "Burmese AI Studio & Kling AI have the crispiest treats! 🦴🎬",
    "10/10 good boy on walking duty! 🐶💖",
    "Bork! 🐶 Feel free to chat with Peter's AI Chat Simulator! 💬"
  ];

  let isLive = false;
  let posX = -130;
  let flightTime = 0;
  let dir = 1; // 1 = walking right, -1 = walking left
  let baseSpeed = window.innerWidth <= 600 ? 0.95 : 1.15; // Relaxed normal walking speed
  let currentSpeed = baseSpeed;
  let animFrameId = null;
  let speechTimeout = null;
  let isStunt = false;
  let greetingInterval = null;

  // Ground level position calculation (CSS bottom: 0px anchors the dog firmly to the floor)
  function clampSpeechBubble() {
    if (!speech) return;
    const isMobile = window.innerWidth <= 600;
    const petW = isMobile ? 95 : 120;
    const screenW = window.innerWidth;
    const petCenterScreenX = posX + petW / 2;
    const bubbleHalfW = Math.max(isMobile ? 110 : 130, (speech.offsetWidth || 240) / 2);
    const margin = isMobile ? 10 : 20;

    let offsetX = 0;
    if (petCenterScreenX - bubbleHalfW < margin) {
      offsetX = margin - (petCenterScreenX - bubbleHalfW);
    } else if (petCenterScreenX + bubbleHalfW > screenW - margin) {
      offsetX = (screenW - margin) - (petCenterScreenX + bubbleHalfW);
    }

    // Since dog walks along the ground at the bottom, speech bubble always sits above the dog
    speech.style.bottom = 'calc(100% + 14px)';
    speech.style.top = 'auto';
    speech.style.transform = `translateX(calc(-50% + ${offsetX}px)) scale(1)`;
  }

  function showSpeech(text, duration = 3400) {
    if (!speech) return;
    speech.textContent = text;
    speech.style.opacity = '1';
    clampSpeechBubble();
    clearTimeout(speechTimeout);
    speechTimeout = setTimeout(() => {
      speech.style.opacity = '0';
    }, duration);
  }

  function updatePetPosition() {
    flightTime += 1;
    // Gentle little walking step rhythm (micro-bob while paws stay touching the floor)
    const stepBob = Math.abs(Math.sin(flightTime * 0.08)) * 1.5;
    
    // Very subtle walking ground tilt
    const pitch = Math.sin(flightTime * 0.08) * 1.2 * dir;

    // Direct bottom anchoring: transform only shifts horizontal X and micro stepBob
    pet.style.transform = `translate3d(${posX}px, ${-stepBob}px, 0)`;
    if (flightWrapper && !isStunt) {
      flightWrapper.style.transform = `scaleX(${dir}) rotate(${pitch}deg)`;
    }
    if (speech && speech.style.opacity === '1') {
      clampSpeechBubble();
    }
  }

  function flightLoop() {
    if (!isLive) return;

    posX += currentSpeed * dir;
    updatePetPosition();

    const screenWidth = window.innerWidth;
    const isMobile = window.innerWidth <= 600;

    // Reached right edge -> turn and walk left along the ground
    if (dir === 1 && posX > screenWidth + 20) {
      dir = -1;
      posX = screenWidth + 10;
      updatePetPosition();
      if (Math.random() > 0.35) {
        showSpeech("Turning around! Walking this way now... 🐶🐾", 2600);
      }
    }
    // Reached left edge -> turn and walk right along the ground
    else if (dir === -1 && posX < (isMobile ? -110 : -140)) {
      dir = 1;
      posX = isMobile ? -95 : -120;
      updatePetPosition();
      if (Math.random() > 0.35) {
        showSpeech("Bork! Smelled more cool projects over here! 🦴🐾", 2600);
      }
    }

    animFrameId = requestAnimationFrame(flightLoop);
  }

  function startSoaringEagle(fromVisible = false) {
    isLive = true;
    isStunt = false;
    const isMobile = window.innerWidth <= 600;
    baseSpeed = isMobile ? 0.95 : 1.15;
    currentSpeed = baseSpeed;
    dir = 1;
    posX = fromVisible ? Math.max(30, Math.floor(window.innerWidth * 0.12)) : (isMobile ? -100 : -120);
    updatePetPosition();

    // Visual states
    container.classList.add('active');
    toggleBtn.classList.add('active');
    if (tooltip) tooltip.textContent = 'Funny Dog is walking! (Click to rest) 🐶';

    // Start ground walking loop
    cancelAnimationFrame(animFrameId);
    animFrameId = requestAnimationFrame(flightLoop);

    // Initial greeting speech
    setTimeout(() => {
      showSpeech("Bork! 🐶 Woof woof! Out on a nice funny walk! 🐾✨", 3800);
    }, 450);

    // Periodically trigger cute walking barks & gentle sniffing pauses
    clearInterval(greetingInterval);
    greetingInterval = setInterval(() => {
      if (!isLive || isStunt) return;
      const rand = Math.random();

      if (rand < 0.65) {
        const greeting = dogGreetings[Math.floor(Math.random() * dogGreetings.length)];
        showSpeech(greeting, 3200);
      } else if (rand < 0.85) {
        // Stop briefly to sniff around like a real dog
        const prevSpeed = currentSpeed;
        currentSpeed = 0;
        showSpeech("*sniff sniff* 🐶 Checking out Peter's AI projects...", 2200);
        setTimeout(() => {
          if (isLive && !isStunt) currentSpeed = prevSpeed || baseSpeed;
        }, 2200);
      } else {
        // Happy little brisk stroll
        currentSpeed = baseSpeed * 1.3;
        showSpeech("A happy little trot! 🐾✨", 2200);
        setTimeout(() => {
          if (isLive && !isStunt) currentSpeed = baseSpeed;
        }, 2200);
      }
    }, 9500);
  }

  function stopSoaringEagle() {
    isLive = false;
    showSpeech("Taking a quick nap on the floor... Zzz 🐶💤", 2000);
    toggleBtn.classList.remove('active');
    if (tooltip) tooltip.textContent = 'Click to walk the funny dog! 🐶';

    clearInterval(greetingInterval);

    setTimeout(() => {
      container.classList.remove('active');
      cancelAnimationFrame(animFrameId);
      posX = -130;
      updatePetPosition();
    }, 800);
  }

  // Auto-start funny dog on the ground so user immediately sees the companion
  setTimeout(() => {
    if (!isLive) {
      startSoaringEagle(true);
    }
  }, 800);

  // Toggle funny dog on button click or touch
  function toggleDogWalk(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (!isLive) {
      startSoaringEagle(false);
    } else {
      stopSoaringEagle();
    }
  }

  toggleBtn.addEventListener('click', toggleDogWalk);
  toggleBtn.addEventListener('touchend', toggleDogWalk);

  // Touching or clicking on the dog directly triggers an acrobatic 360° flip on the spot!
  function triggerDogStunt(e) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (!isLive) return;

    isStunt = true;
    pet.classList.remove('eagle-stunt');
    pet.classList.remove('dog-stunt');
    void pet.offsetWidth; // Force reflow
    pet.classList.add('eagle-stunt');
    pet.classList.add('dog-stunt');

    const dogBarks = [
      "BOOOF! 🐶 Acrobatic doggy flip! 🐾✨",
      "BARK BARK! 🦴 Pure derp happiness!",
      "WOOOF! Such agility, much innovation! 🐕💫",
      "Arf arf! *does an acrobatic doggy spin* 🐶🌪️",
      "Bork! 🐾 High-impact Kling AI & Prompt Architecture!",
      "Much flip, very acrobatic, 10/10 good boy! 🐶🏆"
    ];
    showSpeech(dogBarks[Math.floor(Math.random() * dogBarks.length)], 3000);

    // Pause forward movement briefly during flip for clean in-place acrobatics
    currentSpeed = 0;
    setTimeout(() => {
      if (isLive) currentSpeed = baseSpeed;
      pet.classList.remove('eagle-stunt');
      pet.classList.remove('dog-stunt');
      isStunt = false;
    }, 1200);
  }

  pet.addEventListener('click', triggerDogStunt);
  pet.addEventListener('touchend', triggerDogStunt);
}
