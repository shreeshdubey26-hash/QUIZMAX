/* ============================================================================
   QuizMax V1 — js/router.js
   Tiny hash-free screen router built on the History API.

   - Keeps an internal stack so "back" is always well defined.
   - Works from file:// and inside an Android WebView.
   - The hardware/browser back button is mapped to the in-app back action.
   - A route may refuse to leave (used by the "leave the quiz?" confirmation).
   ==========================================================================*/
(function (global) {
  "use strict";

  function Router() {
    this.routes = {};        // name -> { onEnter(params), onLeave() }
    this.stack = [];         // [{ name, params }]
    this.beforeLeave = null; // optional fn(fromRoute, proceed) -> bool handled
    this.onChange = null;    // optional fn(entry)
    this.started = false;
  }

  Router.prototype.register = function (name, handlers) {
    this.routes[name] = handlers || {};
    return this;
  };

  Router.prototype.current = function () {
    return this.stack.length ? this.stack[this.stack.length - 1] : null;
  };

  Router.prototype.currentName = function () {
    var c = this.current();
    return c ? c.name : null;
  };

  Router.prototype.depth = function () { return this.stack.length; };

  /* Internal: activate a route entry. */
  Router.prototype._enter = function (entry) {
    var route = this.routes[entry.name];
    if (!route) {
      if (global.console && console.error) console.error("[QuizMax router] unknown route: " + entry.name);
      return false;
    }
    if (typeof route.onEnter === "function") route.onEnter(entry.params || {});
    if (typeof this.onChange === "function") this.onChange(entry);
    return true;
  };

  Router.prototype._leaveCurrent = function () {
    var c = this.current();
    if (!c) return;
    var route = this.routes[c.name];
    if (route && typeof route.onLeave === "function") route.onLeave();
  };

  /* Push a new screen on top of the stack. */
  Router.prototype.go = function (name, params) {
    var entry = { name: name, params: params || {} };
    this._leaveCurrent();
    this.stack.push(entry);
    if (!this._enter(entry)) { this.stack.pop(); return false; }
    this._pushHistory();
    return true;
  };

  /* Replace the current screen (no new history depth). */
  Router.prototype.replace = function (name, params) {
    var entry = { name: name, params: params || {} };
    this._leaveCurrent();
    if (this.stack.length) this.stack.pop();
    this.stack.push(entry);
    return this._enter(entry);
  };

  /* Reset the stack to a single root screen (used by "Back to Home"). */
  Router.prototype.reset = function (name, params) {
    this._leaveCurrent();
    this.stack = [];
    var entry = { name: name, params: params || {} };
    this.stack.push(entry);
    return this._enter(entry);
  };

  /* Pop one screen. Returns false at the root. */
  Router.prototype.back = function () {
    if (this.stack.length <= 1) return false;
    this._leaveCurrent();
    this.stack.pop();
    var entry = this.current();
    return this._enter(entry);
  };

  /* Unwind to the nearest entry with this route name; false if not present. */
  Router.prototype.backTo = function (name) {
    var found = -1;
    for (var i = this.stack.length - 1; i >= 0; i--) {
      if (this.stack[i].name === name) { found = i; break; }
    }
    if (found === -1) return false;
    this._leaveCurrent();
    this.stack.length = found + 1;
    return this._enter(this.current());
  };

  /* Re-runs the current route's onEnter without touching the stack.
     Used when the language changes so the screen redraws in place. */
  Router.prototype.refresh = function () {
    var entry = this.current();
    if (!entry) return false;
    var route = this.routes[entry.name];
    if (!route || typeof route.onEnter !== "function") return false;
    route.onEnter(entry.params || {});
    return true;
  };

  /* Requests a back navigation, honouring beforeLeave guards. */
  Router.prototype.requestBack = function () {
    var self = this;
    if (typeof this.beforeLeave === "function") {
      var handled = this.beforeLeave(this.currentName(), function () { self.back(); });
      if (handled) return true;   // the guard took over (e.g. showed a dialog)
    }
    return this.back();
  };

  /* Keep one spare history entry so the hardware back button fires popstate
     instead of closing the app/tab. */
  Router.prototype._pushHistory = function () {
    try {
      global.history.pushState({ qm: this.stack.length }, "");
    } catch (e) { /* file:// in some WebViews — in-app back still works */ }
  };

  Router.prototype.start = function (name, params) {
    if (this.started) return this;
    this.started = true;
    var self = this;

    try { global.history.replaceState({ qm: 0 }, ""); } catch (e) { /* ignore */ }

    global.addEventListener("popstate", function () {
      /* Re-arm history so we never fall off the end of the stack. */
      self._pushHistory();
      self.requestBack();
    });

    this.reset(name, params);
    this._pushHistory();
    return this;
  };

  global.QuizMaxRouter = new Router();
})(window);
