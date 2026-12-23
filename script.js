const LANGS = ["it", "en", "fr", "de", "pt", "ro", "ru"];

const TRANSLATIONS = {
  it: {
    badge: "AVAILABLE FOR DATA & PYTHON ROLES",
    subtitle:
      "Economics Graduate &bull; Python Developer &bull; Data & Revenue Analyst",
    bio: "Unisco un solido background in economia, amministrazione e hospitality di alto livello con lo sviluppo software in <strong>Python</strong>, l’analisi dati (<strong>SQL, BigQuery, Tableau</strong>) e le fondamenta di <strong>Cybersecurity &amp; Generative AI</strong>.",
    cta_github: "GitHub Profile",
    cta_linkedin: "LinkedIn",
    skills_title: "Core Stack & Skills",
    skill_sw_title: "Software & Backend",
    skill_data_title: "Data & Business Analytics",
    skill_sec_title: "Security, AI & Languages",
    tag_langs: "7 Languages",
    projects_title: "Progetti in evidenza",
    proj_flask:
      "Applicazione web To-Do List con pattern PRG, query <code>sqlite3</code> parametrizzate (<code>?</code>) anti-SQLi, auto-escaping <code>Jinja2</code> anti-XSS, response headers HTTP parametrizzati in <code>config.py</code> e stile CSS dark tech.",
    proj_blindspot:
      "Toolkit di audit e confronto regimi su serie temporali di ricerca (<code>GLOBAL</code> vs <code>IT</code>). Implementa pseudonimizzazione HMAC-SHA256 (<code>s_*</code>), guardrail contro somme raw cross-source, stati di copertura espliciti (<code>unavailable_by_design</code>) e 13 test <code>pytest</code>.",
    proj_resto:
      "Applicazione gestionale modulare da riga di comando con architettura a livelli (<code>models</code>, <code>services</code>, <code>cli</code>, <code>utils</code>, <code>data</code>), gestione eccezioni di dominio e suite di test automatici.",
    proj_spiaggia:
      "Applicazione CLI a strati per prenotazioni beach club con autenticazione e hashing password tramite Werkzeug, ruoli (<code>admin</code> / <code>user</code>), controllo disponibilità ed eccezioni di dominio.",
    proj_webtraining:
      "Sito web multipagina in stile dark-tech dedicato all'apprendimento pratico dello sviluppo web, con logo SVG personalizzato, badge di livello, form di iscrizione, footer interattivo e sfondo binario animato (<code>giphy.gif</code>).",
    proj_air:
      "Analisi di profiling e validazione su griglie interpolate della qualità dell’aria in Europa (PM2.5, NO2, O3) con controlli di integrità e pulizia dei dati.",
    proj_cities:
      "Valutazione sistematica della qualità dei dati sulle capitali europee con identificazione di anomalie, valori mancanti e metriche comparative.",
    proj_hub:
      "Indice centrale dei progetti di analisi dati, dashboard e notebook esplorativi sviluppati in Python, SQL e Tableau.",
    footer:
      "&copy; 2026 Natalia Mardare &bull; Built with HTML5 &amp; CSS3 &bull; Hosted on GitHub Pages",
    dca_desc: "Dashboard interattiva per simulazione e analisi DCA sull'Italia, pubblicata su GitHub Pages e allineata all'hub data-analytics-portfolio.",
  },
  en: {
    badge: "AVAILABLE FOR DATA & PYTHON ROLES",
    subtitle:
      "Economics Graduate &bull; Python Developer &bull; Data & Revenue Analyst",
    bio: "I combine a strong economics, administration, and luxury hospitality background with <strong>Python</strong> development, data analytics (<strong>SQL, BigQuery, Tableau</strong>), and foundations in <strong>Cybersecurity &amp; Generative AI</strong>.",
    cta_github: "GitHub Profile",
    cta_linkedin: "LinkedIn",
    skills_title: "Core Stack & Skills",
    skill_sw_title: "Software & Backend",
    skill_data_title: "Data & Business Analytics",
    skill_sec_title: "Security, AI & Languages",
    tag_langs: "7 Languages",
    projects_title: "Featured Projects",
    proj_flask:
      "To-Do web app using PRG pattern, parameterized <code>sqlite3</code> queries (<code>?</code>) against SQLi, <code>Jinja2</code> auto-escaping against XSS, configurable HTTP headers in <code>config.py</code>, and dark-tech CSS.",
    proj_blindspot:
      "Audit and regime-comparison toolkit for search demand time series (<code>GLOBAL</code> vs <code>IT</code>). Implements HMAC-SHA256 pseudonymization (<code>s_*</code>), cross-source raw-sum guardrails, explicit coverage states (<code>unavailable_by_design</code>), and 13 <code>pytest</code> tests.",
    proj_resto:
      "Modular CLI restaurant management app with layered architecture (<code>models</code>, <code>services</code>, <code>cli</code>, <code>utils</code>, <code>data</code>), domain exceptions, and automated tests.",
    proj_spiaggia:
      "Layered CLI beach-club booking app with Werkzeug password hashing, roles (<code>admin</code> / <code>user</code>), availability checks, and domain exceptions.",
    proj_webtraining:
      "Multi-page dark-tech web learning site with custom SVG logo, level badges, sign-up form, interactive footer, and animated binary background (<code>giphy.gif</code>).",
    proj_air:
      "Profiling and validation of interpolated European air-quality grids (PM2.5, NO2, O3) with integrity and cleaning checks.",
    proj_cities:
      "Systematic data-quality evaluation across European capitals covering anomalies, missing values, and comparative metrics.",
    proj_hub:
      "Central hub for analytics projects, dashboards, and exploratory notebooks built with Python, SQL, and Tableau.",
    footer:
      "&copy; 2026 Natalia Mardare &bull; Built with HTML5 &amp; CSS3 &bull; Hosted on GitHub Pages",
    dca_desc: "Interactive DCA simulation and analysis view for Italy, published on GitHub Pages and aligned with the data-analytics-portfolio hub.",
  },
  fr: {
    badge: "DISPONIBLE POUR POSTES DATA & PYTHON",
    subtitle:
      "Diplômée en Économie &bull; Développeuse Python &bull; Analyste Data &amp; Revenue",
    bio: "J’allie une solide base en économie, administration et hospitalité haut de gamme au développement <strong>Python</strong>, à l’analyse de données (<strong>SQL, BigQuery, Tableau</strong>) et aux bases en <strong>Cybersécurité &amp; IA générative</strong>.",
    cta_github: "Profil GitHub",
    cta_linkedin: "LinkedIn",
    skills_title: "Stack & Compétences",
    skill_sw_title: "Logiciel & Backend",
    skill_data_title: "Data & Business Analytics",
    skill_sec_title: "Sécurité, IA & Langues",
    tag_langs: "7 Langues",
    projects_title: "Projets mis en avant",
    proj_flask:
      "Application web To-Do avec motif PRG, requêtes <code>sqlite3</code> paramétrées (<code>?</code>), auto-échappement <code>Jinja2</code>, en-têtes HTTP configurables dans <code>config.py</code> et style dark tech.",
    proj_blindspot:
      "Outil d’audit et de comparaison de régimes sur séries temporelles de recherche (<code>GLOBAL</code> vs <code>IT</code>) avec pseudonymisation HMAC-SHA256 (<code>s_*</code>), garde-fous et 13 tests <code>pytest</code>.",
    proj_resto:
      "Application CLI modulaire de gestion de restaurant avec architecture en couches (<code>models</code>, <code>services</code>, <code>cli</code>, <code>utils</code>, <code>data</code>) et tests automatisés.",
    proj_spiaggia:
      "Application CLI de réservation de plage avec hachage Werkzeug, rôles (<code>admin</code> / <code>user</code>) et vérification de disponibilité.",
    proj_webtraining:
      "Site pédagogique dark-tech multi-pages avec logo SVG, badges, formulaire, pied de page interactif et fond binaire animé (<code>giphy.gif</code>).",
    proj_air:
      "Profilage et validation de grilles européennes de qualité de l’air (PM2.5, NO2, O3) avec contrôles d’intégrité.",
    proj_cities:
      "Évaluation systématique de la qualité des données sur les capitales européennes (anomalies, valeurs manquantes).",
    proj_hub:
      "Hub central des projets d’analyse de données, tableaux de bord et notebooks en Python, SQL et Tableau.",
    footer:
      "&copy; 2026 Natalia Mardare &bull; HTML5 &amp; CSS3 &bull; GitHub Pages",
  },
  de: {
    badge: "OFFEN FÜR DATA- & PYTHON-ROLLEN",
    subtitle:
      "Wirtschaftswissenschaftlerin &bull; Python-Entwicklerin &bull; Data &amp; Revenue Analyst",
    bio: "Ich verbinde fundierte Erfahrung in Wirtschaft, Verwaltung und gehobener Hospitality mit <strong>Python</strong>-Entwicklung, Datenanalyse (<strong>SQL, BigQuery, Tableau</strong>) sowie Grundlagen in <strong>Cybersecurity &amp; Generativer KI</strong>.",
    cta_github: "GitHub-Profil",
    cta_linkedin: "LinkedIn",
    skills_title: "Kernstack & Fähigkeiten",
    skill_sw_title: "Software & Backend",
    skill_data_title: "Data & Business Analytics",
    skill_sec_title: "Security, KI & Sprachen",
    tag_langs: "7 Sprachen",
    projects_title: "Ausgewählte Projekte",
    proj_flask:
      "To-Do-Web-App mit PRG-Muster, parametrisierten <code>sqlite3</code>-Abfragen (<code>?</code>), <code>Jinja2</code>-Auto-Escaping, HTTP-Headern in <code>config.py</code> und Dark-Tech-CSS.",
    proj_blindspot:
      "Audit- und Regimevergleichs-Toolkit für Suchzeitreihen (<code>GLOBAL</code> vs <code>IT</code>) mit HMAC-SHA256-Pseudonymisierung (<code>s_*</code>), Guardrails und 13 <code>pytest</code>-Tests.",
    proj_resto:
      "Modulare CLI-Restaurantverwaltung mit Schichtarchitektur (<code>models</code>, <code>services</code>, <code>cli</code>, <code>utils</code>, <code>data</code>) und automatisierten Tests.",
    proj_spiaggia:
      "CLI-Buchungs-App für Beach Clubs mit Werkzeug-Hashing, Rollen (<code>admin</code> / <code>user</code>) und Verfügbarkeitsprüfung.",
    proj_webtraining:
      "Mehrseitige Dark-Tech-Lernwebsite mit SVG-Logo, Badges, Formular, interaktivem Footer und animiertem Binärhintergrund (<code>giphy.gif</code>).",
    proj_air:
      "Profiling und Validierung interpolierter Luftqualitätsdaten in Europa (PM2.5, NO2, O3) mit Integritätsprüfungen.",
    proj_cities:
      "Systematische Datenqualitätsprüfung europäischer Hauptstädte inklusive Anomalien und fehlender Werte.",
    proj_hub:
      "Zentraler Hub für Datenanalyse-Projekte, Dashboards und Notebooks mit Python, SQL und Tableau.",
    footer:
      "&copy; 2026 Natalia Mardare &bull; HTML5 &amp; CSS3 &bull; GitHub Pages",
  },
  pt: {
    badge: "DISPONÍVEL PARA FUNÇÕES DATA & PYTHON",
    subtitle:
      "Economista &bull; Desenvolvedora Python &bull; Data &amp; Revenue Analyst",
    bio: "Uno uma base sólida em economia, administração e hospitalidade de alto padrão ao desenvolvimento <strong>Python</strong>, análise de dados (<strong>SQL, BigQuery, Tableau</strong>) e fundamentos de <strong>Cybersecurity &amp; IA Generativa</strong>.",
    cta_github: "Perfil GitHub",
    cta_linkedin: "LinkedIn",
    skills_title: "Stack & Competências",
    skill_sw_title: "Software & Backend",
    skill_data_title: "Data & Business Analytics",
    skill_sec_title: "Segurança, IA & Idiomas",
    tag_langs: "7 Idiomas",
    projects_title: "Projetos em destaque",
    proj_flask:
      "App web To-Do com padrão PRG, consultas <code>sqlite3</code> parametrizadas (<code>?</code>), auto-escape <code>Jinja2</code>, headers HTTP em <code>config.py</code> e CSS dark tech.",
    proj_blindspot:
      "Toolkit de auditoria e comparação de regimes em séries de busca (<code>GLOBAL</code> vs <code>IT</code>) com pseudonimização HMAC-SHA256 (<code>s_*</code>), guardrails e 13 testes <code>pytest</code>.",
    proj_resto:
      "Aplicação CLI modular de gestão de restaurante com arquitetura em camadas (<code>models</code>, <code>services</code>, <code>cli</code>, <code>utils</code>, <code>data</code>) e testes.",
    proj_spiaggia:
      "App CLI de reservas de praia com hash Werkzeug, perfis (<code>admin</code> / <code>user</code>) e verificação de disponibilidade.",
    proj_webtraining:
      "Site educativo dark-tech multipágina com logo SVG, emblemas, formulário, rodapé interativo e fundo binário (<code>giphy.gif</code>).",
    proj_air:
      "Perfilamento e validação de grades europeias de qualidade do ar (PM2.5, NO2, O3) com checagens de integridade.",
    proj_cities:
      "Avaliação sistemática da qualidade de dados das capitais europeias com anomalias e métricas comparativas.",
    proj_hub:
      "Hub central de projetos de dados, dashboards e notebooks em Python, SQL e Tableau.",
    footer:
      "&copy; 2026 Natalia Mardare &bull; HTML5 &amp; CSS3 &bull; GitHub Pages",
  },
  ro: {
    badge: "DISPONIBILĂ PENTRU ROLURI DATA & PYTHON",
    subtitle:
      "Absolventă Economie &bull; Dezvoltator Python &bull; Data &amp; Revenue Analyst",
    bio: "Îmbin o bază solidă în economie, administrație și ospitalitate premium cu dezvoltarea <strong>Python</strong>, analiza de date (<strong>SQL, BigQuery, Tableau</strong>) și bazele de <strong>Cybersecurity &amp; AI Generativ</strong>.",
    cta_github: "Profil GitHub",
    cta_linkedin: "LinkedIn",
    skills_title: "Stack & Competențe",
    skill_sw_title: "Software & Backend",
    skill_data_title: "Data & Business Analytics",
    skill_sec_title: "Securitate, AI & Limbi",
    tag_langs: "7 Limbi",
    projects_title: "Proiecte reprezentative",
    proj_flask:
      "Aplicație web To-Do cu pattern PRG, interogări <code>sqlite3</code> parametrizate (<code>?</code>), auto-escaping <code>Jinja2</code>, headere HTTP în <code>config.py</code> și stil dark tech.",
    proj_blindspot:
      "Toolkit de audit și comparare a regimurilor pe serii de căutare (<code>GLOBAL</code> vs <code>IT</code>) cu pseudonimizare HMAC-SHA256 (<code>s_*</code>), guardrails și 13 teste <code>pytest</code>.",
    proj_resto:
      "Aplicație CLI modulară pentru restaurante cu arhitectură pe straturi (<code>models</code>, <code>services</code>, <code>cli</code>, <code>utils</code>, <code>data</code>) și teste automate.",
    proj_spiaggia:
      "Aplicație CLI de rezervări pe plajă cu hashing Werkzeug, roluri (<code>admin</code> / <code>user</code>) și verificare de disponibilitate.",
    proj_webtraining:
      "Site educațional dark-tech multipagină cu logo SVG, insigne, formular, footer interactiv și fundal binar animat (<code>giphy.gif</code>).",
    proj_air:
      "Profilarea și validarea grilelor europene de calitate a aerului (PM2.5, NO2, O3) cu verificări de integritate.",
    proj_cities:
      "Evaluare sistematică a calității datelor pentru capitalele europene, cu anomalii și valori lipsă.",
    proj_hub:
      "Hub central pentru proiecte de analiză de date, dashboard-uri și notebook-uri în Python, SQL și Tableau.",
    footer:
      "&copy; 2026 Natalia Mardare &bull; HTML5 &amp; CSS3 &bull; GitHub Pages",
  },
  ru: {
    badge: "ОТКРЫТА К РОЛЯМ DATA & PYTHON",
    subtitle:
      "Экономист &bull; Python-разработчик &bull; Data &amp; Revenue Analyst",
    bio: "Сочетаю опыт в экономике, администрировании и премиальном hospitality с разработкой на <strong>Python</strong>, аналитикой данных (<strong>SQL, BigQuery, Tableau</strong>) и основами <strong>Cybersecurity &amp; Generative AI</strong>.",
    cta_github: "Профиль GitHub",
    cta_linkedin: "LinkedIn",
    skills_title: "Стек и навыки",
    skill_sw_title: "Разработка и Backend",
    skill_data_title: "Аналитика данных",
    skill_sec_title: "Безопасность, ИИ и языки",
    tag_langs: "7 языков",
    projects_title: "Избранные проекты",
    proj_flask:
      "Веб-приложение To-Do с паттерном PRG, параметризованными запросами <code>sqlite3</code> (<code>?</code>), экранированием <code>Jinja2</code>, HTTP-заголовками в <code>config.py</code> и dark-tech стилем.",
    proj_blindspot:
      "Инструмент аудита и сравнения режимов поисковых рядов (<code>GLOBAL</code> vs <code>IT</code>) с псевдонимизацией HMAC-SHA256 (<code>s_*</code>), защитными правилами и 13 тестами <code>pytest</code>.",
    proj_resto:
      "Модульное CLI-приложение для ресторана со слоистой архитектурой (<code>models</code>, <code>services</code>, <code>cli</code>, <code>utils</code>, <code>data</code>) и автотестами.",
    proj_spiaggia:
      "CLI-сервис бронирования пляжа с хешированием Werkzeug, ролями (<code>admin</code> / <code>user</code>) и проверкой доступности.",
    proj_webtraining:
      "Многостраничный dark-tech сайт для обучения вебу с SVG-логотипом, бейджами, формой и бинарным фоном (<code>giphy.gif</code>).",
    proj_air:
      "Профилирование и валидация европейских сеток качества воздуха (PM2.5, NO2, O3) с проверкой целостности.",
    proj_cities:
      "Системная оценка качества данных по столицам Европы: аномалии, пропуски и сравнительные метрики.",
    proj_hub:
      "Единый каталог аналитических проектов, дашбордов и ноутбуков на Python, SQL и Tableau.",
    footer:
      "&copy; 2026 Natalia Mardare &bull; HTML5 &amp; CSS3 &bull; GitHub Pages",
  },
};

const EXTRA = {
  "it": {
    "nav_home": "Home",
    "nav_projects": "Progetti",
    "nav_areas": "Aree",
    "nav_skills": "Competenze",
    "nav_profile": "Profilo",
    "nav_contact": "Contatti",
    "cta_contact": "Contattami",
    "headline": "Trasformo dati e codice in soluzioni chiare e affidabili.",
    "view_projects": "Guarda i progetti",
    "card_avail_label": "DISPONIBILITÀ",
    "card_avail_title": "Ruoli Data & Python",
    "card_avail_text": "Sviluppo in Python, analisi dati con SQL, BigQuery e Tableau, data quality.",
    "card_strength_label": "PUNTO DI FORZA",
    "card_strength_text": "Un profilo ibrido: economia, amministrazione e hospitality unite a sviluppo software e analisi dati.",
    "summary_title": "Profilo in sintesi",
    "summary_sub": "Temi nei progetti pubblicati",
    "projects_word": "progetti",
    "projects_lead": "Progetti pubblicati su GitHub, con codice e documentazione consultabili.",
    "filter_all": "Tutti",
    "filter_data": "Dati",
    "filter_security": "Sicurezza",
    "featured": "Progetto in evidenza",
    "dca_alt_cap": "Anteprima della dashboard",
    "areas_title": "Aree di lavoro",
    "areas_lead": "Tre ambiti, ciascuno documentato dai progetti qui sopra.",
    "area1_text": "Applicazioni web e CLI in Python con architettura a livelli e test automatici.",
    "area2_text": "Profiling e controllo qualità dei dati, analisi esplorative e dashboard.",
    "area3_text": "Query parametrizzate, auto-escaping, hashing delle password e pseudonimizzazione.",
    "skills_lead": "Strumenti e tecnologie che uso.",
    "profile_title": "Un percorso che unisce economia e tecnologia.",
    "fact_edu": "Formazione",
    "fact_edu_v": "Laurea in Economia",
    "fact_bg": "Esperienza",
    "fact_bg_v": "Amministrazione e hospitality di alto livello",
    "fact_lang": "Lingue",
    "contact_title": "Parliamo del tuo progetto o della tua posizione aperta.",
    "contact_text": "Scrivimi su LinkedIn oppure esplora il codice su GitHub."
  },
  "en": {
    "nav_home": "Home",
    "nav_projects": "Projects",
    "nav_areas": "Focus",
    "nav_skills": "Skills",
    "nav_profile": "Profile",
    "nav_contact": "Contact",
    "cta_contact": "Get in touch",
    "headline": "I turn data and code into clear, reliable solutions.",
    "view_projects": "View projects",
    "card_avail_label": "AVAILABILITY",
    "card_avail_title": "Data & Python roles",
    "card_avail_text": "Python development, data analysis with SQL, BigQuery and Tableau, data quality.",
    "card_strength_label": "KEY STRENGTH",
    "card_strength_text": "A hybrid profile: economics, administration and hospitality combined with software development and data analysis.",
    "summary_title": "Profile at a glance",
    "summary_sub": "Topics across published projects",
    "projects_word": "projects",
    "projects_lead": "Projects published on GitHub, with code and documentation you can inspect.",
    "filter_all": "All",
    "filter_data": "Data",
    "filter_security": "Security",
    "featured": "Featured project",
    "dca_alt_cap": "Dashboard preview",
    "areas_title": "Areas of work",
    "areas_lead": "Three areas, each backed by the projects above.",
    "area1_text": "Python web and CLI applications with layered architecture and automated tests.",
    "area2_text": "Data profiling and quality checks, exploratory analysis and dashboards.",
    "area3_text": "Parameterized queries, auto-escaping, password hashing and pseudonymization.",
    "skills_lead": "Tools and technologies I use.",
    "profile_title": "A path that joins economics and technology.",
    "fact_edu": "Education",
    "fact_edu_v": "Economics degree",
    "fact_bg": "Background",
    "fact_bg_v": "Administration and luxury hospitality",
    "fact_lang": "Languages",
    "contact_title": "Let’s talk about your project or open role.",
    "contact_text": "Message me on LinkedIn or explore the code on GitHub."
  },
  "fr": {
    "nav_home": "Accueil",
    "nav_projects": "Projets",
    "nav_areas": "Domaines",
    "nav_skills": "Compétences",
    "nav_profile": "Profil",
    "nav_contact": "Contact",
    "cta_contact": "Me contacter",
    "headline": "Je transforme données et code en solutions claires et fiables.",
    "view_projects": "Voir les projets",
    "card_avail_label": "DISPONIBILITÉ",
    "card_avail_title": "Postes Data & Python",
    "card_avail_text": "Développement Python, analyse de données avec SQL, BigQuery et Tableau, qualité des données.",
    "card_strength_label": "POINT FORT",
    "card_strength_text": "Un profil hybride : économie, administration et hospitalité associées au développement logiciel et à l’analyse de données.",
    "summary_title": "Le profil en bref",
    "summary_sub": "Thèmes des projets publiés",
    "projects_word": "projets",
    "projects_lead": "Projets publiés sur GitHub, avec code et documentation consultables.",
    "filter_all": "Tous",
    "filter_data": "Données",
    "filter_security": "Sécurité",
    "featured": "Projet à la une",
    "dca_alt_cap": "Aperçu du tableau de bord",
    "areas_title": "Domaines de travail",
    "areas_lead": "Trois domaines, chacun illustré par les projets ci-dessus.",
    "area1_text": "Applications web et CLI en Python, architecture en couches et tests automatisés.",
    "area2_text": "Profilage et contrôle qualité des données, analyses exploratoires et tableaux de bord.",
    "area3_text": "Requêtes paramétrées, auto-échappement, hachage des mots de passe et pseudonymisation.",
    "skills_lead": "Les outils et technologies que j’utilise.",
    "profile_title": "Un parcours qui réunit économie et technologie.",
    "fact_edu": "Formation",
    "fact_edu_v": "Diplôme en économie",
    "fact_bg": "Expérience",
    "fact_bg_v": "Administration et hôtellerie haut de gamme",
    "fact_lang": "Langues",
    "contact_title": "Parlons de votre projet ou de votre poste à pourvoir.",
    "contact_text": "Écrivez-moi sur LinkedIn ou explorez le code sur GitHub.",
    "dca_desc": "Tableau de bord interactif d’analyse DCA sur l’Italie, publié sur GitHub Pages et relié au hub data-analytics-portfolio."
  },
  "de": {
    "nav_home": "Start",
    "nav_projects": "Projekte",
    "nav_areas": "Bereiche",
    "nav_skills": "Skills",
    "nav_profile": "Profil",
    "nav_contact": "Kontakt",
    "cta_contact": "Kontakt aufnehmen",
    "headline": "Aus Daten und Code mache ich klare, verlässliche Lösungen.",
    "view_projects": "Projekte ansehen",
    "card_avail_label": "VERFÜGBARKEIT",
    "card_avail_title": "Data- & Python-Rollen",
    "card_avail_text": "Python-Entwicklung, Datenanalyse mit SQL, BigQuery und Tableau, Datenqualität.",
    "card_strength_label": "STÄRKE",
    "card_strength_text": "Ein hybrides Profil: Wirtschaft, Verwaltung und Hospitality, verbunden mit Softwareentwicklung und Datenanalyse.",
    "summary_title": "Profil im Überblick",
    "summary_sub": "Themen der veröffentlichten Projekte",
    "projects_word": "Projekte",
    "projects_lead": "Auf GitHub veröffentlichte Projekte mit einsehbarem Code und Dokumentation.",
    "filter_all": "Alle",
    "filter_data": "Daten",
    "filter_security": "Sicherheit",
    "featured": "Projekt im Fokus",
    "dca_alt_cap": "Dashboard-Vorschau",
    "areas_title": "Arbeitsbereiche",
    "areas_lead": "Drei Bereiche, jeweils durch die Projekte oben belegt.",
    "area1_text": "Web- und CLI-Anwendungen in Python mit Schichtarchitektur und automatisierten Tests.",
    "area2_text": "Datenprofiling und Qualitätsprüfungen, explorative Analysen und Dashboards.",
    "area3_text": "Parametrisierte Abfragen, Auto-Escaping, Passwort-Hashing und Pseudonymisierung.",
    "skills_lead": "Tools und Technologien, die ich nutze.",
    "profile_title": "Ein Weg, der Wirtschaft und Technik verbindet.",
    "fact_edu": "Ausbildung",
    "fact_edu_v": "Wirtschaftsstudium",
    "fact_bg": "Erfahrung",
    "fact_bg_v": "Verwaltung und gehobene Hospitality",
    "fact_lang": "Sprachen",
    "contact_title": "Sprechen wir über Ihr Projekt oder Ihre offene Stelle.",
    "contact_text": "Schreiben Sie mir auf LinkedIn oder sehen Sie sich den Code auf GitHub an.",
    "dca_desc": "Interaktives Dashboard zur DCA-Analyse für Italien, veröffentlicht auf GitHub Pages und an den Hub data-analytics-portfolio angebunden."
  },
  "pt": {
    "nav_home": "Início",
    "nav_projects": "Projetos",
    "nav_areas": "Áreas",
    "nav_skills": "Competências",
    "nav_profile": "Perfil",
    "nav_contact": "Contato",
    "cta_contact": "Fale comigo",
    "headline": "Transformo dados e código em soluções claras e confiáveis.",
    "view_projects": "Ver projetos",
    "card_avail_label": "DISPONIBILIDADE",
    "card_avail_title": "Funções Data & Python",
    "card_avail_text": "Desenvolvimento Python, análise de dados com SQL, BigQuery e Tableau, qualidade de dados.",
    "card_strength_label": "PONTO FORTE",
    "card_strength_text": "Um perfil híbrido: economia, administração e hospitalidade aliadas a desenvolvimento de software e análise de dados.",
    "summary_title": "Perfil em resumo",
    "summary_sub": "Temas nos projetos publicados",
    "projects_word": "projetos",
    "projects_lead": "Projetos publicados no GitHub, com código e documentação para consulta.",
    "filter_all": "Todos",
    "filter_data": "Dados",
    "filter_security": "Segurança",
    "featured": "Projeto em destaque",
    "dca_alt_cap": "Prévia do dashboard",
    "areas_title": "Áreas de atuação",
    "areas_lead": "Três áreas, cada uma ilustrada pelos projetos acima.",
    "area1_text": "Aplicações web e CLI em Python com arquitetura em camadas e testes automatizados.",
    "area2_text": "Profiling e controle de qualidade de dados, análises exploratórias e dashboards.",
    "area3_text": "Consultas parametrizadas, auto-escape, hash de senhas e pseudonimização.",
    "skills_lead": "Ferramentas e tecnologias que uso.",
    "profile_title": "Um percurso que une economia e tecnologia.",
    "fact_edu": "Formação",
    "fact_edu_v": "Graduação em Economia",
    "fact_bg": "Experiência",
    "fact_bg_v": "Administração e hospitalidade de alto padrão",
    "fact_lang": "Idiomas",
    "contact_title": "Vamos falar sobre seu projeto ou sua vaga.",
    "contact_text": "Escreva-me no LinkedIn ou explore o código no GitHub.",
    "dca_desc": "Dashboard interativo de análise DCA sobre a Itália, publicado no GitHub Pages e alinhado ao hub data-analytics-portfolio."
  },
  "ro": {
    "nav_home": "Acasă",
    "nav_projects": "Proiecte",
    "nav_areas": "Domenii",
    "nav_skills": "Competențe",
    "nav_profile": "Profil",
    "nav_contact": "Contact",
    "cta_contact": "Contactează-mă",
    "headline": "Transform datele și codul în soluții clare și fiabile.",
    "view_projects": "Vezi proiectele",
    "card_avail_label": "DISPONIBILITATE",
    "card_avail_title": "Roluri Data & Python",
    "card_avail_text": "Dezvoltare Python, analiză de date cu SQL, BigQuery și Tableau, calitatea datelor.",
    "card_strength_label": "PUNCT FORTE",
    "card_strength_text": "Un profil hibrid: economie, administrație și ospitalitate, combinate cu dezvoltare software și analiză de date.",
    "summary_title": "Profil pe scurt",
    "summary_sub": "Teme din proiectele publicate",
    "projects_word": "proiecte",
    "projects_lead": "Proiecte publicate pe GitHub, cu cod și documentație care pot fi consultate.",
    "filter_all": "Toate",
    "filter_data": "Date",
    "filter_security": "Securitate",
    "featured": "Proiect în prim-plan",
    "dca_alt_cap": "Previzualizare dashboard",
    "areas_title": "Domenii de lucru",
    "areas_lead": "Trei domenii, fiecare ilustrat de proiectele de mai sus.",
    "area1_text": "Aplicații web și CLI în Python, cu arhitectură pe straturi și teste automate.",
    "area2_text": "Profilare și control al calității datelor, analize exploratorii și dashboard-uri.",
    "area3_text": "Interogări parametrizate, auto-escaping, hashing de parole și pseudonimizare.",
    "skills_lead": "Instrumentele și tehnologiile pe care le folosesc.",
    "profile_title": "Un parcurs care unește economia și tehnologia.",
    "fact_edu": "Studii",
    "fact_edu_v": "Licență în economie",
    "fact_bg": "Experiență",
    "fact_bg_v": "Administrație și ospitalitate premium",
    "fact_lang": "Limbi",
    "contact_title": "Să vorbim despre proiectul sau postul tău.",
    "contact_text": "Scrie-mi pe LinkedIn sau explorează codul pe GitHub.",
    "dca_desc": "Dashboard interactiv de analiză DCA pentru Italia, publicat pe GitHub Pages și aliniat cu hub-ul data-analytics-portfolio."
  },
  "ru": {
    "nav_home": "Главная",
    "nav_projects": "Проекты",
    "nav_areas": "Направления",
    "nav_skills": "Навыки",
    "nav_profile": "Профиль",
    "nav_contact": "Контакты",
    "cta_contact": "Связаться",
    "headline": "Превращаю данные и код в понятные и надёжные решения.",
    "view_projects": "Смотреть проекты",
    "card_avail_label": "ДОСТУПНОСТЬ",
    "card_avail_title": "Роли Data & Python",
    "card_avail_text": "Разработка на Python, анализ данных в SQL, BigQuery и Tableau, качество данных.",
    "card_strength_label": "СИЛЬНАЯ СТОРОНА",
    "card_strength_text": "Гибридный профиль: экономика, администрирование и hospitality в сочетании с разработкой и анализом данных.",
    "summary_title": "Профиль кратко",
    "summary_sub": "Темы опубликованных проектов",
    "projects_word": "проектов",
    "projects_lead": "Проекты на GitHub с открытым кодом и документацией.",
    "filter_all": "Все",
    "filter_data": "Данные",
    "filter_security": "Безопасность",
    "featured": "Главный проект",
    "dca_alt_cap": "Превью дашборда",
    "areas_title": "Направления работы",
    "areas_lead": "Три направления, каждое подтверждено проектами выше.",
    "area1_text": "Веб- и CLI-приложения на Python со слоистой архитектурой и автотестами.",
    "area2_text": "Профилирование и контроль качества данных, разведочный анализ и дашборды.",
    "area3_text": "Параметризованные запросы, экранирование, хеширование паролей и псевдонимизация.",
    "skills_lead": "Инструменты и технологии, которые я использую.",
    "profile_title": "Путь на стыке экономики и технологий.",
    "fact_edu": "Образование",
    "fact_edu_v": "Экономическое",
    "fact_bg": "Опыт",
    "fact_bg_v": "Администрирование и премиальный hospitality",
    "fact_lang": "Языки",
    "contact_title": "Обсудим ваш проект или вакансию.",
    "contact_text": "Напишите мне в LinkedIn или посмотрите код на GitHub.",
    "dca_desc": "Интерактивный дашборд анализа DCA по Италии, опубликован на GitHub Pages и связан с хабом data-analytics-portfolio."
  }
};
LANGS.forEach((l) => Object.assign(TRANSLATIONS[l], EXTRA[l]));

const store = {
  get(k) { try { return localStorage.getItem(k); } catch (_) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (_) {} },
};

function applyLanguage(lang) {
  if (!TRANSLATIONS[lang]) lang = "it";
  const dict = TRANSLATIONS[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = dict[el.dataset.i18n];
    if (value) el.innerHTML = value;
  });
  document.getElementById("lang").value = lang;
  store.set("portfolio_lang", lang);
}

document.getElementById("lang").addEventListener("change", (e) => applyLanguage(e.target.value));

// Theme: follows the system until the visitor picks one
const themeButtons = document.querySelectorAll("[data-theme-btn]");
function applyTheme(theme) {
  if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
  else { theme = "auto"; delete document.documentElement.dataset.theme; }
  themeButtons.forEach((b) => b.setAttribute("aria-pressed", b.dataset.themeBtn === theme));
  store.set("portfolio_theme", theme);
}
themeButtons.forEach((b) => b.addEventListener("click", () => applyTheme(b.dataset.themeBtn)));

// Summary bars are counted from the project cards, so they stay accurate
const projects = [...document.querySelectorAll("[data-tags]")];
const has = (card, tag) => card.dataset.tags.split(" ").includes(tag);
document.querySelectorAll("[data-count]").forEach((row) => {
  const n = projects.filter((p) => has(p, row.dataset.count)).length;
  row.querySelector("b").textContent = n + "/" + projects.length;
  row.querySelector("i").style.width = (100 * n) / projects.length + "%";
});

const filters = document.querySelectorAll("[data-filter]");
filters.forEach((btn) => {
  const tag = btn.dataset.filter;
  btn.querySelector("small").textContent = projects.filter((p) => tag === "all" || has(p, tag)).length;
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.setAttribute("aria-pressed", b === btn));
    projects.forEach((p) => (p.hidden = tag !== "all" && !has(p, tag)));
  });
});

applyTheme(store.get("portfolio_theme"));
applyLanguage(store.get("portfolio_lang") || "it");
