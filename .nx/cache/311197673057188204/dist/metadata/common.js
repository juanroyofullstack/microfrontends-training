(self["webpackChunkmetadata"] = self["webpackChunkmetadata"] || []).push([["common"],{

/***/ 3240
/*!*******************************************************!*\
  !*** ./metadata/src/app/remote-entry/entry.routes.ts ***!
  \*******************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   remoteRoutes: () => (/* binding */ remoteRoutes)
/* harmony export */ });
/* harmony import */ var _entry__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./entry */ 2350);

const remoteRoutes = [{
  path: '',
  component: _entry__WEBPACK_IMPORTED_MODULE_0__.RemoteEntry
}];

/***/ },

/***/ 2350
/*!************************************************!*\
  !*** ./metadata/src/app/remote-entry/entry.ts ***!
  \************************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   RemoteEntry: () => (/* binding */ RemoteEntry)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 4209);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 623);
/* harmony import */ var workflow_contracts__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! workflow-contracts */ 5484);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2699);





function RemoteEntry_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "form", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngSubmit", function RemoteEntry_Conditional_6_Template_form_ngSubmit_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r1.applyChanges());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, " ID ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "input", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, " Nombre ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "input", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayListener"]("ngModelChange", function RemoteEntry_Conditional_6_Template_input_ngModelChange_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayBindingSet"](ctx_r1.name, $event) || (ctx_r1.name = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](8, " Documentacion ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "textarea", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayListener"]("ngModelChange", function RemoteEntry_Conditional_6_Template_textarea_ngModelChange_9_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayBindingSet"](ctx_r1.documentation, $event) || (ctx_r1.documentation = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](10, "button", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](11, "Aplicar");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r1.selectedElement.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayProperty"]("ngModel", ctx_r1.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtwoWayProperty"]("ngModel", ctx_r1.documentation);
  }
}
function RemoteEntry_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "Selecciona un nodo en el designer para editar metadata.");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
class RemoteEntry {
  constructor() {
    this.selectedElement = null;
    this.name = '';
    this.documentation = '';
    this.onSelectionChange = event => {
      const detail = event.detail;
      this.selectedElement = detail;
      this.name = detail.name ?? '';
      this.documentation = detail.documentation ?? '';
    };
  }
  ngOnInit() {
    window.addEventListener(workflow_contracts__WEBPACK_IMPORTED_MODULE_2__.WorkflowEventName.SelectedElement, this.onSelectionChange);
  }
  ngOnDestroy() {
    window.removeEventListener(workflow_contracts__WEBPACK_IMPORTED_MODULE_2__.WorkflowEventName.SelectedElement, this.onSelectionChange);
  }
  applyChanges() {
    if (!this.selectedElement) {
      return;
    }
    const payload = {
      id: this.selectedElement.id,
      name: this.name,
      documentation: this.documentation
    };
    window.dispatchEvent(new CustomEvent(workflow_contracts__WEBPACK_IMPORTED_MODULE_2__.WorkflowEventName.UpdateMetadata, {
      detail: payload
    }));
  }
  static {
    this.ɵfac = function RemoteEntry_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || RemoteEntry)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: RemoteEntry,
      selectors: [["app-metadata-entry"]],
      decls: 8,
      vars: 1,
      consts: [[1, "metadata-panel"], [1, "metadata-form"], [1, "empty-state"], [1, "metadata-form", 3, "ngSubmit"], ["type", "text", "disabled", "", 3, "value"], ["type", "text", "name", "name", 3, "ngModelChange", "ngModel"], ["rows", "6", "name", "documentation", 3, "ngModelChange", "ngModel"], ["type", "submit"]],
      template: function RemoteEntry_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "section", 0)(1, "header")(2, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, "Metadata");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, "Configura propiedades del elemento seleccionado en el canvas.");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditionalCreate"](6, RemoteEntry_Conditional_6_Template, 12, 3, "form", 1)(7, RemoteEntry_Conditional_7_Template, 2, 0, "p", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵconditional"](ctx.selectedElement ? 6 : 7);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgForm],
      styles: [".metadata-panel[_ngcontent-%COMP%] {\n        display: flex;\n        flex-direction: column;\n        gap: 0.75rem;\n        height: 100%;\n        padding: 0.9rem;\n        font-family: 'Avenir Next', 'Segoe UI', sans-serif;\n      }\n\n      h2[_ngcontent-%COMP%] {\n        margin: 0;\n        font-size: 1rem;\n      }\n\n      p[_ngcontent-%COMP%] {\n        color: #475569;\n        font-size: 0.8rem;\n        margin: 0.35rem 0 0;\n      }\n\n      .metadata-form[_ngcontent-%COMP%] {\n        display: flex;\n        flex-direction: column;\n        gap: 0.6rem;\n      }\n\n      label[_ngcontent-%COMP%] {\n        display: flex;\n        flex-direction: column;\n        font-size: 0.78rem;\n        font-weight: 600;\n        gap: 0.28rem;\n      }\n\n      input[_ngcontent-%COMP%], \n   textarea[_ngcontent-%COMP%] {\n        border: 1px solid #dbe2ea;\n        border-radius: 0.5rem;\n        font-size: 0.85rem;\n        padding: 0.45rem;\n      }\n\n      textarea[_ngcontent-%COMP%] {\n        resize: vertical;\n      }\n\n      button[_ngcontent-%COMP%] {\n        align-self: flex-start;\n        background: #0f766e;\n        border: 0;\n        border-radius: 0.5rem;\n        color: #ffffff;\n        cursor: pointer;\n        font-weight: 700;\n        padding: 0.5rem 0.85rem;\n      }\n\n      .empty-state[_ngcontent-%COMP%] {\n        border: 1px dashed #cbd5e1;\n        border-radius: 0.6rem;\n        margin-top: 0.4rem;\n        padding: 0.8rem;\n      }\n    \n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL21ldGFkYXRhL3NyYy9hcHAvcmVtb3RlLWVudHJ5L2VudHJ5LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiI7TUFDTTtRQUNFLGFBQWE7UUFDYixzQkFBc0I7UUFDdEIsWUFBWTtRQUNaLFlBQVk7UUFDWixlQUFlO1FBQ2Ysa0RBQWtEO01BQ3BEOztNQUVBO1FBQ0UsU0FBUztRQUNULGVBQWU7TUFDakI7O01BRUE7UUFDRSxjQUFjO1FBQ2QsaUJBQWlCO1FBQ2pCLG1CQUFtQjtNQUNyQjs7TUFFQTtRQUNFLGFBQWE7UUFDYixzQkFBc0I7UUFDdEIsV0FBVztNQUNiOztNQUVBO1FBQ0UsYUFBYTtRQUNiLHNCQUFzQjtRQUN0QixrQkFBa0I7UUFDbEIsZ0JBQWdCO1FBQ2hCLFlBQVk7TUFDZDs7TUFFQTs7UUFFRSx5QkFBeUI7UUFDekIscUJBQXFCO1FBQ3JCLGtCQUFrQjtRQUNsQixnQkFBZ0I7TUFDbEI7O01BRUE7UUFDRSxnQkFBZ0I7TUFDbEI7O01BRUE7UUFDRSxzQkFBc0I7UUFDdEIsbUJBQW1CO1FBQ25CLFNBQVM7UUFDVCxxQkFBcUI7UUFDckIsY0FBYztRQUNkLGVBQWU7UUFDZixnQkFBZ0I7UUFDaEIsdUJBQXVCO01BQ3pCOztNQUVBO1FBQ0UsMEJBQTBCO1FBQzFCLHFCQUFxQjtRQUNyQixrQkFBa0I7UUFDbEIsZUFBZTtNQUNqQiIsInNvdXJjZXNDb250ZW50IjpbIlxuICAgICAgLm1ldGFkYXRhLXBhbmVsIHtcbiAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgICAgZ2FwOiAwLjc1cmVtO1xuICAgICAgICBoZWlnaHQ6IDEwMCU7XG4gICAgICAgIHBhZGRpbmc6IDAuOXJlbTtcbiAgICAgICAgZm9udC1mYW1pbHk6ICdBdmVuaXIgTmV4dCcsICdTZWdvZSBVSScsIHNhbnMtc2VyaWY7XG4gICAgICB9XG5cbiAgICAgIGgyIHtcbiAgICAgICAgbWFyZ2luOiAwO1xuICAgICAgICBmb250LXNpemU6IDFyZW07XG4gICAgICB9XG5cbiAgICAgIHAge1xuICAgICAgICBjb2xvcjogIzQ3NTU2OTtcbiAgICAgICAgZm9udC1zaXplOiAwLjhyZW07XG4gICAgICAgIG1hcmdpbjogMC4zNXJlbSAwIDA7XG4gICAgICB9XG5cbiAgICAgIC5tZXRhZGF0YS1mb3JtIHtcbiAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgICAgZ2FwOiAwLjZyZW07XG4gICAgICB9XG5cbiAgICAgIGxhYmVsIHtcbiAgICAgICAgZGlzcGxheTogZmxleDtcbiAgICAgICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICAgICAgZm9udC1zaXplOiAwLjc4cmVtO1xuICAgICAgICBmb250LXdlaWdodDogNjAwO1xuICAgICAgICBnYXA6IDAuMjhyZW07XG4gICAgICB9XG5cbiAgICAgIGlucHV0LFxuICAgICAgdGV4dGFyZWEge1xuICAgICAgICBib3JkZXI6IDFweCBzb2xpZCAjZGJlMmVhO1xuICAgICAgICBib3JkZXItcmFkaXVzOiAwLjVyZW07XG4gICAgICAgIGZvbnQtc2l6ZTogMC44NXJlbTtcbiAgICAgICAgcGFkZGluZzogMC40NXJlbTtcbiAgICAgIH1cblxuICAgICAgdGV4dGFyZWEge1xuICAgICAgICByZXNpemU6IHZlcnRpY2FsO1xuICAgICAgfVxuXG4gICAgICBidXR0b24ge1xuICAgICAgICBhbGlnbi1zZWxmOiBmbGV4LXN0YXJ0O1xuICAgICAgICBiYWNrZ3JvdW5kOiAjMGY3NjZlO1xuICAgICAgICBib3JkZXI6IDA7XG4gICAgICAgIGJvcmRlci1yYWRpdXM6IDAuNXJlbTtcbiAgICAgICAgY29sb3I6ICNmZmZmZmY7XG4gICAgICAgIGN1cnNvcjogcG9pbnRlcjtcbiAgICAgICAgZm9udC13ZWlnaHQ6IDcwMDtcbiAgICAgICAgcGFkZGluZzogMC41cmVtIDAuODVyZW07XG4gICAgICB9XG5cbiAgICAgIC5lbXB0eS1zdGF0ZSB7XG4gICAgICAgIGJvcmRlcjogMXB4IGRhc2hlZCAjY2JkNWUxO1xuICAgICAgICBib3JkZXItcmFkaXVzOiAwLjZyZW07XG4gICAgICAgIG1hcmdpbi10b3A6IDAuNHJlbTtcbiAgICAgICAgcGFkZGluZzogMC44cmVtO1xuICAgICAgfVxuICAgICJdLCJzb3VyY2VSb290IjoiIn0= */"]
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