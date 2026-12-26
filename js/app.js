// All the text on the page, in both languages.
// Each key matches a data-i18n="key" attribute in index.html.
const text = {
  en: {
    page_title: "Elizabeth Canta Ortega, computer science student",
    skip: "Skip to content",
    nav_label: "Main",
    nav_projects: "Projects",
    nav_about: "About",
    nav_contact: "Contact",
    language_name: "English",
    hello: "Hello.",
    name: "I am Elizabeth.",
    intro: "I'm a second-year computer science student at McMaster, looking for a software co-op for summer 2027.",

    projects_title: "Projects",
    movie_title: "Movie Recommendation System",
    movie_what: "A command-line Java program that recommends movies based on what people with similar taste rated highly. It uses 415 ratings from 21 users. I made it with two classmates for a software development course in November and December 2026.",
    movie_mine: "I built the menu and the start-up code. I also added the count next to each recommendation that shows how many similar users rated the movie 4 or 5, and fixed a bug where a rating changed in the app even when saving it failed.",
    movie_team: "I looked after the team's GitHub repository too: I reviewed and merged pull requests, and wrote the README and testing log. My teammates wrote the recommendation engine and the code that reads the data files.",
    movie_code: "Movie recommender code",
    purr_what: "A browser game where you pet a cat and get purrs. You spend the purrs on upgrades that make each click worth more or pet the cat for you.",
    purr_how: "It's plain JavaScript. The score, prices and timers are all in one object, and one function updates the page from it. Each time you buy a click upgrade, its price goes up by 50 to 70%.",
    purr_play: "Play Purr Factory",
    purr_code: "Purr Factory code",
    shop_caption: "Starting prices in the upgrade shop",
    shop_upgrade: "Upgrade",
    shop_effect: "What it does",
    shop_price: "Price in purrs",
    shop_1: "+1 purr per click",
    shop_2: "+3 purrs per click",
    shop_3: "Pets every 2 seconds",
    shop_4: "+8 purrs per click",
    shop_5: "Pets every 0.75 seconds",
    shop_6: "+25 purrs per click",
    site_title: "This website",
    site_what: "This page is in English and Spanish, and it remembers which one you picked. I used HTML, CSS and JavaScript with no framework, and it's hosted on GitHub Pages.",
    site_code: "Website code",

    about_title: "About",
    about_lead: "I like building small projects that feel polished and useful.",
    about_body: "I'm in the computer science co-op program at McMaster University in Hamilton, Ontario, and I'll graduate in 2030. I'm most interested in web development and systems.",
    fact_code: "Programming",
    fact_tools: "Tools",
    fact_courses: "Courses",
    fact_courses_list: "Data structures and algorithms, software development, computer architecture, programming in C, Python, functional programming in Haskell, web development, discrete mathematics",
    fact_languages: "Languages",
    fact_languages_list: "Spanish (native), English, Japanese (basic), Italian (beginner)",

    contact_title: "Contact",
    contact_body: "I'm looking for a four-month co-op starting in May 2027. You can write to me in English or Spanish.",
    resume: "Download resume",
    copy_email: "Copy email address",
    copied: "Email copied.",
    copy_failed: "Your browser blocked the copy. My email is ecanta290@gmail.com."
  },

  es: {
    page_title: "Elizabeth Canta Ortega, estudiante de Ciencias de la Computación",
    skip: "Ir al contenido",
    nav_label: "Principal",
    nav_projects: "Proyectos",
    nav_about: "Sobre mí",
    nav_contact: "Contacto",
    language_name: "Español",
    hello: "Hola.",
    name: "Soy Elizabeth.",
    intro: "Estudio segundo año de Ciencias de la Computación en McMaster y busco un co-op de software para el verano de 2027.",

    projects_title: "Proyectos",
    movie_title: "Sistema de recomendación de películas",
    movie_what: "Un programa de consola en Java que recomienda películas según lo que calificaron alto personas con gustos parecidos. Usa 415 calificaciones de 21 usuarios. Lo hice con dos compañeros para un curso de desarrollo de software, entre noviembre y diciembre de 2026.",
    movie_mine: "Yo hice el menú y el código de inicio. También agregué a cada recomendación cuántos usuarios similares le dieron 4 o 5 a la película, y corregí un error por el que una calificación cambiaba en la app aunque fallara al guardarse.",
    movie_team: "Además me encargué del repositorio de GitHub del equipo: revisé e integré los pull requests, y escribí el README y el registro de pruebas. Mis compañeros escribieron el motor de recomendaciones y el código que lee los archivos de datos.",
    movie_code: "Código del recomendador",
    purr_what: "Un juego de navegador en el que acaricias a un gato y ganas ronroneos. Los gastas en mejoras que hacen que cada clic valga más o que acarician al gato por ti.",
    purr_how: "Está hecho en JavaScript puro. El puntaje, los precios y los temporizadores están en un solo objeto, y una función actualiza la página con esos datos. Cada vez que compras una mejora de clic, su precio sube entre 50 y 70 %.",
    purr_play: "Jugar Purr Factory",
    purr_code: "Código de Purr Factory",
    shop_caption: "Precios iniciales de la tienda de mejoras",
    shop_upgrade: "Mejora",
    shop_effect: "Qué hace",
    shop_price: "Precio en ronroneos",
    shop_1: "+1 ronroneo por clic",
    shop_2: "+3 ronroneos por clic",
    shop_3: "Acaricia cada 2 segundos",
    shop_4: "+8 ronroneos por clic",
    shop_5: "Acaricia cada 0.75 segundos",
    shop_6: "+25 ronroneos por clic",
    site_title: "Este sitio web",
    site_what: "Esta página está en inglés y español, y recuerda cuál elegiste. Usé HTML, CSS y JavaScript sin frameworks, y está publicada en GitHub Pages.",
    site_code: "Código del sitio",

    about_title: "Sobre mí",
    about_lead: "Me gusta hacer proyectos pequeños que se sientan pulidos y útiles.",
    about_body: "Estudio Ciencias de la Computación con co-op en la Universidad McMaster, en Hamilton, Ontario, y me gradúo en 2030. Lo que más me interesa es el desarrollo web y los sistemas.",
    fact_code: "Programación",
    fact_tools: "Herramientas",
    fact_courses: "Cursos",
    fact_courses_list: "Estructuras de datos y algoritmos, desarrollo de software, arquitectura de computadoras, programación en C, Python, programación funcional en Haskell, desarrollo web, matemática discreta",
    fact_languages: "Idiomas",
    fact_languages_list: "Español (nativo), inglés, japonés (básico), italiano (principiante)",

    contact_title: "Contacto",
    contact_body: "Busco un co-op de cuatro meses a partir de mayo de 2027. Puedes escribirme en español o en inglés.",
    resume: "Descargar CV",
    copy_email: "Copiar correo",
    copied: "Correo copiado.",
    copy_failed: "Tu navegador bloqueó la copia. Mi correo es ecanta290@gmail.com."
  }
};

const EMAIL = "ecanta290@gmail.com";
const langButton = document.querySelector(".lang-button");
let current = "en";

// The file to download in each language, and the name it is saved under.
const resumes = {
  en: { file: "resume/resume_en.pdf", saveAs: "Elizabeth_Canta_Resume.pdf" },
  es: { file: "resume/resume_es.pdf", saveAs: "Elizabeth_Canta_CV.pdf" }
};

// localStorage can be blocked in private windows, so failures are ignored.
function loadLanguage() {
  try {
    return localStorage.getItem("lang") === "es" ? "es" : "en";
  } catch (error) {
    return "en";
  }
}

function saveLanguage(lang) {
  try {
    localStorage.setItem("lang", lang);
  } catch (error) { /* the page still works, it just won't remember */ }
}

function showLanguage(lang) {
  const other = lang === "en" ? "es" : "en";
  current = lang;
  document.documentElement.lang = lang;
  document.title = text[lang].page_title;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = text[lang][element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-label]").forEach((element) => {
    element.setAttribute("aria-label", text[lang][element.dataset.i18nLabel]);
  });
  document.querySelectorAll("[data-resume]").forEach((link) => {
    link.href = resumes[lang].file;
    link.download = resumes[lang].saveAs;
  });
  document.querySelectorAll(".copy-status").forEach((status) => {
    status.textContent = "";
  });

  // The button shows the language you can switch to.
  langButton.textContent = text[other].language_name;
  langButton.lang = other;
}

langButton.addEventListener("click", () => {
  showLanguage(current === "en" ? "es" : "en");
  saveLanguage(current);
});

// Each copy button names the element where its message should appear.
document.querySelectorAll("[data-copy-email]").forEach((button) => {
  const status = document.getElementById(button.dataset.copyEmail);
  let timer;

  button.addEventListener("click", async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(EMAIL);
      status.textContent = text[current].copied;
      timer = setTimeout(() => { status.textContent = ""; }, 3000);
    } catch (error) {
      status.textContent = text[current].copy_failed;
    }
  });
});

showLanguage(loadLanguage());
