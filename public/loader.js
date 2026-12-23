// SH1VA_LOADING_SCREEN
(() => {
  const initLoader = () => {
    const loader = document.getElementById("sgLoader");
    if (!loader || loader.dataset.initialized === "true") return;

    loader.dataset.initialized = "true";

    const status = document.getElementById("sgLoaderStatus");
    const messages = [
      "INITIALIZING SYSTEM",
      "LOADING SECURITY MODULES",
      "PREPARING DASHBOARD",
      "FINALIZING INTERFACE"
    ];

    let pageReady = document.readyState === "complete";
    let hideTimer;
    let statusTimer;
    let messageIndex = 0;

    const showLoader = () => {
      clearTimeout(hideTimer);
      loader.classList.add("sg-loader-active");
      loader.setAttribute("aria-hidden", "false");
    };

    const hideLoader = (delay) => {
      clearTimeout(hideTimer);

      hideTimer = setTimeout(() => {
        if (!pageReady) return;

        loader.classList.remove("sg-loader-active");
        loader.setAttribute("aria-hidden", "true");
        clearInterval(statusTimer);
      }, delay);
    };

    showLoader();

    if (status) {
      statusTimer = setInterval(() => {
        messageIndex = (messageIndex + 1) % messages.length;
        status.textContent = messages[messageIndex];
      }, 700);
    }

    const minimumDuration = 2000 + Math.random() * 3000;
    const startedAt = Date.now();

    const finishInitialLoad = () => {
      pageReady = true;
      const elapsed = Date.now() - startedAt;
      hideLoader(Math.max(0, minimumDuration - elapsed));
    };

    if (!pageReady) {
      window.addEventListener("load", finishInitialLoad, { once: true });
    } else {
      finishInitialLoad();
    }


  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLoader, { once: true });
  } else {
    initLoader();
  }
})();
