// Floating Keywords Animation
function initFloatingKeywords() {
    const keywords = document.querySelectorAll('.keyword');

    keywords.forEach((keyword, index) => {
        // Random starting position
        const startX = Math.random() * 100;
        const endX = startX + (Math.random() - 0.5) * 40;

        // Random delay to stagger animations
        const delay = Math.random() * 5;

        // Get speed from data attribute
        const speed = keyword.getAttribute('data-speed') || 2;
        const duration = 15 + (Math.random() * 10);

        // Set CSS variables
        keyword.style.setProperty('--x-start', `${startX}vw`);
        keyword.style.setProperty('--x-end', `${endX}vw`);
        keyword.style.left = `${startX}vw`;
        keyword.style.animationDuration = `${duration}s`;
        keyword.style.animationDelay = `${delay}s`;
    });

    // Start checking for overlaps
    checkKeywordOverlaps();
}

// Check if keywords overlap with text elements
function checkKeywordOverlaps() {
    const keywords = document.querySelectorAll('.keyword');
    const textElements = document.querySelectorAll('.main-title, .hero-tagline, .section-title, .about-description, .episode-title');

    function isOverlapping(elem1, elem2) {
        const rect1 = elem1.getBoundingClientRect();
        const rect2 = elem2.getBoundingClientRect();

        return !(
            rect1.right < rect2.left ||
            rect1.left > rect2.right ||
            rect1.bottom < rect2.top ||
            rect1.top > rect2.bottom
        );
    }

    function updateOverlaps() {
        keywords.forEach(keyword => {
            let hasOverlap = false;

            textElements.forEach(textElement => {
                if (isOverlapping(keyword, textElement)) {
                    hasOverlap = true;
                }
            });

            if (hasOverlap) {
                keyword.classList.add('dimmed');
            } else {
                keyword.classList.remove('dimmed');
            }
        });

        requestAnimationFrame(updateOverlaps);
    }

    updateOverlaps();
}

// Reveal on Scroll
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(reveal => {
        observer.observe(reveal);
    });
}

// Smooth Scroll for Anchor Links
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Skip if href is just "#"
            if (href === '#') {
                e.preventDefault();
                return;
            }

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Episode Play Button Interaction
function initEpisodePlayButtons() {
    const playButtons = document.querySelectorAll('.episode-play');

    playButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();

            // Toggle play/pause icon
            const svg = this.querySelector('svg');
            const currentPath = svg.querySelector('path').getAttribute('d');

            if (currentPath.includes('M8 5v14l11-7z')) {
                // Change to pause icon
                svg.querySelector('path').setAttribute('d', 'M6 4h4v16H6V4zm8 0h4v16h-4V4z');
                this.setAttribute('aria-label', this.getAttribute('aria-label').replace('再生', '一時停止'));
            } else {
                // Change to play icon
                svg.querySelector('path').setAttribute('d', 'M8 5v14l11-7z');
                this.setAttribute('aria-label', this.getAttribute('aria-label').replace('一時停止', '再生'));
            }

            // Add a ripple effect
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                width: 100%;
                height: 100%;
                border-radius: 50%;
                background: rgba(126, 217, 87, 0.5);
                top: 0;
                left: 0;
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;

            this.style.position = 'relative';
            this.appendChild(ripple);

            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(2);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Platform Card Hover Effect Enhancement
function initPlatformCards() {
    const cards = document.querySelectorAll('.platform-card');

    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            // Add a subtle glow effect
            this.style.boxShadow = '0 20px 60px rgba(126, 217, 87, 0.3), 0 0 40px rgba(126, 217, 87, 0.2)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });
}

// Parallax Effect on Scroll
function initParallax() {
    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrolled = window.pageYOffset;
                const magnifier = document.querySelector('.magnifier-container');

                if (magnifier) {
                    magnifier.style.transform = `translateY(${scrolled * 0.3}px)`;
                    magnifier.style.opacity = 1 - (scrolled / 800);
                }

                ticking = false;
            });

            ticking = true;
        }
    });
}

// Add Dynamic Grid Pattern to Background
function addBackgroundPattern() {
    const hero = document.querySelector('.hero');

    const pattern = document.createElement('div');
    pattern.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background-image:
            repeating-linear-gradient(0deg, rgba(126, 217, 87, 0.03) 0px, rgba(126, 217, 87, 0.03) 1px, transparent 1px, transparent 50px),
            repeating-linear-gradient(90deg, rgba(126, 217, 87, 0.03) 0px, rgba(126, 217, 87, 0.03) 1px, transparent 1px, transparent 50px);
        pointer-events: none;
        z-index: 0;
    `;

    hero.insertBefore(pattern, hero.firstChild);
}

// Cursor Trail Effect (Optional - can be disabled for performance)
function initCursorTrail() {
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Create custom cursor glow (subtle)
    const cursor = document.createElement('div');
    cursor.style.cssText = `
        position: fixed;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: rgba(126, 217, 87, 0.3);
        pointer-events: none;
        z-index: 9999;
        mix-blend-mode: screen;
        transition: transform 0.15s ease-out;
        box-shadow: 0 0 20px rgba(126, 217, 87, 0.4);
    `;
    document.body.appendChild(cursor);

    function animate() {
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;

        cursor.style.left = cursorX - 10 + 'px';
        cursor.style.top = cursorY - 10 + 'px';

        requestAnimationFrame(animate);
    }

    animate();
}

// Fetch and Display Episodes from RSS Feed
async function fetchEpisodes() {
    const RSS_URL = 'https://anchor.fm/s/10ed6c8b0/podcast/rss';
    const episodesContainer = document.querySelector('.episodes-list');

    if (!episodesContainer) return;

    try {
        // Fetch RSS feed directly
        const response = await fetch(RSS_URL);
        const xmlText = await response.text();

        // Parse RSS XML
        const parser = new DOMParser();
        const xml = parser.parseFromString(xmlText, 'text/xml');

        // Get all items (episodes)
        const items = xml.querySelectorAll('item');
        const episodes = [];

        // Extract episode data (limit to 3 most recent)
        for (let i = 0; i < Math.min(3, items.length); i++) {
            const item = items[i];

            const title = item.querySelector('title')?.textContent || 'Untitled';
            const description = item.querySelector('description')?.textContent || '';
            const pubDate = item.querySelector('pubDate')?.textContent || '';
            const duration = item.querySelector('itunes\\:duration, duration')?.textContent || '';
            const enclosure = item.querySelector('enclosure');
            const audioUrl = enclosure?.getAttribute('url') || '';

            // Format date
            const date = new Date(pubDate);
            const formattedDate = date.toLocaleDateString('ja-JP', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit'
            }).replace(/\//g, '.');

            // Format duration
            const formattedDuration = formatDuration(duration);

            episodes.push({
                number: items.length - i,
                title,
                description: sanitizeHtml(description),
                date: formattedDate,
                duration: formattedDuration,
                audioUrl
            });
        }

        // Clear existing episodes
        episodesContainer.innerHTML = '';

        // Create episode cards
        episodes.forEach(episode => {
            const card = createEpisodeCard(episode);
            episodesContainer.appendChild(card);
        });

        // Reinitialize reveal animations
        revealOnScroll();

    } catch (error) {
        console.error('Failed to fetch RSS feed:', error);
        // Keep the static content if fetch fails
    }
}

// Format duration to Japanese format (hh時間mm分ss秒)
function formatDuration(duration) {
    if (!duration) return '';

    let hours = 0;
    let minutes = 0;
    let seconds = 0;

    // If duration is in seconds
    if (!isNaN(duration)) {
        const totalSeconds = parseInt(duration);
        hours = Math.floor(totalSeconds / 3600);
        minutes = Math.floor((totalSeconds % 3600) / 60);
        seconds = totalSeconds % 60;
    } else {
        // If already in HH:MM:SS or MM:SS format
        const parts = duration.split(':');
        if (parts.length === 3) {
            // HH:MM:SS format
            hours = parseInt(parts[0]);
            minutes = parseInt(parts[1]);
            seconds = parseInt(parts[2]);
        } else if (parts.length === 2) {
            // MM:SS format
            minutes = parseInt(parts[0]);
            seconds = parseInt(parts[1]);
        } else {
            return duration;
        }
    }

    // Build Japanese format string
    let result = '';
    if (hours > 0) {
        result += `${hours}時間`;
    }
    if (minutes > 0) {
        result += `${minutes}分`;
    }
    if (seconds > 0) {
        result += `${seconds}秒`;
    }

    return result || '0秒';
}

// Sanitize HTML - allow only safe tags
function sanitizeHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;

    // Allowed tags
    const allowedTags = ['strong', 'b', 'em', 'i', 'br', 'p', 'ul', 'ol', 'li', 'span'];

    // Remove disallowed tags but keep their text content
    const allElements = tmp.querySelectorAll('*');
    allElements.forEach(el => {
        if (!allowedTags.includes(el.tagName.toLowerCase())) {
            // Replace element with its text content
            el.replaceWith(...el.childNodes);
        } else if (el.tagName.toLowerCase() === 'a') {
            // Add security attributes to links
            el.setAttribute('target', '_blank');
            el.setAttribute('rel', 'noopener noreferrer');
        }
    });

    return tmp.innerHTML;
}

// Create episode card HTML
function createEpisodeCard(episode) {
    const article = document.createElement('a');
    article.className = 'episode-card reveal';
    article.href = 'https://podcasts.apple.com/us/podcast/みいだし-fm/id1877473851';
    article.target = '_blank';
    article.rel = 'noopener noreferrer';

    article.innerHTML = `
        <div class="episode-number">EP.${episode.number.toString().padStart(2, '0')}</div>
        <div class="episode-content">
            <h3 class="episode-title">${episode.title}</h3>
            <p class="episode-description">
                ${episode.description.substring(0, 200)}${episode.description.length > 200 ? '...' : ''}
            </p>
            <div class="episode-meta">
                <span class="episode-date">${episode.date}</span>
                ${episode.duration ? `<span class="episode-duration">${episode.duration}</span>` : ''}
            </div>
        </div>
    `;

    return article;
}

// Floating Contact Button Behavior
function initFloatingContactButton() {
    const floatingButton = document.querySelector('.floating-contact-button');
    if (!floatingButton) return;

    let lastScroll = 0;
    let ticking = false;

    window.addEventListener('scroll', () => {
        lastScroll = window.pageYOffset;

        if (!ticking) {
            window.requestAnimationFrame(() => {
                // Hide button when at the very top of the page
                if (lastScroll < 100) {
                    floatingButton.style.opacity = '0';
                    floatingButton.style.pointerEvents = 'none';
                } else {
                    floatingButton.style.opacity = '1';
                    floatingButton.style.pointerEvents = 'auto';
                }

                ticking = false;
            });

            ticking = true;
        }
    });

    // Keyboard accessibility
    floatingButton.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            floatingButton.click();
        }
    });
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initFloatingKeywords();
    revealOnScroll();
    initSmoothScroll();
    initPlatformCards();
    initParallax();
    addBackgroundPattern();
    initFloatingContactButton();

    // Fetch episodes from RSS feed
    fetchEpisodes();

    // Optional: Uncomment to enable cursor trail
    // initCursorTrail();
});

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
});

// Enhance accessibility: keyboard navigation for cards
document.querySelectorAll('.platform-card, .episode-card').forEach(card => {
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            card.click();
        }
    });
});

// Performance optimization: reduce animations on low-end devices
if (navigator.hardwareConcurrency <= 4) {
    document.documentElement.style.setProperty('--transition-smooth', 'ease-in-out');
}

// Add viewport height fix for mobile browsers
function setVH() {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}

setVH();
window.addEventListener('resize', setVH);
