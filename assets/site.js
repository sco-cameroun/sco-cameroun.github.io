const vue = document.querySelector(".parebrise");
if (vue) {
  const choisir = (v) => {
    vue.dataset.vue = v;
    vue.querySelector("figcaption").textContent = document.querySelector(`[data-pour="${v}"]`).dataset.legende;
    document.querySelectorAll("[data-pour]").forEach((e) => { e.hidden = e.dataset.pour !== v; });
  };
  document.querySelectorAll("input[name=vue]").forEach((i) => i.addEventListener("change", () => choisir(i.value)));
  choisir(document.querySelector("input[name=vue]:checked").value);
}
document.querySelectorAll(".video button").forEach((b) => b.addEventListener("click", () => {
  const f = document.createElement("iframe");
  f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&playsinline=1`;
  f.title = b.dataset.titre; f.allow = "autoplay; encrypted-media; fullscreen"; f.referrerPolicy = "strict-origin-when-cross-origin";
  b.parentElement.replaceChildren(f); f.focus();
}));
