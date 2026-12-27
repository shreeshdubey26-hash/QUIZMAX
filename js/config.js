/* ============================================================================
   QuizMax V1 — js/config.js
   Central, editable configuration. No secrets belong in this file.
   ==========================================================================*/
(function (global) {
  "use strict";

  var CONFIG = {
    /* ---------------- App identity ---------------- */
    APP_NAME: "QuizMax",
    APP_TAGLINE: "Learn. Practice. Improve.",
    APP_VERSION: "1.0.0",

    /* ---------------- Quiz behaviour ----------------
       Both flags are safe to flip. Shuffling never breaks answer checking,
       because a question's correctAnswer is matched by TEXT, not by index. */
    shuffleQuestions: true,   // randomise question order for each attempt
    shuffleOptions: false,    // randomise the A-D order inside each question

    /* Quiz length options offered on the quiz setup screen.
       Lengths larger than the number of available questions are shown as
       unavailable, and "All" always works. Nothing is ever faked. */
    quizLengths: [10, 25, 50, 100],
    defaultQuizLength: 10,    // falls back to "all available" when there are fewer

    /* Pass mark used only for the wording on the result screen. */
    passPercentage: 40,

    /* ---------------- Language ----------------
       Bilingual: "en" (English) and "hi" (Hindi). All translations live in
       js/i18n.js and ship inside the app — no translation API is ever used.
       DEFAULT_LANGUAGE applies only on first launch; after that the user's
       saved choice always wins. */
    DEFAULT_LANGUAGE: "en",
    showLanguageSelector: true,   // language switcher on the home screen

    /* ---------------- Storage ---------------- */
    STORAGE_NAMESPACE: "quizmax_v1",
    rememberLastSelection: true,
    saveBestScores: true,

    /* ---------------- Future AI Doubt Solver (NOT active in V1) -------------
       V1 is 100% offline and never calls a network. These flags exist so the
       feature can be switched on later without touching the quiz engine.

       SECURITY — READ BEFORE ENABLING:
       The Gemini API key is a SERVER-SIDE SECRET. It lives ONLY in
       backend/.env as:

           GEMINI_API_KEY=YOUR_GEMINI_API_KEY_HERE

       Never place the real key in this file, in index.html, in any frontend
       JavaScript, in localStorage, in an APK asset, in a public JSON file or
       in a URL parameter. The frontend only ever talks to your own backend,
       which holds the key and talks to Gemini on the server. */
    AI_DOUBT_SOLVER_ENABLED: false,   // keep false for V1
    BACKEND_BASE_URL: "",             // e.g. "https://api.example.com" — empty = offline only
    AI_DOUBT_ENDPOINT: "/api/doubt",
    AI_HEALTH_ENDPOINT: "/api/health",

    /* ---------------- Development ---------------- */
    DEBUG: true   // logs content-validation problems to the console
  };

  /* Frozen so a stray assignment cannot silently change app behaviour. */
  global.QuizMaxConfig = Object.freeze(CONFIG);
})(window);
