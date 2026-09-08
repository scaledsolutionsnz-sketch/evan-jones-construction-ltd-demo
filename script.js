/* Evan Jones Construction Ltd - site script */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Mobile menu ---- */
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("navMenu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        menu.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---- Rolling hero ---- */
  var slides = document.querySelectorAll(".hero__slide");
  if (slides.length > 1 && !reduced) {
    var i = 0;
    setInterval(function () {
      slides[i].classList.remove("is-active");
      i = (i + 1) % slides.length;
      slides[i].classList.add("is-active");
    }, 6000);
  }

  /* ---- Hero review widget: real Google reviews, same set as the cards ---- */
  var REVIEWS = [
    { quote: "Great team and cannot do enough for you. Highly recommended.", by: "Mike Hill, on Google" },
    { quote: "Mark was on time, polite and very efficient in the work he did. Pleasure to have work on the home.", by: "Kerry Goodall, on Google" }
  ];
  var revBody = document.getElementById("heroReviewBody");
  if (revBody && REVIEWS.length > 1 && !reduced) {
    var r = 0;
    setInterval(function () {
      revBody.classList.add("is-fading");
      setTimeout(function () {
        r = (r + 1) % REVIEWS.length;
        revBody.querySelector("q").textContent = REVIEWS[r].quote;
        revBody.querySelector(".hero__review-by").textContent = REVIEWS[r].by;
        revBody.classList.remove("is-fading");
      }, 450);
    }, 6000);
  }

  /* ---- Reveal on scroll ---- */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  } else {
    items.forEach(function (el) {
      el.classList.add("in");
    });
  }

  /* ---- Gmail compose links (built in JS so the address is never in the HTML) ---- */
  document.querySelectorAll("a[data-gmail]").forEach(function (a) {
    var to = a.getAttribute("data-user") + "@" + a.getAttribute("data-domain");
    a.href =
      "https://mail.google.com/mail/?view=cm&fs=1&to=" +
      encodeURIComponent(to) +
      "&su=" +
      (a.getAttribute("data-su") || "") +
      "&body=" +
      (a.getAttribute("data-body") || "");
    a.target = "_blank";
    a.rel = "noopener";
  });

  /* ---- Footer year ---- */
  var y = document.getElementById("yr");
  if (y) y.textContent = new Date().getFullYear();
})();

/* ---- Facebook embeds ----
   The post plugin only renders at the pixel width you ask it for, so it cannot
   be made fluid with CSS alone. Scale each frame to its column and set the
   wrapper height to match, otherwise the card keeps its full 500px height and
   leaves a gap underneath. */
(function () {
  var grid = document.querySelector('.fb-grid');
  if (!grid) return;
  var BASE = 500;
  var cards = grid.querySelectorAll('.fb-embed');

  /* Every card gets the height of the tallest post, so a short one does not
     leave the row looking ragged. The extra sits as blank card below the
     post rather than cropping anyone's photo off. */
  var tallest = 0;
  cards.forEach(function (card) {
    var frame = card.querySelector('iframe');
    if (!frame) return;
    tallest = Math.max(tallest, parseInt(frame.getAttribute('height'), 10) || 700);
  });

  function fit() {
    cards.forEach(function (card) {
      var frame = card.querySelector('iframe');
      if (!frame) return;
      var scale = Math.min(1, card.clientWidth / BASE);
      frame.style.transform = 'scale(' + scale + ')';
      card.style.height = Math.round(tallest * scale) + 'px';
    });
  }

  grid.classList.add('is-fitted');
  fit();

  var t;
  window.addEventListener('resize', function () {
    clearTimeout(t);
    t = setTimeout(fit, 120);
  });
})();
