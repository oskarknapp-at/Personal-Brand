const HANDOFF_WAIT = 2000;
const SUSPENDED_EXTRA = 900;

const insideInstagram =
  /iPhone|iPad|iPod/.test(navigator.userAgent) && /Instagram/.test(navigator.userAgent);

function setupHandoff(link) {
  let timer = 0;
  let ignored = false;

  link.addEventListener("click", (event) => {
    if (timer || ignored) {
      clearTimeout(timer);
      timer = 0;
      return;
    }

    event.preventDefault();
    const started = Date.now();
    let left = false;
    const markLeft = () => {
      if (document.visibilityState === "hidden") left = true;
    };
    document.addEventListener("visibilitychange", markLeft);

    timer = setTimeout(() => {
      timer = 0;
      document.removeEventListener("visibilitychange", markLeft);
      const suspended = Date.now() - started > HANDOFF_WAIT + SUSPENDED_EXTRA;
      if (left || suspended) return;
      ignored = true;
      location.href = link.href;
    }, HANDOFF_WAIT);

    location.href = `instagram://extbrowser/?url=${encodeURIComponent(link.href)}`;
  });
}

if (insideInstagram) {
  document.querySelectorAll("[data-handoff]").forEach(setupHandoff);
}
