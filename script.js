/* ALINAWWWWW — easy-to-edit settings live here. */
const CONFIG = {
  name: "ALINAWWWWW",
  passcode: "0807",
  birthday: "8 July 2007",
  birthdayTime: "11:30 PM",
  spotify: {
    kinnaSona: "https://open.spotify.com/search/Kinna%20Sona%20Bhaag%20Johnny",
    ohSahib: "https://open.spotify.com/album/29hYmprNyxMkCWXFDg15b7",
    alfaaz: "https://open.spotify.com/search/Alfaaz%20Hamza%20Malik%20Zain%20Zohaib",
    lovesong: "https://open.spotify.com/track/2kJ7pLXwVfxJp50ruRngZ5",
    thoseEyes: "https://open.spotify.com/track/2psRActEWsTlYYd7EDoyVR"
  }
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const lockScreen = $("#lock-screen");
const siteContent = $("#site-content");
const passcode = $("#passcode");
const lockError = $("#lock-error");
const unlockBtn = $("#unlock-btn");

function unlock() {
  if (passcode.value === CONFIG.passcode) {
    lockError.textContent = "";
    lockScreen.classList.add("unlocked");
    siteContent.setAttribute("aria-hidden", "false");
    sessionStorage.setItem("alinawwwww-unlocked", "yes");
    showToast("Welcome to your little universe.");
  } else {
    lockError.textContent = "Ohhh, you forgot Hassan's lucky number?";
    passcode.value = "";
    passcode.focus();
    $(".lock-card").animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(-7px)" }, { transform: "translateX(7px)" }, { transform: "translateX(0)" }],
      { duration: 300 }
    );
  }
}
unlockBtn.addEventListener("click", unlock);
passcode.addEventListener("keydown", (event) => { if (event.key === "Enter") unlock(); });
passcode.addEventListener("input", () => { passcode.value = passcode.value.replace(/\D/g, "").slice(0, 4); });

if (sessionStorage.getItem("alinawwwww-unlocked") === "yes") {
  lockScreen.classList.add("unlocked");
  siteContent.setAttribute("aria-hidden", "false");
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2400);
}

let navigationBusy = false;
function goTo(id) {
  const target = document.getElementById(id);
  const current = $(".page-section.active");
  if (!target || target === current || navigationBusy) return;
  $$(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.go === id));
  $("#main-nav").classList.remove("open");

  // Use the browser's native cross-fade where supported, with a gentle fallback.
  const switchPage = () => {
    $$(".page-section").forEach(section => section.classList.toggle("active", section === target));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  if (document.startViewTransition) {
    document.startViewTransition(switchPage);
  } else {
    navigationBusy = true;
    current.classList.add("page-leaving");
    window.setTimeout(() => {
      current.classList.remove("page-leaving", "active");
      target.classList.add("active");
      window.scrollTo({ top: 0, behavior: "smooth" });
      window.setTimeout(() => { navigationBusy = false; }, 720);
    }, 180);
  }
}
$$("[data-go]").forEach(button => button.addEventListener("click", () => goTo(button.dataset.go)));

$("#menu-toggle").addEventListener("click", () => $("#main-nav").classList.toggle("open"));

$("#open-letter").addEventListener("click", () => {
  const envelope = $("#envelope");
  envelope.classList.toggle("open");
  $("#open-letter").textContent = envelope.classList.contains("open") ? "Close the letter" : "I wanna say something ♡";
  $("#letter-hint").textContent = envelope.classList.contains("open") ? "Take your time, my love." : "Tap the envelope when you're ready.";
});
$("#envelope").addEventListener("click", (event) => {
  if (event.target.closest(".letter-paper")) return;
  $("#envelope").classList.add("open");
  $("#open-letter").textContent = "Close the letter";
});

$$(".nickname-list button").forEach(button => {
  button.addEventListener("click", () => { $("#nickname-note").textContent = button.dataset.note; });
});

$("#flex-btn").addEventListener("click", () => {
  const drawing = $("#kitty-drawing");
  drawing.classList.remove("flexing");
  void drawing.offsetWidth;
  drawing.classList.add("flexing");
  $("#kitty-message").textContent = "Security level: Hassan is protected FOREVER.";
});
$("#hug-btn").addEventListener("click", () => {
  $("#kitty-message").textContent = "Hug accepted. Bodyguard duty continues. ♡";
  showToast("A very powerful kitty hug has been delivered.");
});

function hugTeddy() {
  const bear = $("#teddy-bear");
  bear.classList.remove("hugging");
  void bear.offsetWidth;
  bear.classList.add("hugging");
  $("#teddy-message").textContent = "Teddy says: sending you the biggest hug.";
}
$("#teddy-hug").addEventListener("click", hugTeddy);
$("#teddy-bear").addEventListener("click", hugTeddy);
$("#teddy-bear").addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") hugTeddy(); });

$("#collect-roses").addEventListener("click", () => {
  $$(".garden-rose").forEach((rose, index) => {
    window.setTimeout(() => rose.classList.add("collected"), index * 160);
  });
  $("#rose-message").textContent = "A little garden for my favourite girl.";
});

$("#replay").addEventListener("click", () => {
  sessionStorage.removeItem("alinawwwww-unlocked");
  $("#passcode").value = "";
  $("#lock-error").textContent = "";
  $("#lock-screen").classList.remove("unlocked");
  $("#site-content").setAttribute("aria-hidden", "true");
  goTo("home");
});

/* Allow direct section navigation from the address bar, while keeping the experience gated. */
window.addEventListener("hashchange", () => {
  if (sessionStorage.getItem("alinawwwww-unlocked") === "yes" && location.hash) {
    const id = location.hash.slice(1);
    if (document.getElementById(id)) goTo(id);
  }
});
