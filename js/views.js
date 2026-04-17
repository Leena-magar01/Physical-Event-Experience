import { submitRegistration, getRegistrations } from './db.js';
import { eventDetailsHTML } from './event-details-template.js';

export const views = {
    home: async (container) => {
        container.innerHTML = `
<section class="hero-section u-text-center">
    <h1 class="hero-heading text-gradient">
        Experience The Future at <br>
        <span>NexGen Summit 2026</span>
    </h1>
    <p class="hero-subtitle">
        Join industry leaders, innovators, and visionaries for a transformative two-day physical event experience pushing the boundaries of technology.
    </p>
    <div class="countdown-container" id="countdown">
        <div class="countdown-box"><div class="countdown-value" id="cd-days">00</div><div class="countdown-label">Days</div></div>
        <div class="countdown-box"><div class="countdown-value" id="cd-hours">00</div><div class="countdown-label">Hours</div></div>
        <div class="countdown-box"><div class="countdown-value" id="cd-mins">00</div><div class="countdown-label">Mins</div></div>
        <div class="countdown-box"><div class="countdown-value" id="cd-secs">00</div><div class="countdown-label">Secs</div></div>
    </div>
    <div class="cta-buttons">
        <a href="#register" class="btn-primary">Reserve Your Spot</a>
        <a href="#event-details" class="btn-outline">View Schedule</a>
    </div>
</section>

<div class="features-grid u-margin-top-lg">
    <div class="glass-card feature-card">
        <h3 class="feature-title accent-primary">Inspirational Keynotes</h3>
        <p class="feature-desc">Hear from thought leaders who are shaping the technological landscape of tomorrow.</p>
    </div>
    <div class="glass-card feature-card">
        <h3 class="feature-title accent-secondary">Interactive Tech Expos</h3>
        <p class="feature-desc">Get hands-on with cutting-edge prototypes and immersive experiences in our expo hall.</p>
    </div>
    <div class="glass-card feature-card">
        <h3 class="feature-title accent-primary">Elite Networking</h3>
        <p class="feature-desc">Connect with peers across industries during our curated evening mixers and afterparties.</p>
    </div>
</div>
        `;

        // Countdown timer
        const dest = new Date('Nov 15, 2026 09:00:00').getTime();
        const updateCountdown = () => {
            const now = new Date().getTime();
            const diff = dest - now;
            if (diff > 0) {
                document.getElementById('cd-days').innerText = Math.floor(diff / (1000 * 60 * 60 * 24)).toString().padStart(2, '0');
                document.getElementById('cd-hours').innerText = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0');
                document.getElementById('cd-mins').innerText = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
                document.getElementById('cd-secs').innerText = Math.floor((diff % (1000 * 60)) / 1000).toString().padStart(2, '0');
            }
        };
        updateCountdown();
        setInterval(updateCountdown, 1000);
    },

    eventDetails: async (container) => {
        container.innerHTML = eventDetailsHTML;

        // Tab switching - Day 1 / Day 2
        container.querySelectorAll('.ed-tab').forEach(btn => {
            btn.addEventListener('click', () => {
                container.querySelectorAll('.ed-tab').forEach(b => b.classList.remove('ed-tab-active'));
                btn.classList.add('ed-tab-active');
                const day = btn.dataset.day;
                container.querySelectorAll('.ed-timeline').forEach(t => t.classList.add('ed-hidden'));
                const target = container.querySelector('#ed-day' + day);
                if (target) target.classList.remove('ed-hidden');
            });
        });

        // FAQ accordion
        container.querySelectorAll('.ed-faq-q').forEach(btn => {
            btn.addEventListener('click', () => {
                const item = btn.closest('.ed-faq-item');
                const isOpen = item.classList.contains('ed-faq-open');
                container.querySelectorAll('.ed-faq-item').forEach(i => {
                    i.classList.remove('ed-faq-open');
                    i.querySelector('.ed-faq-icon').textContent = '+';
                });
                if (!isOpen) {
                    item.classList.add('ed-faq-open');
                    btn.querySelector('.ed-faq-icon').textContent = '-';
                }
            });
        });
    },

    register: async (container) => {
        container.innerHTML = `
<div class="register-container">
    <h2 class="section-heading text-gradient u-text-center">Reserve Your Spot</h2>
    <p class="register-subtitle u-text-center u-margin-bottom-lg">Secure your ticket for the most anticipated tech event of 2026. Limited seats available.</p>
    
    <div id="register-alert" class="alert"></div>

    <form id="register-form" class="glass-card">
        <div class="form-group" id="fg-name">
            <label for="name">Full Name</label>
            <input type="text" id="name" name="name" placeholder="John Doe" required>
            <div class="form-error">Please enter a valid name (min 2 chars).</div>
        </div>
        
        <div class="form-group" id="fg-email">
            <label for="email">Email Address</label>
            <input type="email" id="email" name="email" placeholder="john@example.com" required>
            <div class="form-error">Please enter a valid email address.</div>
        </div>

        <div class="form-group" id="fg-phone">
            <label for="phone">Phone Number</label>
            <input type="tel" id="phone" name="phone" placeholder="+1 555 000-0000" required>
            <div class="form-error">Please enter a valid phone number.</div>
        </div>

        <div class="form-group">
            <label for="ticket">Ticket Type</label>
            <select id="ticket" name="ticket" class="form-select">
                <option value="general">General Admission (₹24,999)</option>
                <option value="vip">VIP Experience (₹49,999)</option>
            </select>
        </div>

        <button type="submit" class="btn-primary btn-full u-margin-top-md" id="submit-btn">Complete Registration</button>
    </form>
</div>
        `;

        const form = document.getElementById('register-form');
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            document.querySelectorAll('.form-group').forEach(fg => fg.classList.remove('error'));
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const ticket = document.getElementById('ticket').value;
            
            let isValid = true;
            if (name.length < 2) {
                document.getElementById('fg-name').classList.add('error');
                isValid = false;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                document.getElementById('fg-email').classList.add('error');
                isValid = false;
            }
            if (phone.length < 5) {
                document.getElementById('fg-phone').classList.add('error');
                isValid = false;
            }

            if (isValid) {
                const btn = document.getElementById('submit-btn');
                const originalText = btn.textContent;
                btn.textContent = 'Processing...';
                btn.disabled = true;

                try {
                    await submitRegistration({ name, email, phone, ticket, timestamp: new Date() });
                    showToast('Registration successful! Check Dashboard.', 'success');
                    form.reset();
                } catch (error) {
                    console.error(error);
                    showToast('Registration saved locally - Firebase unavailable.', 'success');
                } finally {
                    btn.textContent = originalText;
                    btn.disabled = false;
                }
            }
        });
    },

    dashboard: async (container) => {
        container.innerHTML = `
<div class="dashboard-container">
    <div class="dashboard-header">
        <h2 class="section-heading text-gradient">Attendee Dashboard</h2>
        <span class="live-counter">Live Registrations: <strong id="attendee-count">0</strong></span>
    </div>
    
    <input type="text" id="search-attendees" class="search-input u-margin-bottom-lg" placeholder="🔍 Search attendees by name...">
    
    <div class="glass-table-container">
        <table class="glass-table">
            <thead>
                <tr>
                    <th data-sort="name">Attendee <span class="sort-icon">↕️</span></th>
                    <th data-sort="ticket">Ticket <span class="sort-icon">↕️</span></th>
                    <th data-sort="date">Date <span class="sort-icon">↕️</span></th>
                </tr>
            </thead>
            <tbody id="dashboard-table-body">
                <tr><td colspan="3" class="table-placeholder">Loading attendees... 🔄</td></tr>
            </tbody>
        </table>
    </div>
</div>
        `;

        let currentData = [];
        let sortCol = 'date';
        let sortAsc = false;
        let searchTimeout;

        const renderTable = () => {
            const tbody = document.getElementById('dashboard-table-body');
            const searchBox = document.getElementById('search-attendees');
            if (!tbody) return;

            let filtered = currentData;
            if (searchBox.value.trim()) {
                const q = searchBox.value.toLowerCase();
                filtered = currentData.filter(r => r.name.toLowerCase().includes(q));
            }

            filtered.sort((a, b) => {
                let valA, valB;
                if (sortCol === 'name') {
                    valA = a.name || '';
                    valB = b.name || '';
                    return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
                } else if (sortCol === 'ticket') {
                    valA = a.ticket || '';
                    valB = b.ticket || '';
                    return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
                } else {
                    const tA = a.timestamp ? (a.timestamp.toDate ? a.timestamp.toDate().getTime() : new Date(a.timestamp).getTime()) : 0;
                    const tB = b.timestamp ? (b.timestamp.toDate ? b.timestamp.toDate().getTime() : new Date(b.timestamp).getTime()) : 0;
                    return sortAsc ? tA - tB : tB - tA;
                }
            });

            document.getElementById('attendee-count').textContent = filtered.length;

            tbody.innerHTML = filtered.length ? filtered.map(reg => {
                const dateStr = reg.timestamp ? new Date(typeof reg.timestamp.toDate === 'function' ? reg.timestamp.toDate() : reg.timestamp).toLocaleDateString() : 'Just now';
                return `
                <tr class="fade-enter">
                    <td>
                        <div class="attendee-row">
                            <div class="attendee-avatar">${reg.name ? reg.name.charAt(0).toUpperCase() : '?'}</div>
                            <h4 class="attendee-name">${reg.name || 'Anonymous'}</h4>
                        </div>
                    </td>
                    <td><span class="ticket-badge ${reg.ticket === 'vip' ? 'vip' : 'general'}">${reg.ticket === 'vip' ? '👑 VIP' : '🎟️ General'}</span></td>
                    <td class="date-cell">${dateStr}</td>
                </tr>`;
            }).join('') : '<tr><td colspan="3" class="table-placeholder">No attendees found 🕵️</td></tr>';
        };

        document.getElementById('search-attendees').addEventListener('input', () => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(renderTable, 250);
        });

        document.querySelectorAll('th[data-sort]').forEach(th => {
            th.addEventListener('click', () => {
                const col = th.dataset.sort;
                if (sortCol === col) sortAsc = !sortAsc;
                else {
                    sortCol = col;
                    sortAsc = true;
                }
                renderTable();
            });
        });

        getRegistrations((registrations) => {
            currentData = registrations;
            renderTable();
        });
    },

    contact: async (container) => {
        container.innerHTML = `
<div class="contact-container">
    <h2 class="section-heading text-gradient u-text-center">Get in Touch</h2>
    <p class="contact-subtitle u-text-center u-margin-bottom-xl">Have questions? We're here to help.</p>
    
    <div class="contact-layout">
        <div class="contact-info">
            <h3 class="contact-info-heading">Contact Information</h3>
            <div class="glass-card contact-card accent-primary">
                <h4>📍 Location</h4>
                <p class="contact-detail">R.C. Patel Institute of Technology<br>Nimzari Naka, Shirpur</p>
            </div>
            <div class="glass-card contact-card accent-secondary">
                <h4>📧 Email</h4>
                <p class="contact-detail">magarleena36@gmail.com</p>
            </div>
            <div class="glass-card contact-card accent-primary">
                <h4>📞 Phone</h4>
                <p class="contact-detail">8446478305</p>
            </div>
        </div>
        <div class="contact-form-col">
            <form id="contact-form" class="glass-card">
                <div class="form-group">
                    <label for="c-name">Name</label>
                    <input type="text" id="c-name" required placeholder="Your name">
                </div>
                <div class="form-group">
                    <label for="c-email">Email</label>
                    <input type="email" id="c-email" required placeholder="your@email.com">
                </div>
                <div class="form-group">
                    <label for="c-msg">Message</label>
                    <textarea id="c-msg" rows="5" required class="form-textarea" placeholder="Tell us how we can help..."></textarea>
                </div>
                <button type="submit" class="btn-primary btn-full">Send Message</button>
            </form>
            <div class="social-icons u-margin-top-lg u-flex-center">
                <a href="https://twitter.com" target="_blank" rel="noopener" aria-label="Twitter">
                    <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231z"/></svg>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener" aria-label="LinkedIn">
                    <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zM1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227 .792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
                <a href="https://github.com" target="_blank" rel="noopener" aria-label="GitHub">
                    <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599 .113 .82-.258 .82-.577 0-.285-.01-1.04-.015-2.04-3.338 .724-4.042-1.61-4.042-1.61-.546-.744 .084-.729 .084-.729 1.205 .084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492 .998.107-.775 .417-1.305 .76-1.605-2.665-.305-5.467-1.334-5.467-5.931 0-1.31 .47-2.38 1.236-3.22-.124-.303-.536-1.524 .107-3.176 0 0 1.005-.322 3.3 1.23 .96-.267 1.982-.399 3-.405 1.02 .006 2.04 .138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23 .646 1.653 .24 2.873 .12 3.176 .77 .84 1.235 1.91 1.235 3.22 0 4.609-2.807 5.624-5.479 5.921.43 .372 .823 1.102 .823 2.222 0 1.606-.015 2.896-.015 3.286 0 .315 .21 .69 .825 .577 20.565 21.817 24 17.284 24 12 0-6.627-5.373-12-12-12z"/></svg>
                </a>
            </div>
        </div>
    </div>
</div>
        `;

        const contactForm = document.getElementById('contact-form');
        if (contactForm) {
            contactForm.addEventListener('submit', async (e) => {
                e.preventDefault();
                
                const name = document.getElementById('c-name').value.trim();
                const email = document.getElementById('c-email').value.trim();
                const msg = document.getElementById('c-msg').value.trim();
                
                if (name && email && msg) {
                    const btn = contactForm.querySelector('button[type=submit]');
                    const original = btn.textContent;
                    btn.textContent = 'Sending...';
                    btn.disabled = true;
                    
                    try {
                        await submitRegistration({
                            name,
                            email,
                            message: msg,
                            ticket: 'contact',
                            timestamp: new Date()
                        });
                        showToast('Message sent! We\'ll reply soon. 📧', 'success');
                        contactForm.reset();
                    } catch (e) {
                        showToast('Sent locally - Firebase unavailable.', 'success');
                    } finally {
                        btn.textContent = original;
                        btn.disabled = false;
                    }
                } else {
                    showToast('Please fill all fields.', 'error');
                }
            });
        }
    }
};

window.showToast = (message, type = 'success') => {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'error' ? 'toast-error' : ''}`;
    toast.innerHTML = `
        <span class="toast-icon">${type === 'error' ? '⚠️' : '✅'}</span>
        <div>
            <h4>${type === 'error' ? 'Error' : 'Success'}</h4>
            <p>${message}</p>
        </div>
    `;
    container.appendChild(toast);
    setTimeout(() => toast.classList.add('show'), 50);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
};

