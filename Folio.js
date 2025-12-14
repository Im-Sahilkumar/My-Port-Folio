// ===================================
// INITIALIZATION
// ===================================

// Wait for DOM to load
document.addEventListener("DOMContentLoaded", () => {
  // Initialize all features
  initLoader()
  initParticles()
  initNavbar()
  initTypingEffect()
  initSkillBars()
  initCarousels()
  initThemeToggle()
  initContactForm()
  initScrollEffects()
  initAOS()

  console.log("[v0] Portfolio initialized successfully")
})

// ===================================
// LOADING SPINNER
// ===================================

function initLoader() {
  const loader = document.getElementById("loading-spinner")

  // Hide loader after page loads
  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hidden")
    }, 1000)
  })
}

// ===================================
// PARTICLE ANIMATION
// ===================================

function initParticles() {
  const particlesContainer = document.getElementById("particles-container")
  const particleCount = 50

  for (let i = 0; i < particleCount; i++) {
    createParticle(particlesContainer)
  }

  // Continuously create new particles
  setInterval(() => {
    createParticle(particlesContainer)
  }, 2000)
}

function createParticle(container) {
  const particle = document.createElement("div")
  particle.className = "particle"

  // Random properties
  const size = Math.random() * 4 + 1
  const startX = Math.random() * window.innerWidth
  const duration = Math.random() * 10 + 10
  const delay = Math.random() * 5

  particle.style.width = size + "px"
  particle.style.height = size + "px"
  particle.style.left = startX + "px"
  particle.style.animationDuration = duration + "s"
  particle.style.animationDelay = delay + "s"

  container.appendChild(particle)

  // Remove particle after animation
  setTimeout(
    () => {
      particle.remove()
    },
    (duration + delay) * 1000,
  )
}

// ===================================
// NAVIGATION BAR
// ===================================

function initNavbar() {
  const navbar = document.getElementById("navbar")
  const hamburger = document.getElementById("hamburger")
  const navMenu = document.getElementById("nav-menu")
  const navLinks = document.querySelectorAll(".nav-link")

  // Sticky navbar on scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      navbar.classList.add("scrolled")
    } else {
      navbar.classList.remove("scrolled")
    }
  })

  // Hamburger menu toggle
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active")
    navMenu.classList.toggle("active")
  })

  // Close menu when clicking on links
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active")
      navMenu.classList.remove("active")
    })
  })

  // Active link on scroll
  window.addEventListener("scroll", () => {
    let current = ""
    const sections = document.querySelectorAll(".section, .hero")

    sections.forEach((section) => {
      const sectionTop = section.offsetTop
      const sectionHeight = section.clientHeight

      if (window.scrollY >= sectionTop - 200) {
        current = section.getAttribute("id")
      }
    })

    navLinks.forEach((link) => {
      link.classList.remove("active")
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active")
      }
    })
  })
}

// ===================================
// TYPING EFFECT
// ===================================

function initTypingEffect() {
  const typingText = document.getElementById("typing-text")
  const texts = ["Sahil Kumar", "Full Stack Developer","BCA Student"]

  let textIndex = 0
  let charIndex = 0
  let isDeleting = false
  let typingSpeed = 100

  function type() {
    const currentText = texts[textIndex]

    if (!isDeleting) {
      // Typing
      typingText.textContent = currentText.substring(0, charIndex + 1)
      charIndex++

      if (charIndex === currentText.length) {
        // Pause before deleting
        isDeleting = true
        typingSpeed = 2000
      } else {
        typingSpeed = 150
      }
    } else {
      // Deleting
      typingText.textContent = currentText.substring(0, charIndex - 1)
      charIndex--
      typingSpeed = 100

      if (charIndex === 0) {
        // Move to next text
        isDeleting = false
        textIndex = (textIndex + 1) % texts.length
        typingSpeed = 500
      }
    }

    setTimeout(type, typingSpeed)
  }

  // Start typing effect
  type()
}

// ===================================
// SKILL BARS ANIMATION
// ===================================

function initSkillBars() {
  const skillBars = document.querySelectorAll(".skill-progress")
  let animated = false

  function animateSkills() {
    if (animated) return

    const aboutSection = document.getElementById("about")
    const aboutPosition = aboutSection.getBoundingClientRect().top
    const screenPosition = window.innerHeight / 1.3

    if (aboutPosition < screenPosition) {
      skillBars.forEach((bar) => {
        const progress = bar.getAttribute("data-progress")
        bar.style.width = progress + "%"
      })
      animated = true
    }
  }

  window.addEventListener("scroll", animateSkills)
  animateSkills() // Check on load
}

// ===================================
// PROJECT CAROUSELS
// ===================================

function initCarousels() {
  const carousels = document.querySelectorAll(".project-carousel")

  carousels.forEach((carousel, carouselIndex) => {
    const images = carousel.querySelectorAll(".carousel-image")
    const prevBtn = document.querySelector(`.prev-btn[data-carousel="${carouselIndex}"]`)
    const nextBtn = document.querySelector(`.next-btn[data-carousel="${carouselIndex}"]`)
    const indicators = document.querySelectorAll(`.carousel-indicators[data-carousel-id="${carouselIndex}"] .indicator`)

    let currentSlide = 0

    function showSlide(index) {
      // Remove active class from all
      images.forEach((img) => {
        img.classList.remove("active")
      })
      indicators.forEach((indicator) => {
        indicator.classList.remove("active")
      })

      // Add active class to current
      images[index].classList.add("active")
      indicators[index].classList.add("active")
    }

    function nextSlide() {
      currentSlide = (currentSlide + 1) % images.length
      showSlide(currentSlide)
    }

    function prevSlide() {
      currentSlide = (currentSlide - 1 + images.length) % images.length
      showSlide(currentSlide)
    }

    // Event listeners
    if (nextBtn) {
      nextBtn.addEventListener("click", nextSlide)
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", prevSlide)
    }

    // Indicator clicks
    indicators.forEach((indicator, index) => {
      indicator.addEventListener("click", () => {
        currentSlide = index
        showSlide(currentSlide)
      })
    })

    // Auto-play
    setInterval(nextSlide, 5000)
  })
}

// ===================================
// THEME TOGGLE
// ===================================

function initThemeToggle() {
  const themeToggle = document.getElementById("theme-toggle")
  const body = document.body
  const icon = themeToggle.querySelector("i")

  // Check for saved theme
  const savedTheme = localStorage.getItem("theme")
  if (savedTheme === "light") {
    body.classList.add("light-theme")
    icon.classList.remove("fa-moon")
    icon.classList.add("fa-sun")
  }

  themeToggle.addEventListener("click", () => {
    body.classList.toggle("light-theme")

    if (body.classList.contains("light-theme")) {
      icon.classList.remove("fa-moon")
      icon.classList.add("fa-sun")
      localStorage.setItem("theme", "light")
    } else {
      icon.classList.remove("fa-sun")
      icon.classList.add("fa-moon")
      localStorage.setItem("theme", "dark")
    }
  })
}

// ===================================
// CONTACT FORM
// ===================================

function initContactForm() {
  const form = document.getElementById("contact-form")

  form.addEventListener("submit", (e) => {
    e.preventDefault()

    // Get form values
    const name = document.getElementById("name").value
    const email = document.getElementById("email").value
    const subject = document.getElementById("subject").value
    const message = document.getElementById("message").value

    // Validation
    if (!name || !email || !subject || !message) {
      alert("Please fill in all fields")
      return
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address")
      return
    }

    // Show loading state
    const btnText = form.querySelector(".btn-text")
    const btnLoading = form.querySelector(".btn-loading")

    btnText.style.display = "none"
    btnLoading.style.display = "inline-flex"

    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
      btnText.style.display = "inline"
      btnLoading.style.display = "none"

      alert("Thank you! Your message has been sent successfully.")
      form.reset()
    }, 2000)
  })
}

// ===================================
// SCROLL EFFECTS
// ===================================

function initScrollEffects() {
  const scrollTopBtn = document.getElementById("scroll-top")

  // Show/hide scroll to top button
  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      scrollTopBtn.classList.add("visible")
    } else {
      scrollTopBtn.classList.remove("visible")
    }
  })

  // Scroll to top
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    })
  })

  // Smooth scroll for all links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })
}

// ===================================
// AOS LIBRARY INITIALIZATION
// ===================================

function initAOS() {
  window.AOS.init({
    duration: 1000,
    easing: "ease-out-cubic",
    once: true,
    offset: 100,
    delay: 100,
  })
}

// ===================================
// UTILITY FUNCTIONS
// ===================================

// Debounce function for performance
function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Throttle function for scroll events
function throttle(func, limit) {
  let inThrottle
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args)
      inThrottle = true
      setTimeout(() => {
        inThrottle = false
      }, limit)
    }
  }
}

// Optimize scroll events
const optimizedScroll = throttle(() => {
  // Scroll-based animations can be added here
}, 100)

window.addEventListener("scroll", optimizedScroll)

// ===================================
// PERFORMANCE MONITORING
// ===================================

// Log performance metrics
if ("performance" in window) {
  window.addEventListener("load", () => {
    const perfData = window.performance.timing
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart
    console.log("[v0] Page load time:", pageLoadTime + "ms")
  })
}
