const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    siteNav.classList.toggle("open");
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const introVideoPopup = document.getElementById("introVideoPopup");

if (introVideoPopup) {
  const popupVideo = introVideoPopup.querySelector(".video-popup__player");
  const popupCloseActions = [...introVideoPopup.querySelectorAll("[data-video-close]")];
  const popupSeenKey = "northline_intro_video_seen";

  const closeIntroPopup = () => {
    introVideoPopup.classList.remove("is-open");
    introVideoPopup.setAttribute("aria-hidden", "true");
    document.body.classList.remove("popup-open");

    if (popupVideo) {
      popupVideo.pause();
      popupVideo.currentTime = 0;
    }
  };

  const openIntroPopup = () => {
    introVideoPopup.classList.add("is-open");
    introVideoPopup.setAttribute("aria-hidden", "false");
    document.body.classList.add("popup-open");

    if (popupVideo) {
      const playAttempt = popupVideo.play();
      if (playAttempt && typeof playAttempt.catch === "function") {
        playAttempt.catch(() => {});
      }
    }
  };

  popupCloseActions.forEach((node) => {
    node.addEventListener("click", closeIntroPopup);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && introVideoPopup.classList.contains("is-open")) {
      closeIntroPopup();
    }
  });

  let shouldShowPopup = true;
  try {
    shouldShowPopup = sessionStorage.getItem(popupSeenKey) !== "1";
    if (shouldShowPopup) {
      sessionStorage.setItem(popupSeenKey, "1");
    }
  } catch {
    shouldShowPopup = true;
  }

  if (shouldShowPopup) {
    window.setTimeout(openIntroPopup, 260);
  }
}

const newsletterForm = document.getElementById("newsletterForm");
const emailInput = document.getElementById("emailInput");
const newsletterMessage = document.getElementById("newsletterMessage");

if (newsletterForm && emailInput && newsletterMessage) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!emailInput.checkValidity()) {
      newsletterMessage.textContent = "Please enter a valid email address.";
      newsletterMessage.classList.add("error");
      return;
    }

    newsletterMessage.textContent = "Thanks for subscribing. Your first digest arrives Friday.";
    newsletterMessage.classList.remove("error");
    newsletterForm.reset();
  });
}

const contactForm = document.getElementById("contactForm");
const contactFormMessage = document.getElementById("contactFormMessage");

if (contactForm && contactFormMessage) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactFormMessage.textContent = "Please complete all fields with valid information.";
      contactFormMessage.classList.add("error");
      return;
    }

    contactFormMessage.textContent = "Thanks. Your message has been received and we will reply shortly.";
    contactFormMessage.classList.remove("error");
    contactForm.reset();
  });
}

const postsGrid = document.getElementById("postsGrid");
const loadMoreBtn = document.getElementById("loadMoreBtn");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const filterButtons = [...document.querySelectorAll(".filter-btn")];
const resultsCount = document.getElementById("resultsCount");

if (postsGrid && loadMoreBtn && emptyState && searchInput && resultsCount) {
  const posts = [
    {
      title: "How to structure a frontend project that scales",
      category: "Development",
      author: "Rashid Zada",
      date: "2026-02-27",
      readTime: "7 min read",
      image: "assets/images/b.png",
      excerpt: "A practical folder architecture for teams that need speed now and maintainability later.",
    },
    {
      title: "Design reviews that improve products instead of blocking them",
      category: "Design",
      author: "Areeba Khan",
      date: "2026-02-22",
      readTime: "6 min read",
      image: "assets/images/c.png",
      excerpt: "Turn subjective feedback into structured, high-signal conversations your team can trust.",
    },
    {
      title: "The product roadmap format our team actually follows",
      category: "Product",
      author: "Usman Ali",
      date: "2026-02-20",
      readTime: "8 min read",
      image: "assets/images/d.png",
      excerpt: "Roadmaps should reduce confusion. Here is a lightweight format that keeps everyone aligned.",
    },
    {
      title: "A developer's guide to writing better release notes",
      category: "Development",
      author: "Rashid Zada",
      date: "2026-02-18",
      readTime: "5 min read",
      image: "assets/images/a.png",
      excerpt: "Release notes can build trust when they are clear, useful, and focused on customer impact.",
    },
    {
      title: "Portfolio mistakes that cost junior designers interviews",
      category: "Career",
      author: "Nimra Shah",
      date: "2026-02-15",
      readTime: "6 min read",
      image: "assets/images/b.png",
      excerpt: "Five common portfolio problems and how to fix each one with simple, specific edits.",
    },
    {
      title: "Choosing metrics that reveal real product health",
      category: "Product",
      author: "Hamza Yousaf",
      date: "2026-02-10",
      readTime: "9 min read",
      image: "assets/images/c.png",
      excerpt: "Vanity metrics are easy to track. These KPIs tell you what is actually improving.",
    },
    {
      title: "Animation principles that make interfaces feel alive",
      category: "Design",
      author: "Areeba Khan",
      date: "2026-02-08",
      readTime: "7 min read",
      image: "assets/images/d.png",
      excerpt: "A small set of motion rules to improve polish without slowing down your app.",
    },
    {
      title: "How to prepare for your first engineering management role",
      category: "Career",
      author: "Imran Raza",
      date: "2026-02-02",
      readTime: "8 min read",
      image: "assets/images/a.png",
      excerpt: "Management changes your day-to-day work. Start building these habits before promotion.",
    },
    {
      title: "Reusable UI components without over-engineering",
      category: "Development",
      author: "Rashid Zada",
      date: "2026-01-30",
      readTime: "6 min read",
      image: "assets/images/b.png",
      excerpt: "A balanced approach to reusable components that keeps your codebase flexible.",
    },
  ];

  let activeCategory = "All";
  let visibleCount = 6;

  const sortedPosts = [...posts].sort((a, b) => new Date(b.date) - new Date(a.date));

  function formatDate(value) {
    return new Date(value).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  }

  function getFilteredPosts() {
    const query = searchInput.value.trim().toLowerCase();

    return sortedPosts.filter((post) => {
      const matchesCategory = activeCategory === "All" || post.category === activeCategory;
      const matchesQuery =
        query.length === 0 ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.author.toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });
  }

  function renderPosts() {
    const filtered = getFilteredPosts();
    const visiblePosts = filtered.slice(0, visibleCount);

    postsGrid.innerHTML = visiblePosts
      .map(
        (post) => `
          <article class="post-card">
            <img src="${post.image}" alt="${post.title}">
            <div class="post-card-content">
              <p class="card-chip">${post.category}</p>
              <h3>${post.title}</h3>
              <p class="card-meta">By ${post.author} | ${formatDate(post.date)} | ${post.readTime}</p>
              <p>${post.excerpt}</p>
            </div>
          </article>
        `
      )
      .join("");

    const shown = visiblePosts.length;
    const total = filtered.length;

    resultsCount.textContent = total > 0 ? `Showing ${shown} of ${total} stories` : "Showing 0 stories";
    emptyState.hidden = total > 0;
    loadMoreBtn.hidden = shown >= total || total === 0;
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      visibleCount = 6;

      filterButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");

      renderPosts();
    });
  });

  searchInput.addEventListener("input", () => {
    visibleCount = 6;
    renderPosts();
  });

  loadMoreBtn.addEventListener("click", () => {
    visibleCount += 3;
    renderPosts();
  });

  renderPosts();
}
