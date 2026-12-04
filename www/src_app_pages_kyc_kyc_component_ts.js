"use strict";
(self["webpackChunkikage_ui"] = self["webpackChunkikage_ui"] || []).push([["src_app_pages_kyc_kyc_component_ts"],{

/***/ 479:
/*!********************************************!*\
  !*** ./src/app/pages/kyc/kyc.component.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   KycComponent: () => (/* binding */ KycComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 9452);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 4876);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs/operators */ 1318);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs/operators */ 9475);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs/operators */ 6647);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs/operators */ 1249);
/* harmony import */ var _material_module__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../material.module */ 9439);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _services_kyc_kyc_service__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../services/kyc/kyc.service */ 3161);
/* harmony import */ var _services_wallet_wallet_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../services/wallet/wallet.service */ 9569);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/material/snack-bar */ 3347);
/* harmony import */ var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/material/form-field */ 8388);
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/material/input */ 5541);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/material/icon */ 3840);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/material/button */ 4175);
/* harmony import */ var _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/material/progress-spinner */ 1134);
var _staticBlock;

















function KycComponent_div_10_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 14)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2, "error_outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"]("", (ctx_r1.status == null ? null : ctx_r1.status.rejectionReason) || "We couldn't verify your identity.", " You can try again.");
  }
}
function KycComponent_div_10_mat_spinner_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "mat-spinner", 15);
  }
}
function KycComponent_div_10_mat_icon_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1, "lock");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
}
function KycComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](1, KycComponent_div_10_div_1_Template, 5, 1, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "ol", 10)(3, "li");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](5, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "li");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](7, "Enter your ID number and take a selfie.");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](8, "li");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](9, "We check the selfie against your Home Affairs photo, usually within a minute.");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](10, "button", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function KycComponent_div_10_Template_button_click_10_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r1.start());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](11, KycComponent_div_10_mat_spinner_11_Template, 1, 0, "mat-spinner", 12)(12, KycComponent_div_10_mat_icon_12_Template, 2, 0, "mat-icon", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](14, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", (ctx_r1.status == null ? null : ctx_r1.status.kycStatus) === "REJECTED");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"]("Pay R", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind2"](5, 6, ctx_r1.price, "1.2-2"), " for the check through Stitch (card or Instant EFT).");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("disabled", ctx_r1.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r1.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", !ctx_r1.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" Pay R", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind2"](14, 9, ctx_r1.price, "1.2-2"), " and start ");
  }
}
function KycComponent_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 8)(1, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "mat-spinner", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipe"](5, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "div", 18)(7, "button", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function KycComponent_div_11_Template_button_click_7_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r1.checkNow());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](8, "I've paid, check now");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](9, "button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function KycComponent_div_11_Template_button_click_9_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r3);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r1.pay());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](10, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](11, "open_in_new");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](12, " Open payment page");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"]("Waiting for your R", _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵpipeBind2"](5, 2, ctx_r1.price, "1.2-2"), " payment. This page updates once Stitch confirms it.");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("disabled", ctx_r1.busy);
  }
}
function KycComponent_form_12_div_1_span_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"]("(", ctx_r1.status == null ? null : ctx_r1.status.attemptsLeft, " attempt(s) left on this payment)");
  }
}
function KycComponent_form_12_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 32)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2, "info_outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](5, KycComponent_form_12_div_1_span_5_Template, 2, 1, "span", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"]("", ctx_r1.status == null ? null : ctx_r1.status.message, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r1.status == null ? null : ctx_r1.status.attemptsLeft);
  }
}
function KycComponent_form_12_img_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "img", 33);
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("src", ctx_r1.selfiePreview, _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵsanitizeUrl"]);
  }
}
function KycComponent_form_12_span_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "span")(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2, "photo_camera");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3, " Take a selfie");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
}
function KycComponent_form_12_p_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "p", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](ctx_r1.selfieError);
  }
}
function KycComponent_form_12_mat_spinner_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "mat-spinner", 15);
  }
}
function KycComponent_form_12_mat_icon_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1, "send");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
}
function KycComponent_form_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "form", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("ngSubmit", function KycComponent_form_12_Template_form_ngSubmit_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r1.submit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](1, KycComponent_form_12_div_1_Template, 6, 2, "div", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "mat-form-field", 23)(3, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4, "South African ID number");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](5, "input", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "mat-icon", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](7, "badge");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](8, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](9, "Enter your 13-digit ID number");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](10, "label", 26)(11, "input", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("change", function KycComponent_form_12_Template_input_change_11_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r4);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r1.onSelfie($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](12, KycComponent_form_12_img_12_Template, 1, 1, "img", 28)(13, KycComponent_form_12_span_13_Template, 4, 0, "span", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](14, "p", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](15, "Face the camera in good light, without glasses or a hat. The photo is sent to VerifyNow for the check and isn't stored by iKage.");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](16, KycComponent_form_12_p_16_Template, 2, 1, "p", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](17, "button", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](18, KycComponent_form_12_mat_spinner_18_Template, 1, 0, "mat-spinner", 12)(19, KycComponent_form_12_mat_icon_19_Template, 2, 0, "mat-icon", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](20);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("formGroup", ctx_r1.form);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", (ctx_r1.status == null ? null : ctx_r1.status.result) === "RETRY" || (ctx_r1.status == null ? null : ctx_r1.status.result) === "UNAVAILABLE");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r1.selfiePreview);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", !ctx_r1.selfiePreview);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r1.selfieError);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("disabled", ctx_r1.form.invalid || !ctx_r1.selfie || ctx_r1.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r1.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", !ctx_r1.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", ctx_r1.busy ? "Checking\u2026" : "Verify me", " ");
  }
}
function KycComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 16)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](2, "hourglass_top");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4, "We're checking your verification and will let you know. This usually takes a working day.");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
}
function KycComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 8)(1, "div", 35)(2, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3, "check_circle");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](5, "Your identity is verified.");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function KycComponent_div_14_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r5);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r1.continue());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](7, "Continue");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
}
const MAX_SELFIE_BYTES = 5 * 1024 * 1024;
/**
 * Identity verification: pay the fee through Stitch, then send the SA ID number and a selfie. VerifyNow
 * checks the selfie is live and matches the Home Affairs photo. ?returnTo=/wallet comes back afterwards.
 */
class KycComponent {
  constructor(fb, kyc, wallet, router, route, snack) {
    this.fb = fb;
    this.kyc = kyc;
    this.wallet = wallet;
    this.router = router;
    this.route = route;
    this.snack = snack;
    this.status = null;
    this.selfie = null;
    this.selfiePreview = null;
    this.selfieError = null;
    this.busy = false;
    this.form = this.fb.group({
      idNumber: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_1__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.Validators.pattern(/^\d{13}$/)]]
    });
  }
  ngOnInit() {
    this.kyc.loadStatus().subscribe(s => {
      this.status = s;
      if (s.orderStatus === 'AWAITING_PAYMENT') this.followPayment();
    });
  }
  ngOnDestroy() {
    this.poll?.unsubscribe();
    if (this.selfiePreview) URL.revokeObjectURL(this.selfiePreview);
  }
  get price() {
    return (this.status?.priceCents ?? 3300) / 100;
  }
  /** What to show: start, pay, send details, wait for review, or done. */
  get step() {
    const s = this.status;
    if (!s) return 'start';
    if (s.kycStatus === 'VERIFIED') return 'verified';
    switch (s.orderStatus) {
      case 'AWAITING_PAYMENT':
        return 'pay';
      case 'PAID':
        return 'details';
      case 'REVIEW':
        return 'review';
      default:
        return 'start';
    }
  }
  start() {
    this.busy = true;
    this.kyc.start().pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.finalize)(() => this.busy = false)).subscribe({
      next: s => {
        this.status = s;
        if (s.orderStatus === 'AWAITING_PAYMENT' && s.paymentUrl) {
          this.wallet.openPaymentPage(s.paymentUrl);
          this.followPayment();
        }
      },
      error: e => this.snack.open(e?.error?.message || 'Could not start verification.', 'Close', {
        duration: 5000
      })
    });
  }
  pay() {
    if (!this.status?.paymentUrl) return;
    this.wallet.openPaymentPage(this.status.paymentUrl);
    this.followPayment();
  }
  checkNow() {
    this.busy = true;
    this.kyc.loadStatus().pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.finalize)(() => this.busy = false)).subscribe(s => this.status = s);
  }
  onSelfie(event) {
    const file = event.target.files?.[0] ?? null;
    this.selfieError = null;
    if (this.selfiePreview) URL.revokeObjectURL(this.selfiePreview);
    this.selfie = null;
    this.selfiePreview = null;
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      this.selfieError = 'Use a JPEG, PNG or WebP photo.';
      return;
    }
    if (file.size > MAX_SELFIE_BYTES) {
      this.selfieError = 'The photo must be 5 MB or smaller.';
      return;
    }
    this.selfie = file;
    this.selfiePreview = URL.createObjectURL(file);
  }
  submit() {
    const orderId = this.status?.orderId;
    if (this.form.invalid || !this.selfie || !orderId) return;
    this.busy = true;
    this.kyc.submit(orderId, this.form.value.idNumber, this.selfie).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.finalize)(() => this.busy = false)).subscribe({
      next: s => {
        this.status = s;
        this.snack.open(s.message || 'Submitted.', 'Close', {
          duration: 6000
        });
        if (s.kycStatus === 'VERIFIED') this.wallet.changed$.next();
      },
      error: e => this.snack.open(e?.error?.message || 'Verification failed. Please try again.', 'Close', {
        duration: 6000
      })
    });
  }
  continue() {
    const returnTo = this.route.snapshot.queryParamMap.get('returnTo');
    this.router.navigateByUrl(returnTo && returnTo.startsWith('/') ? returnTo : '/dashboard');
  }
  followPayment() {
    this.poll?.unsubscribe();
    const until = Date.now() + 15 * 60 * 1000;
    this.poll = (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.timer)(4000, 4000).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.switchMap)(() => this.kyc.loadStatus().pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.of)(null)))), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_7__.takeWhile)(s => !s || s.orderStatus === 'AWAITING_PAYMENT' && Date.now() < until, true)).subscribe(s => {
      if (s) this.status = s;
    });
  }
  static #_ = _staticBlock = () => (this.ɵfac = function KycComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || KycComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_services_kyc_kyc_service__WEBPACK_IMPORTED_MODULE_11__.KycService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_services_wallet_wallet_service__WEBPACK_IMPORTED_MODULE_12__.WalletService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_13__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_13__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_14__.MatSnackBar));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
    type: KycComponent,
    selectors: [["app-kyc"]],
    decls: 15,
    vars: 6,
    consts: [[1, "kyc-page"], [1, "kyc-card"], [1, "kyc-icon"], [1, "kyc-subtitle"], [3, "ngSwitch"], ["class", "kyc-step", 4, "ngSwitchCase"], ["class", "kyc-form", 3, "formGroup", "ngSubmit", 4, "ngSwitchCase"], ["class", "status-banner pending", 4, "ngSwitchCase"], [1, "kyc-step"], ["class", "status-banner rejected", 4, "ngIf"], [1, "how"], [1, "btn-submit", 3, "click", "disabled"], ["diameter", "18", 4, "ngIf"], [4, "ngIf"], [1, "status-banner", "rejected"], ["diameter", "18"], [1, "status-banner", "pending"], ["diameter", "20"], [1, "actions"], ["mat-stroked-button", "", 3, "click", "disabled"], [1, "btn-submit", 3, "click"], [1, "kyc-form", 3, "ngSubmit", "formGroup"], ["class", "status-banner info", 4, "ngIf"], ["appearance", "outline"], ["matInput", "", "formControlName", "idNumber", "inputmode", "numeric", "maxlength", "13", "autocomplete", "off"], ["matPrefix", ""], [1, "selfie"], ["type", "file", "accept", "image/jpeg,image/png,image/webp", "capture", "user", 3, "change"], ["alt", "Your selfie", 3, "src", 4, "ngIf"], [1, "hint"], ["class", "error", 4, "ngIf"], ["type", "submit", 1, "btn-submit", 3, "disabled"], [1, "status-banner", "info"], ["alt", "Your selfie", 3, "src"], [1, "error"], [1, "status-banner", "verified"]],
    template: function KycComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "mat-icon");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](4, "verified_user");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](5, "h1");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](6, "Verify your identity");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](7, "p", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](8, " FICA requires us to know who you are before you join stokvels that ask for it or withdraw money. You'll need your South African ID number and a selfie. ");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](9, 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](10, KycComponent_div_10_Template, 15, 12, "div", 5)(11, KycComponent_div_11_Template, 13, 5, "div", 5)(12, KycComponent_form_12_Template, 21, 9, "form", 6)(13, KycComponent_div_13_Template, 5, 0, "div", 7)(14, KycComponent_div_14_Template, 8, 0, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](9);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngSwitch", ctx.step);
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngSwitchCase", "start");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngSwitchCase", "pay");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngSwitchCase", "details");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngSwitchCase", "review");
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngSwitchCase", "verified");
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgSwitch, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgSwitchCase, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormControlName, _material_module__WEBPACK_IMPORTED_MODULE_8__.MaterialModule, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_15__.MatFormField, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_15__.MatLabel, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_15__.MatError, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_15__.MatPrefix, _angular_material_input__WEBPACK_IMPORTED_MODULE_16__.MatInput, _angular_material_icon__WEBPACK_IMPORTED_MODULE_17__.MatIcon, _angular_material_button__WEBPACK_IMPORTED_MODULE_18__.MatButton, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_19__.MatProgressSpinner, _angular_common__WEBPACK_IMPORTED_MODULE_0__.DecimalPipe],
    styles: [".kyc-page[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  padding: 40px 16px;\n}\n\n.kyc-card[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 520px;\n  background: #fff;\n  border-radius: 16px;\n  padding: 32px;\n  box-shadow: 0 10px 30px rgba(15, 23, 42, 0.08);\n}\n.kyc-card[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 8px 0;\n  font-size: 1.5rem;\n  color: #1a202c;\n}\n\n.kyc-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 40px;\n  width: 40px;\n  height: 40px;\n  color: #1565c0;\n}\n\n.kyc-subtitle[_ngcontent-%COMP%] {\n  color: #4a5568;\n  line-height: 1.5;\n}\n\n.how[_ngcontent-%COMP%] {\n  padding-left: 20px;\n  color: #4a5568;\n  line-height: 1.7;\n}\n\n.status-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 14px;\n  border-radius: 10px;\n  margin: 16px 0;\n}\n.status-banner.pending[_ngcontent-%COMP%] {\n  background: #fffbeb;\n  color: #92400e;\n}\n.status-banner.info[_ngcontent-%COMP%] {\n  background: #eff6ff;\n  color: #1e40af;\n}\n.status-banner.verified[_ngcontent-%COMP%] {\n  background: #ecfdf5;\n  color: #065f46;\n}\n.status-banner.rejected[_ngcontent-%COMP%] {\n  background: #fef2f2;\n  color: #991b1b;\n}\n\n.kyc-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin-top: 16px;\n}\n\n.selfie[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 160px;\n  cursor: pointer;\n  border: 2px dashed #cbd5e0;\n  border-radius: 12px;\n  color: #4a5568;\n  overflow: hidden;\n}\n.selfie[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  display: none;\n}\n.selfie[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  max-height: 240px;\n  max-width: 100%;\n}\n.selfie[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.hint[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #718096;\n}\n\n.error[_ngcontent-%COMP%] {\n  color: #c53030;\n  font-size: 14px;\n}\n\n.actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n\n.btn-submit[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  margin-top: 12px;\n  padding: 12px 22px;\n  border: 0;\n  border-radius: 24px;\n  cursor: pointer;\n  font-weight: 600;\n  background: linear-gradient(135deg, #0d47a1, #1565c0);\n  color: #fff;\n}\n.btn-submit[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMva3ljL2t5Yy5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUFZLGFBQUE7RUFBZSx1QkFBQTtFQUF5QixrQkFBQTtBQUlwRDs7QUFIQTtFQUNFLFdBQUE7RUFBYSxnQkFBQTtFQUFrQixnQkFBQTtFQUFrQixtQkFBQTtFQUFxQixhQUFBO0VBQ3RFLDhDQUFBO0FBVUY7QUFURTtFQUFLLGFBQUE7RUFBZSxpQkFBQTtFQUFtQixjQUFBO0FBY3pDOztBQVpBO0VBQXFCLGVBQUE7RUFBaUIsV0FBQTtFQUFhLFlBQUE7RUFBYyxjQUFBO0FBbUJqRTs7QUFsQkE7RUFBZ0IsY0FBQTtFQUFnQixnQkFBQTtBQXVCaEM7O0FBckJBO0VBQU8sa0JBQUE7RUFBb0IsY0FBQTtFQUFnQixnQkFBQTtBQTJCM0M7O0FBekJBO0VBQ0UsYUFBQTtFQUFlLG1CQUFBO0VBQXFCLFNBQUE7RUFBVyxrQkFBQTtFQUFvQixtQkFBQTtFQUFxQixjQUFBO0FBaUMxRjtBQWhDRTtFQUFZLG1CQUFBO0VBQXFCLGNBQUE7QUFvQ25DO0FBbkNFO0VBQVMsbUJBQUE7RUFBcUIsY0FBQTtBQXVDaEM7QUF0Q0U7RUFBYSxtQkFBQTtFQUFxQixjQUFBO0FBMENwQztBQXpDRTtFQUFhLG1CQUFBO0VBQXFCLGNBQUE7QUE2Q3BDOztBQTFDQTtFQUFZLGFBQUE7RUFBZSxzQkFBQTtFQUF3QixRQUFBO0VBQVUsZ0JBQUE7QUFpRDdEOztBQS9DQTtFQUNFLGFBQUE7RUFBZSxtQkFBQTtFQUFxQix1QkFBQTtFQUF5QixpQkFBQTtFQUFtQixlQUFBO0VBQ2hGLDBCQUFBO0VBQTRCLG1CQUFBO0VBQXFCLGNBQUE7RUFBZ0IsZ0JBQUE7QUF5RG5FO0FBeERFO0VBQVEsYUFBQTtBQTJEVjtBQTFERTtFQUFNLGlCQUFBO0VBQW1CLGVBQUE7QUE4RDNCO0FBN0RFO0VBQU8sYUFBQTtFQUFlLG1CQUFBO0VBQXFCLFFBQUE7QUFrRTdDOztBQWhFQTtFQUFRLGVBQUE7RUFBaUIsY0FBQTtBQXFFekI7O0FBcEVBO0VBQVMsY0FBQTtFQUFnQixlQUFBO0FBeUV6Qjs7QUF2RUE7RUFBVyxhQUFBO0VBQWUsZUFBQTtFQUFpQixRQUFBO0FBNkUzQzs7QUEzRUE7RUFDRSxvQkFBQTtFQUFzQixtQkFBQTtFQUFxQix1QkFBQTtFQUF5QixRQUFBO0VBQVUsZ0JBQUE7RUFDOUUsa0JBQUE7RUFBb0IsU0FBQTtFQUFXLG1CQUFBO0VBQXFCLGVBQUE7RUFBaUIsZ0JBQUE7RUFDckUscURBQUE7RUFBdUQsV0FBQTtBQXVGekQ7QUF0RkU7RUFBYSxZQUFBO0VBQWEsZUFBQTtBQTBGNUIiLCJzb3VyY2VzQ29udGVudCI6WyIua3ljLXBhZ2UgeyBkaXNwbGF5OiBmbGV4OyBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjsgcGFkZGluZzogNDBweCAxNnB4OyB9XG4ua3ljLWNhcmQge1xuICB3aWR0aDogMTAwJTsgbWF4LXdpZHRoOiA1MjBweDsgYmFja2dyb3VuZDogI2ZmZjsgYm9yZGVyLXJhZGl1czogMTZweDsgcGFkZGluZzogMzJweDtcbiAgYm94LXNoYWRvdzogMCAxMHB4IDMwcHggcmdiYSgxNSwgMjMsIDQyLCAuMDgpO1xuICBoMSB7IG1hcmdpbjogOHB4IDA7IGZvbnQtc2l6ZTogMS41cmVtOyBjb2xvcjogIzFhMjAyYzsgfVxufVxuLmt5Yy1pY29uIG1hdC1pY29uIHsgZm9udC1zaXplOiA0MHB4OyB3aWR0aDogNDBweDsgaGVpZ2h0OiA0MHB4OyBjb2xvcjogIzE1NjVjMDsgfVxuLmt5Yy1zdWJ0aXRsZSB7IGNvbG9yOiAjNGE1NTY4OyBsaW5lLWhlaWdodDogMS41OyB9XG5cbi5ob3cgeyBwYWRkaW5nLWxlZnQ6IDIwcHg7IGNvbG9yOiAjNGE1NTY4OyBsaW5lLWhlaWdodDogMS43OyB9XG5cbi5zdGF0dXMtYmFubmVyIHtcbiAgZGlzcGxheTogZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZ2FwOiAxMHB4OyBwYWRkaW5nOiAxMnB4IDE0cHg7IGJvcmRlci1yYWRpdXM6IDEwcHg7IG1hcmdpbjogMTZweCAwO1xuICAmLnBlbmRpbmcgeyBiYWNrZ3JvdW5kOiAjZmZmYmViOyBjb2xvcjogIzkyNDAwZTsgfVxuICAmLmluZm8geyBiYWNrZ3JvdW5kOiAjZWZmNmZmOyBjb2xvcjogIzFlNDBhZjsgfVxuICAmLnZlcmlmaWVkIHsgYmFja2dyb3VuZDogI2VjZmRmNTsgY29sb3I6ICMwNjVmNDY7IH1cbiAgJi5yZWplY3RlZCB7IGJhY2tncm91bmQ6ICNmZWYyZjI7IGNvbG9yOiAjOTkxYjFiOyB9XG59XG5cbi5reWMtZm9ybSB7IGRpc3BsYXk6IGZsZXg7IGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47IGdhcDogOHB4OyBtYXJnaW4tdG9wOiAxNnB4OyB9XG5cbi5zZWxmaWUge1xuICBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjsgbWluLWhlaWdodDogMTYwcHg7IGN1cnNvcjogcG9pbnRlcjtcbiAgYm9yZGVyOiAycHggZGFzaGVkICNjYmQ1ZTA7IGJvcmRlci1yYWRpdXM6IDEycHg7IGNvbG9yOiAjNGE1NTY4OyBvdmVyZmxvdzogaGlkZGVuO1xuICBpbnB1dCB7IGRpc3BsYXk6IG5vbmU7IH1cbiAgaW1nIHsgbWF4LWhlaWdodDogMjQwcHg7IG1heC13aWR0aDogMTAwJTsgfVxuICBzcGFuIHsgZGlzcGxheTogZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZ2FwOiA4cHg7IH1cbn1cbi5oaW50IHsgZm9udC1zaXplOiAxM3B4OyBjb2xvcjogIzcxODA5NjsgfVxuLmVycm9yIHsgY29sb3I6ICNjNTMwMzA7IGZvbnQtc2l6ZTogMTRweDsgfVxuXG4uYWN0aW9ucyB7IGRpc3BsYXk6IGZsZXg7IGZsZXgtd3JhcDogd3JhcDsgZ2FwOiA4cHg7IH1cblxuLmJ0bi1zdWJtaXQge1xuICBkaXNwbGF5OiBpbmxpbmUtZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsganVzdGlmeS1jb250ZW50OiBjZW50ZXI7IGdhcDogOHB4OyBtYXJnaW4tdG9wOiAxMnB4O1xuICBwYWRkaW5nOiAxMnB4IDIycHg7IGJvcmRlcjogMDsgYm9yZGVyLXJhZGl1czogMjRweDsgY3Vyc29yOiBwb2ludGVyOyBmb250LXdlaWdodDogNjAwO1xuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMGQ0N2ExLCAjMTU2NWMwKTsgY29sb3I6ICNmZmY7XG4gICY6ZGlzYWJsZWQgeyBvcGFjaXR5OiAuNTsgY3Vyc29yOiBkZWZhdWx0OyB9XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  }));
}
_staticBlock();

/***/ }),

/***/ 3161:
/*!*********************************************!*\
  !*** ./src/app/services/kyc/kyc.service.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   KycService: () => (/* binding */ KycService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 5797);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 9452);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ 1318);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs/operators */ 271);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs/operators */ 8764);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../environments/environment */ 6052);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common/http */ 3855);
var _staticBlock;





class KycService {
  constructor(http) {
    this.http = http;
    this._status$ = new rxjs__WEBPACK_IMPORTED_MODULE_0__.BehaviorSubject(null);
    this.status$ = this._status$.asObservable();
  }
  /** Load KYC status from the backend and cache in the subject. */
  loadStatus() {
    return this.http.get(`${_environments_environment__WEBPACK_IMPORTED_MODULE_5__.environment.apiUrl}kyc/status`).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.tap)(res => this._status$.next(res)), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.catchError)(() => {
      const fallback = {
        kycStatus: 'NOT_STARTED'
      };
      this._status$.next(fallback);
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.of)(fallback);
    }));
  }
  /** Returns true synchronously if the cached status is VERIFIED. */
  get isVerified() {
    return this._status$.value?.kycStatus === 'VERIFIED';
  }
  /** Observable that emits true only when KYC is VERIFIED. */
  isVerified$() {
    return this.status$.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.map)(s => s?.kycStatus === 'VERIFIED'));
  }
  /** Starts (or resumes) a verification: pay at paymentUrl while orderStatus is AWAITING_PAYMENT. */
  start() {
    return this.http.post(`${_environments_environment__WEBPACK_IMPORTED_MODULE_5__.environment.apiUrl}kyc/identity`, {}).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.tap)(res => this._status$.next(res)));
  }
  /** Sends the ID number and a selfie for a paid verification. The selfie isn't stored. */
  submit(orderId, idNumber, selfie) {
    const form = new FormData();
    form.append('idNumber', idNumber);
    form.append('selfie', selfie, selfie.name || 'selfie.jpg');
    return this.http.post(`${_environments_environment__WEBPACK_IMPORTED_MODULE_5__.environment.apiUrl}kyc/identity/${encodeURIComponent(orderId)}`, form).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.tap)(res => this._status$.next(res)));
  }
  static #_ = _staticBlock = () => (this.ɵfac = function KycService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || KycService)(_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_7__.HttpClient));
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineInjectable"]({
    token: KycService,
    factory: KycService.ɵfac,
    providedIn: 'root'
  }));
}
_staticBlock();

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
//# sourceMappingURL=src_app_pages_kyc_kyc_component_ts.js.map