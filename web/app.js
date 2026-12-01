/* ============================================================
   Butt Karahi — interactions
   Menu data/rendering, category tabs, search, reservations,
   locations, sticky header, scroll-spy and reveal-on-scroll.
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- menu data ----------------
     price: number in PKR. unit: suffix shown after the price. */
  const MENU = [
    {
      id: 'karahi', name: 'Signature Karahi',
      blurb: 'Cooked to order in black iron over coal. Sold by the kilo.',
      items: [
        { n: 'Chicken Karahi (bone-in)', p: 2900, u: '/kg', d: 'The house original — tomato, ginger, green chilli and crushed pepper.', tag: 'chef' },
        { n: 'Chicken Karahi Boneless', p: 3400, u: '/kg' },
        { n: 'Mutton Karahi (bone-in)', p: 4600, u: '/kg', d: 'Bone-in shoulder slow-cooked in its own fat until it pulls apart.', tag: 'chef' },
        { n: 'Mutton Karahi Boneless', p: 5200, u: '/kg' },
        { n: 'Beef Karahi', p: 3200, u: '/kg' },
        { n: 'Chicken White Karahi', p: 3100, u: '/kg', d: 'Yoghurt and cream base, no tomato. Mild and rich.' },
        { n: 'Mutton White Karahi', p: 4900, u: '/kg' },
        { n: 'Chicken Green Chilli Karahi', p: 3000, u: '/kg', tag: 'spicy' },
        { n: 'Tawa Chicken Karahi', p: 2700, u: '/kg', d: 'Flatter, drier and heavily seared on a flat tawa.' },
        { n: 'Mutton Takaatak', p: 3900, u: '/kg', d: 'Chops, kidney and liver chopped fine on the tawa with butter.', tag: 'spicy' },
        { n: 'Prawn Karahi', p: 3900, u: '/portion' }
      ]
    },
    {
      id: 'bbq', name: 'BBQ & Grill',
      blurb: 'White coal, hand-cut meat, marinated overnight.',
      items: [
        { n: 'Butt BBQ Platter', p: 3290, u: '', d: 'Seekh kabab, chicken boti, lamb chops and malai boti on a sizzling board.', tag: 'chef' },
        { n: 'Half BBQ Platter', p: 1790, u: '' },
        { n: 'Chicken Tikka', p: 215, u: '/pc' },
        { n: 'Malai Boti', p: 245, u: '/pc', d: 'Cream, cheese and green cardamom. Not spicy.' },
        { n: 'Reshmi Kabab', p: 230, u: '/pc' },
        { n: 'Bihari Boti', p: 275, u: '/pc', d: 'Beef strips in raw papaya and mustard oil marinade.' },
        { n: 'Chicken Seekh Kabab', p: 225, u: '/pc' },
        { n: 'Beef Seekh Kabab', p: 260, u: '/pc' },
        { n: 'Mutton Seekh Kabab', p: 340, u: '/pc' },
        { n: 'Mutton Champ (Lamb Chops)', p: 480, u: '/pc' },
        { n: 'Chicken Leg Quarter Roast', p: 890, u: '' },
        { n: 'Grilled Rahu Fish', p: 2450, u: '/kg' }
      ]
    },
    {
      id: 'handi', name: 'Handi & Curry',
      blurb: 'One handi serves three. Clay pot, finished with cream.',
      items: [
        { n: 'Chicken Handi (bone-in)', p: 2650, u: '/handi' },
        { n: 'Chicken Handi Boneless', p: 2950, u: '/handi' },
        { n: 'Mutton Handi', p: 4300, u: '/handi' },
        { n: 'Butter Chicken Handi', p: 3100, u: '/handi' },
        { n: 'Chicken Achari Handi', p: 2750, u: '/handi', d: 'Pickling spice, mustard oil and a sharp sour finish.', tag: 'spicy' },
        { n: 'Chicken Makhani Handi', p: 3050, u: '/handi' },
        { n: 'Mutton Palak', p: 3600, u: '/handi' },
        { n: 'Maghaz Masala (Brain)', p: 2250, u: '', d: 'A Lakshmi Chowk institution, cooked with green chilli paste.', tag: 'chef' },
        { n: 'Chicken Jalfrezi', p: 2450, u: '', tag: 'spicy' },
        { n: 'Mutton Joint with Gravy', p: 3450, u: '' },
        { n: 'Palak Paneer', p: 1450, u: '', tag: 'veg' },
        { n: 'Daal Mash Makhni', p: 1150, u: '', tag: 'veg' },
        { n: 'Daal Chana', p: 890, u: '', tag: 'veg' },
        { n: 'Mixed Vegetable Curry', p: 1050, u: '', tag: 'veg' }
      ]
    },
    {
      id: 'rice', name: 'Biryani & Rice',
      blurb: 'Aged sella basmati, cooked in copper degh.',
      items: [
        { n: 'Chicken Biryani', p: 650, u: '' },
        { n: 'Mutton Biryani', p: 1350, u: '' },
        { n: 'Beef Pulao', p: 780, u: '' },
        { n: 'Mutton Yakhni Pulao', p: 1450, u: '', d: 'Bone broth rice with a whole mutton shank.', tag: 'chef' },
        { n: 'Chicken Fried Rice', p: 1290, u: '' },
        { n: 'Egg Fried Rice', p: 1090, u: '' },
        { n: 'Garlic Rice', p: 1190, u: '' },
        { n: 'Vegetable Fried Rice', p: 1090, u: '', tag: 'veg' },
        { n: 'Steamed Rice', p: 480, u: '' }
      ]
    },
    {
      id: 'tandoor', name: 'Tandoor & Breads',
      blurb: 'Out of the clay oven, straight to your table.',
      items: [
        { n: 'Roghni Naan', p: 180, u: '' },
        { n: 'Tandoori Roti', p: 130, u: '' },
        { n: 'Kalonji Naan', p: 220, u: '' },
        { n: 'Garlic Naan', p: 260, u: '' },
        { n: 'Tandoori Paratha', p: 260, u: '' },
        { n: 'Kulcha', p: 200, u: '' },
        { n: 'Cheese Naan', p: 690, u: '' },
        { n: 'Chicken Naan', p: 590, u: '' },
        { n: 'Beef Naan', p: 620, u: '' },
        { n: 'Mutton Naan', p: 890, u: '', d: 'Keema stuffed, sealed and baked. A meal in itself.', tag: 'chef' },
        { n: 'Aloo Paratha', p: 320, u: '', tag: 'veg' }
      ]
    },
    {
      id: 'starters', name: 'Appetizers',
      blurb: 'Fried, chilled and chaat — to start the table off.',
      items: [
        { n: 'Chicken Pakora', p: 890, u: '' },
        { n: 'Fish Pakora', p: 1650, u: '' },
        { n: 'Crispy Chicken Strips', p: 990, u: '' },
        { n: 'Chilli Bites', p: 1050, u: '', tag: 'spicy' },
        { n: 'Honey Chilli Wings', p: 1390, u: '' },
        { n: 'Dhaka Chicken', p: 1290, u: '', d: 'Deep-fried in a fiery dry masala. Order with raita.', tag: 'spicy' },
        { n: 'Chicken Cheese Rolls (4 pc)', p: 890, u: '' },
        { n: 'Samosa Chaat', p: 690, u: '', tag: 'veg' },
        { n: 'Dahi Bhalla Chaat', p: 590, u: '', tag: 'veg' },
        { n: 'Hummus with Naan Chips', p: 990, u: '', tag: 'veg' },
        { n: 'French Fries', p: 550, u: '', tag: 'veg' }
      ]
    },
    {
      id: 'chinese', name: 'Chinese',
      blurb: 'Lahori-Chinese, cooked on the same high flame.',
      items: [
        { n: 'Chicken Chowmein', p: 1350, u: '' },
        { n: 'Prawn Chowmein', p: 1590, u: '' },
        { n: 'Special Chowmein', p: 1690, u: '' },
        { n: 'Chicken Manchurian', p: 1495, u: '' },
        { n: 'Chicken Black Pepper', p: 1495, u: '', tag: 'spicy' },
        { n: 'Chicken Chili Dry', p: 1495, u: '', tag: 'spicy' },
        { n: 'Honey Crunchy Chicken', p: 1550, u: '' },
        { n: 'Chicken with Cashew Nut', p: 1590, u: '' },
        { n: 'Chicken Garlic Sauce', p: 1495, u: '' },
        { n: 'Prawn Chili Dry', p: 3290, u: '' }
      ]
    },
    {
      id: 'seafood', name: 'Seafood',
      blurb: 'Rahu from the Ravi, cleaned and marinated each morning.',
      items: [
        { n: 'Lahori Fried Fish', p: 1890, u: '/kg', d: 'Carom and chilli crusted, fried hard. Winter favourite.', tag: 'spicy' },
        { n: 'Grilled Rahu Fish', p: 2450, u: '/kg' },
        { n: 'Finger Fish', p: 2290, u: '' },
        { n: 'Fish & Chips', p: 2550, u: '' },
        { n: 'Dynamite Prawns', p: 2150, u: '', d: 'Crisp fried prawns folded through a hot mayo sauce.', tag: 'spicy' },
        { n: 'Prawn Karahi', p: 3900, u: '/portion' }
      ]
    },
    {
      id: 'combos', name: 'Family Platters & Combos',
      blurb: 'Portions built for a full table. Twenty minutes notice helps.',
      items: [
        { n: 'The Butt Family Feast', p: 8999, u: '', d: '1kg chicken karahi, 1kg mutton karahi, half BBQ platter, biryani, six naan, raita and salad. Serves 6–8.', tag: 'chef' },
        { n: 'Grand Mutton Mandi', p: 6900, u: '', d: 'Slow-steamed mutton over saffron rice with mandi smoke.' },
        { n: 'Karahi Duo Meal', p: 2450, u: '', d: 'Half chicken karahi, two naan, raita and salad. Serves 2.' },
        { n: 'BBQ Duo Meal', p: 2290, u: '', d: 'Four tikka, two seekh kabab, naan and chutney. Serves 2.' },
        { n: 'Mutton Duo Meal', p: 3690, u: '' },
        { n: 'Handi Duo Meal', p: 2950, u: '' },
        { n: 'Zesty Sajji Meal', p: 2890, u: '', d: 'Whole chicken sajji, balochi rice and roasted garlic.' },
        { n: 'Biryani Family Bucket', p: 3490, u: '', d: 'Serves six, with raita and salad.' },
        { n: 'Entire Roasted Lamb', p: 52000, u: '', d: '24 hours notice required. Serves 25–30.', tag: 'chef' }
      ]
    },
    {
      id: 'sides', name: 'Salads, Raita & Chutney',
      blurb: 'Made fresh every service — never held over.',
      items: [
        { n: 'Fresh Green Salad', p: 420, u: '', tag: 'veg' },
        { n: 'Kachumber Salad', p: 450, u: '', tag: 'veg' },
        { n: 'Russian Salad', p: 690, u: '' },
        { n: 'Plain Raita', p: 260, u: '', tag: 'veg' },
        { n: 'Mint Raita', p: 290, u: '', tag: 'veg' },
        { n: 'Zeera Raita', p: 310, u: '', tag: 'veg' },
        { n: 'Onion Lemon Chutney', p: 180, u: '', tag: 'veg' },
        { n: 'Green Mint Chutney', p: 150, u: '', tag: 'veg' }
      ]
    },
    {
      id: 'ice-cream', name: 'Ice Cream & Desserts',
      blurb: 'Kulfa, falooda and a cool finish after the fire.',
      items: [
        { n: 'Shahi Khoya Kulfa', p: 450, u: '', d: 'Slow-cooked khoya kulfa with cardamom, pistachio and saffron. One kulfa, individual serving.', tag: 'chef' },
        { n: 'Lahori Rabri Falooda', p: 590, u: '', d: 'Chilled rabri, vermicelli, basil seeds and rose syrup layered over kulfa. One tall glass.', tag: 'chef' },
        { n: 'Roasted Pista & Badam', p: 480, u: '', d: 'Roasted pistachio and almond ice cream. Two scoops, individual serving.', tag: 'veg' },
        { n: 'Multani Chaunsa Mango Malai', p: 520, u: '', d: 'Seasonal Chaunsa mango folded through rich malai ice cream. Two scoops, individual serving.', tag: 'veg' },
        { n: 'Molten Brownie & Caramel Sundae', p: 790, u: '', d: 'Warm chocolate brownie, vanilla ice cream and salted caramel. One sundae, individual serving.', tag: 'chef' },
        { n: 'Parlor Family Sundae Platter', p: 2250, u: '', d: 'Shareable selection of scoops, fruit, brownie bites, sauces and toppings. Serves 4–6.', tag: 'chef' },
        { n: 'Kulf Falooda', p: 690, u: '', d: 'Traditional kulfi, rose syrup, vermicelli and basil seeds.', tag: 'chef' },
        { n: 'Shahi Kheer', p: 420, u: '', tag: 'veg' },
        { n: 'Gulab Jamun (3 pc)', p: 450, u: '', tag: 'veg' },
        { n: 'Rabri', p: 590, u: '', tag: 'veg' },
        { n: 'Firni', p: 390, u: '', tag: 'veg' },
        { n: 'Gajar ka Halwa (seasonal)', p: 550, u: '', tag: 'veg' },
        { n: 'Scoop of Ice Cream', p: 240, u: '' }
      ]
    },
    {
      id: 'drinks', name: 'Beverages',
      blurb: 'Hot, cold and the Lahori classics.',
      items: [
        { n: 'Kashmiri Chai (Pink Tea)', p: 290, u: '', d: 'Slow-churned with pistachio and a pinch of salt.', tag: 'chef' },
        { n: 'Doodh Patti', p: 250, u: '' },
        { n: 'Masala Chai', p: 220, u: '' },
        { n: 'Green Tea / Qahwa', p: 180, u: '' },
        { n: 'Cappuccino', p: 420, u: '' },
        { n: 'Hot Coffee', p: 320, u: '' },
        { n: 'Sweet or Salted Lassi', p: 390, u: '' },
        { n: 'Fresh Lime Soda', p: 380, u: '' },
        { n: 'Mint Margarita', p: 590, u: '' },
        { n: 'Strawberry Lemonade', p: 520, u: '' },
        { n: 'Blue Lagoon', p: 590, u: '' },
        { n: 'Pina Colada', p: 620, u: '' },
        { n: 'Guava & Coconut Margarita', p: 590, u: '' },
        { n: 'Soft Drink (can)', p: 190, u: '' },
        { n: 'Mineral Water', p: 130, u: '' }
      ]
    }
  ];

  const LOCATIONS = [
    {
      name: 'Lakshmi Chowk', flagship: true,
      address: '12-A McLeod Road, Lakshmi Chowk, Lahore 54000',
      phone: '042 3755 8811', tel: '+924237558811',
      hours: '12:00 PM – 2:00 AM',
      note: 'The original. Street parking, 220 seats, rooftop after 8 PM.'
    },
    {
      name: 'Gulberg III',
      address: '45-C MM Alam Road, Gulberg III, Lahore 54660',
      phone: '042 3577 2211', tel: '+924235772211',
      hours: '12:00 PM – 2:00 AM',
      note: 'Valet parking and private dining room for up to 20.'
    },
    {
      name: 'DHA Phase 5',
      address: '21-B Commercial Zone, Phase 5, DHA, Lahore 54792',
      phone: '042 3583 4422', tel: '+924235834422',
      hours: '1:00 PM – 2:00 AM',
      note: 'Family hall on the first floor, takeaway counter at street level.'
    },
    {
      name: 'Bahria Town',
      address: 'Block C, Civic Centre, Bahria Town, Lahore 53720',
      phone: '042 3631 9900', tel: '+924236319900',
      hours: '12:00 PM – 3:00 AM',
      note: 'Latest branch. Drive-through collection and delivery hub.'
    }
  ];

  const TAG_LABEL = { spicy: 'Spicy', veg: 'Veg', chef: 'Chef’s pick' };

  /* ---------------- helpers ---------------- */
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));

  function el(tag, cls, text) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function price(value) {
    return 'Rs ' + value.toLocaleString('en-PK');
  }

  function mapUrl(address) {
    return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address);
  }

  /* Renders a string into a node, wrapping any case-insensitive match of
     `term` in <mark>. Everything is inserted as text — never as HTML. */
  function renderHighlighted(node, text, term) {
    node.textContent = '';
    if (!term) { node.textContent = text; return; }
    const lower = text.toLowerCase();
    const needle = term.toLowerCase();
    let i = 0;
    let found = lower.indexOf(needle, i);
    if (found === -1) { node.textContent = text; return; }
    while (found !== -1) {
      if (found > i) node.appendChild(document.createTextNode(text.slice(i, found)));
      node.appendChild(el('mark', null, text.slice(found, found + needle.length)));
      i = found + needle.length;
      found = lower.indexOf(needle, i);
    }
    if (i < text.length) node.appendChild(document.createTextNode(text.slice(i)));
  }

  /* ---------------- menu rendering ---------------- */
  const menuPanel = $('#menuPanel');
  const menuEmpty = $('#menuEmpty');
  const menuTabs = $('#menuTabs');
  const menuSearch = $('#menuSearch');

  let activeTab = 'all';
  let query = '';

  function buildTabs() {
    const tabs = [{ id: 'all', name: 'Everything' }].concat(MENU.map(c => ({ id: c.id, name: c.name })));
    tabs.forEach(tab => {
      const btn = el('button', 'menu-tab', tab.name);
      btn.type = 'button';
      btn.setAttribute('role', 'tab');
      btn.dataset.cat = tab.id;
      btn.setAttribute('aria-selected', tab.id === activeTab ? 'true' : 'false');
      if (tab.id === activeTab) btn.setAttribute('aria-current', 'true');
      btn.addEventListener('click', () => {
        activeTab = tab.id;
        $$('.menu-tab', menuTabs).forEach(b => {
          const on = b.dataset.cat === activeTab;
          b.setAttribute('aria-selected', on ? 'true' : 'false');
          if (on) b.setAttribute('aria-current', 'true');
          else b.removeAttribute('aria-current');
        });
        renderMenu();
      });
      menuTabs.appendChild(btn);
    });
  }

  function matches(item, term) {
    if (!term) return true;
    const hay = (item.n + ' ' + (item.d || '')).toLowerCase();
    return hay.indexOf(term) !== -1;
  }

  function buildItem(item, term) {
    const row = el('div', 'menu-item');

    const title = el('h4');
    renderHighlighted(title, item.n, term);
    if (item.tag) title.appendChild(el('span', 'tag tag-' + item.tag, TAG_LABEL[item.tag]));

    const cost = el('span', 'cost');
    cost.textContent = price(item.p);
    if (item.u) cost.appendChild(el('em', null, item.u));

    row.appendChild(title);
    row.appendChild(cost);

    if (item.d) {
      const desc = el('p', 'desc');
      renderHighlighted(desc, item.d, term);
      row.appendChild(desc);
    }
    return row;
  }

  function renderMenu() {
    const term = query.trim();
    menuPanel.textContent = '';
    let total = 0;

    MENU.forEach(cat => {
      if (activeTab !== 'all' && cat.id !== activeTab) return;
      const items = cat.items.filter(item => matches(item, term));
      if (!items.length) return;
      total += items.length;

      const section = el('section', 'menu-cat');
      section.id = 'cat-' + cat.id;

      const head = el('div', 'menu-cat-head');
      head.appendChild(el('h3', null, cat.name));
      head.appendChild(el('p', null, term
        ? items.length + ' match' + (items.length === 1 ? '' : 'es')
        : cat.blurb));
      head.appendChild(el('span', 'rule'));
      section.appendChild(head);

      const grid = el('div', 'menu-items');
      items.forEach(item => grid.appendChild(buildItem(item, term)));
      section.appendChild(grid);
      menuPanel.appendChild(section);
    });

    menuEmpty.hidden = total !== 0;
  }

  let searchTimer;
  menuSearch.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      query = menuSearch.value;
      renderMenu();
    }, 130);
  });

  buildTabs();
  renderMenu();

  /* ---------------- locations ---------------- */
  const locGrid = $('#locGrid');
  LOCATIONS.forEach(loc => {
    const card = el('article', 'loc-card' + (loc.flagship ? ' is-flagship' : ''));

    const top = el('div', 'loc-top');
    top.appendChild(el('h3', null, loc.name));
    if (loc.flagship) top.appendChild(el('span', 'loc-flag', 'Flagship'));
    card.appendChild(top);

    const addr = el('address');
    addr.textContent = loc.address;
    card.appendChild(addr);

    const phone = el('p', 'loc-line');
    phone.appendChild(el('b', null, 'Phone'));
    const phoneLink = el('a', null, loc.phone);
    phoneLink.href = 'tel:' + loc.tel;
    phone.appendChild(phoneLink);
    card.appendChild(phone);

    const hours = el('p', 'loc-line');
    hours.appendChild(el('b', null, 'Hours'));
    hours.appendChild(el('span', null, loc.hours));
    card.appendChild(hours);

    card.appendChild(el('p', 'loc-line', loc.note));

    const actions = el('div', 'loc-actions');
    const map = el('a', 'loc-link', 'Open in Maps');
    map.href = mapUrl(loc.address);
    map.target = '_blank';
    map.rel = 'noopener';
    actions.appendChild(map);

    const book = el('a', 'loc-link', 'Book here');
    book.href = '#reservations';
    book.addEventListener('click', () => {
      const sel = $('#rOutlet');
      if (sel) sel.value = loc.name;
    });
    actions.appendChild(book);

    card.appendChild(actions);
    locGrid.appendChild(card);
  });

  /* ---------------- reservation form ---------------- */
  const form = $('#reserveForm');
  const done = $('#reserveDone');
  const outletSelect = $('#rOutlet');

  LOCATIONS.forEach(loc => outletSelect.appendChild(el('option', null, loc.name)));

  const dateInput = $('#rDate');
  const today = new Date();
  const iso = d => d.toISOString().slice(0, 10);
  dateInput.min = iso(today);
  const maxDate = new Date(today);
  maxDate.setDate(maxDate.getDate() + 60);
  dateInput.max = iso(maxDate);
  dateInput.value = iso(today);

  const RULES = {
    rName: v => v.trim().length >= 2 || 'Please tell us who the table is for.',
    rPhone: v => /^[\d\s+()-]{7,}$/.test(v.trim()) || 'Enter a phone number we can call back on.',
    rOutlet: v => v !== '' || 'Choose an outlet.',
    rDate: v => {
      if (!v) return 'Pick a date.';
      if (v < dateInput.min) return 'That date has already passed.';
      if (v > dateInput.max) return 'We only take bookings up to 60 days ahead.';
      return true;
    },
    rTime: v => v !== '' || 'Pick a time.'
  };

  function validateField(id) {
    const input = $('#' + id);
    const wrap = input.closest('.field');
    const errBox = wrap.querySelector('[data-err]');
    const result = RULES[id] ? RULES[id](input.value) : true;
    const ok = result === true;
    wrap.classList.toggle('has-error', !ok);
    errBox.textContent = ok ? '' : result;
    input.setAttribute('aria-invalid', ok ? 'false' : 'true');
    return ok;
  }

  Object.keys(RULES).forEach(id => {
    const input = $('#' + id);
    input.addEventListener('blur', () => { if (input.value) validateField(id); });
    input.addEventListener('input', () => {
      if (input.closest('.field').classList.contains('has-error')) validateField(id);
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    const results = Object.keys(RULES).map(validateField);
    if (results.some(ok => !ok)) {
      const firstBad = $('.field.has-error input, .field.has-error select');
      if (firstBad) firstBad.focus();
      return;
    }

    const loc = LOCATIONS.find(l => l.name === outletSelect.value) || LOCATIONS[0];
    const when = new Date(dateInput.value + 'T' + ($('#rTime').value || '20:00'));
    const dayText = when.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const timeText = when.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    const guests = $('#rGuests').value;

    $('#doneSummary').textContent =
      $('#rName').value.trim() + ', ' + guests + (guests === '12+' ? '' : guests === '1' ? ' guest' : ' guests') +
      ' at Butt Karahi ' + loc.name + ' on ' + dayText + ' at ' + timeText + '.' +
      ($('#rParlor').checked ? ' Post-dinner seating requested at the Ice Cream & Kulfa Parlor.' : '');

    const call = $('#doneCall');
    call.href = 'tel:' + loc.tel;
    call.textContent = 'Call ' + loc.name;

    form.hidden = true;
    done.hidden = false;
    done.setAttribute('tabindex', '-1');
    done.focus();
  });

  $('#doneReset').addEventListener('click', () => {
    done.hidden = true;
    form.hidden = false;
    form.reset();
    dateInput.value = iso(today);
    $('#rTime').value = '20:00';
    $$('.field', form).forEach(f => f.classList.remove('has-error'));
    $$('.err', form).forEach(n => { n.textContent = ''; });
    $('#rName').focus();
  });

  /* ---------------- header, nav and scroll spy ---------------- */
  const header = $('#siteHeader');
  const navToggle = $('#navToggle');
  const nav = $('#siteNav');

  function closeNav() {
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
  }

  navToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  });

  $$('.site-nav a').forEach(a => a.addEventListener('click', closeNav));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeNav(); });

  const sections = ['menu', 'ice-cream', 'locations', 'reservations', 'contact']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      header.classList.toggle('is-stuck', window.scrollY > 40);

      const probe = window.scrollY + window.innerHeight * 0.32;
      let currentId = null;
      sections.forEach(sec => { if (sec.offsetTop <= probe) currentId = sec.id; });
      $$('a[data-nav]').forEach(a => {
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + currentId);
      });
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => { if (window.innerWidth > 860) closeNav(); });
  onScroll();

  /* ---------------- reveal on scroll ---------------- */
  const revealables = $$('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const siblings = entry.target.parentElement
          ? Array.from(entry.target.parentElement.children).filter(c => c.classList.contains('reveal'))
          : [entry.target];
        const idx = Math.max(0, siblings.indexOf(entry.target));
        entry.target.style.transitionDelay = Math.min(idx * 70, 350) + 'ms';
        entry.target.classList.add('is-in');
        obs.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealables.forEach(node => io.observe(node));
  } else {
    revealables.forEach(node => node.classList.add('is-in'));
  }

  /* ---------------- misc ---------------- */
  $('#year').textContent = new Date().getFullYear();

  /* Anchor targets should not hide under the fixed header. */
  const headerOffset = 84;
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href').slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({
        top: y,
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
      });
      history.replaceState(null, '', '#' + id);
    });
  });
})();
