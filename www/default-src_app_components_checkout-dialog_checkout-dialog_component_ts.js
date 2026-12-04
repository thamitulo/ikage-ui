"use strict";
(self["webpackChunkikage_ui"] = self["webpackChunkikage_ui"] || []).push([["default-src_app_components_checkout-dialog_checkout-dialog_component_ts"],{

/***/ 4249:
/*!*************************************************************************!*\
  !*** ./src/app/components/checkout-dialog/checkout-dialog.component.ts ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CheckoutDialogComponent: () => (/* binding */ CheckoutDialogComponent)
/* harmony export */ });
/* harmony import */ var C_Projects_ikage_ui_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 9204);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/material/dialog */ 7760);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/material/button */ 4175);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/icon */ 3840);
/* harmony import */ var _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/material/progress-spinner */ 1134);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _services_wallet_wallet_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../services/wallet/wallet.service */ 9569);

var _staticBlock;












function CheckoutDialogComponent_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "dt");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](2, "Amount");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](3, "dd");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](5, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](6, "dt");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](7, "Platform fee");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](8, "dd");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](10, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"]("R", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind2"](5, 2, ctx_r0.checkout.amount, "1.2-2"));
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"]("R", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind2"](10, 5, ctx_r0.checkout.fee, "1.2-2"));
  }
}
function CheckoutDialogComponent_ng_container_18_p_1_span_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](2, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"]("This payment link works until ", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind2"](2, 1, ctx_r0.checkout.expiresAt, "d MMM, HH:mm"), ".");
  }
}
function CheckoutDialogComponent_ng_container_18_p_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "p", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](1, " You'll pay on Stitch's secure page (card, Instant EFT or your banking app), then come back here. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](2, CheckoutDialogComponent_ng_container_18_p_1_span_2_Template, 3, 4, "span", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx_r0.checkout.expiresAt);
  }
}
function CheckoutDialogComponent_ng_container_18_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](1, "mat-spinner", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](2, "div")(3, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](4, "Waiting for your payment\u2026");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](6, "Finish paying on the Stitch page. This updates by itself once Stitch confirms it.");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()();
  }
}
function CheckoutDialogComponent_ng_container_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](1, CheckoutDialogComponent_ng_container_18_p_1_Template, 3, 1, "p", 15)(2, CheckoutDialogComponent_ng_container_18_div_2_Template, 7, 0, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", !ctx_r0.following);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx_r0.following);
  }
}
function CheckoutDialogComponent_div_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "div", 20)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](2, "check_circle");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](3, "div")(4, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](5, "Payment received");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](6, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](ctx_r0.checkout.message);
  }
}
function CheckoutDialogComponent_div_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "div", 21)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](2, "account_balance_wallet");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](3, "div")(4, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](5, "Payment received and kept in your wallet");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](6, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](ctx_r0.checkout.message);
  }
}
function CheckoutDialogComponent_div_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "div", 22)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](2, "block");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](3, "div")(4, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](6, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](7, "Nothing was charged. If you did pay, the money will appear in your iKage wallet.");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](ctx_r0.checkout.status === "CANCELLED" ? "Payment cancelled" : "Payment link expired");
  }
}
function CheckoutDialogComponent_p_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "p", 23)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](2, "error_outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"](" ", ctx_r0.error);
  }
}
function CheckoutDialogComponent_ng_container_24_button_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "button", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("click", function CheckoutDialogComponent_ng_container_24_button_3_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r3);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r0.checkNow());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](1, " I've paid, check now ");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("disabled", ctx_r0.busy);
  }
}
function CheckoutDialogComponent_ng_container_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "button", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("click", function CheckoutDialogComponent_ng_container_24_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r0.cancelPayment());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](2, "Cancel payment");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](3, CheckoutDialogComponent_ng_container_24_button_3_Template, 2, 1, "button", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](4, "button", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("click", function CheckoutDialogComponent_ng_container_24_Template_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r2);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r0.pay());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](5, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](6, "open_in_new");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](8, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("disabled", ctx_r0.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx_r0.following);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("disabled", ctx_r0.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"](" ", ctx_r0.following ? "Open payment page again" : "Pay R" + _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind2"](8, 4, ctx_r0.checkout.total, "1.2-2"), " ");
  }
}
function CheckoutDialogComponent_button_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "button", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("click", function CheckoutDialogComponent_button_25_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r4);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r0.close());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](1, "Done");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
}
function CheckoutDialogComponent_button_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "button", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("click", function CheckoutDialogComponent_button_26_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r5);
      const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r0.close());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](1, "Pay later");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("disabled", ctx_r0.busy);
  }
}
/**
 * Takes the member through a Stitch payment: shows what they will pay, opens Stitch's page when they
 * click Pay (a click, so pop-up blockers allow it), then follows the payment until Stitch confirms it.
 * Closes with the checkout as it last was.
 */
class CheckoutDialogComponent {
  constructor(wallet, dialogRef, data) {
    this.wallet = wallet;
    this.dialogRef = dialogRef;
    this.data = data;
    this.following = false;
    this.busy = false;
    this.error = null;
    this.checkout = data.checkout;
    dialogRef.disableClose = true; // close through our buttons, so the caller always gets the result
  }
  get awaiting() {
    return this.checkout.status === 'AWAITING_PAYMENT';
  }
  pay() {
    var _this = this;
    return (0,C_Projects_ikage_ui_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.checkout.paymentUrl) return;
      yield _this.wallet.openPaymentPage(_this.checkout.paymentUrl);
      _this.startFollowing();
    })();
  }
  /** "I've paid": ask now rather than waiting for the next check. */
  checkNow() {
    this.busy = true;
    this.wallet.checkout(this.checkout.paymentRef).subscribe({
      next: c => {
        this.update(c);
        this.busy = false;
      },
      error: e => {
        this.error = message(e);
        this.busy = false;
      }
    });
  }
  cancelPayment() {
    this.busy = true;
    this.poll?.unsubscribe();
    this.wallet.cancelCheckout(this.checkout.paymentRef).subscribe({
      next: c => {
        this.update(c);
        this.busy = false;
      },
      error: e => {
        this.error = message(e);
        this.busy = false;
        if (this.following) this.startFollowing();
      }
    });
  }
  close() {
    this.dialogRef.close(this.checkout);
  }
  ngOnDestroy() {
    this.poll?.unsubscribe();
  }
  startFollowing() {
    this.following = true;
    this.poll?.unsubscribe();
    this.poll = this.wallet.follow(this.checkout.paymentRef).subscribe({
      next: c => this.update(c),
      error: () => {}
    });
  }
  update(c) {
    this.error = null;
    this.checkout = c;
    if (c.status !== 'AWAITING_PAYMENT') {
      this.poll?.unsubscribe();
      this.following = false;
      this.wallet.changed$.next();
    }
  }
  static #_ = _staticBlock = () => (this.ɵfac = function CheckoutDialogComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || CheckoutDialogComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdirectiveInject"](_services_wallet_wallet_service__WEBPACK_IMPORTED_MODULE_8__.WalletService), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdirectiveInject"](_angular_material_dialog__WEBPACK_IMPORTED_MODULE_2__.MatDialogRef), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdirectiveInject"](_angular_material_dialog__WEBPACK_IMPORTED_MODULE_2__.MAT_DIALOG_DATA));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineComponent"]({
    type: CheckoutDialogComponent,
    selectors: [["app-checkout-dialog"]],
    decls: 27,
    vars: 14,
    consts: [[1, "checkout-dialog"], [1, "dialog-header"], [1, "dialog-icon"], ["mat-dialog-title", ""], [1, "dialog-subtitle"], [1, "amounts"], [4, "ngIf"], [1, "total"], ["class", "outcome success", 4, "ngIf"], ["class", "outcome info", 4, "ngIf"], ["class", "outcome neutral", 4, "ngIf"], ["class", "error", 4, "ngIf"], ["align", "end"], ["mat-flat-button", "", "color", "primary", "type", "button", 3, "click", 4, "ngIf"], ["mat-button", "", "type", "button", 3, "disabled", "click", 4, "ngIf"], ["class", "hint", 4, "ngIf"], ["class", "waiting", 4, "ngIf"], [1, "hint"], [1, "waiting"], ["diameter", "28"], [1, "outcome", "success"], [1, "outcome", "info"], [1, "outcome", "neutral"], [1, "error"], ["mat-button", "", "type", "button", 3, "click", "disabled"], ["mat-stroked-button", "", "type", "button", 3, "disabled", "click", 4, "ngIf"], ["mat-flat-button", "", "color", "primary", "type", "button", 3, "click", "disabled"], ["mat-stroked-button", "", "type", "button", 3, "click", "disabled"], ["mat-flat-button", "", "color", "primary", "type", "button", 3, "click"]],
    template: function CheckoutDialogComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "mat-icon");
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](4, "lock");
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](5, "div")(6, "h2", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](8, "p", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](9, "Secure payment through Stitch");
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](10, "mat-dialog-content")(11, "dl", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](12, CheckoutDialogComponent_ng_container_12_Template, 11, 8, "ng-container", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](13, "dt", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](14, "You pay");
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](15, "dd", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](16);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](17, "number");
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](18, CheckoutDialogComponent_ng_container_18_Template, 3, 2, "ng-container", 6)(19, CheckoutDialogComponent_div_19_Template, 8, 1, "div", 8)(20, CheckoutDialogComponent_div_20_Template, 8, 1, "div", 9)(21, CheckoutDialogComponent_div_21_Template, 8, 1, "div", 10)(22, CheckoutDialogComponent_p_22_Template, 4, 1, "p", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](23, "mat-dialog-actions", 12);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](24, CheckoutDialogComponent_ng_container_24_Template, 9, 7, "ng-container", 6)(25, CheckoutDialogComponent_button_25_Template, 2, 0, "button", 13)(26, CheckoutDialogComponent_button_26_Template, 2, 1, "button", 14);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](ctx.data.title);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx.checkout.fee > 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](4);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"]("R", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind2"](17, 11, ctx.checkout.total, "1.2-2"));
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx.awaiting);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx.checkout.status === "COMPLETED");
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx.checkout.status === "PAID");
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx.checkout.status === "CANCELLED" || ctx.checkout.status === "EXPIRED");
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx.error);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx.awaiting);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", !ctx.awaiting);
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx.awaiting);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_1__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_1__.NgIf, _angular_material_dialog__WEBPACK_IMPORTED_MODULE_2__.MatDialogModule, _angular_material_dialog__WEBPACK_IMPORTED_MODULE_2__.MatDialogTitle, _angular_material_dialog__WEBPACK_IMPORTED_MODULE_2__.MatDialogActions, _angular_material_dialog__WEBPACK_IMPORTED_MODULE_2__.MatDialogContent, _angular_material_button__WEBPACK_IMPORTED_MODULE_3__.MatButtonModule, _angular_material_button__WEBPACK_IMPORTED_MODULE_3__.MatButton, _angular_material_icon__WEBPACK_IMPORTED_MODULE_4__.MatIconModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_4__.MatIcon, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_5__.MatProgressSpinnerModule, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_5__.MatProgressSpinner, _angular_common__WEBPACK_IMPORTED_MODULE_1__.DecimalPipe, _angular_common__WEBPACK_IMPORTED_MODULE_1__.DatePipe],
    styles: [".checkout-dialog[_ngcontent-%COMP%] {\n  min-width: 320px;\n  max-width: 480px;\n}\n\n.dialog-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  padding: 24px 24px 16px;\n  border-bottom: 1px solid rgba(0, 0, 0, 0.08);\n}\n.dialog-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0;\n  padding: 0;\n  font-size: 20px;\n  font-weight: 700;\n  color: #1a202c;\n}\n\n.dialog-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 12px;\n  flex-shrink: 0;\n  background: linear-gradient(135deg, #0d47a1, #1565c0);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.dialog-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #fff;\n}\n\n.dialog-subtitle[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #718096;\n  margin: 2px 0 0;\n}\n\n.amounts[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr auto;\n  gap: 6px 16px;\n  margin: 16px 0;\n}\n.amounts[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {\n  color: #4a5568;\n}\n.amounts[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\n  margin: 0;\n  text-align: right;\n  font-variant-numeric: tabular-nums;\n}\n.amounts[_ngcontent-%COMP%]   .total[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: #1a202c;\n  font-size: 17px;\n}\n\n.hint[_ngcontent-%COMP%] {\n  color: #4a5568;\n  font-size: 14px;\n  line-height: 1.5;\n}\n\n.waiting[_ngcontent-%COMP%], .outcome[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 14px;\n  align-items: flex-start;\n  padding: 14px;\n  border-radius: 10px;\n}\n.waiting[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .outcome[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  font-size: 14px;\n  color: #4a5568;\n}\n\n.waiting[_ngcontent-%COMP%] {\n  background: #eff6ff;\n}\n\n.outcome.success[_ngcontent-%COMP%] {\n  background: #ecfdf5;\n}\n.outcome.success[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #059669;\n}\n\n.outcome.info[_ngcontent-%COMP%] {\n  background: #eff6ff;\n}\n.outcome.info[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #2563eb;\n}\n\n.outcome.neutral[_ngcontent-%COMP%] {\n  background: #f7fafc;\n}\n.outcome.neutral[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #718096;\n}\n\n.error[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  color: #c53030;\n  font-size: 14px;\n}\n\nmat-dialog-actions[_ngcontent-%COMP%] {\n  padding: 8px 24px 20px;\n  flex-wrap: wrap;\n  gap: 4px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvY29tcG9uZW50cy9jaGVja291dC1kaWFsb2cvY2hlY2tvdXQtZGlhbG9nLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQW1CLGdCQUFBO0VBQWtCLGdCQUFBO0FBR3JDOztBQURBO0VBQ0UsYUFBQTtFQUFlLG1CQUFBO0VBQXFCLFNBQUE7RUFDcEMsdUJBQUE7RUFBeUIsNENBQUE7QUFPM0I7QUFORTtFQUFLLFNBQUE7RUFBVyxVQUFBO0VBQVksZUFBQTtFQUFpQixnQkFBQTtFQUFrQixjQUFBO0FBYWpFOztBQVhBO0VBQ0UsV0FBQTtFQUFhLFlBQUE7RUFBYyxtQkFBQTtFQUFxQixjQUFBO0VBQ2hELHFEQUFBO0VBQ0EsYUFBQTtFQUFlLG1CQUFBO0VBQXFCLHVCQUFBO0FBbUJ0QztBQWxCRTtFQUFXLFdBQUE7QUFxQmI7O0FBbkJBO0VBQW1CLGVBQUE7RUFBaUIsY0FBQTtFQUFnQixlQUFBO0FBeUJwRDs7QUF2QkE7RUFDRSxhQUFBO0VBQWUsK0JBQUE7RUFBaUMsYUFBQTtFQUFlLGNBQUE7QUE2QmpFO0FBNUJFO0VBQUssY0FBQTtBQStCUDtBQS9CeUI7RUFBSyxTQUFBO0VBQVcsaUJBQUE7RUFBbUIsa0NBQUE7QUFvQzVEO0FBbkNFO0VBQVMsZ0JBQUE7RUFBa0IsY0FBQTtFQUFnQixlQUFBO0FBd0M3Qzs7QUFyQ0E7RUFBUSxjQUFBO0VBQWdCLGVBQUE7RUFBaUIsZ0JBQUE7QUEyQ3pDOztBQXpDQTtFQUNFLGFBQUE7RUFBZSxTQUFBO0VBQVcsdUJBQUE7RUFBeUIsYUFBQTtFQUFlLG1CQUFBO0FBZ0RwRTtBQS9DRTtFQUFJLGVBQUE7RUFBaUIsZUFBQTtFQUFpQixjQUFBO0FBb0R4Qzs7QUFsREE7RUFBVyxtQkFBQTtBQXNEWDs7QUFyREE7RUFBbUIsbUJBQUE7QUF5RG5CO0FBekR3QztFQUFXLGNBQUE7QUE0RG5EOztBQTNEQTtFQUFnQixtQkFBQTtBQStEaEI7QUEvRHFDO0VBQVcsY0FBQTtBQWtFaEQ7O0FBakVBO0VBQW1CLG1CQUFBO0FBcUVuQjtBQXJFd0M7RUFBVyxjQUFBO0FBd0VuRDs7QUF0RUE7RUFBUyxhQUFBO0VBQWUsbUJBQUE7RUFBcUIsUUFBQTtFQUFVLGNBQUE7RUFBZ0IsZUFBQTtBQThFdkU7O0FBNUVBO0VBQXFCLHNCQUFBO0VBQXdCLGVBQUE7RUFBaUIsUUFBQTtBQWtGOUQiLCJzb3VyY2VzQ29udGVudCI6WyIuY2hlY2tvdXQtZGlhbG9nIHsgbWluLXdpZHRoOiAzMjBweDsgbWF4LXdpZHRoOiA0ODBweDsgfVxuXG4uZGlhbG9nLWhlYWRlciB7XG4gIGRpc3BsYXk6IGZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGdhcDogMTZweDtcbiAgcGFkZGluZzogMjRweCAyNHB4IDE2cHg7IGJvcmRlci1ib3R0b206IDFweCBzb2xpZCByZ2JhKDAsIDAsIDAsIC4wOCk7XG4gIGgyIHsgbWFyZ2luOiAwOyBwYWRkaW5nOiAwOyBmb250LXNpemU6IDIwcHg7IGZvbnQtd2VpZ2h0OiA3MDA7IGNvbG9yOiAjMWEyMDJjOyB9XG59XG4uZGlhbG9nLWljb24ge1xuICB3aWR0aDogNDRweDsgaGVpZ2h0OiA0NHB4OyBib3JkZXItcmFkaXVzOiAxMnB4OyBmbGV4LXNocmluazogMDtcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzBkNDdhMSwgIzE1NjVjMCk7XG4gIGRpc3BsYXk6IGZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICBtYXQtaWNvbiB7IGNvbG9yOiAjZmZmOyB9XG59XG4uZGlhbG9nLXN1YnRpdGxlIHsgZm9udC1zaXplOiAxM3B4OyBjb2xvcjogIzcxODA5NjsgbWFyZ2luOiAycHggMCAwOyB9XG5cbi5hbW91bnRzIHtcbiAgZGlzcGxheTogZ3JpZDsgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnIgYXV0bzsgZ2FwOiA2cHggMTZweDsgbWFyZ2luOiAxNnB4IDA7XG4gIGR0IHsgY29sb3I6ICM0YTU1Njg7IH0gZGQgeyBtYXJnaW46IDA7IHRleHQtYWxpZ246IHJpZ2h0OyBmb250LXZhcmlhbnQtbnVtZXJpYzogdGFidWxhci1udW1zOyB9XG4gIC50b3RhbCB7IGZvbnQtd2VpZ2h0OiA3MDA7IGNvbG9yOiAjMWEyMDJjOyBmb250LXNpemU6IDE3cHg7IH1cbn1cblxuLmhpbnQgeyBjb2xvcjogIzRhNTU2ODsgZm9udC1zaXplOiAxNHB4OyBsaW5lLWhlaWdodDogMS41OyB9XG5cbi53YWl0aW5nLCAub3V0Y29tZSB7XG4gIGRpc3BsYXk6IGZsZXg7IGdhcDogMTRweDsgYWxpZ24taXRlbXM6IGZsZXgtc3RhcnQ7IHBhZGRpbmc6IDE0cHg7IGJvcmRlci1yYWRpdXM6IDEwcHg7XG4gIHAgeyBtYXJnaW46IDRweCAwIDA7IGZvbnQtc2l6ZTogMTRweDsgY29sb3I6ICM0YTU1Njg7IH1cbn1cbi53YWl0aW5nIHsgYmFja2dyb3VuZDogI2VmZjZmZjsgfVxuLm91dGNvbWUuc3VjY2VzcyB7IGJhY2tncm91bmQ6ICNlY2ZkZjU7IG1hdC1pY29uIHsgY29sb3I6ICMwNTk2Njk7IH0gfVxuLm91dGNvbWUuaW5mbyB7IGJhY2tncm91bmQ6ICNlZmY2ZmY7IG1hdC1pY29uIHsgY29sb3I6ICMyNTYzZWI7IH0gfVxuLm91dGNvbWUubmV1dHJhbCB7IGJhY2tncm91bmQ6ICNmN2ZhZmM7IG1hdC1pY29uIHsgY29sb3I6ICM3MTgwOTY7IH0gfVxuXG4uZXJyb3IgeyBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDZweDsgY29sb3I6ICNjNTMwMzA7IGZvbnQtc2l6ZTogMTRweDsgfVxuXG5tYXQtZGlhbG9nLWFjdGlvbnMgeyBwYWRkaW5nOiA4cHggMjRweCAyMHB4OyBmbGV4LXdyYXA6IHdyYXA7IGdhcDogNHB4OyB9XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  }));
}
_staticBlock();
function message(e) {
  return e?.error?.message || 'Something went wrong. Please try again.';
}

/***/ }),

/***/ 6515:
/*!***********************************************************!*\
  !*** ./node_modules/@capacitor/browser/dist/esm/index.js ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Browser: () => (/* binding */ Browser)
/* harmony export */ });
/* harmony import */ var _capacitor_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @capacitor/core */ 4070);
/* harmony import */ var _definitions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./definitions */ 7713);

const Browser = (0,_capacitor_core__WEBPACK_IMPORTED_MODULE_0__.registerPlugin)('Browser', {
  web: () => __webpack_require__.e(/*! import() */ "node_modules_capacitor_browser_dist_esm_web_js").then(__webpack_require__.bind(__webpack_require__, /*! ./web */ 2281)).then(m => new m.BrowserWeb())
});



/***/ }),

/***/ 7713:
/*!*****************************************************************!*\
  !*** ./node_modules/@capacitor/browser/dist/esm/definitions.js ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ 9569:
/*!***************************************************!*\
  !*** ./src/app/services/wallet/wallet.service.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   WalletService: () => (/* binding */ WalletService)
/* harmony export */ });
/* harmony import */ var C_Projects_ikage_ui_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 9204);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 3855);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 819);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 4876);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs/operators */ 6647);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs/operators */ 1249);
/* harmony import */ var _capacitor_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @capacitor/core */ 4070);
/* harmony import */ var _capacitor_browser__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @capacitor/browser */ 6515);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../environments/environment */ 6052);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 4205);

var _staticBlock;








/**
 * The member's money: wallet, payments through Stitch (checkouts), bank account and withdrawals.
 * Nothing here credits money: a top-up or a contribution by card/EFT starts a Stitch checkout, and the
 * backend credits the wallet once Stitch reports it paid.
 */
class WalletService {
  constructor(http) {
    this.http = http;
    this.api = _environments_environment__WEBPACK_IMPORTED_MODULE_8__.environment.apiUrl;
    /** Emits after money moved, so balances shown elsewhere can reload. */
    this.changed$ = new rxjs__WEBPACK_IMPORTED_MODULE_2__.Subject();
  }
  // ── Wallet ───────────────────────────────────────────────────────────────
  summary() {
    return this.http.get(`${this.api}wallet`);
  }
  statement(page = 0, size = 20) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('page', page).set('size', size);
    return this.http.get(`${this.api}wallet/statement`, {
      params
    });
  }
  /** Starts a top-up: send the member to the checkout's paymentUrl. */
  topUp(amount) {
    return this.http.post(`${this.api}wallet/top-ups`, {
      amount
    });
  }
  quoteContribution(stokvelId, amount) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('stokvelId', stokvelId).set('amount', amount);
    return this.http.get(`${this.api}wallet/contributions/quote`, {
      params
    });
  }
  /** Pays a contribution (+ fee) from the wallet. Reuse requestId when retrying the same contribution. */
  contributeFromWallet(stokvelId, amount, requestId) {
    return this.http.post(`${this.api}wallet/contributions`, {
      stokvelId,
      amount,
      requestId
    });
  }
  // ── Payments through Stitch (checkouts) ──────────────────────────────────
  /** A contribution paid by card/EFT: the member pays amount + fee at paymentUrl. */
  payContribution(stokvelId, amount) {
    return this.http.post(`${this.api}payments/checkouts`, {
      purpose: 'CONTRIBUTION',
      stokvelId,
      amount
    });
  }
  /** The checkout's status; the backend asks Stitch while it still awaits payment. */
  checkout(paymentRef) {
    return this.http.get(`${this.api}payments/checkouts/${encodeURIComponent(paymentRef)}`);
  }
  cancelCheckout(paymentRef) {
    return this.http.post(`${this.api}payments/checkouts/${encodeURIComponent(paymentRef)}/cancel`, {});
  }
  recentCheckouts(limit = 10) {
    return this.http.get(`${this.api}payments/checkouts`, {
      params: new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('limit', limit)
    });
  }
  /**
   * Asks for the checkout's status every few seconds until it is no longer awaiting payment (emitting
   * each answer, the last one included), for up to 15 minutes.
   */
  follow(paymentRef, everyMs = 4000) {
    const until = Date.now() + 15 * 60 * 1000;
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.timer)(0, everyMs).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.switchMap)(() => this.checkout(paymentRef)), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.takeWhile)(c => c.status === 'AWAITING_PAYMENT' && Date.now() < until, true));
  }
  /** Opens Stitch's payment page: the in-app browser on the phone apps, a new tab on the web. */
  openPaymentPage(url) {
    return (0,C_Projects_ikage_ui_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_capacitor_core__WEBPACK_IMPORTED_MODULE_6__.Capacitor.isNativePlatform()) {
        yield _capacitor_browser__WEBPACK_IMPORTED_MODULE_7__.Browser.open({
          url
        });
        return;
      }
      // Not the 'noopener' feature: with it window.open returns null even when the tab opened.
      const tab = window.open(url, '_blank');
      if (tab) {
        tab.opener = null;
      } else {
        window.location.href = url; // pop-up blocked: go there in this tab
      }
    })();
  }
  // ── Bank account and withdrawals ─────────────────────────────────────────
  /** null when the member has no bank account yet (204). */
  bankAccount() {
    return this.http.get(`${this.api}payouts/account`);
  }
  saveBankAccount(request) {
    return this.http.put(`${this.api}payouts/account`, request);
  }
  bankVerification() {
    return this.http.get(`${this.api}payouts/account/verification`);
  }
  startBankVerification() {
    return this.http.post(`${this.api}payouts/account/verification`, {});
  }
  submitBankVerification(orderId, idNumber) {
    return this.http.post(`${this.api}payouts/account/verification/${encodeURIComponent(orderId)}`, {
      idNumber
    });
  }
  withdraw(amount) {
    return this.http.post(`${this.api}payouts/withdrawals`, {
      amount
    });
  }
  withdrawals(limit = 10) {
    return this.http.get(`${this.api}payouts/withdrawals`, {
      params: new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('limit', limit)
    });
  }
  // ── Debit orders ─────────────────────────────────────────────────────────
  debitOrders() {
    return this.http.get(`${this.api}debit-orders`);
  }
  debitOrderQuote(stokvelId) {
    return this.http.get(`${this.api}debit-orders/quote`, {
      params: new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams().set('stokvelId', stokvelId)
    });
  }
  /** The member then approves it in their banking app (approvalUrl). */
  setUpDebitOrder(stokvelId, collectionDay, idNumber) {
    return this.http.post(`${this.api}debit-orders`, {
      stokvelId,
      collectionDay,
      idNumber
    });
  }
  refreshDebitOrder(id) {
    return this.http.post(`${this.api}debit-orders/${id}/refresh`, {});
  }
  cancelDebitOrder(id) {
    return this.http.post(`${this.api}debit-orders/${id}/cancel`, {});
  }
  // ── Mobile number (SMS) ──────────────────────────────────────────────────
  phone() {
    return this.http.get(`${this.api}profile/phone`);
  }
  requestPhoneCode(number) {
    return this.http.post(`${this.api}profile/phone`, {
      number
    });
  }
  confirmPhone(code) {
    return this.http.post(`${this.api}profile/phone/confirm`, {
      code
    });
  }
  setSmsOptIn(smsOptIn) {
    return this.http.put(`${this.api}profile/phone/sms`, {
      smsOptIn
    });
  }
  removePhone() {
    return this.http.delete(`${this.api}profile/phone`);
  }
  /** A fresh id for one contribution: sent again on a retry so the backend doesn't contribute twice. */
  static newRequestId() {
    return (globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`).replace(/[^A-Za-z0-9-]/g, '').slice(0, 64);
  }
  static #_ = _staticBlock = () => (this.ɵfac = function WalletService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || WalletService)(_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient));
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineInjectable"]({
    token: WalletService,
    factory: WalletService.ɵfac,
    providedIn: 'root'
  }));
}
_staticBlock();

/***/ })

}]);
//# sourceMappingURL=default-src_app_components_checkout-dialog_checkout-dialog_component_ts.js.map