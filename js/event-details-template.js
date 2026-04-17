export const eventDetailsHTML = `
<!-- BANNER -->
<div class="ed-banner">
  <div class="ed-banner-bg"></div>
  <div class="ed-banner-overlay">
    <span class="ed-tag">🚀 Premium Tech Event</span>
    <h1 class="ed-banner-title">NexGen Summit <span class="text-gradient">2026</span></h1>
    <p class="ed-banner-meta">
      <span>📅 November 15–16, 2026</span>
      <span>⏰ 9:00 AM – 7:00 PM</span>
      <span>📍 R.C. Patel Institute of Technology, Shirpur</span>
    </p>
  </div>
</div>

<!-- ABOUT -->
<section class="ed-section">
  <div class="ed-label">About the Event</div>
  <h2 class="section-heading text-gradient">Where Innovation Meets Humanity</h2>
  <p class="ed-about">NexGen Summit 2026 is the premier two-day technology conference bringing together the world's most influential innovators, engineers, and thought leaders. With immersive workshops, live demos, and curated networking — NexGen Summit is your launchpad to the future.</p>
</section>

<!-- HIGHLIGHTS -->
<section class="ed-section">
  <div class="ed-label">Key Highlights</div>
  <h2 class="section-heading text-gradient">Why Attend?</h2>
  <div class="ed-highlights-grid">
    <div class="glass-card ed-highlight-card"><div class="ed-icon">🧠</div><h3>AI & ML Keynotes</h3><p>Groundbreaking research from pioneers at the forefront of artificial intelligence.</p></div>
    <div class="glass-card ed-highlight-card"><div class="ed-icon">⚡</div><h3>Quantum Workshops</h3><p>Hands-on experience with real quantum hardware and live problem-solving sessions.</p></div>
    <div class="glass-card ed-highlight-card"><div class="ed-icon">🌐</div><h3>Global Networking</h3><p>Connect with 2,000+ attendees from 40+ countries at exclusive evening events.</p></div>
    <div class="glass-card ed-highlight-card"><div class="ed-icon">🔬</div><h3>Tech Expo Hall</h3><p>Interact with 80+ exhibitors showcasing cutting-edge products and prototypes.</p></div>
    <div class="glass-card ed-highlight-card"><div class="ed-icon">🏆</div><h3>Startup Pitches</h3><p>20 elite startups compete for $500K in seed funding before a live investor panel.</p></div>
  </div>
</section>

<!-- SPEAKERS -->
<section class="ed-section">
  <div class="ed-label">Featured Speakers</div>
  <h2 class="section-heading text-gradient">Visionaries on Stage</h2>
  <div class="ed-speaker-grid">
    <div class="glass-card ed-speaker-card">
      <div class="ed-avatar" style="background:linear-gradient(135deg,#8b5cf6,#3b82f6)">ER</div>
      <h3 class="ed-spk-name">Dr. Elena Rostova</h3>
      <p class="ed-spk-role">Chief Scientist · NeoTech</p>
      <p class="ed-spk-topic">🎤 "The AI Singularity is Already Here"</p>
    </div>
    <div class="glass-card ed-speaker-card">
      <div class="ed-avatar" style="background:linear-gradient(135deg,#3b82f6,#06b6d4)">MJ</div>
      <h3 class="ed-spk-name">Marcus Jenkins</h3>
      <p class="ed-spk-role">Founder & CEO · Quantum Leap</p>
      <p class="ed-spk-topic">🎤 "Quantum Computing in Production"</p>
    </div>
    <div class="glass-card ed-speaker-card">
      <div class="ed-avatar" style="background:linear-gradient(135deg,#a855f7,#ec4899)">LC</div>
      <h3 class="ed-spk-name">Prof. Liam Chen</h3>
      <p class="ed-spk-role">Director · FutureLabs MIT</p>
      <p class="ed-spk-topic">🎤 "Beyond Horizons: Next Decade"</p>
    </div>
    <div class="glass-card ed-speaker-card">
      <div class="ed-avatar" style="background:linear-gradient(135deg,#10b981,#3b82f6)">SD</div>
      <h3 class="ed-spk-name">Sarah Diaz</h3>
      <p class="ed-spk-role">CTO · BioFusion Labs</p>
      <p class="ed-spk-topic">🎤 "Biotech Meets Silicon"</p>
    </div>
    <div class="glass-card ed-speaker-card">
      <div class="ed-avatar" style="background:linear-gradient(135deg,#f59e0b,#ef4444)">AK</div>
      <h3 class="ed-spk-name">Aarav Kapoor</h3>
      <p class="ed-spk-role">VP Engineering · HyperDrive AI</p>
      <p class="ed-spk-topic">🎤 "Scaling LLMs for Impact"</p>
    </div>
  </div>
</section>

<!-- SCHEDULE -->
<section class="ed-section">
  <div class="ed-label">Schedule</div>
  <h2 class="section-heading text-gradient">Two Days of Transformation</h2>
  <div class="ed-tabs">
    <button class="ed-tab ed-tab-active" data-day="1">📅 Day 1 — Nov 15</button>
    <button class="ed-tab" data-day="2">📅 Day 2 — Nov 16</button>
  </div>
  <div class="ed-timeline" id="ed-day1">
    <div class="ed-tl-item"><div class="ed-dot" style="background:#8b5cf6"></div><div class="glass-card ed-tl-card"><span class="ed-time">08:00 AM</span><h4>Registration & Welcome Coffee</h4><p>Main Lobby — Badge pickup, networking, and refreshments</p></div></div>
    <div class="ed-tl-item"><div class="ed-dot" style="background:#8b5cf6"></div><div class="glass-card ed-tl-card"><span class="ed-time">09:00 AM</span><h4>🎤 Opening Keynote: The AI Singularity</h4><p>Main Stage — Dr. Elena Rostova</p></div></div>
    <div class="ed-tl-item"><div class="ed-dot" style="background:#3b82f6"></div><div class="glass-card ed-tl-card"><span class="ed-time">11:00 AM</span><h4>Panel: Quantum Computing Realities</h4><p>Breakout Room A — Expert panel with live Q&A</p></div></div>
    <div class="ed-tl-item"><div class="ed-dot" style="background:#10b981"></div><div class="glass-card ed-tl-card"><span class="ed-time">01:00 PM</span><h4>🍽️ Networking Lunch</h4><p>Terrace Hall — Curated seating for cross-industry connections</p></div></div>
    <div class="ed-tl-item"><div class="ed-dot" style="background:#8b5cf6"></div><div class="glass-card ed-tl-card"><span class="ed-time">02:30 PM</span><h4>Workshop: Build With AI APIs</h4><p>Lab Room B — Hands-on coding with OpenAI, Gemini & more</p></div></div>
    <div class="ed-tl-item"><div class="ed-dot" style="background:#f59e0b"></div><div class="glass-card ed-tl-card"><span class="ed-time">07:00 PM</span><h4>🎉 Evening Mixer & Afterparty</h4><p>Rooftop Lounge — Cocktails, music and elite networking</p></div></div>
  </div>
  <div class="ed-timeline ed-hidden" id="ed-day2">
    <div class="ed-tl-item"><div class="ed-dot" style="background:#3b82f6"></div><div class="glass-card ed-tl-card"><span class="ed-time">09:30 AM</span><h4>🎤 Keynote: Scaling LLMs for Impact</h4><p>Main Stage — Aarav Kapoor, HyperDrive AI</p></div></div>
    <div class="ed-tl-item"><div class="ed-dot" style="background:#3b82f6"></div><div class="glass-card ed-tl-card"><span class="ed-time">11:00 AM</span><h4>Panel: Biotech Frontiers</h4><p>Breakout Room B — Genetic engineering & synthetic biology</p></div></div>
    <div class="ed-tl-item"><div class="ed-dot" style="background:#10b981"></div><div class="glass-card ed-tl-card"><span class="ed-time">01:00 PM</span><h4>🚀 Startup Pitch Competition</h4><p>Main Stage — 20 finalists compete for $500K in funding</p></div></div>
    <div class="ed-tl-item"><div class="ed-dot" style="background:#8b5cf6"></div><div class="glass-card ed-tl-card"><span class="ed-time">02:30 PM</span><h4>Workshop: Neuromorphic Hardware</h4><p>Lab Room C — Hands-on with next-gen chips</p></div></div>
    <div class="ed-tl-item"><div class="ed-dot" style="background:#8b5cf6"></div><div class="glass-card ed-tl-card"><span class="ed-time">04:30 PM</span><h4>🎤 Closing Keynote: Beyond Horizons</h4><p>Main Stage — Prof. Liam Chen, FutureLabs MIT</p></div></div>
    <div class="ed-tl-item"><div class="ed-dot" style="background:#f59e0b"></div><div class="glass-card ed-tl-card"><span class="ed-time">06:00 PM</span><h4>🏆 Awards Ceremony & Closing Gala</h4><p>Grand Ballroom — Celebrate the summit's highlights</p></div></div>
  </div>
</section>

<!-- TICKETS -->
<section class="ed-section">
  <div class="ed-label">Tickets</div>
  <h2 class="section-heading text-gradient">Choose Your Experience</h2>
  <div class="ed-ticket-grid">
    <div class="glass-card ed-ticket-card">
      <div class="ed-ticket-top"><span class="ed-ticket-type">🎟️ General</span><div class="ed-price">₹24,999</div><div class="ed-period">per person</div></div>
      <ul class="ed-ticket-features">
        <li>✓ Full 2-day access</li><li>✓ All keynote sessions</li><li>✓ Expo hall entry</li><li>✓ Networking lunch (Day 1)</li><li class="ed-feat-no">✗ VIP lounge access</li><li class="ed-feat-no">✗ Speaker meet &amp; greet</li>
      </ul>
      <a href="#register" class="btn-outline ed-ticket-btn">Register — General</a>
    </div>
    <div class="glass-card ed-ticket-card ed-ticket-featured">
      <div class="ed-ticket-badge">⭐ Most Popular</div>
      <div class="ed-ticket-top"><span class="ed-ticket-type">👑 VIP</span><div class="ed-price">₹49,999</div><div class="ed-period">per person</div></div>
      <ul class="ed-ticket-features">
        <li>✓ Full 2-day access</li><li>✓ All keynote sessions</li><li>✓ Expo hall entry</li><li>✓ Networking lunch (both days)</li><li>✓ VIP lounge &amp; afterparty</li><li>✓ Speaker meet &amp; greet</li>
      </ul>
      <a href="#register" class="btn-primary ed-ticket-btn">Register — VIP</a>
    </div>
  </div>
</section>

<!-- VENUE / MAP -->
<section class="ed-section">
  <div class="ed-label">Venue</div>
  <h2 class="section-heading text-gradient">Find Your Way to Us</h2>
  <div class="ed-venue-layout">
    <div class="ed-venue-info">
      <div class="glass-card ed-venue-card"><h3>📍 R.C. Patel Institute of Technology</h3><p>Nimzari Naka<br>Shirpur, Maharashtra</p></div>
      <div class="glass-card ed-venue-card"><h3>🚇 Getting There</h3><p><b>Bus:</b> Shirpur Bus Stand<br><b>Car:</b> Mumbai-Agra National Highway<br><b>Parking:</b> Campus Parking Available</p></div>
      <div class="glass-card ed-venue-card"><h3>🏨 Accommodations</h3><p>Local hotels and campus guest houses available. Use code <b style="color:var(--accent-primary)">NEXGEN26</b> for assistance.</p></div>
    </div>
    <div class="ed-map-wrap">
      <iframe class="ed-map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3168.6394082185985!2d-122.08424908468216!3d37.42199977982519!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fba02425dad8f%3A0x6c296c66619367e0!2sGoogleplex!5e0!3m2!1sen!2sus!4v1681234567890" allowfullscreen loading="lazy" title="Venue Map"></iframe>
    </div>
  </div>
</section>

<!-- FAQ -->
<section class="ed-section">
  <div class="ed-label">FAQ</div>
  <h2 class="section-heading text-gradient">Frequently Asked Questions</h2>
  <div class="ed-faq">
    <div class="ed-faq-item glass-card"><button class="ed-faq-q" data-faq="0"><span>Can I attend just one day?</span><span class="ed-faq-icon">+</span></button><div class="ed-faq-a"><p>No — tickets are sold for the full 2-day experience. However, group discounts are available for teams of 5 or more.</p></div></div>
    <div class="ed-faq-item glass-card"><button class="ed-faq-q" data-faq="1"><span>What is the refund policy?</span><span class="ed-faq-icon">+</span></button><div class="ed-faq-a"><p>Full refunds before October 15, 2026 (30 days prior). After that date, tickets are non-refundable but fully transferable. Email tickets@nexgensummit.com.</p></div></div>
    <div class="ed-faq-item glass-card"><button class="ed-faq-q" data-faq="2"><span>Are there accommodation arrangements?</span><span class="ed-faq-icon">+</span></button><div class="ed-faq-a"><p>Yes! Partner hotels offer exclusive rates with code <b>NEXGEN26</b>. Rooms on first-come, first-served basis.</p></div></div>
    <div class="ed-faq-item glass-card"><button class="ed-faq-q" data-faq="3"><span>Will sessions be recorded?</span><span class="ed-faq-icon">+</span></button><div class="ed-faq-a"><p>Main stage keynotes will be recorded and available within 30 days post-event for all registered attendees via the attendee portal.</p></div></div>
  </div>
</section>

<!-- CONTACT -->
<section class="ed-section">
  <div class="glass-card ed-contact-banner">
    <h2 class="section-heading text-gradient" style="margin-bottom:1rem">Have Questions?</h2>
    <p class="ed-about" style="margin-bottom:2rem">Our team is ready to help with any queries about the summit, sponsorships, or registrations.</p>
    <div class="ed-contact-row">
      <div class="ed-contact-item"><span class="ed-contact-icon">📧</span><div><div class="ed-contact-label">General Enquiries</div><a href="mailto:magarleena36@gmail.com" class="ed-contact-link">magarleena36@gmail.com</a></div></div>
      <div class="ed-contact-item"><span class="ed-contact-icon">🎟️</span><div><div class="ed-contact-label">Ticket Support</div><a href="mailto:tickets@nexgensummit.com" class="ed-contact-link">tickets@nexgensummit.com</a></div></div>
      <div class="ed-contact-item"><span class="ed-contact-icon">🤝</span><div><div class="ed-contact-label">Sponsorships</div><a href="mailto:partners@nexgensummit.com" class="ed-contact-link">partners@nexgensummit.com</a></div></div>
      <div class="ed-contact-item"><span class="ed-contact-icon">📞</span><div><div class="ed-contact-label">Phone (Mon–Fri)</div><a href="tel:8446478305" class="ed-contact-link">8446478305</a></div></div>
    </div>
    <div style="margin-top:2rem;text-align:center"><a href="#register" class="btn-primary" style="padding:1rem 3rem;font-size:1.1rem">🚀 Reserve Your Spot Now</a></div>
  </div>
</section>
`;
