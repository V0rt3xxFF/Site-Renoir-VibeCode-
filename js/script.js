/* ---------- 1. Les 20 œuvres du catalogue ---------- */
const OEUVRES = [
  { f: "oeuvre01.png", t: "La Grenouillère", a: "1869" },
  { f: "oeuvre02.png", t: "La Loge", a: "1874" },
  { f: "oeuvre03.png", t: "Bal du moulin de la Galette", a: "1876" },
  { f: "oeuvre04.png", t: "Madame Georges Charpentier et ses enfants", a: "1878" },
  { f: "oeuvre05.png", t: "Le Déjeuner des canotiers", a: "1881" },
  { f: "oeuvre06.png", t: "Les Parapluies", a: "vers 1881-1886" },
  { f: "oeuvre07.png", t: "Danse à la campagne", a: "1883" },
  { f: "oeuvre08.png", t: "Danse à la ville", a: "1883" },
  { f: "oeuvre09.png", t: "Les Grandes Baigneuses", a: "1887" },
  { f: "oeuvre10.png", t: "Jeunes filles au piano", a: "1892" },
  { f: "oeuvre11.png", t: "Gabrielle à la rose", a: "1911" },
  { f: "oeuvre12.png", t: "Les Baigneuses", a: "1918-1919" },
  { f: "oeuvre13.png", t: "Madame Henriot", a: "vers 1876" },
  { f: "oeuvre14.png", t: "La Liseuse", a: "vers 1874-1876" },
  { f: "oeuvre15.png", t: "Mademoiselle Jeanne Samary", a: "1877" },
  { f: "oeuvre16.png", t: "Femme nue dans un paysage", a: "1883" },
  { f: "oeuvre17.png", t: "Le Pont des Arts", a: "vers 1867" },
  { f: "oeuvre18.png", t: "Lise à l’ombrelle", a: "1867" },
  { f: "oeuvre19.png", t: "Fruits du Midi", a: "1881" },
  { f: "oeuvre20.png", t: "Alfred Sisley et sa femme", a: "1868" }
];

/* Mélange de Fisher-Yates : parcourt le tableau de la fin vers le début
   et échange chaque case avec une case choisie au hasard avant elle. */
function melanger(tableau) {
  const copie = tableau.slice();
  for (let i = copie.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copie[i], copie[j]] = [copie[j], copie[i]];
  }
  return copie;
}

/* Affiche 12 œuvres tirées au hasard parmi les 20 */
function afficherGalerie() {
  const galerie = document.getElementById("galerie");
  galerie.innerHTML = "";
  melanger(OEUVRES).slice(0, 12).forEach(function (o) {
    const fig = document.createElement("figure");
    const img = document.createElement("img");
    img.src = "images/" + o.f;
    img.alt = o.t + ", Auguste Renoir, " + o.a;
    img.loading = "lazy";
    img.onerror = function () { // image absente : on affiche un cadre avec le titre
      const vide = document.createElement("div");
      vide.className = "manquante";
      vide.textContent = o.t;
      img.replaceWith(vide);
    };
    const legende = document.createElement("figcaption");
    legende.textContent = o.t + " (" + o.a + ")";
    fig.appendChild(img);
    fig.appendChild(legende);
    galerie.appendChild(fig);
  });
}

/* ---------- 2. Consentement aux cookies (RGPD) ---------- */
const CLE_CONSENTEMENT = "cookies-renoir";
const DUREE_MOIS = 6; // durée de conservation du choix

function lireChoix() {
  try {
    const brut = localStorage.getItem(CLE_CONSENTEMENT);
    if (!brut) return null;
    const choix = JSON.parse(brut);
    return choix.expire > Date.now() ? choix.valeur : null;
  } catch (e) { return null; }
}

function enregistrerChoix(valeur) {
  const expire = Date.now() + DUREE_MOIS * 30 * 24 * 3600 * 1000;
  try { localStorage.setItem(CLE_CONSENTEMENT, JSON.stringify({ valeur: valeur, expire: expire })); } catch (e) {}
  document.getElementById("bandeau-cookies").hidden = true;
  document.getElementById("galerie").classList.toggle("images-floues", valeur !== "accepte");
  // Si valeur === "accepte", c'est ici qu'on chargerait un outil de mesure d'audience.
}

function initCookies() {
  const bandeau = document.getElementById("bandeau-cookies");
  const choix = lireChoix();
  bandeau.hidden = choix !== null; // on ne redemande pas tant que le choix est valide
  document.getElementById("galerie").classList.toggle("images-floues", choix !== "accepte");
  document.getElementById("cookies-accepter").onclick = function () { enregistrerChoix("accepte"); };
  document.getElementById("cookies-refuser").onclick = function () { enregistrerChoix("refuse"); };
  document.getElementById("gerer-cookies").onclick = function (e) {
    e.preventDefault();
    bandeau.hidden = false; // permet de modifier son choix à tout moment
  };
}

/* ---------- 3. Démarrage ---------- */
document.addEventListener("DOMContentLoaded", function () {
  afficherGalerie();
  document.getElementById("btn-melanger").onclick = afficherGalerie;
  initCookies();
});
