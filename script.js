(function () {
  const navToggle = document.querySelector(".nav-toggle");
  const navigation = document.getElementById("primary-navigation");
  const year = document.getElementById("current-year");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  const revealElements = Array.from(document.querySelectorAll(".reveal"));
  revealElements.forEach((element) => element.classList.add("is-visible"));

  document.querySelectorAll("[data-client-marquee]").forEach((marquee) => {
    const track = marquee.querySelector(".client-marquee-track");
    const group = marquee.querySelector(".client-marquee-group");

    if (!track || !group) {
      return;
    }

    let groupWidth = Math.max(group.getBoundingClientRect().width, 1);
    const groupCount = Math.min(8, Math.max(3, Math.ceil(marquee.clientWidth / groupWidth) + 2));

    for (let index = 1; index < groupCount; index += 1) {
      const duplicate = group.cloneNode(true);
      duplicate.setAttribute("aria-hidden", "true");
      track.append(duplicate);
    }

    const direction = marquee.dataset.direction === "right" ? 1 : -1;
    const speed = 34;
    const firstCard = group.querySelector(".client-card");
    const cardGap = Number.parseFloat(getComputedStyle(group).columnGap || "0");
    let cardStep = (firstCard?.getBoundingClientRect().width || 380) + cardGap;
    let position = -groupWidth;
    let dragging = false;
    let pointerStart = 0;
    let positionStart = 0;
    let previousFrame = performance.now();

    const normalizePosition = () => {
      while (position < -groupWidth) {
        position += groupWidth;
      }
      while (position > 0) {
        position -= groupWidth;
      }
    };

    const render = () => {
      track.style.transform = `translate3d(${position}px, 0, 0)`;
    };

    const moveBy = (step) => {
      position -= step * cardStep;
      normalizePosition();
      render();
    };

    const endDrag = (event) => {
      if (!dragging) {
        return;
      }

      dragging = false;
      marquee.classList.remove("is-dragging");

      if (event?.pointerId !== undefined && marquee.hasPointerCapture(event.pointerId)) {
        marquee.releasePointerCapture(event.pointerId);
      }
    };

    marquee.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        moveBy(event.key === "ArrowLeft" ? -1 : 1);
      }
    });

    marquee.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) {
        return;
      }

      dragging = true;
      pointerStart = event.clientX;
      positionStart = position;
      marquee.classList.add("is-dragging");
      marquee.setPointerCapture(event.pointerId);
    });

    marquee.addEventListener("pointermove", (event) => {
      if (!dragging) {
        return;
      }

      position = positionStart + event.clientX - pointerStart;
      normalizePosition();
      render();
    });

    marquee.addEventListener("pointerup", endDrag);
    marquee.addEventListener("pointercancel", endDrag);
    marquee.addEventListener("lostpointercapture", endDrag);
    marquee.addEventListener("dragstart", (event) => event.preventDefault());

    if ("ResizeObserver" in window) {
      const resizeObserver = new ResizeObserver(() => {
        const nextWidth = Math.max(group.getBoundingClientRect().width, 1);
        const progress = position / groupWidth;
        groupWidth = nextWidth;
        cardStep = (firstCard?.getBoundingClientRect().width || 380) + cardGap;
        position = progress * groupWidth;
        normalizePosition();
        render();
      });
      resizeObserver.observe(group);
    }

    const animate = (currentFrame) => {
      const elapsed = Math.min(currentFrame - previousFrame, 50);
      previousFrame = currentFrame;

      if (!dragging) {
        position += direction * speed * (elapsed / 1000);
        normalizePosition();
        render();
      }

      window.requestAnimationFrame(animate);
    };

    normalizePosition();
    render();
    window.requestAnimationFrame(animate);
  });

  if (navToggle && navigation) {
    const closeNavigation = () => {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeNavigation);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 820) {
        closeNavigation();
      }
    });
  }

})();
