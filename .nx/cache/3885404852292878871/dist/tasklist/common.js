(self["webpackChunktasklist"] = self["webpackChunktasklist"] || []).push([["common"],{

/***/ 3720
/*!*******************************************************!*\
  !*** ./tasklist/src/app/remote-entry/entry.routes.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   remoteRoutes: () => (/* binding */ remoteRoutes)
/* harmony export */ });
/* harmony import */ var _entry__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./entry */ 4142);

const remoteRoutes = [{
  path: '',
  component: _entry__WEBPACK_IMPORTED_MODULE_0__.RemoteEntry
}];

/***/ },

/***/ 4142
/*!************************************************!*\
  !*** ./tasklist/src/app/remote-entry/entry.ts ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RemoteEntry: () => (/* binding */ RemoteEntry)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 4209);
/* harmony import */ var workflow_contracts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! workflow-contracts */ 5484);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 2699);



const _forTrack0 = ($index, $item) => $item.type;
function RemoteEntry_For_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdomElementStart"](0, "li")(1, "button", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdomListener"]("click", function RemoteEntry_For_8_Template_button_click_1_listener() {
      const item_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r2.addToDesigner(item_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdomElementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdomElementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdomElementStart"](4, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdomElementEnd"]()()();
  }
  if (rf & 2) {
    const item_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](item_r2.label);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](item_r2.hint);
  }
}
class RemoteEntry {
  constructor() {
    this.paletteItems = [{
      label: 'Start Event',
      type: 'bpmn:StartEvent',
      hint: 'Inicio de flujo'
    }, {
      label: 'User Task',
      type: 'bpmn:UserTask',
      hint: 'Actividad manual'
    }, {
      label: 'Service Task',
      type: 'bpmn:ServiceTask',
      hint: 'Actividad automatizada'
    }, {
      label: 'Script Task',
      type: 'bpmn:ScriptTask',
      hint: 'Logica embebida'
    }, {
      label: 'Exclusive Gateway',
      type: 'bpmn:ExclusiveGateway',
      hint: 'Decision condicional'
    }, {
      label: 'End Event',
      type: 'bpmn:EndEvent',
      hint: 'Fin de flujo'
    }];
  }
  addToDesigner(item) {
    const detail = {
      type: item.type,
      label: item.label
    };
    window.dispatchEvent(new CustomEvent(workflow_contracts__WEBPACK_IMPORTED_MODULE_1__.WorkflowEventName.AddNode, {
      detail
    }));
  }
  static {
    this.ɵfac = function RemoteEntry_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || RemoteEntry)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: RemoteEntry,
      selectors: [["app-tasklist-entry"]],
      decls: 9,
      vars: 0,
      consts: [[1, "tasklist-panel"], ["type", "button", 3, "click"]],
      template: function RemoteEntry_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdomElementStart"](0, "section", 0)(1, "header")(2, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "Tasklist");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdomElementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdomElementStart"](4, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Selecciona un bloque para insertarlo en el canvas BPMN.");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdomElementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdomElementStart"](6, "ul");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrepeaterCreate"](7, RemoteEntry_For_8_Template, 6, 2, "li", null, _forTrack0);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdomElementEnd"]()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrepeater"](ctx.paletteItems);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule],
      styles: [".tasklist-panel[_ngcontent-%COMP%] {\n      display: flex;\n      flex-direction: column;\n      gap: 0.75rem;\n      height: 100%;\n      padding: 0.9rem;\n      font-family: 'Avenir Next', 'Segoe UI', sans-serif;\n    }\n\n    h2[_ngcontent-%COMP%] {\n      margin: 0;\n      font-size: 1rem;\n    }\n\n    p[_ngcontent-%COMP%] {\n      color: #475569;\n      font-size: 0.8rem;\n      margin: 0.35rem 0 0;\n    }\n\n    ul[_ngcontent-%COMP%] {\n      display: flex;\n      flex-direction: column;\n      gap: 0.45rem;\n      list-style: none;\n      margin: 0;\n      padding: 0;\n    }\n\n    button[_ngcontent-%COMP%] {\n      align-items: flex-start;\n      background: #f8fafc;\n      border: 1px solid #dbe2ea;\n      border-radius: 0.6rem;\n      cursor: pointer;\n      display: flex;\n      flex-direction: column;\n      gap: 0.15rem;\n      padding: 0.6rem;\n      text-align: left;\n      width: 100%;\n    }\n\n    button[_ngcontent-%COMP%]:hover {\n      background: #ecfeff;\n      border-color: #14b8a6;\n    }\n\n    span[_ngcontent-%COMP%] {\n      font-size: 0.85rem;\n      font-weight: 700;\n      color: #0f172a;\n    }\n\n    small[_ngcontent-%COMP%] {\n      color: #475569;\n      font-size: 0.74rem;\n    }\n    \n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3Rhc2tsaXN0L3NyYy9hcHAvcmVtb3RlLWVudHJ5L2VudHJ5LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7SUFDSTtNQUNFLGFBQWE7TUFDYixzQkFBc0I7TUFDdEIsWUFBWTtNQUNaLFlBQVk7TUFDWixlQUFlO01BQ2Ysa0RBQWtEO0lBQ3BEOztJQUVBO01BQ0UsU0FBUztNQUNULGVBQWU7SUFDakI7O0lBRUE7TUFDRSxjQUFjO01BQ2QsaUJBQWlCO01BQ2pCLG1CQUFtQjtJQUNyQjs7SUFFQTtNQUNFLGFBQWE7TUFDYixzQkFBc0I7TUFDdEIsWUFBWTtNQUNaLGdCQUFnQjtNQUNoQixTQUFTO01BQ1QsVUFBVTtJQUNaOztJQUVBO01BQ0UsdUJBQXVCO01BQ3ZCLG1CQUFtQjtNQUNuQix5QkFBeUI7TUFDekIscUJBQXFCO01BQ3JCLGVBQWU7TUFDZixhQUFhO01BQ2Isc0JBQXNCO01BQ3RCLFlBQVk7TUFDWixlQUFlO01BQ2YsZ0JBQWdCO01BQ2hCLFdBQVc7SUFDYjs7SUFFQTtNQUNFLG1CQUFtQjtNQUNuQixxQkFBcUI7SUFDdkI7O0lBRUE7TUFDRSxrQkFBa0I7TUFDbEIsZ0JBQWdCO01BQ2hCLGNBQWM7SUFDaEI7O0lBRUE7TUFDRSxjQUFjO01BQ2Qsa0JBQWtCO0lBQ3BCIiwic291cmNlc0NvbnRlbnQiOlsiXG4gICAgLnRhc2tsaXN0LXBhbmVsIHtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgICAgZ2FwOiAwLjc1cmVtO1xuICAgICAgaGVpZ2h0OiAxMDAlO1xuICAgICAgcGFkZGluZzogMC45cmVtO1xuICAgICAgZm9udC1mYW1pbHk6ICdBdmVuaXIgTmV4dCcsICdTZWdvZSBVSScsIHNhbnMtc2VyaWY7XG4gICAgfVxuXG4gICAgaDIge1xuICAgICAgbWFyZ2luOiAwO1xuICAgICAgZm9udC1zaXplOiAxcmVtO1xuICAgIH1cblxuICAgIHAge1xuICAgICAgY29sb3I6ICM0NzU1Njk7XG4gICAgICBmb250LXNpemU6IDAuOHJlbTtcbiAgICAgIG1hcmdpbjogMC4zNXJlbSAwIDA7XG4gICAgfVxuXG4gICAgdWwge1xuICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgICBnYXA6IDAuNDVyZW07XG4gICAgICBsaXN0LXN0eWxlOiBub25lO1xuICAgICAgbWFyZ2luOiAwO1xuICAgICAgcGFkZGluZzogMDtcbiAgICB9XG5cbiAgICBidXR0b24ge1xuICAgICAgYWxpZ24taXRlbXM6IGZsZXgtc3RhcnQ7XG4gICAgICBiYWNrZ3JvdW5kOiAjZjhmYWZjO1xuICAgICAgYm9yZGVyOiAxcHggc29saWQgI2RiZTJlYTtcbiAgICAgIGJvcmRlci1yYWRpdXM6IDAuNnJlbTtcbiAgICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICAgIGRpc3BsYXk6IGZsZXg7XG4gICAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgICAgZ2FwOiAwLjE1cmVtO1xuICAgICAgcGFkZGluZzogMC42cmVtO1xuICAgICAgdGV4dC1hbGlnbjogbGVmdDtcbiAgICAgIHdpZHRoOiAxMDAlO1xuICAgIH1cblxuICAgIGJ1dHRvbjpob3ZlciB7XG4gICAgICBiYWNrZ3JvdW5kOiAjZWNmZWZmO1xuICAgICAgYm9yZGVyLWNvbG9yOiAjMTRiOGE2O1xuICAgIH1cblxuICAgIHNwYW4ge1xuICAgICAgZm9udC1zaXplOiAwLjg1cmVtO1xuICAgICAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgICAgIGNvbG9yOiAjMGYxNzJhO1xuICAgIH1cblxuICAgIHNtYWxsIHtcbiAgICAgIGNvbG9yOiAjNDc1NTY5O1xuICAgICAgZm9udC1zaXplOiAwLjc0cmVtO1xuICAgIH1cbiAgICAiXSwic291cmNlUm9vdCI6IiJ9 */"]
    });
  }
}

/***/ },

/***/ 8330
/*!******************************************************************!*\
  !*** ./node_modules/@angular/core/fesm2022/_not_found-chunk.mjs ***!
  \******************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NOT_FOUND: () => (/* binding */ NOT_FOUND),
/* harmony export */   NotFoundError: () => (/* binding */ NotFoundError),
/* harmony export */   getCurrentInjector: () => (/* binding */ getCurrentInjector),
/* harmony export */   inject: () => (/* binding */ inject),
/* harmony export */   isNotFound: () => (/* binding */ isNotFound),
/* harmony export */   setCurrentInjector: () => (/* binding */ setCurrentInjector)
/* harmony export */ });
/**
 * @license Angular v21.2.6
 * (c) 2010-2026 Google LLC. https://angular.dev/
 * License: MIT
 */

let _currentInjector = undefined;
function getCurrentInjector() {
  return _currentInjector;
}
function setCurrentInjector(injector) {
  const former = _currentInjector;
  _currentInjector = injector;
  return former;
}
function inject(token, options) {
  const currentInjector = getCurrentInjector();
  if (!currentInjector) {
    throw new Error('Current injector is not set.');
  }
  if (!token.ɵprov) {
    throw new Error('Token is not an injectable');
  }
  return currentInjector.retrieve(token, options);
}
const NOT_FOUND = Symbol('NotFound');
class NotFoundError extends Error {
  name = 'ɵNotFound';
  constructor(message) {
    super(message);
  }
}
function isNotFound(e) {
  return e === NOT_FOUND || e?.name === 'ɵNotFound';
}


/***/ },

/***/ 8513
/*!***************************************************************!*\
  !*** ./node_modules/@angular/core/fesm2022/primitives-di.mjs ***!
  \***************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NOT_FOUND: () => (/* reexport safe */ _not_found_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.NOT_FOUND),
/* harmony export */   NotFoundError: () => (/* reexport safe */ _not_found_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.NotFoundError),
/* harmony export */   defineInjectable: () => (/* binding */ defineInjectable),
/* harmony export */   getCurrentInjector: () => (/* reexport safe */ _not_found_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.getCurrentInjector),
/* harmony export */   inject: () => (/* reexport safe */ _not_found_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.inject),
/* harmony export */   isNotFound: () => (/* reexport safe */ _not_found_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.isNotFound),
/* harmony export */   registerInjectable: () => (/* binding */ registerInjectable),
/* harmony export */   setCurrentInjector: () => (/* reexport safe */ _not_found_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.setCurrentInjector)
/* harmony export */ });
/* harmony import */ var _not_found_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./_not_found-chunk.mjs */ 8330);
/**
 * @license Angular v21.2.6
 * (c) 2010-2026 Google LLC. https://angular.dev/
 * License: MIT
 */


function defineInjectable(opts) {
  return {
    token: opts.token,
    providedIn: opts.providedIn || null,
    factory: opts.factory,
    value: undefined
  };
}
function registerInjectable(ctor, declaration) {
  ctor.ɵprov = declaration;
  return ctor;
}


/***/ },

/***/ 6699
/*!********************************************************************!*\
  !*** ./node_modules/@angular/core/fesm2022/primitives-signals.mjs ***!
  \********************************************************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BASE_EFFECT_NODE: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.BASE_EFFECT_NODE),
/* harmony export */   REACTIVE_NODE: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.REACTIVE_NODE),
/* harmony export */   SIGNAL: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.SIGNAL),
/* harmony export */   SIGNAL_NODE: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.SIGNAL_NODE),
/* harmony export */   consumerAfterComputation: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.consumerAfterComputation),
/* harmony export */   consumerBeforeComputation: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.consumerBeforeComputation),
/* harmony export */   consumerDestroy: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.consumerDestroy),
/* harmony export */   consumerMarkDirty: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.consumerMarkDirty),
/* harmony export */   consumerPollProducersForChange: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.consumerPollProducersForChange),
/* harmony export */   createComputed: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.createComputed),
/* harmony export */   createLinkedSignal: () => (/* reexport safe */ _untracked_chunk_mjs__WEBPACK_IMPORTED_MODULE_1__.createLinkedSignal),
/* harmony export */   createSignal: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.createSignal),
/* harmony export */   createWatch: () => (/* binding */ createWatch),
/* harmony export */   defaultEquals: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.defaultEquals),
/* harmony export */   finalizeConsumerAfterComputation: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.finalizeConsumerAfterComputation),
/* harmony export */   getActiveConsumer: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.getActiveConsumer),
/* harmony export */   installDevToolsSignalFormatter: () => (/* binding */ installDevToolsSignalFormatter),
/* harmony export */   isInNotificationPhase: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.isInNotificationPhase),
/* harmony export */   isReactive: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.isReactive),
/* harmony export */   linkedSignalSetFn: () => (/* reexport safe */ _untracked_chunk_mjs__WEBPACK_IMPORTED_MODULE_1__.linkedSignalSetFn),
/* harmony export */   linkedSignalUpdateFn: () => (/* reexport safe */ _untracked_chunk_mjs__WEBPACK_IMPORTED_MODULE_1__.linkedSignalUpdateFn),
/* harmony export */   producerAccessed: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.producerAccessed),
/* harmony export */   producerIncrementEpoch: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.producerIncrementEpoch),
/* harmony export */   producerMarkClean: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.producerMarkClean),
/* harmony export */   producerNotifyConsumers: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.producerNotifyConsumers),
/* harmony export */   producerUpdateValueVersion: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.producerUpdateValueVersion),
/* harmony export */   producerUpdatesAllowed: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.producerUpdatesAllowed),
/* harmony export */   resetConsumerBeforeComputation: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.resetConsumerBeforeComputation),
/* harmony export */   runEffect: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.runEffect),
/* harmony export */   runPostProducerCreatedFn: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.runPostProducerCreatedFn),
/* harmony export */   runPostSignalSetFn: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.runPostSignalSetFn),
/* harmony export */   setActiveConsumer: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.setActiveConsumer),
/* harmony export */   setAlternateWeakRefImpl: () => (/* reexport safe */ _weak_ref_chunk_mjs__WEBPACK_IMPORTED_MODULE_2__.setAlternateWeakRefImpl),
/* harmony export */   setPostProducerCreatedFn: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.setPostProducerCreatedFn),
/* harmony export */   setPostSignalSetFn: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.setPostSignalSetFn),
/* harmony export */   setThrowInvalidWriteToSignalError: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.setThrowInvalidWriteToSignalError),
/* harmony export */   signalGetFn: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.signalGetFn),
/* harmony export */   signalSetFn: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.signalSetFn),
/* harmony export */   signalUpdateFn: () => (/* reexport safe */ _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.signalUpdateFn),
/* harmony export */   untracked: () => (/* reexport safe */ _untracked_chunk_mjs__WEBPACK_IMPORTED_MODULE_1__.untracked)
/* harmony export */ });
/* harmony import */ var _effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./_effect-chunk.mjs */ 9843);
/* harmony import */ var _untracked_chunk_mjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./_untracked-chunk.mjs */ 1817);
/* harmony import */ var _weak_ref_chunk_mjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./_weak_ref-chunk.mjs */ 6550);
/**
 * @license Angular v21.2.6
 * (c) 2010-2026 Google LLC. https://angular.dev/
 * License: MIT
 */





const formatter = {
  header: (sig, config) => {
    if (!isSignal(sig) || config?.ngSkipFormatting) return null;
    let value;
    try {
      value = sig();
    } catch (e) {
      return ['span', `Signal(⚠️ Error)${e.message ? `: ${e.message}` : ''}`];
    }
    const kind = 'computation' in sig[_effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.SIGNAL] ? 'Computed' : 'Signal';
    const isPrimitive = value === null || !Array.isArray(value) && typeof value !== 'object';
    return ['span', {}, ['span', {}, `${kind}(`], (() => {
      if (isSignal(value)) {
        return formatter.header(value, config);
      } else if (isPrimitive && value !== undefined && typeof value !== 'function') {
        return ['object', {
          object: value
        }];
      } else {
        return prettifyPreview(value);
      }
    })(), ['span', {}, `)`]];
  },
  hasBody: (sig, config) => {
    if (!isSignal(sig)) return false;
    try {
      sig();
    } catch {
      return false;
    }
    return !config?.ngSkipFormatting;
  },
  body: (sig, config) => {
    const color = 'var(--sys-color-primary)';
    return ['div', {
      style: `background: #FFFFFF10; padding-left: 4px; padding-top: 2px; padding-bottom: 2px;`
    }, ['div', {
      style: `color: ${color}`
    }, 'Signal value: '], ['div', {
      style: `padding-left: .5rem;`
    }, ['object', {
      object: sig(),
      config
    }]], ['div', {
      style: `color: ${color}`
    }, 'Signal function: '], ['div', {
      style: `padding-left: .5rem;`
    }, ['object', {
      object: sig,
      config: {
        ...config,
        ngSkipFormatting: true
      }
    }]]];
  }
};
function prettifyPreview(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return `Array(${value.length})`;
  if (value instanceof Element) return `<${value.tagName.toLowerCase()}>`;
  if (value instanceof URL) return `URL`;
  switch (typeof value) {
    case 'undefined':
      {
        return 'undefined';
      }
    case 'function':
      {
        if ('prototype' in value) {
          return 'class';
        } else {
          return '() => {…}';
        }
      }
    case 'object':
      {
        if (value.constructor.name === 'Object') {
          return '{…}';
        } else {
          return `${value.constructor.name} {}`;
        }
      }
    default:
      {
        return ['object', {
          object: value,
          config: {
            ngSkipFormatting: true
          }
        }];
      }
  }
}
function isSignal(value) {
  return value[_effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.SIGNAL] !== undefined;
}
function installDevToolsSignalFormatter() {
  globalThis.devtoolsFormatters ??= [];
  if (!globalThis.devtoolsFormatters.some(f => f === formatter)) {
    globalThis.devtoolsFormatters.push(formatter);
  }
}
function createWatch(fn, schedule, allowSignalWrites) {
  const node = Object.create(WATCH_NODE);
  if (allowSignalWrites) {
    node.consumerAllowSignalWrites = true;
  }
  node.fn = fn;
  node.schedule = schedule;
  const registerOnCleanup = cleanupFn => {
    node.cleanupFn = cleanupFn;
  };
  function isWatchNodeDestroyed(node) {
    return node.fn === null && node.schedule === null;
  }
  function destroyWatchNode(node) {
    if (!isWatchNodeDestroyed(node)) {
      (0,_effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.consumerDestroy)(node);
      node.cleanupFn();
      node.fn = null;
      node.schedule = null;
      node.cleanupFn = NOOP_CLEANUP_FN;
    }
  }
  const run = () => {
    if (node.fn === null) {
      return;
    }
    if ((0,_effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.isInNotificationPhase)()) {
      throw new Error(typeof ngDevMode !== 'undefined' && ngDevMode ? 'Schedulers cannot synchronously execute watches while scheduling.' : '');
    }
    node.dirty = false;
    if (node.version > 0 && !(0,_effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.consumerPollProducersForChange)(node)) {
      return;
    }
    node.version++;
    const prevConsumer = (0,_effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.consumerBeforeComputation)(node);
    try {
      node.cleanupFn();
      node.cleanupFn = NOOP_CLEANUP_FN;
      node.fn(registerOnCleanup);
    } finally {
      (0,_effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.consumerAfterComputation)(node, prevConsumer);
    }
  };
  node.ref = {
    notify: () => (0,_effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.consumerMarkDirty)(node),
    run,
    cleanup: () => node.cleanupFn(),
    destroy: () => destroyWatchNode(node),
    [_effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.SIGNAL]: node
  };
  return node.ref;
}
const NOOP_CLEANUP_FN = () => {};
const WATCH_NODE = /* @__PURE__ */(() => {
  return {
    ..._effect_chunk_mjs__WEBPACK_IMPORTED_MODULE_0__.REACTIVE_NODE,
    consumerIsAlwaysLive: true,
    consumerAllowSignalWrites: false,
    consumerMarkedDirty: node => {
      if (node.schedule !== null) {
        node.schedule(node.ref);
      }
    },
    cleanupFn: NOOP_CLEANUP_FN
  };
})();
if (typeof ngDevMode === 'undefined' || ngDevMode) {
  installDevToolsSignalFormatter();
}


/***/ }

}])
//# sourceMappingURL=common.js.map