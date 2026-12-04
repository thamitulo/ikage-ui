"use strict";
(self["webpackChunkikage_ui"] = self["webpackChunkikage_ui"] || []).push([["src_app_components_wallet_wallet_component_ts"],{

/***/ 1056:
/*!**********************************!*\
  !*** ./src/app/models/wallet.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PAYOUT_BANKS: () => (/* binding */ PAYOUT_BANKS)
/* harmony export */ });
// Money in iKage: the wallet, payments through Stitch (checkouts), and payouts to the member's bank.
// Mirrors the backend's /api/wallet, /api/payments/checkouts and /api/payouts (ikage docs/PAYMENTS.md).
/** Banks Stitch pays into, with their universal branch codes. */
const PAYOUT_BANKS = [{
  name: 'Absa',
  branchCode: '632005'
}, {
  name: 'African Bank',
  branchCode: '430000'
}, {
  name: 'Bank Zero',
  branchCode: '888000'
}, {
  name: 'Capitec',
  branchCode: '470010'
}, {
  name: 'Capitec Business',
  branchCode: '450105'
}, {
  name: 'Discovery Bank',
  branchCode: '679000'
}, {
  name: 'First National Bank (FNB)',
  branchCode: '250655'
}, {
  name: 'Investec',
  branchCode: '580105'
}, {
  name: 'Nedbank',
  branchCode: '198765'
}, {
  name: 'Sasfin',
  branchCode: '683000'
}, {
  name: 'Standard Bank',
  branchCode: '051001'
}, {
  name: 'TymeBank',
  branchCode: '678910'
}];

/***/ }),

/***/ 2867:
/*!*******************************************************************!*\
  !*** ./src/app/components/debit-orders/debit-orders.component.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DebitOrdersComponent: () => (/* binding */ DebitOrdersComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 819);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 9452);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 4876);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs/operators */ 1318);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs/operators */ 1567);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs/operators */ 9475);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! rxjs/operators */ 6647);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! rxjs/operators */ 3900);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! rxjs/operators */ 1249);
/* harmony import */ var _material_module__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../material.module */ 9439);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _services_wallet_wallet_service__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../services/wallet/wallet.service */ 9569);
/* harmony import */ var _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/material/snack-bar */ 3347);
/* harmony import */ var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/material/form-field */ 8388);
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/material/input */ 5541);
/* harmony import */ var _angular_material_select__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/material/select */ 8724);
/* harmony import */ var _angular_material_select__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @angular/material/select */ 6060);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @angular/material/icon */ 3840);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @angular/material/button */ 4175);
/* harmony import */ var _angular_material_card__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @angular/material/card */ 3777);
/* harmony import */ var _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @angular/material/progress-spinner */ 1134);
var _staticBlock;


















function DebitOrdersComponent_div_7_span_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const o_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" \u00B7 next ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](2, 1, o_r2.nextCollectionDate, "d MMM"));
  }
}
function DebitOrdersComponent_div_7_ng_container_16_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "button", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function DebitOrdersComponent_div_7_ng_container_16_button_1_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r4);
      const o_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2).$implicit;
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r4.approve(o_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1, "Approve with my bank");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
}
function DebitOrdersComponent_div_7_ng_container_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, DebitOrdersComponent_div_7_ng_container_16_button_1_Template, 2, 0, "button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](2, "button", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function DebitOrdersComponent_div_7_ng_container_16_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r3);
      const o_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit;
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r4.check(o_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](3, "I've approved it");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const o_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit;
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", o_r2.approvalUrl);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("disabled", ctx_r4.busy["check-" + o_r2.id]);
  }
}
function DebitOrdersComponent_div_7_div_19_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 20)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](3, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](6, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](7, "span", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](9, "titlecase");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const c_r6 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](3, 7, c_r6.collectionDate, "d MMM y"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"]("R", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](6, 10, c_r6.amount, "1.2-2"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵclassProp"]("ok", c_r6.status === "SUCCESS")("bad", c_r6.status === "FAILED" || c_r6.status === "DISPUTED");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"](" ", c_r6.status === "SUCCESS" ? c_r6.contributed ? "Contributed" : "In your wallet" : c_r6.status === "SUBMITTED" ? "Collecting" : _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind1"](9, 13, c_r6.status), " ");
  }
}
function DebitOrdersComponent_div_7_div_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](1, DebitOrdersComponent_div_7_div_19_div_1_Template, 10, 15, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const o_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", o_r2.collections);
  }
}
function DebitOrdersComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 6)(1, "div", 7)(2, "div")(3, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](5, "div", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](7, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](8, DebitOrdersComponent_div_7_span_8_Template, 3, 4, "span", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](9, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](11, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](12, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](13, "span", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](15, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](16, DebitOrdersComponent_div_7_ng_container_16_Template, 4, 2, "ng-container", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](17, "button", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function DebitOrdersComponent_div_7_Template_button_click_17_listener() {
      const o_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r1).$implicit;
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r4.cancel(o_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](18, "Stop");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](19, DebitOrdersComponent_div_7_div_19_Template, 2, 1, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const o_r2 = ctx.$implicit;
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](o_r2.stokvelName);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate3"](" R", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](7, 14, o_r2.instalment, "1.2-2"), " on day ", o_r2.collectionDay, " of each month from ", o_r2.bankAccount, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", o_r2.nextCollectionDate);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate3"](" R", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](11, 17, o_r2.contribution, "1.2-2"), " contribution + R", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](12, 20, o_r2.instalment - o_r2.contribution, "1.2-2"), " fee \u00B7 shows on your statement as ", o_r2.contractReference, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵclassProp"]("ok", o_r2.status === "GRANTED");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](ctx_r4.statusText(o_r2));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", o_r2.status === "PENDING" || o_r2.status === "PROCESSING");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("disabled", ctx_r4.busy["cancel-" + o_r2.id]);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", o_r2.collections.length > 0);
  }
}
function DebitOrdersComponent_p_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "p", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1, " No debit orders yet. Set one up and your contribution is collected on the day you choose each month. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
}
function DebitOrdersComponent_button_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "button", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function DebitOrdersComponent_button_9_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r7);
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r4.settingUp = true);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2, "add");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](3, " Set up a debit order ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
}
function DebitOrdersComponent_form_10_mat_option_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "mat-option", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const s_r9 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("value", s_r9.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](s_r9.name);
  }
}
function DebitOrdersComponent_form_10_mat_option_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "mat-option", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const d_r10 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("value", d_r10);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](d_r10);
  }
}
function DebitOrdersComponent_form_10_div_19_div_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"]("From ", ctx_r4.quote.bankAccount, ". Referral credit you have left over stays in your wallet.");
  }
}
function DebitOrdersComponent_form_10_div_19_p_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "p", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const b_r11 = ctx.$implicit;
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate"](ctx_r4.blockerText(b_r11));
  }
}
function DebitOrdersComponent_form_10_div_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 34)(1, "div", 35)(2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](3, "Monthly contribution");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](6, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](7, "div", 35)(8, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](9, "Platform fee");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](10, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](12, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](13, "div", 36)(14, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](15, "Collected each month");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](16, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](18, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](19, DebitOrdersComponent_form_10_div_19_div_19_Template, 2, 1, "div", 37)(20, DebitOrdersComponent_form_10_div_19_p_20_Template, 2, 1, "p", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"]("R", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](6, 5, ctx_r4.quote.contribution, "1.2-2"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"]("R", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](12, 8, ctx_r4.quote.fee, "1.2-2"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate1"]("R", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](18, 11, ctx_r4.quote.instalment, "1.2-2"));
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r4.quote.bankAccount);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r4.quote.blockers);
  }
}
function DebitOrdersComponent_form_10_mat_spinner_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](0, "mat-spinner", 40);
  }
}
function DebitOrdersComponent_form_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "form", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("ngSubmit", function DebitOrdersComponent_form_10_Template_form_ngSubmit_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r8);
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r4.setUp());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](1, "mat-form-field", 23)(2, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](3, "Stokvel");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "mat-select", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](5, DebitOrdersComponent_form_10_mat_option_5_Template, 2, 2, "mat-option", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](6, "mat-form-field", 23)(7, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](8, "Collection day");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](9, "mat-select", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](10, DebitOrdersComponent_form_10_mat_option_10_Template, 2, 2, "mat-option", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](11, "mat-hint");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](12, "Day of the month, e.g. the day after payday");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](13, "mat-form-field", 23)(14, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](15, "SA ID number");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelement"](16, "input", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](17, "mat-hint");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](18, "The one you verified your identity with");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](19, DebitOrdersComponent_form_10_div_19_Template, 21, 14, "div", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](20, "div", 29)(21, "button", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵlistener"]("click", function DebitOrdersComponent_form_10_Template_button_click_21_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r8);
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r4.settingUp = false);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](22, "Cancel");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](23, "button", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](24, DebitOrdersComponent_form_10_mat_spinner_24_Template, 1, 0, "mat-spinner", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](25, " Set up and approve ");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("formGroup", ctx_r4.form);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r4.stokvels);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r4.days);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r4.quote);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("disabled", ctx_r4.form.invalid || ctx_r4.busy["setUp"] || ((ctx_r4.quote == null ? null : ctx_r4.quote.blockers == null ? null : ctx_r4.quote.blockers.length) ?? 0) > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx_r4.busy["setUp"]);
  }
}
function DebitOrdersComponent_details_11_div_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipe"](2, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const o_r12 = ctx.$implicit;
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtextInterpolate3"]("", o_r12.stokvelName, " \u00B7 ", ctx_r4.statusText(o_r12), " \u00B7 ", _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵpipeBind2"](2, 3, o_r12.createdAt, "d MMM y"));
  }
}
function DebitOrdersComponent_details_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "details", 41)(1, "summary");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](2, "Earlier debit orders");
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](3, DebitOrdersComponent_details_11_div_3_Template, 3, 6, "div", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx_r4.past);
  }
}
/**
 * The member's DebiCheck debit orders: one per stokvel, collecting the monthly contribution and fee from
 * their verified bank account. Set up -> approve in the banking app -> collected each month.
 */
class DebitOrdersComponent {
  constructor(fb, wallet, snack) {
    this.fb = fb;
    this.wallet = wallet;
    this.snack = snack;
    this.stokvels = [];
    this.orders = [];
    this.quote = null;
    this.settingUp = false;
    this.busy = {};
    this.days = Array.from({
      length: 28
    }, (_, i) => i + 1);
    this.destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_3__.Subject();
    this.form = this.fb.group({
      stokvelId: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.required],
      collectionDay: [1, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.required],
      idNumber: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.pattern(/^\d{13}$/)]]
    });
  }
  ngOnInit() {
    this.load();
    this.form.get('stokvelId').valueChanges.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.filter)(id => !!id), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.switchMap)(id => this.wallet.debitOrderQuote(id).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(null)))), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_10__.takeUntil)(this.destroy$)).subscribe(q => this.quote = q);
  }
  ngOnChanges() {
    if (this.stokvels.length === 1 && !this.form.value.stokvelId) {
      this.form.get('stokvelId').setValue(this.stokvels[0].id);
    }
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    this.poll?.unsubscribe();
  }
  get open() {
    return this.orders.filter(o => ['NEW', 'PENDING', 'PROCESSING', 'GRANTED', 'PAUSED'].includes(o.status));
  }
  get past() {
    return this.orders.filter(o => !this.open.includes(o)).slice(0, 5);
  }
  blockerText(b) {
    return {
      NOT_A_MEMBER: 'You need to be an active member of this stokvel.',
      ALREADY_SET_UP: 'You already have a debit order for this stokvel.',
      KYC_REQUIRED: 'Verify your identity first.',
      NO_BANK_ACCOUNT: 'Add your bank account first (Withdraw tab): the debit order is collected from it.',
      BANK_ACCOUNT_NOT_VERIFIED: 'Verify your bank account first (Withdraw tab).'
    }[b];
  }
  statusText(o) {
    return {
      NEW: 'Being set up',
      PENDING: 'Approve it in your banking app',
      PROCESSING: 'Your bank is confirming it',
      GRANTED: 'Active',
      PAUSED: 'Paused by your bank',
      FAILED: 'Not set up',
      CANCELLED: 'Cancelled',
      EXPIRED: 'Not approved in time',
      REVOKED: 'Stopped'
    }[o.status] ?? o.status;
  }
  setUp() {
    if (this.form.invalid) return;
    const {
      stokvelId,
      collectionDay,
      idNumber
    } = this.form.value;
    this.run('setUp', this.wallet.setUpDebitOrder(stokvelId, Number(collectionDay), idNumber), order => {
      this.settingUp = false;
      this.form.reset({
        stokvelId: null,
        collectionDay: 1,
        idNumber: ''
      });
      this.quote = null;
      this.upsert(order);
      if (order.approvalUrl) {
        this.approve(order);
      }
    });
  }
  /** Opens the bank's approval page and follows the order until the bank answers. */
  approve(order) {
    if (order.approvalUrl) this.wallet.openPaymentPage(order.approvalUrl);
    this.poll?.unsubscribe();
    const until = Date.now() + 15 * 60 * 1000;
    this.poll = (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.timer)(5000, 5000).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.switchMap)(() => this.wallet.refreshDebitOrder(order.id).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)(null)))), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.filter)(o => !!o), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_11__.takeWhile)(o => (o.status === 'PENDING' || o.status === 'PROCESSING') && Date.now() < until, true), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_10__.takeUntil)(this.destroy$)).subscribe(o => {
      this.upsert(o);
      if (o.status === 'GRANTED') {
        this.snack.open(`Debit order approved: R${o.instalment.toFixed(2)} on day ${o.collectionDay} of each month.`, 'Close', {
          duration: 6000
        });
      }
    });
  }
  check(order) {
    this.run('check-' + order.id, this.wallet.refreshDebitOrder(order.id), o => this.upsert(o));
  }
  cancel(order) {
    this.run('cancel-' + order.id, this.wallet.cancelDebitOrder(order.id), o => {
      this.upsert(o);
      this.snack.open('Debit order stopped. Nothing more will be collected.', 'Close', {
        duration: 5000
      });
    });
  }
  load() {
    this.wallet.debitOrders().pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.of)([]))).subscribe(list => this.orders = list);
  }
  upsert(order) {
    const i = this.orders.findIndex(o => o.id === order.id);
    this.orders = i >= 0 ? this.orders.map(o => o.id === order.id ? order : o) : [order, ...this.orders];
  }
  run(key, call, next) {
    if (this.busy[key]) return;
    this.busy[key] = true;
    call.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_8__.finalize)(() => this.busy[key] = false)).subscribe({
      next,
      error: e => this.snack.open(e?.error?.message || 'Something went wrong. Please try again.', 'Close', {
        duration: 6000
      })
    });
  }
  static #_ = _staticBlock = () => (this.ɵfac = function DebitOrdersComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || DebitOrdersComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_services_wallet_wallet_service__WEBPACK_IMPORTED_MODULE_15__.WalletService), _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdirectiveInject"](_angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_16__.MatSnackBar));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵdefineComponent"]({
    type: DebitOrdersComponent,
    selectors: [["app-debit-orders"]],
    inputs: {
      stokvels: "stokvels"
    },
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵNgOnChangesFeature"]],
    decls: 12,
    vars: 5,
    consts: [[1, "glass-card", "debit-orders"], ["class", "order", 4, "ngFor", "ngForOf"], ["class", "muted", 4, "ngIf"], ["mat-stroked-button", "", "color", "primary", 3, "click", 4, "ngIf"], ["class", "setup", 3, "formGroup", "ngSubmit", 4, "ngIf"], ["class", "past", 4, "ngIf"], [1, "order"], [1, "order-head"], [1, "muted"], [4, "ngIf"], [1, "muted", "small"], [1, "chip"], [1, "row-actions"], ["mat-button", "", "color", "warn", 3, "click", "disabled"], ["class", "collections", 4, "ngIf"], ["mat-flat-button", "", "color", "primary", 3, "click", 4, "ngIf"], ["mat-button", "", 3, "click", "disabled"], ["mat-flat-button", "", "color", "primary", 3, "click"], [1, "collections"], ["class", "collection", 4, "ngFor", "ngForOf"], [1, "collection"], ["mat-stroked-button", "", "color", "primary", 3, "click"], [1, "setup", 3, "ngSubmit", "formGroup"], ["appearance", "outline"], ["formControlName", "stokvelId"], [3, "value", 4, "ngFor", "ngForOf"], ["formControlName", "collectionDay"], ["matInput", "", "formControlName", "idNumber", "inputmode", "numeric", "maxlength", "13", "autocomplete", "off"], ["class", "quote", 4, "ngIf"], [1, "form-actions"], ["mat-button", "", "type", "button", 3, "click"], ["mat-raised-button", "", "color", "primary", "type", "submit", 3, "disabled"], ["diameter", "18", 4, "ngIf"], [3, "value"], [1, "quote"], [1, "quote-row"], [1, "quote-row", "total"], ["class", "muted small", 4, "ngIf"], ["class", "error-text", 4, "ngFor", "ngForOf"], [1, "error-text"], ["diameter", "18"], [1, "past"], ["class", "muted small", 4, "ngFor", "ngForOf"]],
    template: function DebitOrdersComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](0, "mat-card", 0)(1, "mat-card-header")(2, "mat-card-title");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](3, "Debit orders");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](4, "mat-card-subtitle");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtext"](5, "Pay your monthly contribution automatically from your bank account (DebiCheck)");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementStart"](6, "mat-card-content");
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵtemplate"](7, DebitOrdersComponent_div_7_Template, 20, 23, "div", 1)(8, DebitOrdersComponent_p_8_Template, 2, 0, "p", 2)(9, DebitOrdersComponent_button_9_Template, 4, 0, "button", 3)(10, DebitOrdersComponent_form_10_Template, 26, 6, "form", 4)(11, DebitOrdersComponent_details_11_Template, 4, 1, "details", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngForOf", ctx.open);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx.open.length === 0 && !ctx.settingUp);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", !ctx.settingUp && ctx.stokvels.length > 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx.settingUp);
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_14__["ɵɵproperty"]("ngIf", ctx.past.length > 0);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgIf, _angular_router__WEBPACK_IMPORTED_MODULE_1__.RouterModule, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_2__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormControlName, _material_module__WEBPACK_IMPORTED_MODULE_12__.MaterialModule, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_17__.MatFormField, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_17__.MatLabel, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_17__.MatHint, _angular_material_input__WEBPACK_IMPORTED_MODULE_18__.MatInput, _angular_material_select__WEBPACK_IMPORTED_MODULE_20__.MatSelect, _angular_material_select__WEBPACK_IMPORTED_MODULE_19__.MatOption, _angular_material_icon__WEBPACK_IMPORTED_MODULE_21__.MatIcon, _angular_material_button__WEBPACK_IMPORTED_MODULE_22__.MatButton, _angular_material_card__WEBPACK_IMPORTED_MODULE_23__.MatCard, _angular_material_card__WEBPACK_IMPORTED_MODULE_23__.MatCardContent, _angular_material_card__WEBPACK_IMPORTED_MODULE_23__.MatCardHeader, _angular_material_card__WEBPACK_IMPORTED_MODULE_23__.MatCardSubtitle, _angular_material_card__WEBPACK_IMPORTED_MODULE_23__.MatCardTitle, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_24__.MatProgressSpinner, _angular_common__WEBPACK_IMPORTED_MODULE_0__.DecimalPipe, _angular_common__WEBPACK_IMPORTED_MODULE_0__.TitleCasePipe, _angular_common__WEBPACK_IMPORTED_MODULE_0__.DatePipe],
    styles: [".debit-orders[_ngcontent-%COMP%] {\n  margin-top: 20px;\n}\n\n.glass-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.05) !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  border-radius: 16px !important;\n  color: #e2e8f0 !important;\n}\n.glass-card[_ngcontent-%COMP%]   mat-card-title[_ngcontent-%COMP%] {\n  color: #f8fafc !important;\n}\n.glass-card[_ngcontent-%COMP%]   mat-card-subtitle[_ngcontent-%COMP%] {\n  color: #94a3b8 !important;\n}\n\n.muted[_ngcontent-%COMP%] {\n  color: #94a3b8;\n  font-size: 0.85rem;\n}\n\n.small[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n}\n\n.order[_ngcontent-%COMP%] {\n  padding: 12px;\n  margin-bottom: 12px;\n  border-radius: 10px;\n  background: rgba(255, 255, 255, 0.04);\n}\n.order[_ngcontent-%COMP%]   .order-head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  gap: 12px;\n  align-items: flex-start;\n}\n\n.row-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-top: 8px;\n}\n\n.collections[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  border-top: 1px solid rgba(255, 255, 255, 0.08);\n  padding-top: 6px;\n}\n\n.collection[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr auto auto;\n  gap: 12px;\n  align-items: center;\n  padding: 3px 0;\n  font-size: 0.85rem;\n  font-variant-numeric: tabular-nums;\n}\n\n.chip[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2px 10px;\n  border-radius: 999px;\n  font-size: 0.75rem;\n  white-space: nowrap;\n  background: rgba(251, 191, 36, 0.15);\n  color: #fbbf24;\n}\n.chip.ok[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.15);\n  color: #34d399;\n}\n.chip.bad[_ngcontent-%COMP%] {\n  background: rgba(248, 113, 113, 0.15);\n  color: #f87171;\n}\n\n.setup[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  margin-top: 12px;\n}\n\n.quote[_ngcontent-%COMP%] {\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 12px;\n  padding: 10px 14px;\n  margin-bottom: 8px;\n}\n.quote[_ngcontent-%COMP%]   .quote-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  padding: 3px 0;\n  color: #cbd5e1;\n  font-variant-numeric: tabular-nums;\n}\n.quote[_ngcontent-%COMP%]   .total[_ngcontent-%COMP%] {\n  color: #f8fafc;\n  font-weight: 700;\n  border-top: 1px solid rgba(255, 255, 255, 0.1);\n  margin-top: 6px;\n  padding-top: 8px;\n}\n\n.error-text[_ngcontent-%COMP%] {\n  color: #f87171;\n  font-size: 0.85rem;\n  margin: 6px 0 0;\n}\n\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n}\n\n.past[_ngcontent-%COMP%] {\n  margin-top: 12px;\n  color: #94a3b8;\n}\n.past[_ngcontent-%COMP%]   summary[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvY29tcG9uZW50cy9kZWJpdC1vcmRlcnMvZGViaXQtb3JkZXJzLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQWdCLGdCQUFBO0FBRWhCOztBQURBO0VBQ0UsZ0RBQUE7RUFDQSxzREFBQTtFQUNBLDhCQUFBO0VBQ0EseUJBQUE7QUFJRjtBQUhFO0VBQWlCLHlCQUFBO0FBTW5CO0FBTEU7RUFBb0IseUJBQUE7QUFRdEI7O0FBTkE7RUFBUyxjQUFBO0VBQWdCLGtCQUFBO0FBV3pCOztBQVZBO0VBQVMsa0JBQUE7QUFjVDs7QUFiQTtFQUNFLGFBQUE7RUFBZSxtQkFBQTtFQUFxQixtQkFBQTtFQUFxQixxQ0FBQTtBQW1CM0Q7QUFsQkU7RUFBYyxhQUFBO0VBQWUsOEJBQUE7RUFBZ0MsU0FBQTtFQUFXLHVCQUFBO0FBd0IxRTs7QUF0QkE7RUFBZSxhQUFBO0VBQWUsZUFBQTtFQUFpQixRQUFBO0VBQVUsZUFBQTtBQTZCekQ7O0FBNUJBO0VBQWUsZUFBQTtFQUFpQiwrQ0FBQTtFQUFpRCxnQkFBQTtBQWtDakY7O0FBakNBO0VBQ0UsYUFBQTtFQUFlLG9DQUFBO0VBQXNDLFNBQUE7RUFBVyxtQkFBQTtFQUFxQixjQUFBO0VBQ3JGLGtCQUFBO0VBQW9CLGtDQUFBO0FBeUN0Qjs7QUF2Q0E7RUFDRSxxQkFBQTtFQUF1QixpQkFBQTtFQUFtQixvQkFBQTtFQUFzQixrQkFBQTtFQUFvQixtQkFBQTtFQUNwRixvQ0FBQTtFQUFzQyxjQUFBO0FBK0N4QztBQTlDRTtFQUFPLG9DQUFBO0VBQXNDLGNBQUE7QUFrRC9DO0FBakRFO0VBQVEscUNBQUE7RUFBdUMsY0FBQTtBQXFEakQ7O0FBbkRBO0VBQVMsYUFBQTtFQUFlLHNCQUFBO0VBQXdCLFFBQUE7RUFBVSxnQkFBQTtBQTBEMUQ7O0FBekRBO0VBQ0UsMENBQUE7RUFBNEMsbUJBQUE7RUFBcUIsa0JBQUE7RUFBb0Isa0JBQUE7QUErRHZGO0FBOURFO0VBQWEsYUFBQTtFQUFlLDhCQUFBO0VBQWdDLGNBQUE7RUFBZ0IsY0FBQTtFQUFnQixrQ0FBQTtBQXFFOUY7QUFwRUU7RUFBUyxjQUFBO0VBQWdCLGdCQUFBO0VBQWtCLDhDQUFBO0VBQWdELGVBQUE7RUFBaUIsZ0JBQUE7QUEyRTlHOztBQXpFQTtFQUFjLGNBQUE7RUFBZ0Isa0JBQUE7RUFBb0IsZUFBQTtBQStFbEQ7O0FBOUVBO0VBQWdCLGFBQUE7RUFBZSx5QkFBQTtFQUEyQixTQUFBO0FBb0YxRDs7QUFuRkE7RUFBUSxnQkFBQTtFQUFrQixjQUFBO0FBd0YxQjtBQXhGMEM7RUFBVSxlQUFBO0FBMkZwRCIsInNvdXJjZXNDb250ZW50IjpbIi5kZWJpdC1vcmRlcnMgeyBtYXJnaW4tdG9wOiAyMHB4OyB9XG4uZ2xhc3MtY2FyZCB7XG4gIGJhY2tncm91bmQ6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4wNSkgIWltcG9ydGFudDtcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA4KSAhaW1wb3J0YW50O1xuICBib3JkZXItcmFkaXVzOiAxNnB4ICFpbXBvcnRhbnQ7XG4gIGNvbG9yOiAjZTJlOGYwICFpbXBvcnRhbnQ7XG4gIG1hdC1jYXJkLXRpdGxlIHsgY29sb3I6ICNmOGZhZmMgIWltcG9ydGFudDsgfVxuICBtYXQtY2FyZC1zdWJ0aXRsZSB7IGNvbG9yOiAjOTRhM2I4ICFpbXBvcnRhbnQ7IH1cbn1cbi5tdXRlZCB7IGNvbG9yOiAjOTRhM2I4OyBmb250LXNpemU6IDAuODVyZW07IH1cbi5zbWFsbCB7IGZvbnQtc2l6ZTogMC43OHJlbTsgfVxuLm9yZGVyIHtcbiAgcGFkZGluZzogMTJweDsgbWFyZ2luLWJvdHRvbTogMTJweDsgYm9yZGVyLXJhZGl1czogMTBweDsgYmFja2dyb3VuZDogcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA0KTtcbiAgLm9yZGVyLWhlYWQgeyBkaXNwbGF5OiBmbGV4OyBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47IGdhcDogMTJweDsgYWxpZ24taXRlbXM6IGZsZXgtc3RhcnQ7IH1cbn1cbi5yb3ctYWN0aW9ucyB7IGRpc3BsYXk6IGZsZXg7IGZsZXgtd3JhcDogd3JhcDsgZ2FwOiA2cHg7IG1hcmdpbi10b3A6IDhweDsgfVxuLmNvbGxlY3Rpb25zIHsgbWFyZ2luLXRvcDogOHB4OyBib3JkZXItdG9wOiAxcHggc29saWQgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA4KTsgcGFkZGluZy10b3A6IDZweDsgfVxuLmNvbGxlY3Rpb24ge1xuICBkaXNwbGF5OiBncmlkOyBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmciBhdXRvIGF1dG87IGdhcDogMTJweDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgcGFkZGluZzogM3B4IDA7XG4gIGZvbnQtc2l6ZTogMC44NXJlbTsgZm9udC12YXJpYW50LW51bWVyaWM6IHRhYnVsYXItbnVtcztcbn1cbi5jaGlwIHtcbiAgZGlzcGxheTogaW5saW5lLWJsb2NrOyBwYWRkaW5nOiAycHggMTBweDsgYm9yZGVyLXJhZGl1czogOTk5cHg7IGZvbnQtc2l6ZTogMC43NXJlbTsgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgYmFja2dyb3VuZDogcmdiYSgyNTEsIDE5MSwgMzYsIDAuMTUpOyBjb2xvcjogI2ZiYmYyNDtcbiAgJi5vayB7IGJhY2tncm91bmQ6IHJnYmEoMTYsIDE4NSwgMTI5LCAwLjE1KTsgY29sb3I6ICMzNGQzOTk7IH1cbiAgJi5iYWQgeyBiYWNrZ3JvdW5kOiByZ2JhKDI0OCwgMTEzLCAxMTMsIDAuMTUpOyBjb2xvcjogI2Y4NzE3MTsgfVxufVxuLnNldHVwIHsgZGlzcGxheTogZmxleDsgZmxleC1kaXJlY3Rpb246IGNvbHVtbjsgZ2FwOiA0cHg7IG1hcmdpbi10b3A6IDEycHg7IH1cbi5xdW90ZSB7XG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4xKTsgYm9yZGVyLXJhZGl1czogMTJweDsgcGFkZGluZzogMTBweCAxNHB4OyBtYXJnaW4tYm90dG9tOiA4cHg7XG4gIC5xdW90ZS1yb3cgeyBkaXNwbGF5OiBmbGV4OyBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47IHBhZGRpbmc6IDNweCAwOyBjb2xvcjogI2NiZDVlMTsgZm9udC12YXJpYW50LW51bWVyaWM6IHRhYnVsYXItbnVtczsgfVxuICAudG90YWwgeyBjb2xvcjogI2Y4ZmFmYzsgZm9udC13ZWlnaHQ6IDcwMDsgYm9yZGVyLXRvcDogMXB4IHNvbGlkIHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4xKTsgbWFyZ2luLXRvcDogNnB4OyBwYWRkaW5nLXRvcDogOHB4OyB9XG59XG4uZXJyb3ItdGV4dCB7IGNvbG9yOiAjZjg3MTcxOyBmb250LXNpemU6IDAuODVyZW07IG1hcmdpbjogNnB4IDAgMDsgfVxuLmZvcm0tYWN0aW9ucyB7IGRpc3BsYXk6IGZsZXg7IGp1c3RpZnktY29udGVudDogZmxleC1lbmQ7IGdhcDogMTJweDsgfVxuLnBhc3QgeyBtYXJnaW4tdG9wOiAxMnB4OyBjb2xvcjogIzk0YTNiODsgc3VtbWFyeSB7IGN1cnNvcjogcG9pbnRlcjsgfSB9XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  }));
}
_staticBlock();

/***/ }),

/***/ 5425:
/*!*******************************************************!*\
  !*** ./src/app/components/wallet/wallet.component.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WalletComponent: () => (/* binding */ WalletComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 819);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 1873);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 9452);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 4876);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs/operators */ 1318);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs/operators */ 2575);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! rxjs/operators */ 1567);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! rxjs/operators */ 9475);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! rxjs/operators */ 6647);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! rxjs/operators */ 3900);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! rxjs/operators */ 1249);
/* harmony import */ var _material_module__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../material.module */ 9439);
/* harmony import */ var _services_wallet_wallet_service__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../services/wallet/wallet.service */ 9569);
/* harmony import */ var _models_wallet__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../models/wallet */ 1056);
/* harmony import */ var _checkout_dialog_checkout_dialog_component__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../checkout-dialog/checkout-dialog.component */ 4249);
/* harmony import */ var _debit_orders_debit_orders_component__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../debit-orders/debit-orders.component */ 2867);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _services_stokvel_stokvel_service__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ../../services/stokvel/stokvel.service */ 7093);
/* harmony import */ var _services_user_user_service_service__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! ../../services/user/user-service.service */ 2915);
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @angular/material/dialog */ 7760);
/* harmony import */ var _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @angular/material/snack-bar */ 3347);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @angular/material/form-field */ 8388);
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @angular/material/input */ 5541);
/* harmony import */ var _angular_material_select__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @angular/material/select */ 8724);
/* harmony import */ var _angular_material_select__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! @angular/material/select */ 6060);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! @angular/material/icon */ 3840);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! @angular/material/button */ 4175);
/* harmony import */ var _angular_material_card__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! @angular/material/card */ 3777);
/* harmony import */ var _angular_material_table__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! @angular/material/table */ 78);
/* harmony import */ var _angular_material_paginator__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! @angular/material/paginator */ 4624);
/* harmony import */ var _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! @angular/material/progress-spinner */ 1134);
var _staticBlock;




























const _c0 = () => ["date", "description", "amount", "balance"];
const _c1 = () => [10, 20, 50];
function WalletComponent_ng_container_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](2, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"]("R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](2, 1, ctx_r1.summary.balance, "1.2-2"));
  }
}
function WalletComponent_ng_template_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](0, "\u2026");
  }
}
function WalletComponent_div_22_span_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "span")(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](2, "schedule_send");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](4, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"](" R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](4, 1, ctx_r1.summary.withdrawalsInProgress, "1.2-2"), " on its way to your bank ");
  }
}
function WalletComponent_div_22_span_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "span")(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](2, "hourglass_top");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](4, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"](" R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](4, 1, ctx_r1.summary.awaitingPayment, "1.2-2"), " waiting to be paid ");
  }
}
function WalletComponent_div_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](1, WalletComponent_div_22_span_1_Template, 5, 4, "span", 27)(2, WalletComponent_div_22_span_2_Template, 5, 4, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.summary.withdrawalsInProgress > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.summary.awaitingPayment > 0);
  }
}
function WalletComponent_div_57_mat_card_1_div_7_div_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](2, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const c_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"]("Link works until ", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](2, 1, c_r5.expiresAt, "d MMM, HH:mm"));
  }
}
function WalletComponent_div_57_mat_card_1_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 36)(1, "div", 37)(2, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](3, "hourglass_top");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](4, "div", 38)(5, "div", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](7, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](8, WalletComponent_div_57_mat_card_1_div_7_div_8_Template, 3, 4, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](9, "div", 41)(10, "button", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_div_57_mat_card_1_div_7_Template_button_click_10_listener() {
      const c_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r4).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.cancelPayment(c_r5));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](11, "Cancel");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](12, "button", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_div_57_mat_card_1_div_7_Template_button_click_12_listener() {
      const c_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r4).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.resume(c_r5));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](13, "Pay now");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const c_r5 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate2"](" ", c_r5.purpose === "WALLET_TOP_UP" ? "Wallet top-up" : c_r5.purpose === "CONTRIBUTION" ? "Contribution" : "Plan payment", " \u00B7 R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](7, 4, c_r5.total, "1.2-2"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", c_r5.expiresAt);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("disabled", ctx_r1.busy["cancel-" + c_r5.paymentRef]);
  }
}
function WalletComponent_div_57_mat_card_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "mat-card", 34)(1, "mat-card-header")(2, "mat-card-title");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](3, "Unfinished payments");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](4, "mat-card-subtitle");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](5, "Not charged yet. Finish paying or cancel them.");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](6, "mat-card-content");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](7, WalletComponent_div_57_mat_card_1_div_7_Template, 14, 7, "div", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngForOf", ctx_r1.openPayments);
  }
}
function WalletComponent_div_57_div_2_span_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](2, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"](" (max R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](2, 1, ctx_r1.summary.plan.feeCap, "1.0-2"), ")");
  }
}
function WalletComponent_div_57_div_2_mat_card_28_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "mat-card", 46)(1, "mat-card-content")(2, "div", 57)(3, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](4, "card_giftcard");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](5, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](6, "Referral credit");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](7, "p", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](9, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](10, "p", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](11, "Pays your contribution fees first");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"]("R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](9, 1, ctx_r1.summary.referralCredit, "1.2-2"));
  }
}
function WalletComponent_div_57_div_2_p_36_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "p", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate2"](" Ready: withdraw to ", ctx_r1.bankAccount == null ? null : ctx_r1.bankAccount.bankName, " ****", ctx_r1.bankAccount == null ? null : ctx_r1.bankAccount.last4, " ");
  }
}
function WalletComponent_div_57_div_2_p_37_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "p", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"](" ", ctx_r1.has("KYC_REQUIRED") ? "Verify your identity to withdraw" : ctx_r1.has("NO_BANK_ACCOUNT") ? "Add your bank account to withdraw" : ctx_r1.has("BANK_ACCOUNT_NOT_VERIFIED") ? "Verify your bank account to withdraw" : ctx_r1.has("BANK_ACCOUNT_COOLING_OFF") ? "Your new bank account opens soon" : "Withdraw from R" + ctx_r1.summary.limits.withdrawalMinimum, " ");
  }
}
function WalletComponent_div_57_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 45)(1, "mat-card", 46)(2, "mat-card-content")(3, "div", 47)(4, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](5, "account_balance_wallet");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](6, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](7, "Available");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](8, "p", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](10, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](11, "p", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](12, "To contribute or withdraw");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](13, "mat-card", 46)(14, "mat-card-content")(15, "div", 50)(16, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](17, "workspace_premium");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](18, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](20, "p", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](22, "p", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](23, " Fee on contributions");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](24, WalletComponent_div_57_div_2_span_24_Template, 3, 4, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](25, " \u00B7 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](26, "a", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](27, "Change plan");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](28, WalletComponent_div_57_div_2_mat_card_28_Template, 12, 4, "mat-card", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](29, "mat-card", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_div_57_div_2_Template_mat_card_click_29_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r6);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.setTab("withdraw"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](30, "mat-card-content")(31, "div", 54)(32, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](33, "account_balance");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](34, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](35, "Withdrawals");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](36, WalletComponent_div_57_div_2_p_36_Template, 2, 2, "p", 55)(37, WalletComponent_div_57_div_2_p_37_Template, 2, 1, "p", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](38, "button", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](39);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"]("R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](10, 8, ctx_r1.summary.balance, "1.2-2"));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"]("", ctx_r1.summary.plan.name, " plan");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"]("", ctx_r1.summary.plan.feeRatePercent, "%");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.summary.plan.feeCap);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.summary.referralCredit > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.summary.withdrawals.ready);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", !ctx_r1.summary.withdrawals.ready);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](ctx_r1.summary.withdrawals.ready ? "Withdraw" : "Set up");
  }
}
function WalletComponent_div_57_div_10_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 36)(1, "div", 59)(2, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](4, "div", 38)(5, "div", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](7, "div", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](9, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](10, "div", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](12, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const e_r7 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵclassProp"]("credit", ctx_r1.isCredit(e_r7))("debit", !ctx_r1.isCredit(e_r7));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](ctx_r1.isCredit(e_r7) ? "south_west" : "north_east");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](e_r7.description || e_r7.reference);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](9, 13, e_r7.createdAt, "d MMM y, HH:mm"));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵclassProp"]("credit", ctx_r1.isCredit(e_r7))("debit", !ctx_r1.isCredit(e_r7));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate2"](" ", ctx_r1.isCredit(e_r7) ? "+" : "\u2212", "R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](12, 16, e_r7.amount, "1.2-2"), " ");
  }
}
function WalletComponent_div_57_div_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](1, WalletComponent_div_57_div_10_div_1_Template, 13, 19, "div", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngForOf", ctx_r1.recent);
  }
}
function WalletComponent_div_57_ng_template_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 61)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](2, "history");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](4, "Nothing yet. Top up your wallet or contribute to a stokvel to get started.");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
  }
}
function WalletComponent_div_57_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](1, WalletComponent_div_57_mat_card_1_Template, 8, 1, "mat-card", 29)(2, WalletComponent_div_57_div_2_Template, 40, 11, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](3, "mat-card", 31)(4, "mat-card-header")(5, "mat-card-title");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](6, "Recent activity");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](7, "button", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_div_57_Template_button_click_7_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.setTab("history"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](8, "Full statement");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](9, "mat-card-content");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](10, WalletComponent_div_57_div_10_Template, 2, 1, "div", 33)(11, WalletComponent_div_57_ng_template_11_Template, 5, 0, "ng-template", null, 1, _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const noTx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵreference"](12);
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.openPayments.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.summary);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.recent.length > 0)("ngIfElse", noTx_r8);
  }
}
function WalletComponent_div_58_button_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "button", 75);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_div_58_button_13_Template_button_click_0_listener() {
      const a_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r10).$implicit;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.topUpForm.get("amount").setValue(a_r11));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const a_r11 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"]("R", a_r11);
  }
}
function WalletComponent_div_58_mat_hint_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "mat-hint");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](2, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](3, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate2"](" R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](2, 2, ctx_r1.summary.limits.topUpMinimum, "1.0-0"), " to R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](3, 5, ctx_r1.summary.limits.topUpMaximum, "1.0-0"), " at a time ");
  }
}
function WalletComponent_div_58_mat_spinner_32_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](0, "mat-spinner", 76);
  }
}
function WalletComponent_div_58_mat_icon_33_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1, "lock");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
}
function WalletComponent_div_58_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 28)(1, "mat-card", 62)(2, "mat-card-header")(3, "div", 63)(4, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](5, "add_circle");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](6, "mat-card-title");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](7, "Top up your wallet");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](8, "mat-card-subtitle");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](9, "Pay by card, Instant EFT or your banking app through Stitch");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](10, "mat-card-content")(11, "form", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("ngSubmit", function WalletComponent_div_58_Template_form_ngSubmit_11_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r9);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.topUp());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](12, "div", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](13, WalletComponent_div_58_button_13_Template, 2, 1, "button", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](14, "mat-form-field", 67)(15, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](16, "Amount");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](17, "span", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](18, "R\u00A0");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](19, "input", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](20, WalletComponent_div_58_mat_hint_20_Template, 4, 8, "mat-hint", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](21, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](22);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](23, "div", 70)(24, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](25, "info_outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](26, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](27, "Your wallet is credited as soon as Stitch confirms the payment. There's no fee to top up.");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](28, "div", 71)(29, "button", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_div_58_Template_button_click_29_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r9);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.setTab("overview"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](30, "Back");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](31, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](32, WalletComponent_div_58_mat_spinner_32_Template, 1, 0, "mat-spinner", 74)(33, WalletComponent_div_58_mat_icon_33_Template, 2, 0, "mat-icon", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](34, " Continue to payment ");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()()()()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("formGroup", ctx_r1.topUpForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngForOf", ctx_r1.quickAmounts);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.summary);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate2"]("Enter between R", (ctx_r1.summary == null ? null : ctx_r1.summary.limits == null ? null : ctx_r1.summary.limits.topUpMinimum) ?? 10, " and R", (ctx_r1.summary == null ? null : ctx_r1.summary.limits == null ? null : ctx_r1.summary.limits.topUpMaximum) ?? 50000);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("disabled", ctx_r1.topUpForm.invalid || ctx_r1.busy["topUp"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.busy["topUp"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", !ctx_r1.busy["topUp"]);
  }
}
function WalletComponent_div_59_div_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 81)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](2, "warning");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](4, "You're not a member of any stokvel yet. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](5, "a", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](6, "Browse stokvels");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](7, " to join one.");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
  }
}
function WalletComponent_div_59_form_12_mat_option_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "mat-option", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](2, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const s_r13 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("value", s_r13.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate2"](" ", s_r13.name, " \u00B7 R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind1"](2, 3, s_r13.monthlyContribution), "/month ");
  }
}
function WalletComponent_div_59_form_12_div_14_div_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 98)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](2, "Referral credit");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](5, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"]("\u2212R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](5, 1, ctx_r1.quote.referralCreditApplied, "1.2-2"));
  }
}
function WalletComponent_div_59_form_12_div_14_div_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 99);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](2, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](3, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](4, "a", 100);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_div_59_form_12_div_14_div_20_Template_a_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r14);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.setTab("top-up"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](5, "top up");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](6, " first. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate2"](" Your wallet holds R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](2, 2, ctx_r1.quote.walletBalance, "1.2-2"), ": R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](3, 5, ctx_r1.quote.shortfall, "1.2-2"), " short. Pay by card or EFT, or ");
  }
}
function WalletComponent_div_59_form_12_div_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 93)(1, "div", 94)(2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](3, "Contribution");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](6, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](7, "div", 94)(8, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](9, "Platform fee");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](10, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](12, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](13, WalletComponent_div_59_form_12_div_14_div_13_Template, 6, 4, "div", 95);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](14, "div", 96)(15, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](16, "Total");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](17, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](19, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](20, WalletComponent_div_59_form_12_div_14_div_20_Template, 7, 8, "div", 97);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"]("R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](6, 5, ctx_r1.quote.amount, "1.2-2"));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"]("R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](12, 8, ctx_r1.quote.grossFee, "1.2-2"));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.quote.referralCreditApplied > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"]("R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](19, 11, ctx_r1.quote.total, "1.2-2"));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", !ctx_r1.quote.coveredByWallet);
  }
}
function WalletComponent_div_59_form_12_p_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "p", 101)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](2, "error_outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"](" ", ctx_r1.quoteError);
  }
}
function WalletComponent_div_59_form_12_mat_spinner_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](0, "mat-spinner", 76);
  }
}
function WalletComponent_div_59_form_12_mat_icon_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1, "account_balance_wallet");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
}
function WalletComponent_div_59_form_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "form", 83)(1, "mat-form-field", 67)(2, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](3, "Stokvel");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](4, "mat-select", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](5, WalletComponent_div_59_form_12_mat_option_5_Template, 3, 5, "mat-option", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](6, "mat-icon", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](7, "groups");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](8, "mat-form-field", 67)(9, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](10, "Contribution");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](11, "span", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](12, "R\u00A0");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](13, "input", 87);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](14, WalletComponent_div_59_form_12_div_14_Template, 21, 14, "div", 88)(15, WalletComponent_div_59_form_12_p_15_Template, 4, 1, "p", 89);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](16, "div", 71)(17, "button", 90);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_div_59_form_12_Template_button_click_17_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r12);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.contributeByCard());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](18, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](19, "credit_card");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](20);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](21, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](22, "button", 91);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_div_59_form_12_Template_button_click_22_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r12);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.contributeFromWallet());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](23, WalletComponent_div_59_form_12_mat_spinner_23_Template, 1, 0, "mat-spinner", 74)(24, WalletComponent_div_59_form_12_mat_icon_24_Template, 2, 0, "mat-icon", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](25, " Pay from wallet ");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("formGroup", ctx_r1.contributeForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngForOf", ctx_r1.stokvels);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.quote);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.quoteError);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("disabled", ctx_r1.contributeForm.invalid || !ctx_r1.quote || ctx_r1.busy["contributeCard"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"](" Pay ", ctx_r1.quote ? "R" + _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](21, 9, ctx_r1.quote.total, "1.2-2") : "", " by card / EFT ");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("disabled", !(ctx_r1.quote == null ? null : ctx_r1.quote.coveredByWallet) || ctx_r1.busy["contribute"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.busy["contribute"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", !ctx_r1.busy["contribute"]);
  }
}
function WalletComponent_div_59_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 28)(1, "mat-card", 62)(2, "mat-card-header")(3, "div", 77)(4, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](5, "savings");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](6, "mat-card-title");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](7, "Contribute to a stokvel");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](8, "mat-card-subtitle");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](9, "Pay from your wallet, or by card or EFT");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](10, "mat-card-content");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](11, WalletComponent_div_59_div_11_Template, 8, 0, "div", 78)(12, WalletComponent_div_59_form_12_Template, 26, 12, "form", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](13, "app-debit-orders", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.stokvels.length === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.stokvels.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("stokvels", ctx_r1.stokvels);
  }
}
function WalletComponent_div_60_div_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 106)(1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](2, "Your ID number and a selfie, checked with Home Affairs.");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](3, "a", 115);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"](" ", ctx_r1.summary.withdrawals.kycStatus === "PENDING" ? "Continue verification" : "Verify identity", " ");
  }
}
function WalletComponent_div_60_div_26_span_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "span", 118);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵclassProp"]("ok", ctx_r1.bankAccount.verification === "VERIFIED");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](ctx_r1.verificationLabel(ctx_r1.bankAccount.verification));
  }
}
function WalletComponent_div_60_div_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 116)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](3, WalletComponent_div_60_div_26_span_3_Template, 2, 3, "span", 117);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](4, "button", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_div_60_div_26_Template_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r16);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.editBank());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](5, "Change");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate3"]("", ctx_r1.bankAccount.bankName, " ****", ctx_r1.bankAccount.last4, " \u00B7 ", ctx_r1.bankAccount.accountHolder);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.bankAccount.verificationRequired);
  }
}
function WalletComponent_div_60_button_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "button", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_div_60_button_27_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r17);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.editBank());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1, " Add bank account ");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
}
function WalletComponent_div_60_form_28_mat_option_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "mat-option", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const b_r19 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("value", b_r19.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](b_r19.name);
  }
}
function WalletComponent_div_60_form_28_mat_hint_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "mat-hint");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1, "A new account must be verified again before payouts go to it.");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
}
function WalletComponent_div_60_form_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "form", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("ngSubmit", function WalletComponent_div_60_form_28_Template_form_ngSubmit_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r18);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.saveBank());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](1, "mat-form-field", 67)(2, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](3, "Account holder (as at your bank)");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](4, "input", 119);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](5, "mat-form-field", 67)(6, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](7, "Bank");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](8, "mat-select", 120);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](9, WalletComponent_div_60_form_28_mat_option_9_Template, 2, 2, "mat-option", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](10, "mat-form-field", 67)(11, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](12, "Account type");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](13, "mat-select", 121)(14, "mat-option", 122);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](15, "Savings");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](16, "mat-option", 123);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](17, "Cheque / current");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](18, "mat-option", 124);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](19, "Transmission");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](20, "mat-form-field", 67)(21, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](22, "Account number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](23, "input", 125);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](24, WalletComponent_div_60_form_28_mat_hint_24_Template, 2, 0, "mat-hint", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](25, "div", 71)(26, "button", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_div_60_form_28_Template_button_click_26_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r18);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.editingBank = false);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](27, "Cancel");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](28, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](29, "Save");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("formGroup", ctx_r1.bankForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngForOf", ctx_r1.banks);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.bankAccount);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("disabled", ctx_r1.bankForm.invalid || ctx_r1.busy["bank"]);
  }
}
function WalletComponent_div_60_li_29_div_6_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](3, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](4, "button", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_div_60_li_29_div_6_ng_container_2_Template_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r20);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.payBankCheck());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](6, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](7, "button", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_div_60_li_29_div_6_ng_container_2_Template_button_click_7_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r20);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.checkBankCheckPayment());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](8, "I've paid");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"]("Pay R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](3, 3, ctx_r1.bankCheck == null ? null : ctx_r1.bankCheck.price, "1.2-2"), " for the check, then come back here.");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"]("Pay R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](6, 6, ctx_r1.bankCheck == null ? null : ctx_r1.bankCheck.price, "1.2-2"));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("disabled", ctx_r1.busy["bankCheckStatus"]);
  }
}
function WalletComponent_div_60_li_29_div_6_ng_container_3_mat_spinner_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](0, "mat-spinner", 76);
  }
}
function WalletComponent_div_60_li_29_div_6_ng_container_3_p_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "p", 131);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](ctx_r1.bankCheck == null ? null : ctx_r1.bankCheck.message);
  }
}
function WalletComponent_div_60_li_29_div_6_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](2, "Enter the ID number you verified your identity with. Your bank checks the account is open and in that ID number.");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](3, "form", 112);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("ngSubmit", function WalletComponent_div_60_li_29_div_6_ng_container_3_Template_form_ngSubmit_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r21);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.submitBankCheck());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](4, "mat-form-field", 113)(5, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](6, "SA ID number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](7, "input", 129);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](8, "button", 130);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](9, WalletComponent_div_60_li_29_div_6_ng_container_3_mat_spinner_9_Template, 1, 0, "mat-spinner", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](10, " Check my account ");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](11, WalletComponent_div_60_li_29_div_6_ng_container_3_p_11_Template, 2, 1, "p", 111);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("formGroup", ctx_r1.idForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("disabled", ctx_r1.idForm.invalid || ctx_r1.busy["bankSubmit"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.busy["bankSubmit"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.bankCheck == null ? null : ctx_r1.bankCheck.message);
  }
}
function WalletComponent_div_60_li_29_div_6_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](2, "Your bank couldn't decide automatically. iKage is reviewing it and will let you know.");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerEnd"]();
  }
}
function WalletComponent_div_60_li_29_div_6_ng_container_5_p_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "p", 101);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1, " Your bank couldn't confirm this account is open and in your name. Check the details, or add an account in your own name. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
}
function WalletComponent_div_60_li_29_div_6_ng_container_5_span_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "span", 131);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1, " Verify your identity first.");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
}
function WalletComponent_div_60_li_29_div_6_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](1, WalletComponent_div_60_li_29_div_6_ng_container_5_p_1_Template, 2, 0, "p", 89);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](4, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](5, "button", 132);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_div_60_li_29_div_6_ng_container_5_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r22);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.startBankCheck());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](6, "Verify bank account");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](7, WalletComponent_div_60_li_29_div_6_ng_container_5_span_7_Template, 2, 0, "span", 111);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.bankAccount.verification === "FAILED");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"]("A one-off R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](4, 4, (ctx_r1.bankCheck == null ? null : ctx_r1.bankCheck.price) ?? 21, "1.2-2"), " check, paid through Stitch, so that payouts only go to your own account.");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("disabled", ctx_r1.has("KYC_REQUIRED") || ctx_r1.busy["bankCheck"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.has("KYC_REQUIRED"));
  }
}
function WalletComponent_div_60_li_29_div_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 106);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerStart"](1, 126);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](2, WalletComponent_div_60_li_29_div_6_ng_container_2_Template, 9, 9, "ng-container", 127)(3, WalletComponent_div_60_li_29_div_6_ng_container_3_Template, 12, 4, "ng-container", 127)(4, WalletComponent_div_60_li_29_div_6_ng_container_4_Template, 3, 0, "ng-container", 127)(5, WalletComponent_div_60_li_29_div_6_ng_container_5_Template, 8, 7, "ng-container", 128);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngSwitch", ctx_r1.bankCheck == null ? null : ctx_r1.bankCheck.orderStatus);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngSwitchCase", "AWAITING_PAYMENT");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngSwitchCase", "PAID");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngSwitchCase", "REVIEW");
  }
}
function WalletComponent_div_60_li_29_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "li")(1, "div", 104)(2, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](4, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](5, "Your bank confirms the account is yours");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](6, WalletComponent_div_60_li_29_div_6_Template, 6, 4, "div", 105);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵclassProp"]("done", (ctx_r1.bankAccount == null ? null : ctx_r1.bankAccount.verification) === "VERIFIED");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"]((ctx_r1.bankAccount == null ? null : ctx_r1.bankAccount.verification) === "VERIFIED" ? "check_circle" : "radio_button_unchecked");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.bankAccount && ctx_r1.bankAccount.verification !== "VERIFIED" && !ctx_r1.editingBank);
  }
}
function WalletComponent_div_60_p_37_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "p", 131);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](2, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"](" Your new bank account can be paid from ", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](2, 1, ctx_r1.bankAccount == null ? null : ctx_r1.bankAccount.usableFrom, "d MMM, HH:mm"), ". ");
  }
}
function WalletComponent_div_60_mat_spinner_52_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](0, "mat-spinner", 76);
  }
}
function WalletComponent_div_60_mat_card_54_div_5_span_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "span", 131);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1, "\u00B7 stokvel payout");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
}
function WalletComponent_div_60_mat_card_54_div_5_span_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const w_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"](" \u00B7 ", w_r23.failureReason);
  }
}
function WalletComponent_div_60_mat_card_54_div_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 36)(1, "div", 59)(2, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](3, "account_balance");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](4, "div", 38)(5, "div", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](7, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](8, WalletComponent_div_60_mat_card_54_div_5_span_8_Template, 2, 0, "span", 111);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](9, "div", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](11, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](12, WalletComponent_div_60_mat_card_54_div_5_span_12_Template, 2, 1, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](13, "span", 118);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const w_r23 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵclassProp"]("debit", w_r23.status !== "FAILED");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate2"](" R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](7, 12, w_r23.amount, "1.2-2"), " to ", w_r23.destination, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", w_r23.source === "ROTATION");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](11, 15, w_r23.createdAt, "d MMM y, HH:mm"));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", w_r23.failureReason);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵclassProp"]("ok", w_r23.status === "PAID")("bad", w_r23.status === "FAILED");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](ctx_r1.withdrawalStatusLabel(w_r23));
  }
}
function WalletComponent_div_60_mat_card_54_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "mat-card", 133)(1, "mat-card-header")(2, "mat-card-title");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](3, "Withdrawals");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](4, "mat-card-content");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](5, WalletComponent_div_60_mat_card_54_div_5_Template, 15, 18, "div", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngForOf", ctx_r1.withdrawalList);
  }
}
function WalletComponent_div_60_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 28)(1, "mat-card", 62)(2, "mat-card-header")(3, "div", 102)(4, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](5, "account_balance");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](6, "mat-card-title");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](7, "Withdraw to your bank account");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](8, "mat-card-subtitle");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](9, "Your bank confirms the account is yours before anything is paid into it");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](10, "mat-card-content")(11, "ol", 103)(12, "li")(13, "div", 104)(14, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](16, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](17, "Verify your identity");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](18, WalletComponent_div_60_div_18_Template, 5, 1, "div", 105);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](19, "li")(20, "div", 104)(21, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](22);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](23, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](24, "Your bank account");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](25, "div", 106);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](26, WalletComponent_div_60_div_26_Template, 6, 4, "div", 107)(27, WalletComponent_div_60_button_27_Template, 2, 0, "button", 108)(28, WalletComponent_div_60_form_28_Template, 30, 4, "form", 109);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](29, WalletComponent_div_60_li_29_Template, 7, 4, "li", 110);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](30, "li")(31, "div", 104)(32, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](33, "payments");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](34, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](35, "Withdraw");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](36, "div", 106);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](37, WalletComponent_div_60_p_37_Template, 3, 4, "p", 111);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](38, "form", 112);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("ngSubmit", function WalletComponent_div_60_Template_form_ngSubmit_38_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r15);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.withdraw());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](39, "mat-form-field", 113)(40, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](41, "Amount");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](42, "span", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](43, "R\u00A0");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](44, "input", 87);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](45, "mat-hint");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](46);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](47, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](48, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](49, "button", 90);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_div_60_Template_button_click_49_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r15);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.withdrawForm.get("amount").setValue(ctx_r1.summary.balance));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](50, "All");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](51, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](52, WalletComponent_div_60_mat_spinner_52_Template, 1, 0, "mat-spinner", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](53, " Withdraw ");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()()()()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](54, WalletComponent_div_60_mat_card_54_Template, 6, 1, "mat-card", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵclassProp"]("done", !ctx_r1.has("KYC_REQUIRED"));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](ctx_r1.has("KYC_REQUIRED") ? "radio_button_unchecked" : "check_circle");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.has("KYC_REQUIRED"));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵclassProp"]("done", !!ctx_r1.bankAccount && !ctx_r1.editingBank);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](ctx_r1.bankAccount && !ctx_r1.editingBank ? "check_circle" : "radio_button_unchecked");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.bankAccount && !ctx_r1.editingBank);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", !ctx_r1.bankAccount && !ctx_r1.editingBank);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.editingBank);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.bankAccount == null ? null : ctx_r1.bankAccount.verificationRequired);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.has("BANK_ACCOUNT_COOLING_OFF"));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("formGroup", ctx_r1.withdrawForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate2"]("From R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](47, 19, ctx_r1.summary.limits.withdrawalMinimum, "1.0-0"), "; you have R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](48, 22, ctx_r1.summary.balance, "1.2-2"));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("disabled", ctx_r1.summary.balance < ctx_r1.summary.limits.withdrawalMinimum);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("disabled", !ctx_r1.canWithdraw || ctx_r1.withdrawForm.invalid || ctx_r1.busy["withdraw"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.busy["withdraw"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.withdrawalList.length > 0);
  }
}
function WalletComponent_div_61_ng_container_8_div_1_th_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "th", 150);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1, "Date");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
}
function WalletComponent_div_61_ng_container_8_div_1_td_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "td", 151);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](2, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const e_r25 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](2, 1, e_r25.createdAt, "d MMM y, HH:mm"));
  }
}
function WalletComponent_div_61_ng_container_8_div_1_th_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "th", 150);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1, "Description");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
}
function WalletComponent_div_61_ng_container_8_div_1_td_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "td", 151);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const e_r26 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate"](e_r26.description || e_r26.reference);
  }
}
function WalletComponent_div_61_ng_container_8_div_1_th_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "th", 152);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1, "Amount");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
}
function WalletComponent_div_61_ng_container_8_div_1_td_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "td", 153);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](2, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const e_r27 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵclassProp"]("credit", ctx_r1.isCredit(e_r27))("debit", !ctx_r1.isCredit(e_r27));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate2"](" ", ctx_r1.isCredit(e_r27) ? "+" : "\u2212", "R", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](2, 6, e_r27.amount, "1.2-2"), " ");
  }
}
function WalletComponent_div_61_ng_container_8_div_1_th_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "th", 152);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1, "Balance");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
}
function WalletComponent_div_61_ng_container_8_div_1_td_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "td", 153);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipe"](2, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const e_r28 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtextInterpolate1"](" ", e_r28.balanceAfterTransaction != null ? "R" + _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpipeBind2"](2, 1, e_r28.balanceAfterTransaction, "1.2-2") : "\u2014", " ");
  }
}
function WalletComponent_div_61_ng_container_8_div_1_tr_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](0, "tr", 154);
  }
}
function WalletComponent_div_61_ng_container_8_div_1_tr_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](0, "tr", 155);
  }
}
function WalletComponent_div_61_ng_container_8_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 136)(1, "table", 137);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerStart"](2, 138);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](3, WalletComponent_div_61_ng_container_8_div_1_th_3_Template, 2, 0, "th", 139)(4, WalletComponent_div_61_ng_container_8_div_1_td_4_Template, 3, 4, "td", 140);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerStart"](5, 141);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](6, WalletComponent_div_61_ng_container_8_div_1_th_6_Template, 2, 0, "th", 139)(7, WalletComponent_div_61_ng_container_8_div_1_td_7_Template, 2, 1, "td", 140);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerStart"](8, 142);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](9, WalletComponent_div_61_ng_container_8_div_1_th_9_Template, 2, 0, "th", 143)(10, WalletComponent_div_61_ng_container_8_div_1_td_10_Template, 3, 9, "td", 144);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerStart"](11, 145);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](12, WalletComponent_div_61_ng_container_8_div_1_th_12_Template, 2, 0, "th", 143)(13, WalletComponent_div_61_ng_container_8_div_1_td_13_Template, 3, 4, "td", 146);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](14, WalletComponent_div_61_ng_container_8_div_1_tr_14_Template, 1, 0, "tr", 147)(15, WalletComponent_div_61_ng_container_8_div_1_tr_15_Template, 1, 0, "tr", 148);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](16, "mat-paginator", 149);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("page", function WalletComponent_div_61_ng_container_8_div_1_Template_mat_paginator_page_16_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r24);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.onPage($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const h_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("dataSource", h_r29.content);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("matHeaderRowDef", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpureFunction0"](7, _c0));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("matRowDefColumns", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpureFunction0"](8, _c0));
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("length", h_r29.totalElements)("pageIndex", h_r29.page)("pageSize", h_r29.size)("pageSizeOptions", _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵpureFunction0"](9, _c1));
  }
}
function WalletComponent_div_61_ng_container_8_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 61)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](2, "history");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](4, "No transactions yet.");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](5, "button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_div_61_ng_container_8_ng_template_2_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r30);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx_r1.setTab("top-up"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](6, "Top up");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
  }
}
function WalletComponent_div_61_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](1, WalletComponent_div_61_ng_container_8_div_1_Template, 17, 10, "div", 135)(2, WalletComponent_div_61_ng_container_8_ng_template_2_Template, 7, 0, "ng-template", null, 2, _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const h_r29 = ctx.ngIf;
    const emptyHistory_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵreference"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", h_r29.content.length > 0)("ngIfElse", emptyHistory_r31);
  }
}
function WalletComponent_div_61_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "div", 28)(1, "mat-card", 134)(2, "mat-card-header")(3, "mat-card-title");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](4, "Statement");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](5, "mat-card-subtitle");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](6, "Everything in and out of your wallet");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](7, "mat-card-content");
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](8, WalletComponent_div_61_ng_container_8_Template, 4, 2, "ng-container", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx_r1.history);
  }
}
const TABS = ['overview', 'top-up', 'contribute', 'withdraw', 'history'];
/**
 * The member's wallet: balance, top-ups and contributions through Stitch, withdrawals to their bank
 * account, and the statement. Opens on a tab with ?tab=top-up|contribute|withdraw|history.
 */
class WalletComponent {
  constructor(fb, wallet, stokvelService, userService, dialog, snack, route) {
    this.fb = fb;
    this.wallet = wallet;
    this.stokvelService = stokvelService;
    this.userService = userService;
    this.dialog = dialog;
    this.snack = snack;
    this.route = route;
    this.activeTab = 'overview';
    this.banks = _models_wallet__WEBPACK_IMPORTED_MODULE_16__.PAYOUT_BANKS;
    this.quickAmounts = [100, 200, 500, 1000];
    this.summary = null;
    this.loading = true;
    this.recent = [];
    this.openPayments = [];
    this.history = null;
    this.stokvels = [];
    this.withdrawalList = [];
    this.bankCheck = null;
    this.editingBank = false;
    this.quote = null;
    this.quoteError = null;
    this.contributionRequestId = _services_wallet_wallet_service__WEBPACK_IMPORTED_MODULE_15__.WalletService.newRequestId();
    this.busy = {};
    this.destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_3__.Subject();
    this.topUpForm = this.fb.group({
      amount: [null, [_angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.min(10), _angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.max(50000)]]
    });
    this.contributeForm = this.fb.group({
      stokvelId: [null, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.required],
      amount: [null, [_angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.min(1)]]
    });
    this.bankForm = this.fb.group({
      accountHolder: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.minLength(2)]],
      bankName: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.required],
      accountType: ['SAVINGS', _angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.required],
      accountNumber: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.pattern(/^[\d\s-]{6,20}$/)]]
    });
    this.idForm = this.fb.group({
      idNumber: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.pattern(/^\d{13}$/)]]
    });
    this.withdrawForm = this.fb.group({
      amount: [null, [_angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.min(20)]]
    });
  }
  ngOnInit() {
    this.route.queryParamMap.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_12__.takeUntil)(this.destroy$)).subscribe(p => {
      const tab = p.get('tab');
      if (tab && TABS.includes(tab)) this.setTab(tab);
    });
    this.userService.user$.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.filter)(u => !!u?.id), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_11__.switchMap)(u => this.stokvelService.getUserStokvels(u.id).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.of)([])))), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_12__.takeUntil)(this.destroy$)).subscribe(list => this.stokvels = list);
    // Prefill the monthly contribution, and quote amount + fee as the member types.
    this.contributeForm.get('stokvelId').valueChanges.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_12__.takeUntil)(this.destroy$)).subscribe(id => {
      const s = this.stokvels.find(x => x.id === id);
      if (s?.monthlyContribution && !this.contributeForm.get('amount').value) {
        this.contributeForm.get('amount').setValue(s.monthlyContribution);
      }
    });
    this.contributeForm.valueChanges.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_8__.debounceTime)(350), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_11__.switchMap)(({
      stokvelId,
      amount
    }) => {
      this.contributionRequestId = _services_wallet_wallet_service__WEBPACK_IMPORTED_MODULE_15__.WalletService.newRequestId(); // a different contribution now
      this.quoteError = null;
      if (!stokvelId || !(amount > 0)) return (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.of)(null);
      return this.wallet.quoteContribution(stokvelId, amount).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(e => {
        this.quoteError = msg(e);
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.of)(null);
      }));
    }), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_12__.takeUntil)(this.destroy$)).subscribe(q => this.quote = q);
    this.wallet.changed$.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_12__.takeUntil)(this.destroy$)).subscribe(() => this.refresh());
    this.refresh();
  }
  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
    this.bankPoll?.unsubscribe();
  }
  setTab(tab) {
    this.activeTab = tab;
    if (tab === 'history') this.loadHistory(0);
    if (tab === 'withdraw') this.loadWithdrawals();
  }
  refresh() {
    (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.forkJoin)({
      summary: this.wallet.summary(),
      recent: this.wallet.statement(0, 5).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.of)(null))),
      checkouts: this.wallet.recentCheckouts(10).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.of)([])))
    }).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_10__.finalize)(() => this.loading = false)).subscribe({
      next: ({
        summary,
        recent,
        checkouts
      }) => {
        this.summary = summary;
        this.recent = recent?.content ?? [];
        this.openPayments = checkouts.filter(c => c.status === 'AWAITING_PAYMENT');
        this.topUpForm.get('amount').setValidators([_angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.min(summary.limits.topUpMinimum), _angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.max(summary.limits.topUpMaximum)]);
        this.withdrawForm.get('amount').setValidators([_angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.min(summary.limits.withdrawalMinimum), _angular_forms__WEBPACK_IMPORTED_MODULE_2__.Validators.max(summary.balance)]);
        this.topUpForm.get('amount').updateValueAndValidity({
          emitEvent: false
        });
        this.withdrawForm.get('amount').updateValueAndValidity({
          emitEvent: false
        });
        if (this.activeTab === 'history') this.loadHistory(this.history?.page ?? 0);
        if (this.activeTab === 'withdraw') this.loadWithdrawals();
      },
      error: e => this.snack.open(msg(e, 'Could not load your wallet.'), 'Close', {
        duration: 5000
      })
    });
  }
  // ── Top up ───────────────────────────────────────────────────────────────
  topUp() {
    if (this.topUpForm.invalid) return;
    this.run('topUp', this.wallet.topUp(Number(this.topUpForm.value.amount)), checkout => {
      this.topUpForm.reset();
      this.openCheckout(checkout, 'Top up your wallet');
    });
  }
  resume(c) {
    this.openCheckout(c, purposeTitle(c));
  }
  cancelPayment(c) {
    this.run('cancel-' + c.paymentRef, this.wallet.cancelCheckout(c.paymentRef), result => {
      this.snack.open(result.message || 'Payment cancelled.', 'Close', {
        duration: 4000
      });
      this.refresh();
    });
  }
  // ── Contribute ───────────────────────────────────────────────────────────
  contributeFromWallet() {
    const {
      stokvelId,
      amount
    } = this.contributeForm.value;
    const quote = this.quote;
    if (!quote?.coveredByWallet) return;
    this.run('contribute', this.wallet.contributeFromWallet(stokvelId, Number(amount), this.contributionRequestId), () => {
      this.snack.open(`R${fmt(quote.amount)} contributed to ${quote.stokvelName}.`, 'Close', {
        duration: 5000
      });
      this.contributeForm.reset();
      this.quote = null;
      this.refresh();
    });
  }
  contributeByCard() {
    const {
      stokvelId,
      amount
    } = this.contributeForm.value;
    if (this.contributeForm.invalid) return;
    this.run('contributeCard', this.wallet.payContribution(stokvelId, Number(amount)), checkout => {
      const name = this.stokvels.find(s => s.id === stokvelId)?.name ?? 'your stokvel';
      this.openCheckout(checkout, `Contribute to ${name}`, () => {
        this.contributeForm.reset();
        this.quote = null;
      });
    });
  }
  // ── Withdraw ─────────────────────────────────────────────────────────────
  get bankAccount() {
    return this.summary?.withdrawals.bankAccount ?? null;
  }
  has(blocker) {
    return !!this.summary?.withdrawals.blockers.includes(blocker);
  }
  /** Identity and bank account are in order (the amount is the form's to check). */
  get canWithdraw() {
    return !!this.summary && this.summary.withdrawals.blockers.every(b => b === 'BALANCE_BELOW_MINIMUM');
  }
  loadWithdrawals() {
    this.wallet.withdrawals(10).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.of)([]))).subscribe(list => this.withdrawalList = list);
    const account = this.bankAccount;
    if (account && account.verificationRequired && account.verification !== 'VERIFIED') {
      this.wallet.bankVerification().pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.of)(null))).subscribe(v => this.bankCheck = v);
    } else {
      this.bankCheck = null;
    }
  }
  editBank() {
    const a = this.bankAccount;
    this.bankForm.reset({
      accountHolder: a?.accountHolder ?? '',
      bankName: a?.bankName ?? '',
      accountType: a?.accountType ?? 'SAVINGS',
      accountNumber: ''
    });
    this.editingBank = true;
  }
  saveBank() {
    if (this.bankForm.invalid) return;
    const v = this.bankForm.value;
    const bank = this.banks.find(b => b.name === v.bankName);
    this.run('bank', this.wallet.saveBankAccount({
      accountHolder: v.accountHolder.trim(),
      bankName: bank.name,
      branchCode: bank.branchCode,
      accountType: v.accountType,
      accountNumber: String(v.accountNumber).replace(/[\s-]/g, '')
    }), saved => {
      this.editingBank = false;
      this.snack.open(saved.verificationRequired && saved.verification !== 'VERIFIED' ? 'Bank account saved. Next, your bank confirms it is yours.' : 'Bank account saved.', 'Close', {
        duration: 5000
      });
      this.refresh();
    });
  }
  /** Starts (or resumes) the bank's check; while it awaits payment, open Stitch and follow it. */
  startBankCheck() {
    this.run('bankCheck', this.wallet.startBankVerification(), v => {
      this.bankCheck = v;
      if (v.orderStatus === 'AWAITING_PAYMENT' && v.paymentUrl) {
        this.wallet.openPaymentPage(v.paymentUrl);
        this.followBankCheckPayment();
      }
    });
  }
  payBankCheck() {
    if (!this.bankCheck?.paymentUrl) return;
    this.wallet.openPaymentPage(this.bankCheck.paymentUrl);
    this.followBankCheckPayment();
  }
  checkBankCheckPayment() {
    this.run('bankCheckStatus', this.wallet.bankVerification(), v => this.bankCheck = v);
  }
  submitBankCheck() {
    const orderId = this.bankCheck?.orderId;
    if (this.idForm.invalid || !orderId) return;
    this.run('bankSubmit', this.wallet.submitBankVerification(orderId, this.idForm.value.idNumber), v => {
      this.bankCheck = v;
      if (v.message) this.snack.open(v.message, 'Close', {
        duration: 6000
      });
      if (v.verification === 'VERIFIED') this.idForm.reset();
      this.refresh();
    });
  }
  withdraw() {
    if (this.withdrawForm.invalid) return;
    this.run('withdraw', this.wallet.withdraw(Number(this.withdrawForm.value.amount)), w => {
      this.snack.open(w.status === 'FAILED' ? `The withdrawal failed (${w.failureReason}); the money is back in your wallet.` : `R${fmt(w.amount)} is on its way to ${w.destination}.`, 'Close', {
        duration: 6000
      });
      this.withdrawForm.reset();
      this.refresh();
    });
  }
  followBankCheckPayment() {
    this.bankPoll?.unsubscribe();
    const until = Date.now() + 15 * 60 * 1000;
    this.bankPoll = (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.timer)(4000, 4000).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_11__.switchMap)(() => this.wallet.bankVerification().pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.of)(null)))), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_9__.filter)(v => !!v), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_13__.takeWhile)(v => v.orderStatus === 'AWAITING_PAYMENT' && Date.now() < until, true), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_12__.takeUntil)(this.destroy$)).subscribe(v => this.bankCheck = v);
  }
  // ── History ──────────────────────────────────────────────────────────────
  loadHistory(page, size = this.history?.size ?? 20) {
    this.wallet.statement(page, size).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.of)(null))).subscribe(p => this.history = p);
  }
  onPage(e) {
    this.loadHistory(e.pageIndex, e.pageSize);
  }
  // ── Display helpers ──────────────────────────────────────────────────────
  isCredit(e) {
    return e.type === 'CREDIT' || e.type === 'DEBIT_REVERSAL';
  }
  withdrawalStatusLabel(w) {
    return {
      PENDING: 'Sending',
      SUBMITTED: 'On its way',
      PAID: 'Paid',
      FAILED: 'Failed, refunded'
    }[w.status];
  }
  verificationLabel(v) {
    return {
      UNVERIFIED: 'Not verified',
      PENDING: 'Verification in progress',
      VERIFIED: 'Verified',
      REVIEW: 'Being reviewed',
      FAILED: 'Not confirmed by the bank'
    }[v ?? ''] ?? '';
  }
  // ── Plumbing ─────────────────────────────────────────────────────────────
  openCheckout(checkout, title, onPaid) {
    this.dialog.open(_checkout_dialog_checkout_dialog_component__WEBPACK_IMPORTED_MODULE_17__.CheckoutDialogComponent, {
      data: {
        checkout,
        title
      },
      width: '480px',
      maxWidth: '95vw'
    }).afterClosed().subscribe(result => {
      if (result && (result.status === 'COMPLETED' || result.status === 'PAID')) onPaid?.();
      this.refresh();
    });
  }
  run(key, call, next) {
    if (this.busy[key]) return;
    this.busy[key] = true;
    call.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_10__.finalize)(() => this.busy[key] = false)).subscribe({
      next,
      error: e => this.snack.open(msg(e), 'Close', {
        duration: 6000
      })
    });
  }
  static #_ = _staticBlock = () => (this.ɵfac = function WalletComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || WalletComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵdirectiveInject"](_services_wallet_wallet_service__WEBPACK_IMPORTED_MODULE_15__.WalletService), _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵdirectiveInject"](_services_stokvel_stokvel_service__WEBPACK_IMPORTED_MODULE_21__.StokvelService), _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵdirectiveInject"](_services_user_user_service_service__WEBPACK_IMPORTED_MODULE_22__.UserService), _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵdirectiveInject"](_angular_material_dialog__WEBPACK_IMPORTED_MODULE_23__.MatDialog), _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵdirectiveInject"](_angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_24__.MatSnackBar), _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_25__.ActivatedRoute));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵdefineComponent"]({
    type: WalletComponent,
    selectors: [["app-wallet"]],
    decls: 62,
    vars: 18,
    consts: [["balanceLoading", ""], ["noTx", ""], ["emptyHistory", ""], [1, "wallet-container"], [1, "wallet-header"], [1, "wallet-hero"], [1, "hero-bg"], [1, "floating-shape", "s1"], [1, "floating-shape", "s2"], [1, "floating-shape", "s3"], [1, "wallet-hero-content"], [1, "hero-text"], [1, "wallet-title"], [1, "wallet-subtitle"], [1, "wallet-balance-card"], [1, "balance-label"], [1, "balance-amount"], [4, "ngIf", "ngIfElse"], ["class", "balance-extra", 4, "ngIf"], [1, "balance-actions"], ["mat-raised-button", "", "color", "primary", 3, "click"], ["mat-raised-button", "", "color", "accent", 3, "click"], ["mat-stroked-button", "", 1, "light-btn", 3, "click"], [1, "wallet-tabs"], [1, "wallet-tab", 3, "click"], ["class", "wallet-content", 4, "ngIf"], [1, "balance-extra"], [4, "ngIf"], [1, "wallet-content"], ["class", "glass-card open-payments", 4, "ngIf"], ["class", "overview-grid", 4, "ngIf"], [1, "recent-tx-card", "glass-card"], ["mat-button", "", "color", "primary", 3, "click"], ["class", "tx-list", 4, "ngIf", "ngIfElse"], [1, "glass-card", "open-payments"], ["class", "tx-item", 4, "ngFor", "ngForOf"], [1, "tx-item"], [1, "tx-icon", "pending"], [1, "tx-details"], [1, "tx-desc"], ["class", "tx-date", 4, "ngIf"], [1, "row-actions"], ["mat-button", "", 3, "click", "disabled"], ["mat-flat-button", "", "color", "primary", 3, "click"], [1, "tx-date"], [1, "overview-grid"], [1, "stat-card", "glass-card"], [1, "stat-icon-wrap", "green"], [1, "stat-val"], [1, "stat-sub"], [1, "stat-icon-wrap", "blue"], ["routerLink", "/pricing"], ["class", "stat-card glass-card", 4, "ngIf"], [1, "stat-card", "glass-card", "action-card", 3, "click"], [1, "stat-icon-wrap", "orange"], ["class", "stat-sub", 4, "ngIf"], ["mat-stroked-button", "", "color", "primary", 1, "mt-8"], [1, "stat-icon-wrap", "purple"], [1, "tx-list"], [1, "tx-icon"], [1, "tx-amount"], [1, "no-tx"], [1, "form-card", "glass-card"], [1, "form-header-icon", "green"], [1, "wallet-form", 3, "ngSubmit", "formGroup"], [1, "quick-amounts"], ["mat-stroked-button", "", "type", "button", 3, "click", 4, "ngFor", "ngForOf"], ["appearance", "outline", 1, "full-width"], ["matTextPrefix", ""], ["matInput", "", "type", "number", "inputmode", "decimal", "formControlName", "amount", "placeholder", "e.g. 500"], [1, "wallet-info-chip"], [1, "form-actions"], ["mat-button", "", "type", "button", 3, "click"], ["mat-raised-button", "", "color", "primary", "type", "submit", 3, "disabled"], ["diameter", "18", 4, "ngIf"], ["mat-stroked-button", "", "type", "button", 3, "click"], ["diameter", "18"], [1, "form-header-icon", "orange"], ["class", "no-stokvels-warn", 4, "ngIf"], ["class", "wallet-form", 3, "formGroup", 4, "ngIf"], [3, "stokvels"], [1, "no-stokvels-warn"], ["routerLink", "/stokvels"], [1, "wallet-form", 3, "formGroup"], ["formControlName", "stokvelId"], [3, "value", 4, "ngFor", "ngForOf"], ["matPrefix", ""], ["matInput", "", "type", "number", "inputmode", "decimal", "formControlName", "amount"], ["class", "quote", 4, "ngIf"], ["class", "error-text", 4, "ngIf"], ["mat-stroked-button", "", "type", "button", 3, "click", "disabled"], ["mat-raised-button", "", "color", "primary", "type", "button", 3, "click", "disabled"], [3, "value"], [1, "quote"], [1, "quote-row"], ["class", "quote-row credit", 4, "ngIf"], [1, "quote-row", "total"], ["class", "quote-note", 4, "ngIf"], [1, "quote-row", "credit"], [1, "quote-note"], [1, "link", 3, "click"], [1, "error-text"], [1, "form-header-icon", "blue"], [1, "steps"], [1, "step-head"], ["class", "step-body", 4, "ngIf"], [1, "step-body"], ["class", "bank-summary", 4, "ngIf"], ["mat-flat-button", "", "color", "primary", 3, "click", 4, "ngIf"], ["class", "wallet-form", 3, "formGroup", "ngSubmit", 4, "ngIf"], [3, "done", 4, "ngIf"], ["class", "muted", 4, "ngIf"], [1, "inline-form", 3, "ngSubmit", "formGroup"], ["appearance", "outline"], ["class", "glass-card history-card", 4, "ngIf"], ["mat-flat-button", "", "color", "primary", "routerLink", "/kyc"], [1, "bank-summary"], ["class", "chip", 3, "ok", 4, "ngIf"], [1, "chip"], ["matInput", "", "formControlName", "accountHolder", "autocomplete", "name"], ["formControlName", "bankName"], ["formControlName", "accountType"], ["value", "SAVINGS"], ["value", "CHEQUE"], ["value", "TRANSMISSION"], ["matInput", "", "formControlName", "accountNumber", "inputmode", "numeric", "autocomplete", "off"], [3, "ngSwitch"], [4, "ngSwitchCase"], [4, "ngSwitchDefault"], ["matInput", "", "formControlName", "idNumber", "inputmode", "numeric", "maxlength", "13", "autocomplete", "off"], ["mat-flat-button", "", "color", "primary", "type", "submit", 3, "disabled"], [1, "muted"], ["mat-flat-button", "", "color", "primary", 3, "click", "disabled"], [1, "glass-card", "history-card"], [1, "history-card", "glass-card"], ["class", "tx-table-wrap", 4, "ngIf", "ngIfElse"], [1, "tx-table-wrap"], ["mat-table", "", 1, "tx-table", 3, "dataSource"], ["matColumnDef", "date"], ["mat-header-cell", "", 4, "matHeaderCellDef"], ["mat-cell", "", 4, "matCellDef"], ["matColumnDef", "description"], ["matColumnDef", "amount"], ["mat-header-cell", "", "class", "num", 4, "matHeaderCellDef"], ["mat-cell", "", "class", "num", 3, "credit", "debit", 4, "matCellDef"], ["matColumnDef", "balance"], ["mat-cell", "", "class", "num", 4, "matCellDef"], ["mat-header-row", "", 4, "matHeaderRowDef"], ["mat-row", "", 4, "matRowDef", "matRowDefColumns"], [3, "page", "length", "pageIndex", "pageSize", "pageSizeOptions"], ["mat-header-cell", ""], ["mat-cell", ""], ["mat-header-cell", "", 1, "num"], ["mat-cell", "", 1, "num"], ["mat-header-row", ""], ["mat-row", ""]],
    template: function WalletComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵgetCurrentView"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](0, "section", 3)(1, "div", 4)(2, "div", 5)(3, "div", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelement"](4, "div", 7)(5, "div", 8)(6, "div", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](7, "div", 10)(8, "div", 11)(9, "h1", 12)(10, "mat-icon");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](11, "account_balance_wallet");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](12, " My Wallet ");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](13, "p", 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](14, "Top up, contribute to your stokvels, and withdraw to your bank account");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](15, "div", 14)(16, "span", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](17, "Available balance");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](18, "h2", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](19, WalletComponent_ng_container_19_Template, 3, 4, "ng-container", 17)(20, WalletComponent_ng_template_20_Template, 1, 0, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplateRefExtractor"]);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](22, WalletComponent_div_22_Template, 3, 2, "div", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](23, "div", 19)(24, "button", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_Template_button_click_24_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx.setTab("top-up"));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](25, "mat-icon");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](26, "add");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](27, " Top up ");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](28, "button", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_Template_button_click_28_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx.setTab("contribute"));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](29, "mat-icon");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](30, "savings");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](31, " Contribute ");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](32, "button", 22);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_Template_button_click_32_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx.setTab("withdraw"));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](33, "mat-icon");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](34, "account_balance");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](35, " Withdraw ");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()()()()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](36, "div", 23)(37, "button", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_Template_button_click_37_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx.setTab("overview"));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](38, "mat-icon");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](39, "dashboard");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](40, " Overview ");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](41, "button", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_Template_button_click_41_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx.setTab("top-up"));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](42, "mat-icon");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](43, "add_circle");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](44, " Top up ");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](45, "button", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_Template_button_click_45_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx.setTab("contribute"));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](46, "mat-icon");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](47, "savings");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](48, " Contribute ");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](49, "button", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_Template_button_click_49_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx.setTab("withdraw"));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](50, "mat-icon");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](51, "account_balance");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](52, " Withdraw ");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](53, "button", 24);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵlistener"]("click", function WalletComponent_Template_button_click_53_listener() {
          _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵrestoreView"](_r1);
          return _angular_core__WEBPACK_IMPORTED_MODULE_19__["ɵɵresetView"](ctx.setTab("history"));
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementStart"](54, "mat-icon");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](55, "history");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtext"](56, " Statement ");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵtemplate"](57, WalletComponent_div_57_Template, 13, 4, "div", 25)(58, WalletComponent_div_58_Template, 35, 8, "div", 25)(59, WalletComponent_div_59_Template, 14, 3, "div", 25)(60, WalletComponent_div_60_Template, 55, 25, "div", 25)(61, WalletComponent_div_61_Template, 9, 1, "div", 25);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        const balanceLoading_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵreference"](21);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](19);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx.summary)("ngIfElse", balanceLoading_r32);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx.summary);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](15);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵclassProp"]("active", ctx.activeTab === "overview");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵclassProp"]("active", ctx.activeTab === "top-up");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵclassProp"]("active", ctx.activeTab === "contribute");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵclassProp"]("active", ctx.activeTab === "withdraw");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵclassProp"]("active", ctx.activeTab === "history");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx.activeTab === "overview");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx.activeTab === "top-up");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx.activeTab === "contribute");
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx.activeTab === "withdraw" && ctx.summary);
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_20__["ɵɵproperty"]("ngIf", ctx.activeTab === "history");
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgSwitch, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgSwitchCase, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgSwitchDefault, _angular_router__WEBPACK_IMPORTED_MODULE_1__.RouterModule, _angular_router__WEBPACK_IMPORTED_MODULE_1__.RouterLink, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_2__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NumberValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormControlName, _material_module__WEBPACK_IMPORTED_MODULE_14__.MaterialModule, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_26__.MatFormField, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_26__.MatLabel, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_26__.MatHint, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_26__.MatError, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_26__.MatPrefix, _angular_material_input__WEBPACK_IMPORTED_MODULE_27__.MatInput, _angular_material_select__WEBPACK_IMPORTED_MODULE_29__.MatSelect, _angular_material_select__WEBPACK_IMPORTED_MODULE_28__.MatOption, _angular_material_icon__WEBPACK_IMPORTED_MODULE_30__.MatIcon, _angular_material_button__WEBPACK_IMPORTED_MODULE_31__.MatButton, _angular_material_card__WEBPACK_IMPORTED_MODULE_32__.MatCard, _angular_material_card__WEBPACK_IMPORTED_MODULE_32__.MatCardContent, _angular_material_card__WEBPACK_IMPORTED_MODULE_32__.MatCardHeader, _angular_material_card__WEBPACK_IMPORTED_MODULE_32__.MatCardSubtitle, _angular_material_card__WEBPACK_IMPORTED_MODULE_32__.MatCardTitle, _angular_material_table__WEBPACK_IMPORTED_MODULE_33__.MatTable, _angular_material_table__WEBPACK_IMPORTED_MODULE_33__.MatHeaderCellDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_33__.MatHeaderRowDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_33__.MatColumnDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_33__.MatCellDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_33__.MatRowDef, _angular_material_table__WEBPACK_IMPORTED_MODULE_33__.MatHeaderCell, _angular_material_table__WEBPACK_IMPORTED_MODULE_33__.MatCell, _angular_material_table__WEBPACK_IMPORTED_MODULE_33__.MatHeaderRow, _angular_material_table__WEBPACK_IMPORTED_MODULE_33__.MatRow, _angular_material_paginator__WEBPACK_IMPORTED_MODULE_34__.MatPaginator, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_35__.MatProgressSpinner, _debit_orders_debit_orders_component__WEBPACK_IMPORTED_MODULE_18__.DebitOrdersComponent, _angular_common__WEBPACK_IMPORTED_MODULE_0__.DecimalPipe, _angular_common__WEBPACK_IMPORTED_MODULE_0__.DatePipe],
    styles: ["@charset \"UTF-8\";\n.wallet-container[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);\n  padding-bottom: 40px;\n}\n\n\n\n.wallet-header[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);\n  padding: 0;\n}\n\n.wallet-hero[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n  padding: 40px 24px 32px;\n}\n\n.hero-bg[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  overflow: hidden;\n  pointer-events: none;\n}\n\n.floating-shape[_ngcontent-%COMP%] {\n  position: absolute;\n  border-radius: 50%;\n  background: rgba(139, 92, 246, 0.15);\n  animation: _ngcontent-%COMP%_float 8s ease-in-out infinite;\n}\n\n.s1[_ngcontent-%COMP%] {\n  width: 200px;\n  height: 200px;\n  top: -60px;\n  right: 10%;\n  animation-delay: 0s;\n}\n\n.s2[_ngcontent-%COMP%] {\n  width: 120px;\n  height: 120px;\n  bottom: -30px;\n  left: 5%;\n  animation-delay: 2s;\n  background: rgba(59, 130, 246, 0.1);\n}\n\n.s3[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 80px;\n  top: 20px;\n  left: 40%;\n  animation-delay: 4s;\n  background: rgba(16, 185, 129, 0.1);\n}\n\n@keyframes _ngcontent-%COMP%_float {\n  0%, 100% {\n    transform: translateY(0) rotate(0deg);\n  }\n  50% {\n    transform: translateY(-15px) rotate(5deg);\n  }\n}\n.wallet-hero-content[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 24px;\n  max-width: 1200px;\n  margin: 0 auto;\n  flex-wrap: wrap;\n}\n\n.wallet-title[_ngcontent-%COMP%] {\n  color: #f8fafc;\n  font-size: 2rem;\n  font-weight: 700;\n  margin: 0 0 8px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.wallet-title[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 2rem;\n  width: 2rem;\n  height: 2rem;\n  color: #a78bfa;\n}\n\n.wallet-subtitle[_ngcontent-%COMP%] {\n  color: #94a3b8;\n  margin: 0;\n  font-size: 1rem;\n}\n\n.wallet-balance-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.08);\n  -webkit-backdrop-filter: blur(12px);\n          backdrop-filter: blur(12px);\n  border: 1px solid rgba(255, 255, 255, 0.12);\n  border-radius: 20px;\n  padding: 24px 32px;\n  text-align: center;\n  min-width: 280px;\n}\n\n.balance-label[_ngcontent-%COMP%] {\n  color: #94a3b8;\n  font-size: 0.85rem;\n  text-transform: uppercase;\n  letter-spacing: 0.08em;\n  display: block;\n  margin-bottom: 8px;\n}\n\n.balance-amount[_ngcontent-%COMP%] {\n  color: #f8fafc;\n  font-size: 2.4rem;\n  font-weight: 800;\n  margin: 0 0 20px;\n}\n\n.balance-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  justify-content: center;\n  flex-wrap: wrap;\n}\n\n\n\n.wallet-tabs[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  padding: 16px 24px;\n  max-width: 1200px;\n  margin: 0 auto;\n  overflow-x: auto;\n}\n\n.wallet-tab[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 20px;\n  border: none;\n  border-radius: 10px;\n  background: rgba(255, 255, 255, 0.05);\n  color: #94a3b8;\n  font-size: 0.9rem;\n  font-weight: 500;\n  cursor: pointer;\n  white-space: nowrap;\n  transition: all 0.2s ease;\n}\n.wallet-tab[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.wallet-tab[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.1);\n  color: #e2e8f0;\n}\n.wallet-tab.active[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #6366f1, #8b5cf6);\n  color: #fff;\n}\n\n\n\n.wallet-content[_ngcontent-%COMP%] {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 0 24px 24px;\n}\n\n.glass-card[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.05) !important;\n  -webkit-backdrop-filter: blur(12px);\n          backdrop-filter: blur(12px);\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  border-radius: 16px !important;\n  color: #e2e8f0 !important;\n}\n.glass-card[_ngcontent-%COMP%]   mat-card-title[_ngcontent-%COMP%] {\n  color: #f8fafc !important;\n}\n.glass-card[_ngcontent-%COMP%]   mat-card-subtitle[_ngcontent-%COMP%] {\n  color: #94a3b8 !important;\n}\n\n\n\n.overview-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\n  gap: 16px;\n  margin-bottom: 20px;\n}\n\n.stat-card[_ngcontent-%COMP%] {\n  padding: 8px;\n  text-align: center;\n}\n.stat-card[_ngcontent-%COMP%]   mat-card-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n}\n.stat-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  color: #cbd5e1;\n  font-size: 0.9rem;\n  margin: 0;\n  font-weight: 500;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-val[_ngcontent-%COMP%] {\n  color: #f8fafc;\n  font-size: 1.6rem;\n  font-weight: 700;\n  margin: 0;\n}\n.stat-card[_ngcontent-%COMP%]   .stat-sub[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 0.8rem;\n  margin: 0;\n}\n\n.action-card[_ngcontent-%COMP%] {\n  cursor: pointer;\n  transition: transform 0.2s;\n}\n.action-card[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n}\n\n.mt-8[_ngcontent-%COMP%] {\n  margin-top: 8px;\n}\n\n.stat-icon-wrap[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 12px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.stat-icon-wrap[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #fff;\n}\n.stat-icon-wrap.green[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #10b981, #059669);\n}\n.stat-icon-wrap.blue[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #3b82f6, #2563eb);\n}\n.stat-icon-wrap.purple[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #8b5cf6, #7c3aed);\n}\n.stat-icon-wrap.orange[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #f59e0b, #d97706);\n}\n\n\n\n.recent-tx-card[_ngcontent-%COMP%]   mat-card-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n\n.tx-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.tx-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 12px;\n  background: rgba(255, 255, 255, 0.04);\n  border-radius: 10px;\n  transition: background 0.2s;\n}\n.tx-item[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.08);\n}\n\n.tx-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 24px;\n  width: 24px;\n  height: 24px;\n}\n\n.tx-details[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.tx-details[_ngcontent-%COMP%]   .tx-desc[_ngcontent-%COMP%] {\n  color: #e2e8f0;\n  font-size: 0.9rem;\n  font-weight: 500;\n}\n.tx-details[_ngcontent-%COMP%]   .tx-date[_ngcontent-%COMP%] {\n  color: #64748b;\n  font-size: 0.8rem;\n}\n\n.tx-amount[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 1rem;\n}\n\n.status-chip[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n\n.no-tx[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 12px;\n  padding: 40px 20px;\n  color: #64748b;\n  text-align: center;\n}\n.no-tx[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  opacity: 0.5;\n}\n.no-tx[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n\n\n\n.form-card[_ngcontent-%COMP%] {\n  max-width: 560px;\n  margin: 0 auto;\n}\n.form-card[_ngcontent-%COMP%]   mat-card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  margin-bottom: 8px;\n}\n\n.form-header-icon[_ngcontent-%COMP%] {\n  width: 52px;\n  height: 52px;\n  border-radius: 14px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.form-header-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #fff;\n  font-size: 26px;\n  width: 26px;\n  height: 26px;\n}\n.form-header-icon.green[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #10b981, #059669);\n}\n.form-header-icon.orange[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #f59e0b, #d97706);\n}\n\n.wallet-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  margin-top: 16px;\n}\n.wallet-form[_ngcontent-%COMP%]   .full-width[_ngcontent-%COMP%] {\n  width: 100%;\n}\n\n.info-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  background: rgba(59, 130, 246, 0.1);\n  border: 1px solid rgba(59, 130, 246, 0.25);\n  border-radius: 10px;\n  padding: 12px 16px;\n  color: #93c5fd;\n  font-size: 0.875rem;\n  margin-bottom: 8px;\n}\n.info-banner[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  margin-top: 1px;\n}\n\n.balance-display[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  background: rgba(16, 185, 129, 0.08);\n  border: 1px solid rgba(16, 185, 129, 0.2);\n  border-radius: 10px;\n  padding: 10px 14px;\n  color: #34d399;\n  font-size: 0.9rem;\n  margin-bottom: 16px;\n}\n.balance-display[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.balance-display[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #6ee7b7;\n}\n\n.no-stokvels-warn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  background: rgba(245, 158, 11, 0.08);\n  border: 1px solid rgba(245, 158, 11, 0.25);\n  border-radius: 10px;\n  padding: 14px 16px;\n  color: #fcd34d;\n  font-size: 0.9rem;\n}\n.no-stokvels-warn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n.no-stokvels-warn[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #fbbf24;\n  text-decoration: underline;\n}\n\n.routing-result[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  border-radius: 12px;\n  padding: 14px 16px;\n  margin-bottom: 16px;\n  font-size: 0.9rem;\n}\n.routing-result[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n  margin-top: 2px;\n}\n.routing-result[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 4px;\n  font-size: 0.95rem;\n}\n.routing-result[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  opacity: 0.85;\n}\n.routing-result.routed-stokvel[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  border: 1px solid rgba(16, 185, 129, 0.3);\n  color: #34d399;\n}\n.routing-result.routed-wallet[_ngcontent-%COMP%] {\n  background: rgba(59, 130, 246, 0.1);\n  border: 1px solid rgba(59, 130, 246, 0.3);\n  color: #93c5fd;\n}\n\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 12px;\n  margin-top: 8px;\n}\n\n.stokvel-option[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 4px 0;\n}\n.stokvel-option[_ngcontent-%COMP%]   .option-icon[_ngcontent-%COMP%] {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  flex-shrink: 0;\n}\n.stokvel-option[_ngcontent-%COMP%]   .option-icon.wallet-icon[_ngcontent-%COMP%] {\n  color: #6366f1;\n}\n.stokvel-option[_ngcontent-%COMP%]   .option-icon.stokvel-icon[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.stokvel-option[_ngcontent-%COMP%]   .option-text[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.stokvel-option[_ngcontent-%COMP%]   .option-text[_ngcontent-%COMP%]   .option-name[_ngcontent-%COMP%] {\n  font-weight: 500;\n  font-size: 0.9rem;\n}\n.stokvel-option[_ngcontent-%COMP%]   .option-text[_ngcontent-%COMP%]   .option-meta[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: #64748b;\n}\n\n.stokvel-info-chip[_ngcontent-%COMP%], .wallet-info-chip[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  border-radius: 10px;\n  padding: 10px 14px;\n  font-size: 0.85rem;\n  margin-bottom: 8px;\n}\n.stokvel-info-chip[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], .wallet-info-chip[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n\n.stokvel-info-chip[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.08);\n  border: 1px solid rgba(16, 185, 129, 0.2);\n  color: #6ee7b7;\n}\n.stokvel-info-chip[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #34d399;\n}\n\n.wallet-info-chip[_ngcontent-%COMP%] {\n  background: rgba(99, 102, 241, 0.08);\n  border: 1px solid rgba(99, 102, 241, 0.2);\n  color: #a5b4fc;\n}\n\n\n\n.tx-table-wrap[_ngcontent-%COMP%] {\n  overflow-x: auto;\n}\n\n.tx-table[_ngcontent-%COMP%] {\n  width: 100%;\n  background: transparent !important;\n}\n.tx-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  color: #94a3b8 !important;\n  font-weight: 600;\n}\n.tx-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  color: #e2e8f0 !important;\n}\n.tx-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover   td[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.04) !important;\n}\n\n\n\n  .wallet-form .mat-mdc-form-field-subscript-wrapper {\n  margin-bottom: 4px;\n}\n  .wallet-form .mat-mdc-text-field-wrapper {\n  background: rgba(255, 255, 255, 0.05) !important;\n}\n  .wallet-form .mat-mdc-form-field-label {\n  color: #94a3b8 !important;\n}\n  .wallet-form input {\n  color: #f8fafc !important;\n}\n\n\n\n@media (max-width: 768px) {\n  .wallet-hero-content[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .wallet-balance-card[_ngcontent-%COMP%] {\n    width: 100%;\n    min-width: unset;\n  }\n  .wallet-tabs[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n  .wallet-tab[_ngcontent-%COMP%] {\n    padding: 8px 14px;\n    font-size: 0.8rem;\n  }\n  .wallet-content[_ngcontent-%COMP%] {\n    padding: 0 12px 20px;\n  }\n  .overview-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n\n\n.balance-extra[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  margin: 4px 0 12px;\n}\n.balance-extra[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  color: #94a3b8;\n  font-size: 0.8rem;\n}\n.balance-extra[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n\n.light-btn[_ngcontent-%COMP%] {\n  color: #e2e8f0 !important;\n  border-color: rgba(255, 255, 255, 0.3) !important;\n}\n\n.form-header-icon.blue[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #2563eb, #1d4ed8);\n}\n\n.quick-amounts[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  margin-bottom: 12px;\n}\n.quick-amounts[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  color: #e2e8f0;\n  border-color: rgba(255, 255, 255, 0.2);\n}\n\n.quote[_ngcontent-%COMP%] {\n  border: 1px solid rgba(255, 255, 255, 0.1);\n  border-radius: 12px;\n  padding: 12px 16px;\n  margin-bottom: 12px;\n}\n.quote[_ngcontent-%COMP%]   .quote-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  padding: 4px 0;\n  color: #cbd5e1;\n  font-variant-numeric: tabular-nums;\n}\n.quote[_ngcontent-%COMP%]   .quote-row.credit[_ngcontent-%COMP%] {\n  color: #34d399;\n}\n.quote[_ngcontent-%COMP%]   .quote-row.total[_ngcontent-%COMP%] {\n  color: #f8fafc;\n  font-weight: 700;\n  border-top: 1px solid rgba(255, 255, 255, 0.1);\n  margin-top: 6px;\n  padding-top: 10px;\n}\n.quote[_ngcontent-%COMP%]   .quote-note[_ngcontent-%COMP%] {\n  margin-top: 8px;\n  color: #fbbf24;\n  font-size: 0.85rem;\n}\n\n.link[_ngcontent-%COMP%], .quote-note[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #a5b4fc;\n  cursor: pointer;\n  text-decoration: underline;\n}\n\n.muted[_ngcontent-%COMP%] {\n  color: #94a3b8;\n  font-size: 0.85rem;\n}\n\n.error-text[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  color: #f87171;\n  font-size: 0.85rem;\n}\n.error-text[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n\n.open-payments[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n\n.row-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 6px;\n  align-items: center;\n}\n\n.tx-icon.credit[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.tx-icon.debit[_ngcontent-%COMP%] {\n  color: #f87171;\n}\n.tx-icon.pending[_ngcontent-%COMP%] {\n  color: #fbbf24;\n}\n\n.tx-amount[_ngcontent-%COMP%] {\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.tx-amount.credit[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.tx-amount.debit[_ngcontent-%COMP%] {\n  color: #f87171;\n}\n\n.tx-table[_ngcontent-%COMP%]   td.credit[_ngcontent-%COMP%] {\n  color: #10b981 !important;\n}\n\n.tx-table[_ngcontent-%COMP%]   td.debit[_ngcontent-%COMP%] {\n  color: #f87171 !important;\n}\n\n.tx-table[_ngcontent-%COMP%]   .num[_ngcontent-%COMP%] {\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n\n.chip[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2px 10px;\n  border-radius: 999px;\n  font-size: 0.75rem;\n  white-space: nowrap;\n  background: rgba(251, 191, 36, 0.15);\n  color: #fbbf24;\n}\n.chip.ok[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.15);\n  color: #34d399;\n}\n.chip.bad[_ngcontent-%COMP%] {\n  background: rgba(248, 113, 113, 0.15);\n  color: #f87171;\n}\n\n\n\n.steps[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  counter-reset: step;\n}\n.steps[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  position: relative;\n  padding: 0 0 20px 34px;\n}\n.steps[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:not(:last-child)::before {\n  content: \"\";\n  position: absolute;\n  left: 11px;\n  top: 28px;\n  bottom: 4px;\n  width: 2px;\n  background: rgba(255, 255, 255, 0.1);\n}\n.steps[_ngcontent-%COMP%]   li.done[_ngcontent-%COMP%]   .step-head[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.steps[_ngcontent-%COMP%]   .step-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-left: -34px;\n  color: #f8fafc;\n}\n.steps[_ngcontent-%COMP%]   .step-head[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #64748b;\n}\n.steps[_ngcontent-%COMP%]   .step-body[_ngcontent-%COMP%] {\n  padding-top: 8px;\n  color: #cbd5e1;\n}\n.steps[_ngcontent-%COMP%]   .step-body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 0 10px;\n  font-size: 0.9rem;\n}\n\n.bank-summary[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 10px;\n}\n\n.inline-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-start;\n  gap: 10px;\n}\n.inline-form[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n  flex: 1 1 220px;\n}\n.inline-form[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  margin-top: 8px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvY29tcG9uZW50cy93YWxsZXQvd2FsbGV0LmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLGdCQUFnQjtBQUFoQjtFQUNFLGlCQUFBO0VBQ0EsMEVBQUE7RUFDQSxvQkFBQTtBQUVGOztBQUNBLCtEQUFBO0FBQ0E7RUFDRSw2REFBQTtFQUNBLFVBQUE7QUFFRjs7QUFDQTtFQUNFLGtCQUFBO0VBQ0EsZ0JBQUE7RUFDQSx1QkFBQTtBQUVGOztBQUNBO0VBQ0Usa0JBQUE7RUFDQSxRQUFBO0VBQ0EsZ0JBQUE7RUFDQSxvQkFBQTtBQUVGOztBQUNBO0VBQ0Usa0JBQUE7RUFDQSxrQkFBQTtFQUNBLG9DQUFBO0VBQ0Esd0NBQUE7QUFFRjs7QUFBQTtFQUFNLFlBQUE7RUFBYyxhQUFBO0VBQWUsVUFBQTtFQUFZLFVBQUE7RUFBWSxtQkFBQTtBQVEzRDs7QUFQQTtFQUFNLFlBQUE7RUFBYyxhQUFBO0VBQWUsYUFBQTtFQUFlLFFBQUE7RUFBVSxtQkFBQTtFQUFxQixtQ0FBQTtBQWdCakY7O0FBZkE7RUFBTSxXQUFBO0VBQWEsWUFBQTtFQUFjLFNBQUE7RUFBVyxTQUFBO0VBQVcsbUJBQUE7RUFBcUIsbUNBQUE7QUF3QjVFOztBQXRCQTtFQUNFO0lBQVcscUNBQUE7RUEwQlg7RUF6QkE7SUFBTSx5Q0FBQTtFQTRCTjtBQUNGO0FBMUJBO0VBQ0Usa0JBQUE7RUFDQSxVQUFBO0VBQ0EsYUFBQTtFQUNBLDhCQUFBO0VBQ0EsdUJBQUE7RUFDQSxTQUFBO0VBQ0EsaUJBQUE7RUFDQSxjQUFBO0VBQ0EsZUFBQTtBQTRCRjs7QUF6QkE7RUFDRSxjQUFBO0VBQ0EsZUFBQTtFQUNBLGdCQUFBO0VBQ0EsZUFBQTtFQUNBLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFNBQUE7QUE0QkY7QUExQkU7RUFDRSxlQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxjQUFBO0FBNEJKOztBQXhCQTtFQUNFLGNBQUE7RUFDQSxTQUFBO0VBQ0EsZUFBQTtBQTJCRjs7QUF4QkE7RUFDRSxxQ0FBQTtFQUNBLG1DQUFBO1VBQUEsMkJBQUE7RUFDQSwyQ0FBQTtFQUNBLG1CQUFBO0VBQ0Esa0JBQUE7RUFDQSxrQkFBQTtFQUNBLGdCQUFBO0FBMkJGOztBQXhCQTtFQUNFLGNBQUE7RUFDQSxrQkFBQTtFQUNBLHlCQUFBO0VBQ0Esc0JBQUE7RUFDQSxjQUFBO0VBQ0Esa0JBQUE7QUEyQkY7O0FBeEJBO0VBQ0UsY0FBQTtFQUNBLGlCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxnQkFBQTtBQTJCRjs7QUF4QkE7RUFDRSxhQUFBO0VBQ0EsU0FBQTtFQUNBLHVCQUFBO0VBQ0EsZUFBQTtBQTJCRjs7QUF4QkEsaUVBQUE7QUFDQTtFQUNFLGFBQUE7RUFDQSxRQUFBO0VBQ0Esa0JBQUE7RUFDQSxpQkFBQTtFQUNBLGNBQUE7RUFDQSxnQkFBQTtBQTJCRjs7QUF4QkE7RUFDRSxhQUFBO0VBQ0EsbUJBQUE7RUFDQSxRQUFBO0VBQ0Esa0JBQUE7RUFDQSxZQUFBO0VBQ0EsbUJBQUE7RUFDQSxxQ0FBQTtFQUNBLGNBQUE7RUFDQSxpQkFBQTtFQUNBLGdCQUFBO0VBQ0EsZUFBQTtFQUNBLG1CQUFBO0VBQ0EseUJBQUE7QUEyQkY7QUF6QkU7RUFBVyxlQUFBO0VBQWlCLFdBQUE7RUFBYSxZQUFBO0FBOEIzQztBQTVCRTtFQUNFLG9DQUFBO0VBQ0EsY0FBQTtBQThCSjtBQTNCRTtFQUNFLHFEQUFBO0VBQ0EsV0FBQTtBQTZCSjs7QUF6QkEsaUVBQUE7QUFDQTtFQUNFLGlCQUFBO0VBQ0EsY0FBQTtFQUNBLG9CQUFBO0FBNEJGOztBQXpCQTtFQUNFLGdEQUFBO0VBQ0EsbUNBQUE7VUFBQSwyQkFBQTtFQUNBLHNEQUFBO0VBQ0EsOEJBQUE7RUFDQSx5QkFBQTtBQTRCRjtBQTFCRTtFQUFpQix5QkFBQTtBQTZCbkI7QUE1QkU7RUFBb0IseUJBQUE7QUErQnRCOztBQTVCQSxpRUFBQTtBQUNBO0VBQ0UsYUFBQTtFQUNBLDREQUFBO0VBQ0EsU0FBQTtFQUNBLG1CQUFBO0FBK0JGOztBQTVCQTtFQUNFLFlBQUE7RUFDQSxrQkFBQTtBQStCRjtBQTdCRTtFQUNFLGFBQUE7RUFDQSxzQkFBQTtFQUNBLG1CQUFBO0VBQ0EsUUFBQTtBQStCSjtBQTVCRTtFQUFLLGNBQUE7RUFBZ0IsaUJBQUE7RUFBbUIsU0FBQTtFQUFXLGdCQUFBO0FBa0NyRDtBQWpDRTtFQUFZLGNBQUE7RUFBZ0IsaUJBQUE7RUFBbUIsZ0JBQUE7RUFBa0IsU0FBQTtBQXVDbkU7QUF0Q0U7RUFBWSxjQUFBO0VBQWdCLGlCQUFBO0VBQW1CLFNBQUE7QUEyQ2pEOztBQXhDQTtFQUFlLGVBQUE7RUFBaUIsMEJBQUE7QUE2Q2hDO0FBN0M0RDtFQUFVLDJCQUFBO0FBZ0R0RTs7QUE5Q0E7RUFBUSxlQUFBO0FBa0RSOztBQWhEQTtFQUNFLFdBQUE7RUFBYSxZQUFBO0VBQ2IsbUJBQUE7RUFDQSxhQUFBO0VBQWUsbUJBQUE7RUFBcUIsdUJBQUE7QUFzRHRDO0FBckRFO0VBQVcsV0FBQTtBQXdEYjtBQXRERTtFQUFVLHFEQUFBO0FBeURaO0FBeERFO0VBQVUscURBQUE7QUEyRFo7QUExREU7RUFBVyxxREFBQTtBQTZEYjtBQTVERTtFQUFXLHFEQUFBO0FBK0RiOztBQTVEQSxpRUFBQTtBQUVFO0VBQWtCLGFBQUE7RUFBZSw4QkFBQTtFQUFnQyxtQkFBQTtBQWlFbkU7O0FBOURBO0VBQVcsYUFBQTtFQUFlLHNCQUFBO0VBQXdCLFNBQUE7QUFvRWxEOztBQWxFQTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFNBQUE7RUFDQSxhQUFBO0VBQ0EscUNBQUE7RUFDQSxtQkFBQTtFQUNBLDJCQUFBO0FBcUVGO0FBcEVFO0VBQVUscUNBQUE7QUF1RVo7O0FBbkVFO0VBQVcsZUFBQTtFQUFpQixXQUFBO0VBQWEsWUFBQTtBQXlFM0M7O0FBdEVBO0VBQ0UsT0FBQTtBQXlFRjtBQXhFRTtFQUFXLGNBQUE7RUFBZ0IsaUJBQUE7RUFBbUIsZ0JBQUE7QUE2RWhEO0FBNUVFO0VBQVcsY0FBQTtFQUFnQixpQkFBQTtBQWdGN0I7O0FBN0VBO0VBQWEsZ0JBQUE7RUFBa0IsZUFBQTtBQWtGL0I7O0FBaEZBO0VBQWUsa0JBQUE7RUFBb0IsZ0JBQUE7QUFxRm5DOztBQW5GQTtFQUNFLGFBQUE7RUFDQSxzQkFBQTtFQUNBLG1CQUFBO0VBQ0EsU0FBQTtFQUNBLGtCQUFBO0VBQ0EsY0FBQTtFQUNBLGtCQUFBO0FBc0ZGO0FBcEZFO0VBQVcsZUFBQTtFQUFpQixXQUFBO0VBQWEsWUFBQTtFQUFjLFlBQUE7QUEwRnpEO0FBekZFO0VBQUksU0FBQTtBQTRGTjs7QUF6RkEsaUVBQUE7QUFDQTtFQUNFLGdCQUFBO0VBQ0EsY0FBQTtBQTRGRjtBQTFGRTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFNBQUE7RUFDQSxrQkFBQTtBQTRGSjs7QUF4RkE7RUFDRSxXQUFBO0VBQWEsWUFBQTtFQUNiLG1CQUFBO0VBQ0EsYUFBQTtFQUFlLG1CQUFBO0VBQXFCLHVCQUFBO0VBQ3BDLGNBQUE7QUE4RkY7QUE3RkU7RUFBVyxXQUFBO0VBQWEsZUFBQTtFQUFpQixXQUFBO0VBQWEsWUFBQTtBQW1HeEQ7QUFqR0U7RUFBVSxxREFBQTtBQW9HWjtBQW5HRTtFQUFXLHFEQUFBO0FBc0diOztBQW5HQTtFQUNFLGFBQUE7RUFDQSxzQkFBQTtFQUNBLFFBQUE7RUFDQSxnQkFBQTtBQXNHRjtBQXBHRTtFQUFjLFdBQUE7QUF1R2hCOztBQXBHQTtFQUNFLGFBQUE7RUFDQSx1QkFBQTtFQUNBLFNBQUE7RUFDQSxtQ0FBQTtFQUNBLDBDQUFBO0VBQ0EsbUJBQUE7RUFDQSxrQkFBQTtFQUNBLGNBQUE7RUFDQSxtQkFBQTtFQUNBLGtCQUFBO0FBdUdGO0FBckdFO0VBQVcsY0FBQTtFQUFnQixlQUFBO0VBQWlCLFdBQUE7RUFBYSxZQUFBO0VBQWMsZUFBQTtBQTRHekU7O0FBekdBO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsUUFBQTtFQUNBLG9DQUFBO0VBQ0EseUNBQUE7RUFDQSxtQkFBQTtFQUNBLGtCQUFBO0VBQ0EsY0FBQTtFQUNBLGlCQUFBO0VBQ0EsbUJBQUE7QUE0R0Y7QUExR0U7RUFBVyxlQUFBO0VBQWlCLFdBQUE7RUFBYSxZQUFBO0FBK0czQztBQTlHRTtFQUFTLGNBQUE7QUFpSFg7O0FBOUdBO0VBQ0UsYUFBQTtFQUNBLG1CQUFBO0VBQ0EsU0FBQTtFQUNBLG9DQUFBO0VBQ0EsMENBQUE7RUFDQSxtQkFBQTtFQUNBLGtCQUFBO0VBQ0EsY0FBQTtFQUNBLGlCQUFBO0FBaUhGO0FBL0dFO0VBQVcsY0FBQTtBQWtIYjtBQWpIRTtFQUFJLGNBQUE7RUFBZ0IsMEJBQUE7QUFxSHRCOztBQWxIQTtFQUNFLGFBQUE7RUFDQSx1QkFBQTtFQUNBLFNBQUE7RUFDQSxtQkFBQTtFQUNBLGtCQUFBO0VBQ0EsbUJBQUE7RUFDQSxpQkFBQTtBQXFIRjtBQW5IRTtFQUFXLGNBQUE7RUFBZ0IsZUFBQTtFQUFpQixXQUFBO0VBQWEsWUFBQTtFQUFjLGVBQUE7QUEwSHpFO0FBeEhFO0VBQVMsY0FBQTtFQUFnQixrQkFBQTtFQUFvQixrQkFBQTtBQTZIL0M7QUE1SEU7RUFBSSxTQUFBO0VBQVcsYUFBQTtBQWdJakI7QUE5SEU7RUFDRSxtQ0FBQTtFQUNBLHlDQUFBO0VBQ0EsY0FBQTtBQWdJSjtBQTdIRTtFQUNFLG1DQUFBO0VBQ0EseUNBQUE7RUFDQSxjQUFBO0FBK0hKOztBQTNIQTtFQUNFLGFBQUE7RUFDQSx5QkFBQTtFQUNBLFNBQUE7RUFDQSxlQUFBO0FBOEhGOztBQTNIQTtFQUNFLGFBQUE7RUFDQSxtQkFBQTtFQUNBLFNBQUE7RUFDQSxjQUFBO0FBOEhGO0FBNUhFO0VBQ0UsZUFBQTtFQUFpQixXQUFBO0VBQWEsWUFBQTtFQUFjLGNBQUE7QUFpSWhEO0FBaElJO0VBQWlCLGNBQUE7QUFtSXJCO0FBbElJO0VBQWlCLGNBQUE7QUFxSXJCO0FBbElFO0VBQ0UsYUFBQTtFQUNBLHNCQUFBO0FBb0lKO0FBbklJO0VBQWUsZ0JBQUE7RUFBa0IsaUJBQUE7QUF1SXJDO0FBdElJO0VBQWUsa0JBQUE7RUFBb0IsY0FBQTtBQTBJdkM7O0FBdElBO0VBQ0UsYUFBQTtFQUNBLHVCQUFBO0VBQ0EsUUFBQTtFQUNBLG1CQUFBO0VBQ0Esa0JBQUE7RUFDQSxrQkFBQTtFQUNBLGtCQUFBO0FBeUlGO0FBdklFO0VBQVcsZUFBQTtFQUFpQixXQUFBO0VBQWEsWUFBQTtFQUFjLGNBQUE7RUFBZ0IsZUFBQTtBQThJekU7O0FBM0lBO0VBQ0Usb0NBQUE7RUFDQSx5Q0FBQTtFQUNBLGNBQUE7QUE4SUY7QUE3SUU7RUFBUyxjQUFBO0FBZ0pYOztBQTdJQTtFQUNFLG9DQUFBO0VBQ0EseUNBQUE7RUFDQSxjQUFBO0FBZ0pGOztBQTdJQSxrRUFBQTtBQUNBO0VBQWlCLGdCQUFBO0FBaUpqQjs7QUEvSUE7RUFDRSxXQUFBO0VBQ0Esa0NBQUE7QUFrSkY7QUFoSkU7RUFBSyx5QkFBQTtFQUEyQixnQkFBQTtBQW9KbEM7QUFuSkU7RUFBSyx5QkFBQTtBQXNKUDtBQXJKRTtFQUFjLGdEQUFBO0FBd0poQjs7QUFySkEsbUVBQUE7QUFFRTtFQUF3QyxrQkFBQTtBQXdKMUM7QUF2SkU7RUFBOEIsZ0RBQUE7QUEwSmhDO0FBekpFO0VBQTRCLHlCQUFBO0FBNEo5QjtBQTNKRTtFQUFRLHlCQUFBO0FBOEpWOztBQTNKQSxtRUFBQTtBQUNBO0VBQ0U7SUFBdUIsc0JBQUE7RUErSnZCO0VBOUpBO0lBQXVCLFdBQUE7SUFBYSxnQkFBQTtFQWtLcEM7RUFqS0E7SUFBZSxhQUFBO0VBb0tmO0VBbktBO0lBQWMsaUJBQUE7SUFBbUIsaUJBQUE7RUF1S2pDO0VBdEtBO0lBQWtCLG9CQUFBO0VBeUtsQjtFQXhLQTtJQUFpQiw4QkFBQTtFQTJLakI7QUFDRjtBQXhLQSxvRUFBQTtBQUNBO0VBQ0UsYUFBQTtFQUFlLHNCQUFBO0VBQXdCLFFBQUE7RUFBVSxrQkFBQTtBQTZLbkQ7QUE1S0U7RUFBTyxhQUFBO0VBQWUsbUJBQUE7RUFBcUIsUUFBQTtFQUFVLGNBQUE7RUFBZ0IsaUJBQUE7QUFtTHZFO0FBbExFO0VBQVcsZUFBQTtFQUFpQixXQUFBO0VBQWEsWUFBQTtBQXVMM0M7O0FBckxBO0VBQWEseUJBQUE7RUFBMkIsaURBQUE7QUEwTHhDOztBQXhMQTtFQUF5QixxREFBQTtBQTRMekI7O0FBMUxBO0VBQ0UsYUFBQTtFQUFlLGVBQUE7RUFBaUIsUUFBQTtFQUFVLG1CQUFBO0FBZ001QztBQS9MRTtFQUFTLGNBQUE7RUFBZ0Isc0NBQUE7QUFtTTNCOztBQWhNQTtFQUNFLDBDQUFBO0VBQTRDLG1CQUFBO0VBQXFCLGtCQUFBO0VBQW9CLG1CQUFBO0FBc012RjtBQXJNRTtFQUNFLGFBQUE7RUFBZSw4QkFBQTtFQUFnQyxjQUFBO0VBQWdCLGNBQUE7RUFDL0Qsa0NBQUE7QUEwTUo7QUF6TUk7RUFBVyxjQUFBO0FBNE1mO0FBM01JO0VBQVUsY0FBQTtFQUFnQixnQkFBQTtFQUFrQiw4Q0FBQTtFQUFnRCxlQUFBO0VBQWlCLGlCQUFBO0FBa05qSDtBQWhORTtFQUFjLGVBQUE7RUFBaUIsY0FBQTtFQUFnQixrQkFBQTtBQXFOakQ7O0FBbE5BO0VBQXVCLGNBQUE7RUFBZ0IsZUFBQTtFQUFpQiwwQkFBQTtBQXdOeEQ7O0FBdk5BO0VBQVMsY0FBQTtFQUFnQixrQkFBQTtBQTROekI7O0FBM05BO0VBQ0UsYUFBQTtFQUFlLG1CQUFBO0VBQXFCLFFBQUE7RUFBVSxjQUFBO0VBQWdCLGtCQUFBO0FBa09oRTtBQWpPRTtFQUFXLGVBQUE7RUFBaUIsV0FBQTtFQUFhLFlBQUE7QUFzTzNDOztBQW5PQTtFQUFpQixtQkFBQTtBQXVPakI7O0FBdE9BO0VBQWUsYUFBQTtFQUFlLFFBQUE7RUFBVSxtQkFBQTtBQTRPeEM7O0FBek9FO0VBQVcsY0FBQTtBQTZPYjtBQTVPRTtFQUFVLGNBQUE7QUErT1o7QUE5T0U7RUFBWSxjQUFBO0FBaVBkOztBQS9PQTtFQUFhLGdCQUFBO0VBQWtCLGtDQUFBO0FBb1AvQjtBQW5QRTtFQUFXLGNBQUE7QUFzUGI7QUFyUEU7RUFBVSxjQUFBO0FBd1BaOztBQXRQQTtFQUFzQix5QkFBQTtBQTBQdEI7O0FBelBBO0VBQXFCLHlCQUFBO0FBNlByQjs7QUE1UEE7RUFBaUIsaUJBQUE7RUFBbUIsa0NBQUE7QUFpUXBDOztBQS9QQTtFQUNFLHFCQUFBO0VBQXVCLGlCQUFBO0VBQW1CLG9CQUFBO0VBQXNCLGtCQUFBO0VBQW9CLG1CQUFBO0VBQ3BGLG9DQUFBO0VBQXNDLGNBQUE7QUF1UXhDO0FBdFFFO0VBQU8sb0NBQUE7RUFBc0MsY0FBQTtBQTBRL0M7QUF6UUU7RUFBUSxxQ0FBQTtFQUF1QyxjQUFBO0FBNlFqRDs7QUExUUEscUNBQUE7QUFDQTtFQUNFLGdCQUFBO0VBQWtCLFNBQUE7RUFBVyxVQUFBO0VBQVksbUJBQUE7QUFnUjNDO0FBL1FFO0VBQ0Usa0JBQUE7RUFBb0Isc0JBQUE7QUFrUnhCO0FBalJJO0VBQ0UsV0FBQTtFQUFhLGtCQUFBO0VBQW9CLFVBQUE7RUFBWSxTQUFBO0VBQVcsV0FBQTtFQUFhLFVBQUE7RUFDckUsb0NBQUE7QUF3Uk47QUF0Ukk7RUFBNkIsY0FBQTtBQXlSakM7QUF2UkU7RUFDRSxhQUFBO0VBQWUsbUJBQUE7RUFBcUIsU0FBQTtFQUFXLGtCQUFBO0VBQW9CLGNBQUE7QUE2UnZFO0FBNVJJO0VBQVcsY0FBQTtBQStSZjtBQTdSRTtFQUFhLGdCQUFBO0VBQWtCLGNBQUE7QUFpU2pDO0FBaFNJO0VBQUksZ0JBQUE7RUFBa0IsaUJBQUE7QUFvUzFCOztBQWpTQTtFQUFnQixhQUFBO0VBQWUsZUFBQTtFQUFpQixtQkFBQTtFQUFxQixTQUFBO0FBd1NyRTs7QUF2U0E7RUFDRSxhQUFBO0VBQWUsZUFBQTtFQUFpQix1QkFBQTtFQUF5QixTQUFBO0FBNlMzRDtBQTVTRTtFQUFpQixlQUFBO0FBK1NuQjtBQTlTRTtFQUFTLGVBQUE7QUFpVFgiLCJzb3VyY2VzQ29udGVudCI6WyIud2FsbGV0LWNvbnRhaW5lciB7XHJcbiAgbWluLWhlaWdodDogMTAwdmg7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzBmMTcyYSAwJSwgIzFlMjkzYiA1MCUsICMwZjE3MmEgMTAwJSk7XHJcbiAgcGFkZGluZy1ib3R0b206IDQwcHg7XHJcbn1cclxuXHJcbi8qIMOiwpTCgMOiwpTCgMOiwpTCgCBIZWFkZXIgw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAICovXHJcbi53YWxsZXQtaGVhZGVyIHtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMWUyOTNiIDAlLCAjMzM0MTU1IDEwMCUpO1xyXG4gIHBhZGRpbmc6IDA7XHJcbn1cclxuXHJcbi53YWxsZXQtaGVybyB7XHJcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIG92ZXJmbG93OiBoaWRkZW47XHJcbiAgcGFkZGluZzogNDBweCAyNHB4IDMycHg7XHJcbn1cclxuXHJcbi5oZXJvLWJnIHtcclxuICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgaW5zZXQ6IDA7XHJcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcclxuICBwb2ludGVyLWV2ZW50czogbm9uZTtcclxufVxyXG5cclxuLmZsb2F0aW5nLXNoYXBlIHtcclxuICBwb3NpdGlvbjogYWJzb2x1dGU7XHJcbiAgYm9yZGVyLXJhZGl1czogNTAlO1xyXG4gIGJhY2tncm91bmQ6IHJnYmEoMTM5LCA5MiwgMjQ2LCAwLjE1KTtcclxuICBhbmltYXRpb246IGZsb2F0IDhzIGVhc2UtaW4tb3V0IGluZmluaXRlO1xyXG59XHJcbi5zMSB7IHdpZHRoOiAyMDBweDsgaGVpZ2h0OiAyMDBweDsgdG9wOiAtNjBweDsgcmlnaHQ6IDEwJTsgYW5pbWF0aW9uLWRlbGF5OiAwczsgfVxyXG4uczIgeyB3aWR0aDogMTIwcHg7IGhlaWdodDogMTIwcHg7IGJvdHRvbTogLTMwcHg7IGxlZnQ6IDUlOyBhbmltYXRpb24tZGVsYXk6IDJzOyBiYWNrZ3JvdW5kOiByZ2JhKDU5LCAxMzAsIDI0NiwgMC4xKTsgfVxyXG4uczMgeyB3aWR0aDogODBweDsgaGVpZ2h0OiA4MHB4OyB0b3A6IDIwcHg7IGxlZnQ6IDQwJTsgYW5pbWF0aW9uLWRlbGF5OiA0czsgYmFja2dyb3VuZDogcmdiYSgxNiwgMTg1LCAxMjksIDAuMSk7IH1cclxuXHJcbkBrZXlmcmFtZXMgZmxvYXQge1xyXG4gIDAlLCAxMDAlIHsgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKDApIHJvdGF0ZSgwZGVnKTsgfVxyXG4gIDUwJSB7IHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMTVweCkgcm90YXRlKDVkZWcpOyB9XHJcbn1cclxuXHJcbi53YWxsZXQtaGVyby1jb250ZW50IHtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgei1pbmRleDogMTtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcclxuICBhbGlnbi1pdGVtczogZmxleC1zdGFydDtcclxuICBnYXA6IDI0cHg7XHJcbiAgbWF4LXdpZHRoOiAxMjAwcHg7XHJcbiAgbWFyZ2luOiAwIGF1dG87XHJcbiAgZmxleC13cmFwOiB3cmFwO1xyXG59XHJcblxyXG4ud2FsbGV0LXRpdGxlIHtcclxuICBjb2xvcjogI2Y4ZmFmYztcclxuICBmb250LXNpemU6IDJyZW07XHJcbiAgZm9udC13ZWlnaHQ6IDcwMDtcclxuICBtYXJnaW46IDAgMCA4cHg7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGdhcDogMTJweDtcclxuXHJcbiAgbWF0LWljb24ge1xyXG4gICAgZm9udC1zaXplOiAycmVtO1xyXG4gICAgd2lkdGg6IDJyZW07XHJcbiAgICBoZWlnaHQ6IDJyZW07XHJcbiAgICBjb2xvcjogI2E3OGJmYTtcclxuICB9XHJcbn1cclxuXHJcbi53YWxsZXQtc3VidGl0bGUge1xyXG4gIGNvbG9yOiAjOTRhM2I4O1xyXG4gIG1hcmdpbjogMDtcclxuICBmb250LXNpemU6IDFyZW07XHJcbn1cclxuXHJcbi53YWxsZXQtYmFsYW5jZS1jYXJkIHtcclxuICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwyNTUsMjU1LDAuMDgpO1xyXG4gIGJhY2tkcm9wLWZpbHRlcjogYmx1cigxMnB4KTtcclxuICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDI1NSwyNTUsMjU1LDAuMTIpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDIwcHg7XHJcbiAgcGFkZGluZzogMjRweCAzMnB4O1xyXG4gIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICBtaW4td2lkdGg6IDI4MHB4O1xyXG59XHJcblxyXG4uYmFsYW5jZS1sYWJlbCB7XHJcbiAgY29sb3I6ICM5NGEzYjg7XHJcbiAgZm9udC1zaXplOiAwLjg1cmVtO1xyXG4gIHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7XHJcbiAgbGV0dGVyLXNwYWNpbmc6IDAuMDhlbTtcclxuICBkaXNwbGF5OiBibG9jaztcclxuICBtYXJnaW4tYm90dG9tOiA4cHg7XHJcbn1cclxuXHJcbi5iYWxhbmNlLWFtb3VudCB7XHJcbiAgY29sb3I6ICNmOGZhZmM7XHJcbiAgZm9udC1zaXplOiAyLjRyZW07XHJcbiAgZm9udC13ZWlnaHQ6IDgwMDtcclxuICBtYXJnaW46IDAgMCAyMHB4O1xyXG59XHJcblxyXG4uYmFsYW5jZS1hY3Rpb25zIHtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGdhcDogMTJweDtcclxuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcclxuICBmbGV4LXdyYXA6IHdyYXA7XHJcbn1cclxuXHJcbi8qIMOiwpTCgMOiwpTCgMOiwpTCgCBUYWJzIMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgCAqL1xyXG4ud2FsbGV0LXRhYnMge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgZ2FwOiA0cHg7XHJcbiAgcGFkZGluZzogMTZweCAyNHB4O1xyXG4gIG1heC13aWR0aDogMTIwMHB4O1xyXG4gIG1hcmdpbjogMCBhdXRvO1xyXG4gIG92ZXJmbG93LXg6IGF1dG87XHJcbn1cclxuXHJcbi53YWxsZXQtdGFiIHtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgZ2FwOiA4cHg7XHJcbiAgcGFkZGluZzogMTBweCAyMHB4O1xyXG4gIGJvcmRlcjogbm9uZTtcclxuICBib3JkZXItcmFkaXVzOiAxMHB4O1xyXG4gIGJhY2tncm91bmQ6IHJnYmEoMjU1LDI1NSwyNTUsMC4wNSk7XHJcbiAgY29sb3I6ICM5NGEzYjg7XHJcbiAgZm9udC1zaXplOiAwLjlyZW07XHJcbiAgZm9udC13ZWlnaHQ6IDUwMDtcclxuICBjdXJzb3I6IHBvaW50ZXI7XHJcbiAgd2hpdGUtc3BhY2U6IG5vd3JhcDtcclxuICB0cmFuc2l0aW9uOiBhbGwgMC4ycyBlYXNlO1xyXG5cclxuICBtYXQtaWNvbiB7IGZvbnQtc2l6ZTogMThweDsgd2lkdGg6IDE4cHg7IGhlaWdodDogMThweDsgfVxyXG5cclxuICAmOmhvdmVyIHtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMjU1LDI1NSwyNTUsMC4xKTtcclxuICAgIGNvbG9yOiAjZTJlOGYwO1xyXG4gIH1cclxuXHJcbiAgJi5hY3RpdmUge1xyXG4gICAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzYzNjZmMSwgIzhiNWNmNik7XHJcbiAgICBjb2xvcjogI2ZmZjtcclxuICB9XHJcbn1cclxuXHJcbi8qIMOiwpTCgMOiwpTCgMOiwpTCgCBDb250ZW50IMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgCAqL1xyXG4ud2FsbGV0LWNvbnRlbnQge1xyXG4gIG1heC13aWR0aDogMTIwMHB4O1xyXG4gIG1hcmdpbjogMCBhdXRvO1xyXG4gIHBhZGRpbmc6IDAgMjRweCAyNHB4O1xyXG59XHJcblxyXG4uZ2xhc3MtY2FyZCB7XHJcbiAgYmFja2dyb3VuZDogcmdiYSgyNTUsMjU1LDI1NSwwLjA1KSAhaW1wb3J0YW50O1xyXG4gIGJhY2tkcm9wLWZpbHRlcjogYmx1cigxMnB4KTtcclxuICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDI1NSwyNTUsMjU1LDAuMDgpICFpbXBvcnRhbnQ7XHJcbiAgYm9yZGVyLXJhZGl1czogMTZweCAhaW1wb3J0YW50O1xyXG4gIGNvbG9yOiAjZTJlOGYwICFpbXBvcnRhbnQ7XHJcblxyXG4gIG1hdC1jYXJkLXRpdGxlIHsgY29sb3I6ICNmOGZhZmMgIWltcG9ydGFudDsgfVxyXG4gIG1hdC1jYXJkLXN1YnRpdGxlIHsgY29sb3I6ICM5NGEzYjggIWltcG9ydGFudDsgfVxyXG59XHJcblxyXG4vKiDDosKUwoDDosKUwoDDosKUwoAgT3ZlcnZpZXcgZ3JpZCDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoAgKi9cclxuLm92ZXJ2aWV3LWdyaWQge1xyXG4gIGRpc3BsYXk6IGdyaWQ7XHJcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiByZXBlYXQoYXV0by1maWxsLCBtaW5tYXgoMjIwcHgsIDFmcikpO1xyXG4gIGdhcDogMTZweDtcclxuICBtYXJnaW4tYm90dG9tOiAyMHB4O1xyXG59XHJcblxyXG4uc3RhdC1jYXJkIHtcclxuICBwYWRkaW5nOiA4cHg7XHJcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG5cclxuICBtYXQtY2FyZC1jb250ZW50IHtcclxuICAgIGRpc3BsYXk6IGZsZXg7XHJcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xyXG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICAgIGdhcDogNnB4O1xyXG4gIH1cclxuXHJcbiAgaDMgeyBjb2xvcjogI2NiZDVlMTsgZm9udC1zaXplOiAwLjlyZW07IG1hcmdpbjogMDsgZm9udC13ZWlnaHQ6IDUwMDsgfVxyXG4gIC5zdGF0LXZhbCB7IGNvbG9yOiAjZjhmYWZjOyBmb250LXNpemU6IDEuNnJlbTsgZm9udC13ZWlnaHQ6IDcwMDsgbWFyZ2luOiAwOyB9XHJcbiAgLnN0YXQtc3ViIHsgY29sb3I6ICM2NDc0OGI7IGZvbnQtc2l6ZTogMC44cmVtOyBtYXJnaW46IDA7IH1cclxufVxyXG5cclxuLmFjdGlvbi1jYXJkIHsgY3Vyc29yOiBwb2ludGVyOyB0cmFuc2l0aW9uOiB0cmFuc2Zvcm0gMC4yczsgJjpob3ZlciB7IHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMnB4KTsgfSB9XHJcblxyXG4ubXQtOCB7IG1hcmdpbi10b3A6IDhweDsgfVxyXG5cclxuLnN0YXQtaWNvbi13cmFwIHtcclxuICB3aWR0aDogNDhweDsgaGVpZ2h0OiA0OHB4O1xyXG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XHJcbiAgZGlzcGxheTogZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgbWF0LWljb24geyBjb2xvcjogI2ZmZjsgfVxyXG5cclxuICAmLmdyZWVuIHsgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzEwYjk4MSwgIzA1OTY2OSk7IH1cclxuICAmLmJsdWUgIHsgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzNiODJmNiwgIzI1NjNlYik7IH1cclxuICAmLnB1cnBsZSB7IGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICM4YjVjZjYsICM3YzNhZWQpOyB9XHJcbiAgJi5vcmFuZ2UgeyBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjZjU5ZTBiLCAjZDk3NzA2KTsgfVxyXG59XHJcblxyXG4vKiDDosKUwoDDosKUwoDDosKUwoAgVHJhbnNhY3Rpb25zIMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgCAqL1xyXG4ucmVjZW50LXR4LWNhcmQge1xyXG4gIG1hdC1jYXJkLWhlYWRlciB7IGRpc3BsYXk6IGZsZXg7IGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjsgYWxpZ24taXRlbXM6IGNlbnRlcjsgfVxyXG59XHJcblxyXG4udHgtbGlzdCB7IGRpc3BsYXk6IGZsZXg7IGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47IGdhcDogMTJweDsgfVxyXG5cclxuLnR4LWl0ZW0ge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICBnYXA6IDE2cHg7XHJcbiAgcGFkZGluZzogMTJweDtcclxuICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwyNTUsMjU1LDAuMDQpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XHJcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZCAwLjJzO1xyXG4gICY6aG92ZXIgeyBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwyNTUsMjU1LDAuMDgpOyB9XHJcbn1cclxuXHJcbi50eC1pY29uIHtcclxuICBtYXQtaWNvbiB7IGZvbnQtc2l6ZTogMjRweDsgd2lkdGg6IDI0cHg7IGhlaWdodDogMjRweDsgfVxyXG59XHJcblxyXG4udHgtZGV0YWlscyB7XHJcbiAgZmxleDogMTtcclxuICAudHgtZGVzYyB7IGNvbG9yOiAjZTJlOGYwOyBmb250LXNpemU6IDAuOXJlbTsgZm9udC13ZWlnaHQ6IDUwMDsgfVxyXG4gIC50eC1kYXRlIHsgY29sb3I6ICM2NDc0OGI7IGZvbnQtc2l6ZTogMC44cmVtOyB9XHJcbn1cclxuXHJcbi50eC1hbW91bnQgeyBmb250LXdlaWdodDogNzAwOyBmb250LXNpemU6IDFyZW07IH1cclxuXHJcbi5zdGF0dXMtY2hpcCB7IGZvbnQtc2l6ZTogMC43NXJlbTsgZm9udC13ZWlnaHQ6IDYwMDsgfVxyXG5cclxuLm5vLXR4IHtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICBnYXA6IDEycHg7XHJcbiAgcGFkZGluZzogNDBweCAyMHB4O1xyXG4gIGNvbG9yOiAjNjQ3NDhiO1xyXG4gIHRleHQtYWxpZ246IGNlbnRlcjtcclxuXHJcbiAgbWF0LWljb24geyBmb250LXNpemU6IDQ4cHg7IHdpZHRoOiA0OHB4OyBoZWlnaHQ6IDQ4cHg7IG9wYWNpdHk6IDAuNTsgfVxyXG4gIHAgeyBtYXJnaW46IDA7IH1cclxufVxyXG5cclxuLyogw6LClMKAw6LClMKAw6LClMKAIEZvcm1zIMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgCAqL1xyXG4uZm9ybS1jYXJkIHtcclxuICBtYXgtd2lkdGg6IDU2MHB4O1xyXG4gIG1hcmdpbjogMCBhdXRvO1xyXG5cclxuICBtYXQtY2FyZC1oZWFkZXIge1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgICBnYXA6IDE2cHg7XHJcbiAgICBtYXJnaW4tYm90dG9tOiA4cHg7XHJcbiAgfVxyXG59XHJcblxyXG4uZm9ybS1oZWFkZXItaWNvbiB7XHJcbiAgd2lkdGg6IDUycHg7IGhlaWdodDogNTJweDtcclxuICBib3JkZXItcmFkaXVzOiAxNHB4O1xyXG4gIGRpc3BsYXk6IGZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG4gIGZsZXgtc2hyaW5rOiAwO1xyXG4gIG1hdC1pY29uIHsgY29sb3I6ICNmZmY7IGZvbnQtc2l6ZTogMjZweDsgd2lkdGg6IDI2cHg7IGhlaWdodDogMjZweDsgfVxyXG5cclxuICAmLmdyZWVuIHsgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzEwYjk4MSwgIzA1OTY2OSk7IH1cclxuICAmLm9yYW5nZSB7IGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmNTllMGIsICNkOTc3MDYpOyB9XHJcbn1cclxuXHJcbi53YWxsZXQtZm9ybSB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xyXG4gIGdhcDogNHB4O1xyXG4gIG1hcmdpbi10b3A6IDE2cHg7XHJcblxyXG4gIC5mdWxsLXdpZHRoIHsgd2lkdGg6IDEwMCU7IH1cclxufVxyXG5cclxuLmluZm8tYmFubmVyIHtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGFsaWduLWl0ZW1zOiBmbGV4LXN0YXJ0O1xyXG4gIGdhcDogMTBweDtcclxuICBiYWNrZ3JvdW5kOiByZ2JhKDU5LCAxMzAsIDI0NiwgMC4xKTtcclxuICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDU5LCAxMzAsIDI0NiwgMC4yNSk7XHJcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcclxuICBwYWRkaW5nOiAxMnB4IDE2cHg7XHJcbiAgY29sb3I6ICM5M2M1ZmQ7XHJcbiAgZm9udC1zaXplOiAwLjg3NXJlbTtcclxuICBtYXJnaW4tYm90dG9tOiA4cHg7XHJcblxyXG4gIG1hdC1pY29uIHsgZmxleC1zaHJpbms6IDA7IGZvbnQtc2l6ZTogMThweDsgd2lkdGg6IDE4cHg7IGhlaWdodDogMThweDsgbWFyZ2luLXRvcDogMXB4OyB9XHJcbn1cclxuXHJcbi5iYWxhbmNlLWRpc3BsYXkge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICBnYXA6IDhweDtcclxuICBiYWNrZ3JvdW5kOiByZ2JhKDE2LCAxODUsIDEyOSwgMC4wOCk7XHJcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgxNiwgMTg1LCAxMjksIDAuMik7XHJcbiAgYm9yZGVyLXJhZGl1czogMTBweDtcclxuICBwYWRkaW5nOiAxMHB4IDE0cHg7XHJcbiAgY29sb3I6ICMzNGQzOTk7XHJcbiAgZm9udC1zaXplOiAwLjlyZW07XHJcbiAgbWFyZ2luLWJvdHRvbTogMTZweDtcclxuXHJcbiAgbWF0LWljb24geyBmb250LXNpemU6IDE4cHg7IHdpZHRoOiAxOHB4OyBoZWlnaHQ6IDE4cHg7IH1cclxuICBzdHJvbmcgeyBjb2xvcjogIzZlZTdiNzsgfVxyXG59XHJcblxyXG4ubm8tc3Rva3ZlbHMtd2FybiB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGdhcDogMTBweDtcclxuICBiYWNrZ3JvdW5kOiByZ2JhKDI0NSwgMTU4LCAxMSwgMC4wOCk7XHJcbiAgYm9yZGVyOiAxcHggc29saWQgcmdiYSgyNDUsIDE1OCwgMTEsIDAuMjUpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XHJcbiAgcGFkZGluZzogMTRweCAxNnB4O1xyXG4gIGNvbG9yOiAjZmNkMzRkO1xyXG4gIGZvbnQtc2l6ZTogMC45cmVtO1xyXG5cclxuICBtYXQtaWNvbiB7IGZsZXgtc2hyaW5rOiAwOyB9XHJcbiAgYSB7IGNvbG9yOiAjZmJiZjI0OyB0ZXh0LWRlY29yYXRpb246IHVuZGVybGluZTsgfVxyXG59XHJcblxyXG4ucm91dGluZy1yZXN1bHQge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgYWxpZ24taXRlbXM6IGZsZXgtc3RhcnQ7XHJcbiAgZ2FwOiAxMnB4O1xyXG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XHJcbiAgcGFkZGluZzogMTRweCAxNnB4O1xyXG4gIG1hcmdpbi1ib3R0b206IDE2cHg7XHJcbiAgZm9udC1zaXplOiAwLjlyZW07XHJcblxyXG4gIG1hdC1pY29uIHsgZmxleC1zaHJpbms6IDA7IGZvbnQtc2l6ZTogMjJweDsgd2lkdGg6IDIycHg7IGhlaWdodDogMjJweDsgbWFyZ2luLXRvcDogMnB4OyB9XHJcblxyXG4gIHN0cm9uZyB7IGRpc3BsYXk6IGJsb2NrOyBtYXJnaW4tYm90dG9tOiA0cHg7IGZvbnQtc2l6ZTogMC45NXJlbTsgfVxyXG4gIHAgeyBtYXJnaW46IDA7IG9wYWNpdHk6IDAuODU7IH1cclxuXHJcbiAgJi5yb3V0ZWQtc3Rva3ZlbCB7XHJcbiAgICBiYWNrZ3JvdW5kOiByZ2JhKDE2LCAxODUsIDEyOSwgMC4xKTtcclxuICAgIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMTYsIDE4NSwgMTI5LCAwLjMpO1xyXG4gICAgY29sb3I6ICMzNGQzOTk7XHJcbiAgfVxyXG5cclxuICAmLnJvdXRlZC13YWxsZXQge1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSg1OSwgMTMwLCAyNDYsIDAuMSk7XHJcbiAgICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDU5LCAxMzAsIDI0NiwgMC4zKTtcclxuICAgIGNvbG9yOiAjOTNjNWZkO1xyXG4gIH1cclxufVxyXG5cclxuLmZvcm0tYWN0aW9ucyB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBqdXN0aWZ5LWNvbnRlbnQ6IGZsZXgtZW5kO1xyXG4gIGdhcDogMTJweDtcclxuICBtYXJnaW4tdG9wOiA4cHg7XHJcbn1cclxuXHJcbi5zdG9rdmVsLW9wdGlvbiB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogY2VudGVyO1xyXG4gIGdhcDogMTBweDtcclxuICBwYWRkaW5nOiA0cHggMDtcclxuXHJcbiAgLm9wdGlvbi1pY29uIHtcclxuICAgIGZvbnQtc2l6ZTogMjBweDsgd2lkdGg6IDIwcHg7IGhlaWdodDogMjBweDsgZmxleC1zaHJpbms6IDA7XHJcbiAgICAmLndhbGxldC1pY29uICB7IGNvbG9yOiAjNjM2NmYxOyB9XHJcbiAgICAmLnN0b2t2ZWwtaWNvbiB7IGNvbG9yOiAjMTBiOTgxOyB9XHJcbiAgfVxyXG5cclxuICAub3B0aW9uLXRleHQge1xyXG4gICAgZGlzcGxheTogZmxleDtcclxuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XHJcbiAgICAub3B0aW9uLW5hbWUgeyBmb250LXdlaWdodDogNTAwOyBmb250LXNpemU6IDAuOXJlbTsgfVxyXG4gICAgLm9wdGlvbi1tZXRhIHsgZm9udC1zaXplOiAwLjc1cmVtOyBjb2xvcjogIzY0NzQ4YjsgfVxyXG4gIH1cclxufVxyXG5cclxuLnN0b2t2ZWwtaW5mby1jaGlwLCAud2FsbGV0LWluZm8tY2hpcCB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBhbGlnbi1pdGVtczogZmxleC1zdGFydDtcclxuICBnYXA6IDhweDtcclxuICBib3JkZXItcmFkaXVzOiAxMHB4O1xyXG4gIHBhZGRpbmc6IDEwcHggMTRweDtcclxuICBmb250LXNpemU6IDAuODVyZW07XHJcbiAgbWFyZ2luLWJvdHRvbTogOHB4O1xyXG5cclxuICBtYXQtaWNvbiB7IGZvbnQtc2l6ZTogMTZweDsgd2lkdGg6IDE2cHg7IGhlaWdodDogMTZweDsgZmxleC1zaHJpbms6IDA7IG1hcmdpbi10b3A6IDFweDsgfVxyXG59XHJcblxyXG4uc3Rva3ZlbC1pbmZvLWNoaXAge1xyXG4gIGJhY2tncm91bmQ6IHJnYmEoMTYsIDE4NSwgMTI5LCAwLjA4KTtcclxuICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDE2LCAxODUsIDEyOSwgMC4yKTtcclxuICBjb2xvcjogIzZlZTdiNztcclxuICBzdHJvbmcgeyBjb2xvcjogIzM0ZDM5OTsgfVxyXG59XHJcblxyXG4ud2FsbGV0LWluZm8tY2hpcCB7XHJcbiAgYmFja2dyb3VuZDogcmdiYSg5OSwgMTAyLCAyNDEsIDAuMDgpO1xyXG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoOTksIDEwMiwgMjQxLCAwLjIpO1xyXG4gIGNvbG9yOiAjYTViNGZjO1xyXG59XHJcblxyXG4vKiDDosKUwoDDosKUwoDDosKUwoAgSGlzdG9yeSB0YWJsZSDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoAgKi9cclxuLnR4LXRhYmxlLXdyYXAgeyBvdmVyZmxvdy14OiBhdXRvOyB9XHJcblxyXG4udHgtdGFibGUge1xyXG4gIHdpZHRoOiAxMDAlO1xyXG4gIGJhY2tncm91bmQ6IHRyYW5zcGFyZW50ICFpbXBvcnRhbnQ7XHJcblxyXG4gIHRoIHsgY29sb3I6ICM5NGEzYjggIWltcG9ydGFudDsgZm9udC13ZWlnaHQ6IDYwMDsgfVxyXG4gIHRkIHsgY29sb3I6ICNlMmU4ZjAgIWltcG9ydGFudDsgfVxyXG4gIHRyOmhvdmVyIHRkIHsgYmFja2dyb3VuZDogcmdiYSgyNTUsMjU1LDI1NSwwLjA0KSAhaW1wb3J0YW50OyB9XHJcbn1cclxuXHJcbi8qIMOiwpTCgMOiwpTCgMOiwpTCgCBGb3JtIGZpZWxkIG92ZXJyaWRlIMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgCAqL1xyXG46Om5nLWRlZXAgLndhbGxldC1mb3JtIHtcclxuICAubWF0LW1kYy1mb3JtLWZpZWxkLXN1YnNjcmlwdC13cmFwcGVyIHsgbWFyZ2luLWJvdHRvbTogNHB4OyB9XHJcbiAgLm1hdC1tZGMtdGV4dC1maWVsZC13cmFwcGVyIHsgYmFja2dyb3VuZDogcmdiYSgyNTUsMjU1LDI1NSwwLjA1KSAhaW1wb3J0YW50OyB9XHJcbiAgLm1hdC1tZGMtZm9ybS1maWVsZC1sYWJlbCB7IGNvbG9yOiAjOTRhM2I4ICFpbXBvcnRhbnQ7IH1cclxuICBpbnB1dCB7IGNvbG9yOiAjZjhmYWZjICFpbXBvcnRhbnQ7IH1cclxufVxyXG5cclxuLyogw6LClMKAw6LClMKAw6LClMKAIFJlc3BvbnNpdmUgw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAICovXHJcbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCkge1xyXG4gIC53YWxsZXQtaGVyby1jb250ZW50IHsgZmxleC1kaXJlY3Rpb246IGNvbHVtbjsgfVxyXG4gIC53YWxsZXQtYmFsYW5jZS1jYXJkIHsgd2lkdGg6IDEwMCU7IG1pbi13aWR0aDogdW5zZXQ7IH1cclxuICAud2FsbGV0LXRhYnMgeyBwYWRkaW5nOiAxMnB4OyB9XHJcbiAgLndhbGxldC10YWIgeyBwYWRkaW5nOiA4cHggMTRweDsgZm9udC1zaXplOiAwLjhyZW07IH1cclxuICAud2FsbGV0LWNvbnRlbnQgeyBwYWRkaW5nOiAwIDEycHggMjBweDsgfVxyXG4gIC5vdmVydmlldy1ncmlkIHsgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnIgMWZyOyB9XHJcbn1cclxuXHJcblxuLyogw6LClMKAw6LClMKAw6LClMKAIE1vbmV5IGZsb3dzICh0b3AtdXAsIGNvbnRyaWJ1dGUsIHdpdGhkcmF3KSDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoAgKi9cbi5iYWxhbmNlLWV4dHJhIHtcbiAgZGlzcGxheTogZmxleDsgZmxleC1kaXJlY3Rpb246IGNvbHVtbjsgZ2FwOiA0cHg7IG1hcmdpbjogNHB4IDAgMTJweDtcbiAgc3BhbiB7IGRpc3BsYXk6IGZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGdhcDogNnB4OyBjb2xvcjogIzk0YTNiODsgZm9udC1zaXplOiAwLjhyZW07IH1cbiAgbWF0LWljb24geyBmb250LXNpemU6IDE2cHg7IHdpZHRoOiAxNnB4OyBoZWlnaHQ6IDE2cHg7IH1cbn1cbi5saWdodC1idG4geyBjb2xvcjogI2UyZThmMCAhaW1wb3J0YW50OyBib3JkZXItY29sb3I6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4zKSAhaW1wb3J0YW50OyB9XG5cbi5mb3JtLWhlYWRlci1pY29uLmJsdWUgeyBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMjU2M2ViLCAjMWQ0ZWQ4KTsgfVxuXG4ucXVpY2stYW1vdW50cyB7XG4gIGRpc3BsYXk6IGZsZXg7IGZsZXgtd3JhcDogd3JhcDsgZ2FwOiA4cHg7IG1hcmdpbi1ib3R0b206IDEycHg7XG4gIGJ1dHRvbiB7IGNvbG9yOiAjZTJlOGYwOyBib3JkZXItY29sb3I6IHJnYmEoMjU1LCAyNTUsIDI1NSwgMC4yKTsgfVxufVxuXG4ucXVvdGUge1xuICBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMSk7IGJvcmRlci1yYWRpdXM6IDEycHg7IHBhZGRpbmc6IDEycHggMTZweDsgbWFyZ2luLWJvdHRvbTogMTJweDtcbiAgLnF1b3RlLXJvdyB7XG4gICAgZGlzcGxheTogZmxleDsganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuOyBwYWRkaW5nOiA0cHggMDsgY29sb3I6ICNjYmQ1ZTE7XG4gICAgZm9udC12YXJpYW50LW51bWVyaWM6IHRhYnVsYXItbnVtcztcbiAgICAmLmNyZWRpdCB7IGNvbG9yOiAjMzRkMzk5OyB9XG4gICAgJi50b3RhbCB7IGNvbG9yOiAjZjhmYWZjOyBmb250LXdlaWdodDogNzAwOyBib3JkZXItdG9wOiAxcHggc29saWQgcmdiYSgyNTUsIDI1NSwgMjU1LCAwLjEpOyBtYXJnaW4tdG9wOiA2cHg7IHBhZGRpbmctdG9wOiAxMHB4OyB9XG4gIH1cbiAgLnF1b3RlLW5vdGUgeyBtYXJnaW4tdG9wOiA4cHg7IGNvbG9yOiAjZmJiZjI0OyBmb250LXNpemU6IDAuODVyZW07IH1cbn1cblxuLmxpbmssIC5xdW90ZS1ub3RlIGEgeyBjb2xvcjogI2E1YjRmYzsgY3Vyc29yOiBwb2ludGVyOyB0ZXh0LWRlY29yYXRpb246IHVuZGVybGluZTsgfVxuLm11dGVkIHsgY29sb3I6ICM5NGEzYjg7IGZvbnQtc2l6ZTogMC44NXJlbTsgfVxuLmVycm9yLXRleHQge1xuICBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDZweDsgY29sb3I6ICNmODcxNzE7IGZvbnQtc2l6ZTogMC44NXJlbTtcbiAgbWF0LWljb24geyBmb250LXNpemU6IDE4cHg7IHdpZHRoOiAxOHB4OyBoZWlnaHQ6IDE4cHg7IH1cbn1cblxuLm9wZW4tcGF5bWVudHMgeyBtYXJnaW4tYm90dG9tOiAyMHB4OyB9XG4ucm93LWFjdGlvbnMgeyBkaXNwbGF5OiBmbGV4OyBnYXA6IDZweDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgfVxuXG4udHgtaWNvbiB7XG4gICYuY3JlZGl0IHsgY29sb3I6ICMxMGI5ODE7IH1cbiAgJi5kZWJpdCB7IGNvbG9yOiAjZjg3MTcxOyB9XG4gICYucGVuZGluZyB7IGNvbG9yOiAjZmJiZjI0OyB9XG59XG4udHgtYW1vdW50IHsgZm9udC13ZWlnaHQ6IDYwMDsgZm9udC12YXJpYW50LW51bWVyaWM6IHRhYnVsYXItbnVtcztcbiAgJi5jcmVkaXQgeyBjb2xvcjogIzEwYjk4MTsgfVxuICAmLmRlYml0IHsgY29sb3I6ICNmODcxNzE7IH1cbn1cbi50eC10YWJsZSB0ZC5jcmVkaXQgeyBjb2xvcjogIzEwYjk4MSAhaW1wb3J0YW50OyB9XG4udHgtdGFibGUgdGQuZGViaXQgeyBjb2xvcjogI2Y4NzE3MSAhaW1wb3J0YW50OyB9XG4udHgtdGFibGUgLm51bSB7IHRleHQtYWxpZ246IHJpZ2h0OyBmb250LXZhcmlhbnQtbnVtZXJpYzogdGFidWxhci1udW1zOyB9XG5cbi5jaGlwIHtcbiAgZGlzcGxheTogaW5saW5lLWJsb2NrOyBwYWRkaW5nOiAycHggMTBweDsgYm9yZGVyLXJhZGl1czogOTk5cHg7IGZvbnQtc2l6ZTogMC43NXJlbTsgd2hpdGUtc3BhY2U6IG5vd3JhcDtcbiAgYmFja2dyb3VuZDogcmdiYSgyNTEsIDE5MSwgMzYsIDAuMTUpOyBjb2xvcjogI2ZiYmYyNDtcbiAgJi5vayB7IGJhY2tncm91bmQ6IHJnYmEoMTYsIDE4NSwgMTI5LCAwLjE1KTsgY29sb3I6ICMzNGQzOTk7IH1cbiAgJi5iYWQgeyBiYWNrZ3JvdW5kOiByZ2JhKDI0OCwgMTEzLCAxMTMsIDAuMTUpOyBjb2xvcjogI2Y4NzE3MTsgfVxufVxuXG4vKiBXaXRoZHJhdzogdGhlIHN0ZXBzIHRvIGdldCB0aGVyZSAqL1xuLnN0ZXBzIHtcbiAgbGlzdC1zdHlsZTogbm9uZTsgbWFyZ2luOiAwOyBwYWRkaW5nOiAwOyBjb3VudGVyLXJlc2V0OiBzdGVwO1xuICBsaSB7XG4gICAgcG9zaXRpb246IHJlbGF0aXZlOyBwYWRkaW5nOiAwIDAgMjBweCAzNHB4O1xuICAgICY6bm90KDpsYXN0LWNoaWxkKTo6YmVmb3JlIHtcbiAgICAgIGNvbnRlbnQ6ICcnOyBwb3NpdGlvbjogYWJzb2x1dGU7IGxlZnQ6IDExcHg7IHRvcDogMjhweDsgYm90dG9tOiA0cHg7IHdpZHRoOiAycHg7XG4gICAgICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMSk7XG4gICAgfVxuICAgICYuZG9uZSAuc3RlcC1oZWFkIG1hdC1pY29uIHsgY29sb3I6ICMxMGI5ODE7IH1cbiAgfVxuICAuc3RlcC1oZWFkIHtcbiAgICBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDEwcHg7IG1hcmdpbi1sZWZ0OiAtMzRweDsgY29sb3I6ICNmOGZhZmM7XG4gICAgbWF0LWljb24geyBjb2xvcjogIzY0NzQ4YjsgfVxuICB9XG4gIC5zdGVwLWJvZHkgeyBwYWRkaW5nLXRvcDogOHB4OyBjb2xvcjogI2NiZDVlMTtcbiAgICBwIHsgbWFyZ2luOiAwIDAgMTBweDsgZm9udC1zaXplOiAwLjlyZW07IH1cbiAgfVxufVxuLmJhbmstc3VtbWFyeSB7IGRpc3BsYXk6IGZsZXg7IGZsZXgtd3JhcDogd3JhcDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZ2FwOiAxMHB4OyB9XG4uaW5saW5lLWZvcm0ge1xuICBkaXNwbGF5OiBmbGV4OyBmbGV4LXdyYXA6IHdyYXA7IGFsaWduLWl0ZW1zOiBmbGV4LXN0YXJ0OyBnYXA6IDEwcHg7XG4gIG1hdC1mb3JtLWZpZWxkIHsgZmxleDogMSAxIDIyMHB4OyB9XG4gIGJ1dHRvbiB7IG1hcmdpbi10b3A6IDhweDsgfVxufVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
  }));
}
_staticBlock();
function msg(e, fallback = 'Something went wrong. Please try again.') {
  return e?.error?.message || fallback;
}
function fmt(n) {
  return Number(n).toLocaleString('en-ZA', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}
function purposeTitle(c) {
  return c.purpose === 'WALLET_TOP_UP' ? 'Top up your wallet' : c.purpose === 'CONTRIBUTION' ? 'Pay your contribution' : 'Pay for your plan';
}

/***/ })

}]);
//# sourceMappingURL=src_app_components_wallet_wallet_component_ts.js.map