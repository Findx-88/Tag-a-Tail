/* ============================================
   TAG-A-TAIL — Main JavaScript
   Scroll reveals, theme toggle, orbit diagram,
   counters, parallax, carousel, interactions
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initScrollReveals();
  initNavbar();
  initMobileMenu();
  initCounters();
  initOrbitDiagram();
  initEmailForm();
  initParallax();
  initMagneticButtons();
  initCarousel();
  initAnimalModes();
  initScanDemo();
  initFeedToggles();
  initFeedbackForm();
  initScrollProgress();
  initAccountTilt();
});

/* ---- Animal Mode Selector ---- */
function initAnimalModes() {
  const cards = document.querySelectorAll('.animal-mode-card');
  const preview = document.getElementById('animalModePreview');
  const badge = document.getElementById('modeBadge');
  const emoji = document.getElementById('modeEmoji');
  const name = document.getElementById('modeName');
  const title = document.getElementById('modeTitle');
  const desc = document.getElementById('modeDesc');
  const features = document.getElementById('modeFeatures');
  const heroTagline = document.querySelector('.hero-tagline');
  const navIndicator = document.getElementById('navModeIndicator');

  if (!cards.length || !preview) return;

  const modes = {
    neutral: {
      emoji: '🐾',
      name: 'Neutral Mode',
      title: 'One Platform. Every Animal.',
      desc: 'Tag-A-Tail adapts to your world. Click an animal from the sidebar and watch the entire platform transform — features, content, and community, all personalized to your companion.',
      features: ['🌐 Global Network', '💡 Intelligent Features', '🤝 Community Driven', '🛡️ Safe & Secure'],
      color: '#6DC217',
      tagline: 'Giving Pets Their Own <span class="highlight">Identity</span>',
      problem: {
        title: 'Pets Deserve <span class="text-gradient">Better</span>',
        desc: 'Millions of animals lack proper care, identification, and community support. Pet services are fragmented, stray animals go untracked, and pet lovers have no unified platform to connect.',
        stats: [
          { val: 70, label: 'Million Strays' },
          { val: 10, label: '% Get Vet Care' },
          { val: 0, label: 'Unified Platforms' }
        ]
      },
      social: [
        { user: '@max_the_golden', caption: 'Park day is the best day! 🌿🐕', react: '2.4k', comment: '186', img: 'assets/images/pet_1.png' },
        { user: '@whiskers.daily', caption: 'Caught mid-yawn. You\'re welcome 😸', react: '1.8k', comment: '92', img: 'assets/images/pet_2.png' },
        { user: '@arctic.paws', caption: 'Those eyes could melt an iceberg 💙❄️', react: '5.1k', comment: '304', img: 'assets/images/pet_3.png' }
      ],
      adoption: [
        { name: 'Buddy', breed: 'Golden Retriever', age: '2 yrs', loc: 'Mumbai, India', img: 'assets/images/pet_1.png', desc: 'Loves playing fetch, very friendly with children, and knows basic commands.' },
        { name: 'Mochi', breed: 'Tabby Cat', age: '1 yr', loc: 'Kolkata, India', img: 'assets/images/pet_2.png', desc: 'A quiet and curious indoor cat, looking for a peaceful home without other pets.' },
        { name: 'Luna', breed: 'Siberian Husky', age: '3 yrs', loc: 'Delhi, India', img: 'assets/images/pet_3.png', desc: 'High energy, loves cold weather and long runs. Needs an active family with a big yard.' },
        { name: 'Snowbell', breed: 'Persian Cat', age: '8 months', loc: 'Bengaluru, India', img: 'assets/images/pet_4.png', desc: 'A fluffy princess who loves regular grooming and lounging on soft pillows.' },
        { name: 'Pogo', breed: 'Pug', age: '2 yrs', loc: 'Chennai, India', img: 'assets/images/pet_pug.png', desc: 'A little goofball with a lot of love to give. Great for apartment living.' },
        { name: 'Midnight', breed: 'Black Cat', age: '3 yrs', loc: 'Pune, India', img: 'assets/images/pet_black_cat.png', desc: 'Sleek, affectionate, and very talkative. Midnight loves laser pointers and tuna treats.' },
        { name: 'Snoopy', breed: 'Beagle', age: '1 yr', loc: 'Hyderabad, India', img: 'assets/images/pet_beagle.png', desc: 'Very scent-driven and curious. Needs a secure yard and someone to take him on long scent walks.' }
      ],
      services: ['✂️ Grooming', '🎓 Training', '🏠 Boarding', '🦮 Walking', '🩺 Vet Consult', '🚗 Transport'],
      botGreeting: "Hi! 👋 I'm your Tag-A-Tail assistant. Need help finding a pet? Looking for a groomer nearby? Ask me anything!",
      species: []
    },
    dog: {
      emoji: '🐕',
      name: 'Dog Mode',
      title: 'Every wag tells a story',
      desc: 'Your feed fills with dog-centric content — breed tips, training advice, nearby dog parks, playdate matchmaking, and adoption drives.',
      features: ['🦴 Breed Matching', '🏞️ Dog Parks Nearby', '🎾 Playdate Finder', '🐕‍🦺 Training Tips'],
      color: '#6DC217',
      tagline: 'Giving Every Dog Their Own <span class="highlight">Identity</span>',
      problem: {
        title: 'Dogs Deserve <span class="text-gradient">Better</span>',
        desc: 'Over 200 million stray dogs worldwide lack basic care and identification. Unified tracking and community support are the keys to a safer world for man’s best friend.',
        stats: [
          { val: 200, label: 'Million+ Stray Dogs' },
          { val: 15, label: '% Have Microchips' },
          { val: 30, label: 'K+ Parks Mapped' }
        ]
      },
      social: [
        { user: '@max_the_golden', caption: 'Park day is the best day! 🌿🐕', react: '2.4k', comment: '186', img: 'assets/images/pet_1.png' },
        { user: '@arctic.paws', caption: 'Those eyes could melt an iceberg 💙❄️', react: '5.1k', comment: '304', img: 'assets/images/pet_3.png' },
        { user: '@charlie_barkley', caption: 'Found a new stick. It is big. 🥖', react: '1.2k', comment: '45', img: 'assets/images/pet_1.png' }
      ],
      adoption: [
        { name: 'Buddy', breed: 'Golden Retriever', age: '2 yrs', loc: 'Mumbai, India', img: 'assets/images/pet_1.png', desc: 'Loves playing fetch, very friendly with children, and knows basic commands.' },
        { name: 'Luna', breed: 'Siberian Husky', age: '3 yrs', loc: 'Delhi, India', img: 'assets/images/pet_3.png', desc: 'High energy, loves cold weather and long runs.' },
        { name: 'Charlie', breed: 'Golden Mix', age: '1.5 yrs', loc: 'Pune, India', img: 'assets/images/pet_1.png', desc: 'A sweet mix with a heart of gold.' },
        { name: 'Pogo', breed: 'Pug', age: '2 yrs', loc: 'Chennai, India', img: 'assets/images/pet_pug.png', desc: 'A little goofball with a lot of love to give.' }
      ],
      services: ['✂️ Grooming', '🎓 Training', '🏠 Boarding', '🦮 Walking', '🩺 Vet Consult', '🚗 Transport'],
      botGreeting: "Woof! 👋 I'm your Tag-A-Tail dog expert. Looking for the best dog parks nearby, or need some quick potty training tips? I'm here to help!",
      species: [
        { name: 'Golden Retriever', desc: 'Friendly, intelligent, and devoted. Great family companions who love to fetch and swim.' },
        { name: 'Husky', desc: 'Energetic and vocal pack dogs. Known for their striking blue eyes and incredible endurance.' },
        { name: 'Bulldog', desc: 'Calm, courageous, and friendly. Known for their distinctive wrinkled face and muscular build.' }
      ]
    },
    cat: {
      emoji: '🐈',
      name: 'Cat Mode',
      title: 'The purrfect destination',
      desc: 'A feline-first experience. Discover the best catnip, health tips for indoor cats, local rescues, and a global feed of sophisticated cats.',
      features: ['🧶 Enrichment Ideas', '🐱 Local Rescues', '🥛 Nutrition Tips', '👑 Fluff of the Week'],
      color: '#EAB244',
      tagline: 'Giving Every Cat Their Own <span class="highlight">Kingdom</span>',
      problem: {
        title: 'Cats Deserve <span class="text-gradient">Security</span>',
        desc: 'Stray cat populations double every year without intervention. Our platform provides the tools for community-led trap-neuter-return and rescue coordination.',
        stats: [
          { val: 400, label: 'Million+ Stray Cats' },
          { val: 5, label: '% Are Rehomed' },
          { val: 12, label: 'M+ Rescues Active' }
        ]
      },
      social: [
        { user: '@whiskers.daily', caption: 'Caught mid-yawn. You\'re welcome 😸', react: '1.8k', comment: '92', img: 'assets/images/pet_2.png' },
        { user: '@princess.fluff', caption: 'Royal nap time 👑✨', react: '3.2k', comment: '211', img: 'assets/images/pet_4.png' },
        { user: '@midnight_prowler', caption: 'The 3am zoomies hit different. 🌙', react: '900', comment: '34', img: 'assets/images/pet_2.png' }
      ],
      adoption: [
        { name: 'Mochi', breed: 'Tabby Cat', age: '1 yr', loc: 'Kolkata, India', img: 'assets/images/pet_2.png', desc: 'A quiet and curious indoor cat.' },
        { name: 'Snowbell', breed: 'Persian Cat', age: '8 months', loc: 'Bengaluru, India', img: 'assets/images/pet_4.png', desc: 'A fluffy princess who loves regular grooming.' },
        { name: 'Midnight', breed: 'Black Cat', age: '3 yrs', loc: 'Pune, India', img: 'assets/images/pet_black_cat.png', desc: 'Sleek, affectionate, and very talkative.' }
      ],
      services: ['✂️ Grooming', '🧶 Cat Sitting', '🩺 Vet Consult', '🐭 Toy Makers', '🥛 Nutritionists', '🏠 Cat Hotels'],
      botGreeting: "Meow! 🐾 Welcome to the feline kingdom. Need help finding the perfect scratching post or curious about your cat's dietary needs? Ask away!",
      species: [
        { name: 'Persian', desc: 'Quiet and sweet-tempered with long, luxurious coats. They prefer a calm indoor environment.' },
        { name: 'Siamese', desc: 'Vocal, affectionate, and highly intelligent. Known for their striking blue almond-shaped eyes.' },
        { name: 'Maine Coon', desc: 'Gentle giants of the cat world. Known for their large size, tufted ears, and dog-like personalities.' }
      ]
    },
    bird: {
      emoji: '🦜',
      name: 'Bird Mode',
      title: 'Taking pet tech to the skies',
      desc: 'For the winged wonders. Connect with avian enthusiasts, find specialized veterinarians, and share the beauty of your birds world.',
      features: ['🌱 Seed Guides', '🌤️ Aviary Design', '🦜 Mimicry Training', '🩺 Avian Specialists'],
      color: '#A3E44F',
      tagline: 'Giving Every Bird Their Own <span class="highlight">Horizon</span>',
      problem: {
        title: 'Birds Deserve <span class="text-gradient">Freedom</span>',
        desc: 'Exotic birds are often misunderstood and inadequately housed. We connect you with specialists who ensure your feathered friends thrive in flight.',
        stats: [
          { val: 50, label: 'K+ Avian Owners' },
          { val: 2, label: 'M+ Flyways Mapped' },
          { val: 80, label: '% Need Better Diet' }
        ]
      },
      social: [
        { user: '@poly_the_parrot', caption: 'Who is a good boy? I am! 🦜✨', react: '4.5k', comment: '1.2k', img: 'assets/images/stray_animal.png' },
        { user: '@sky_dancer', caption: 'Spread my wings today! ☁️', react: '2.1k', comment: '45', img: 'assets/images/stray_animal.png' }
      ],
      adoption: [
        { name: 'Sky', breed: 'Budgie', age: '1 yr', loc: 'Jaipur', img: 'assets/images/stray_animal.png' },
        { name: 'Rio', breed: 'Macaw', age: '5 yrs', loc: 'Goa', img: 'assets/images/stray_animal.png' }
      ],
      services: ['🪶 Beak Trim', '🎓 Flight School', '🩺 Avian Vet', '🥣 Seed Mixers', '🌤️ Cage Design', '📸 Bird Photo'],
      botGreeting: "Chirp! 🦜 Ready for takeoff. I can help you with aviary designs, specialized avian nutrition, or even mimicry training tips. What's on your mind?",
      species: [
        { name: 'Macaw', desc: 'Colorful and highly intelligent. They require lots of social interaction and mental stimulation.' },
        { name: 'Cockatiel', desc: 'Friendly and gentle. Known for their prominent crests and ability to whistle complex tunes.' },
        { name: 'Budgerigar', desc: 'Small, active, and cheerful. Excellent companions that can often learn to mimic human speech.' }
      ]
    },
    fish: {
      emoji: '🐠',
      name: 'Fish Mode',
      title: 'Deep dive into pet care',
      desc: 'An immersive aquatic experience. Track water quality, discover exotic species, and connect with local hobbyists.',
      features: ['🫧 Tank Management', '🐠 Species Finder', '🌡️ Water Quality Hub', '🐚 Decor Sharing'],
      color: '#4FBDDF',
      tagline: 'Giving Every Fish Their Own <span class="highlight">Ecosystem</span>',
      problem: {
        title: 'Aquatics Deserve <span class="text-gradient">Clarity</span>',
        desc: '90% of beginner aquarium failures are due to poor water chemistry. Our real-time IoT integration helps you maintain a pristine ecosystem.',
        stats: [
          { val: 100, label: 'M+ Active Tanks' },
          { val: 90, label: '% Failure Rate' },
          { val: 15, label: 'K+ Species Info' }
        ]
      },
      social: [
        { user: '@goldie_bubbles', caption: 'Blub blub! Checking out my new reef. 🫧', react: '3.1k', comment: '56', img: 'assets/images/stray_animal.png' },
        { user: '@neon_tetra_crew', caption: 'Schooling together today! 🐠🐠', react: '1.5k', comment: '12', img: 'assets/images/stray_animal.png' }
      ],
      adoption: [
        { name: 'Nemo', breed: 'Clownfish', age: '6 months', loc: 'Kochi', img: 'assets/images/stray_animal.png' },
        { name: 'Bubbles', breed: 'Goldfish', age: '1 yr', loc: 'Surat', img: 'assets/images/stray_animal.png' }
      ],
      services: ['🫧 Tank Cleaning', '🐠 Fish Doctors', '🌡️ Water Testing', '🥗 Auto Feeders', '🐚 Aqua Scaping', '🔌 Equipment Fix'],
      botGreeting: "Blub blub! 🐠 Diving deep into pet care. Need advice on water chemistry or help identifying an exotic species? Let's make your aquarium thrive!",
      species: [
        { name: 'Clownfish', desc: 'Brightly colored saltwater fish known for their symbiotic relationship with sea anemones.' },
        { name: 'Betta Fish', desc: 'Also known as Siamese fighting fish. Remarkable for their brilliant colors and flowing fins.' },
        { name: 'Neon Tetra', desc: 'Peaceful freshwater schooling fish. Popular for their vibrant iridescent stripes.' }
      ]
    },
    rabbit: {
      emoji: '🐇',
      name: 'Rabbit Mode',
      title: 'Hop into the community',
      desc: 'The center for bunny lovers. From burrow safety to diet guides, find everything you need to keep your rabbit hopping.',
      features: ['🥕 Foraging Guides', '🏠 Burrow Design', '🐰 Bonded Pairs', '🥕 Snack Tracker'],
      color: '#F7FBF2',
      tagline: 'Giving Every Rabbit Their Own <span class="highlight">Burrow</span>',
      problem: {
        title: 'Bunnies Deserve <span class="text-gradient">Space</span>',
        desc: 'Rabbits are often kept in cramped cages. We educate owners on free-roam lifestyles and provide tools for bonded pair matching.',
        stats: [
          { val: 30, label: 'M+ Pet Bunnies' },
          { val: 60, label: '% Caged Too Long' },
          { val: 5, label: 'K+ Foragers' }
        ]
      },
      social: [
        { user: '@bun_bun_hop', caption: 'Found a giant carrot! 🥕🐰', react: '5.2k', comment: '430', img: 'assets/images/stray_animal.png' },
        { user: '@clover_paws', caption: 'Sunbathing in the garden. ☀️', react: '2.8k', comment: '87', img: 'assets/images/stray_animal.png' }
      ],
      adoption: [
        { name: 'Snowy', breed: 'Angora', age: '2 yrs', loc: 'Shimla', img: 'assets/images/stray_animal.png' },
        { name: 'Thumper', breed: 'Dutch Rabbit', age: '1 yr', loc: 'Indore', img: 'assets/images/stray_animal.png' }
      ],
      services: ['🥗 Hay Supply', '🐰 Bonding Experts', '🏠 Pen Design', '🩺 Small Mammal Vet', '🥕 Treat Bakery', '✂️ Fur Grooming'],
      botGreeting: "Hop in! 🐇 I'm your bunny guide. I can help with free-roam rabbit setup, forage guides, or finding the perfect bonded pair for your pet.",
      species: [
        { name: 'Holland Lop', desc: 'Small and sturdy with signature floppy ear drops. Known for their sweet, affectionate temperament.' },
        { name: 'Angora', desc: 'Famous for their long, soft wool. They require intensive grooming but make devoted pets.' },
        { name: 'Flemish Giant', desc: 'One of the largest rabbit breeds. They are docile, tolerant, and often called gentle giants.' }
      ]
    },
    horse: {
      emoji: '🐎',
      name: 'Horse Mode',
      title: 'The gallop to connection',
      desc: 'Large-scale animal care made easy. Manage stable communities, find farriers, and track competitive events.',
      features: ['🌾 Stable Hub', '🥾 Farrier Finder', '🏆 Event Tracking', '🐎 Noble Connections'],
      color: '#4F8E10',
      tagline: 'Giving Every Horse Their Own <span class="highlight">Legacy</span>',
      problem: {
        title: 'Horses Deserve <span class="text-gradient">Respect</span>',
        desc: 'Equine welfare requires immense resources. We connect stable managers with suppliers and specialists to ensure every horse gets royal treatment.',
        stats: [
          { val: 60, label: 'M+ Horses Mapped' },
          { val: 12, label: 'K+ Stables Hub' },
          { val: 100, label: '% Tracking Needed' }
        ]
      },
      social: [
        { user: '@spirit_gallop', caption: 'A fresh morning run. 🐎🌾', react: '10.5k', comment: '890', img: 'assets/images/stray_animal.png' },
        { user: '@noble_steed', caption: 'New shoes today! Thanks @farrier_pro. 🥾', react: '6.7k', comment: '245', img: 'assets/images/stray_animal.png' }
      ],
      adoption: [
        { name: 'Thunder', breed: 'Thoroughbred', age: '5 yrs', loc: 'Chandigarh', img: 'assets/images/stray_animal.png' },
        { name: 'Spirit', breed: 'Mustang', age: '4 yrs', loc: 'Goa', img: 'assets/images/stray_animal.png' }
      ],
      services: ['🌾 Feed Supply', '🥾 Farriers', '🏆 Event Coaching', '🩺 Equine Vet', '🐎 Stable Mgmt', '🚗 Horse Transport'],
      botGreeting: "Neigh! 🐎 Welcome to the stable. Whether you need an expert farrier or help tracking your next competitive event, I'm here for you and your steed.",
      species: [
        { name: 'Arabian', desc: 'Known for their high intelligence, stamina, and distinctive head shape. One of the oldest horse breeds.' },
        { name: 'Clydesdale', desc: 'A majestic draft horse breed known for their large size, strength, and extensive feathering on their lower legs.' },
        { name: 'Appaloosa', desc: 'Recognized by their colorful spotted coat patterns. They are versatile, willing, and excellent riding subjects.' }
      ]
    }
  };

  const updateSectionContent = (modeId, data) => {
    // 1. Problem Section
    const pTitle = document.getElementById('problemTitle');
    const pDesc = document.getElementById('problemDesc');
    const sVal1 = document.getElementById('statValue1');
    const sLabel1 = document.getElementById('statLabel1');
    const sVal2 = document.getElementById('statValue2');
    const sLabel2 = document.getElementById('statLabel2');
    const sVal3 = document.getElementById('statValue3');
    const sLabel3 = document.getElementById('statLabel3');

    if (pTitle) pTitle.innerHTML = data.problem.title;
    if (pDesc) pDesc.textContent = data.problem.desc;
    
    if (sVal1) {
      sVal1.dataset.target = data.problem.stats[0].val;
      sLabel1.textContent = data.problem.stats[0].label;
      animateCounter(sVal1);
    }
    if (sVal2) {
      sVal2.dataset.target = data.problem.stats[1].val;
      sLabel2.textContent = data.problem.stats[1].label;
      animateCounter(sVal2);
    }
    if (sVal3) {
      sVal3.dataset.target = data.problem.stats[2].val;
      sLabel3.textContent = data.problem.stats[2].label;
      animateCounter(sVal3);
    }

    // 2. Social Feed
    const feedScroll = document.getElementById('feedScroll');
    if (feedScroll) {
      feedScroll.style.opacity = '0';
      setTimeout(() => {
        feedScroll.innerHTML = data.social.map(post => `
          <div class="feed-post">
            <img src="${post.img}" alt="${data.name}">
            <div class="post-info">
              <div class="post-user">${post.user}</div>
              <div class="post-caption">${post.caption}</div>
            </div>
            <div class="post-actions">
              <span>❤️ ${post.react}</span>
              <span>💬 ${post.comment}</span>
              <span>🔗 Share</span>
            </div>
          </div>
        `).join('') + feedScroll.innerHTML; // Prepend for variety
        // Keep only a reasonable amount
        const posts = feedScroll.querySelectorAll('.feed-post');
        if (posts.length > 8) {
          for (let i = 8; i < posts.length; i++) posts[i].remove();
        }
        feedScroll.style.opacity = '1';
      }, 300);
    }

    // 3. Adoption Carousel
    const adoptionTrack = document.getElementById('adoptionCarousel');
    if (adoptionTrack) {
      adoptionTrack.style.opacity = '0';
      setTimeout(() => {
        adoptionTrack.innerHTML = data.adoption.map(pet => `
          <div class="pet-card" onclick="openProfileModal('${pet.name}', '${pet.breed} · ${pet.age}', '${pet.loc}', '${pet.img}', '${pet.desc || ''}')">
            <div class="pet-image-wrapper">
              <img class="pet-image" src="${pet.img}" alt="${pet.name}">
              <span class="adopt-tag">Adopt Me</span>
            </div>
            <div class="pet-info">
              <div class="pet-name">${pet.name}</div>
              <div class="pet-breed">${pet.breed} · ${pet.age}</div>
              <div class="pet-location">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg> ${pet.loc}
              </div>
            </div>
          </div>
        `).join('');
        adoptionTrack.style.opacity = '1';
        // Re-bind click/scroll if needed (carousel is pure scroll usually)
      }, 300);
    }

    // 4. Services
    const servicesGrid = document.getElementById('servicesGrid');
    if (servicesGrid) {
      servicesGrid.innerHTML = data.services.map((s, i) => `
        <div class="service-icon">
          <div class="icon-circle">${s.split(' ')[0]}</div>
          <span>${s.split(' ').slice(1).join(' ') || s}</span>
        </div>
      `).join('');
    }

    // 5. AI Chatbot
    const botMessages = document.getElementById('botMessages');
    if (botMessages && data.botGreeting) {
      const msgEl = botMessages.querySelector('.bot-msg');
      if (msgEl) {
        msgEl.textContent = '';
        typeWriter(msgEl, data.botGreeting, 20);
      }
    }

    // 6. Species Spotlight Update
    const speciesSpotlight = document.getElementById('speciesSpotlight');
    const speciesGrid = document.getElementById('speciesGrid');
    
    if (speciesSpotlight && speciesGrid) {
      if (data.species && data.species.length > 0) {
        speciesSpotlight.style.display = 'block';
        speciesGrid.innerHTML = data.species.map(s => `
          <div style="background: rgba(255,255,255,0.05); padding: var(--space-4); border-radius: var(--radius-md); border: 1px solid rgba(255,255,255,0.1);">
            <h5 style="margin-bottom: var(--space-2); color: #fff;">${s.name}</h5>
            <p style="font-size: var(--fs-xs); color: rgba(255,255,255,0.7); line-height: 1.4;">${s.desc}</p>
          </div>
        `).join('');
      } else {
        speciesSpotlight.style.display = 'none';
      }
    }
  };

  const typeWriter = (el, text, speed) => {
    let i = 0;
    const type = () => {
      if (i < text.length) {
        el.textContent += text.charAt(i);
        i++;
        setTimeout(type, speed);
      }
    };
    type();
  };

  const updateMode = (card, modeId) => {
    // If clicking an already active animal mode, deselect and go back to neutral
    if (card && card.classList.contains('active') && modeId !== 'neutral') {
      modeId = 'neutral';
      card = document.querySelector('.animal-mode-card[data-animal="neutral"]');
    }

    // If initializing neutral with no card, grab the neutral card
    if (!card && modeId === 'neutral') {
      card = document.querySelector('.animal-mode-card[data-animal="neutral"]');
    }

    const data = modes[modeId];
    if (!data) return;

    // Update Active Card visual
    cards.forEach(c => c.classList.remove('active'));
    if (card) {
      card.classList.add('active');
    }

    // Update Preview Content with Fade Effect
    preview.style.opacity = '0';
    preview.style.transform = 'translateY(10px)';

    setTimeout(() => {
      emoji.textContent = data.emoji;
      name.textContent = data.name;
      title.textContent = data.title;
      desc.textContent = data.desc;
      if (heroTagline) heroTagline.innerHTML = data.tagline;

      // Update Features
      features.innerHTML = '';
      data.features.forEach(f => {
        const pill = document.createElement('div');
        pill.className = 'mode-feature-pill';
        pill.textContent = f;
        features.appendChild(pill);
      });

      // Global Platform Shift
      document.body.setAttribute('data-animal-mode', modeId);
      
      // Update Nav Indicator
      if (navIndicator) {
        navIndicator.textContent = data.emoji;
        navIndicator.style.boxShadow = `0 0 15px ${data.color}66`;
      }
      
      // Theme Morph
      document.documentElement.style.setProperty('--color-primary', data.color);
      
      preview.style.opacity = '1';
      preview.style.transform = 'translateY(0)';

      // Trigger Holistic Content Update
      updateSectionContent(modeId, data);

      // Update Scan Demo Result
      const scanResultImg = document.querySelector('#scanResult .scan-result-avatar img');
      const scanResultName = document.querySelector('#scanResult h3');
      const scanResultDesc = document.querySelector('#scanResult .scan-result-info p');
      
      if (scanResultImg && data.adoption[0]) {
        scanResultImg.src = data.adoption[0].img;
        scanResultName.textContent = data.adoption[0].name;
        scanResultDesc.innerHTML = `${data.adoption[0].breed} · ${data.adoption[0].age}<br>Last seen: ${data.adoption[0].loc}, India`;
      }
    }, 300);

    // Only create confetti on click
    if (window.event && (window.event.type === 'click' || window.event.type === 'mousedown')) {
      createConfetti(card);
    }
  };

  cards.forEach(card => {
    card.addEventListener('click', () => updateMode(card, card.dataset.animal));
  });

  // Initialize with Neutral Mode
  updateMode(null, 'neutral');
}

/* ---- Theme Toggle ---- */
function initThemeToggle() {
  const toggle = document.getElementById('themeToggle');
  const html = document.documentElement;
  const saved = localStorage.getItem('tat-theme');

  if (saved) {
    html.setAttribute('data-theme', saved);
  }

  toggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('tat-theme', next);
  });
}

/* ---- Scroll Reveals (Intersection Observer) ---- */
function initScrollReveals() {
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .stagger-children');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -60px 0px'
  });

  revealEls.forEach(el => observer.observe(el));
}

/* ---- Navbar scroll effect ---- */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
        ticking = false;
      });
      ticking = true;
    }
  });

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });

        // Close mobile menu if open
        document.getElementById('navLinks')?.classList.remove('open');
        document.getElementById('mobileMenuBtn')?.classList.remove('active');
      }
    });
  });
}

/* ---- Mobile Menu ---- */
function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const links = document.getElementById('navLinks');

  btn?.addEventListener('click', () => {
    btn.classList.toggle('active');
    links.classList.toggle('open');
  });
}

/* ---- Animated Counters ---- */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 2000;
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current = Math.round(eased * target);

    el.textContent = target === 0 ? '0' : current + (target >= 10 ? '+' : '');

    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target === 0 ? '0' : target + (target >= 10 ? '+' : '');
    }
  }
  requestAnimationFrame(update);
}

/* ---- Orbit Feature Diagram ---- */
function initOrbitDiagram() {
  const container = document.getElementById('orbitRing');
  if (!container) return;

  const svgIcon = (path) => `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;

  const features = [
    { icon: svgIcon('<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline>'), label: 'Adoption', tip: 'Find pets looking for forever homes' },
    { icon: svgIcon('<rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect><line x1="12" y1="18" x2="12.01" y2="18"></line>'), label: 'Social\nFeed', tip: 'Your pet\'s own Instagram' },
    { icon: svgIcon('<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path>'), label: 'Community', tip: 'Local & global pet communities' },
    { icon: svgIcon('<rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>'), label: 'Services', tip: 'Grooming, training, vet & more' },
    { icon: svgIcon('<rect x="3" y="11" width="18" height="10" rx="2"></rect><circle cx="12" cy="5" r="2"></circle><path d="M12 7v4"></path><line x1="8" y1="16" x2="8.01" y2="16"></line><line x1="16" y1="16" x2="16.01" y2="16"></line>'), label: 'AI Chat', tip: 'Smart pet assistance bot' },
    { icon: svgIcon('<path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line>'), label: 'Animal\nTagging', tip: 'QR-coded tracking for strays' },
    { icon: svgIcon('<path d="M10 2v7.31L3.08 20.36A2 2 0 0 0 4.83 23h14.34a2 2 0 0 0 1.75-2.64L14 9.31V2"></path><path d="M8.5 2h7"></path><path d="M4.5 17h15"></path>'), label: 'Lab', tip: 'Shape the future of pet tech' }
  ];

  const radius = container.offsetWidth ? (container.offsetWidth / 2 - 50) : 200;
  const centerX = container.offsetWidth ? container.offsetWidth / 2 : 250;
  const centerY = container.offsetHeight ? container.offsetHeight / 2 : 250;

  features.forEach((feat, i) => {
    const angle = (i / features.length) * 2 * Math.PI - Math.PI / 2;
    const x = centerX + radius * Math.cos(angle) - 45;
    const y = centerY + radius * Math.sin(angle) - 45;

    const node = document.createElement('div');
    node.className = 'orbit-node';
    node.style.left = `${x}px`;
    node.style.top = `${y}px`;
    node.innerHTML = `
      <span class="node-icon">${feat.icon}</span>
      <span class="node-label">${feat.label}</span>
      <div class="orbit-tooltip">${feat.tip}</div>
    `;

    // Hover: pulse effect
    node.addEventListener('mouseenter', () => {
      node.style.animation = 'pulseGlow 1.5s ease-in-out infinite';
    });
    node.addEventListener('mouseleave', () => {
      node.style.animation = '';
    });

    container.appendChild(node);
  });

  // Responsive resize
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      container.innerHTML = '';
      initOrbitDiagram();
    }, 300);
  });
}

/* ---- Email Form ---- */
function initEmailForm() {
  const form = document.getElementById('emailForm');
  const input = document.getElementById('emailInput');
  const btnText = document.getElementById('btnText');
  const btnSuccess = document.getElementById('btnSuccess');
  const submitBtn = document.getElementById('submitBtn');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!input.value || !input.validity.valid) return;

    // Animate success
    btnText.style.display = 'none';
    btnSuccess.style.display = 'inline';
    submitBtn.style.background = 'var(--color-primary-dark)';
    input.value = '';
    input.disabled = true;

    // Confetti burst
    createConfetti(submitBtn);

    setTimeout(() => {
      btnText.style.display = 'inline';
      btnSuccess.style.display = 'none';
      submitBtn.style.background = '';
      input.disabled = false;
    }, 3000);
  });
}

function createConfetti(origin) {
  const rect = origin.getBoundingClientRect();
  const emojis = ['🐾', '❤️', '🐕', '🐈', '✨', '🎉', '💚'];

  for (let i = 0; i < 15; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    piece.style.position = 'fixed';
    piece.style.left = `${rect.left + rect.width / 2}px`;
    piece.style.top = `${rect.top}px`;
    piece.style.fontSize = `${0.8 + Math.random() * 1.2}rem`;
    piece.style.setProperty('--x', `${(Math.random() - 0.5) * 200}px`);
    piece.style.setProperty('--y', `${-50 - Math.random() * 150}px`);
    piece.style.zIndex = '9999';
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 1500);
  }
}

/* ---- Mouse Parallax (Hero) ---- */
function initParallax() {
  const hero = document.getElementById('hero');
  if (!hero) return;

  const paws = hero.querySelectorAll('.floating-paws .paw');

  hero.addEventListener('mousemove', (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const xPercent = (clientX / innerWidth - 0.5) * 2;
    const yPercent = (clientY / innerHeight - 0.5) * 2;

    paws.forEach((paw, i) => {
      const depth = 0.5 + (i % 3) * 0.5;
      const moveX = xPercent * 15 * depth;
      const moveY = yPercent * 10 * depth;
      paw.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
  });

  // Phone mockup 3D tilt with Glass drop shadow
  const phone = document.getElementById('phoneMockup');
  if (phone) {
    const phoneSection = phone.closest('section');
    phoneSection?.addEventListener('mousemove', (e) => {
      const rect = phone.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
      
      // Calculate 3D tilt
      const rotX = -y * 8;
      const rotY = x * 12;
      
      // Calculate dynamic shadow (opposite of tilt)
      const shadowX = -x * 40;
      const shadowY = Math.max(20, -y * 40);
      
      phone.style.setProperty('--rotX', `${rotX}deg`);
      phone.style.setProperty('--rotY', `${rotY}deg`);
      phone.style.boxShadow = `${shadowX}px ${shadowY}px 64px rgba(0, 0, 0, 0.4)`;
    });

    phoneSection?.addEventListener('mouseleave', () => {
      phone.style.setProperty('--rotX', `0deg`);
      phone.style.setProperty('--rotY', `0deg`);
      phone.style.transition = 'transform 0.5s var(--ease-spring), box-shadow 0.5s ease';
      setTimeout(() => { phone.style.transition = ''; }, 500);
    });
  }
}

/* ---- Magnetic Buttons ---- */
function initMagneticButtons() {
  const magnets = document.querySelectorAll('.magnetic');
  
  // Disable on touch
  if (window.matchMedia('(hover: none) and (pointer: coarse)').matches) return;

  magnets.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      // limit pull distance
      const tx = x * 0.4;
      const ty = y * 0.4;
      
      btn.style.setProperty('--tx', `${tx}px`);
      btn.style.setProperty('--ty', `${ty}px`);
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.setProperty('--tx', '0px');
      btn.style.setProperty('--ty', '0px');
      btn.style.transition = 'transform 0.5s var(--ease-magnetic), background var(--duration-base)';
      setTimeout(() => { btn.style.transition = ''; }, 500);
    });
  });
}

/* ---- Carousel Setup ---- */
function initCarousel() {
  const track = document.getElementById('adoptionCarousel');
  const btnPrev = document.getElementById('btnCarouselPrev');
  const btnNext = document.getElementById('btnCarouselNext');
  
  if (!track || !btnPrev || !btnNext) return;

  btnNext.addEventListener('click', () => {
    const cardWidth = track.querySelector('.pet-card')?.offsetWidth || 300;
    const gap = parseFloat(getComputedStyle(track).gap) || 24;
    track.scrollBy({ left: cardWidth + gap, behavior: 'smooth' });
  });

  btnPrev.addEventListener('click', () => {
    const cardWidth = track.querySelector('.pet-card')?.offsetWidth || 300;
    const gap = parseFloat(getComputedStyle(track).gap) || 24;
    track.scrollBy({ left: -(cardWidth + gap), behavior: 'smooth' });
  });
}


function initScanDemo() {
  const btn = document.getElementById('btnScanDemo');
  const result = document.getElementById('scanResult');
  const backdrop = document.getElementById('scanBackdrop');
  const close = document.getElementById('closeScan');

  if (!btn || !result) return;

  const toggleScan = (show) => {
    if (show) {
      result.classList.add('active');
      backdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
    } else {
      result.classList.remove('active');
      backdrop.classList.remove('active');
      document.body.style.overflow = '';
    }
  };

  btn.addEventListener('click', () => toggleScan(true));
  backdrop.addEventListener('click', () => toggleScan(false));
  close.addEventListener('click', () => toggleScan(false));
}

/* ---- Feed Toggles Setup ---- */
function initFeedToggles() {
  const toggleLocal = document.getElementById('toggleLocalFeed');
  const toggleGlobal = document.getElementById('toggleGlobalTrending');
  const toggleFriends = document.getElementById('toggleFriendsPets');
  const toggleChat = document.getElementById('toggleDirectChat');

  const screenLocal = document.getElementById('screenLocal');
  const screenGlobal = document.getElementById('screenGlobal');
  const screenFriends = document.getElementById('screenFriends');
  const screenChat = document.getElementById('screenChat');

  const toggles = [
    { card: toggleLocal, screen: screenLocal },
    { card: toggleGlobal, screen: screenGlobal },
    { card: toggleFriends, screen: screenFriends },
    { card: toggleChat, screen: screenChat }
  ];

  toggles.forEach(t => {
    if (!t.card) return;
    
    // Uncheck initially except for Local Feed
    const input = t.card.querySelector('input');
    if (t.card !== toggleLocal && input) {
      input.checked = false;
    }

    t.card.addEventListener('click', (e) => {
      // If clicking directly on the card (not the input), toggle the input
      if (e.target.tagName !== 'INPUT' && input) {
        input.checked = true;
      }

      // Hide all other screens and uncheck their inputs
      toggles.forEach(other => {
        if (other.card !== t.card) {
          const otherInput = other.card.querySelector('input');
          if (otherInput) otherInput.checked = false;
        }
        if (other.screen) {
          other.screen.classList.remove('active');
        }
      });

      // Show this screen
      if (t.screen) {
        t.screen.classList.add('active');
      }
    });

    // Handle input change directly
    if (input) {
      input.addEventListener('change', () => {
        if (input.checked) {
          t.card.click();
        } else {
          // Prevent unchecking the active one if there must always be one active
          // Note: HTML toggle switch can be unchecked, but we want radio behavior.
          input.checked = true;
        }
      });
    }
  });
}

/* ---- Profile Modal Setup ---- */
function openProfileModal(name, breed, loc, img, desc) {
  const modal = document.getElementById('profileModal');
  const backdrop = document.getElementById('profileBackdrop');
  
  if (!modal || !backdrop) return;
  
  document.getElementById('profileName').textContent = name;
  document.getElementById('profileBreed').textContent = breed;
  document.getElementById('profileLoc').innerHTML = `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-right:2px"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>${loc}`;
  document.getElementById('profileImg').src = img;
  document.getElementById('profileDesc').textContent = desc;
  
  modal.classList.add('active');
  backdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  const hide = () => {
    modal.classList.remove('active');
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
  };
  
  const closeBtn = document.getElementById('closeProfile');
  if (closeBtn) closeBtn.onclick = hide;
  backdrop.onclick = hide;
}

// Make globally available so onclick attributes work
window.openProfileModal = openProfileModal;

function initFeedbackForm() {
  const form = document.getElementById('feedbackForm');
  const btnText = document.getElementById('feedbackBtnText');
  const btnSuccess = document.getElementById('feedbackBtnSuccess');
  const submitBtn = document.getElementById('submitFeedbackBtn');
  const textarea = document.getElementById('feedbackMessage');
  const emailInput = document.getElementById('feedbackEmail');

  if (!form || !submitBtn) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // Preparation for Formspree
    // Replace 'YOUR_FORMSPREE_ID' with your actual Formspree ID to receive emails
    const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mvzdgadb'; 
    const formData = new FormData(form);

    // Visual feedback (Loading state)
    btnText.textContent = 'Sending...';
    submitBtn.disabled = true;

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        // Success state
        btnText.style.display = 'none';
        btnSuccess.style.display = 'inline';
        submitBtn.style.background = 'var(--color-primary-dark)';
        
        // Clear inputs
        textarea.value = '';
        emailInput.value = '';
        textarea.disabled = true;
        emailInput.disabled = true;

        if (typeof createConfetti === 'function') {
          createConfetti(submitBtn);
        }

        setTimeout(() => {
          btnText.style.display = 'inline';
          btnText.textContent = 'Send Feedback';
          btnSuccess.style.display = 'none';
          submitBtn.style.background = '';
          submitBtn.disabled = false;
          textarea.disabled = false;
          emailInput.disabled = false;
        }, 5000);
      } else {
        throw new Error('Formspree error');
      }
    } catch (error) {
      console.error('Error:', error);
      btnText.textContent = 'Error! Try Again';
      submitBtn.disabled = false;
      setTimeout(() => {
        btnText.textContent = 'Send Feedback';
      }, 3000);
    }
  });
}


function initScrollProgress() {
  const scrollTop = document.getElementById('scrollTop');
  const progressPath = document.querySelector('.scroll-circle path');
  
  if (!scrollTop || !progressPath) return;

  const pathLength = progressPath.getTotalLength();
  progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
  progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
  progressPath.style.strokeDashoffset = pathLength;
  progressPath.getBoundingClientRect();
  progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';

  const updateProgress = () => {
    const scroll = window.pageYOffset;
    const height = document.documentElement.scrollHeight - window.innerHeight;
    const progress = pathLength - (scroll * pathLength / height);
    progressPath.style.strokeDashoffset = progress;

    if (scroll > 150) {
      scrollTop.classList.add('active');
    } else {
      scrollTop.classList.remove('active');
    }
  };

  window.addEventListener('scroll', updateProgress);

  scrollTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // Initial call
  updateProgress();
}

/* ---- Account Card Tilt (3D Effect) ---- */
function initAccountTilt() {
  const cards = document.querySelectorAll('.account-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotX = (y - centerY) / 20;
      const rotY = (centerX - x) / 20;
      
      card.style.transform = `perspective(1000px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-8px)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
    });
  });
}

