/* ============================================================================
   QuizMax V1 — js/storage.js
   Safe localStorage wrapper.

   Guarantees:
   - Never throws. Private mode, disabled storage, quota errors and corrupted
     JSON are all handled internally.
   - Falls back to an in-memory store so the app works identically without
     localStorage.
   - Everything is kept under the single "quizmax_v1" namespace key.
   - Never stores secrets or personal information.
   ==========================================================================*/
(function (global) {
  "use strict";

  var NS = (global.QuizMaxConfig && global.QuizMaxConfig.STORAGE_NAMESPACE) || "quizmax_v1";

  var available = false;
  var memory = {};        // fallback store, also used as the write-through cache

  /* Probe localStorage once. Any failure means we use memory only. */
  function probe() {
    try {
      var testKey = NS + "__probe";
      global.localStorage.setItem(testKey, "1");
      global.localStorage.removeItem(testKey);
      return true;
    } catch (e) {
      return false;
    }
  }

  var DEFAULTS = {
    language: null,
    lastClassId: null,
    lastSubjectId: null,
    lastGroupId: null,
    bestScores: {},        // "classId/subjectId/groupId" -> best percentage
    prefs: {}
  };

  function freshState() {
    return {
      language: null,
      lastClassId: null,
      lastSubjectId: null,
      lastGroupId: null,
      bestScores: {},
      prefs: {}
    };
  }

  /* Read + validate. Corrupted or hostile data is discarded, never thrown. */
  function load() {
    if (!available) return memory.state || (memory.state = freshState());

    var raw = null;
    try {
      raw = global.localStorage.getItem(NS);
    } catch (e) {
      return memory.state || (memory.state = freshState());
    }
    if (raw === null) return freshState();

    var parsed;
    try {
      parsed = JSON.parse(raw);
    } catch (e) {
      /* Corrupted JSON — reset rather than crash. */
      warn("Stored data was corrupted and has been reset.");
      remove();
      return freshState();
    }

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      warn("Stored data had an unexpected shape and has been reset.");
      remove();
      return freshState();
    }

    /* Rebuild field by field so unexpected/hostile keys are dropped. */
    var state = freshState();
    /* Language is only accepted if it is a code the app actually supports,
       so a tampered value can never put the UI into a broken state. */
    if (typeof parsed.language === "string" &&
        global.QuizMaxI18n && global.QuizMaxI18n.isSupported(parsed.language)) {
      state.language = parsed.language;
    }
    state.lastClassId = typeof parsed.lastClassId === "string" ? parsed.lastClassId : null;
    state.lastSubjectId = typeof parsed.lastSubjectId === "string" ? parsed.lastSubjectId : null;
    state.lastGroupId = typeof parsed.lastGroupId === "string" ? parsed.lastGroupId : null;

    if (parsed.bestScores && typeof parsed.bestScores === "object" && !Array.isArray(parsed.bestScores)) {
      Object.keys(parsed.bestScores).forEach(function (k) {
        var v = parsed.bestScores[k];
        if (typeof v === "number" && isFinite(v) && v >= 0 && v <= 100) {
          state.bestScores[k] = Math.round(v);
        }
      });
    }
    if (parsed.prefs && typeof parsed.prefs === "object" && !Array.isArray(parsed.prefs)) {
      Object.keys(parsed.prefs).forEach(function (k) {
        var v = parsed.prefs[k];
        var t = typeof v;
        if (t === "string" || t === "number" || t === "boolean") state.prefs[k] = v;
      });
    }
    return state;
  }

  function save(state) {
    memory.state = state;
    if (!available) return false;
    try {
      global.localStorage.setItem(NS, JSON.stringify(state));
      return true;
    } catch (e) {
      /* Quota exceeded or storage revoked mid-session — degrade to memory. */
      warn("Could not save preferences; continuing without saving.");
      return false;
    }
  }

  function remove() {
    try { global.localStorage.removeItem(NS); } catch (e) { /* ignore */ }
  }

  function warn(msg) {
    if (global.QuizMaxConfig && global.QuizMaxConfig.DEBUG && global.console && console.warn) {
      console.warn("[QuizMax storage] " + msg);
    }
  }

  function scoreKey(classId, subjectId, groupId) {
    return String(classId) + "/" + String(subjectId) + "/" + String(groupId);
  }

  var Storage = {
    /* Re-probes availability; called once at boot and safe to call again. */
    init: function () {
      available = probe();
      memory.state = load();
      return Storage;
    },
    isAvailable: function () { return available; },

    /* ---- language ---- */
    getLanguage: function () {
      return load().language;   // null when the user has not chosen yet
    },
    setLanguage: function (code) {
      if (!global.QuizMaxI18n || !global.QuizMaxI18n.isSupported(code)) return false;
      var s = load();
      s.language = code;
      return save(s);
    },

    getLastSelection: function () {
      var s = load();
      return {
        classId: s.lastClassId,
        subjectId: s.lastSubjectId,
        groupId: s.lastGroupId
      };
    },
    setLastSelection: function (classId, subjectId, groupId) {
      if (!global.QuizMaxConfig.rememberLastSelection) return false;
      var s = load();
      if (classId !== undefined) s.lastClassId = classId || null;
      if (subjectId !== undefined) s.lastSubjectId = subjectId || null;
      if (groupId !== undefined) s.lastGroupId = groupId || null;
      return save(s);
    },

    getBestScore: function (classId, subjectId, groupId) {
      var s = load();
      var v = s.bestScores[scoreKey(classId, subjectId, groupId)];
      return typeof v === "number" ? v : null;
    },
    /* Returns true when a new personal best was recorded. */
    setBestScore: function (classId, subjectId, groupId, percentage) {
      if (!global.QuizMaxConfig.saveBestScores) return false;
      if (typeof percentage !== "number" || !isFinite(percentage)) return false;
      var pct = Math.max(0, Math.min(100, Math.round(percentage)));
      var s = load();
      var k = scoreKey(classId, subjectId, groupId);
      var prev = s.bestScores[k];
      if (typeof prev === "number" && prev >= pct) { save(s); return false; }
      s.bestScores[k] = pct;
      save(s);
      return true;
    },

    getPref: function (key, fallback) {
      var s = load();
      return Object.prototype.hasOwnProperty.call(s.prefs, key) ? s.prefs[key] : fallback;
    },
    setPref: function (key, value) {
      var t = typeof value;
      if (t !== "string" && t !== "number" && t !== "boolean") return false;
      var s = load();
      s.prefs[key] = value;
      return save(s);
    },

    clearAll: function () {
      memory.state = freshState();
      remove();
      return true;
    },

    /* Exposed for the QA harness. */
    _defaults: DEFAULTS
  };

  global.QuizMaxStorage = Storage.init();
})(window);
