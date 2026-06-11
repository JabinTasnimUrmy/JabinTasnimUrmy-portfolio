// Mobile navigation toggle
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

// Close nav on link click (for mobile)
document.querySelectorAll('.nav-menu a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
  });
});

// Project filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    // Set active class
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');
    projectCards.forEach(card => {
      const categories = card.getAttribute('data-category').split(' ');
      if (filter === 'all' || categories.includes(filter)) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetId = this.getAttribute('href');
    if (targetId.length > 1) {
      e.preventDefault();
      document.querySelector(targetId).scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Highlight nav links on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });
});

// Counter animation for hero statistics
document.addEventListener('DOMContentLoaded', () => {
  const counters = document.querySelectorAll('.counter-number');
  const options = { threshold: 0.5 };
  const callback = (entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = +counter.getAttribute('data-target');
        // Determine an increment based on target value (fast for small numbers, slower for large)
        const step = Math.max(1, Math.ceil(target / 100));
        let count = 0;
        const update = () => {
          count += step;
          if (count > target) count = target;
          counter.textContent = count;
          if (count < target) {
            requestAnimationFrame(update);
          }
        };
        update();
        observer.unobserve(counter);
      }
    });
  };
  const observer = new IntersectionObserver(callback, options);
  counters.forEach(counter => {
    observer.observe(counter);
  });

  // Read-more toggles for skills tiles
  const readMoreButtons = document.querySelectorAll('.read-more-btn');
  readMoreButtons.forEach(btn => {
    btn.addEventListener('click', function () {
      const tile = this.parentElement;
      tile.classList.toggle('expanded');
      if (tile.classList.contains('expanded')) {
        this.textContent = 'Read less';
      } else {
        this.textContent = 'Read more';
      }
    });
  });

  // Add read-more functionality for each skill category (collapse/expand the list)
  const skillCategories = document.querySelectorAll('.skill-category');
  skillCategories.forEach(category => {
    const skillsList = category.querySelector('ul');
    // Ensure the skills list has the proper class for CSS control
    if (skillsList) {
      skillsList.classList.add('skills-list');
    }
    // Create a read-more button if not already present
    if (!category.querySelector('.category-read-more')) {
      const btn = document.createElement('button');
      btn.className = 'category-read-more';
      btn.textContent = 'Read more';
      category.appendChild(btn);
      btn.addEventListener('click', () => {
        // Toggle the expanded state on the parent category
        category.classList.toggle('expanded');
        btn.textContent = category.classList.contains('expanded') ? 'Read less' : 'Read more';
      });
    }
  });
});

document.addEventListener("mousemove", (e) => {
  // Normalize mouse position (0 to 1)
  const x = e.clientX / window.innerWidth;
  const y = e.clientY / window.innerHeight;

  // Apply small parallax shift
  const stars = document.querySelector(".stars");
  const moveX = (x - 0.5) * 30; // adjust "30" for stronger/weaker effect
  const moveY = (y - 0.5) * 30;

  stars.style.transform = `translate(${moveX}px, ${moveY}px)`;
});

// -- Animated Title Typing Effect --
document.addEventListener('DOMContentLoaded', () => {
  const animatedTitle = document.getElementById('animated-title');
  const titles = ['HPC & Infrastructure Engineer', 'AI/ML & Data Engineer', 'DevOps Engineer', 'Software Engineer', ];
  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentTitle = titles[titleIndex];

    if (isDeleting) {
      // Deleting text
      animatedTitle.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
    } else {
      // Typing text
      animatedTitle.textContent = currentTitle.substring(0, charIndex + 1);
      charIndex++;
    }

    // If word is fully typed
    if (!isDeleting && charIndex === currentTitle.length) {
      isDeleting = true;
      setTimeout(type, 2000); // Wait for 2 seconds before deleting
    }
    // If word is fully deleted
    else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length; // Move to the next title
      setTimeout(type, 100); // Wait before typing the new word
    }
    // Continue typing/deleting
    else {
      const typingSpeed = isDeleting ? 40 : 40;
      setTimeout(type, typingSpeed);
    }
  }

  // Start the animation
  if (animatedTitle) {
    setTimeout(type, 500);
  }
});

// Ensure mobile opens the compose sheet with recipient prefilled
const emailLink = document.getElementById('email-link');
if (emailLink) {
  emailLink.addEventListener('click', (e) => {
    // some mobile browsers/webviews ignore mailto unless we set location directly
    window.location.href = emailLink.href;
  });
}

// About Me read-more toggle
const aboutToggle = document.getElementById('about-toggle');
const aboutExtra  = document.getElementById('about-extra');

if (aboutToggle && aboutExtra) {
  aboutToggle.addEventListener('click', () => {
    const isHidden = aboutExtra.style.display === 'none';
    aboutExtra.style.display = isHidden ? 'block' : 'none';
    aboutToggle.textContent  = isHidden ? 'Read less' : 'Read more';
    aboutToggle.setAttribute('aria-expanded', String(isHidden));
  });
}

