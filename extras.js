/* Site settings: edit only this block */
const SITE = {
  repo: "nataliamardare4/nataliamardare4.github.io",
  review: {
    label: "review",       // only issues the repo owner tags with this label are shown
    minLength: 10,
    maxLength: 500,
    maxShown: 6,
    allowLinks: false,     // refuse web addresses in comments
  },
  securityEnabled: false,  // set to true after the settings are on and checked in GitHub
  security: ["Branch protection", "Private vulnerability reporting", "Secret scanning + push protection", "Dependabot", "CodeQL"],
};

(() => {
  const KEYS = "starTitle starText starBtn formTitle pickLabel comment preview previewTitle publicNote edit publish rules empty count unavailable tooShort noLinks secured pending policy".split(" ");
  const TXT = {
    en: ["Star this portfolio", "One click on GitHub supports the project.", "Star on GitHub", "Leave a review", "Choose your stars", "Your comment", "Preview review", "Check before publishing", "It will be public under your GitHub account and appears here after my approval.", "Edit", "Publish on GitHub", "{min}–{max} characters, no links.", "No reviews yet.", "reviews", "Reviews are unavailable right now.", "Please write at least {min} characters.", "Please remove web addresses.", "Repository protected with", "Security setup in progress", "Security policy"],
    it: ["Aggiungi una stella", "Un clic su GitHub sostiene il progetto.", "Metti una stella su GitHub", "Lascia una recensione", "Scegli le stelle", "Il tuo commento", "Anteprima", "Controlla prima di pubblicare", "Sarà pubblica con il tuo account GitHub e apparirà qui dopo la mia approvazione.", "Modifica", "Pubblica su GitHub", "{min}–{max} caratteri, senza link.", "Ancora nessuna recensione.", "recensioni", "Recensioni non disponibili al momento.", "Scrivi almeno {min} caratteri.", "Rimuovi gli indirizzi web.", "Repository protetto con", "Configurazione di sicurezza in corso", "Politica di sicurezza"],
    fr: ["Ajouter une étoile", "Un clic sur GitHub soutient le projet.", "Ajouter une étoile sur GitHub", "Laisser un avis", "Choisissez vos étoiles", "Votre commentaire", "Aperçu", "Vérifiez avant de publier", "L’avis sera public sous votre compte GitHub et apparaîtra ici après ma validation.", "Modifier", "Publier sur GitHub", "{min} à {max} caractères, sans liens.", "Pas encore d’avis.", "avis", "Les avis sont indisponibles pour le moment.", "Écrivez au moins {min} caractères.", "Retirez les adresses web.", "Dépôt protégé avec", "Configuration de sécurité en cours", "Politique de sécurité"],
    de: ["Stern vergeben", "Ein Klick auf GitHub unterstützt das Projekt.", "Stern auf GitHub geben", "Bewertung abgeben", "Sterne wählen", "Ihr Kommentar", "Vorschau", "Vor dem Veröffentlichen prüfen", "Die Bewertung ist unter Ihrem GitHub-Konto öffentlich und erscheint hier nach meiner Freigabe.", "Bearbeiten", "Auf GitHub veröffentlichen", "{min}–{max} Zeichen, keine Links.", "Noch keine Bewertungen.", "Bewertungen", "Bewertungen sind gerade nicht verfügbar.", "Bitte mindestens {min} Zeichen schreiben.", "Bitte Webadressen entfernen.", "Repository geschützt mit", "Sicherheitseinrichtung läuft", "Sicherheitsrichtlinie"],
    pt: ["Dar uma estrela", "Um clique no GitHub apoia o projeto.", "Dar estrela no GitHub", "Deixar uma avaliação", "Escolha as estrelas", "O seu comentário", "Pré-visualizar", "Verifique antes de publicar", "Será pública na sua conta GitHub e aparece aqui após a minha aprovação.", "Editar", "Publicar no GitHub", "{min}–{max} caracteres, sem links.", "Ainda não há avaliações.", "avaliações", "Avaliações indisponíveis no momento.", "Escreva pelo menos {min} caracteres.", "Remova os endereços web.", "Repositório protegido com", "Configuração de segurança em andamento", "Política de segurança"],
    ro: ["Oferă o stea", "Un clic pe GitHub susține proiectul.", "Dă o stea pe GitHub", "Lasă o recenzie", "Alege stelele", "Comentariul tău", "Previzualizează", "Verifică înainte de publicare", "Va fi publică, cu contul tău GitHub, și apare aici după aprobarea mea.", "Modifică", "Publică pe GitHub", "{min}–{max} caractere, fără linkuri.", "Încă nu există recenzii.", "recenzii", "Recenziile nu sunt disponibile acum.", "Scrie cel puțin {min} caractere.", "Elimină adresele web.", "Repository protejat cu", "Configurarea securității este în curs", "Politica de securitate"],
    ru: ["Поставить звезду", "Один клик на GitHub поддержит проект.", "Поставить звезду на GitHub", "Оставить отзыв", "Выберите оценку", "Ваш комментарий", "Предпросмотр", "Проверьте перед публикацией", "Отзыв будет опубликован от вашего аккаунта GitHub и появится здесь после моего одобрения.", "Изменить", "Опубликовать на GitHub", "{min}–{max} символов, без ссылок.", "Отзывов пока нет.", "отзывов", "Отзывы сейчас недоступны.", "Напишите не менее {min} символов.", "Уберите веб-адреса.", "Репозиторий защищён", "Настройка защиты в процессе", "Политика безопасности"],
  };
  const R = SITE.review;
  const gh = "https://github.com/" + SITE.repo;
  const api = "https://api.github.com/repos/" + SITE.repo;
  const owner = SITE.repo.split("/")[0].toLowerCase();
  const select = document.getElementById("lang");
  const footer = document.querySelector("footer");
  let reviews = null, failed = false, starCount = null, error = "";

  // Text from visitors is cleaned here and only ever inserted as text, never as HTML
  const clean = (s) => String(s || "").normalize("NFC")
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g, "")
    .replace(/@(?=\w)/g, "(at) ")
    .replace(/\n{3,}/g, "\n\n").trim().slice(0, R.maxLength);
  const hasLink = (s) => /(https?:\/\/|www\.|\]\()/i.test(s);
  const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };
  const stars = (n) => "★★★★★".slice(0, n) + "☆☆☆☆☆".slice(0, 5 - n);
  const button = (type, cls) => el("button", { type, className: cls });

  document.getElementById("s-contact")?.remove();
  footer.querySelector(".sec")?.remove();

  const title = el("h2"), intro = el("p"), starTitle = el("h3"), starText = el("p");
  const star = el("a", { className: "btn", href: gh, target: "_blank", rel: "noopener noreferrer" });
  const formTitle = el("h3"), legend = el("legend"), pick = el("div", { className: "pick" });
  for (let n = 5; n >= 1; n--) {
    pick.append(el("input", { type: "radio", name: "stars", id: "st" + n, value: n, required: true }), el("label", { htmlFor: "st" + n, textContent: "★", title: n + "/5" }));
  }
  const label = el("label", { htmlFor: "comment" }), comment = el("textarea", { id: "comment", maxLength: R.maxLength, rows: 4, required: true });
  const rules = el("small"), err = el("p", { className: "err" }), check = button("submit", "btn");
  err.setAttribute("role", "alert");
  const pvTitle = el("b"), pvStars = el("span", { className: "gold" }), pvText = el("p"), pvNote = el("small");
  const back = button("button", "btn"), publish = button("button", "btn main");
  const preview = el("div", { className: "preview", hidden: true }, pvTitle, pvStars, pvText, pvNote, el("div", { className: "ctas" }, back, publish));
  const form = el("form", {}, el("fieldset", {}, legend, pick), label, comment, rules, err, check);
  const summary = el("p", { className: "score" }), list = el("ul", { className: "reviews" });
  const section = el("section", { id: "s-contact", className: "wrap" }, title, intro,
    el("div", { className: "cards" },
      el("article", {}, starTitle, starText, star),
      el("article", {}, formTitle, form, preview)),
    summary, list);
  footer.before(section);
  const secText = el("span"), secLink = el("a", { href: gh + "/security/policy", target: "_blank", rel: "noopener noreferrer" });
  footer.append(el("p", { className: "sec" }, secText, " · ", secLink));

  function paint() {
    const row = TXT[select.value] || TXT.en;
    const t = Object.fromEntries(KEYS.map((k, i) => [k, row[i].replace("{min}", R.minLength).replace("{max}", R.maxLength)]));
    title.textContent = { en: "Stay in touch", it: "Restiamo in contatto", fr: "Restons en contact", de: "In Kontakt bleiben", pt: "Vamos manter contato", ro: "Să ținem legătura", ru: "Будем на связи" }[select.value] || "Stay in touch";
    intro.textContent = DATA.ui.contact_p[select.value];
    starTitle.textContent = t.starTitle; starText.textContent = t.starText;
    star.textContent = "★ " + t.starBtn + (starCount === null ? "" : " · " + starCount);
    formTitle.textContent = t.formTitle; legend.textContent = t.pickLabel; label.textContent = t.comment;
    rules.textContent = t.rules; check.textContent = t.preview; err.textContent = error ? t[error] : "";
    pvTitle.textContent = t.previewTitle; pvNote.textContent = t.publicNote; back.textContent = t.edit; publish.textContent = t.publish + " ↗";
    secText.textContent = "🔒 " + (SITE.securityEnabled ? t.secured : t.pending) + ": " + SITE.security.join(" · ");
    secLink.textContent = t.policy;
    if (failed) summary.textContent = t.unavailable;
    else if (!reviews || !reviews.length) summary.textContent = t.empty;
    else {
      const avg = reviews.reduce((a, r) => a + r.n, 0) / reviews.length;
      summary.textContent = avg.toFixed(1) + " " + stars(Math.round(avg)) + " · " + reviews.length + " " + t.count;
    }
    list.replaceChildren(...(reviews || []).slice(0, R.maxShown).map((r) =>
      el("li", {}, el("span", { className: "gold", textContent: stars(r.n) }), el("p", { textContent: r.text }), el("a", { href: r.url, textContent: r.who + " ↗", target: "_blank", rel: "noopener noreferrer" }))));
  }

  const showForm = () => { preview.hidden = true; form.hidden = false; };
  let draft = null;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const n = Number(new FormData(form).get("stars")), text = clean(comment.value);
    error = !R.allowLinks && hasLink(text) ? "noLinks" : text.length < R.minLength ? "tooShort" : "";
    paint();
    if (error || !(n >= 1 && n <= 5)) return;
    draft = { n, text };
    pvStars.textContent = stars(n); pvText.textContent = text;
    form.hidden = true; preview.hidden = false;
  });
  back.addEventListener("click", showForm);
  publish.addEventListener("click", () => {
    const q = new URLSearchParams({ title: "[Review] " + stars(draft.n), body: draft.text });
    window.open(gh + "/issues/new?" + q, "_blank", "noopener");
    showForm();
  });
  select.addEventListener("change", paint);
  paint();

  fetch(api + "/issues?state=all&per_page=100&labels=" + encodeURIComponent(R.label))
    .then((r) => (r.ok ? r.json() : Promise.reject()))
    .then((items) => {
      reviews = items.filter((i) => !i.pull_request && i.user.login.toLowerCase() !== owner)
        .map((i) => ({ n: (i.title.match(/★/g) || []).length, text: clean(i.body), who: i.user.login, url: gh + "/issues/" + Number(i.number) }))
        .filter((r) => r.n >= 1 && r.n <= 5 && (R.allowLinks || !hasLink(r.text)));
    })
    .catch(() => (failed = true))
    .finally(paint);
  fetch(api).then((r) => (r.ok ? r.json() : null)).then((d) => { if (d) { starCount = d.stargazers_count; paint(); } }).catch(() => {});
})();
