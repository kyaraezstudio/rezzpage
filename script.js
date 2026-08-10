```javascript
/* =========================================================
   KYARAEZ — SCRIPT.JS
   Stories • Business • Creativity
========================================================= */

document.addEventListener("DOMContentLoaded", () => {


  /* =======================================================
     MOBILE NAVIGATION
  ======================================================= */

  const menuToggle =
    document.querySelector(".menu-toggle");

  const nav =
    document.querySelector(".nav");

  if (menuToggle && nav) {

    menuToggle.addEventListener("click", () => {

      const isOpen =
        nav.classList.toggle("open");

      menuToggle.setAttribute(
        "aria-expanded",
        isOpen
      );

    });


    // Close mobile menu after clicking a link

    nav.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        nav.classList.remove("open");

        menuToggle.setAttribute(
          "aria-expanded",
          "false"
        );

      });

    });

  }


  /* =======================================================
     HERO SLIDER
  ======================================================= */

  const slider =
    document.querySelector(
      '[data-slider="hero"]'
    );

  if (slider) {

    const slides =
      slider.querySelectorAll(".slide");

    const dotsContainer =
      slider.querySelector(".dots");

    const prev =
      slider.querySelector(".prev");

    const next =
      slider.querySelector(".next");

    let current = 0;

    let autoplay;


    /* -------------------------------------------------------
       CREATE DOTS
    ------------------------------------------------------- */

    slides.forEach((_, index) => {

      const dot =
        document.createElement("button");

      dot.className = "dot";

      dot.setAttribute(
        "aria-label",
        `Go to slide ${index + 1}`
      );

      dot.addEventListener(
        "click",
        () => {

          goToSlide(index);

          restartAutoplay();

        }
      );

      dotsContainer.appendChild(dot);

    });


    const dots =
      dotsContainer.querySelectorAll(".dot");


    /* -------------------------------------------------------
       CHANGE SLIDE
    ------------------------------------------------------- */

    function goToSlide(index) {

      slides[current].classList.remove(
        "active"
      );

      dots[current].classList.remove(
        "active"
      );

      current =
        (index + slides.length) %
        slides.length;

      slides[current].classList.add(
        "active"
      );

      dots[current].classList.add(
        "active"
      );

    }


    /* -------------------------------------------------------
       NEXT / PREVIOUS
    ------------------------------------------------------- */

    function nextSlide() {

      goToSlide(current + 1);

    }

    function previousSlide() {

      goToSlide(current - 1);

    }


    next?.addEventListener(
      "click",
      () => {

        nextSlide();

        restartAutoplay();

      }
    );


    prev?.addEventListener(
      "click",
      () => {

        previousSlide();

        restartAutoplay();

      }
    );


    /* -------------------------------------------------------
       AUTOPLAY
    ------------------------------------------------------- */

    function startAutoplay() {

      autoplay =
        setInterval(
          nextSlide,
          5000
        );

    }


    function restartAutoplay() {

      clearInterval(autoplay);

      startAutoplay();

    }


    // Initial state

    goToSlide(0);

    startAutoplay();


    /* -------------------------------------------------------
       PAUSE ON HOVER
    ------------------------------------------------------- */

    slider.addEventListener(
      "mouseenter",
      () => {

        clearInterval(autoplay);

      }
    );


    slider.addEventListener(
      "mouseleave",
      () => {

        startAutoplay();

      }
    );


    /* -------------------------------------------------------
       TOUCH / SWIPE
    ------------------------------------------------------- */

    let touchStartX = 0;

    let touchEndX = 0;


    slider.addEventListener(
      "touchstart",
      event => {

        touchStartX =
          event.changedTouches[0].screenX;

      },
      { passive: true }
    );


    slider.addEventListener(
      "touchend",
      event => {

        touchEndX =
          event.changedTouches[0].screenX;

        const distance =
          touchStartX - touchEndX;


        if (Math.abs(distance) > 50) {

          if (distance > 0) {

            nextSlide();

          } else {

            previousSlide();

          }

          restartAutoplay();

        }

      },
      { passive: true }
    );

  }


  /* =======================================================
     JOURNEY / 10 ACHIEVEMENT SLIDER
  ======================================================= */

  const journeyTrack =
    document.querySelector(
      ".journey-track"
    );

  const journeyWindow =
    document.querySelector(
      ".journey-window"
    );

  const journeyNext =
    document.querySelector(
      ".journey-next"
    );

  const journeyPrev =
    document.querySelector(
      ".journey-prev"
    );


  if (
    journeyTrack &&
    journeyWindow &&
    journeyNext &&
    journeyPrev
  ) {

    let journeyIndex = 0;


    function getVisibleCards() {

      if (window.innerWidth <= 700) {

        return 1;

      }

      if (window.innerWidth <= 900) {

        return 2;

      }

      return 4;

    }


    function updateJourney() {

      const cards =
        journeyTrack.querySelectorAll(
          ".journey-card"
        );

      if (!cards.length) return;


      const visible =
        getVisibleCards();


      const maxIndex =
        Math.max(
          0,
          cards.length - visible
        );


      journeyIndex =
        Math.min(
          journeyIndex,
          maxIndex
        );


      const gap = 15;

      const cardWidth =
        cards[0].offsetWidth + gap;


      journeyTrack.style.transform =
        `translateX(-${journeyIndex * cardWidth}px)`;


      journeyPrev.disabled =
        journeyIndex <= 0;

      journeyNext.disabled =
        journeyIndex >= maxIndex;


      journeyPrev.style.opacity =
        journeyIndex <= 0
          ? "0.4"
          : "1";


      journeyNext.style.opacity =
        journeyIndex >= maxIndex
          ? "0.4"
          : "1";

    }


    journeyNext.addEventListener(
      "click",
      () => {

        const cards =
          journeyTrack.querySelectorAll(
            ".journey-card"
          );

        const visible =
          getVisibleCards();

        const maxIndex =
          Math.max(
            0,
            cards.length - visible
          );


        if (
          journeyIndex <
          maxIndex
        ) {

          journeyIndex++;

          updateJourney();

        }

      }
    );


    journeyPrev.addEventListener(
      "click",
      () => {

        if (
          journeyIndex > 0
        ) {

          journeyIndex--;

          updateJourney();

        }

      }
    );


    window.addEventListener(
      "resize",
      () => {

        updateJourney();

      }
    );


    updateJourney();

  }


  /* =======================================================
     LANGUAGE SYSTEM
  ======================================================= */

  const translations = {

    id: {

      announcement:
        "Selamat datang di ruang cerita, ide, dan karya KYARAEZ.",

      navAbout:
        "About",

      navStories:
        "Stories",

      navBusiness:
        "Business",

      navAchievements:
        "Journey",

      navShop:
        "Shop",

      navContact:
        "Contact",


      heroTitle:
        "Ruang kecil untuk <em>cerita</em>, ide & karya yang berarti.",

      heroText:
        "Personal blog dan small business yang merayakan kreativitas, perjalanan, dan hal-hal sederhana yang dibuat dengan hati.",

      exploreStories:
        "Explore Stories",

      seeBusiness:
        "See Business",


      metaStories:
        "Stories",

      metaIdeas:
        "Ideas",

      metaWorks:
        "Works",


      note:
        "made with intention<br><small>& a little green</small>",


      aboutTitle:
        "Hi, I'm <em>Rezkya.</em><br>Welcome to my little corner.",

      bio:
        "KYARAEZ adalah ruang personal untuk berbagi cerita, perjalanan, ide kreatif, dan karya yang sedang tumbuh. Di sini, personal stories bertemu dengan small business — tempat proses, eksperimen, dan mimpi kecil punya ruang untuk berkembang.",

      sayHello:
        "Say hello",


      storiesTitle:
        "Stories worth <em>keeping.</em>",

      viewAll:
        "View all",

      story1:
        "Tentang proses menjadi versi terbaik diri sendiri.",

      story2:
        "Ide kecil yang akhirnya menjadi sesuatu.",

      story3:
        "Belajar menikmati perjalanan, bukan hanya tujuan.",


      businessTitle:
        "Small things, <em>made beautifully.</em>",

      businessText:
        "Area ini siap dikembangkan menjadi katalog produk, layanan, custom order, dan koleksi karya KYARAEZ.",


      journeyTitle:
        "10 moments that <em>shaped the journey.</em>",

      journeySub:
        "Prestasi & pengalaman — satu ruang untuk terus diperbarui.",


      j1:
        "Prestasi atau pencapaian utama yang ingin kamu tampilkan.",

      j2:
        "Pengalaman mengikuti kompetisi dan proses belajar di dalamnya.",

      j3:
        "Project kreatif yang pernah dikerjakan dari ide sampai hasil.",

      j4:
        "Pengalaman organisasi, kepemimpinan, atau kolaborasi.",

      j5:
        "Satu milestone yang terasa kecil, tetapi sangat berarti.",

      j6:
        "Karya desain, tulisan, konten, atau eksperimen kreatif.",

      j7:
        "Skill baru yang dipelajari dan bagaimana skill itu berkembang.",

      j8:
        "Kolaborasi yang membuka perspektif dan pengalaman baru.",

      j9:
        "Pengalaman membangun, mencoba, dan mengembangkan small business.",

      j10:
        "Mimpi dan langkah berikutnya yang sedang dipersiapkan.",


      valuesTitle:
        "Create slowly.<br><em>Grow intentionally.</em>",

      v1:
        "Jujur pada proses dan cerita yang dibagikan.",

      v2:
        "Setiap detail dibuat dengan tujuan dan perhatian.",

      v3:
        "Terus belajar, mencoba, dan berkembang.",


      shopTitle:
        "A little shop for <em>little joys.</em>",

      shopText:
        "Produk di atas masih berupa contoh template. Tinggal ganti nama, foto, harga, dan deskripsinya saat katalog asli siap.",

      shopNow:
        "Browse collection",


      contactTitle:
        "Let's make something <em>meaningful.</em>",

      contactText:
        "Untuk pertanyaan, kolaborasi, custom order, atau sekadar menyapa, hubungi KYARAEZ.",


      cartTitle:
        "Your cart",

      cartEmpty:
        "Keranjang masih kosong.",

      checkout:
        "Checkout via WhatsApp",


      footerText:
        "Made with intention, curiosity, and a little green."

    },


    en: {

      announcement:
        "Welcome to KYARAEZ — a space for stories, ideas, and creations.",

      navAbout:
        "About",

      navStories:
        "Stories",

      navBusiness:
        "Business",

      navAchievements:
        "Journey",

      navShop:
        "Shop",

      navContact:
        "Contact",


      heroTitle:
        "A little space for <em>stories</em>, ideas & meaningful creations.",

      heroText:
        "A personal blog and small business celebrating creativity, growth, and simple things made with heart.",

      exploreStories:
        "Explore Stories",

      seeBusiness:
        "See Business",


      metaStories:
        "Stories",

      metaIdeas:
        "Ideas",

      metaWorks:
        "Works",


      note:
        "made with intention<br><small>& a little green</small>",


      aboutTitle:
        "Hi, I'm <em>Rezkya.</em><br>Welcome to my little corner.",

      bio:
        "KYARAEZ is a personal space for sharing stories, journeys, creative ideas, and growing projects. Here, personal stories meet small business — a place where processes, experiments, and little dreams can grow.",

      sayHello:
        "Say hello",


      storiesTitle:
        "Stories worth <em>keeping.</em>",

      viewAll:
        "View all",

      story1:
        "The process of becoming the best version of yourself.",

      story2:
        "A little idea that eventually became something.",

      story3:
        "Learning to enjoy the journey, not just the destination.",


      businessTitle:
        "Small things, <em>made beautifully.</em>",

      businessText:
        "This space can grow into a catalog of products, services, custom orders, and KYARAEZ creations.",


      journeyTitle:
        "10 moments that <em>shaped the journey.</em>",

      journeySub:
        "Achievements & experiences — a space that keeps growing.",


      j1:
        "A meaningful achievement or accomplishment to showcase.",

      j2:
        "Competition experiences and the lessons learned along the way.",

      j3:
        "Creative projects developed from idea to final result.",

      j4:
        "Organization, leadership, or collaboration experiences.",

      j5:
        "A small milestone that became a meaningful moment.",

      j6:
        "Design, writing, content, or creative experiments.",

      j7:
        "A new skill learned and how it continues to grow.",

      j8:
        "Collaborations that opened new perspectives and experiences.",

      j9:
        "Experiences building, trying, and growing a small business.",

      j10:
        "Dreams and the next chapter currently being prepared.",


      valuesTitle:
        "Create slowly.<br><em>Grow intentionally.</em>",

      v1:
        "Being honest with the process and stories we share.",

      v2:
        "Every detail is created with intention and care.",

      v3:
        "Always learning, experimenting, and growing.",


      shopTitle:
        "A little shop for <em>little joys.</em>",

      shopText:
        "The products above are currently placeholders. Replace the names, photos, prices, and descriptions when your real catalog is ready.",

      shopNow:
        "Browse collection",


      contactTitle:
        "Let's make something <em>meaningful.</em>",

      contactText:
        "For questions, collaborations, custom orders, or simply to say hello, reach out to KYARAEZ.",


      cartTitle:
        "Your cart",

      cartEmpty:
        "Your cart is empty.",

      checkout:
        "Checkout via WhatsApp",


      footerText:
        "Made with intention, curiosity, and a little green."

    }

  };


  /* =======================================================
     CHANGE LANGUAGE
  ======================================================= */

  const langButtons =
    document.querySelectorAll(
      ".lang-btn"
    );


  function setLanguage(lang) {

    const dictionary =
      translations[lang];

    if (!dictionary) return;


    document.documentElement
      .setAttribute(
        "lang",
        lang
      );


    document
      .querySelectorAll(
        "[data-i18n]"
      )
      .forEach(element => {

        const key =
          element.dataset.i18n;

        if (
          dictionary[key] !== undefined
        ) {

          element.innerHTML =
            dictionary[key];

        }

      });


    langButtons.forEach(button => {

      button.classList.toggle(
        "active",
        button.dataset.lang === lang
      );

    });


    localStorage.setItem(
      "kyaraez-language",
      lang
    );

  }


  langButtons.forEach(button => {

    button.addEventListener(
      "click",
      () => {

        setLanguage(
          button.dataset.lang
        );

      }
    );

  });


  const savedLanguage =
    localStorage.getItem(
      "kyaraez-language"
    ) || "id";


  setLanguage(savedLanguage);


  /* =======================================================
     CART SYSTEM
  ======================================================= */

  const cartPanel =
    document.querySelector(
      ".cart-panel"
    );

  const cartBackdrop =
    document.querySelector(
      ".cart-backdrop"
    );

  const cartClose =
    document.querySelector(
      ".cart-close"
    );

  const cartItemsContainer =
    document.querySelector(
      ".cart-items"
    );

  const cartEmpty =
    document.querySelector(
      ".cart-empty"
    );

  const cartTotal =
    document.querySelector(
      ".cart-total"
    );


  const cartButtons =
    document.querySelectorAll(
      ".cart-float, .nav-cart"
    );


  let cart =
    JSON.parse(
      localStorage.getItem(
        "kyaraez-cart"
      )
    ) || [];


  /* -------------------------------------------------------
     FORMAT PRICE
  ------------------------------------------------------- */

  function formatRupiah(number) {

    return new Intl.NumberFormat(
      "id-ID",
      {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
      }
    ).format(number);

  }


  /* -------------------------------------------------------
     OPEN CART
  ------------------------------------------------------- */

  function openCart() {

    cartPanel.classList.add(
      "open"
    );

    cartBackdrop.classList.add(
      "open"
    );

    cartPanel.setAttribute(
      "aria-hidden",
      "false"
    );

    document.body.style.overflow =
      "hidden";

  }


  /* -------------------------------------------------------
     CLOSE CART
  ------------------------------------------------------- */

  function closeCart() {

    cartPanel.classList.remove(
      "open"
    );

    cartBackdrop.classList.remove(
      "open"
    );

    cartPanel.setAttribute(
      "aria-hidden",
      "true"
    );

    document.body.style.overflow =
      "";

  }


  cartButtons.forEach(button => {

    button.addEventListener(
      "click",
      event => {

        event.preventDefault();

        openCart();

      }
    );

  });


  cartClose?.addEventListener(
    "click",
    closeCart
  );


  cartBackdrop?.addEventListener(
    "click",
    closeCart
  );


  document.addEventListener(
    "keydown",
    event => {

      if (
        event.key === "Escape"
      ) {

        closeCart();

      }

    }
  );


  /* -------------------------------------------------------
     ADD PRODUCT
  ------------------------------------------------------- */

  document
    .querySelectorAll(".add-cart")
    .forEach(button => {

      button.addEventListener(
        "click",
        event => {

          const card =
            event.target.closest(
              ".product-card"
            );

          if (!card) return;


          const id =
            card.dataset.id;

          const name =
            card.dataset.name;

          const price =
            Number(
              card.dataset.price
            );


          const existing =
            cart.find(
              item =>
                item.id === id
            );


          if (existing) {

            existing.qty++;

          } else {

            cart.push({
              id,
              name,
              price,
              qty: 1
            });

          }


          saveCart();

          renderCart();

          openCart();

        }
      );

    });


  /* -------------------------------------------------------
     SAVE CART
  ------------------------------------------------------- */

  function saveCart() {

    localStorage.setItem(
      "kyaraez-cart",
      JSON.stringify(cart)
    );

  }


  /* -------------------------------------------------------
     REMOVE ITEM
  ------------------------------------------------------- */

  function removeItem(id) {

    cart =
      cart.filter(
        item =>
          item.id !== id
      );

    saveCart();

    renderCart();

  }


  /* -------------------------------------------------------
     RENDER CART
  ------------------------------------------------------- */

  function renderCart() {

    if (!cartItemsContainer) return;


    cartItemsContainer.innerHTML =
      "";


    if (
      cart.length === 0
    ) {

      cartEmpty.style.display =
        "block";

    } else {

      cartEmpty.style.display =
        "none";


      cart.forEach(item => {

        const element =
          document.createElement(
            "div"
          );


        element.className =
          "cart-item";


        element.innerHTML = `

          <div>

            <h4>
              ${escapeHTML(item.name)}
            </h4>

            <p>
              ${item.qty} ×
              ${formatRupiah(item.price)}
            </p>

          </div>

          <button
            class="cart-remove"
            data-remove="${item.id}">

            Remove

          </button>

        `;


        cartItemsContainer
          .appendChild(
            element
          );

      });

    }


    const total =
      cart.reduce(
        (
          sum,
          item
        ) =>
          sum +
          item.price *
          item.qty,
        0
      );


    const count =
      cart.reduce(
        (
          sum,
          item
        ) =>
          sum +
          item.qty,
        0
      );


    cartTotal.textContent =
      formatRupiah(total);


    document
      .querySelectorAll(
        ".cart-count"
      )
      .forEach(element => {

        element.textContent =
          count;

      });


    /* Remove buttons */

    cartItemsContainer
      .querySelectorAll(
        "[data-remove]"
      )
      .forEach(button => {

        button.addEventListener(
          "click",
          () => {

            removeItem(
              button.dataset.remove
            );

          }
        );

      });

  }


  /* -------------------------------------------------------
     ESCAPE HTML
  ------------------------------------------------------- */

  function escapeHTML(value) {

    const div =
      document.createElement(
        "div"
      );

    div.textContent =
      value;

    return div.innerHTML;

  }


  renderCart();


  /* =======================================================
     WHATSAPP CHECKOUT
  ======================================================= */

  const checkoutButton =
    document.querySelector(
      ".checkout"
    );


  if (checkoutButton) {

    checkoutButton.addEventListener(
      "click",
      () => {

        if (
          cart.length === 0
        ) {

          return;

        }


        let message =
          "haloo kak , aku mau tanya lebih lanjut :)))%0A%0A";

        message +=
          "Aku tertarik dengan:%0A";


        cart.forEach(item => {

          message +=
            `- ${item.name} x${item.qty} (${formatRupiah(item.price * item.qty)})%0A`;

        });


        const total =
          cart.reduce(
            (
              sum,
              item
            ) =>
              sum +
              item.price *
              item.qty,
            0
          );


        message +=
          `%0ATotal: ${formatRupiah(total)}`;


        checkoutButton.href =
          `https://wa.me/6285286707303?text=${message}`;

      }
    );

  }


  /* =======================================================
     YEAR
  ======================================================= */

  const year =
    document.querySelector(
      "#year"
    );

  if (year) {

    year.textContent =
      new Date().getFullYear();

  }


  /* =======================================================
     SMOOTH SCROLL
  ======================================================= */

  document
    .querySelectorAll(
      'a[href^="#"]'
    )
    .forEach(link => {

      link.addEventListener(
        "click",
        event => {

          const targetId =
            link.getAttribute(
              "href"
            );


          if (
            !targetId ||
            targetId === "#"
          ) {

            return;

          }


          const target =
            document.querySelector(
              targetId
            );


          if (!target) return;


          event.preventDefault();


          target.scrollIntoView({
            behavior: "smooth",
            block: "start"
          });

        }
      );

    });


  /* =======================================================
     INTERSECTION OBSERVER
     Simple reveal animation
  ======================================================= */

  const revealElements =
    document.querySelectorAll(
      ".section, .story-card, .product-card, .journey-card"
    );


  const observer =
    new IntersectionObserver(
      entries => {

        entries.forEach(
          entry => {

            if (
              entry.isIntersecting
            ) {

              entry.target.classList.add(
                "visible"
              );

              observer.unobserve(
                entry.target
              );

            }

          }
        );

      },
      {
        threshold: 0.08
      }
    );


  revealElements.forEach(
    element => {

      observer.observe(
        element
      );

    }
  );


  /* =======================================================
     PREVENT EMPTY CART CHECKOUT
  ======================================================= */

  checkoutButton?.addEventListener(
    "click",
    event => {

      if (
        cart.length === 0
      ) {

        event.preventDefault();

        alert(
          "Keranjang masih kosong. Silakan pilih produk terlebih dahulu."
        );

      }

    }
  );


});
```
