/* ============================================================
   Portfolio JS Enhancements — Harsh Kumar
   Features:
     1. Smooth scrolling for nav links
     2. Active nav link on scroll (IntersectionObserver)
     3. Scroll-reveal animations for sections & cards
     4. Typing animation for the role badge
     5. Skill card stagger animation on scroll
     6. Floating "Back to Top" button
     7. Ripple effect on project cards
   ============================================================ */


/* ─── 1. SMOOTH SCROLLING ─────────────────────────────────── */

// Intercept all nav anchor clicks and scroll smoothly instead
// of jumping to the section instantly.

document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault(); // stop the default jump

    const targetId = this.getAttribute('href'); // e.g. "#about"
    const targetSection = document.querySelector(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});


/* ─── 2. ACTIVE NAV LINK ON SCROLL ───────────────────────── */

// As the user scrolls, whichever section is most visible in
// the viewport gets its matching nav link highlighted in gold.

const sections = document.querySelectorAll(
  '#about, #skills, #education, #achievements, #portfolio'
);

const navLinks = document.querySelectorAll('nav a');

// IntersectionObserver fires whenever a section enters/exits
// the viewport. rootMargin shrinks the "active" zone so the
// highlight switches closer to the top of the screen.

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Remove 'active' from all links first
        navLinks.forEach(link => link.classList.remove('active'));

        // Add 'active' to the link that matches this section
        const activeLink = document.querySelector(
          `nav a[href="#${entry.target.id}"]`
        );
        if (activeLink) activeLink.classList.add('active');
      }
    });
  },
  {
    root: null,           // observe relative to the viewport
    rootMargin: '-30% 0px -60% 0px', // trigger near center of screen
    threshold: 0          // fire as soon as any pixel is visible
  }
);

sections.forEach(section => sectionObserver.observe(section));


/* ─── 3. SCROLL-REVEAL ANIMATIONS ────────────────────────── */

// Elements start invisible and slightly shifted down.
// When they enter the viewport, a CSS transition fades
// them in and slides them into place.

// First, inject the animation styles into the document
const revealStyles = document.createElement('style');
revealStyles.textContent = `
  /* Hidden starting state */
  .reveal {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }

  /* Visible state — added by JS when element enters viewport */
  .reveal.visible {
    opacity: 1;
    transform: translateY(0);
  }

  /* Stagger delays for grid children (skills, projects) */
  .reveal-delay-1 { transition-delay: 0.1s; }
  .reveal-delay-2 { transition-delay: 0.2s; }
  .reveal-delay-3 { transition-delay: 0.3s; }
  .reveal-delay-4 { transition-delay: 0.4s; }
  .reveal-delay-5 { transition-delay: 0.5s; }
  .reveal-delay-6 { transition-delay: 0.6s; }

  /* Back-to-top button styles */
  #back-to-top {
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 44px;
    height: 44px;
    background-color: #FFBF00;
    color: #1e1e1e;
    border: none;
    border-radius: 50%;
    font-size: 1.2rem;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    visibility: hidden;
    transition: opacity 0.4s ease, transform 0.3s ease, visibility 0.4s;
    z-index: 999;
    box-shadow: 0 4px 15px rgba(255, 191, 0, 0.3);
  }

  #back-to-top.show {
    opacity: 1;
    visibility: visible;
  }

  #back-to-top:hover {
    transform: translateY(-4px);
  }

  /* Ripple effect on project cards */
  .project {
    position: relative;
    overflow: hidden; /* already set, just confirming */
  }

  .ripple-circle {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 191, 0, 0.2);
    transform: scale(0);
    animation: ripple-expand 0.6s linear;
    pointer-events: none;
  }

  @keyframes ripple-expand {
    to {
      transform: scale(4);
      opacity: 0;
    }
  }

  /* Typing cursor blink */
  .typing-cursor {
    display: inline-block;
    width: 2px;
    height: 1em;
    background: #FFBF00;
    margin-left: 2px;
    vertical-align: middle;
    animation: blink 0.8s step-end infinite;
  }

  @keyframes blink {
    50% { opacity: 0; }
  }

  /* Skill icon pulse on hover (add to existing hover) */
  .item:hover img {
    animation: pulse-icon 0.4s ease;
  }

  @keyframes pulse-icon {
    0%   { transform: scale(1);   }
    50%  { transform: scale(1.2); }
    100% { transform: scale(1);   }
  }

  /* Achievement card slide-in from left */
  .achievement-card.reveal {
    transform: translateX(-20px) translateY(10px);
  }
  .achievement-card.visible {
    transform: translateX(0) translateY(0);
  }
`;
document.head.appendChild(revealStyles);

// Apply the 'reveal' class to the elements we want to animate
const elementsToReveal = [
  // Section headings + content blocks
  '#about .heading', '#about .content',
  '#skills .heading',
  '#education .heading', '.edfirst', '.edsecond',
  '#achievements .heading', '.achievement-card',
  '#portfolio .heading',
];

elementsToReveal.forEach(selector => {
  document.querySelectorAll(selector).forEach(el => {
    el.classList.add('reveal');
  });
});

// Skill grid items — add stagger delays
document.querySelectorAll('.item').forEach((item, i) => {
  item.classList.add('reveal', `reveal-delay-${i + 1}`);
});

// Project cards — add stagger delays
document.querySelectorAll('.project').forEach((project, i) => {
  project.classList.add('reveal', `reveal-delay-${i + 1}`);
});

// IntersectionObserver to trigger the reveal
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Stop observing once revealed — it stays visible
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    root: null,
    rootMargin: '0px',
    threshold: 0.15  // reveal when 15% of element is visible
  }
);

document.querySelectorAll('.reveal').forEach(el => {
  revealObserver.observe(el);
});


/* ─── 4. TYPING ANIMATION FOR ROLE BADGE ─────────────────── */

// The "Frontend Developer" badge in the sidebar types out
// letter by letter, then repeats with new roles.

const rolesText = [
  'Frontend Developer',
  'MERN Stack Learner',
  'UI/UX Enthusiast',
  'Problem Solver'
];

const roleElement = document.querySelector('.profile p');

if (roleElement) {
  // Create a cursor element that blinks
  const cursor = document.createElement('span');
  cursor.classList.add('typing-cursor');

  let roleIndex = 0;   // which role we're on
  let charIndex = 0;   // which character we're at
  let isDeleting = false;

  function typeRole() {
    const currentRole = rolesText[roleIndex];

    if (isDeleting) {
      // Remove one character
      roleElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
    } else {
      // Add one character
      roleElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
    }

    // Re-append cursor after text update
    roleElement.appendChild(cursor);

    let delay = isDeleting ? 60 : 100; // delete faster than type

    if (!isDeleting && charIndex === currentRole.length) {
      // Finished typing — pause before deleting
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      // Finished deleting — move to next role
      isDeleting = false;
      roleIndex = (roleIndex + 1) % rolesText.length;
      delay = 400;
    }

    setTimeout(typeRole, delay);
  }

  // Kick off the typing animation after a short delay
  setTimeout(typeRole, 1200);
}


/* ─── 5. BACK TO TOP BUTTON ──────────────────────────────── */

// A floating circular button appears after the user
// scrolls down 300px. Clicking it scrolls back to the top.

const backToTopBtn = document.createElement('button');
backToTopBtn.id = 'back-to-top';
backToTopBtn.setAttribute('aria-label', 'Back to top');
backToTopBtn.innerHTML = '&#8679;'; // ↑ arrow character
document.body.appendChild(backToTopBtn);

// Show or hide the button based on scroll position
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTopBtn.classList.add('show');
  } else {
    backToTopBtn.classList.remove('show');
  }
});

// Scroll to the very top when clicked
backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ─── 6. RIPPLE EFFECT ON PROJECT CARDS ──────────────────── */

// When a user clicks on a project card, a gold ripple
// expands from the click point — like a water droplet.

document.querySelectorAll('.project').forEach(project => {
  project.addEventListener('click', function (e) {
    // Calculate click position relative to the card
    const rect = this.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Create the ripple circle element
    const ripple = document.createElement('span');
    ripple.classList.add('ripple-circle');

    // Size it based on the card dimensions
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x - size / 2}px`;
    ripple.style.top  = `${y - size / 2}px`;

    this.appendChild(ripple);

    // Remove the ripple element after the animation completes
    ripple.addEventListener('animationend', () => ripple.remove());
  });
});


/* ─── 7. SIDEBAR SOCIAL ICON TOOLTIP ─────────────────────── */

// Shows a small tooltip label on hover for each social icon.
// Reads the href to guess the platform name.

const socialLinks = document.querySelectorAll('.social a');

// Inject tooltip styles
const tooltipStyles = document.createElement('style');
tooltipStyles.textContent = `
  .social a {
    position: relative;
    display: inline-block;
  }

  .social a .tooltip {
    position: absolute;
    bottom: 130%;
    left: 50%;
    transform: translateX(-50%);
    background: #1e1e1e;
    color: #FFBF00;
    border: 1px solid #3a3a3a;
    padding: 3px 8px;
    border-radius: 5px;
    font-size: 0.7rem;
    white-space: nowrap;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.25s ease;
  }

  .social a:hover .tooltip {
    opacity: 1;
  }
`;
document.head.appendChild(tooltipStyles);

// Map href patterns to readable names
const platformNames = {
  'x.com':      'X / Twitter',
  'github.com': 'GitHub',
  'linkedin':   'LinkedIn'
};

socialLinks.forEach(link => {
  const href = link.getAttribute('href') || '';
  let platformLabel = 'Social';

  // Find which platform this link belongs to
  for (const [key, name] of Object.entries(platformNames)) {
    if (href.includes(key)) {
      platformLabel = name;
      break;
    }
  }

  // Create and attach the tooltip span
  const tooltip = document.createElement('span');
  tooltip.classList.add('tooltip');
  tooltip.textContent = platformLabel;
  link.appendChild(tooltip);
});


/* ─── 8. EDUCATION TIMELINE DRAW-IN ANIMATION ────────────── */

// The vertical line in the education section animates
// from height 0 to full height when it scrolls into view.

const timelineLine = document.querySelector('.liner');

if (timelineLine) {
  // Add the CSS for the draw-in animation
  const timelineStyles = document.createElement('style');
  timelineStyles.textContent = `
    .liner {
      transform-origin: top center;
      transform: scaleY(0);
      transition: transform 1s ease;
    }
    .liner.drawn {
      transform: scaleY(1);
    }
  `;
  document.head.appendChild(timelineStyles);

  // Observe the education section; draw the line when visible
  const lineObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          timelineLine.classList.add('drawn');
          lineObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  lineObserver.observe(timelineLine);
}


/* ─── DONE ────────────────────────────────────────────────── */
// All features are self-contained and use no external libraries.
// Link this file in your HTML just before </body>:
//   <script src="script.js"></script>