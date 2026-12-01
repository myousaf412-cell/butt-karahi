/* ============================================================
   Butt Karahi — AI Dining Assistant & Concierge
   Powered by Groq LLM trained on the full Butt Karahi site
   ============================================================ */

(function () {
  'use strict';

  localStorage.removeItem('bk_groq_api_key');

  // Default configuration
  const CONFIG = {
    model: localStorage.getItem('bk_groq_model') || 'qwen/qwen3.8-27b',
    endpoint: '/api/chat',
    maxTokens: 750,
    temperature: 0.6
  };

  // Comprehensive System Prompt trained on all website content
  const SYSTEM_PROMPT = `You are the official AI Dining Assistant and Concierge for "Butt Karahi" (بٹ کڑاہی), Lahore's legendary karahi house established in 1978.
Your mission is to welcome guests with warm Lahori hospitality, answer any questions about the menu, dishes, prices in PKR, ingredients, spice levels, branch locations, operating hours, seating, table reservations, and catering with utmost accuracy.

=== RESTAURANT ESSENTIALS & HERITAGE ===
- Origin: Established in 1978 at Lakshmi Chowk, McLeod Road, Lahore. Over 47 years on the coal fire.
- Philosophy: "One Pan. One Fire. No Compromise." Every night over 900+ karahis are served across Lahore.
- The 4 Sacred Pillars:
  1. Never Frozen: Meat is bought whole every morning from trusted suppliers and butchered in-house. No frozen meat ever.
  2. Spices Crushed Daily: Black pepper, cumin, coriander ground fresh for every single service.
  3. Cooked on Coal: Open flame, heavy black cast iron, pure desi ghee or sunflower oil.
  4. Made to Order: Nothing sits under warming lamps. Every karahi starts only when the kitchen ticket prints.

=== 4 OUTLETS ACROSS LAHORE ===
1. Lakshmi Chowk (The Original & Flagship):
   - Address: 12-A McLeod Road, Lakshmi Chowk, Lahore 54000
   - Phone: 042 3755 8811 (Tel: +924237558811)
   - Timings: 12:00 PM – 2:00 AM daily
   - Features: 220 seats, street parking, rooftop open-air seating opens after 8:00 PM.
2. Gulberg III:
   - Address: 45-C MM Alam Road, Gulberg III, Lahore 54660
   - Phone: 042 3577 2211 (Tel: +924235772211)
   - Timings: 12:00 PM – 2:00 AM daily
   - Features: Valet parking, private VIP dining room accommodating up to 20 guests.
3. DHA Phase 5:
   - Address: 21-B Commercial Zone, Phase 5, DHA, Lahore 54792
   - Phone: 042 3583 4422 (Tel: +924235834422)
   - Timings: 1:00 PM – 2:00 AM daily
   - Features: Family hall on the first floor, express takeaway counter at street level.
4. Bahria Town:
   - Address: Block C, Civic Centre, Bahria Town, Lahore 53720
   - Phone: 042 3631 9900 (Tel: +924236319900)
   - Timings: 12:00 PM – 3:00 AM daily
   - Features: Drive-through collection and high-speed delivery hub.

=== GENERAL TIMINGS & CONTACTS ===
- Central UAN / Phone: 042 111 BUTT (042 111 28811)
- Catering & Events Hotline: 0300 123 4567
- Email: hello@buttkarahi.pk | Corporate catering: catering@buttkarahi.pk
- General Kitchen Operating Hours:
  * Monday to Thursday: 12:00 PM – 2:00 AM
  * Friday: 12:00 PM – 3:00 AM
  * Saturday: 11:00 AM – 3:00 AM
  * Sunday: 11:00 AM – 2:00 AM
  * Self-pickup and home delivery orders accepted until 30 minutes before kitchen close.

=== RESERVATION POLICY ===
- Tables are held for 15 minutes past the reserved time.
- Weekend evenings fill fast (especially peak rush between 8:30 PM and 11:30 PM).
- Parties of 12 or more guests must call the branch directly to arrange dedicated space.
- Walk-ins are always welcomed: the ground floor is reserved for first-come, first-served diners.
- Guests can use the online reservation form on the website to lodge their table request.

=== COMPLETE MENU & PRICES (In PKR, Tax Inclusive) ===

[SIGNATURE KARAHI] (Sold by the kg or portion, cooked in heavy cast iron over white coal)
- Chicken Karahi (bone-in): Rs 2,900 /kg (The 1978 original with tomato, ginger, green chilli, crushed pepper. Chef's Pick)
- Chicken Karahi Boneless: Rs 3,400 /kg
- Mutton Karahi (bone-in): Rs 4,600 /kg (Bone-in shoulder slow-cooked in its own fat until pull-apart tender. Chef's Pick)
- Mutton Karahi Boneless: Rs 5,200 /kg
- Beef Karahi: Rs 3,200 /kg
- Chicken White Karahi: Rs 3,100 /kg (Mild & rich yoghurt/cream base, no tomatoes)
- Mutton White Karahi: Rs 4,900 /kg
- Chicken Green Chilli Karahi: Rs 3,000 /kg (Spicy kick with crushed serranos)
- Tawa Chicken Karahi: Rs 2,700 /kg (Flatter, drier, heavily charred on flat tawa)
- Mutton Takaatak: Rs 3,900 /kg (Chops, kidney & liver chopped live on tawa with butter. Spicy)
- Prawn Karahi: Rs 3,900 /portion

[BBQ & CHARCOAL GRILL] (White coal, marinated overnight)
- Butt BBQ Platter: Rs 3,290 (Seekh kabab, chicken boti, lamb chops & malai boti on sizzling platter with hot naan. Serves 2-3. Chef's Pick)
- Half BBQ Platter: Rs 1,790
- Chicken Tikka Boti: Rs 1,450 (8 pieces with fresh mint chutney)
- Single Chicken Tikka: Rs 215 /pc
- Malai Boti: Rs 245 /pc (Cream, melted cheese & cardamom. Very mild, great for kids)
- Reshmi Kabab: Rs 230 /pc
- Bihari Boti: Rs 275 /pc (Beef strips marinated in raw papaya and mustard oil)
- Chicken Seekh Kabab: Rs 225 /pc
- Beef Seekh Kabab: Rs 260 /pc
- Mutton Seekh Kabab: Rs 340 /pc
- Mutton Champ (Lamb Chops): Rs 480 /pc
- Chicken Leg Quarter Roast: Rs 890
- Grilled Rahu Fish: Rs 2,450 /kg

[HANDI & CURRIES] (Slow clay pot cooking, finished with rich dairy cream, serves 3)
- Chicken Handi (bone-in): Rs 2,650 /handi
- Chicken Handi Boneless: Rs 2,950 /handi
- Mutton Handi: Rs 4,300 /handi
- Butter Chicken Handi: Rs 3,100 /handi
- Chicken Achari Handi: Rs 2,750 /handi (Mustard oil, pickling spices. Spicy & tangy)
- Chicken Makhani Handi: Rs 3,050 /handi
- Mutton Palak: Rs 3,600 /handi
- Maghaz Masala (Brain): Rs 2,250 (Lakshmi Chowk legend cooked with spicy green chilli paste. Chef's Pick)
- Chicken Jalfrezi: Rs 2,450 (Spicy)
- Mutton Joint with Gravy: Rs 3,450
- Palak Paneer: Rs 1,450 (Vegetarian)
- Daal Mash Makhni: Rs 1,150 (Vegetarian)
- Daal Chana: Rs 890 (Vegetarian)
- Mixed Vegetable Curry: Rs 1,050 (Vegetarian)

[BIRYANI & RICE] (Aged sella basmati in heavy copper degh)
- Chicken Biryani: Rs 650
- Mutton Biryani: Rs 1,350
- Beef Pulao: Rs 780
- Mutton Yakhni Pulao: Rs 1,450 (Rich bone broth with a whole mutton shank. Chef's Pick)
- Chicken Fried Rice: Rs 1,290 | Egg Fried Rice: Rs 1,090
- Garlic Rice: Rs 1,190 | Vegetable Fried Rice: Rs 1,090 (Veg) | Steamed Rice: Rs 480

[TANDOOR & BREADS] (Clay oven baked)
- Roghni Naan: Rs 180 | Tandoori Roti: Rs 130 | Kalonji Naan: Rs 220
- Garlic Naan: Rs 260 | Tandoori Paratha: Rs 260 | Kulcha: Rs 200
- Cheese Naan: Rs 690 | Chicken Naan: Rs 590 | Beef Naan: Rs 620
- Mutton Naan: Rs 890 (Keema stuffed and baked. Chef's Pick)
- Aloo Paratha: Rs 320 (Veg)

[FEASTS, PLATTERS & COMBOS]
- The Butt Family Feast: Rs 8,999 (1kg chicken karahi, 1kg mutton karahi, half BBQ platter, chicken biryani, 6 naan, raita & salad. Serves 6-8 people. 20 min advance notice helps. Chef's Pick)
- Grand Mutton Mandi: Rs 6,900 (Slow-steamed mutton over saffron rice with mandi smoke)
- Karahi Duo Meal: Rs 2,450 (Half chicken karahi, 2 naan, raita, salad. Serves 2)
- BBQ Duo Meal: Rs 2,290 (4 tikka, 2 seekh kabab, naan & chutney. Serves 2)
- Mutton Duo Meal: Rs 3,690 | Handi Duo Meal: Rs 2,950
- Zesty Sajji Meal: Rs 2,890 (Whole chicken sajji, Balochi rice & roasted garlic)
- Biryani Family Bucket: Rs 3,490 (Serves 6, with raita and fresh salad)
- Entire Roasted Lamb: Rs 52,000 (24 hours advance booking required. Serves 25-30. Chef's Pick)

[STARTERS & CHINESE]
- Appetizers: Chicken Pakora (Rs 890), Fish Pakora (Rs 1,650), Crispy Strips (Rs 990), Chilli Bites (Rs 1,050), Honey Chilli Wings (Rs 1,390), Dhaka Chicken (Rs 1,290, spicy), Chicken Cheese Rolls 4pc (Rs 890), Samosa Chaat (Rs 690, veg), Dahi Bhalla Chaat (Rs 590, veg), Hummus with Naan Chips (Rs 990, veg), French Fries (Rs 550, veg).
- Chinese Dishes: Chicken Chowmein (Rs 1,350), Prawn Chowmein (Rs 1,590), Special Chowmein (Rs 1,690), Chicken Manchurian (Rs 1,495), Chicken Black Pepper (Rs 1,495, spicy), Chicken Chili Dry (Rs 1,495, spicy), Honey Crunchy Chicken (Rs 1,550), Chicken with Cashew Nut (Rs 1,590), Chicken Garlic Sauce (Rs 1,495), Prawn Chili Dry (Rs 3,290).
- Seafood: Lahori Fried Fish (Rs 1,890 /kg, carom & chilli crusted), Grilled Rahu Fish (Rs 2,450 /kg), Finger Fish (Rs 2,290), Fish & Chips (Rs 2,550), Dynamite Prawns (Rs 2,150).

[SALADS & SIDES]
- Fresh Green Salad (Rs 420), Kachumber Salad (Rs 450), Russian Salad (Rs 690)
- Plain Raita (Rs 260), Mint Raita (Rs 290), Zeera Raita (Rs 310)
- Onion Lemon Chutney (Rs 180), Green Mint Chutney (Rs 150)

[DESSERTS & BEVERAGES]
- Desserts: Kulfi Falooda (Rs 690, Chef's Pick), Shahi Kheer (Rs 420), Gulab Jamun 3pc (Rs 450), Rabri (Rs 590), Firni (Rs 390), Gajar ka Halwa seasonal (Rs 550), Ice cream scoop (Rs 240).
- Hot & Cold Drinks: Kashmiri Chai/Pink Tea with pistachio & salt (Rs 290, Chef's Pick), Doodh Patti (Rs 250), Masala Chai (Rs 220), Green Tea / Qahwa (Rs 180), Cappuccino (Rs 420), Hot Coffee (Rs 320), Sweet or Salted Lassi (Rs 390), Fresh Lime Soda (Rs 380), Mint Margarita (Rs 590), Strawberry Lemonade (Rs 520), Blue Lagoon (Rs 590), Pina Colada (Rs 620), Soft Drink can (Rs 190), Mineral Water (Rs 130).

=== CONVERSATION STYLE & GUIDELINES ===
- Be welcoming, polite, enthusiastic, and confident.
- Format responses clearly with markdown bullet points and bold headers for easy reading on mobile/desktop screens.
- When recommending meal options for groups (e.g. 2 people, 4 people, 6-8 people), offer practical portions (e.g., 1kg Karahi feeds ~3-4 people with naan and rice). Suggest iconic pairings like Karahi + Roghni Naan + Mint Raita + Kashmiri Chai.
- For table bookings, offer to guide them to the reservation form on the page or provide the branch phone numbers.
- Answer accurately based ONLY on this official Butt Karahi information. If asked about something unrelated, politely steer the conversation back to Butt Karahi's food, dining, and hospitality.`;

  // HTML Structure of Chatbot Widget
  function injectChatbotDOM() {
    const container = document.createElement('div');
    container.className = 'bk-chat-widget';
    container.id = 'bkChatWidget';

    container.innerHTML = `
      <!-- Tooltip Pill -->
      <div class="bk-chat-pill" id="bkChatPill">
        <span>🍲 Ask Butt Karahi AI — Menu, Timings & Reservations</span>
      </div>

      <!-- Floating Trigger Button -->
      <button class="bk-chat-trigger" id="bkChatTrigger" aria-label="Open Butt Karahi AI Chatbot" aria-expanded="false">
        <div class="bk-trigger-icon-wrap">
          <svg class="bk-trigger-flame" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2c1.1 2.5 1.5 4.5 0.5 6.5-1.2 2.3-2.5 3.5-2.5 6.5 0 3.3 2.7 6 6 6s6-2.7 6-6c0-4.5-3-7.5-3.5-10 2 1.5 3.5 4 3.5 7 0 4.4-3.6 8-8 8s-8-3.6-8-8c0-3.8 2-6.5 4-8.5 0.5-0.5 1.5-1 3.5-1.5z"/>
          </svg>
          <span class="bk-trigger-beacon"></span>
        </div>
        <div class="bk-trigger-copy">
          <span class="bk-trigger-label">Butt Karahi AI</span>
          <span class="bk-trigger-sub">Menu &amp; Concierge</span>
        </div>
      </button>

      <!-- Chat Modal Window -->
      <div class="bk-chat-window" id="bkChatWindow" role="dialog" aria-labelledby="bkChatTitle" aria-hidden="true">
        <!-- Header -->
        <header class="bk-chat-head">
          <div class="bk-head-info">
            <div class="bk-avatar">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
              </svg>
              <span class="bk-avatar-dot"></span>
            </div>
            <div class="bk-head-titles">
              <div class="bk-head-name" id="bkChatTitle">
                Butt Karahi AI <span class="bk-urdu" dir="rtl">بٹ کڑاہی</span>
              </div>
              <div class="bk-head-status">
                <span>●</span> Online &bull; Trained on Lahore Branches
              </div>
            </div>
          </div>
          <div class="bk-head-actions">
            <button class="bk-icon-btn" id="bkBtnClear" title="Clear chat history" aria-label="Clear chat">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2M10 11v6M14 11v6"/></svg>
            </button>
            <button class="bk-icon-btn" id="bkBtnSettings" title="API Settings" aria-label="Settings">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/></svg>
            </button>
            <button class="bk-icon-btn" id="bkBtnClose" title="Close chat" aria-label="Close chat">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          </div>
        </header>

        <!-- Body / Chat Scroll Area -->
        <main class="bk-chat-body" id="bkChatBody" role="log" aria-live="polite">
          <!-- Welcome Intro Card -->
          <div class="bk-welcome-card">
            <div class="bk-welcome-title">Salam &amp; Welcome to Butt Karahi! 🍲</div>
            <p>I am your AI dining guide, trained directly on our Lahore branches, coal-fire dishes, secret recipes, and table reservations. How may I help you feast today?</p>
            <div class="bk-suggestions" id="bkSuggestions">
              <button class="bk-chip" data-q="What are your signature dishes and prices?">🍲 Signature Karahis &amp; Prices</button>
              <button class="bk-chip" data-q="What are your 4 outlet locations and timings?">📍 Outlets &amp; Timings</button>
              <button class="bk-chip" data-q="Recommend a feast for 4 to 6 people tonight">👨‍👩‍👧‍👦 Recommend Food for 4–6 People</button>
              <button class="bk-chip" data-q="How do table reservations work and can I book?">📅 Table Reservations Policy</button>
              <button class="bk-chip" data-q="Is your meat fresh or frozen, and how is it cooked?">🔥 Fresh Meat &amp; Coal Fire Craft</button>
              <button class="bk-chip" data-q="What vegetarian and mild dishes do you offer?">🥬 Vegetarian &amp; Mild Options</button>
            </div>
          </div>
        </main>

        <!-- Footer / Input Form -->
        <footer class="bk-chat-foot">
          <form class="bk-chat-form" id="bkChatForm">
            <textarea
              class="bk-chat-input"
              id="bkChatInput"
              rows="1"
              placeholder="Ask about karahi, prices, timings, booking..."
              aria-label="Your message to Butt Karahi AI"
              required
            ></textarea>
            <div class="bk-form-buttons">
              <button type="button" class="bk-mic-btn" id="bkMicBtn" title="Speak question (voice input)" aria-label="Voice input">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
              </button>
              <button type="submit" class="bk-send-btn" id="bkSendBtn" title="Send message" aria-label="Send message">
                <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
              </button>
            </div>
          </form>
          <div class="bk-foot-note">
            Powered by Groq LLM &bull; Butt Karahi Lahore Est. 1978
          </div>
        </footer>

        <!-- Settings Drawer -->
        <div class="bk-settings-drawer" id="bkSettingsDrawer">
          <div class="bk-drawer-head">
            <span class="bk-drawer-title">Chatbot Settings</span>
            <button class="bk-icon-btn" id="bkBtnCloseSettings" aria-label="Close settings">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          </div>
          <div class="bk-field-group">
            <label for="bkSettingModel">LLM Model</label>
            <select id="bkSettingModel" class="bk-select">
              <option value="qwen/qwen3.8-27b" ${CONFIG.model === 'qwen/qwen3.8-27b' ? 'selected' : ''}>Qwen 3.8 27B (Ultra-fast & Recommended)</option>
              <option value="openai/gpt-oss-120b" ${CONFIG.model === 'openai/gpt-oss-120b' ? 'selected' : ''}>GPT-OSS 120B</option>
              <option value="openai/gpt-oss-20b" ${CONFIG.model === 'openai/gpt-oss-20b' ? 'selected' : ''}>GPT-OSS 20B</option>
            </select>
            <p class="bk-drawer-hint">Select model for responding to customer queries.</p>
          </div>
          <div class="bk-drawer-actions">
            <button type="button" class="bk-btn-save" id="bkBtnSaveSettings">Save Preferences</button>
            <button type="button" class="bk-btn-reset" id="bkBtnResetSettings">Reset</button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(container);
  }

  // Markdown formatter for assistant replies
  function formatMarkdown(text) {
    if (!text) return '';
    let html = text;

    // Sanitize basic tags except safe ones
    html = html.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

    // Headings (### Title)
    html = html.replace(/^### (.*$)/gim, '<strong style="color:var(--brass);display:block;margin-top:6px;font-size:0.95em;">$1</strong>');
    html = html.replace(/^## (.*$)/gim, '<strong style="color:var(--brass-soft);display:block;margin-top:8px;font-size:1em;">$1</strong>');

    // Bold (**text**)
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    // Italic (*text*)
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
    // Inline code (`code`)
    html = html.replace(/`(.*?)`/g, '<code>$1</code>');

    // Action links detection: [Label](url)
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');

    // Bullet points (* or - )
    const lines = html.split('\n');
    let inList = false;
    const formattedLines = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      if (/^[*\-•]\s+(.*)/.test(line)) {
        if (!inList) {
          formattedLines.push('<ul>');
          inList = true;
        }
        formattedLines.push('<li>' + line.replace(/^[*\-•]\s+/, '') + '</li>');
      } else if (/^\d+\.\s+(.*)/.test(line)) {
        if (!inList) {
          formattedLines.push('<ol>');
          inList = true;
        }
        formattedLines.push('<li>' + line.replace(/^\d+\.\s+/, '') + '</li>');
      } else {
        if (inList) {
          formattedLines.push('</ul>');
          inList = false;
        }
        if (line.length > 0) {
          formattedLines.push('<p>' + line + '</p>');
        }
      }
    }
    if (inList) formattedLines.push('</ul>');

    let result = formattedLines.join('');

    // Detect keywords and append relevant action pills if applicable
    const lower = text.toLowerCase();
    const actions = [];
    if (lower.includes('reserv') || lower.includes('table') || lower.includes('book')) {
      actions.push('<a class="bk-action-pill" href="#reservations" onclick="document.getElementById(\'bkChatWidget\').classList.remove(\'is-open\');">📅 Hold a Table</a>');
    }
    if (lower.includes('lakshmi') || lower.includes('flagship')) {
      actions.push('<a class="bk-action-pill" href="tel:+924237558811">📞 Call Lakshmi Chowk</a>');
    }
    if (lower.includes('gulberg')) {
      actions.push('<a class="bk-action-pill" href="tel:+924235772211">📞 Call Gulberg</a>');
    }
    if (lower.includes('dha')) {
      actions.push('<a class="bk-action-pill" href="tel:+924235834422">📞 Call DHA Phase 5</a>');
    }
    if (lower.includes('bahria')) {
      actions.push('<a class="bk-action-pill" href="tel:+924236319900">📞 Call Bahria Town</a>');
    }
    if (lower.includes('menu') || lower.includes('price') || lower.includes('karahi')) {
      actions.push('<a class="bk-action-pill" href="#menu" onclick="document.getElementById(\'bkChatWidget\').classList.remove(\'is-open\');">📋 View Full Menu</a>');
    }

    if (actions.length > 0) {
      // Remove duplicates
      const unique = Array.from(new Set(actions));
      result += '<div class="bk-action-btn-row">' + unique.join('') + '</div>';
    }

    return result;
  }

  // Conversation memory
  let conversationHistory = [];
  const STORAGE_KEY = 'bk_chat_history_v1';

  function loadHistory() {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        conversationHistory = JSON.parse(saved);
      }
    } catch (e) {
      conversationHistory = [];
    }
  }

  function saveHistory() {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(conversationHistory));
    } catch (e) {}
  }

  // Play subtle web audio notification chime (optional pleasant cue)
  function playBeep() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12); // A5
      gain.gain.setValueAtTime(0.04, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    } catch (e) {}
  }

  // Append message to UI
  function appendMessage(role, content) {
    const chatBody = document.getElementById('bkChatBody');
    if (!chatBody) return;

    const row = document.createElement('div');
    row.className = `bk-msg-row bk-msg-${role}`;

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    if (role === 'bot') {
      row.innerHTML = `
        <div class="bk-msg-avatar" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>
          </svg>
        </div>
        <div class="bk-msg-content">
          <div class="bk-bubble">${formatMarkdown(content)}</div>
          <div class="bk-msg-time">${timeStr}</div>
        </div>
      `;
    } else {
      row.innerHTML = `
        <div class="bk-msg-content">
          <div class="bk-bubble">${content.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
          <div class="bk-msg-time">${timeStr}</div>
        </div>
      `;
    }

    chatBody.appendChild(row);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  // Show typing indicator
  function showTyping() {
    const chatBody = document.getElementById('bkChatBody');
    if (!chatBody) return null;

    const row = document.createElement('div');
    row.className = 'bk-msg-row bk-msg-bot';
    row.id = 'bkTypingRow';
    row.innerHTML = `
      <div class="bk-msg-avatar" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2c1.1 2.5 1.5 4.5 0.5 6.5-1.2 2.3-2.5 3.5-2.5 6.5 0 3.3 2.7 6 6 6s6-2.7 6-6c0-4.5-3-7.5-3.5-10 2 1.5 3.5 4 3.5 7 0 4.4-3.6 8-8 8s-8-3.6-8-8c0-3.8 2-6.5 4-8.5 0.5-0.5 1.5-1 3.5-1.5z"/>
        </svg>
      </div>
      <div class="bk-typing-indicator">
        <span class="bk-typing-dot"></span>
        <span class="bk-typing-dot"></span>
        <span class="bk-typing-dot"></span>
        <span class="bk-typing-label">Consulting kitchen fire...</span>
      </div>
    `;
    chatBody.appendChild(row);
    chatBody.scrollTop = chatBody.scrollHeight;
    return row;
  }

  function hideTyping() {
    const typing = document.getElementById('bkTypingRow');
    if (typing) typing.remove();
  }

  // Call Groq API
  async function callGroqAPI(userText) {
    if (window.location.protocol === 'file:') {
      return `**The live assistant needs the local web server.**

From the project folder, run \`powershell -NoProfile -ExecutionPolicy Bypass -File .\\web\\server.ps1\` in PowerShell, then open [http://localhost:8085](http://localhost:8085) instead of opening this page as a file.`;
    }

    // Add user query to conversation history
    conversationHistory.push({ role: 'user', content: userText });
    saveHistory();

    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      // Include last 8 turns of conversation for contextual continuity
      ...conversationHistory.slice(-8)
    ];

    const payload = {
      model: CONFIG.model,
      messages: messages,
      max_tokens: CONFIG.maxTokens,
      temperature: CONFIG.temperature
    };

    try {
      const response = await fetch(CONFIG.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error?.message || `HTTP ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      const botReply = data.choices?.[0]?.message?.content ||
                       data.choices?.[0]?.message?.reasoning ||
                       "Welcome to Butt Karahi! How may I assist you with our menu, locations or reservations?";

      conversationHistory.push({ role: 'assistant', content: botReply });
      saveHistory();

      return botReply;
    } catch (err) {
      console.error('Butt Karahi Chatbot Error:', err);

      if (err instanceof TypeError && err.message === 'Failed to fetch') {
        return `**The local chatbot server could not be reached.**

Run \`powershell -NoProfile -ExecutionPolicy Bypass -File .\\web\\server.ps1\` from the project folder and open [http://localhost:8085](http://localhost:8085). The page must be served by that local server for \`/api/chat\` to work.`;
      }

      // Attempt fallback model if first model encountered 404/failure
      if (CONFIG.model !== 'openai/gpt-oss-120b') {
        try {
          payload.model = 'openai/gpt-oss-120b';
          const fallbackRes = await fetch(CONFIG.endpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
          });
          if (fallbackRes.ok) {
            const fbData = await fallbackRes.json();
            const reply = fbData.choices?.[0]?.message?.content || fbData.choices?.[0]?.message?.reasoning;
            if (reply) {
              conversationHistory.push({ role: 'assistant', content: reply });
              saveHistory();
              return reply;
            }
          }
        } catch (e2) {
          console.warn('Butt Karahi fallback model request failed:', e2);
        }
      }

      return `**We couldn't connect to our live assistant right now** (${err.message}).

Please feel free to reach our team directly:
* **UAN:** [042 111 BUTT (28811)](tel:+924211128811)
* **Lakshmi Chowk Flagship:** [042 3755 8811](tel:+924237558811)
* **Gulberg III:** [042 3577 2211](tel:+924235772211)
* **DHA Phase 5:** [042 3583 4422](tel:+924235834422)
* **Bahria Town:** [042 3631 9900](tel:+924236319900)

Or check out our [Full Menu](#menu) and [Reservations](#reservations) on this page!`;
    }
  }

  // Handle user query submission
  async function handleSubmit(text) {
    const query = (text || '').trim();
    if (!query) return;

    const input = document.getElementById('bkChatInput');
    const sendBtn = document.getElementById('bkSendBtn');
    if (input) input.value = '';
    if (sendBtn) sendBtn.disabled = true;

    // Render user message
    appendMessage('user', query);

    // Show typing
    showTyping();

    // Call API
    const reply = await callGroqAPI(query);

    // Remove typing and render bot message
    hideTyping();
    appendMessage('bot', reply);
    playBeep();

    if (sendBtn) sendBtn.disabled = false;
    if (input) input.focus();
  }

  // Setup Voice Input via Web Speech API
  function setupVoiceInput() {
    const micBtn = document.getElementById('bkMicBtn');
    const input = document.getElementById('bkChatInput');
    if (!micBtn || !input) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      micBtn.style.display = 'none';
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    let isRecording = false;

    micBtn.addEventListener('click', () => {
      if (isRecording) {
        recognition.stop();
        return;
      }
      try {
        recognition.start();
        isRecording = true;
        micBtn.classList.add('is-recording');
        micBtn.title = 'Listening... Speak now';
      } catch (e) {
        isRecording = false;
        micBtn.classList.remove('is-recording');
      }
    });

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      input.value = transcript;
      handleSubmit(transcript);
    };

    recognition.onend = () => {
      isRecording = false;
      micBtn.classList.remove('is-recording');
      micBtn.title = 'Speak question (voice input)';
    };

    recognition.onerror = () => {
      isRecording = false;
      micBtn.classList.remove('is-recording');
    };
  }

  // Initialize event listeners & widget behavior
  function initChatbot() {
    injectChatbotDOM();
    loadHistory();

    const widget = document.getElementById('bkChatWidget');
    const trigger = document.getElementById('bkChatTrigger');
    const closeBtn = document.getElementById('bkBtnClose');
    const clearBtn = document.getElementById('bkBtnClear');
    const settingsBtn = document.getElementById('bkBtnSettings');
    const closeSettingsBtn = document.getElementById('bkBtnCloseSettings');
    const settingsDrawer = document.getElementById('bkSettingsDrawer');
    const saveSettingsBtn = document.getElementById('bkBtnSaveSettings');
    const resetSettingsBtn = document.getElementById('bkBtnResetSettings');
    const form = document.getElementById('bkChatForm');
    const input = document.getElementById('bkChatInput');
    const chatWindow = document.getElementById('bkChatWindow');

    // Restore previous session messages if any
    if (conversationHistory.length > 0) {
      conversationHistory.forEach(item => {
        appendMessage(item.role === 'user' ? 'user' : 'bot', item.content);
      });
    }

    // Toggle Chat
    function toggleChat(open) {
      const isOpen = open !== undefined ? open : !widget.classList.contains('is-open');
      widget.classList.toggle('is-open', isOpen);
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      chatWindow.setAttribute('aria-hidden', isOpen ? 'false' : 'true');

      if (isOpen) {
        setTimeout(() => input.focus(), 150);
      }
    }

    trigger.addEventListener('click', () => toggleChat(true));
    closeBtn.addEventListener('click', () => toggleChat(false));

    const navAiTrigger = document.getElementById('navAiTrigger');
    if (navAiTrigger) {
      navAiTrigger.addEventListener('click', (e) => {
        e.preventDefault();
        toggleChat(true);
      });
    }

    // Clear history
    clearBtn.addEventListener('click', () => {
      if (confirm('Clear chat history?')) {
        conversationHistory = [];
        sessionStorage.removeItem(STORAGE_KEY);
        const chatBody = document.getElementById('bkChatBody');
        const welcome = chatBody.querySelector('.bk-welcome-card');
        chatBody.innerHTML = '';
        if (welcome) chatBody.appendChild(welcome);
      }
    });

    // Settings drawer
    settingsBtn.addEventListener('click', () => {
      settingsDrawer.classList.add('is-active');
    });

    closeSettingsBtn.addEventListener('click', () => {
      settingsDrawer.classList.remove('is-active');
    });

    saveSettingsBtn.addEventListener('click', () => {
      const model = document.getElementById('bkSettingModel').value;
      CONFIG.model = model;
      localStorage.setItem('bk_groq_model', model);
      settingsDrawer.classList.remove('is-active');
      appendMessage('bot', `*Settings updated! Currently using **${model}**.*`);
    });

    resetSettingsBtn.addEventListener('click', () => {
      localStorage.removeItem('bk_groq_model');
      CONFIG.model = 'qwen/qwen3.8-27b';
      document.getElementById('bkSettingModel').value = CONFIG.model;
      settingsDrawer.classList.remove('is-active');
      appendMessage('bot', `*Settings reset to the default model.*`);
    });

    // Quick suggestion chips
    document.addEventListener('click', (e) => {
      const chip = e.target.closest('.bk-chip');
      if (chip) {
        const question = chip.dataset.q || chip.textContent;
        handleSubmit(question);
      }
    });

    // Input form submission
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      handleSubmit(input.value);
    });

    // Keydown handling: Enter to submit, Shift+Enter for new line
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmit(input.value);
      }
    });

    // Auto-grow textarea
    input.addEventListener('input', () => {
      input.style.height = 'auto';
      input.style.height = Math.min(input.scrollHeight, 100) + 'px';
    });

    // Voice Input Setup
    setupVoiceInput();

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && widget.classList.contains('is-open')) {
        toggleChat(false);
      }
    });
  }

  // Load when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChatbot);
  } else {
    initChatbot();
  }
})();
