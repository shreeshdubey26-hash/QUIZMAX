/* ============================================================================
   QuizMax V1 — js/app.js
   UI controller: renders screens and connects the router, engine, data,
   storage and i18n layers.

   BILINGUAL: every visible string comes from js/i18n.js via t(). Class,
   subject, chapter and question text is resolved to the active language by the
   data layer. Changing language re-renders the current screen instantly.

   SECURITY: all dynamic content is written with textContent or createTextNode.
   No innerHTML, no eval, no new Function, no network request, no secrets.
   ==========================================================================*/
(function (global) {
  "use strict";

  var CFG = global.QuizMaxConfig;
  var Data = global.QuizMaxData;
  var Store = global.QuizMaxStorage;
  var Router = global.QuizMaxRouter;
  var I18n = global.QuizMaxI18n;
  var t = global.t;

  /* ------------------------------------------------------------------ utils */
  function $(id) { return document.getElementById(id); }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function labelled(labelText, valueText) {
    var p = el("p", "review-line");
    p.appendChild(el("b", null, labelText));
    p.appendChild(document.createTextNode(valueText));
    return p;
  }

  /* Resolves a localised data field (class/subject/chapter name etc.). */
  function dt(value) { return Data.text(value); }

  /* "5 questions" / "5 प्रश्न" — Hindi uses one form for both. */
  function questionCount(n) {
    return n + " " + (n === 1 ? t("common.question") : t("common.questions"));
  }

  function devLog(msg) {
    if (CFG.DEBUG && global.console && console.warn) console.warn("[QuizMax] " + msg);
  }

  var OPTION_KEYS = ["A", "B", "C", "D"];

  /* Translated name for a subject. Built-in subjects use the app's own
     translations; custom subjects use the name from the data file. */
  function subjectName(subject) {
    if (subject.id === "maths") return t("subject.maths");
    if (subject.id === "gk") return t("subject.gk");
    return dt(subject.name) || subject.id;
  }
  function subjectDesc(subject) {
    if (subject.description) return dt(subject.description);
    if (subject.id === "maths") return t("subject.maths.desc");
    if (subject.id === "gk") return t("subject.gk.desc");
    return "";
  }
  /* Unit word for a subject in the active language. */
  function unitWord(subject, form) { return I18n.unit(subject.unitLabel, form); }

  /* ---------------------------------------------------------------- toast */
  var toastTimer = null;
  function toast(message) {
    var el_ = $("toast");
    el_.textContent = message;
    el_.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el_.hidden = true; }, 2400);
  }

  /* --------------------------------------------------------------- dialog */
  var dialogConfirm = null;
  var lastFocused = null;

  function openDialog(title, message, confirmLabel, onConfirm) {
    lastFocused = document.activeElement;
    $("dlgTitle").textContent = title;
    $("dlgMsg").textContent = message;
    $("dlgConfirm").textContent = confirmLabel;
    $("dlgCancel").textContent = t("dialog.stay");
    $("dlgCancel").hidden = false;
    dialogConfirm = onConfirm;
    $("overlay").hidden = false;
    $("dlgConfirm").focus();
  }

  function closeDialog() {
    dialogConfirm = null;
    $("overlay").hidden = true;
    $("dlgCancel").hidden = false;
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    lastFocused = null;
  }

  function isDialogOpen() { return !$("overlay").hidden; }

  /* ------------------------------------------------------------ app state */
  var state = {
    classId: null,
    subjectId: null,
    groupId: null,
    engine: null,
    setup: {
      length: null,
      shuffleQuestions: CFG.shuffleQuestions,
      shuffleOptions: CFG.shuffleOptions
    }
  };

  var SCREENS = {
    home:    $("screen-home"),
    "class": $("screen-class"),
    subject: $("screen-subject"),
    setup:   $("screen-setup"),
    quiz:    $("screen-quiz"),
    result:  $("screen-result"),
    info:    $("screen-info"),
    error:   $("screen-error")
  };

  function showScreen(name, title, showBack) {
    Object.keys(SCREENS).forEach(function (key) {
      SCREENS[key].hidden = (key !== name);
    });
    $("appbarTitle").textContent = title;
    $("btnBack").hidden = !showBack;
    $("btnHome").hidden = !showBack;
    global.scrollTo(0, 0);
  }

  /* ==========================================================================
     STATIC LABELS — everything not rebuilt by a render function
     ========================================================================*/
  function applyStaticLabels() {
    document.title = t("app.name") + " — " + t("app.tagline");

    var skip = document.querySelector(".skip-link");
    if (skip) skip.textContent = t("skip.link");

    $("btnBack").setAttribute("aria-label", t("appbar.back"));
    $("btnHome").setAttribute("aria-label", t("appbar.home"));

    /* Home */
    $("heroTagline").textContent = t("app.tagline");
    $("langLabel").textContent = t("home.language");
    $("langHint").textContent = t("lang.hint");
    $("classesLabel").textContent = t("home.chooseClass");
    $("moreLabel").textContent = t("home.more");
    $("resumeCard").querySelector(".resume-label").textContent = t("home.resumeLabel");
    $("btnResume").textContent = t("common.continue");
    $("homeFootnote").textContent = t("home.footnote", { version: CFG.APP_VERSION });

    var aboutRow = document.querySelector('[data-goto="about"]');
    aboutRow.querySelector("strong").textContent = t("about.title");
    aboutRow.querySelector("small").textContent = t("about.p1");
    var privacyRow = document.querySelector('[data-goto="privacy"]');
    privacyRow.querySelector("strong").textContent = t("privacy.title");
    privacyRow.querySelector("small").textContent = t("privacy.h2");

    /* Setup */
    $("lengthLabel").textContent = t("setup.howMany");
    document.querySelectorAll("#screen-setup .panel-title")[1].textContent = t("setup.options");
    var sw = document.querySelectorAll("#screen-setup .switch-text");
    sw[0].querySelector("strong").textContent = t("setup.shuffleQ");
    sw[0].querySelector("small").textContent = t("setup.shuffleQ.desc");
    sw[1].querySelector("strong").textContent = t("setup.shuffleO");
    sw[1].querySelector("small").textContent = t("setup.shuffleO.desc");
    $("btnStartQuiz").textContent = t("setup.start");

    /* Quiz */
    $("quizHeading").textContent = t("quiz.inProgress");
    $("progressBar").setAttribute("aria-label", t("quiz.progressLabel"));
    $("optionList").setAttribute("aria-label", t("quiz.optionsLabel"));
    $("btnPrev").textContent = t("quiz.reviewPrev");
    $("btnSubmit").textContent = t("quiz.submit");
    document.querySelector(".feedback-exp-label").textContent = t("quiz.explanation");

    /* Result */
    $("ringLabelCap").textContent = t("result.score");
    var stats = document.querySelectorAll("#screen-result .stat span");
    stats[0].textContent = t("result.correct");
    stats[1].textContent = t("result.wrong");
    stats[2].textContent = t("result.total");
    $("reviewLabel").textContent = t("result.review");
    $("bestFlag").textContent = t("result.newBest");
    $("btnRestart").textContent = t("result.restart");
    $("btnTryAgain").textContent = t("result.tryAgain");
    $("btnToChapter").textContent = t("result.backChapter");
    $("btnToSubject").textContent = t("result.backSubject");
    $("btnToClass").textContent = t("result.backClass");
    $("btnToHome").textContent = t("result.backHome");

    /* Info + error */
    document.querySelector('#screen-info [data-goto="home"]').textContent = t("result.backHome");
    $("btnErrorBack").textContent = t("common.back");
  }

  /* ==========================================================================
     LANGUAGE SELECTOR
     ========================================================================*/
  function renderLanguageSelector() {
    var wrap = $("langSelector");
    clear(wrap);

    if (!CFG.showLanguageSelector) {
      $("langSelector").parentNode.hidden = true;
      return;
    }

    var active = I18n.getLanguage();

    I18n.LANGUAGES.forEach(function (lang) {
      var btn = el("button", "lang-btn");
      btn.type = "button";
      btn.setAttribute("data-lang", lang.code);
      btn.setAttribute("aria-pressed", lang.code === active ? "true" : "false");
      /* Each option is labelled in its OWN language, so a user who cannot read
         the current UI language can still find their language. */
      btn.setAttribute("lang", lang.code);
      btn.setAttribute("aria-label", lang.english);

      btn.appendChild(el("span", "lang-name", lang.label));
      btn.appendChild(el("span", "lang-tick", "✓"));

      btn.addEventListener("click", function () { changeLanguage(lang.code); });
      wrap.appendChild(btn);
    });
  }

  /* Switches language, saves it, and re-renders the current screen. */
  function changeLanguage(code) {
    if (!I18n.isSupported(code)) return false;
    if (code === I18n.getLanguage()) return false;

    I18n.setLanguage(code);
    Store.setLanguage(code);      // persisted; survives app restart
    return true;
  }

  /* Fired by i18n whenever the language actually changes. */
  function onLanguageChanged() {
    applyStaticLabels();

    /* Re-render whatever screen the user is on, so nothing stays half
       translated. The quiz is a special case: the engine holds questions
       already resolved into the old language, so it is rebuilt in place while
       preserving the user's progress. */
    var current = Router.currentName();

    if (current === "quiz" && state.engine) {
      rebuildQuizForLanguage();
    } else {
      Router.refresh();
    }

    if (Router.currentName() === "home") renderLanguageSelector();
    toast(t("lang.changed"));
  }

  /* Re-resolves the running quiz into the new language without losing the
     score, the current position, or the locked/answered state. */
  function rebuildQuizForLanguage() {
    var engine = state.engine;
    var fresh = Data.getQuestions(state.classId, state.subjectId, state.groupId);
    if (!fresh.length) return;

    /* Map by question id so shuffled order is preserved exactly. */
    var byId = {};
    fresh.forEach(function (q) { byId[q.id] = q; });

    engine.questions.forEach(function (q, i) {
      var replacement = byId[q.id];
      if (!replacement) return;
      /* Keep the option ORDER the student is currently looking at by mapping
         each old option to its translated counterpart via its index in the
         original (unshuffled) list. */
      var oldSource = null;
      for (var s = 0; s < engine.source.length; s++) {
        if (engine.source[s].id === q.id) { oldSource = engine.source[s]; break; }
      }
      var newOptions = q.options.map(function (optText) {
        if (!oldSource) return optText;
        var idx = oldSource.options.indexOf(optText);
        return (idx !== -1 && replacement.options[idx] !== undefined)
          ? replacement.options[idx] : optText;
      });
      var oldCorrect = q.correctAnswer;
      var correctIdx = oldSource ? oldSource.options.indexOf(oldCorrect) : -1;

      q.question = replacement.question;
      q.options = newOptions;
      q.correctAnswer = (correctIdx !== -1) ? replacement.options[correctIdx] : replacement.correctAnswer;
      q.explanation = replacement.explanation;
      engine.questions[i] = q;
    });

    /* Refresh the engine's source list too, so Restart/Try Again are correct. */
    engine.source = fresh;

    /* Translate any answers already recorded in this attempt. */
    engine.history.forEach(function (record) {
      var replacement = byId[record.id];
      if (!replacement) return;
      var live = null;
      for (var k = 0; k < engine.questions.length; k++) {
        if (engine.questions[k].id === record.id) { live = engine.questions[k]; break; }
      }
      if (!live) return;
      var selIdx = record.options.indexOf(record.selectedAnswer);
      var corIdx = record.options.indexOf(record.correctAnswer);
      record.question = live.question;
      record.options = live.options.slice();
      if (selIdx !== -1) record.selectedAnswer = live.options[selIdx];
      if (corIdx !== -1) record.correctAnswer = live.options[corIdx];
      record.explanation = live.explanation;
    });

    /* Re-select what the student had picked, then redraw. */
    var wasLocked = engine.locked;
    var priorSelection = engine.selectedAnswer;
    var q = engine.current();
    if (priorSelection !== null && q) {
      /* selectedAnswer was in the old language; recover it by position. */
      var lastRecord = engine.history[engine.history.length - 1];
      if (!wasLocked) engine.selectedAnswer = null;
      else if (lastRecord) engine.selectedAnswer = lastRecord.selectedAnswer;
    }

    renderQuestion();

    /* If the answer was already submitted, restore the locked/feedback view. */
    if (wasLocked) {
      var record = engine.history[engine.history.length - 1];
      if (record) applyLockedView(record);
    }
  }

  /* ==========================================================================
     HOME
     ========================================================================*/
  function renderHome() {
    renderLanguageSelector();

    var grid = $("classGrid");
    clear(grid);

    var classes = Data.getClasses();
    if (!classes.length) {
      grid.appendChild(buildEmptyBlock(t("home.noClasses"), t("home.noClassesText")));
      return;
    }

    classes.forEach(function (cls) {
      var total = Data.countClassQuestions(cls.id);
      var name = dt(cls.name);

      var card = el("button", "class-card");
      card.type = "button";
      card.setAttribute("role", "listitem");
      card.setAttribute("aria-label",
        t("home.openClass", { name: name, count: questionCount(total) }));

      card.appendChild(el("span", "cc-bar"));

      var top = el("span", "cc-top");
      top.appendChild(el("span", "cc-label", t("class.word")));
      top.appendChild(el("span", "cc-num", dt(cls.short) || cls.id));
      card.appendChild(top);

      if (cls.description) card.appendChild(el("span", "cc-desc", dt(cls.description)));
      card.appendChild(el("span", "cc-meta", questionCount(total)));

      card.addEventListener("click", function () {
        Router.go("class", { classId: cls.id });
      });
      grid.appendChild(card);
    });

    renderResumeCard();
  }

  function renderResumeCard() {
    var card = $("resumeCard");
    card.hidden = true;
    if (!CFG.rememberLastSelection) return;

    var last = Store.getLastSelection();
    if (!last.classId || !last.subjectId || !last.groupId) return;

    var group = Data.getGroup(last.classId, last.subjectId, last.groupId);
    var cls = Data.getClass(last.classId);
    if (!group || !cls || !group.questions.length) return;

    $("resumeName").textContent = dt(cls.name) + " · " + dt(group.name);
    card.hidden = false;

    $("btnResume").onclick = function () {
      Router.go("class", { classId: last.classId });
      Router.go("subject", { classId: last.classId, subjectId: last.subjectId });
      Router.go("setup", { classId: last.classId, subjectId: last.subjectId, groupId: last.groupId });
    };
  }

  function buildEmptyBlock(title, text) {
    var box = el("div", "empty");
    box.appendChild(el("h3", "empty-title", title));
    box.appendChild(el("p", "empty-text", text));
    return box;
  }

  /* ==========================================================================
     CLASS DASHBOARD
     ========================================================================*/
  function renderClass(params) {
    var cls = Data.getClass(params.classId);
    if (!cls) {
      devLog("Unknown class id: " + params.classId);
      return showError(t("class.notFound"), t("class.notFoundText"));
    }

    state.classId = cls.id;
    Store.setLastSelection(cls.id, undefined, undefined);

    var clsName = dt(cls.name);
    $("classHeading").textContent = t("class.dashboard", { name: clsName });
    $("classSub").textContent = t("class.chooseSubject");

    var list = $("subjectList");
    clear(list);

    if (!cls.subjects.length) {
      list.appendChild(buildEmptyBlock(t("class.noSubjects"), t("class.noSubjectsText")));
      showScreen("class", clsName, true);
      return;
    }

    cls.subjects.forEach(function (subject) {
      var count = Data.countSubjectQuestions(cls.id, subject.id);
      var unitCount = subject.groups.length;
      var hasContent = count > 0;
      var sName = subjectName(subject);

      var card = el("div", "subject-card");

      var top = el("div", "subject-top");
      var icon = el("span", "row-icon " + (subject.id === "maths" ? "brand" : "accent"));
      icon.appendChild(document.createTextNode(subject.id === "maths" ? "\u03A3" : "\u25CE"));
      icon.setAttribute("aria-hidden", "true");
      top.appendChild(icon);

      var body = el("span", "row-body");
      body.appendChild(el("strong", null, sName));
      var desc = subjectDesc(subject);
      if (desc) body.appendChild(el("small", null, desc));
      top.appendChild(body);
      card.appendChild(top);

      /* Counts always come from real data — never hard-coded. */
      var stats = el("div", "subject-stats");
      stats.appendChild(el("span", "tag", unitCount + " " + unitWord(subject, "plural")));
      stats.appendChild(el("span", hasContent ? "tag good" : "tag muted",
        hasContent ? questionCount(count) : t("subject.noQuestions")));
      card.appendChild(stats);

      var action = el("button", "btn " + (hasContent ? "btn-primary" : "btn-ghost"),
        hasContent ? t("subject.start") : t("subject.view", { unit: unitWord(subject, "plural") }));
      action.type = "button";
      action.setAttribute("aria-label", hasContent
        ? t("subject.startAria", { subject: sName, cls: clsName })
        : t("subject.viewAria", { subject: sName, cls: clsName }));
      action.addEventListener("click", function () {
        Router.go("subject", { classId: cls.id, subjectId: subject.id });
      });
      card.appendChild(action);

      list.appendChild(card);
    });

    showScreen("class", clsName, true);
  }

  /* ==========================================================================
     SUBJECT — chapters (Maths) / categories (GK)
     ========================================================================*/
  function renderSubject(params) {
    var cls = Data.getClass(params.classId);
    var subject = Data.getSubject(params.classId, params.subjectId);
    if (!cls || !subject) {
      devLog("Unknown subject: " + params.classId + "/" + params.subjectId);
      return showError(t("subject.notFound"), t("subject.notFoundText"));
    }

    state.classId = cls.id;
    state.subjectId = subject.id;
    Store.setLastSelection(cls.id, subject.id, undefined);

    var clsName = dt(cls.name);
    var sName = subjectName(subject);

    $("subjectHeading").textContent = sName;
    $("subjectSub").textContent = t("subject.chooseUnit", {
      cls: clsName, unit: unitWord(subject, "lower")
    });

    var list = $("groupList");
    clear(list);

    if (!subject.groups.length) {
      list.appendChild(buildEmptyBlock(
        t("subject.noUnits", { unit: unitWord(subject, "plural") }),
        t("subject.noUnitsText")));
      showScreen("subject", sName, true);
      return;
    }

    subject.groups.forEach(function (group, i) {
      var count = group.questions.length;
      var hasContent = count > 0;
      var gName = dt(group.name);

      var row = el("button", "row-card" + (hasContent ? "" : " is-locked"));
      row.type = "button";
      row.setAttribute("aria-label", hasContent
        ? t("unit.aria", { name: gName, count: questionCount(count) })
        : t("unit.ariaEmpty", { name: gName }));

      var icon = el("span", "row-icon", String(i + 1));
      icon.setAttribute("aria-hidden", "true");
      row.appendChild(icon);

      var body = el("span", "row-body");
      body.appendChild(el("strong", null, gName));
      body.appendChild(el("small", null,
        group.description ? dt(group.description) : unitWord(subject)));
      row.appendChild(body);

      var best = Store.getBestScore(cls.id, subject.id, group.id);
      if (hasContent && best !== null) {
        row.appendChild(el("span", "tag good", t("unit.best", { pct: best })));
      }
      row.appendChild(el("span", hasContent ? "tag" : "tag muted",
        hasContent ? count + " Q" : t("unit.empty")));

      row.addEventListener("click", function () {
        Router.go("setup", { classId: cls.id, subjectId: subject.id, groupId: group.id });
      });

      list.appendChild(row);
    });

    showScreen("subject", sName, true);
  }

  /* ==========================================================================
     QUIZ SETUP
     ========================================================================*/
  function renderSetup(params) {
    var cls = Data.getClass(params.classId);
    var subject = Data.getSubject(params.classId, params.subjectId);
    var group = Data.getGroup(params.classId, params.subjectId, params.groupId);

    if (!cls || !subject || !group) {
      devLog("Unknown chapter: " + [params.classId, params.subjectId, params.groupId].join("/"));
      return showError(t("quiz.unavailable"), t("quiz.unavailableText"));
    }

    state.classId = cls.id;
    state.subjectId = subject.id;
    state.groupId = group.id;
    Store.setLastSelection(cls.id, subject.id, group.id);

    var available = group.questions.length;
    var gName = dt(group.name);

    /* Empty chapter: honest empty state, never a fake quiz. */
    if (available === 0) {
      return showError(t("quiz.emptyUnit"),
        t("quiz.emptyUnitText", { name: gName, unit: unitWord(subject, "lower") }));
    }

    $("setupHeading").textContent = gName;
    $("setupSub").textContent = t("setup.sub", {
      cls: dt(cls.name),
      subject: subjectName(subject),
      count: questionCount(available)
    });

    state.setup.length = (CFG.defaultQuizLength && CFG.defaultQuizLength < available)
      ? CFG.defaultQuizLength : null;
    state.setup.shuffleQuestions = CFG.shuffleQuestions;
    state.setup.shuffleOptions = CFG.shuffleOptions;

    var chips = $("lengthOptions");
    clear(chips);

    addLengthChip(chips, t("setup.all", { n: available }), null, true, available);
    CFG.quizLengths.forEach(function (n) {
      addLengthChip(chips, String(n), n, n < available, available);
    });
    syncLengthChips();

    $("setupNote").textContent = available < CFG.quizLengths[CFG.quizLengths.length - 1]
      ? t("setup.noteLocked", { unit: unitWord(subject, "lower") })
      : t("setup.noteFree");

    $("optShuffleQ").checked = state.setup.shuffleQuestions;
    $("optShuffleO").checked = state.setup.shuffleOptions;

    var best = Store.getBestScore(cls.id, subject.id, group.id);
    var bestNote = $("bestNote");
    if (best !== null) {
      bestNote.textContent = t("setup.bestScore", { pct: best });
      bestNote.hidden = false;
    } else {
      bestNote.hidden = true;
    }

    showScreen("setup", gName, true);
  }

  function addLengthChip(container, label, value, enabled, available) {
    var chip = el("button", "chip", label);
    chip.type = "button";
    chip.disabled = !enabled;
    chip.setAttribute("aria-pressed", "false");
    chip.setAttribute("data-length", value === null ? "all" : String(value));
    if (!enabled) {
      chip.setAttribute("aria-label", t("setup.lengthAria", { label: label, n: available }));
      chip.title = t("setup.onlyAvailable", { n: available });
    }
    chip.addEventListener("click", function () {
      state.setup.length = value;
      syncLengthChips();
    });
    container.appendChild(chip);
  }

  function syncLengthChips() {
    var wanted = state.setup.length === null ? "all" : String(state.setup.length);
    var chips = $("lengthOptions").children;
    for (var i = 0; i < chips.length; i++) {
      chips[i].setAttribute("aria-pressed",
        chips[i].getAttribute("data-length") === wanted ? "true" : "false");
    }
  }

  /* ==========================================================================
     QUIZ
     ========================================================================*/
  function startQuiz() {
    var questions = Data.getQuestions(state.classId, state.subjectId, state.groupId);

    if (!questions.length) {
      devLog("startQuiz called with no questions");
      return showError(t("quiz.unavailable"), t("quiz.loadFailed"));
    }

    state.engine = new QuizEngine(questions, {
      shuffleQuestions: state.setup.shuffleQuestions,
      shuffleOptions: state.setup.shuffleOptions,
      length: state.setup.length
    });

    if (state.engine.isEmpty()) {
      devLog("Engine rejected every question — data is malformed");
      return showError(t("quiz.unavailable"), t("quiz.readFailed"));
    }

    Router.go("quiz", {});
  }

  function renderQuiz() {
    var engine = state.engine;
    if (!engine || engine.isEmpty()) {
      return showError(t("quiz.unavailable"), t("quiz.startAgain"));
    }
    var group = Data.getGroup(state.classId, state.subjectId, state.groupId);
    showScreen("quiz", group ? dt(group.name) : t("quiz.inProgress"), true);
    renderQuestion();
  }

  function renderQuestion() {
    var engine = state.engine;
    var question = engine.current();
    if (!question) {
      return showError(t("quiz.unavailable"), t("quiz.displayFailed"));
    }

    $("qCounter").textContent = t("quiz.counter", {
      n: engine.questionNumber(), total: engine.total()
    });
    $("qScore").textContent = t("quiz.correctCount", { n: engine.correctCount });
    setProgress(engine.progress());

    $("questionText").textContent = question.question;

    var feedback = $("feedback");
    feedback.hidden = true;
    feedback.className = "feedback";

    var list = $("optionList");
    clear(list);

    question.options.forEach(function (optionText, i) {
      var btn = el("button", "option");
      btn.type = "button";
      btn.setAttribute("data-option", optionText);
      btn.setAttribute("aria-pressed", "false");
      btn.setAttribute("aria-label", t("quiz.optionAria", { key: OPTION_KEYS[i], text: optionText }));

      var key = el("span", "opt-key", OPTION_KEYS[i]);
      key.setAttribute("aria-hidden", "true");
      btn.appendChild(key);
      btn.appendChild(el("span", "opt-text", optionText));

      var mark = el("span", "opt-mark", "");
      mark.setAttribute("aria-hidden", "true");
      btn.appendChild(mark);

      btn.addEventListener("click", function () { onSelectOption(optionText); });
      list.appendChild(btn);
    });

    var submit = $("btnSubmit");
    submit.hidden = false;
    submit.disabled = true;
    submit.textContent = t("quiz.submit");

    var next = $("btnNext");
    next.hidden = true;
    next.textContent = engine.hasNext() ? t("quiz.next") : t("quiz.seeResult");

    $("btnPrev").hidden = !engine.canGoPrevious();

    var card = $("questionCard");
    card.style.animation = "none";
    void card.offsetWidth;
    card.style.animation = "";
  }

  function setProgress(pct) {
    $("progressFill").style.width = pct + "%";
    $("progressBar").setAttribute("aria-valuenow", String(pct));
  }

  function onSelectOption(optionText) {
    var engine = state.engine;
    if (!engine || engine.isLocked()) return;
    if (!engine.select(optionText)) return;

    var options = $("optionList").children;
    for (var i = 0; i < options.length; i++) {
      var isThis = options[i].getAttribute("data-option") === optionText;
      options[i].classList.toggle("is-selected", isThis);
      options[i].setAttribute("aria-pressed", isThis ? "true" : "false");
    }
    $("btnSubmit").disabled = false;
  }

  /* Paints the locked / answered state. Shared by submit and by a
     mid-question language change. */
  function applyLockedView(result) {
    var engine = state.engine;
    var options = $("optionList").children;

    for (var i = 0; i < options.length; i++) {
      var btn = options[i];
      var value = btn.getAttribute("data-option");
      btn.disabled = true;
      btn.classList.remove("is-selected", "is-correct", "is-wrong", "is-muted");
      btn.lastChild.textContent = "";

      if (value === result.correctAnswer) {
        btn.classList.add("is-correct");
        btn.lastChild.textContent = "\u2713";
        btn.setAttribute("aria-label", t("quiz.correctAnswerAria", { text: value }));
      } else if (value === result.selectedAnswer) {
        btn.classList.add("is-wrong");
        btn.lastChild.textContent = "\u2715";
        btn.setAttribute("aria-label", t("quiz.wrongAnswerAria", { text: value }));
      } else {
        btn.classList.add("is-muted");
      }
    }

    var feedback = $("feedback");
    feedback.className = "feedback " + (result.isCorrect ? "is-correct" : "is-wrong");
    /* A text label — not colour alone — communicates the outcome. */
    $("feedbackTitle").textContent = result.isCorrect ? t("quiz.correctMark") : t("quiz.incorrectMark");
    $("feedbackAnswer").textContent = result.isCorrect
      ? t("quiz.yourAnswer", { answer: result.selectedAnswer })
      : t("quiz.youChose", { chosen: result.selectedAnswer, correct: result.correctAnswer });
    $("feedbackExplanation").textContent = result.explanation;
    feedback.hidden = false;

    $("qScore").textContent = t("quiz.correctCount", { n: engine.correctCount });
    setProgress(engine.progress());

    $("btnSubmit").hidden = true;
    var next = $("btnNext");
    next.hidden = false;
    next.textContent = engine.hasNext() ? t("quiz.next") : t("quiz.seeResult");
  }

  function onSubmitAnswer() {
    var engine = state.engine;
    if (!engine) return;

    /* Guard against double submission: submit() returns null once locked. */
    var result = engine.submit();
    if (!result) {
      if (!engine.hasSelection()) toast(t("quiz.selectFirst"));
      return;
    }

    applyLockedView(result);
    var next = $("btnNext");
    try { next.focus({ preventScroll: true }); } catch (e) { next.focus(); }
  }

  function onNextQuestion() {
    var engine = state.engine;
    if (!engine || !engine.isLocked()) return;
    if (engine.next()) {
      renderQuestion();
    } else {
      Router.go("result", {});
    }
  }

  function onReviewPrevious() {
    var engine = state.engine;
    if (!engine) return;
    var record = engine.previousRecord();
    if (!record) { toast(t("quiz.noPrevious")); return; }

    var verdict = record.isCorrect ? t("quiz.correct") : t("quiz.incorrect");
    $("dlgTitle").textContent = t("quiz.reviewTitle", { n: record.index + 1, verdict: verdict });
    $("dlgMsg").textContent = t("quiz.reviewBody", {
      question: record.question,
      selected: record.selectedAnswer,
      correct: record.correctAnswer,
      explanation: record.explanation
    });
    $("dlgConfirm").textContent = t("common.close");
    $("dlgCancel").hidden = true;
    dialogConfirm = null;
    lastFocused = document.activeElement;
    $("overlay").hidden = false;
    $("dlgConfirm").focus();
  }

  /* ==========================================================================
     RESULT
     ========================================================================*/
  function renderResult() {
    var engine = state.engine;
    if (!engine) {
      return showError(t("quiz.unavailable"), t("result.calcFailed"));
    }

    var r = engine.results();

    $("resPercent").textContent = r.percentage + "%";
    $("resultScore").textContent = r.correct + " / " + r.total;
    $("resCorrect").textContent = String(r.correct);
    $("resWrong").textContent = String(r.wrong);
    $("resTotal").textContent = String(r.total);

    var title, sub;
    if (r.percentage === 100)      { title = t("result.perfect");   sub = t("result.perfectSub"); }
    else if (r.percentage >= 80)   { title = t("result.excellent"); sub = t("result.excellentSub"); }
    else if (r.percentage >= 60)   { title = t("result.good");      sub = t("result.goodSub"); }
    else if (r.percentage >= CFG.passPercentage) { title = t("result.keep"); sub = t("result.keepSub"); }
    else                           { title = t("result.needs");     sub = t("result.needsSub"); }

    $("resultHeading").textContent = t("result.completedWith", { title: title });
    $("resultSub").textContent = sub;

    var ring = $("ringValue");
    var CIRC = 326.7;
    ring.style.strokeDashoffset = String(CIRC);
    ring.style.stroke = r.percentage >= 60 ? "#34c77b"
      : (r.percentage >= CFG.passPercentage ? "#f0a93b" : "#f2555a");
    global.setTimeout(function () {
      ring.style.strokeDashoffset = String(CIRC - (CIRC * r.percentage) / 100);
    }, 60);

    var isBest = Store.setBestScore(state.classId, state.subjectId, state.groupId, r.percentage);
    $("bestFlag").hidden = !isBest;

    var review = $("reviewList");
    clear(review);

    if (!r.history.length) {
      review.appendChild(buildEmptyBlock(t("result.nothingReview"), t("result.nothingReviewText")));
    }

    r.history.forEach(function (record, i) {
      var item = el("div", "review-item" + (record.isCorrect ? "" : " is-wrong"));

      var head = el("div", "review-head");
      head.appendChild(el("span", "review-badge",
        record.isCorrect ? t("quiz.correct") : t("quiz.incorrect")));
      head.appendChild(el("p", "review-q", (i + 1) + ". " + record.question));
      item.appendChild(head);

      item.appendChild(labelled(t("result.yourAnswer"), record.selectedAnswer));
      if (!record.isCorrect) item.appendChild(labelled(t("result.correctAnswer"), record.correctAnswer));
      item.appendChild(labelled(t("result.explanationLabel"), record.explanation));

      review.appendChild(item);
    });

    showScreen("result", t("result.title"), true);
  }

  /* ==========================================================================
     INFO PAGES — built as DOM nodes from translated strings
     ========================================================================*/
  var INFO_PAGES = {
    about: {
      titleKey: "about.title",
      blocks: [
        ["p", "about.p1"], ["p", "about.p2"],
        ["h3", "about.h1"], ["ul", ["about.l1a", "about.l1b"]],
        ["h3", "about.h2"], ["p", "about.p2b"],
        ["h3", "about.h3"], ["ul", ["about.l3a", "about.l3b", "about.l3c", "about.l3d", "about.l3e"]],
        ["h3", "about.h4"], ["p", "about.p4"],
        ["h3", "about.h5"], ["p", "about.p5"],
        ["h3", "about.h6"], ["p", "about.p6"]
      ]
    },
    privacy: {
      titleKey: "privacy.title",
      blocks: [
        ["p", "privacy.p1"],
        ["h3", "privacy.h1"], ["p", "privacy.p2"],
        ["h3", "privacy.h2"], ["p", "privacy.p3"],
        ["ul", ["privacy.l2a", "privacy.l2b", "privacy.l2c", "privacy.l2d"]],
        ["p", "privacy.p4"],
        ["h3", "privacy.h3"], ["p", "privacy.p5"],
        ["h3", "privacy.h4"],
        ["ul", ["privacy.l4a", "privacy.l4b", "privacy.l4c", "privacy.l4d", "privacy.l4e"]],
        ["h3", "privacy.h5"], ["p", "privacy.p6"],
        ["h3", "privacy.h6"], ["p", "privacy.p7"],
        ["h3", "privacy.h7"], ["p", "privacy.p8"],
        ["h3", "privacy.h8"], ["p", "privacy.p9"],
        ["h3", "privacy.h9"], ["p", "privacy.p10"]
      ]
    }
  };

  function renderInfo(params) {
    var page = INFO_PAGES[params.page];
    if (!page) {
      devLog("Unknown info page: " + params.page);
      return showError(t("error.pageNotFound"), t("error.pageNotFoundText"));
    }

    var title = t(page.titleKey);
    $("infoHeading").textContent = title;

    var body = $("infoBody");
    clear(body);

    page.blocks.forEach(function (block) {
      if (block[0] === "ul") {
        var ul = el("ul");
        block[1].forEach(function (key) { ul.appendChild(el("li", null, t(key))); });
        body.appendChild(ul);
      } else {
        body.appendChild(el(block[0], null, t(block[1], { version: CFG.APP_VERSION })));
      }
    });

    showScreen("info", title, true);
  }

  /* ==========================================================================
     ERROR SCREEN
     ========================================================================*/
  function showError(title, text) {
    $("errorHeading").textContent = title;
    $("errorText").textContent = text || t("error.text");
    showScreen("error", t("appbar.unavailable"), true);
  }

  /* ==========================================================================
     ROUTES
     ========================================================================*/
  Router.register("home",    { onEnter: function () { renderHome(); showScreen("home", t("app.name"), false); } });
  Router.register("class",   { onEnter: renderClass });
  Router.register("subject", { onEnter: renderSubject });
  Router.register("setup",   { onEnter: renderSetup });
  Router.register("quiz",    { onEnter: renderQuiz });
  Router.register("result",  { onEnter: renderResult });
  Router.register("info",    { onEnter: renderInfo });

  Router.beforeLeave = function (routeName, proceed) {
    if (routeName !== "quiz") return false;
    var engine = state.engine;
    if (!engine || engine.finished) return false;
    if (engine.history.length === 0 && !engine.hasSelection()) return false;

    openDialog(t("dialog.leaveTitle"), t("dialog.leaveMsg"), t("dialog.leave"), proceed);
    return true;
  };

  /* ==========================================================================
     NAVIGATION HELPERS
     ========================================================================*/
  function goHome() {
    if (Router.currentName() === "quiz") {
      var engine = state.engine;
      var dirty = engine && !engine.finished && (engine.history.length > 0 || engine.hasSelection());
      if (dirty) {
        openDialog(t("dialog.leaveTitle"), t("dialog.leaveMsg"), t("dialog.leave"), function () {
          state.engine = null;
          Router.reset("home", {});
        });
        return;
      }
    }
    state.engine = null;
    Router.reset("home", {});
  }

  function backToRoute(name, fallback) {
    if (!Router.backTo(name)) fallback();
  }

  /* ==========================================================================
     EVENT WIRING
     ========================================================================*/
  $("btnBack").addEventListener("click", function () { Router.requestBack(); });
  $("btnHome").addEventListener("click", goHome);

  $("dlgCancel").addEventListener("click", closeDialog);
  $("dlgConfirm").addEventListener("click", function () {
    var action = dialogConfirm;
    closeDialog();
    if (action) action();
  });
  $("overlay").addEventListener("click", function (e) {
    if (e.target === $("overlay")) closeDialog();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && isDialogOpen()) closeDialog();
  });

  $("optShuffleQ").addEventListener("change", function () {
    state.setup.shuffleQuestions = this.checked;
  });
  $("optShuffleO").addEventListener("change", function () {
    state.setup.shuffleOptions = this.checked;
  });
  $("btnStartQuiz").addEventListener("click", startQuiz);

  $("btnSubmit").addEventListener("click", onSubmitAnswer);
  $("btnNext").addEventListener("click", onNextQuestion);
  $("btnPrev").addEventListener("click", onReviewPrevious);

  $("btnRestart").addEventListener("click", function () {
    if (!state.engine) return goHome();
    state.engine.reset();
    Router.backTo("quiz") || Router.go("quiz", {});
    renderQuestion();
  });

  $("btnTryAgain").addEventListener("click", function () {
    if (!state.engine) return goHome();
    state.engine.build();
    Router.backTo("quiz") || Router.go("quiz", {});
    renderQuestion();
  });

  $("btnToChapter").addEventListener("click", function () {
    state.engine = null;
    backToRoute("setup", function () {
      Router.go("setup", { classId: state.classId, subjectId: state.subjectId, groupId: state.groupId });
    });
  });
  $("btnToSubject").addEventListener("click", function () {
    state.engine = null;
    backToRoute("subject", function () {
      Router.go("subject", { classId: state.classId, subjectId: state.subjectId });
    });
  });
  $("btnToClass").addEventListener("click", function () {
    state.engine = null;
    backToRoute("class", function () {
      Router.go("class", { classId: state.classId });
    });
  });
  $("btnToHome").addEventListener("click", goHome);

  $("btnErrorBack").addEventListener("click", function () {
    if (!Router.back()) Router.reset("home", {});
  });

  Array.prototype.forEach.call(document.querySelectorAll("[data-goto]"), function (node) {
    node.addEventListener("click", function () {
      var target = node.getAttribute("data-goto");
      if (target === "home") goHome();
      else Router.go("info", { page: target });
    });
  });

  /* ==========================================================================
     BOOT
     ========================================================================*/
  function boot() {
    /* 1. Language first, so the very first paint is already correct.
          Saved choice wins; otherwise the configured default. */
    var saved = Store.getLanguage();
    I18n.setLanguage(
      (saved && I18n.isSupported(saved)) ? saved : CFG.DEFAULT_LANGUAGE,
      { silent: true }
    );
    I18n.onChange(onLanguageChanged);

    /* 2. Report content problems to the developer console only. */
    var problems = Data.getProblems();
    if (problems.length) {
      devLog("Content validation found " + problems.length + " problem(s):");
      problems.forEach(function (p) { devLog("  - " + p); });
    }

    if (!Store.isAvailable()) {
      devLog("localStorage is unavailable; preferences will not persist this session.");
    }
    if (Data.countAll() === 0) {
      devLog("No questions loaded at all — check the data files.");
    }

    applyStaticLabels();
    Router.start("home", {});
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  /* Exposed strictly for the QA harness (test/run-tests.js). */
  global.QuizMaxApp = {
    state: state,
    goHome: goHome,
    showError: showError,
    changeLanguage: changeLanguage
  };
})(window);
