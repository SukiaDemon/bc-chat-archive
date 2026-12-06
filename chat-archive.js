/* BC Chat Archive 0.4.0 — local-only chat history, standalone or with FUSAM. */
(() => {
  "use strict";
  const VERSION = "0.4.2";
  function getModSdk() {
    const existing = window.bcModSdk;
    if (existing != null) {
      if (existing.apiVersion !== 1 || typeof existing.registerMod !== "function") {
        throw Error("BC Chat Archive found an incompatible Mod SDK. Refresh the game before retrying.");
      }
      return existing;
    }
    // BEGIN BUNDLED MOD SDK
    /*
     * MIT License
     * 
     * Copyright (c) 2022 Jomshir98
     * 
     * Permission is hereby granted, free of charge, to any person obtaining a copy
     * of this software and associated documentation files (the "Software"), to deal
     * in the Software without restriction, including without limitation the rights
     * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
     * copies of the Software, and to permit persons to whom the Software is
     * furnished to do so, subject to the following conditions:
     * 
     * The above copyright notice and this permission notice shall be included in all
     * copies or substantial portions of the Software.
     * 
     * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
     * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
     * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
     * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
     * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
     * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
     * SOFTWARE.
     */
    // Bondage Club Mod Development Kit (1.2.0)
    // For more info see: https://github.com/Jomshir98/bondage-club-mod-sdk
    /** @type {ModSDKGlobalAPI} */
    var bcModSdk=function(){"use strict";const o="1.2.0";function e(o){alert("Mod ERROR:\n"+o);const e=new Error(o);throw console.error(e),e}const t=new TextEncoder;function n(o){return!!o&&"object"==typeof o&&!Array.isArray(o)}function r(o){const e=new Set;return o.filter((o=>!e.has(o)&&e.add(o)))}const i=new Map,a=new Set;function c(o){a.has(o)||(a.add(o),console.warn(o))}function s(o){const e=[],t=new Map,n=new Set;for(const r of f.values()){const i=r.patching.get(o.name);if(i){e.push(...i.hooks);for(const[e,a]of i.patches.entries())t.has(e)&&t.get(e)!==a&&c(`ModSDK: Mod '${r.name}' is patching function ${o.name} with same pattern that is already applied by different mod, but with different pattern:\nPattern:\n${e}\nPatch1:\n${t.get(e)||""}\nPatch2:\n${a}`),t.set(e,a),n.add(r.name)}}e.sort(((o,e)=>e.priority-o.priority));const r=function(o,e){if(0===e.size)return o;let t=o.toString().replaceAll("\r\n","\n");for(const[n,r]of e.entries())t.includes(n)||c(`ModSDK: Patching ${o.name}: Patch ${n} not applied`),t=t.replaceAll(n,r);return(0,eval)(`(${t})`)}(o.original,t);let i=function(e){var t,i;const a=null===(i=(t=m.errorReporterHooks).hookChainExit)||void 0===i?void 0:i.call(t,o.name,n),c=r.apply(this,e);return null==a||a(),c};for(let t=e.length-1;t>=0;t--){const n=e[t],r=i;i=function(e){var t,i;const a=null===(i=(t=m.errorReporterHooks).hookEnter)||void 0===i?void 0:i.call(t,o.name,n.mod),c=n.hook.apply(this,[e,o=>{if(1!==arguments.length||!Array.isArray(e))throw new Error(`Mod ${n.mod} failed to call next hook: Expected args to be array, got ${typeof o}`);return r.call(this,o)}]);return null==a||a(),c}}return{hooks:e,patches:t,patchesSources:n,enter:i,final:r}}function l(o,e=!1){let r=i.get(o);if(r)e&&(r.precomputed=s(r));else{let e=window;const a=o.split(".");for(let t=0;t<a.length-1;t++)if(e=e[a[t]],!n(e))throw new Error(`ModSDK: Function ${o} to be patched not found; ${a.slice(0,t+1).join(".")} is not object`);const c=e[a[a.length-1]];if("function"!=typeof c)throw new Error(`ModSDK: Function ${o} to be patched not found`);const l=function(o){let e=-1;for(const n of t.encode(o)){let o=255&(e^n);for(let e=0;e<8;e++)o=1&o?-306674912^o>>>1:o>>>1;e=e>>>8^o}return((-1^e)>>>0).toString(16).padStart(8,"0").toUpperCase()}(c.toString().replaceAll("\r\n","\n")),d={name:o,original:c,originalHash:l};r=Object.assign(Object.assign({},d),{precomputed:s(d),router:()=>{},context:e,contextProperty:a[a.length-1]}),r.router=function(o){return function(...e){return o.precomputed.enter.apply(this,[e])}}(r),i.set(o,r),e[r.contextProperty]=r.router}return r}function d(){for(const o of i.values())o.precomputed=s(o)}function p(){const o=new Map;for(const[e,t]of i)o.set(e,{name:e,original:t.original,originalHash:t.originalHash,sdkEntrypoint:t.router,currentEntrypoint:t.context[t.contextProperty],hookedByMods:r(t.precomputed.hooks.map((o=>o.mod))),patchedByMods:Array.from(t.precomputed.patchesSources)});return o}const f=new Map;function u(o){f.get(o.name)!==o&&e(`Failed to unload mod '${o.name}': Not registered`),f.delete(o.name),o.loaded=!1,d()}function g(o,t){o&&"object"==typeof o||e("Failed to register mod: Expected info object, got "+typeof o),"string"==typeof o.name&&o.name||e("Failed to register mod: Expected name to be non-empty string, got "+typeof o.name);let r=`'${o.name}'`;"string"==typeof o.fullName&&o.fullName||e(`Failed to register mod ${r}: Expected fullName to be non-empty string, got ${typeof o.fullName}`),r=`'${o.fullName} (${o.name})'`,"string"!=typeof o.version&&e(`Failed to register mod ${r}: Expected version to be string, got ${typeof o.version}`),o.repository||(o.repository=void 0),void 0!==o.repository&&"string"!=typeof o.repository&&e(`Failed to register mod ${r}: Expected repository to be undefined or string, got ${typeof o.version}`),null==t&&(t={}),t&&"object"==typeof t||e(`Failed to register mod ${r}: Expected options to be undefined or object, got ${typeof t}`);const i=!0===t.allowReplace,a=f.get(o.name);a&&(a.allowReplace&&i||e(`Refusing to load mod ${r}: it is already loaded and doesn't allow being replaced.\nWas the mod loaded multiple times?`),u(a));const c=o=>{let e=g.patching.get(o.name);return e||(e={hooks:[],patches:new Map},g.patching.set(o.name,e)),e},s=(o,t)=>(...n)=>{var i,a;const c=null===(a=(i=m.errorReporterHooks).apiEndpointEnter)||void 0===a?void 0:a.call(i,o,g.name);g.loaded||e(`Mod ${r} attempted to call SDK function after being unloaded`);const s=t(...n);return null==c||c(),s},p={unload:s("unload",(()=>u(g))),hookFunction:s("hookFunction",((o,t,n)=>{"string"==typeof o&&o||e(`Mod ${r} failed to patch a function: Expected function name string, got ${typeof o}`);const i=l(o),a=c(i);"number"!=typeof t&&e(`Mod ${r} failed to hook function '${o}': Expected priority number, got ${typeof t}`),"function"!=typeof n&&e(`Mod ${r} failed to hook function '${o}': Expected hook function, got ${typeof n}`);const s={mod:g.name,priority:t,hook:n};return a.hooks.push(s),d(),()=>{const o=a.hooks.indexOf(s);o>=0&&(a.hooks.splice(o,1),d())}})),patchFunction:s("patchFunction",((o,t)=>{"string"==typeof o&&o||e(`Mod ${r} failed to patch a function: Expected function name string, got ${typeof o}`);const i=l(o),a=c(i);n(t)||e(`Mod ${r} failed to patch function '${o}': Expected patches object, got ${typeof t}`);for(const[n,i]of Object.entries(t))"string"==typeof i?a.patches.set(n,i):null===i?a.patches.delete(n):e(`Mod ${r} failed to patch function '${o}': Invalid format of patch '${n}'`);d()})),removePatches:s("removePatches",(o=>{"string"==typeof o&&o||e(`Mod ${r} failed to patch a function: Expected function name string, got ${typeof o}`);const t=l(o);c(t).patches.clear(),d()})),callOriginal:s("callOriginal",((o,t,n)=>{"string"==typeof o&&o||e(`Mod ${r} failed to call a function: Expected function name string, got ${typeof o}`);const i=l(o);return Array.isArray(t)||e(`Mod ${r} failed to call a function: Expected args array, got ${typeof t}`),i.original.apply(null!=n?n:globalThis,t)})),getOriginalHash:s("getOriginalHash",(o=>{"string"==typeof o&&o||e(`Mod ${r} failed to get hash: Expected function name string, got ${typeof o}`);return l(o).originalHash}))},g={name:o.name,fullName:o.fullName,version:o.version,repository:o.repository,allowReplace:i,api:p,loaded:!0,patching:new Map};return f.set(o.name,g),Object.freeze(p)}function h(){const o=[];for(const e of f.values())o.push({name:e.name,fullName:e.fullName,version:e.version,repository:e.repository});return o}let m;const y=void 0===window.bcModSdk?window.bcModSdk=function(){const e={version:o,apiVersion:1,registerMod:g,getModsInfo:h,getPatchingInfo:p,errorReporterHooks:Object.seal({apiEndpointEnter:null,hookEnter:null,hookChainExit:null})};return m=e,Object.freeze(e)}():(n(window.bcModSdk)||e("Failed to init Mod SDK: Name already in use"),1!==window.bcModSdk.apiVersion&&e(`Failed to init Mod SDK: Different version already loaded ('1.2.0' vs '${window.bcModSdk.version}')`),window.bcModSdk.version!==o&&alert(`Mod SDK warning: Loading different but compatible versions ('1.2.0' vs '${window.bcModSdk.version}')\nOne of mods you are using is using an old version of SDK. It will work for now but please inform author to update`),window.bcModSdk);return"undefined"!=typeof exports&&(Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=y),y}();
    // END BUNDLED MOD SDK
    return bcModSdk;
  }
  function icon(name) {
    const paths = {
      download: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
      clock: "M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0",
      archive: "M3 3h18v5H3zM5 8v13h14V8M9 12h6",
      select: "M9 11l3 3 8-9M20 13v7H4V4h11",
      clear: "M4 4l16 16M20 4 4 20",
      file: "M14 2H5v20h14V7zM14 2v5h5M8 12h8M8 16h6",
      search: "M21 21l-5-5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
      calendar: "M4 5h16v16H4zM8 2v6M16 2v6M4 10h16M8 14h2M14 14h2M8 18h2",
      rooms: "M3 11l9-8 9 8M5 10v11h14V10M10 21v-7h4v7",
      refresh: "M20 7V2m0 5h-5M4 17v5m0-5h5M4 10a8 8 0 0 1 14-5l2 2M20 14a8 8 0 0 1-14 5l-2-2",
      pause: "M7 4h3v16H7zM14 4h3v16h-3z",
      play: "M7 3v18l14-9z",
      shield: "M12 2l9 4v6c0 6-9 10-9 10S3 18 3 12V6zM8 12l3 3 5-6",
      save: "M3 3h15l3 3v15H3zM7 3v6h10V3M7 21v-8h10v8",
      trash: "M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7",
      settings: "M4 7h16M4 17h16M8 4v6M16 14v6",
      older: "M5 14l7-7 7 7M5 20l7-7 7 7",
      info: "M12 10v7M12 7h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0",
      code: "M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"
    };
    return `<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="${paths[name] || paths.file}"></path></svg>`;
  }
  function setControlLabel(element, text, symbol) {
    const template = document.createElement("template"); template.innerHTML = icon(symbol);
    const label = document.createElement("span"); label.className = "control-text"; label.textContent = text;
    element.replaceChildren(template.content, label);
  }
  const PERSISTENCE_PROMPT_KEY = "bc-chat-archive-persistence-prompt-v1";
  const LOCAL_NOTICE_KEY = "bc-chat-archive-local-notice-v1";
  const ARCHIVE_CHAT_CSS = `
    #TextAreaChatLog .ChatMessage{display:flow-root}
    #TextAreaChatLog .chat-room-metadata{display:block!important}
    #TextAreaChatLog .archive-message-date{display:block;font-size:max(10px,0.5em);line-height:1.3;font-weight:normal;font-style:normal;font-variant-numeric:tabular-nums;opacity:0.78;margin-block:1px 2px;white-space:nowrap}
  `;
  const DB_NAME = "bc-chat-archive-v1";
  const STYLE_KEYS = ["color", "background-color", "font-weight", "font-style", "text-decoration-line", "text-transform"];
  const SKIP = ".chat-room-metadata,.chat-room-message-popup,.ReplyButton,.chat-room-no-copy,[role=tooltip],script,style,iframe,img,video,audio,svg,canvas,input,textarea,select";
  const previousReady = window.BCChatArchiveReady;
  const ready = (async () => {
    if (previousReady) await previousReady.catch(() => {});
    const previous = window.BCChatArchive;
    if (previous?.unload) await previous.unload();
    if (typeof ChatRoomAppendChat !== "function") {
      throw Error("Load the game before BC Chat Archive, then run the loader again.");
    }
    const modSdk = getModSdk();
    const db = await openDatabase();
    let stopped = false, paused = false, visit = null, timer = null, saving = null, retryTimer = null;
    let pending = [], seen = new WeakSet(), generation = 0, pageCursor = null, hasMore = false;
    const captureQueue = new Map();
    let visits = [], currentRows = [], sdk, host, root, statusText = "Ready. Stored only in this browser.";
    const runtimeStartedAt = Number.isFinite(performance.timeOrigin) ? performance.timeOrigin : Date.now(), profileButtons = new Set();
    let viewAccount = null, returnFocus = null, loadingOlder = false;
    let exportInProgress = false, exportCancelled = false, selectionAccount = null;
    let downloadMode = false;
    const selectedRooms = new Set();
    let appearanceCapturedAt = 0, appearanceAccount = null;
    const chatLog = () => root.querySelector("#TextAreaChatLog");
    const recentStart = () => Math.min(new Date().setHours(0,0,0,0), runtimeStartedAt);
    const account = () => Number.isSafeInteger(window.Player?.MemberNumber) ? window.Player.MemberNumber : null;
    const configKey = () => `bc-chat-archive-settings-${account()}`;
    function config() {
      try { return { retention: 0, ...JSON.parse(localStorage.getItem(configKey()) || "{}") }; }
      catch { return { retention: 0 }; }
    }
    const request = req => new Promise((resolve, reject) => {
      req.onsuccess = () => resolve(req.result); req.onerror = () => reject(req.error);
    });
    const done = tx => new Promise((resolve, reject) => {
      tx.oncomplete = resolve; tx.onabort = () => reject(tx.error || Error("Storage transaction aborted"));
      tx.onerror = () => {}; // onabort reports the transaction failure.
    });
    function setStatus(text) { statusText = text; if (root) root.querySelector("#status").textContent = text; }
    function report(error) { console.error("[BC Chat Archive]", error); setStatus(`Archive error: ${error.message}. ${pending.length} unsaved messages remain queued. If storage is full, free space and retry saving before closing.`); }
    const uuid = () => crypto.randomUUID();
    function ensureVisit() {
      const room = window.ChatRoomData;
      const owner = account();
      if (!room?.Name || owner === null) return null;
      const space = String(room.Space || window.ChatRoomSpace || "");
      if (!visit || visit.account !== owner || visit.room !== room.Name || visit.space !== space) {
        visit = { id: uuid(), account: owner, room: room.Name, space, startedAt: Date.now(), lastAt: Date.now(), endedAt: null };
      }
      return visit;
    }
    function scheduleFlush() {
      if (!timer && !stopped) timer = setTimeout(() => { timer = null; void flush().catch(report); }, 400);
    }
    function capture(element, session) {
      if (stopped || paused || !(element instanceof HTMLElement) || seen.has(element)
        || element.parentElement?.id !== "TextAreaChatLog"
        // WCE replaces this optimistic send preview with the server-confirmed message.
        || element.classList.contains("bce-pending")
        || !element.classList.contains("ChatMessage") || element.classList.contains("chat-room-sep")) return;
      if (!session) return;
      seen.add(element);
      const tokens = snapshot(element);
      const text = tokens.map(token => token.br ? "\n" : token.text).join("");
      if (!text.trim()) return;
      const now = Date.now(); session.lastAt = now;
      const type = [...element.classList].find(name => /^ChatMessage(Chat|Whisper|Emote|Action|Activity|ServerMessage|LocalMessage)$/.test(name))?.slice(11) || "Other";
      pending.push({ visit: { ...session }, message: { account: session.account, visitId: session.id,
        room: session.room, ts: now, displayTime: String(element.dataset.time || ""),
        sender: String(element.dataset.sender || ""), target: String(element.dataset.target || ""),
        type, text, search: text.toLocaleLowerCase(), tokens,
        classes: [...element.classList].filter(name => /^ChatMessage\w*$/.test(name)),
        labelColor: getComputedStyle(element).getPropertyValue("--label-color") } });
      rememberAppearance(false);
      scheduleFlush();
    }
    function drainCaptures() {
      for (const [element, session] of captureQueue) {
        captureQueue.delete(element);
        try { capture(element, session); } catch (error) { report(error); }
      }
    }
    async function flush() {
      drainCaptures();
      clearTimeout(timer); timer = null;
      if (saving) { await saving; if (pending.length) return flush(); return; }
      if (!pending.length) return;
      const batch = pending.splice(0, 1000);
      saving = (async () => {
        const tx = db.transaction(["messages", "visits"], "readwrite");
        const complete = done(tx);
        const sessions = new Map();
        for (const item of batch) { tx.objectStore("messages").add(item.message); sessions.set(item.visit.id, item.visit); }
        for (const session of sessions.values()) tx.objectStore("visits").put(session);
        await complete;
      })();
      try { await saving; }
      catch (error) { pending.unshift(...batch); throw error; }
      finally { saving = null; }
      if (pending.length) return flush();
      setStatus(`Saved locally · ${new Date().toLocaleTimeString()}`);
    }
    function endVisit() {
      if (!visit) return Promise.resolve();
      visit.endedAt = Date.now();
      // Queue a visit update even if no message was received since the last flush.
      const session = { ...visit }; visit = null;
      return flush().then(async () => {
        const tx = db.transaction("visits", "readwrite"); const complete = done(tx);
        tx.objectStore("visits").put(session); await complete;
      });
    }
    function hook(name, callback) {
      if (typeof window[name] === "function") sdk.hookFunction(name, -10000, callback);
    }
    sdk = modSdk.registerMod({ name: "BCChatArchive", fullName: "BC Chat Archive", version: VERSION });
    hook("ChatRoomAppendChat", (args, next) => {
      const result = next(args);
      try {
        if (!stopped && !paused && args[0]?.parentElement?.id === "TextAreaChatLog") {
          const session = ensureVisit();
          if (session) {
            // Wait for outer addon hooks to finish changing the displayed message.
            captureQueue.set(args[0], session);
            if (captureQueue.size === 1) queueMicrotask(drainCaptures);
          }
        }
      } catch (error) { report(error); }
      return result;
    });
    hook("ChatRoomLeave", (args, next) => { void endVisit().catch(report); return next(args); });
    function profileButton(id) {
      for (const old of profileButtons) if (!old.isConnected) profileButtons.delete(old);
      const button = typeof InformationSheetMenuButton === "function"
        ? InformationSheetMenuButton(id, openArchive, "Icons/Chat.png", "Chat Archive")
        : Object.assign(document.createElement("button"), { id, textContent: "Chat Archive", onclick: openArchive });
      button.setAttribute("aria-label", "Chat Archive"); profileButtons.add(button); return button;
    }
    hook("InformationSheetMenuButtons", (args, next) => {
      const buttons = next(args);
      if (args[0]?.IsPlayer?.()) buttons.push(profileButton("bc-chat-archive-profile"));
      return buttons;
    });
    function attachProfileButton() {
      if (!window.InformationSheetSelection?.IsPlayer?.()) return;
      for (const id of ["information-sheet-screen", "online-profile-screen"]) {
        const screen = document.getElementById(id);
        if (!screen || screen.querySelector("[data-chat-archive-entry]")) continue;
        // Locate the actual game menubar through its existing exit control.
        const exit = screen.querySelector(id === "information-sheet-screen" ? "#information-sheet-exit" : "#online-profile-cancel-button");
        const menu = exit?.parentElement;
        if (menu && !menu.querySelector("#bc-chat-archive-profile")) {
          const button = profileButton(`bc-chat-archive-${id}`); button.dataset.chatArchiveEntry = "true"; menu.append(button);
        }
      }
    }
    for (const name of ["InformationSheetLoad", "OnlineProfileLoad"]) hook(name, (args, next) => {
      const result = next(args);
      if (result?.then) void result.then(() => { if (!stopped) attachProfileButton(); }).catch(error => console.warn("[BC Chat Archive] Profile menu:", error));
      else attachProfileButton();
      return result;
    });
    hook("ChatRoomRefreshChatSettings", (args, next) => {
      const result = next(args); if (root) syncChatAppearance(); return result;
    });
    // Do not await or alter the game's async sync function. The room data is available
    // when the first rendered message arrives; leave resets visits even for same-room rejoins.
    const onPageHide = () => { void flush().catch(report); };
    const onVisibility = () => { if (document.visibilityState === "hidden") void flush().catch(report); };
    window.addEventListener("pagehide", onPageHide);
    document.addEventListener("visibilitychange", onVisibility);

    async function listVisits() {
      if (account() === null) return [];
      const tx = db.transaction("visits", "readonly"); const complete = done(tx);
      const rows = await request(tx.objectStore("visits").index("account").getAll(account()));
      await complete; return rows.sort((a,b) => b.lastAt - a.lastAt);
    }
    function readChunk(filters, before, limit = 500) {
      return new Promise((resolve, reject) => {
        const tx = db.transaction("messages", "readonly");
        const index = tx.objectStore("messages").index(filters.visitId ? "visitTime" : filters.room ? "roomTime" : "accountTime");
        const prefix = filters.visitId ? [filters.visitId] : filters.room ? [filters.account, filters.room] : [filters.account];
        const lower = [...prefix, filters.from || 0, 0];
        const upper = before ? [...prefix, before.ts, before.id]
          : [...prefix, filters.to || Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER];
        if (before && before.ts < (filters.from || 0)) { resolve([]); return; }
        const range = IDBKeyRange.bound(lower, upper, false, before != null);
        const rows = [];
        const req = index.openCursor(range, "prev");
        req.onsuccess = () => {
          const cursor = req.result;
          if (cursor && rows.length < limit) { rows.push(cursor.value); cursor.continue(); }
        };
        tx.oncomplete = () => resolve(rows);
        tx.onabort = () => reject(tx.error || Error("Read failed"));
      });
    }
    async function query(filters, before = null, limit = 100, cancelled = () => false) {
      const rows = []; let scanned = before;
      while (!cancelled()) {
        const chunk = await readChunk(filters, scanned);
        if (!chunk.length) return { rows, next: null };
        for (const row of chunk) {
          if (row.account !== filters.account) continue;
          if ((!filters.from || row.ts >= filters.from) && (!filters.to || row.ts <= filters.to)
            && (!filters.text || row.search.includes(filters.text))) {
            if (rows.length === limit) { const last = rows[rows.length - 1]; return { rows, next: { ts: last.ts, id: last.id } }; }
            rows.push(row);
          }
        }
        const last = chunk[chunk.length - 1]; scanned = { ts: last.ts, id: last.id };
        if (chunk.length < 500) return { rows, next: null };
        await new Promise(resolve => setTimeout(resolve, 0));
      }
      return { rows: [], next: null };
    }
    function filters() {
      const date = id => root.querySelector(id).value;
      const from = date("#from"), to = date("#to");
      const selected = root.querySelector("#visit").value;
      const start = from ? new Date(`${from}T00:00:00`).getTime() : null;
      const session = visits.find(v => v.id === selected && v.account === account());
      const room = selected.startsWith("room:") && visits.some(v => v.room === selected.slice(5) && v.account === account()) ? selected.slice(5) : session?.room;
      const text = root.querySelector("#search").value.trim().toLocaleLowerCase();
      return { account: account(), visitId: session?.id || null, room: room || null, text,
        // Text search covers the entire selected room, including unloaded older
        // days. Explicit date filters and a specifically selected visit still apply.
        from: !text && root.querySelector("#historyRange").value === "recent" ? Math.max(start || 0, recentStart()) : start,
        to: to ? new Date(`${to}T23:59:59.999`).getTime() : null };
    }
    async function search(append = false) {
      const token = ++generation;
      const f = filters();
      if (!f.room) { showRoomPicker(); return; }
      setDownloadMode(false);
      root.querySelector("#searchRow").hidden = false;
      root.querySelector("#find").hidden = false;
      await flush();
      if (account() === null) { setStatus("Log in to view this account's archive."); return; }
      if (f.from && f.to && f.from > f.to) { setStatus("The start date must be before the end date."); return; }
      setStatus(f.text ? "Searching all saved messages in the selected room…" : "Loading selected room…");
      const result = await query(f, append ? pageCursor : null, 100, () => token !== generation || stopped);
      if (token !== generation || stopped) return;
      pageCursor = result.next; hasMore = pageCursor !== null;
      syncChatAppearance();
      const log = chatLog(), previousHeight = log.scrollHeight, previousTop = log.scrollTop;
      if (!append) { log.replaceChildren(); currentRows = []; }
      currentRows.push(...result.rows);
      const fragment = document.createDocumentFragment();
      for (const row of [...result.rows].reverse()) renderNativeMessage(row, fragment);
      if (append) { log.prepend(fragment); log.scrollTop = previousTop + log.scrollHeight - previousHeight; }
      else { log.append(fragment); log.scrollTop = log.scrollHeight; }
      root.querySelector("#roomPicker").hidden = true; log.hidden = false;
      updateExportControls();
      root.querySelector("#deleteVisit").disabled = exportInProgress || !f.room;
      setControlLabel(root.querySelector("#deleteVisit"), f.visitId ? "Delete selected visit" : "Delete selected room", "trash");
      root.querySelector("#deleteVisit").title = f.visitId ? "Delete this visit's saved messages." : "Delete all saved visits and messages for this room.";
      root.querySelector("#deleteVisitHint").textContent = "Room deletion removes all its saved visits and messages, regardless of search or date filters.";
      root.querySelector("#deleteVisitHint").hidden = Boolean(f.visitId);
      root.querySelector("#more").hidden = !hasMore;
      root.querySelector("#empty").hidden = currentRows.length > 0;
      setStatus(`${currentRows.length} messages loaded · scroll up for older messages. Stored only in this browser.`);
    }
    function renderNativeMessage(row, parent) {
      const message = document.createElement("div");
      message.className = (row.classes?.length ? row.classes : ["ChatMessage", `ChatMessage${row.type}`]).join(" ");
      message.dataset.sender = row.sender; message.dataset.time = row.displayTime;
      message.title = `${new Date(row.ts).toLocaleString()} · ${row.room}`;
      if (row.labelColor) message.style.setProperty("--label-color", row.labelColor);
      const metadata = document.createElement("span"); metadata.className = "chat-room-metadata";
      const received = new Date(row.ts), date = document.createElement("time");
      date.className = "archive-message-date"; date.dateTime = received.toISOString();
      date.textContent = `${received.getFullYear()}-${String(received.getMonth()+1).padStart(2,"0")}-${String(received.getDate()).padStart(2,"0")}`;
      date.title = received.toLocaleString(undefined, { timeZoneName: "short" });
      const time = document.createElement("span"); time.className = "chat-room-time";
      time.textContent = row.displayTime || new Date(row.ts).toLocaleTimeString();
      time.title = new Date(row.ts).toLocaleString();
      const sender = document.createElement("span"); sender.className = "chat-room-sender"; sender.textContent = row.sender ? `#${row.sender}` : "";
      metadata.append(date, time, sender); message.append(metadata);
      for (const token of row.tokens) {
        if (token.br) { message.append(document.createElement("br")); continue; }
        const span = document.createElement("span"); span.textContent = token.text;
        if (token.roles) {
          span.className = token.roles.join(" ");
          if (token.labelColor) span.style.setProperty("--label-color", token.labelColor);
          applyStyle(span, token.inlineStyle);
        } else applyStyle(span, token.style); // Original 0.1.0 archives remain readable.
        message.append(span);
      }
      parent.append(message);
    }
    function rememberAppearance(force = true) {
      if (!force && appearanceAccount === account() && Date.now() - appearanceCapturedAt < 1000) return;
      const live = document.getElementById("TextAreaChatLog");
      if (!live || account() === null) return;
      appearanceCapturedAt = Date.now(); appearanceAccount = account();
      const css = getComputedStyle(live);
      const appearance = { fontFamily: css.fontFamily, fontSize: css.fontSize, lineHeight: css.lineHeight,
        fontSetting: window.Player?.ChatSettings?.FontSize, variables: {} };
      for (const key of css) if (key.startsWith("--")) appearance.variables[key] = css.getPropertyValue(key);
      try { localStorage.setItem(`${configKey()}-appearance`, JSON.stringify(appearance)); } catch { /* Optional display cache. */ }
    }
    function syncChatAppearance() {
      const log = chatLog(); if (!log) return;
      rememberAppearance();
      let appearance = {};
      try { appearance = JSON.parse(localStorage.getItem(`${configKey()}-appearance`) || "{}"); } catch { /* Use defaults. */ }
      for (const attr of [...log.attributes]) if (attr.name.startsWith("data-")) log.removeAttribute(attr.name);
      for (const [key, value] of Object.entries(window.Player?.ChatSettings || {})) log.setAttribute(`data-${key.toLowerCase()}`, String(value).toLowerCase());
      for (const [key, value] of Object.entries(appearance.variables || {})) log.style.setProperty(key, value);
      log.style.fontFamily = appearance.fontFamily || getComputedStyle(document.body).fontFamily;
      const factors = { Small: 0.7, Medium: 0.9, Large: 1.1 };
      const factor = factors[window.Player?.ChatSettings?.FontSize] || 0.9;
      const oldFactor = factors[appearance.fontSetting] || 0.9;
      log.style.fontSize = appearance.fontSize ? `${parseFloat(appearance.fontSize) * factor / oldFactor}px` : `${20 * factor}px`;
      log.style.lineHeight = "normal";
      const collect = rules => [...rules].map(rule => {
        if (rule.selectorText) return /TextAreaChatLog|ChatMessage|\.scroll-box|chat-room-(?:message|metadata|time|sender)/.test(rule.selectorText) ? rule.cssText : "";
        if (rule.cssRules && (rule.type === CSSRule.MEDIA_RULE || rule.type === CSSRule.SUPPORTS_RULE)) {
          const nested = collect(rule.cssRules); return nested ? `${rule.cssText.slice(0,rule.cssText.indexOf("{"))}{${nested}}` : "";
        }
        return "";
      }).join("\n");
      const rules = [];
      for (const sheet of document.styleSheets) { try { rules.push(collect(sheet.cssRules)); } catch { /* Cross-origin styles cannot be read. */ } }
      root.querySelector("#gameChatStyle").textContent = rules.join("\n") + ARCHIVE_CHAT_CSS;
    }
    function htmlExportStart() {
      syncChatAppearance();
      const doc = document.implementation.createHTMLDocument("Chat Archive");
      const charset = doc.createElement("meta"); charset.setAttribute("charset", "utf-8"); doc.head.prepend(charset);
      const viewport = doc.createElement("meta"); viewport.name = "viewport"; viewport.content = "width=device-width, initial-scale=1"; doc.head.append(viewport);
      const policy = doc.createElement("meta"); policy.httpEquiv = "Content-Security-Policy";
      policy.content = "default-src 'none'; style-src 'unsafe-inline'"; doc.head.append(policy);
      const style = doc.createElement("style");
      // The export is self-contained. Never let a stylesheet's literal closing
      // tag become HTML when serialized, even if an addon supplied the rule.
      style.textContent = (root.querySelector("#gameChatStyle").textContent + `
        body{max-width:1100px;margin:0 auto;padding:16px;box-sizing:border-box}
        #TextAreaChatLog{position:static!important;height:auto!important;min-height:0!important;max-height:none!important;width:100%!important;overflow:visible!important;margin:0!important}
      `).replace(/<\/style/gi, "\\3c /style");
      doc.head.append(style);
      const computed = getComputedStyle(chatLog());
      doc.body.style.backgroundColor = computed.backgroundColor;
      doc.body.style.color = computed.color; doc.body.style.fontFamily = computed.fontFamily;
      const log = chatLog().cloneNode(false); log.removeAttribute("hidden");
      log.style.removeProperty("height"); log.style.removeProperty("max-height");
      doc.body.append(log);
      const html = "<!doctype html>" + doc.documentElement.outerHTML;
      const end = html.lastIndexOf("</div>");
      return { start: html.slice(0, end), end: html.slice(end) };
    }
    function showRoomPicker() {
      generation++; currentRows = []; pageCursor = null; hasMore = false;
      chatLog().replaceChildren(); chatLog().hidden = true;
      root.querySelector("#roomPicker").hidden = false;
      root.querySelector("#more").hidden = true; root.querySelector("#empty").hidden = true;
      updateExportControls();
      root.querySelector("#deleteVisit").disabled = true;
      setControlLabel(root.querySelector("#deleteVisit"), "Delete selected room", "trash");
      root.querySelector("#deleteVisit").title = "Choose a room or visit to enable deletion.";
      root.querySelector("#deleteVisitHint").textContent = "Choose a room or visit to enable deletion.";
      root.querySelector("#deleteVisitHint").hidden = false;
      root.querySelector("#searchRow").hidden = true; root.querySelector("#find").hidden = true;
      root.querySelector("#search").value = "";
      setStatus("Choose a room to read its saved chat.");
    }
    async function refresh(reset = false) {
      await flush(); visits = await listVisits();
      if (selectionAccount !== account()) { selectedRooms.clear(); downloadMode = false; selectionAccount = account(); }
      const savedRooms = new Set(visits.map(v => v.room));
      for (const room of selectedRooms) if (!savedRooms.has(room)) selectedRooms.delete(room);
      const select = root.querySelector("#visit"), selected = select.value;
      const available = root.querySelector("#historyRange").value === "recent" ? visits.filter(v => v.lastAt >= recentStart()) : visits;
      select.replaceChildren(new Option("Choose a room…", ""));
      const rooms = [...new Set(available.map(v => v.room))];
      for (const room of rooms) select.add(new Option(room, `room:${room}`));
      for (const session of available) select.add(new Option(`${session.room} · ${new Date(session.startedAt).toLocaleString()}`, session.id));
      select.value = !reset && [...select.options].some(o => o.value === selected) ? selected : "";
      const cards = root.querySelector("#roomCards"); cards.replaceChildren();
      for (const room of rooms) {
        const sessions = available.filter(v => v.room === room), button = document.createElement("button");
        const tile = document.createElement("div"); tile.className = "room-tile";
        const label = document.createElement("label"); label.className = "room-select"; label.hidden = !downloadMode;
        const checkbox = document.createElement("input"); checkbox.type = "checkbox"; checkbox.value = room;
        checkbox.checked = selectedRooms.has(room); checkbox.setAttribute("aria-label", `Select ${room} for download`);
        checkbox.onchange = () => {
          if (!downloadMode || exportInProgress) { checkbox.checked = selectedRooms.has(room); return; }
          checkbox.checked ? selectedRooms.add(room) : selectedRooms.delete(room); updateExportControls();
        };
        label.append(checkbox, "Select for download");
        button.className = "room-card"; button.value = room;
        const name = document.createElement("strong"); setControlLabel(name, room, "rooms");
        const detail = document.createElement("small"); detail.textContent = `${sessions.length} visit${sessions.length === 1 ? "" : "s"} · ${new Date(sessions[0].lastAt).toLocaleString()}`;
        button.append(name, detail); button.onclick = () => {
          if (downloadMode) { if (!exportInProgress) checkbox.click(); return; }
          select.value = `room:${room}`; run(() => search());
        };
        tile.append(label, button); cards.append(tile);
      }
      root.querySelector("#noRooms").hidden = rooms.length > 0;
      root.querySelector("#retention").value = String([30,90].includes(config().retention) ? config().retention : 0);
      syncChatAppearance(); await storageInfo(); if (select.value) await search(); else showRoomPicker();
      updateExportControls();
    }
    function openArchive() {
      setDownloadMode(false);
      returnFocus = document.activeElement;
      root.querySelector("#panel").hidden = false;
      if (viewAccount !== account()) { root.querySelector("#search").value = ""; viewAccount = account(); }
      root.querySelector("#visit").value = "";
      root.querySelector("#from").value = ""; root.querySelector("#to").value = "";
      root.querySelector("#historyRange").value = "recent";
      run(() => refresh(true));
    }
    async function storageInfo() {
      const tx = db.transaction("messages", "readonly"); const complete = done(tx);
      const count = account() === null ? 0 : await request(tx.objectStore("messages").index("account").count(account()));
      await complete;
      let text = `${count.toLocaleString()} saved messages for this account.`;
      try {
        const estimate = await navigator.storage?.estimate();
        if (estimate?.usage != null) text += ` Site storage: ${(estimate.usage / 1048576).toFixed(1)} MB (includes game and other addons).`;
      } catch { /* Storage estimates are optional. */ }
      root.querySelector("#storage").textContent = text;
    }
    function exportRow(row) { const { search: _, ...safe } = row; return safe; }
    function setDownloadMode(enabled) {
      downloadMode = enabled;
      if (!enabled) {
        selectedRooms.clear();
        if (root) root.querySelectorAll(".room-select input").forEach(input => input.checked = false);
      }
      updateExportControls();
    }
    function updateExportControls() {
      if (!root) return;
      root.querySelector("#matchingExport").hidden = !filters().room;
      root.querySelector("#roomPicker").dataset.selectionMode = String(downloadMode);
      root.querySelector("#bulkDownloads").hidden = !downloadMode;
      root.querySelector("#enterDownloadMode").hidden = downloadMode;
      root.querySelector("#leaveDownloadMode").hidden = !downloadMode;
      root.querySelector("#leaveDownloadMode").disabled = exportInProgress;
      root.querySelector("#selectionBadge").hidden = !downloadMode;
      root.querySelector("#selectionHint").hidden = !downloadMode;
      setControlLabel(root.querySelector("#roomPickerTitle"), downloadMode ? "Select room logs" : "Choose a room", downloadMode ? "select" : "rooms");
      root.querySelectorAll(".room-select").forEach(label => label.hidden = !downloadMode);
      root.querySelectorAll(".room-card").forEach(button => {
        button.setAttribute("aria-label", `${downloadMode ? "Select" : "Open"} ${button.value}`);
        if (downloadMode) button.setAttribute("aria-pressed", String(selectedRooms.has(button.value)));
        else button.removeAttribute("aria-pressed");
      });
      root.querySelectorAll(".export").forEach(button => button.disabled = exportInProgress || !filters().room);
      root.querySelector("#downloadSelectedLabel").textContent = `Download selected (${selectedRooms.size})`;
      root.querySelector("#downloadSelected").disabled = exportInProgress || !selectedRooms.size;
      for (const id of ["downloadSession", "downloadAll", "selectVisible", "clearSelection", "bulkFormat"]) root.querySelector(`#${id}`).disabled = exportInProgress || account() === null;
      root.querySelectorAll(".room-select input").forEach(input => input.disabled = exportInProgress || !downloadMode);
      root.querySelector("#cancelExport").hidden = !exportInProgress;
      root.querySelector("#deleteVisit").disabled = exportInProgress || !filters().room;
      root.querySelector("#deleteAll").disabled = exportInProgress;
    }
    function checkExport(owner) {
      if (exportCancelled || stopped || account() !== owner) {
        const error = Error("Export cancelled."); error.name = "AbortError"; throw error;
      }
    }
    async function exportHistory(format, suppliedFilters = null, bundled = false) {
      if (!bundled && exportInProgress) return;
      if (!bundled) { exportInProgress = true; exportCancelled = false; updateExportControls(); }
      try {
        const f = suppliedFilters || filters();
        if (f.account === null) throw Error("Log in before exporting.");
        if (!f.room) throw Error("Choose a room before exporting.");
        await flush(); checkExport(f.account);
        const chunks = [], htmlPages = [], sessions = new Map((await listVisits()).map(v => [v.id,v])), exportedVisits = new Set();
        const htmlShell = format === "html" ? htmlExportStart() : null;
        if (htmlShell) chunks.push(htmlShell.start);
        if (format === "json") chunks.push(JSON.stringify({ format: "BCChatArchive", version: 1, exportedAt: new Date().toISOString(), account: f.account }).slice(0,-1) + ',"messages":[');
        let before = null, count = 0;
        do {
          checkExport(f.account);
          const result = await query(f, before, 500, () => exportCancelled || stopped || account() !== f.account);
          const htmlPage = format === "html" ? document.createElement("div") : null;
          if (htmlPage) for (const row of [...result.rows].reverse()) renderNativeMessage(row, htmlPage);
          for (const row of result.rows) {
            exportedVisits.add(row.visitId);
            if (format === "json") chunks.push((count ? "," : "") + JSON.stringify(exportRow(row)));
            else if (format === "txt") chunks.push(`[${new Date(row.ts).toISOString()}] [${row.room}] [${row.type}] ${row.text}\n`);
            count++;
          }
          if (htmlPage) htmlPages.push(htmlPage.innerHTML);
          before = result.next; setStatus(`Preparing ${format.toUpperCase()} export · ${f.room}: ${count} messages…`);
          await new Promise(resolve => setTimeout(resolve, 0));
        } while (before && !stopped);
        checkExport(f.account);
        if (htmlShell) { for (let i = htmlPages.length - 1; i >= 0; i--) chunks.push(htmlPages[i]); chunks.push(htmlShell.end); }
        if (format === "json") chunks.push('],"visits":' + JSON.stringify([...exportedVisits].map(id => sessions.get(id)).filter(Boolean)) + '}');
        const type = { html: "text/html", json: "application/json", txt: "text/plain" }[format];
        const blob = new Blob(chunks, { type: `${type};charset=utf-8` });
        if (bundled) return { blob, count };
        download(blob, `chat-archive-${new Date().toISOString().slice(0,10)}.${format}`);
        setStatus(`Exported ${count} messages as ${format.toUpperCase()}.`);
        return blob;
      } finally { if (!bundled) { exportInProgress = false; updateExportControls(); } }
    }
    async function exportRooms(scope) {
      if (exportInProgress) return;
      const owner = account(); if (owner === null) throw Error("Log in before exporting.");
      exportInProgress = true; exportCancelled = false; updateExportControls();
      try {
        await flush(); checkExport(owner);
        const snapshotTime = Date.now(), allVisits = await listVisits();
        const roomNames = [...new Set(allVisits.filter(v => scope !== "session" || v.lastAt >= runtimeStartedAt).map(v => v.room))]
          .filter(room => scope !== "selected" || selectedRooms.has(room));
        if (!roomNames.length) { setStatus("No recorded rooms match this download."); return; }
        const format = root.querySelector("#bulkFormat").value;
        const zip = new LocalZip(), usedNames = new Set();
        let total = 0, files = 0;
        for (const room of roomNames) {
          checkExport(owner);
          const result = await exportHistory(format, { account: owner, room, visitId: null, text: "",
            from: scope === "session" ? runtimeStartedAt : null, to: snapshotTime }, true);
          if (!result.count) continue;
          let stem = room.normalize("NFC").replace(/[<>:"/\\|?*\x00-\x1f]/g, "_").replace(/[. ]+$/g, "").slice(0,100) || "room";
          if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(stem)) stem = "_" + stem;
          let name = `${stem}.${format}`, suffix = 2;
          while (usedNames.has(name.toLocaleLowerCase())) name = `${stem} (${suffix++}).${format}`;
          usedNames.add(name.toLocaleLowerCase());
          setStatus(`Packing room ${++files} of ${roomNames.length}: ${room}`);
          await zip.add(name, result.blob, () => checkExport(owner)); total += result.count;
          await new Promise(resolve => setTimeout(resolve, 0));
        }
        checkExport(owner);
        if (!files) { setStatus("No saved messages match this download."); return; }
        download(zip.finish(), `chat-archive-${scope}-${new Date().toISOString().slice(0,10)}.zip`);
        setStatus(`Downloaded ${files} rooms · ${total} messages · ${format.toUpperCase()} files in one ZIP. Keep this file as your local backup.`);
      } finally { exportInProgress = false; updateExportControls(); }
    }
    async function removeHistory(all = false, cutoff = null, selection = filters()) {
      const owner = account(); if (owner === null) return;
      // Permit freeing old storage even when the pending batch hit the quota.
      try { await flush(); } catch (error) { report(error); }
      if (account() !== owner) throw Error("Account changed. Select the history again before deleting.");
      const sessionId = all ? null : selection.visitId;
      const room = all || sessionId ? null : selection.room;
      if (!all && !sessionId && !room) throw Error("Choose a room or visit before deleting.");
      const tx = db.transaction(["messages","visits"], "readwrite"); const complete = done(tx);
      const req = tx.objectStore("messages").index("account").openCursor(IDBKeyRange.only(owner));
      req.onsuccess = () => { const c = req.result; if (!c) return;
        if ((!sessionId || c.value.visitId === sessionId) && (!room || c.value.room === room) && (cutoff === null || c.value.ts < cutoff)) c.delete(); c.continue(); };
      const vreq = tx.objectStore("visits").index("account").openCursor(IDBKeyRange.only(owner));
      vreq.onsuccess = () => { const c = vreq.result; if (!c) return;
        if ((!sessionId || c.value.id === sessionId) && (!room || c.value.room === room) && (cutoff === null || c.value.lastAt < cutoff)) c.delete(); c.continue(); };
      await complete;
      // Explicit deletion also removes unsaved entries matching the selection.
      pending = pending.filter(item => item.message.account !== owner
        || (sessionId && item.message.visitId !== sessionId)
        || (room && item.message.room !== room)
        || (cutoff !== null && item.message.ts >= cutoff));
      if (visit?.account === owner && (!sessionId || visit.id === sessionId) && (!room || visit.room === room) && cutoff === null) visit = null;
    }
    async function retention() {
      if (exportInProgress) return;
      const days = config().retention;
      if ([30,90].includes(days)) await removeHistory(true, Date.now() - days * 86400000);
    }
    function run(action) { void Promise.resolve().then(action).catch(error => error.name === "AbortError" ? setStatus("Export cancelled. No file was downloaded.") : report(error)); }
    function rememberPersistenceChoice(choice) {
      // Persistence applies to the whole game origin, so this is deliberately
      // independent of account-specific retention settings.
      window.BCChatArchivePersistenceAsked = true;
      try { localStorage.setItem(PERSISTENCE_PROMPT_KEY, JSON.stringify({ choice, askedAt: Date.now() })); }
      catch { /* The in-memory marker still prevents repeated addon-load prompts. */ }
    }
    async function requestPersistentStorage() {
      if (typeof navigator.storage?.persist !== "function") {
        setStatus("This browser does not support persistent storage requests. Recording still works; export important history for backups."); return;
      }
      try {
        const granted = await navigator.storage.persist();
        if (!stopped) setStatus(granted ? "Persistent storage granted. Export is still recommended for backups." : "Persistent storage was not granted by this browser. Recording still works; you can request it again in storage settings.");
      } catch (error) {
        if (!stopped) setStatus(`Persistent storage could not be requested: ${error.message}. Recording still works; you can retry in storage settings.`);
      }
    }
    async function offerPersistentStorage() {
      let asked = window.BCChatArchivePersistenceAsked === true;
      try { asked ||= localStorage.getItem(PERSISTENCE_PROMPT_KEY) !== null; } catch { /* Use the session marker. */ }
      let informed = window.BCChatArchiveLocalNoticeShown === true;
      try { informed ||= localStorage.getItem(LOCAL_NOTICE_KEY) !== null; } catch { /* Use the session marker. */ }
      if (asked && informed) return;
      let alreadyPersistent = false;
      try { alreadyPersistent = await navigator.storage?.persisted?.() || false; } catch { /* Still offer the choice if checking fails. */ }
      if (stopped) return;
      if (alreadyPersistent && !asked) { rememberPersistenceChoice("already-granted"); asked = true; }
      if (!asked) rememberPersistenceChoice("shown");
      root.querySelector("#storageAllow").hidden = asked;
      root.querySelector("#storagePermissionText").hidden = asked;
      setControlLabel(root.querySelector("#storageNotNow"), asked ? "Got it" : "Not now", asked ? "select" : "clear");
      root.querySelector("#storagePromptHint").textContent = asked
        ? "This notice is shown once. Keep downloaded copies of any history you do not want to lose."
        : "You will only be asked once. If you choose Not now, you can still use Request persistent storage in the archive's storage settings.";
      window.BCChatArchiveLocalNoticeShown = true;
      try { localStorage.setItem(LOCAL_NOTICE_KEY, String(Date.now())); } catch { /* The session marker still avoids repeat prompts. */ }
      root.querySelector("#storagePrompt").showModal();
    }
    function mount() {
      host = document.createElement("div"); host.id = "bc-chat-archive";
      host.style.cssText = "position:relative;z-index:2147483646";
      root = host.attachShadow({ mode: "open" });
      root.innerHTML = `<style>
        :host{font:14px system-ui;color:#eee}*{box-sizing:border-box}button,input,select{font:inherit}
        button,select,input{background:#282830;color:#eee;border:1px solid #555561;border-radius:6px;padding:8px}button{cursor:pointer}button:disabled{opacity:.5;cursor:default}button:not(:disabled):hover{background:#383842}
        [hidden]{display:none!important}h2{margin:0;font-size:22px}small{color:#b4b4c0}label{display:grid;gap:5px}input{min-width:0}select{max-width:100%}
        #panel{position:fixed;inset:5vh 5vw;background:#18181e;border:1px solid #555561;border-radius:12px;box-shadow:0 12px 50px #000b;padding:20px;display:flex;flex-direction:column;gap:14px}
        header,.actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap}header h2{flex:1}.filters{display:grid;grid-template-columns:2fr 2fr 1fr 1fr auto;gap:10px;align-items:end}
        #TextAreaChatLog{position:relative!important;overflow:auto!important;flex:1!important;min-height:80px!important;max-height:none!important;height:0!important;width:100%!important;margin:0!important;border:1px solid #555561;pointer-events:auto!important}
        #roomPicker{overflow:auto;flex:1;min-height:80px}#roomPicker h3{margin:8px 0 16px}#roomCards{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}.room-card{text-align:left;padding:16px;display:grid;gap:8px}.room-card small{line-height:1.5}
        .room-tile{border:1px solid #555561;border-radius:8px;overflow:hidden}.room-tile:has(input:checked){border-color:#a6c4ff;background:#26334a}.room-card{width:100%;border:0;border-radius:0;background:transparent}.room-select{display:flex;gap:8px;align-items:center;padding:12px 16px 0;cursor:pointer;font-size:12px;color:#b4b4c0}.room-select input{accent-color:#a6c4ff}
        #bulkDownloads{padding:12px;border:1px solid #44444f;border-radius:8px;margin-bottom:16px}#bulkDownloads .actions{margin-bottom:10px}#bulkDownloads label{display:flex;align-items:center;gap:8px}#bulkDownloads small{line-height:1.5}
        .ui-icon{width:17px;height:17px;flex:none;pointer-events:none}button:not(.room-card){display:inline-flex;align-items:center;justify-content:center;gap:7px}
        #panel header button,.field-label,#roomPickerTitle,#panel h2,#storagePrompt h2,.room-card strong{display:inline-flex;align-items:center;gap:7px}#panel h2 .ui-icon,#storagePrompt h2 .ui-icon{width:21px;height:21px}.control-text{pointer-events:none}.field-label .ui-icon{width:15px;height:15px;color:#b4b4c0}summary .ui-icon{vertical-align:middle;margin-right:6px}
        .room-tile{transition:background-color .16s ease,border-color .16s ease}.room-tile:hover,.room-tile:focus-within{background:#303541;border-color:#94b3df}.room-tile:has(input:checked):hover,.room-tile:has(input:checked):focus-within{background:#344963}.room-card:not(:disabled):hover{background:transparent}
        .picker-heading{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:8px 0 16px}.picker-heading h3{margin:0!important;flex:1}.selection-badge{font-size:12px;border:1px solid #759bd4;border-radius:20px;padding:4px 10px;color:#c5daff;background:#26334a}
        #selectionHint{margin:-4px 0 16px;color:#b8cfff}#roomPicker[data-selection-mode="true"] .room-tile{border-color:#6485b6;animation:selection-entry .28s ease-out both}#roomPicker[data-selection-mode="true"] .room-card{cursor:pointer}#roomPicker[data-selection-mode="true"] .room-select{animation:check-entry .22s ease-out both}
        #roomPicker[data-selection-mode="true"] .selection-badge{animation:selection-glow .8s ease-out 2}
        @keyframes selection-entry{from{transform:translateY(6px) scale(.98);opacity:.6}to{transform:translateY(0) scale(1);opacity:1}}
        @keyframes check-entry{from{transform:translateX(-8px);opacity:0}to{transform:translateX(0);opacity:1}}
        @keyframes selection-glow{50%{box-shadow:0 0 0 5px #7aa4e326}}
        @media(prefers-reduced-motion:reduce){#roomPicker[data-selection-mode="true"] .room-tile,#roomPicker[data-selection-mode="true"] .room-select,#roomPicker[data-selection-mode="true"] .selection-badge{animation:none}}
        #status{min-height:20px}details{max-height:30vh;overflow:auto}summary{cursor:pointer}details .actions{margin:12px 0}.danger{color:#ffb6b6}#empty{text-align:center;padding:20px;color:#aaa}
        .storage-actions{align-items:flex-end}
        @media(max-width:850px){.filters{grid-template-columns:1fr 1fr}#panel{inset:12px;padding:12px}.filters label:first-child{grid-column:1/-1}}
        #storagePrompt{background:#18181e;color:#eee;border:1px solid #555561;border-radius:12px;padding:24px;width:min(460px,calc(100vw - 32px));max-height:calc(100vh - 32px);overflow:auto;font:14px/1.5 system-ui;box-shadow:0 12px 50px #000b}
        #storagePrompt::backdrop{background:#0009}#storagePrompt h2{font-size:20px}#storagePrompt p{margin:14px 0}#storagePrompt .actions{justify-content:flex-end;margin-top:20px}
      </style><style id="gameChatStyle"></style>
      <dialog id="storagePrompt" aria-labelledby="storagePromptTitle" aria-describedby="storagePromptText">
        <h2 id="storagePromptTitle">Your chat is saved only in this browser</h2>
        <p id="storagePromptText">Chat Archive stores messages ONLY in this browser profile on this device. Nothing is uploaded or synced. Your history will NOT appear on another PC, another browser, or another browser profile.</p>
        <p>In private / incognito mode, saved chat is temporary and is normally removed when all private windows are closed. Before closing, download any chat you want to keep as HTML, JSON or TXT. A ZIP download can contain several room logs.</p>
        <p id="storagePermissionText">Request persistent storage to help protect local data from automatic cleanup when disk space is low. This does not prevent manual deletion or make private / incognito history permanent.</p>
        <small id="storagePromptHint">Keep downloaded copies of any history you do not want to lose.</small>
        <div class="actions"><button id="storageNotNow" autofocus>Not now</button><button id="storageAllow">Request protection</button></div>
      </dialog>
      <section id="panel" hidden role="dialog" aria-label="Local chat archive">
        <header><h2>Chat Archive</h2><small>Local only · v${VERSION}</small><button id="pause">Pause recording</button><button id="close" aria-label="Close archive">Close</button></header>
        <div class="filters"><label>Room / visit<select id="visit"><option value="">Choose a room…</option></select></label><label id="searchRow" hidden>Search this room<input id="search" type="search" placeholder="All saved messages in this room" title="Search includes messages not yet loaded. Explicit date and visit filters still apply."></label><label>From<input id="from" type="date"></label><label>To<input id="to" type="date"></label><button id="find" hidden>Search</button></div>
        <label>Browse<select id="historyRange"><option value="recent">Today / this session</option><option value="all">All saved history</option></select></label>
        <div id="roomPicker"><div class="picker-heading"><h3 id="roomPickerTitle">Choose a room</h3><span id="selectionBadge" class="selection-badge" hidden>Download selection mode</span><button id="enterDownloadMode">${icon("download")}Download logs</button><button id="leaveDownloadMode" hidden>${icon("clear")}Exit download mode</button></div>
          <small id="selectionHint" hidden>Click room cards to select them for download. Use Exit download mode to return to reading rooms.</small>
          <div id="bulkDownloads" hidden><div class="actions"><label>${icon("file")}Download format<select id="bulkFormat"><option value="html">HTML</option><option value="json">JSON</option><option value="txt">TXT</option></select></label><button id="downloadSelected" disabled>${icon("download")}<span id="downloadSelectedLabel">Download selected (0)</span></button></div>
          <div class="actions"><button id="downloadSession">${icon("clock")}Download this session</button><button id="downloadAll">${icon("archive")}Download all rooms</button><button id="selectVisible">${icon("select")}Select visible rooms</button><button id="clearSelection">${icon("clear")}Clear selection</button></div>
          <small>Each download is one ZIP with a separate file per room. Selected / all rooms include their full saved history. This session includes only messages recorded since this game page was opened. Only this account's logs are included.</small></div>
          <div id="roomCards"></div><p id="noRooms">No recorded rooms today. Select All saved history to browse older rooms.</p></div>
        <div id="TextAreaChatLog" class="scroll-box" role="log" hidden></div><p id="empty" hidden>No matching messages.</p>
        <div class="actions"><button id="rooms">Rooms</button><button id="more" hidden>Load 100 older messages</button><button id="refresh">Refresh</button><span id="matchingExport" class="actions" hidden><span>Export matching history:</span><button class="export" data-format="html">HTML</button><button class="export" data-format="json">JSON</button><button class="export" data-format="txt">TXT</button></span></div>
        <div class="actions"><small id="status" role="status"></small><button id="cancelExport" hidden>Cancel download</button></div>
        <details><summary>Storage and history settings</summary><p id="storage"></p><small>History belongs to this game address, browser profile and account. Clearing site data removes it. Export for a backup. Only messages recorded while this addon runs are included.</small>
          <div class="actions storage-actions"><label>Keep history<select id="retention"><option value="0">Forever</option><option value="30">30 days</option><option value="90">90 days</option></select></label><button id="persist">Request persistent storage</button><button id="retry">Retry saving</button></div>
          <div class="actions"><button id="deleteVisit" class="danger" disabled aria-describedby="deleteVisitHint" title="Choose a room or visit to enable deletion.">Delete selected room</button><button id="deleteAll" class="danger">Delete all history for this account</button></div>
          <small id="deleteVisitHint">Choose a room or visit to enable deletion.</small>
        </details>
      </section>`;
      decorateMenu();
      const panel = root.querySelector("#panel");
      root.querySelector("#enterDownloadMode").onclick = () => { setDownloadMode(true); root.querySelector("#leaveDownloadMode").focus(); };
      root.querySelector("#leaveDownloadMode").onclick = () => { setDownloadMode(false); root.querySelector("#enterDownloadMode").focus(); };
      const storagePrompt = root.querySelector("#storagePrompt");
      root.querySelector("#storageNotNow").onclick = () => { if (!root.querySelector("#storageAllow").hidden) rememberPersistenceChoice("declined"); storagePrompt.close(); };
      root.querySelector("#storageAllow").onclick = () => {
        rememberPersistenceChoice("accepted"); storagePrompt.close();
        void requestPersistentStorage(); // Called directly from the user's click.
      };
      storagePrompt.addEventListener("cancel", () => { if (!root.querySelector("#storageAllow").hidden) rememberPersistenceChoice("declined"); });
      root.querySelector("#selectVisible").onclick = () => { root.querySelectorAll(".room-select input").forEach(input => { input.checked = true; selectedRooms.add(input.value); }); updateExportControls(); };
      root.querySelector("#clearSelection").onclick = () => { selectedRooms.clear(); root.querySelectorAll(".room-select input").forEach(input => input.checked = false); updateExportControls(); };
      for (const [id, scope] of [["downloadSelected","selected"],["downloadSession","session"],["downloadAll","all"]]) root.querySelector(`#${id}`).onclick = () => run(() => exportRooms(scope));
      root.querySelector("#cancelExport").onclick = () => { exportCancelled = true; setStatus("Cancelling download…"); };
      root.querySelector("#close").onclick = () => { panel.hidden = true; generation++; setDownloadMode(false); if (returnFocus?.isConnected) returnFocus.focus(); };
      root.querySelector("#rooms").onclick = () => { root.querySelector("#visit").value = ""; run(() => refresh(true)); };
      root.querySelector("#historyRange").onchange = () => run(() => refresh(true));
      root.querySelector("#pause").onclick = () => { paused = !paused; setControlLabel(root.querySelector("#pause"), paused ? "Resume recording" : "Pause recording", paused ? "play" : "pause"); setStatus(paused ? "Recording paused. Existing history is preserved." : "Recording resumed."); };
      root.querySelector("#find").onclick = () => run(() => search());
      root.querySelector("#search").onkeydown = event => { if (event.key === "Enter") run(() => search()); };
      root.querySelector("#visit").onchange = () => { root.querySelector("#search").value = ""; run(() => search()); };
      for (const id of ["from","to"]) root.querySelector(`#${id}`).onchange = () => run(() => search());
      root.querySelector("#more").onclick = () => run(() => search(true));
      chatLog().addEventListener("scroll", () => {
        if (chatLog().scrollTop < 50 && hasMore && !loadingOlder) {
          loadingOlder = true; void search(true).catch(report).finally(() => { loadingOlder = false; });
        }
      });
      root.querySelector("#refresh").onclick = () => run(() => refresh());
      root.querySelectorAll(".export").forEach(button => button.onclick = () => run(() => exportHistory(button.dataset.format)));
      root.querySelector("#retry").onclick = () => run(flush);
      root.querySelector("#persist").onclick = () => { rememberPersistenceChoice("accepted"); void requestPersistentStorage(); };
      root.querySelector("#retention").onchange = event => {
        const select = event.target, days = Number(select.value);
        run(async () => {
        if (days && !confirm(`Permanently remove this account's messages older than ${days} days, now and on future addon loads?`)) { select.value = String(config().retention); return; }
        localStorage.setItem(configKey(), JSON.stringify({ retention: days })); await retention(); await refresh();
        });
      };
      root.querySelector("#deleteVisit").onclick = () => run(async () => {
        const selected = filters();
        if (!selected.room) { setStatus("Choose a room or visit before deleting."); return; }
        const question = selected.visitId ? `Permanently delete the selected visit to "${selected.room}" from this browser?`
          : `Permanently delete ALL saved visits and messages for "${selected.room}" from this browser? This includes all dates, not just the current search results.`;
        if (confirm(question)) { await removeHistory(false, null, selected); await refresh(); }
      });
      root.querySelector("#deleteAll").onclick = () => run(async () => {
        if (confirm("Permanently delete all archived chat for this account from this browser?")) { await removeHistory(true); await refresh(); }
      });
      root.addEventListener("keydown", event => { event.stopPropagation(); if (event.key === "Escape") root.querySelector("#close").click(); });
      document.body.append(host); setStatus(statusText);
    }
    function decorateMenu() {
      const buttons = { pause: "pause", close: "clear", find: "search", rooms: "rooms", more: "older", refresh: "refresh",
        cancelExport: "clear", persist: "shield", retry: "save", deleteVisit: "trash", deleteAll: "trash",
        storageNotNow: "clear", storageAllow: "shield" };
      for (const [id, symbol] of Object.entries(buttons)) {
        const button = root.querySelector(`#${id}`); setControlLabel(button, button.textContent, symbol);
      }
      root.querySelectorAll(".export").forEach(button => setControlLabel(button, button.textContent, button.dataset.format === "txt" ? "file" : "code"));
      for (const [id, symbol] of [["visit","rooms"],["search","search"],["from","calendar"],["to","calendar"],["historyRange","archive"],["retention","clock"]]) {
        const field = root.querySelector(`#${id}`), label = field.closest("label"), heading = document.createElement("span");
        heading.className = "field-label";
        const template = document.createElement("template"); template.innerHTML = icon(symbol); heading.append(template.content);
        while (label.firstChild && label.firstChild !== field) heading.append(label.firstChild);
        label.insertBefore(heading, field);
      }
      const summary = root.querySelector("details > summary");
      setControlLabel(summary, summary.textContent, "settings");
      const heading = root.querySelector("#panel h2"); setControlLabel(heading, heading.textContent, "archive");
      const notice = root.querySelector("#storagePrompt h2"); setControlLabel(notice, notice.textContent, "info");
    }
    mount();
    attachProfileButton();
    // Existing DOM may contain previous rooms. Start with new messages only so
    // old lines are never assigned to the room currently being visited.
    await retention().catch(report);
    retryTimer = setInterval(() => { if (pending.length) void flush().catch(report); }, 5000);
    const cleanupTimer = setInterval(() => { void retention().catch(report); }, 3600000);
    const api = Object.freeze({ version: VERSION, ready: true, flush,
      open: openArchive,
      getStatus: () => ({ pending: pending.length, paused, account: account(), database: DB_NAME }),
      async unload() {
        // Flush before removing hooks; a failed flush leaves the working instance available for retry.
        await flush(); stopped = true; generation++; clearTimeout(timer); clearInterval(retryTimer); clearInterval(cleanupTimer);
        sdk.unload(); window.removeEventListener("pagehide", onPageHide); document.removeEventListener("visibilitychange", onVisibility);
        await endVisit(); for (const button of profileButtons) button.remove();
        host.remove(); db.close(); if (window.BCChatArchive === api) delete window.BCChatArchive;
      }
    });
    window.BCChatArchive = api;
    void offerPersistentStorage().catch(error => { console.warn("[BC Chat Archive] Storage introduction:", error); });
    console.info(`[BC Chat Archive] ${VERSION} ready. History stays in IndexedDB; no network requests.`);
    return api;
  })();
  window.BCChatArchiveReady = ready;
  ready.catch(error => { console.error("[BC Chat Archive] Could not start:", error); });

  function openDatabase() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 2);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (db.objectStoreNames.contains("messages")) {
          req.transaction.objectStore("messages").createIndex("roomTime", ["account", "room", "ts", "id"]);
          return;
        }
        const messages = db.createObjectStore("messages", { keyPath: "id", autoIncrement: true });
        messages.createIndex("account", "account");
        messages.createIndex("accountId", ["account", "id"]);
        messages.createIndex("visitId", ["visitId", "id"]);
        messages.createIndex("accountTime", ["account", "ts", "id"]);
        messages.createIndex("visitTime", ["visitId", "ts", "id"]);
        messages.createIndex("roomTime", ["account", "room", "ts", "id"]);
        const visits = db.createObjectStore("visits", { keyPath: "id" }); visits.createIndex("account", "account");
      };
      req.onsuccess = () => { req.result.onversionchange = () => req.result.close(); resolve(req.result); };
      req.onerror = () => reject(req.error);
      req.onblocked = () => console.warn("[BC Chat Archive] Close other archive tabs to finish opening storage.");
    });
  }
  function snapshot(element) {
    const tokens = [];
    function walk(node) {
      if (node.nodeType === Node.TEXT_NODE) {
        if (!node.textContent) return;
        const parent = node.parentElement;
        const computed = getComputedStyle(parent);
        const style = Object.fromEntries(STYLE_KEYS.map(key => [key, computed.getPropertyValue(key)]));
        const roles = new Set(), inlineStyle = {};
        for (let ancestor = parent; ancestor && ancestor !== element; ancestor = ancestor.parentElement) {
          for (const name of ancestor.classList) if (["ChatMessageName","chat-room-message-content","chat-room-message-original","chat-room-message-reply"].includes(name)) roles.add(name);
          for (const key of STYLE_KEYS) if (ancestor.style.getPropertyValue(key) && inlineStyle[key] == null) inlineStyle[key] = ancestor.style.getPropertyValue(key);
          if (["B","STRONG"].includes(ancestor.tagName) && inlineStyle["font-weight"] == null) inlineStyle["font-weight"] = "bold";
          if (["I","EM"].includes(ancestor.tagName) && inlineStyle["font-style"] == null) inlineStyle["font-style"] = "italic";
        }
        tokens.push({ text: node.textContent, style, roles: [...roles], inlineStyle,
          labelColor: computed.getPropertyValue("--label-color") }); return;
      }
      if (!(node instanceof HTMLElement) || node.matches(SKIP)) return;
      if (node.tagName === "BUTTON" && !node.classList.contains("ChatMessageName") && !node.classList.contains("chat-room-message-reply")) return;
      const computed = getComputedStyle(node), display = computed.display;
      if (node !== element && display === "none") return;
      if (computed.visibility === "hidden" || computed.visibility === "collapse" || computed.opacity === "0") return;
      if (node.tagName === "BR") { tokens.push({ br: true }); return; }
      const tokenCount = tokens.length;
      for (const child of node.childNodes) walk(child);
      if (tokens.length > tokenCount && node !== element && ["DIV","P","LI","PRE"].includes(node.tagName)) tokens.push({ br: true });
    }
    walk(element); return tokens;
  }
  function applyStyle(element, style) {
    // Only text presentation is copied. No URLs, HTML, handlers or remote media
    // are stored/replayed, even in a downloaded HTML archive.
    for (const key of STYLE_KEYS) if (typeof style?.[key] === "string") element.style.setProperty(key, style[key]);
  }
  class LocalZip {
    constructor() { this.parts = []; this.entries = []; this.offset = 0; }
    async add(name, blob, check) {
      // ZIP STORE keeps generation local, dependency-free and inexpensive. It
      // packages files without compression; processing yields between CRC blocks.
      if (this.entries.length >= 65535) throw Error("Too many rooms for one ZIP. Download smaller selections.");
      const filename = new TextEncoder().encode(name);
      if (blob.size > 0xffffffff || this.offset + blob.size + filename.length + 30 > 0xffffffff) throw Error("ZIP exceeds 4 GB. Download fewer rooms at a time.");
      let crc = 0xffffffff;
      for (let offset = 0; offset < blob.size; offset += 262144) {
        check(); const bytes = new Uint8Array(await blob.slice(offset, offset + 262144).arrayBuffer());
        for (const byte of bytes) crc = (crc >>> 8) ^ LocalZip.table[(crc ^ byte) & 255];
        await new Promise(resolve => setTimeout(resolve, 0));
      }
      crc = (crc ^ 0xffffffff) >>> 0; check();
      const now = new Date(), year = Math.min(2107, Math.max(1980, now.getFullYear()));
      const time = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
      const date = ((year - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
      const header = new Uint8Array(30), view = new DataView(header.buffer);
      view.setUint32(0, 0x04034b50, true); view.setUint16(4, 20, true); view.setUint16(6, 0x0800, true);
      view.setUint16(10, time, true); view.setUint16(12, date, true); view.setUint32(14, crc, true);
      view.setUint32(18, blob.size, true); view.setUint32(22, blob.size, true); view.setUint16(26, filename.length, true);
      this.entries.push({ filename, size: blob.size, crc, time, date, offset: this.offset });
      this.parts.push(header, filename, blob); this.offset += 30 + filename.length + blob.size;
    }
    finish() {
      const directory = [], start = this.offset;
      for (const entry of this.entries) {
        const header = new Uint8Array(46), view = new DataView(header.buffer);
        view.setUint32(0, 0x02014b50, true); view.setUint16(4, 20, true); view.setUint16(6, 20, true); view.setUint16(8, 0x0800, true);
        view.setUint16(12, entry.time, true); view.setUint16(14, entry.date, true); view.setUint32(16, entry.crc, true);
        view.setUint32(20, entry.size, true); view.setUint32(24, entry.size, true); view.setUint16(28, entry.filename.length, true); view.setUint32(42, entry.offset, true);
        directory.push(header, entry.filename); this.offset += 46 + entry.filename.length;
      }
      if (this.offset > 0xffffffff) throw Error("ZIP exceeds 4 GB. Download fewer rooms at a time.");
      const end = new Uint8Array(22), view = new DataView(end.buffer);
      view.setUint32(0, 0x06054b50, true); view.setUint16(8, this.entries.length, true); view.setUint16(10, this.entries.length, true);
      view.setUint32(12, this.offset - start, true); view.setUint32(16, start, true);
      return new Blob([...this.parts, ...directory, end], { type: "application/zip" });
    }
    static table = Uint32Array.from({ length: 256 }, (_, value) => {
      for (let i = 0; i < 8; i++) value = (value & 1) ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
      return value >>> 0;
    });
  }
  function download(blob, filename) {
    const url = URL.createObjectURL(blob), anchor = document.createElement("a");
    anchor.href = url; anchor.download = filename; anchor.click(); setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
})();
