/* ============================================================================
   QuizMax V1 — js/quiz-engine.js
   Reusable, DOM-free quiz engine.

   It receives an array of validated question objects and manages state only.
   Because answers are compared by TEXT (correctAnswer) rather than by index,
   shuffling options can never break answer validation.

   Lifecycle:
     var engine = new QuizEngine(questions, { shuffleQuestions, shuffleOptions, length });
     engine.select(optionText) -> engine.submit() -> engine.next()
   ==========================================================================*/
(function (global) {
  "use strict";

  /* Fisher-Yates on a copy. */
  function shuffled(list) {
    var arr = list.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  function QuizEngine(questions, options) {
    var opts = options || {};
    var cfg = global.QuizMaxConfig || {};

    this.options = {
      shuffleQuestions: opts.shuffleQuestions !== undefined ? !!opts.shuffleQuestions : !!cfg.shuffleQuestions,
      shuffleOptions: opts.shuffleOptions !== undefined ? !!opts.shuffleOptions : !!cfg.shuffleOptions,
      /* length === null or 0 means "all available" */
      length: (typeof opts.length === "number" && opts.length > 0) ? Math.floor(opts.length) : null
    };

    /* Keep only structurally valid questions — a malformed entry can never
       reach the UI, even if the data layer were bypassed. */
    this.source = (Array.isArray(questions) ? questions : []).filter(function (q) {
      return q && typeof q === "object" &&
        typeof q.question === "string" && q.question.length > 0 &&
        Array.isArray(q.options) && q.options.length === 4 &&
        typeof q.correctAnswer === "string" &&
        q.options.indexOf(q.correctAnswer) !== -1;
    });

    this.build();
  }

  /* Builds (or rebuilds) the question set and resets all progress. */
  QuizEngine.prototype.build = function () {
    var list = this.options.shuffleQuestions ? shuffled(this.source) : this.source.slice();

    /* Requested length is capped at what actually exists — the app never
       pretends to have more questions than the data contains. */
    if (this.options.length && this.options.length < list.length) {
      list = list.slice(0, this.options.length);
    }

    var shuffleOpts = this.options.shuffleOptions;
    this.questions = list.map(function (q) {
      return {
        id: q.id,
        question: q.question,
        options: shuffleOpts ? shuffled(q.options) : q.options.slice(),
        correctAnswer: q.correctAnswer,   // matched by text, so order is irrelevant
        explanation: q.explanation
      };
    });

    this.reset();
    return this;
  };

  QuizEngine.prototype.reset = function () {
    this.currentIndex = 0;
    this.selectedAnswer = null;   // option TEXT chosen but not yet submitted
    this.locked = false;          // true once the current answer is submitted
    this.correctCount = 0;
    this.wrongCount = 0;
    this.history = [];            // one record per submitted question
    this.finished = false;
    return this;
  };

  /* ---------------- reads ---------------- */
  QuizEngine.prototype.total = function () { return this.questions.length; };
  QuizEngine.prototype.availableCount = function () { return this.source.length; };
  QuizEngine.prototype.isEmpty = function () { return this.questions.length === 0; };
  QuizEngine.prototype.current = function () { return this.questions[this.currentIndex] || null; };
  QuizEngine.prototype.questionNumber = function () { return this.currentIndex + 1; };
  QuizEngine.prototype.hasNext = function () { return this.currentIndex < this.questions.length - 1; };
  QuizEngine.prototype.isLocked = function () { return this.locked; };

  /* Percentage of questions answered so far (drives the progress bar). */
  QuizEngine.prototype.progress = function () {
    var t = this.total();
    if (!t) return 0;
    var done = this.locked ? this.currentIndex + 1 : this.currentIndex;
    return Math.round((done / t) * 100);
  };

  /* ---------------- actions ---------------- */

  /* Select an option by its TEXT. Ignored after submission. */
  QuizEngine.prototype.select = function (optionText) {
    if (this.locked || this.finished) return false;
    var q = this.current();
    if (!q) return false;
    if (typeof optionText !== "string") return false;
    if (q.options.indexOf(optionText) === -1) return false;
    this.selectedAnswer = optionText;
    return true;
  };

  QuizEngine.prototype.hasSelection = function () { return this.selectedAnswer !== null; };

  /* Lock the answer in. Returns a result object, or null if not allowed.
     Calling submit() twice for the same question is a no-op (returns null),
     so a double tap can never score twice. */
  QuizEngine.prototype.submit = function () {
    if (this.locked || this.finished) return null;
    if (this.selectedAnswer === null) return null;
    var q = this.current();
    if (!q) return null;

    var isCorrect = this.selectedAnswer === q.correctAnswer;
    if (isCorrect) this.correctCount++; else this.wrongCount++;   // +1 / 0, no negative marking

    var record = {
      id: q.id,
      index: this.currentIndex,
      question: q.question,
      options: q.options.slice(),
      selectedAnswer: this.selectedAnswer,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      isCorrect: isCorrect
    };
    this.history.push(record);
    this.locked = true;
    return record;
  };

  /* Advance to the next question.
     Returns true if moved on, false if the quiz is now finished. */
  QuizEngine.prototype.next = function () {
    if (!this.locked) return false;
    if (this.hasNext()) {
      this.currentIndex++;
      this.selectedAnswer = null;
      this.locked = false;
      return true;
    }
    this.finished = true;
    return false;
  };

  /* Reviewing an already-answered question is safe (it cannot be re-scored),
     so backward navigation is only permitted into locked history. */
  QuizEngine.prototype.canGoPrevious = function () { return this.currentIndex > 0; };
  QuizEngine.prototype.previousRecord = function () {
    if (this.currentIndex <= 0) return null;
    return this.history[this.currentIndex - 1] || null;
  };

  /* ---------------- results ---------------- */
  QuizEngine.prototype.results = function () {
    var total = this.total();
    var correct = this.correctCount;
    var wrong = this.wrongCount;

    /* Guarded division — never NaN, never Infinity. */
    var percentage = 0;
    if (total > 0 && isFinite(correct)) {
      percentage = Math.round((correct / total) * 100);
      if (!isFinite(percentage) || percentage < 0) percentage = 0;
      if (percentage > 100) percentage = 100;
    }

    return {
      total: total,
      answered: this.history.length,
      correct: correct,
      wrong: wrong,
      percentage: percentage,
      history: this.history.slice()
    };
  };

  global.QuizEngine = QuizEngine;
})(window);
