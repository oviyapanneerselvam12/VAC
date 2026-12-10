/* =========================================================
   CampusVibe – Campus Event Management System
   Vanilla JavaScript · LocalStorage persistence
   One script powers every page. Each page declares itself with
   <body data-page="..."> and every listener is attached exactly once.
   ========================================================= */
(function () {
  'use strict';

  /* ---------------------------------------------------------
     Data
     --------------------------------------------------------- */
  var STORAGE_KEY = 'campusvibe_registrations_v1';

  function img(id) {
    return 'https://images.unsplash.com/' + id + '?auto=format&fit=crop&w=1200&q=80';
  }

  // capacity = total seats, booked = seats already taken before any local registration
  var EVENTS = [
    {
      id: 1, title: 'HackNova 2026 – 24 Hour Hackathon', category: 'Technical',
      date: '2026-12-19', time: '09:00', venue: 'Innovation Lab, Block A', organizer: 'Coding Club',
      capacity: 120, booked: 74, featured: true,
      image: img('photo-1531482615713-2afd69097998'),
      description: 'Form a team, pick a problem statement and build a working product in 24 non-stop hours. HackNova brings together the sharpest student developers, designers and product thinkers for a day and night of rapid prototyping, mentor sessions and live demos in front of an industry jury.',
      highlights: ['Teams of 2 to 4 students from any department', 'Mentorship from industry engineers', 'Cash prizes and internship opportunities', 'Meals, snacks and energy drinks included']
    },
    {
      id: 2, title: 'AI & Machine Learning Summit', category: 'Technical',
      date: '2027-01-08', time: '10:00', venue: 'Main Auditorium', organizer: 'Department of Computer Science',
      capacity: 200, booked: 131, featured: true,
      image: img('photo-1540575467063-178a50c2df87'),
      description: 'A full-day summit exploring where artificial intelligence is heading. Hear keynote talks from researchers and practitioners, watch live model demos and join panel discussions on building a career in AI, responsible AI and real-world deployment.',
      highlights: ['Keynotes from leading AI practitioners', 'Live demonstrations of modern ML systems', 'Panel on careers and research paths', 'Networking lunch with speakers']
    },
    {
      id: 3, title: 'Rhythm Fest – Annual Music Night', category: 'Cultural',
      date: '2026-12-22', time: '17:30', venue: 'Open Air Theatre', organizer: 'Cultural Committee',
      capacity: 500, booked: 342, featured: true,
      image: img('photo-1514525253161-7a46d19cd819'),
      description: 'The biggest music night of the semester. Student bands, solo vocalists and a headlining guest act take the stage under the lights for an evening of live performances, food stalls and unforgettable memories with your whole campus.',
      highlights: ['Live performances by student bands', 'Headlining guest artist', 'Food and merchandise stalls', 'Open to all departments and years']
    },
    {
      id: 4, title: 'Inter-College Cricket Championship', category: 'Sports',
      date: '2027-01-12', time: '08:00', venue: 'College Cricket Ground', organizer: 'Department of Sports',
      capacity: 64, booked: 40, featured: false,
      image: img('photo-1531415074968-036ba1b575da'),
      description: 'Sixteen colleges, one trophy. The championship follows a knockout format with day matches under the sun and floodlit finals. Register as a player or as part of the support squad and be part of the campus roar.',
      highlights: ['Knockout format over three days', 'Certified umpires and scorers', 'Trophies for winners and runners-up', 'Player kits and refreshments provided']
    },
    {
      id: 5, title: 'UI/UX Design Workshop', category: 'Workshop',
      date: '2026-12-16', time: '14:00', venue: 'Design Studio, Block C', organizer: 'Design Club',
      capacity: 40, booked: 29, featured: true,
      image: img('photo-1561070791-2526d30994b8'),
      description: 'A hands-on workshop that takes you from user research to a polished, clickable prototype. Learn design thinking, wireframing, colour and typography principles, and finish the session with a portfolio-ready mobile app screen.',
      highlights: ['Hands-on prototyping in Figma', 'Design thinking framework', 'Portfolio review from professional designers', 'Participation certificate']
    },
    {
      id: 6, title: 'Nritya Utsav – Classical Dance Night', category: 'Cultural',
      date: '2027-01-15', time: '18:00', venue: 'Main Auditorium', organizer: 'Fine Arts Society',
      capacity: 250, booked: 118, featured: false,
      image: img('photo-1508700115892-45ecd05ae2ad'),
      description: 'An evening celebrating India\'s classical and folk dance traditions. Watch solo and ensemble performances by students and invited artists, followed by an interactive session where you can learn basic steps from the performers.',
      highlights: ['Bharatanatyam, Kathak and folk performances', 'Interactive learning session', 'Traditional costume showcase', 'Refreshments after the show']
    },
    {
      id: 7, title: 'RoboWars – Robotics Challenge', category: 'Technical',
      date: '2027-01-22', time: '10:00', venue: 'Robotics Lab, Block B', organizer: 'Robotics Club',
      capacity: 60, booked: 37, featured: false,
      image: img('photo-1485827404703-89b55fcc595e'),
      description: 'Build, program and battle. Teams bring their own bots to compete in obstacle courses, line following and head-to-head arena rounds. Whether you are a first-time builder or a seasoned maker, there is a category for you.',
      highlights: ['Three competition categories', 'Arena judged by faculty and alumni', 'Workshop on sensor integration', 'Component discounts for participants']
    },
    {
      id: 8, title: 'Basketball Slam 3v3', category: 'Sports',
      date: '2026-12-27', time: '16:00', venue: 'Indoor Stadium', organizer: 'Basketball Club',
      capacity: 100, booked: 98, featured: false,
      image: img('photo-1546519638-68e109498ffc'),
      description: 'Fast, loud and competitive. The 3v3 Slam is a one-day street-style basketball tournament with quick games, a live DJ and a slam dunk showcase at halftime of the final. Only a handful of spots remain, so grab yours quickly.',
      highlights: ['Fast-paced 3v3 street format', 'Slam dunk showcase', 'Live DJ and commentary', 'Medals for top three teams']
    },
    {
      id: 9, title: 'Full-Stack Web Development Bootcamp', category: 'Workshop',
      date: '2027-01-05', time: '10:00', venue: 'Computer Centre, Lab 2', organizer: 'Developer Student Club',
      capacity: 50, booked: 31, featured: true,
      image: img('photo-1517694712202-14dd9538aa97'),
      description: 'Go from zero to deployed in a single day. Build a responsive web app with HTML, CSS and JavaScript, connect it to local storage and publish it live on the internet. Bring your laptop and leave with a project you can show recruiters.',
      highlights: ['Build and deploy a real project', 'Responsive layouts and modern CSS', 'Clean JavaScript and DOM fundamentals', 'Take-home project template']
    },
    {
      id: 10, title: 'Art & Photography Expo', category: 'Cultural',
      date: '2027-02-02', time: '11:00', venue: 'Exhibition Hall', organizer: 'Photography Society',
      capacity: 150, booked: 52, featured: false,
      image: img('photo-1513364776144-60967b0f800f'),
      description: 'A two-day gallery of paintings, sketches, digital art and photographs created by students. Meet the artists, vote for your favourite piece and attend a live portrait session and a photo-walk around the campus.',
      highlights: ['Over 200 student artworks on display', 'Live sketching and portrait corner', 'Guided campus photo-walk', 'People\'s choice award']
    },
    {
      id: 11, title: 'Run for Unity – 5K Campus Marathon', category: 'Sports',
      date: '2027-02-08', time: '06:00', venue: 'Main Gate Starting Point', organizer: 'NSS Unit',
      capacity: 300, booked: 143, featured: false,
      image: img('photo-1452626038306-9aae5e071dd3'),
      description: 'Lace up for a good cause. The 5K marathon winds through the campus and nearby streets, with hydration points, live music at the finish line and a medal for every finisher. All proceeds support local education drives.',
      highlights: ['5K route with hydration points', 'Finisher medals and t-shirts', 'Warm-up session with a fitness coach', 'Proceeds go to a student scholarship fund']
    },
    {
      id: 12, title: 'Startup Pitch & Entrepreneurship Workshop', category: 'Workshop',
      date: '2027-02-12', time: '13:00', venue: 'Seminar Hall 2', organizer: 'E-Cell',
      capacity: 70, booked: 33, featured: false,
      image: img('photo-1552664730-d307ca884978'),
      description: 'Learn how to turn an idea into a pitch investors listen to. Founders and investors walk you through validation, business models and storytelling, then you get to pitch your own idea in a friendly practice round with live feedback.',
      highlights: ['Talks by founders and investors', 'Practice pitch with live feedback', 'Business model canvas template', 'Best pitch wins incubation support']
    }
  ];

  var CATEGORIES = ['Technical', 'Cultural', 'Sports', 'Workshop'];
  var DEPARTMENTS = ['Computer Science', 'Information Technology', 'Electronics & Communication', 'Electrical Engineering', 'Mechanical Engineering', 'Civil Engineering', 'Business Administration', 'Commerce', 'Arts & Humanities', 'Science', 'Other'];

  var FALLBACK_IMG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
    '<stop offset="0" stop-color="#7c3aed"/><stop offset=".55" stop-color="#2563eb"/><stop offset="1" stop-color="#ec4899"/>' +
    '</linearGradient></defs><rect width="1200" height="800" fill="url(#g)"/>' +
    '<circle cx="980" cy="160" r="170" fill="#fff" opacity=".12"/><circle cx="170" cy="660" r="210" fill="#fff" opacity=".1"/>' +
    '<text x="600" y="430" font-family="Arial,sans-serif" font-size="84" font-weight="700" fill="#fff" text-anchor="middle">CampusVibe</text></svg>'
  );

  var CATEGORY_ICONS = { Technical: '💻', Cultural: '🎭', Sports: '🏆', Workshop: '🛠️' };
  var CATEGORY_TEXT = {
    Technical: 'Hackathons, summits and robotics',
    Cultural: 'Music, dance, art and festivals',
    Sports: 'Tournaments, marathons and matches',
    Workshop: 'Hands-on skill-building sessions'
  };

  /* ---------------------------------------------------------
     Helpers
     --------------------------------------------------------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function parseDate(iso) {
    var p = iso.split('-');
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }

  function eventStamp(ev) {
    var d = ev.date.split('-'), t = ev.time.split(':');
    return new Date(+d[0], +d[1] - 1, +d[2], +t[0], +t[1]).getTime();
  }

  function fmtDate(iso) {
    return parseDate(iso).toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  }

  function fmtDateLong(iso) {
    return parseDate(iso).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  }

  function fmtTime(t) {
    var p = t.split(':'), h = +p[0], m = p[1];
    var suffix = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return h + ':' + m + ' ' + suffix;
  }

  function fmtStamp(iso) {
    return new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
  }

  function getParam(name) {
    return new URLSearchParams(window.location.search).get(name);
  }

  function getEvent(id) {
    var n = parseInt(id, 10);
    for (var i = 0; i < EVENTS.length; i++) if (EVENTS[i].id === n) return EVENTS[i];
    return null;
  }

  function isPast(ev) {
    var d = ev.date.split('-');
    return new Date(+d[0], +d[1] - 1, +d[2], 23, 59, 59).getTime() < Date.now();
  }

  /* ---------------------------------------------------------
     LocalStorage layer
     --------------------------------------------------------- */
  function loadRegs() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveRegs(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      return true;
    } catch (e) {
      toast('Could not save data. Please enable browser storage.', 'error');
      return false;
    }
  }

  function regsForEvent(eventId) {
    return loadRegs().filter(function (r) { return r.eventId === eventId; });
  }

  // Available seats are always derived from stored registrations, so
  // registering and cancelling can never drift out of sync.
  function seatsLeft(ev) {
    return Math.max(0, ev.capacity - ev.booked - regsForEvent(ev.id).length);
  }

  function seatState(ev) {
    var left = seatsLeft(ev);
    if (left === 0) return { cls: 'full', text: 'Sold out', left: left };
    if (left <= 10) return { cls: 'low', text: 'Only ' + left + ' seats left', left: left };
    return { cls: '', text: left + ' seats available', left: left };
  }

  /* ---------------------------------------------------------
     UI helpers
     --------------------------------------------------------- */
  function toast(message, type) {
    var wrap = $('.toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'toast-wrap';
      wrap.setAttribute('role', 'status');
      wrap.setAttribute('aria-live', 'polite');
      document.body.appendChild(wrap);
    }
    var el = document.createElement('div');
    el.className = 'toast ' + (type || '');
    el.textContent = message;
    wrap.appendChild(el);
    setTimeout(function () {
      el.classList.add('leaving');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 350);
    }, 3400);
  }

  function openModal(modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    var focusable = $('button, a', modal);
    if (focusable) focusable.focus();
  }

  function closeModal(modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }

  function tagClass(cat) { return 'tag-' + cat.toLowerCase(); }

  function eventCardHTML(ev, index) {
    var seat = seatState(ev);
    var d = parseDate(ev.date);
    var day = d.getDate();
    var month = d.toLocaleDateString('en-IN', { month: 'short' });
    var past = isPast(ev);
    var canRegister = seat.left > 0 && !past;
    var registerBtn = canRegister
      ? '<a class="btn btn-primary" href="register.html?id=' + ev.id + '">Register Now</a>'
      : '<span class="btn is-disabled" aria-disabled="true">' + (past ? 'Closed' : 'Sold Out') + '</span>';

    return '' +
      '<article class="event-card" style="--i:' + index + '">' +
        '<div class="card-img">' +
          '<img src="' + esc(ev.image) + '" alt="' + esc(ev.title) + '" loading="lazy">' +
          '<span class="tag ' + tagClass(ev.category) + '">' + esc(ev.category) + '</span>' +
          '<div class="date-badge"><b>' + day + '</b><small>' + esc(month) + '</small></div>' +
        '</div>' +
        '<div class="card-body">' +
          '<h3>' + esc(ev.title) + '</h3>' +
          '<ul class="card-meta">' +
            '<li><span>🕒</span><span>' + esc(fmtDate(ev.date)) + ' · ' + esc(fmtTime(ev.time)) + '</span></li>' +
            '<li><span>📍</span><span>' + esc(ev.venue) + '</span></li>' +
          '</ul>' +
          '<p class="card-desc">' + esc(ev.description) + '</p>' +
          '<div class="seat-row"><span>🎟️ Seats</span><span class="seat-pill ' + seat.cls + '">' + esc(seat.text) + '</span></div>' +
          '<div class="card-actions">' +
            '<a class="btn btn-outline" href="event-details.html?id=' + ev.id + '">View Details</a>' +
            registerBtn +
          '</div>' +
        '</div>' +
      '</article>';
  }

  /* ---------------------------------------------------------
     Global: navigation, image fallback, nav badge
     --------------------------------------------------------- */
  function updateNavBadge() {
    var badge = $('#navBadge');
    if (!badge) return;
    var n = loadRegs().length;
    badge.textContent = n;
    badge.hidden = n === 0;
  }

  function initGlobal() {
    var page = document.body.getAttribute('data-page');

    // Active nav link
    $$('.nav-links a[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === page) a.classList.add('active');
    });

    // Mobile navigation (single set of listeners)
    var toggle = $('#navToggle');
    var links = $('#navLinks');
    if (toggle && links) {
      var setOpen = function (open) {
        links.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      };
      toggle.addEventListener('click', function (e) {
        e.stopPropagation();
        setOpen(!links.classList.contains('open'));
      });
      links.addEventListener('click', function (e) {
        if (e.target.closest('a')) setOpen(false);
      });
      document.addEventListener('click', function (e) {
        if (!links.contains(e.target) && !toggle.contains(e.target)) setOpen(false);
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setOpen(false);
      });
      window.addEventListener('resize', function () {
        if (window.innerWidth > 820) setOpen(false);
      });
    }

    // Broken remote images fall back to a branded gradient (capture phase: error does not bubble)
    document.addEventListener('error', function (e) {
      var t = e.target;
      if (t && t.tagName === 'IMG' && !t.getAttribute('data-fb')) {
        t.setAttribute('data-fb', '1');
        t.src = FALLBACK_IMG;
      }
    }, true);

    // Keep the badge fresh if another tab changes registrations
    window.addEventListener('storage', function (e) {
      if (e.key === STORAGE_KEY) updateNavBadge();
    });

    var yr = $('#year');
    if (yr) yr.textContent = new Date().getFullYear();

    updateNavBadge();
  }

  /* ---------------------------------------------------------
     Page: Home
     --------------------------------------------------------- */
  function initHome() {
    var featuredWrap = $('#featuredEvents');
    if (featuredWrap) {
      var featured = EVENTS.filter(function (e) { return e.featured; })
        .sort(function (a, b) { return eventStamp(a) - eventStamp(b); })
        .slice(0, 6);
      featuredWrap.innerHTML = featured.map(eventCardHTML).join('');
    }

    var totalSeats = EVENTS.reduce(function (sum, ev) { return sum + ev.capacity; }, 0);
    var setText = function (id, val) { var el = $(id); if (el) el.textContent = val; };
    setText('#statEvents', EVENTS.length + '+');
    setText('#statCategories', CATEGORIES.length);
    setText('#statSeats', totalSeats.toLocaleString('en-IN') + '+');

    var catWrap = $('#categoryTiles');
    if (catWrap) {
      catWrap.innerHTML = CATEGORIES.map(function (cat) {
        var n = EVENTS.filter(function (e) { return e.category === cat; }).length;
        return '<a class="cat-tile" href="events.html?category=' + encodeURIComponent(cat) + '">' +
          '<div class="cat-icon">' + CATEGORY_ICONS[cat] + '</div>' +
          '<h3>' + cat + '</h3><p>' + CATEGORY_TEXT[cat] + ' · ' + n + ' events</p></a>';
      }).join('');
    }
  }

  /* ---------------------------------------------------------
     Page: Events (search · filter · sort)
     --------------------------------------------------------- */
  function initEvents() {
    var grid = $('#eventsGrid');
    var searchInput = $('#searchInput');
    var sortSelect = $('#sortSelect');
    var chipWrap = $('#categoryChips');
    var count = $('#resultCount');
    var empty = $('#emptyState');
    var clearBtn = $('#clearFilters');
    if (!grid) return;

    var state = { search: '', category: 'All', sort: 'asc' };

    var urlCat = getParam('category');
    if (urlCat && CATEGORIES.indexOf(urlCat) !== -1) state.category = urlCat;

    // Build category chips
    var chipItems = ['All'].concat(CATEGORIES);
    chipWrap.innerHTML = chipItems.map(function (cat) {
      var n = cat === 'All' ? EVENTS.length : EVENTS.filter(function (e) { return e.category === cat; }).length;
      return '<button type="button" class="chip" data-category="' + cat + '">' + cat + '<span class="count">(' + n + ')</span></button>';
    }).join('');

    function getFiltered() {
      var q = state.search.trim().toLowerCase();
      var list = EVENTS.filter(function (ev) {
        var catOk = state.category === 'All' || ev.category === state.category;
        var nameOk = !q || ev.title.toLowerCase().indexOf(q) !== -1;
        return catOk && nameOk;
      });
      list.sort(function (a, b) {
        var diff = eventStamp(a) - eventStamp(b);
        return state.sort === 'asc' ? diff : -diff;
      });
      return list;
    }

    function render() {
      var list = getFiltered();
      $$('.chip', chipWrap).forEach(function (c) {
        var active = c.getAttribute('data-category') === state.category;
        c.classList.toggle('active', active);
        c.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      grid.innerHTML = list.map(eventCardHTML).join('');
      grid.hidden = list.length === 0;
      empty.hidden = list.length !== 0;
      count.innerHTML = 'Showing <b>' + list.length + '</b> of <b>' + EVENTS.length + '</b> events' +
        (state.category !== 'All' ? ' in <b>' + esc(state.category) + '</b>' : '') +
        (state.search.trim() ? ' matching “<b>' + esc(state.search.trim()) + '</b>”' : '');
    }

    function reset() {
      state.search = '';
      state.category = 'All';
      state.sort = 'asc';
      searchInput.value = '';
      sortSelect.value = 'asc';
      render();
    }

    searchInput.addEventListener('input', function () { state.search = searchInput.value; render(); });
    sortSelect.addEventListener('change', function () { state.sort = sortSelect.value; render(); });
    chipWrap.addEventListener('click', function (e) {
      var chip = e.target.closest('.chip');
      if (!chip) return;
      state.category = chip.getAttribute('data-category');
      render();
    });
    clearBtn.addEventListener('click', reset);

    render();
  }

  /* ---------------------------------------------------------
     Page: Event details
     --------------------------------------------------------- */
  function initDetails() {
    var root = $('#detailsRoot');
    if (!root) return;
    var ev = getEvent(getParam('id'));

    if (!ev) {
      root.innerHTML =
        '<div class="empty"><div class="big">🔍</div><h3>Event not found</h3>' +
        '<p>The event you are looking for does not exist or may have been removed.</p>' +
        '<a class="btn btn-primary" href="events.html">Browse all events</a></div>';
      document.title = 'Event not found – CampusVibe';
      return;
    }

    document.title = ev.title + ' – CampusVibe';

    var seat = seatState(ev);
    var taken = ev.capacity - seat.left;
    var pct = Math.round((taken / ev.capacity) * 100);
    var past = isPast(ev);
    var canRegister = seat.left > 0 && !past;

    var action;
    if (past) {
      action = '<div class="notice danger">Registration for this event is closed.</div>' +
        '<span class="btn btn-block is-disabled" aria-disabled="true">Registration Closed</span>';
    } else if (seat.left === 0) {
      action = '<div class="notice danger">This event is fully booked.</div>' +
        '<span class="btn btn-block is-disabled" aria-disabled="true">Sold Out</span>';
    } else {
      action = (seat.left <= 10 ? '<div class="notice warn">Hurry – only ' + seat.left + ' seats remaining!</div>' : '') +
        '<a class="btn btn-primary btn-block" href="register.html?id=' + ev.id + '">Register Now</a>';
    }

    root.innerHTML =
      '<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">Home</a><span>›</span><a href="events.html">Events</a><span>›</span><span>' + esc(ev.title) + '</span></nav>' +
      '<div class="details-grid">' +
        '<div>' +
          '<div class="details-hero">' +
            '<img src="' + esc(ev.image) + '" alt="' + esc(ev.title) + '">' +
            '<span class="tag ' + tagClass(ev.category) + '">' + esc(ev.category) + '</span>' +
            '<h1>' + esc(ev.title) + '</h1>' +
          '</div>' +
          '<section class="panel"><h2>About this event</h2><p>' + esc(ev.description) + '</p></section>' +
          '<section class="panel"><h2>What to expect</h2><ul class="highlights">' +
            ev.highlights.map(function (h) { return '<li>' + esc(h) + '</li>'; }).join('') +
          '</ul></section>' +
        '</div>' +
        '<aside class="info-card" aria-label="Event information">' +
          '<h2>Event information</h2>' +
          '<ul class="info-list">' +
            '<li><span class="info-ico">📅</span><div><small>Date</small><b>' + esc(fmtDateLong(ev.date)) + '</b></div></li>' +
            '<li><span class="info-ico">🕒</span><div><small>Time</small><b>' + esc(fmtTime(ev.time)) + '</b></div></li>' +
            '<li><span class="info-ico">📍</span><div><small>Venue</small><b>' + esc(ev.venue) + '</b></div></li>' +
            '<li><span class="info-ico">👤</span><div><small>Organizer</small><b>' + esc(ev.organizer) + '</b></div></li>' +
            '<li><span class="info-ico">🎟️</span><div><small>Available seats</small><b>' + seat.left + ' of ' + ev.capacity + '</b></div></li>' +
          '</ul>' +
          '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div>' +
          '<div class="seat-meta"><span>' + pct + '% booked</span><span>' + seat.left + ' left</span></div>' +
          action +
          '<a class="btn btn-outline btn-block" href="events.html">← Back to Events</a>' +
        '</aside>' +
      '</div>';
  }

  /* ---------------------------------------------------------
     Page: Registration form
     --------------------------------------------------------- */
  function initRegister() {
    var form = $('#registerForm');
    if (!form) return;

    var eventSelect = $('#eventId');
    var summary = $('#eventSummary');
    var deptSelect = $('#department');
    var formError = $('#formError');
    var submitBtn = $('#submitBtn');
    var successModal = $('#successModal');
    var submitting = false;

    // Populate selects
    eventSelect.innerHTML = '<option value="">Select an event</option>' +
      EVENTS.slice().sort(function (a, b) { return eventStamp(a) - eventStamp(b); }).map(function (ev) {
        return '<option value="' + ev.id + '">' + esc(ev.title) + ' – ' + esc(fmtDate(ev.date)) + '</option>';
      }).join('');
    deptSelect.innerHTML = '<option value="">Select department</option>' +
      DEPARTMENTS.map(function (d) { return '<option value="' + esc(d) + '">' + esc(d) + '</option>'; }).join('');

    var preselect = getEvent(getParam('id'));
    if (preselect) eventSelect.value = String(preselect.id);

    function selectedEvent() { return getEvent(eventSelect.value); }

    function renderSummary() {
      var ev = selectedEvent();
      if (!ev) {
        summary.innerHTML = '<div class="summary-empty"><div style="font-size:2.6rem">🎟️</div><p>Select an event to see its details here.</p></div>';
        submitBtn.disabled = false;
        return;
      }
      var seat = seatState(ev);
      var past = isPast(ev);
      var blocked = seat.left === 0 || past;
      summary.innerHTML =
        '<div class="summary-img"><img src="' + esc(ev.image) + '" alt="' + esc(ev.title) + '"></div>' +
        '<div class="summary-body">' +
          '<span class="seat-pill ' + seat.cls + '" style="display:inline-block;margin-bottom:12px">' + esc(past ? 'Registration closed' : seat.text) + '</span>' +
          '<h3>' + esc(ev.title) + '</h3>' +
          '<ul>' +
            '<li><span>📅</span><span>' + esc(fmtDateLong(ev.date)) + '</span></li>' +
            '<li><span>🕒</span><span>' + esc(fmtTime(ev.time)) + '</span></li>' +
            '<li><span>📍</span><span>' + esc(ev.venue) + '</span></li>' +
            '<li><span>👤</span><span>' + esc(ev.organizer) + '</span></li>' +
          '</ul>' +
          '<a class="btn btn-outline btn-sm btn-block" style="margin-top:18px" href="event-details.html?id=' + ev.id + '">View full details</a>' +
        '</div>';
      submitBtn.disabled = blocked;
      submitBtn.textContent = blocked ? (past ? 'Registration Closed' : 'Event Sold Out') : 'Confirm Registration';
    }

    function setFieldError(name, message) {
      var input = form.elements[name];
      var out = $('[data-error-for="' + name + '"]');
      if (input) input.classList.toggle('invalid', !!message);
      if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
      if (out) out.textContent = message || '';
    }

    function clearErrors() {
      ['eventId', 'name', 'email', 'phone', 'college', 'department'].forEach(function (n) { setFieldError(n, ''); });
      formError.classList.remove('show');
      formError.textContent = '';
    }

    function normalizePhone(raw) {
      var digits = String(raw).replace(/\D/g, '');
      if (digits.length === 12 && digits.indexOf('91') === 0) digits = digits.slice(2);
      if (digits.length === 11 && digits.charAt(0) === '0') digits = digits.slice(1);
      return digits;
    }

    function validateField(name) {
      var v = form.elements[name].value.trim();
      switch (name) {
        case 'eventId': return v ? '' : 'Please select an event.';
        case 'name':
          if (!v) return 'Full name is required.';
          if (!/^[A-Za-z][A-Za-z .'-]{2,59}$/.test(v)) return 'Enter a valid name (letters only, at least 3 characters).';
          return '';
        case 'email':
          if (!v) return 'Email address is required.';
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Enter a valid email address.';
          return '';
        case 'phone':
          if (!v) return 'Phone number is required.';
          if (!/^[6-9]\d{9}$/.test(normalizePhone(v))) return 'Enter a valid 10-digit mobile number.';
          return '';
        case 'college':
          if (!v) return 'College name is required.';
          if (v.length < 3) return 'Enter your full college name.';
          return '';
        case 'department': return v ? '' : 'Please select your department.';
      }
      return '';
    }

    // Live feedback: validate a field when it loses focus, clear the error as the user fixes it
    ['eventId', 'name', 'email', 'phone', 'college', 'department'].forEach(function (name) {
      var field = form.elements[name];
      field.addEventListener('blur', function () { if (field.value !== '' || field.classList.contains('invalid')) setFieldError(name, validateField(name)); });
      field.addEventListener('input', function () { if (field.classList.contains('invalid')) setFieldError(name, validateField(name)); });
    });

    eventSelect.addEventListener('change', function () {
      renderSummary();
      formError.classList.remove('show');
      var ev = selectedEvent();
      if (window.history && history.replaceState) {
        history.replaceState(null, '', ev ? 'register.html?id=' + ev.id : 'register.html');
      }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (submitting) return;
      clearErrors();

      var hasError = false;
      var firstInvalid = null;
      ['eventId', 'name', 'email', 'phone', 'college', 'department'].forEach(function (name) {
        var msg = validateField(name);
        if (msg) {
          setFieldError(name, msg);
          hasError = true;
          if (!firstInvalid) firstInvalid = form.elements[name];
        }
      });
      if (hasError) {
        formError.textContent = 'Please correct the highlighted fields and try again.';
        formError.classList.add('show');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var ev = selectedEvent();
      var email = form.elements.email.value.trim().toLowerCase();
      var phone = normalizePhone(form.elements.phone.value);

      if (isPast(ev)) {
        formError.textContent = 'Registration for this event has closed.';
        formError.classList.add('show');
        return;
      }
      if (seatsLeft(ev) <= 0) {
        formError.textContent = 'Sorry, this event is fully booked.';
        formError.classList.add('show');
        renderSummary();
        return;
      }

      var regs = loadRegs();
      var duplicate = regs.some(function (r) {
        return r.eventId === ev.id && (String(r.email).toLowerCase() === email || r.phone === phone);
      });
      if (duplicate) {
        setFieldError('email', 'This email or phone number is already registered for this event.');
        formError.textContent = 'Duplicate registration: you have already registered for “' + ev.title + '”.';
        formError.classList.add('show');
        form.elements.email.focus();
        return;
      }

      submitting = true;
      var registration = {
        id: 'CV-' + Date.now().toString(36).toUpperCase() + Math.floor(Math.random() * 36 * 36).toString(36).toUpperCase().padStart(2, '0'),
        eventId: ev.id,
        name: form.elements.name.value.trim().replace(/\s+/g, ' '),
        email: email,
        phone: phone,
        college: form.elements.college.value.trim(),
        department: form.elements.department.value,
        registeredAt: new Date().toISOString()
      };
      regs.push(registration);

      if (!saveRegs(regs)) { submitting = false; return; }

      updateNavBadge();
      $('#successEvent').textContent = ev.title;
      $('#successName').textContent = registration.name;
      $('#successRef').textContent = registration.id;
      form.reset();
      eventSelect.value = String(ev.id);
      clearErrors();
      renderSummary();
      openModal(successModal);
      submitting = false;
    });

    // Modal handlers (attached once)
    successModal.addEventListener('click', function (e) {
      if (e.target === successModal || e.target.closest('[data-close-modal]')) closeModal(successModal);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && successModal.classList.contains('open')) closeModal(successModal);
    });

    renderSummary();
  }

  /* ---------------------------------------------------------
     Page: My registrations (view · cancel)
     --------------------------------------------------------- */
  function initMyRegistrations() {
    var list = $('#regList');
    if (!list) return;
    var stats = $('#regStats');
    var empty = $('#emptyState');
    var modal = $('#cancelModal');
    var modalText = $('#cancelText');
    var pendingId = null;

    function render() {
      var regs = loadRegs().map(function (r) { return { reg: r, ev: getEvent(r.eventId) }; })
        .filter(function (x) { return x.ev; })
        .sort(function (a, b) { return eventStamp(a.ev) - eventStamp(b.ev); });

      updateNavBadge();

      if (!regs.length) {
        list.hidden = true;
        stats.hidden = true;
        empty.hidden = false;
        return;
      }
      empty.hidden = true;
      list.hidden = false;
      stats.hidden = false;

      var upcoming = regs.filter(function (x) { return !isPast(x.ev); });
      var next = upcoming.length ? upcoming[0].ev : null;
      stats.innerHTML =
        '<div class="stat-box"><span class="ico">🎟️</span><div><b>' + regs.length + '</b><span>Total registrations</span></div></div>' +
        '<div class="stat-box"><span class="ico">📅</span><div><b>' + upcoming.length + '</b><span>Upcoming events</span></div></div>' +
        '<div class="stat-box"><span class="ico">⏭️</span><div><b>' + (next ? esc(fmtDate(next.date)) : '—') + '</b><span>' + (next ? esc(next.title) : 'No upcoming event') + '</span></div></div>';

      list.innerHTML = regs.map(function (x, i) {
        var r = x.reg, ev = x.ev;
        return '' +
          '<article class="reg-card" style="--i:' + i + '">' +
            '<div class="reg-img"><img src="' + esc(ev.image) + '" alt="' + esc(ev.title) + '" loading="lazy">' +
              '<span class="tag ' + tagClass(ev.category) + '">' + esc(ev.category) + '</span></div>' +
            '<div class="reg-body">' +
              '<div class="reg-top"><h3>' + esc(ev.title) + '</h3><span class="reg-id">' + esc(r.id) + '</span></div>' +
              '<div class="reg-details">' +
                '<div><small>Date &amp; time</small><b>' + esc(fmtDate(ev.date)) + ' · ' + esc(fmtTime(ev.time)) + '</b></div>' +
                '<div><small>Venue</small><b>' + esc(ev.venue) + '</b></div>' +
                '<div><small>Student</small><b>' + esc(r.name) + '</b></div>' +
                '<div><small>Email</small><b>' + esc(r.email) + '</b></div>' +
                '<div><small>Phone</small><b>' + esc(r.phone) + '</b></div>' +
                '<div><small>College</small><b>' + esc(r.college) + '</b></div>' +
                '<div><small>Department</small><b>' + esc(r.department) + '</b></div>' +
                '<div><small>Registered on</small><b>' + esc(fmtStamp(r.registeredAt)) + '</b></div>' +
              '</div>' +
              '<div class="reg-actions">' +
                '<a class="btn btn-outline btn-sm" href="event-details.html?id=' + ev.id + '">View Event</a>' +
                '<button type="button" class="btn btn-danger btn-sm" data-cancel="' + esc(r.id) + '">Cancel Registration</button>' +
              '</div>' +
            '</div>' +
          '</article>';
      }).join('');
    }

    // One delegated listener for every cancel button
    list.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-cancel]');
      if (!btn) return;
      pendingId = btn.getAttribute('data-cancel');
      var reg = loadRegs().filter(function (r) { return r.id === pendingId; })[0];
      var ev = reg ? getEvent(reg.eventId) : null;
      modalText.textContent = ev
        ? 'You are about to cancel your registration for “' + ev.title + '”. Your seat will be released.'
        : 'Your seat will be released.';
      openModal(modal);
    });

    modal.addEventListener('click', function (e) {
      if (e.target === modal || e.target.closest('[data-close-modal]')) {
        pendingId = null;
        closeModal(modal);
      }s
    });

    $('#confirmCancel').addEventListener('click', function () {
      if (!pendingId) { closeModal(modal); return; }
      var before = loadRegs();
      var after = before.filter(function (r) { return r.id !== pendingId; });
      if (after.length !== before.length && saveRegs(after)) {
        toast('Registration cancelled. Your seat has been released.', 'success');
      }
      pendingId = null;
      closeModal(modal);
      render();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('open')) { pendingId = null; closeModal(modal); }
    });

    window.addEventListener('storage', function (e) { if (e.key === STORAGE_KEY) render(); });

    render();
  }

  /* ---------------------------------------------------------
     Boot – runs once per page load
     --------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    initGlobal();
    switch (document.body.getAttribute('data-page')) {
      case 'home': initHome(); break;
      case 'events': initEvents(); break;
      case 'details': initDetails(); break;
      case 'register': initRegister(); break;
      case 'registrations': initMyRegistrations(); break;
    }
  });
})();