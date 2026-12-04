"use strict";
(self["webpackChunkikage_ui"] = self["webpackChunkikage_ui"] || []).push([["src_app_components_stokvel-detail_stokvel-detail_component_ts"],{

/***/ 8707:
/*!***********************************************************************!*\
  !*** ./src/app/components/stokvel-detail/stokvel-detail.component.ts ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StokvelDetailComponent: () => (/* binding */ StokvelDetailComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 9452);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs/operators */ 1318);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs/operators */ 6647);
/* harmony import */ var _material_module__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../material.module */ 9439);
/* harmony import */ var _utils_StokvelUtils__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/StokvelUtils */ 9259);
/* harmony import */ var _stokvel_join_join_stokvel_modal__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../stokvel-join/join-stokvel-modal */ 3570);
/* harmony import */ var _kyc_banner_kyc_banner_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../kyc-banner/kyc-banner.component */ 5647);
/* harmony import */ var _rotation_queue_rotation_queue_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../rotation-queue/rotation-queue.component */ 4407);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _services_stokvel_stokvel_service__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../services/stokvel/stokvel.service */ 7093);
/* harmony import */ var _services_user_user_service_service__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../services/user/user-service.service */ 2915);
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/material/dialog */ 7760);
/* harmony import */ var _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/material/snack-bar */ 3347);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/material/icon */ 3840);
/* harmony import */ var _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/material/tooltip */ 9710);
/* harmony import */ var _angular_material_slide_toggle__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/material/slide-toggle */ 8827);
var _staticBlock;



















const _c0 = () => [1, 2, 3];
function StokvelDetailComponent_div_0_app_kyc_banner_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](0, "app-kyc-banner");
  }
}
function StokvelDetailComponent_div_0_button_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "button", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function StokvelDetailComponent_div_0_button_34_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r3);
      const stokvel_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().ngIf;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.manageStokvel(stokvel_r4));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2, "manage_accounts");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3, " Manage Stokvel ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
}
function StokvelDetailComponent_div_0_ng_container_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 59)(2, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3, "check_circle");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4, " You're a Member ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "button", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function StokvelDetailComponent_div_0_ng_container_35_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r5);
      const stokvel_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().ngIf;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.messageAdmins(stokvel_r4));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7, "mail_outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](8, " Message Admins ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "button", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function StokvelDetailComponent_div_0_ng_container_35_Template_button_click_9_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r5);
      const stokvel_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().ngIf;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.leaveStokvel(stokvel_r4));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](11, "exit_to_app");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](12, " Leave ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
  }
}
function StokvelDetailComponent_div_0_button_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "button", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function StokvelDetailComponent_div_0_button_36_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r6);
      const stokvel_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().ngIf;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.openJoinModal(stokvel_r4));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2, "person_add");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3, " Request to Join ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
}
function StokvelDetailComponent_div_0_span_37_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 63)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2, "block");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3, " Group Full ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
}
function StokvelDetailComponent_div_0_span_38_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 64)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2, "lock");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3, " Private \u00B7 Invite Only ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
}
function StokvelDetailComponent_div_0_div_68_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](0, "div", 28);
  }
}
function StokvelDetailComponent_div_0_div_69_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 65)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2, "savings");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "div")(4, "span", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](6, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](8, "In the pool");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const stokvel_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("R", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind2"](6, 1, stokvel_r4.poolBalance, "1.2-2"));
  }
}
function StokvelDetailComponent_div_0_div_70_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](0, "div", 28);
  }
}
function StokvelDetailComponent_div_0_div_71_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 25)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2, "flag");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "div")(4, "span", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](6, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](8, "Target");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const stokvel_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("R", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](6, 1, stokvel_r4.targetAmount));
  }
}
function StokvelDetailComponent_div_0_div_74_p_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "p", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, "Always required for stokvels of R2 000 a month or more.");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
}
function StokvelDetailComponent_div_0_div_74_p_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "p", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, "An ID and selfie check that each member pays R33 for once. Everyone verifies before withdrawing anyway.");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
}
function StokvelDetailComponent_div_0_div_74_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 35)(1, "div", 36)(2, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3, "verified_user");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5, "Who may join");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "mat-slide-toggle", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("change", function StokvelDetailComponent_div_0_div_74_Template_mat_slide_toggle_change_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r7);
      const stokvel_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().ngIf;
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.setKycRequired(stokvel_r4, $event.checked));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7, " Members must verify their identity before joining ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](8, StokvelDetailComponent_div_0_div_74_p_8_Template, 2, 0, "p", 67)(9, StokvelDetailComponent_div_0_div_74_p_9_Template, 2, 0, "p", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const stokvel_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("checked", !!stokvel_r4.kycRequired)("disabled", stokvel_r4.kycOptional === false);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", stokvel_r4.kycOptional === false);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", stokvel_r4.kycOptional !== false);
  }
}
function StokvelDetailComponent_div_0_div_75_div_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, " \uD83C\uDF89 Savings goal reached! ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
}
function StokvelDetailComponent_div_0_div_75_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 35)(1, "div", 36)(2, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3, "show_chart");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5, "Savings Progress");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "span", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](8, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "div", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](10, "div", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "div", 72)(12, "div", 73)(13, "span", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](14, "Collected");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "span", 75);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](17, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](18, "div", 76)(19, "span", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](20, "Remaining");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](21, "span", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](22);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](23, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](24, StokvelDetailComponent_div_0_div_75_div_24_Template, 2, 0, "div", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const stokvel_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().ngIf;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind2"](8, 7, ctx_r1.getProgress(stokvel_r4), "1.0-0"), "%");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵstyleProp"]("width", ctx_r1.getProgress(stokvel_r4), "%");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngClass", "pf-" + ctx_r1.getProgressColor(stokvel_r4));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("R", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](17, 10, ctx_r1.getCollected(stokvel_r4)));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("R", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](23, 12, ctx_r1.getRemaining(stokvel_r4)));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r1.getProgress(stokvel_r4) >= 100);
  }
}
function StokvelDetailComponent_div_0_div_131_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 38)(1, "div", 39)(2, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3, "flag");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "div")(5, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6, "Target");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "span", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](9, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const stokvel_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("R", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](9, 1, stokvel_r4.targetAmount));
  }
}
function StokvelDetailComponent_div_0_div_132_div_9_span_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 87);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1, "Default");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
}
function StokvelDetailComponent_div_0_div_132_div_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 83)(1, "div", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "div", 85)(4, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](8, StokvelDetailComponent_div_0_div_132_div_9_span_8_Template, 2, 0, "span", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const rule_r8 = ctx.$implicit;
    const i_r9 = ctx.index;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](i_r9 + 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](rule_r8.title);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](rule_r8.description);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", rule_r8.isDefault);
  }
}
function StokvelDetailComponent_div_0_div_132_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 35)(1, "div", 36)(2, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3, "gavel");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5, "Group Rules");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "span", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "div", 81);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](9, StokvelDetailComponent_div_0_div_132_div_9_Template, 9, 4, "div", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const stokvel_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](stokvel_r4.rules.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", stokvel_r4.rules);
  }
}
function StokvelDetailComponent_div_0_div_133_span_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "span", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const stokvel_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2).ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("", stokvel_r4.totalRotationSlots, " slots");
  }
}
function StokvelDetailComponent_div_0_div_133_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 35)(1, "div", 36)(2, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3, "autorenew");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5, "Rotation Queue");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](6, StokvelDetailComponent_div_0_div_133_span_6_Template, 2, 1, "span", 88);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](7, "app-rotation-queue", 89);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const stokvel_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().ngIf;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", stokvel_r4.totalRotationSlots);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("stokvelId", stokvel_r4.id)("isAdmin", ctx_r1.isAdmin(stokvel_r4));
  }
}
function StokvelDetailComponent_div_0_div_163_div_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 92)(1, "div", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "div", 94)(4, "span", 95);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "span", 96);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "span", 97);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](9, "Admin");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const m_r10 = ctx.$implicit;
    const stokvel_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2).ngIf;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", ctx_r1.getInitials(m_r10.displayName || m_r10.userName), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](m_r10.displayName || m_r10.userName);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx_r1.maskEmail(m_r10.userEmail, stokvel_r4));
  }
}
function StokvelDetailComponent_div_0_div_163_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 35)(1, "div", 36)(2, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3, "admin_panel_settings");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5, "Administrators");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "span", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "div", 90);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](9, StokvelDetailComponent_div_0_div_163_div_9_Template, 10, 3, "div", 91);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const stokvel_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](stokvel_r4.adminMembers.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", stokvel_r4.adminMembers);
  }
}
function StokvelDetailComponent_div_0_div_164_div_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 92)(1, "div", 98);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "div", 94)(4, "span", 95);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "span", 99);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](8, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "span", 100);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const m_r11 = ctx.$implicit;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", ctx_r1.getInitials(m_r11.displayName || m_r11.userName), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](m_r11.displayName || m_r11.userName);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("Joined ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind2"](8, 5, m_r11.joinedDate, "MMM y"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngClass", "ms-" + (m_r11 == null ? null : m_r11.membershipStatus == null ? null : m_r11.membershipStatus.toLowerCase()));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", m_r11.membershipStatus, " ");
  }
}
function StokvelDetailComponent_div_0_div_164_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 35)(1, "div", 36)(2, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3, "group");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5, "Members");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "span", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "div", 90);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](9, StokvelDetailComponent_div_0_div_164_div_9_Template, 11, 8, "div", 91);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const stokvel_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](stokvel_r4.regularMembers.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", stokvel_r4.regularMembers);
  }
}
function StokvelDetailComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, StokvelDetailComponent_div_0_app_kyc_banner_1_Template, 1, 0, "app-kyc-banner", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "div", 4)(3, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](4, "div", 6)(5, "div", 7)(6, "div", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "div", 9)(8, "div", 10)(9, "button", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function StokvelDetailComponent_div_0_Template_button_click_9_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r1);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r1.goBack());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](11, "arrow_back");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](13, "Back");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](14, "div", 12)(15, "span", 13)(16, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](19, "titlecase");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](20, "span", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](22, "div", 15)(23, "div", 16)(24, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](25);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](26, "div", 17)(27, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](28);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](29, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](30);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](31, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](32);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](33, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](34, StokvelDetailComponent_div_0_button_34_Template, 4, 0, "button", 20)(35, StokvelDetailComponent_div_0_ng_container_35_Template, 13, 0, "ng-container", 3)(36, StokvelDetailComponent_div_0_button_36_Template, 4, 0, "button", 21)(37, StokvelDetailComponent_div_0_span_37_Template, 4, 0, "span", 22)(38, StokvelDetailComponent_div_0_span_38_Template, 4, 0, "span", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](39, "div", 24)(40, "div", 25)(41, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](42, "group");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](43, "div")(44, "span", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](45);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](46, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](47, "Members");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](48, "div", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](49, "div", 25)(50, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](51, "payments");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](52, "div")(53, "span", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](54);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](55, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](56, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](57, "Monthly");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](58, "div", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](59, "div", 25)(60, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](61, "sync");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](62, "div")(63, "span", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](64);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](65, "titlecase");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](66, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](67, "Payout Cycle");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](68, StokvelDetailComponent_div_0_div_68_Template, 1, 0, "div", 29)(69, StokvelDetailComponent_div_0_div_69_Template, 9, 4, "div", 30)(70, StokvelDetailComponent_div_0_div_70_Template, 1, 0, "div", 29)(71, StokvelDetailComponent_div_0_div_71_Template, 9, 3, "div", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](72, "div", 32)(73, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](74, StokvelDetailComponent_div_0_div_74_Template, 10, 4, "div", 34)(75, StokvelDetailComponent_div_0_div_75_Template, 25, 14, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](76, "div", 35)(77, "div", 36)(78, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](79, "info_outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](80, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](81, "About this Stokvel");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](82, "div", 37)(83, "div", 38)(84, "div", 39)(85, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](86, "category");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](87, "div")(88, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](89, "Type");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](90, "span", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](91);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](92, "div", 38)(93, "div", 39)(94, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](95, "lock");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](96, "div")(97, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](98, "Privacy");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](99, "span", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](100);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](101, "titlecase");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](102, "div", 38)(103, "div", 39)(104, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](105, "autorenew");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](106, "div")(107, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](108, "Rotation");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](109, "span", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](110);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](111, "titlecase");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](112, "div", 38)(113, "div", 39)(114, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](115, "admin_panel_settings");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](116, "div")(117, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](118, "Admins");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](119, "span", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](120);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](121, "div", 38)(122, "div", 39)(123, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](124, "calendar_today");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](125, "div")(126, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](127, "Created");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](128, "span", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](129);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](130, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](131, StokvelDetailComponent_div_0_div_131_Template, 10, 3, "div", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](132, StokvelDetailComponent_div_0_div_132_Template, 10, 2, "div", 34)(133, StokvelDetailComponent_div_0_div_133_Template, 8, 3, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](134, "div", 43)(135, "div", 44)(136, "div", 36)(137, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](138, "people");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](139, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](140, "Membership");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](141, "div", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](142, "svg", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](143, "circle", 47)(144, "circle", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](145, "div", 49)(146, "span", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](147);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](148, "span", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](149);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](150, "span", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](151, "members");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](152, "div", 53)(153, "div", 54)(154, "span", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](155);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](156, "span", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](157, "Seats open");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](158, "div", 57)(159, "span", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](160);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](161, "span", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](162, "Admins");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](163, StokvelDetailComponent_div_0_div_163_Template, 10, 2, "div", 34)(164, StokvelDetailComponent_div_0_div_164_Template, 10, 2, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const stokvel_r4 = ctx.ngIf;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r1.isMember(stokvel_r4) || ctx_r1.isAdmin(stokvel_r4));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngClass", ctx_r1.getBannerClass(stokvel_r4.type));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"]((stokvel_r4 == null ? null : stokvel_r4.privacy) === "PUBLIC" ? "lock_open" : "lock");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](19, 42, stokvel_r4 == null ? null : stokvel_r4.privacy), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngClass", "st-" + (stokvel_r4 == null ? null : stokvel_r4.status == null ? null : stokvel_r4.status.toLowerCase()));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", stokvel_r4.status, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx_r1.getTypeIcon(stokvel_r4.type));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx_r1.getTypeLabel(stokvel_r4.type));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](stokvel_r4.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](stokvel_r4.description);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r1.isAdmin(stokvel_r4));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx_r1.isAdmin(stokvel_r4) && ctx_r1.isMember(stokvel_r4));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx_r1.isMember(stokvel_r4) && !ctx_r1.isAdmin(stokvel_r4) && ctx_r1.isPublicStokvel(stokvel_r4) && !ctx_r1.isFull(stokvel_r4));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx_r1.isMember(stokvel_r4) && !ctx_r1.isAdmin(stokvel_r4) && ctx_r1.isPublicStokvel(stokvel_r4) && ctx_r1.isFull(stokvel_r4));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx_r1.isMember(stokvel_r4) && !ctx_r1.isAdmin(stokvel_r4) && !ctx_r1.isPublicStokvel(stokvel_r4));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate2"]("", stokvel_r4.totalMembers ?? stokvel_r4.memberCount + stokvel_r4.adminCount, " / ", stokvel_r4.maxMembers);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("R", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](55, 44, stokvel_r4.monthlyContribution));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](65, 46, stokvel_r4.payoutCycle));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", stokvel_r4.poolBalance != null);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", stokvel_r4.poolBalance != null);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", stokvel_r4.targetAmount);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", stokvel_r4.targetAmount);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r1.isAdmin(stokvel_r4));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", stokvel_r4.targetAmount);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx_r1.getTypeLabel(stokvel_r4.type));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](101, 48, stokvel_r4.privacy));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](111, 50, stokvel_r4.rotationOrder));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](stokvel_r4.adminCount);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind2"](130, 52, stokvel_r4.createdAt, "mediumDate"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", stokvel_r4.targetAmount);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", stokvel_r4.rules == null ? null : stokvel_r4.rules.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r1.isRotational(stokvel_r4) && (ctx_r1.isMember(stokvel_r4) || ctx_r1.isAdmin(stokvel_r4)));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵstyleProp"]("stroke-dashoffset", ctx_r1.getGaugeDashOffset(stokvel_r4));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngClass", "rc-" + ctx_r1.getBannerClass(stokvel_r4.type));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](stokvel_r4.totalMembers ?? stokvel_r4.memberCount + stokvel_r4.adminCount);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"]("/ ", stokvel_r4.maxMembers);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](stokvel_r4.maxMembers - (stokvel_r4.totalMembers ?? stokvel_r4.memberCount + stokvel_r4.adminCount));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](stokvel_r4.adminCount);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", stokvel_r4.adminMembers == null ? null : stokvel_r4.adminMembers.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", stokvel_r4.regularMembers == null ? null : stokvel_r4.regularMembers.length);
  }
}
function StokvelDetailComponent_ng_template_2_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 104);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "div", 105)(2, "div", 106)(3, "div", 107);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
}
function StokvelDetailComponent_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](0, "div", 101);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](2, StokvelDetailComponent_ng_template_2_div_2_Template, 4, 0, "div", 103);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpureFunction0"](1, _c0));
  }
}
class StokvelDetailComponent {
  constructor(route, router, stokvelService, userService, dialog, snackBar) {
    this.route = route;
    this.router = router;
    this.stokvelService = stokvelService;
    this.userService = userService;
    this.dialog = dialog;
    this.snackBar = snackBar;
    this.CIRCUMFERENCE = 251.2;
  }
  ngOnInit() {
    this.stokvel$ = this.route.paramMap.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.switchMap)(params => {
      const id = Number(params.get('id'));
      // ── Auth3 / fallback removed: 401/403 → navigate away, no public fallback ──
      return this.stokvelService.getStokvelById(id).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(err => {
        if (err?.status === 403) {
          this.snackBar.open('This is a private stokvel — you need an invitation to view it.', 'Close', {
            duration: 5000
          });
        } else if (err?.status === 401) {
          this.snackBar.open('Please log in to view stokvel details.', 'Close', {
            duration: 5000
          });
        } else {
          this.snackBar.open('Could not load stokvel details.', 'Close', {
            duration: 4000
          });
        }
        this.router.navigate(['/stokvels']);
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.of)(null);
      }));
    }));
  }
  /** Admins choose whether members must verify their identity before joining. */
  setKycRequired(stokvel, required) {
    this.stokvelService.setKycRequired(stokvel.id, required).subscribe({
      next: updated => {
        this.stokvel$ = (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.of)(updated);
        this.snackBar.open(required ? 'New members must now verify their identity.' : 'New members no longer need to verify their identity to join.', 'Close', {
          duration: 4000
        });
      },
      error: e => {
        this.snackBar.open(e?.error?.message || 'Could not change this setting.', 'Close', {
          duration: 5000
        });
        this.stokvel$ = this.stokvelService.getStokvelById(stokvel.id);
      }
    });
  }
  // ── Membership helpers ──────────────────────────────────────────────────
  isAdmin(s) {
    return s.currentUserRole === 'ADMIN' || s.isOwner === true;
  }
  isMember(s) {
    return s.isMember === true;
  }
  isPublicStokvel(s) {
    return s.privacy?.toUpperCase() === 'PUBLIC';
  }
  isRotational(s) {
    return s.type?.toUpperCase() === 'ROTATIONAL';
  }
  isFull(s) {
    const total = s.totalMembers ?? s.memberCount + s.adminCount;
    return total >= s.maxMembers;
  }
  // ── Navigation ──────────────────────────────────────────────────────────
  goBack() {
    this.router.navigate(['/stokvels']);
  }
  manageStokvel(s) {
    this.router.navigate(['/stokvels', s.id, 'manage']);
  }
  // ── Actions ─────────────────────────────────────────────────────────────
  leaveStokvel(stokvel) {
    const confirmed = window.confirm(`Are you sure you want to leave "${stokvel.name}"?\nThis action cannot be undone.`);
    if (!confirmed) return;
    this.stokvelService.leaveStokvel(stokvel.id).subscribe({
      next: () => {
        this.snackBar.open(`You have left "${stokvel.name}"`, 'Close', {
          duration: 4000
        });
        this.router.navigate(['/stokvels']);
      },
      error: err => {
        const msg = err?.error?.message || 'Could not leave stokvel. You may be the last admin.';
        this.snackBar.open(msg, 'Close', {
          duration: 5000,
          panelClass: 'error-snackbar'
        });
      }
    });
  }
  messageAdmins(stokvel) {
    if (stokvel.adminMembers?.length) {
      const emails = stokvel.adminMembers.map(a => a.userEmail).join(',');
      window.open(`mailto:${emails}?subject=Re: ${stokvel.name}&body=Hi admin,`, '_blank');
    } else {
      this.snackBar.open('No admin contact info available.', 'Close', {
        duration: 3000
      });
    }
  }
  openJoinModal(stokvel) {
    this.userService.user$.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.switchMap)(user => {
      const ref = this.dialog.open(_stokvel_join_join_stokvel_modal__WEBPACK_IMPORTED_MODULE_7__.JoinStokvelModalComponent, {
        width: '500px',
        data: {
          stokvelId: stokvel.id,
          stokvelName: stokvel.name,
          currentUserId: user?.id ?? '',
          userProfile: user,
          monthlyContribution: stokvel.monthlyContribution
        }
      });
      return ref.afterClosed();
    })).subscribe(result => {
      if (result) this.snackBar.open('Join request submitted!', 'Close', {
        duration: 3000
      });
    });
  }
  // ── Type helpers ────────────────────────────────────────────────────────
  getTypeIcon(type) {
    return {
      INVESTMENT: 'trending_up',
      PROPERTY: 'home',
      FAMILY: 'diversity_3',
      BURIAL: 'favorite',
      ROTATIONAL: 'autorenew'
    }[type?.toUpperCase()] ?? 'savings';
  }
  getTypeLabel(type) {
    return {
      INVESTMENT: 'Investment Club',
      PROPERTY: 'Property Stokvel',
      FAMILY: 'Family Fund',
      BURIAL: 'Burial Society',
      ROTATIONAL: 'Rotational Savings'
    }[type?.toUpperCase()] ?? type;
  }
  getBannerClass(type) {
    return {
      INVESTMENT: 'banner-investment',
      PROPERTY: 'banner-property',
      FAMILY: 'banner-family',
      BURIAL: 'banner-burial',
      ROTATIONAL: 'banner-rotational'
    }[type?.toUpperCase()] ?? 'banner-default';
  }
  // ── Progress ────────────────────────────────────────────────────────────
  getProgress(s) {
    return _utils_StokvelUtils__WEBPACK_IMPORTED_MODULE_6__.StokvelUtils.getProgress(s);
  }
  getProgressColor(s) {
    return _utils_StokvelUtils__WEBPACK_IMPORTED_MODULE_6__.StokvelUtils.progressColor(s);
  }
  getCollected(s) {
    return _utils_StokvelUtils__WEBPACK_IMPORTED_MODULE_6__.StokvelUtils.getCollectedAmount(s);
  }
  getRemaining(s) {
    return _utils_StokvelUtils__WEBPACK_IMPORTED_MODULE_6__.StokvelUtils.getRemainingAmount(s);
  }
  // ── SVG gauge ───────────────────────────────────────────────────────────
  getGaugeDashOffset(s) {
    if (!s.maxMembers) return this.CIRCUMFERENCE;
    const total = s.totalMembers ?? s.memberCount + s.adminCount;
    return this.CIRCUMFERENCE * (1 - Math.min(total / s.maxMembers, 1));
  }
  // ── Avatar initials ─────────────────────────────────────────────────────
  getInitials(name) {
    if (!name) return '?';
    return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
  }
  /**
   * Mask an email for non-admin viewers (POPIA compliance).
   * admin@example.com → ad***@ex***.com
   * Returns the original if the viewer is an admin.
   */
  maskEmail(email, stokvel) {
    if (!email) return '';
    if (this.isAdmin(stokvel)) return email; // admins see full email
    const [local, domain] = email.split('@');
    if (!domain) return email;
    const maskedLocal = local.slice(0, 2) + '***';
    const [domainName, ...tldParts] = domain.split('.');
    const maskedDomain = domainName.slice(0, 2) + '***';
    return `${maskedLocal}@${maskedDomain}.${tldParts.join('.')}`;
  }
  static #_ = _staticBlock = () => (this.ɵfac = function StokvelDetailComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || StokvelDetailComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_12__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_12__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_services_stokvel_stokvel_service__WEBPACK_IMPORTED_MODULE_13__.StokvelService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_services_user_user_service_service__WEBPACK_IMPORTED_MODULE_14__.UserService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_material_dialog__WEBPACK_IMPORTED_MODULE_15__.MatDialog), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_16__.MatSnackBar));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({
    type: StokvelDetailComponent,
    selectors: [["app-stokvel-detail"]],
    decls: 4,
    vars: 4,
    consts: [["loadingTpl", ""], ["class", "detail-page", 4, "ngIf", "ngIfElse"], [1, "detail-page"], [4, "ngIf"], [1, "detail-hero", 3, "ngClass"], [1, "hero-orbs"], [1, "orb", "orb-1"], [1, "orb", "orb-2"], [1, "orb", "orb-3"], [1, "hero-inner"], [1, "hero-nav"], [1, "back-btn", 3, "click"], [1, "hero-badges"], [1, "hbadge", "privacy"], [1, "hbadge", "status", 3, "ngClass"], [1, "hero-main"], [1, "type-icon-wrap"], [1, "hero-text"], [1, "type-pill"], [1, "hero-actions"], ["class", "btn-manage", 3, "click", 4, "ngIf"], ["class", "btn-join", 3, "click", 4, "ngIf"], ["class", "hbadge badge-full", 4, "ngIf"], ["class", "hbadge badge-private", 4, "ngIf"], [1, "hero-ribbon"], [1, "ribbon-stat"], [1, "rv"], [1, "rl"], [1, "ribbon-divider"], ["class", "ribbon-divider", 4, "ngIf"], ["class", "ribbon-stat", "title", "Money paid into the pool. Contributions recorded before 2 December 2026 were never paid in and aren't in it.", 4, "ngIf"], ["class", "ribbon-stat", 4, "ngIf"], [1, "detail-body"], [1, "col-main"], ["class", "detail-card", 4, "ngIf"], [1, "detail-card"], [1, "card-head"], [1, "info-grid"], [1, "ig-item"], [1, "ig-icon"], [1, "ig-lbl"], [1, "ig-val"], ["class", "ig-item", 4, "ngIf"], [1, "col-side"], [1, "detail-card", "gauge-card"], [1, "gauge-ring"], ["viewBox", "0 0 100 100", 1, "ring-svg"], ["cx", "50", "cy", "50", "r", "40", 1, "ring-bg"], ["cx", "50", "cy", "50", "r", "40", 1, "ring-fill", 3, "ngClass"], [1, "gauge-label"], [1, "gl-num"], [1, "gl-den"], [1, "gl-sub"], [1, "gauge-meta"], [1, "gm-item", "available"], [1, "gm-num"], [1, "gm-lbl"], [1, "gm-item", "admins"], [1, "btn-manage", 3, "click"], [1, "member-tag"], ["matTooltip", "Email the admins", 1, "btn-action", "btn-message", 3, "click"], ["matTooltip", "Request to leave this stokvel", 1, "btn-action", "btn-leave", 3, "click"], [1, "btn-join", 3, "click"], [1, "hbadge", "badge-full"], [1, "hbadge", "badge-private"], ["title", "Money paid into the pool. Contributions recorded before 2 December 2026 were never paid in and aren't in it.", 1, "ribbon-stat"], [3, "change", "checked", "disabled"], ["class", "kyc-note", 4, "ngIf"], [1, "kyc-note"], [1, "pct-badge"], [1, "prog-track"], [1, "prog-fill", 3, "ngClass"], [1, "prog-row"], [1, "prog-col"], [1, "prog-lbl"], [1, "prog-val", "collected"], [1, "prog-col", "right"], [1, "prog-val", "remaining"], ["class", "goal-reached", 4, "ngIf"], [1, "goal-reached"], [1, "count-tag"], [1, "rules-list"], ["class", "rule-row", 4, "ngFor", "ngForOf"], [1, "rule-row"], [1, "rule-num"], [1, "rule-body"], ["class", "rule-tag default", 4, "ngIf"], [1, "rule-tag", "default"], ["class", "count-tag", 4, "ngIf"], [3, "stokvelId", "isAdmin"], [1, "member-list"], ["class", "member-row", 4, "ngFor", "ngForOf"], [1, "member-row"], [1, "member-avatar", "admin-av"], [1, "member-info"], [1, "m-name"], [1, "m-email"], [1, "m-role-tag"], [1, "member-avatar"], [1, "m-meta"], [1, "m-status", 3, "ngClass"], [1, "skeleton-hero", "sk-pulse"], [1, "skeleton-body"], ["class", "sk-card sk-pulse", 4, "ngFor", "ngForOf"], [1, "sk-card", "sk-pulse"], [1, "sk-line", "sk-h"], [1, "sk-line", "sk-m"], [1, "sk-line", "sk-s"]],
    template: function StokvelDetailComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](0, StokvelDetailComponent_div_0_Template, 165, 55, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](1, "async");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](2, StokvelDetailComponent_ng_template_2_Template, 3, 2, "ng-template", null, 0, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplateRefExtractor"]);
      }
      if (rf & 2) {
        const loadingTpl_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](1, 2, ctx.stokvel$))("ngIfElse", loadingTpl_r12);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgIf, _angular_router__WEBPACK_IMPORTED_MODULE_1__.RouterModule, _material_module__WEBPACK_IMPORTED_MODULE_5__.MaterialModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_17__.MatIcon, _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_18__.MatTooltip, _angular_material_slide_toggle__WEBPACK_IMPORTED_MODULE_19__.MatSlideToggle, _kyc_banner_kyc_banner_component__WEBPACK_IMPORTED_MODULE_8__.KycBannerComponent, _rotation_queue_rotation_queue_component__WEBPACK_IMPORTED_MODULE_9__.RotationQueueComponent, _angular_common__WEBPACK_IMPORTED_MODULE_0__.AsyncPipe, _angular_common__WEBPACK_IMPORTED_MODULE_0__.DecimalPipe, _angular_common__WEBPACK_IMPORTED_MODULE_0__.TitleCasePipe, _angular_common__WEBPACK_IMPORTED_MODULE_0__.DatePipe],
    styles: ["@keyframes _ngcontent-%COMP%_float {\n  0%, 100% {\n    transform: translateY(0) scale(1);\n  }\n  50% {\n    transform: translateY(-20px) scale(1.04);\n  }\n}\n@keyframes _ngcontent-%COMP%_pulse {\n  0%, 100% {\n    opacity: 1;\n  }\n  50% {\n    opacity: 0.45;\n  }\n}\n.detail-page[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  background: #f8fafc;\n  font-family: \"Inter\", sans-serif;\n}\n\n.detail-hero[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n  padding-bottom: 0;\n  color: #fff;\n}\n.detail-hero[_ngcontent-%COMP%]   .hero-orbs[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n}\n.detail-hero[_ngcontent-%COMP%]   .hero-orbs[_ngcontent-%COMP%]   .orb[_ngcontent-%COMP%] {\n  position: absolute;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.07);\n}\n.detail-hero[_ngcontent-%COMP%]   .hero-orbs[_ngcontent-%COMP%]   .orb-1[_ngcontent-%COMP%] {\n  width: 380px;\n  height: 380px;\n  top: -120px;\n  right: -80px;\n  animation: _ngcontent-%COMP%_float 10s ease-in-out infinite;\n}\n.detail-hero[_ngcontent-%COMP%]   .hero-orbs[_ngcontent-%COMP%]   .orb-2[_ngcontent-%COMP%] {\n  width: 220px;\n  height: 220px;\n  bottom: -60px;\n  left: 8%;\n  animation: _ngcontent-%COMP%_float 13s ease-in-out infinite reverse;\n}\n.detail-hero[_ngcontent-%COMP%]   .hero-orbs[_ngcontent-%COMP%]   .orb-3[_ngcontent-%COMP%] {\n  width: 140px;\n  height: 140px;\n  top: 40%;\n  right: 22%;\n  animation: _ngcontent-%COMP%_float 8s ease-in-out infinite;\n}\n.detail-hero[_ngcontent-%COMP%]   .hero-inner[_ngcontent-%COMP%] {\n  position: relative;\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 28px 32px 0;\n}\n\n.banner-investment[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #1976d2, #0d47a1);\n}\n\n.banner-property[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #388e3c, #1b5e20);\n}\n\n.banner-family[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #f57c00, #e65100);\n}\n\n.banner-burial[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #795548, #3e2723);\n}\n\n.banner-rotational[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #00897b, #004d40);\n}\n\n.banner-default[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #1565c0, #092e6b);\n}\n\n.hero-nav[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-bottom: 28px;\n}\n\n.back-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: rgba(255, 255, 255, 0.18);\n  -webkit-backdrop-filter: blur(8px);\n          backdrop-filter: blur(8px);\n  border: 1px solid rgba(255, 255, 255, 0.3);\n  border-radius: 999px;\n  color: #fff;\n  padding: 8px 18px;\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n  font-family: inherit;\n  transition: background 0.2s;\n}\n.back-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.28);\n}\n.back-btn[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n\n.hero-badges[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n\n.hbadge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  padding: 5px 12px;\n  border-radius: 999px;\n  font-size: 12px;\n  font-weight: 600;\n  background: rgba(0, 0, 0, 0.3);\n  letter-spacing: 0.4px;\n}\n.hbadge[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 13px;\n  width: 13px;\n  height: 13px;\n}\n.hbadge.status.st-active[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.35);\n}\n.hbadge.status.st-inactive[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.35);\n}\n.hbadge.status.st-closed[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.35);\n}\n.hbadge.status.st-pending[_ngcontent-%COMP%] {\n  background: rgba(139, 92, 246, 0.35);\n}\n\n.hero-main[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 24px;\n  margin-bottom: 36px;\n  flex-wrap: wrap;\n}\n\n.type-icon-wrap[_ngcontent-%COMP%] {\n  width: 72px;\n  height: 72px;\n  border-radius: 20px;\n  flex-shrink: 0;\n  background: rgba(255, 255, 255, 0.2);\n  -webkit-backdrop-filter: blur(6px);\n          backdrop-filter: blur(6px);\n  border: 1.5px solid rgba(255, 255, 255, 0.3);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.type-icon-wrap[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 36px;\n  width: 36px;\n  height: 36px;\n  color: #fff;\n}\n\n.hero-text[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 200px;\n}\n.hero-text[_ngcontent-%COMP%]   .type-pill[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 4px 12px;\n  border-radius: 999px;\n  background: rgba(255, 255, 255, 0.2);\n  font-size: 12px;\n  font-weight: 700;\n  letter-spacing: 0.8px;\n  text-transform: uppercase;\n  margin-bottom: 8px;\n}\n.hero-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: clamp(24px, 4vw, 40px);\n  font-weight: 800;\n  margin: 0 0 10px;\n  line-height: 1.15;\n}\n.hero-text[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  opacity: 0.85;\n  font-size: 15px;\n  max-width: 560px;\n  line-height: 1.55;\n}\n\n.hero-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  align-items: flex-end;\n  flex-shrink: 0;\n}\n\n.btn-action[_ngcontent-%COMP%], .btn-manage[_ngcontent-%COMP%], .btn-join[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 20px;\n  border-radius: 12px;\n  border: none;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n  font-family: inherit;\n  transition: all 0.2s;\n}\n.btn-action[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], .btn-manage[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], .btn-join[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 17px;\n  width: 17px;\n  height: 17px;\n}\n\n.btn-join[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #d97706, #f59e0b);\n  color: #fff;\n  box-shadow: 0 4px 16px rgba(217, 119, 6, 0.35);\n}\n.btn-join[_ngcontent-%COMP%]:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 8px 24px rgba(217, 119, 6, 0.45);\n}\n.btn-join[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n  transform: none;\n}\n\n.btn-manage[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #065f46, #059669);\n  color: #fff;\n  box-shadow: 0 4px 16px rgba(5, 150, 105, 0.35);\n}\n.btn-manage[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 8px 24px rgba(5, 150, 105, 0.45);\n}\n\n.btn-message[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.15);\n  border: 1.5px solid rgba(255, 255, 255, 0.35);\n  color: #fff;\n}\n.btn-message[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.25);\n}\n\n.btn-leave[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.15);\n  border: 1.5px solid rgba(239, 68, 68, 0.4);\n  color: #fca5a5;\n}\n.btn-leave[_ngcontent-%COMP%]:hover {\n  background: rgba(239, 68, 68, 0.25);\n}\n\n.member-tag[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: rgba(16, 185, 129, 0.18);\n  border: 1px solid rgba(16, 185, 129, 0.45);\n  color: #ecfdf5;\n  padding: 10px 18px;\n  border-radius: 12px;\n  font-size: 13px;\n  font-weight: 700;\n}\n.member-tag[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  color: #6ee7b7;\n}\n\n.badge-full[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 14px;\n  border-radius: 10px;\n  font-size: 12px;\n  font-weight: 700;\n  background: rgba(255, 255, 255, 0.12);\n  border: 1px solid rgba(255, 255, 255, 0.25);\n  color: rgba(255, 255, 255, 0.7);\n}\n.badge-full[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n\n.badge-private[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 14px;\n  border-radius: 10px;\n  font-size: 12px;\n  font-weight: 700;\n  background: rgba(233, 213, 255, 0.15);\n  border: 1px solid rgba(233, 213, 255, 0.4);\n  color: #e9d5ff;\n}\n.badge-private[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n\n.owner-tag[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: rgba(255, 255, 255, 0.18);\n  border: 1px solid rgba(255, 255, 255, 0.35);\n  padding: 8px 16px;\n  border-radius: 12px;\n  font-size: 13px;\n  font-weight: 600;\n}\n.owner-tag[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  color: #ffd54f;\n}\n\n.hero-ribbon[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0;\n  background: rgba(0, 0, 0, 0.25);\n  -webkit-backdrop-filter: blur(12px);\n          backdrop-filter: blur(12px);\n  border-radius: 16px 16px 0 0;\n  overflow: hidden;\n}\n\n.ribbon-stat[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 18px 28px;\n  flex: 1;\n}\n.ribbon-stat[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n  opacity: 0.8;\n}\n.ribbon-stat[_ngcontent-%COMP%]   .rv[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 18px;\n  font-weight: 800;\n  line-height: 1.1;\n}\n.ribbon-stat[_ngcontent-%COMP%]   .rl[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11px;\n  opacity: 0.7;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n}\n\n.ribbon-divider[_ngcontent-%COMP%] {\n  width: 1px;\n  height: 36px;\n  background: rgba(255, 255, 255, 0.2);\n  flex-shrink: 0;\n}\n\n.detail-body[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 360px;\n  gap: 24px;\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 28px 32px 56px;\n}\n\n.col-main[_ngcontent-%COMP%], .col-side[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n\n.detail-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 20px;\n  box-shadow: 0 4px 24px rgba(13, 71, 161, 0.08), 0 1px 4px rgba(13, 71, 161, 0.04);\n  padding: 24px;\n  overflow: hidden;\n}\n\n.card-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  margin-bottom: 20px;\n}\n.card-head[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #1565c0;\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n}\n.card-head[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 16px;\n  font-weight: 700;\n  color: #111827;\n  flex: 1;\n}\n\n.count-tag[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, #0d47a1, #1565c0);\n  color: #fff;\n  font-size: 12px;\n  font-weight: 700;\n  padding: 2px 10px;\n  border-radius: 999px;\n}\n\n.pct-badge[_ngcontent-%COMP%] {\n  background: rgba(21, 101, 192, 0.1);\n  color: #1565c0;\n  font-size: 14px;\n  font-weight: 800;\n  padding: 3px 12px;\n  border-radius: 999px;\n}\n\n.prog-track[_ngcontent-%COMP%] {\n  height: 10px;\n  background: #f3f4f6;\n  border-radius: 99px;\n  overflow: hidden;\n  margin-bottom: 14px;\n}\n.prog-track[_ngcontent-%COMP%]   .prog-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  border-radius: 99px;\n  transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.prog-track[_ngcontent-%COMP%]   .prog-fill.pf-warn[_ngcontent-%COMP%] {\n  background: linear-gradient(90deg, #f59e0b, #d97706);\n}\n.prog-track[_ngcontent-%COMP%]   .prog-fill.pf-accent[_ngcontent-%COMP%] {\n  background: linear-gradient(90deg, #8b5cf6, #7c3aed);\n}\n.prog-track[_ngcontent-%COMP%]   .prog-fill.pf-primary[_ngcontent-%COMP%] {\n  background: linear-gradient(90deg, #10b981, #059669);\n}\n\n.prog-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n}\n\n.prog-col[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n}\n.prog-col.right[_ngcontent-%COMP%] {\n  align-items: flex-end;\n}\n.prog-col[_ngcontent-%COMP%]   .prog-lbl[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #9ca3af;\n}\n.prog-col[_ngcontent-%COMP%]   .prog-val[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 800;\n}\n.prog-col[_ngcontent-%COMP%]   .prog-val.collected[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.prog-col[_ngcontent-%COMP%]   .prog-val.remaining[_ngcontent-%COMP%] {\n  color: #6b7280;\n}\n\n.goal-reached[_ngcontent-%COMP%] {\n  text-align: center;\n  margin-top: 12px;\n  background: #dcfce7;\n  color: #166534;\n  padding: 10px;\n  border-radius: 10px;\n  font-size: 14px;\n  font-weight: 600;\n}\n\n.info-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));\n  gap: 12px;\n}\n\n.ig-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  background: #f9fafb;\n  border-radius: 12px;\n  padding: 12px;\n}\n.ig-item[_ngcontent-%COMP%]   .ig-icon[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 10px;\n  background: rgba(21, 101, 192, 0.1);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n}\n.ig-item[_ngcontent-%COMP%]   .ig-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #1565c0;\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n}\n.ig-item[_ngcontent-%COMP%]   .ig-lbl[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11px;\n  color: #9ca3af;\n}\n.ig-item[_ngcontent-%COMP%]   .ig-val[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 14px;\n  font-weight: 700;\n  color: #111827;\n  margin-top: 2px;\n}\n\n.rules-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n}\n\n.rule-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n  padding: 14px 0;\n  border-bottom: 1px solid #f3f4f6;\n}\n.rule-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.rule-row[_ngcontent-%COMP%]   .rule-num[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n  border-radius: 8px;\n  flex-shrink: 0;\n  background: linear-gradient(135deg, #0d47a1, #1565c0);\n  color: #fff;\n  font-size: 12px;\n  font-weight: 800;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-top: 2px;\n}\n.rule-row[_ngcontent-%COMP%]   .rule-body[_ngcontent-%COMP%] {\n  flex: 1;\n}\n.rule-row[_ngcontent-%COMP%]   .rule-body[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #111827;\n}\n.rule-row[_ngcontent-%COMP%]   .rule-body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  font-size: 13px;\n  color: #6b7280;\n  line-height: 1.5;\n}\n.rule-row[_ngcontent-%COMP%]   .rule-tag[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 2px 8px;\n  border-radius: 999px;\n}\n.rule-row[_ngcontent-%COMP%]   .rule-tag.default[_ngcontent-%COMP%] {\n  background: #ede9fe;\n  color: #5b21b6;\n}\n\n.gauge-card[_ngcontent-%COMP%] {\n  text-align: center;\n}\n\n.gauge-ring[_ngcontent-%COMP%] {\n  position: relative;\n  width: 160px;\n  margin: 0 auto 20px;\n}\n.gauge-ring[_ngcontent-%COMP%]   .ring-svg[_ngcontent-%COMP%] {\n  width: 100%;\n  transform: rotate(-90deg);\n}\n.gauge-ring[_ngcontent-%COMP%]   .ring-bg[_ngcontent-%COMP%] {\n  fill: none;\n  stroke: #f3f4f6;\n  stroke-width: 8;\n}\n.gauge-ring[_ngcontent-%COMP%]   .ring-fill[_ngcontent-%COMP%] {\n  fill: none;\n  stroke-width: 8;\n  stroke-linecap: round;\n  stroke-dasharray: 251.2;\n  transition: stroke-dashoffset 0.9s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.gauge-ring[_ngcontent-%COMP%]   .rc-banner-investment[_ngcontent-%COMP%] {\n  stroke: #1976d2;\n}\n.gauge-ring[_ngcontent-%COMP%]   .rc-banner-property[_ngcontent-%COMP%] {\n  stroke: #388e3c;\n}\n.gauge-ring[_ngcontent-%COMP%]   .rc-banner-family[_ngcontent-%COMP%] {\n  stroke: #f57c00;\n}\n.gauge-ring[_ngcontent-%COMP%]   .rc-banner-burial[_ngcontent-%COMP%] {\n  stroke: #795548;\n}\n.gauge-ring[_ngcontent-%COMP%]   .rc-banner-rotational[_ngcontent-%COMP%] {\n  stroke: #8e24aa;\n}\n.gauge-ring[_ngcontent-%COMP%]   .rc-banner-default[_ngcontent-%COMP%] {\n  stroke: #1565c0;\n}\n.gauge-ring[_ngcontent-%COMP%]   .gauge-label[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n}\n.gauge-ring[_ngcontent-%COMP%]   .gauge-label[_ngcontent-%COMP%]   .gl-num[_ngcontent-%COMP%] {\n  font-size: 32px;\n  font-weight: 800;\n  color: #111827;\n  line-height: 1;\n}\n.gauge-ring[_ngcontent-%COMP%]   .gauge-label[_ngcontent-%COMP%]   .gl-den[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: #9ca3af;\n}\n.gauge-ring[_ngcontent-%COMP%]   .gauge-label[_ngcontent-%COMP%]   .gl-sub[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #9ca3af;\n  text-transform: uppercase;\n  letter-spacing: 0.6px;\n}\n\n.gauge-meta[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: center;\n  gap: 32px;\n}\n.gauge-meta[_ngcontent-%COMP%]   .gm-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 2px;\n}\n.gauge-meta[_ngcontent-%COMP%]   .gm-num[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 800;\n}\n.gauge-meta[_ngcontent-%COMP%]   .gm-lbl[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #9ca3af;\n  text-transform: uppercase;\n  letter-spacing: 0.5px;\n}\n.gauge-meta[_ngcontent-%COMP%]   .available[_ngcontent-%COMP%]   .gm-num[_ngcontent-%COMP%] {\n  color: #10b981;\n}\n.gauge-meta[_ngcontent-%COMP%]   .admins[_ngcontent-%COMP%]   .gm-num[_ngcontent-%COMP%] {\n  color: #1565c0;\n}\n\n.member-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n}\n\n.member-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 10px 0;\n  border-bottom: 1px solid #f9fafb;\n}\n.member-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n\n.member-avatar[_ngcontent-%COMP%] {\n  width: 40px;\n  height: 40px;\n  border-radius: 12px;\n  flex-shrink: 0;\n  background: linear-gradient(135deg, #e5e7eb, #d1d5db);\n  color: #374151;\n  font-size: 14px;\n  font-weight: 700;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.member-avatar.admin-av[_ngcontent-%COMP%] {\n  background: linear-gradient(135deg, rgba(21, 101, 192, 0.15), rgba(5, 150, 105, 0.2));\n  color: #1565c0;\n}\n\n.member-info[_ngcontent-%COMP%] {\n  flex: 1;\n  min-width: 0;\n}\n.member-info[_ngcontent-%COMP%]   .m-name[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 14px;\n  font-weight: 600;\n  color: #111827;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.member-info[_ngcontent-%COMP%]   .m-email[_ngcontent-%COMP%], .member-info[_ngcontent-%COMP%]   .m-meta[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 12px;\n  color: #9ca3af;\n}\n\n.m-role-tag[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 9px;\n  border-radius: 999px;\n  background: rgba(21, 101, 192, 0.1);\n  color: #1565c0;\n  flex-shrink: 0;\n}\n\n.m-status[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  padding: 3px 9px;\n  border-radius: 999px;\n  flex-shrink: 0;\n}\n.m-status.ms-active[_ngcontent-%COMP%] {\n  background: #dcfce7;\n  color: #166534;\n}\n.m-status.ms-inactive[_ngcontent-%COMP%] {\n  background: #fef9c3;\n  color: #854d0e;\n}\n.m-status.ms-pending[_ngcontent-%COMP%] {\n  background: #ede9fe;\n  color: #5b21b6;\n}\n\n.sk-pulse[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_pulse 1.5s ease-in-out infinite;\n}\n\n.skeleton-hero[_ngcontent-%COMP%] {\n  height: 340px;\n  background: linear-gradient(135deg, #e5e7eb, #d1d5db);\n  margin-bottom: 28px;\n}\n\n.skeleton-body[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 360px;\n  gap: 24px;\n  max-width: 1280px;\n  margin: 0 auto;\n  padding: 0 32px;\n}\n\n.sk-card[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 20px;\n  padding: 24px;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.sk-line[_ngcontent-%COMP%] {\n  border-radius: 6px;\n  background: #f3f4f6;\n}\n.sk-line.sk-h[_ngcontent-%COMP%] {\n  height: 18px;\n  width: 50%;\n}\n.sk-line.sk-m[_ngcontent-%COMP%] {\n  height: 14px;\n  width: 85%;\n}\n.sk-line.sk-s[_ngcontent-%COMP%] {\n  height: 14px;\n  width: 65%;\n}\n\n@media (max-width: 1024px) {\n  .detail-body[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .col-side[_ngcontent-%COMP%] {\n    display: grid;\n    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));\n  }\n  .skeleton-body[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n@media (max-width: 640px) {\n  .detail-hero[_ngcontent-%COMP%]   .hero-inner[_ngcontent-%COMP%] {\n    padding: 20px 16px 0;\n  }\n  .detail-body[_ngcontent-%COMP%] {\n    padding: 20px 16px 40px;\n  }\n  .hero-main[_ngcontent-%COMP%] {\n    flex-direction: column;\n  }\n  .hero-actions[_ngcontent-%COMP%] {\n    align-items: flex-start;\n  }\n  .hero-ribbon[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n    border-radius: 12px 12px 0 0;\n  }\n  .ribbon-stat[_ngcontent-%COMP%] {\n    flex: none;\n    width: 50%;\n    border-bottom: 1px solid rgba(255, 255, 255, 0.1);\n  }\n  .ribbon-divider[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .info-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n  .col-side[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n.kyc-note[_ngcontent-%COMP%] {\n  margin: 8px 0 0;\n  font-size: 0.85rem;\n  color: #64748b;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvY29tcG9uZW50cy9zdG9rdmVsLWRldGFpbC9zdG9rdmVsLWRldGFpbC5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFPQTtFQUNFO0lBQVcsaUNBQUE7RUFMWDtFQU1BO0lBQVksd0NBQUE7RUFIWjtBQUNGO0FBSUE7RUFDRTtJQUFXLFVBQUE7RUFEWDtFQUVBO0lBQVksYUFBQTtFQUNaO0FBQ0Y7QUFFQTtFQUNFLGlCQUFBO0VBQ0EsbUJBQUE7RUFDQSxnQ0FBQTtBQUFGOztBQUlBO0VBQ0Usa0JBQUE7RUFDQSxnQkFBQTtFQUNBLGlCQUFBO0VBQ0EsV0FBQTtBQURGO0FBR0U7RUFBYSxrQkFBQTtFQUFvQixRQUFBO0VBQVUsb0JBQUE7QUFFN0M7QUFESTtFQUFPLGtCQUFBO0VBQW9CLGtCQUFBO0VBQW9CLHFDQUFBO0FBTW5EO0FBTEk7RUFBUyxZQUFBO0VBQWMsYUFBQTtFQUFlLFdBQUE7RUFBYSxZQUFBO0VBQWMseUNBQUE7QUFZckU7QUFYSTtFQUFTLFlBQUE7RUFBYyxhQUFBO0VBQWUsYUFBQTtFQUFlLFFBQUE7RUFBVyxpREFBQTtBQWtCcEU7QUFqQkk7RUFBUyxZQUFBO0VBQWMsYUFBQTtFQUFlLFFBQUE7RUFBYSxVQUFBO0VBQVksd0NBQUE7QUF3Qm5FO0FBckJFO0VBQWMsa0JBQUE7RUFBb0IsaUJBQUE7RUFBbUIsY0FBQTtFQUFnQixvQkFBQTtBQTJCdkU7O0FBdkJBO0VBQXFCLHFEQUFBO0FBMkJyQjs7QUExQkE7RUFBcUIscURBQUE7QUE4QnJCOztBQTdCQTtFQUFxQixxREFBQTtBQWlDckI7O0FBaENBO0VBQXFCLHFEQUFBO0FBb0NyQjs7QUFuQ0E7RUFBcUIscURBQUE7QUF1Q3JCOztBQXRDQTtFQUFxQixxREFBQTtBQTBDckI7O0FBdkNBO0VBQ0UsYUFBQTtFQUFlLDhCQUFBO0VBQWdDLG1CQUFBO0VBQXFCLG1CQUFBO0FBNkN0RTs7QUExQ0E7RUFDRSxvQkFBQTtFQUFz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QTVaQTtFQUFZLDBDQUFBO0FBZ2FaOztBQS9aQTtFQUFpQixhQUFBO0VBQWUscURBQUE7RUFBdUQsbUJBQUE7QUFxYXZGOztBQXBhQTtFQUFpQixhQUFBO0VBQWUsZ0NBQUE7RUFBa0MsU0FBQTtFQUFXLGlCQUFBO0VBQW1CLGNBQUE7RUFBZ0IsZUFBQTtBQTZhaEg7O0FBNWFBO0VBQ0UsZ0JBQUE7RUFBa0IsbUJBL1hWO0VBK1hrQyxhQUFBO0VBQzFDLHlDQUFBO0VBQ0EsYUFBQTtFQUFlLHNCQUFBO0VBQXdCLFNBQUE7QUFtYnpDOztBQWpiQTtFQUFXLGtCQUFBO0VBQW9CLG1CQUFBO0FBc2IvQjtBQXJiRTtFQUFTLFlBQUE7RUFBYyxVQUFBO0FBeWJ6QjtBQXhiRTtFQUFTLFlBQUE7RUFBYyxVQUFBO0FBNGJ6QjtBQTNiRTtFQUFTLFlBQUE7RUFBYyxVQUFBO0FBK2J6Qjs7QUEzYkE7RUFDRTtJQUFlLDBCQUFBO0VBK2JmO0VBOWJBO0lBQVksYUFBQTtJQUFlLDREQUFBO0VBa2MzQjtFQWpjQTtJQUFpQiwwQkFBQTtFQW9jakI7QUFDRjtBQWxjQTtFQUNFO0lBQTJCLG9CQUFBO0VBcWMzQjtFQXBjQTtJQUFlLHVCQUFBO0VBdWNmO0VBdGNBO0lBQWEsc0JBQUE7RUF5Y2I7RUF4Y0E7SUFBZ0IsdUJBQUE7RUEyY2hCO0VBMWNBO0lBQWUsZUFBQTtJQUFpQiw0QkFBQTtFQThjaEM7RUE3Y0E7SUFBZSxVQUFBO0lBQVksVUFBQTtJQUFZLGlEQUFBO0VBa2R2QztFQWpkQTtJQUFrQixhQUFBO0VBb2RsQjtFQW5kQTtJQUFhLDhCQUFBO0VBc2RiO0VBcmRBO0lBQVksMEJBQUE7RUF3ZFo7QUFDRjtBQXJkQTtFQUFZLGVBQUE7RUFBaUIsa0JBQUE7RUFBb0IsY0FBQTtBQTBkakQiLCJzb3VyY2VzQ29udGVudCI6WyIvLyDDosKUwoDDosKUwoDDosKUwoAgVmFyaWFibGVzIMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgFxyXG4kYnJhbmQ6ICAgIzE1NjVjMDtcclxuJG5hdnk6ICAgICMwZDQ3YTE7XHJcbiR0ZWFsOiAgICAjMDU5NjY5O1xyXG4kcmFkaXVzOiAgMjBweDtcclxuJHNoYWRvdzogIDAgNHB4IDI0cHggcmdiYSgxMyw3MSwxNjEsLjA4KSwgMCAxcHggNHB4IHJnYmEoMTMsNzEsMTYxLC4wNCk7XHJcblxyXG5Aa2V5ZnJhbWVzIGZsb2F0IHtcclxuICAwJSwgMTAwJSB7IHRyYW5zZm9ybTogdHJhbnNsYXRlWSgwKSBzY2FsZSgxKTsgfVxyXG4gIDUwJSAgICAgICB7IHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMjBweCkgc2NhbGUoMS4wNCk7IH1cclxufVxyXG5Aa2V5ZnJhbWVzIHB1bHNlIHtcclxuICAwJSwgMTAwJSB7IG9wYWNpdHk6IDE7IH1cclxuICA1MCUgICAgICAgeyBvcGFjaXR5OiAuNDU7IH1cclxufVxyXG5cclxuLy8gw6LClMKAw6LClMKAw6LClMKAIFBhZ2Ugd3JhcHBlciDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoBcclxuLmRldGFpbC1wYWdlIHtcclxuICBtaW4taGVpZ2h0OiAxMDB2aDtcclxuICBiYWNrZ3JvdW5kOiAjZjhmYWZjO1xyXG4gIGZvbnQtZmFtaWx5OiAnSW50ZXInLCBzYW5zLXNlcmlmO1xyXG59XHJcblxyXG4vLyDDosKUwoDDosKUwoDDosKUwoAgSGVybyDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoBcclxuLmRldGFpbC1oZXJvIHtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcclxuICBwYWRkaW5nLWJvdHRvbTogMDtcclxuICBjb2xvcjogI2ZmZjtcclxuXHJcbiAgLmhlcm8tb3JicyB7IHBvc2l0aW9uOiBhYnNvbHV0ZTsgaW5zZXQ6IDA7IHBvaW50ZXItZXZlbnRzOiBub25lO1xyXG4gICAgLm9yYiB7IHBvc2l0aW9uOiBhYnNvbHV0ZTsgYm9yZGVyLXJhZGl1czogNTAlOyBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwyNTUsMjU1LC4wNyk7IH1cclxuICAgIC5vcmItMSB7IHdpZHRoOiAzODBweDsgaGVpZ2h0OiAzODBweDsgdG9wOiAtMTIwcHg7IHJpZ2h0OiAtODBweDsgYW5pbWF0aW9uOiBmbG9hdCAxMHMgZWFzZS1pbi1vdXQgaW5maW5pdGU7IH1cclxuICAgIC5vcmItMiB7IHdpZHRoOiAyMjBweDsgaGVpZ2h0OiAyMjBweDsgYm90dG9tOiAtNjBweDsgbGVmdDogOCU7ICBhbmltYXRpb246IGZsb2F0IDEzcyBlYXNlLWluLW91dCBpbmZpbml0ZSByZXZlcnNlOyB9XHJcbiAgICAub3JiLTMgeyB3aWR0aDogMTQwcHg7IGhlaWdodDogMTQwcHg7IHRvcDogNDAlOyAgICByaWdodDogMjIlOyBhbmltYXRpb246IGZsb2F0IDhzICBlYXNlLWluLW91dCBpbmZpbml0ZTsgfVxyXG4gIH1cclxuXHJcbiAgLmhlcm8taW5uZXIgeyBwb3NpdGlvbjogcmVsYXRpdmU7IG1heC13aWR0aDogMTI4MHB4OyBtYXJnaW46IDAgYXV0bzsgcGFkZGluZzogMjhweCAzMnB4IDA7IH1cclxufVxyXG5cclxuLy8gVHlwZSBncmFkaWVudHMgw6LCgMKUIG5hdnkgZmluYW5jaWFsIHBhbGV0dGVcclxuLmJhbm5lci1pbnZlc3RtZW50IHsgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzE5NzZkMiwgIzBkNDdhMSk7IH1cclxuLmJhbm5lci1wcm9wZXJ0eSAgIHsgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzM4OGUzYywgIzFiNWUyMCk7IH1cclxuLmJhbm5lci1mYW1pbHkgICAgIHsgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2Y1N2MwMCwgI2U2NTEwMCk7IH1cclxuLmJhbm5lci1idXJpYWwgICAgIHsgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzc5NTU0OCwgIzNlMjcyMyk7IH1cclxuLmJhbm5lci1yb3RhdGlvbmFsIHsgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzAwODk3YiwgIzAwNGQ0MCk7IH1cclxuLmJhbm5lci1kZWZhdWx0ICAgIHsgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzE1NjVjMCwgIzA5MmU2Yik7IH1cclxuXHJcbi8vIMOiwpTCgMOiwpTCgCBOYXYgcm93XHJcbi5oZXJvLW5hdiB7XHJcbiAgZGlzcGxheTogZmxleDsganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuOyBhbGlnbi1pdGVtczogY2VudGVyOyBtYXJnaW4tYm90dG9tOiAyOHB4O1xyXG59XHJcblxyXG4uYmFjay1idG4ge1xyXG4gIGRpc3BsYXk6IGlubGluZS1mbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDZweDtcclxuICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwyNTUsMjU1LC4xOCk7IGJhY2tkcm9wLWZpbHRlcjogYmx1cig4cHgpO1xyXG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsLjMpOyBib3JkZXItcmFkaXVzOiA5OTlweDtcclxuICBjb2xvcjogI2ZmZjsgcGFkZGluZzogOHB4IDE4cHg7XHJcbiAgZm9udC1zaXplOiAxNHB4OyBmb250LXdlaWdodDogNjAwOyBjdXJzb3I6IHBvaW50ZXI7IGZvbnQtZmFtaWx5OiBpbmhlcml0O1xyXG4gIHRyYW5zaXRpb246IGJhY2tncm91bmQgLjJzO1xyXG4gICY6aG92ZXIgeyBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwyNTUsMjU1LC4yOCk7IH1cclxuICBtYXQtaWNvbiB7IGZvbnQtc2l6ZTogMThweDsgd2lkdGg6IDE4cHg7IGhlaWdodDogMThweDsgfVxyXG59XHJcblxyXG4uaGVyby1iYWRnZXMgeyBkaXNwbGF5OiBmbGV4OyBnYXA6IDhweDsgfVxyXG4uaGJhZGdlIHtcclxuICBkaXNwbGF5OiBpbmxpbmUtZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZ2FwOiA0cHg7XHJcbiAgcGFkZGluZzogNXB4IDEycHg7IGJvcmRlci1yYWRpdXM6IDk5OXB4OyBmb250LXNpemU6IDEycHg7IGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgYmFja2dyb3VuZDogcmdiYSgwLDAsMCwuMyk7IGxldHRlci1zcGFjaW5nOiAuNHB4O1xyXG4gIG1hdC1pY29uIHsgZm9udC1zaXplOiAxM3B4OyB3aWR0aDogMTNweDsgaGVpZ2h0OiAxM3B4OyB9XHJcblxyXG4gICYuc3RhdHVzIHtcclxuICAgICYuc3QtYWN0aXZlICB7IGJhY2tncm91bmQ6IHJnYmEoMTYsMTg1LDEyOSwuMzUpOyB9XHJcbiAgICAmLnN0LWluYWN0aXZleyBiYWNrZ3JvdW5kOiByZ2JhKDI0NSwxNTgsMTEsLjM1KTsgfVxyXG4gICAgJi5zdC1jbG9zZWQgIHsgYmFja2dyb3VuZDogcmdiYSgyMzksNjgsNjgsLjM1KTsgfVxyXG4gICAgJi5zdC1wZW5kaW5nIHsgYmFja2dyb3VuZDogcmdiYSgxMzksOTIsMjQ2LC4zNSk7IH1cclxuICB9XHJcbn1cclxuXHJcbi8vIMOiwpTCgMOiwpTCgCBNYWluIGhlcm8gY29udGVudFxyXG4uaGVyby1tYWluIHtcclxuICBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogZmxleC1zdGFydDsgZ2FwOiAyNHB4OyBtYXJnaW4tYm90dG9tOiAzNnB4O1xyXG4gIGZsZXgtd3JhcDogd3JhcDtcclxufVxyXG5cclxuLnR5cGUtaWNvbi13cmFwIHtcclxuICB3aWR0aDogNzJweDsgaGVpZ2h0OiA3MnB4OyBib3JkZXItcmFkaXVzOiAyMHB4OyBmbGV4LXNocmluazogMDtcclxuICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwyNTUsMjU1LC4yKTsgYmFja2Ryb3AtZmlsdGVyOiBibHVyKDZweCk7XHJcbiAgYm9yZGVyOiAxLjVweCBzb2xpZCByZ2JhKDI1NSwyNTUsMjU1LC4zKTtcclxuICBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcclxuICBtYXQtaWNvbiB7IGZvbnQtc2l6ZTogMzZweDsgd2lkdGg6IDM2cHg7IGhlaWdodDogMzZweDsgY29sb3I6ICNmZmY7IH1cclxufVxyXG5cclxuLmhlcm8tdGV4dCB7XHJcbiAgZmxleDogMTsgbWluLXdpZHRoOiAyMDBweDtcclxuICAudHlwZS1waWxsIHtcclxuICAgIGRpc3BsYXk6IGlubGluZS1ibG9jazsgcGFkZGluZzogNHB4IDEycHg7IGJvcmRlci1yYWRpdXM6IDk5OXB4O1xyXG4gICAgYmFja2dyb3VuZDogcmdiYSgyNTUsMjU1LDI1NSwuMik7IGZvbnQtc2l6ZTogMTJweDsgZm9udC13ZWlnaHQ6IDcwMDtcclxuICAgIGxldHRlci1zcGFjaW5nOiAuOHB4OyB0ZXh0LXRyYW5zZm9ybTogdXBwZXJjYXNlOyBtYXJnaW4tYm90dG9tOiA4cHg7XHJcbiAgfVxyXG4gIGgxIHsgZm9udC1zaXplOiBjbGFtcCgyNHB4LDR2dyw0MHB4KTsgZm9udC13ZWlnaHQ6IDgwMDsgbWFyZ2luOiAwIDAgMTBweDsgbGluZS1oZWlnaHQ6IDEuMTU7IH1cclxuICBwICB7IG1hcmdpbjogMDsgb3BhY2l0eTogLjg1OyBmb250LXNpemU6IDE1cHg7IG1heC13aWR0aDogNTYwcHg7IGxpbmUtaGVpZ2h0OiAxLjU1OyB9XHJcbn1cclxuXHJcbi5oZXJvLWFjdGlvbnMgeyBkaXNwbGF5OiBmbGV4OyBmbGV4LWRpcmVjdGlvbjogY29sdW1uOyBnYXA6IDEwcHg7IGFsaWduLWl0ZW1zOiBmbGV4LWVuZDsgZmxleC1zaHJpbms6IDA7IH1cclxuXHJcbi8vIFNoYXJlZCBoZXJvIGJ1dHRvbiBiYXNlXHJcbiVoZXJvLWJ0biB7XHJcbiAgZGlzcGxheTogaW5saW5lLWZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGdhcDogOHB4O1xyXG4gIHBhZGRpbmc6IDEwcHggMjBweDsgYm9yZGVyLXJhZGl1czogMTJweDsgYm9yZGVyOiBub25lO1xyXG4gIGZvbnQtc2l6ZTogMTNweDsgZm9udC13ZWlnaHQ6IDcwMDsgY3Vyc29yOiBwb2ludGVyOyBmb250LWZhbWlseTogaW5oZXJpdDtcclxuICB0cmFuc2l0aW9uOiBhbGwgLjJzO1xyXG4gIG1hdC1pY29uIHsgZm9udC1zaXplOiAxN3B4OyB3aWR0aDogMTdweDsgaGVpZ2h0OiAxN3B4OyB9XHJcbn1cclxuXHJcbi5idG4tam9pbiB7XHJcbiAgQGV4dGVuZCAlaGVyby1idG47XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2Q5NzcwNiwgI2Y1OWUwYik7XHJcbiAgY29sb3I6ICNmZmY7IGJveC1zaGFkb3c6IDAgNHB4IDE2cHggcmdiYSgyMTcsMTE5LDYsLjM1KTtcclxuICAmOmhvdmVyOm5vdCg6ZGlzYWJsZWQpIHsgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0ycHgpOyBib3gtc2hhZG93OiAwIDhweCAyNHB4IHJnYmEoMjE3LDExOSw2LC40NSk7IH1cclxuICAmOmRpc2FibGVkIHsgb3BhY2l0eTogLjU1OyBjdXJzb3I6IG5vdC1hbGxvd2VkOyB0cmFuc2Zvcm06IG5vbmU7IH1cclxufVxyXG5cclxuLmJ0bi1tYW5hZ2Uge1xyXG4gIEBleHRlbmQgJWhlcm8tYnRuO1xyXG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICMwNjVmNDYsICMwNTk2NjkpO1xyXG4gIGNvbG9yOiAjZmZmOyBib3gtc2hhZG93OiAwIDRweCAxNnB4IHJnYmEoNSwxNTAsMTA1LC4zNSk7XHJcbiAgJjpob3ZlciB7IHRyYW5zZm9ybTogdHJhbnNsYXRlWSgtMnB4KTsgYm94LXNoYWRvdzogMCA4cHggMjRweCByZ2JhKDUsMTUwLDEwNSwuNDUpOyB9XHJcbn1cclxuXHJcbi8vIE1lbWJlciBhY3Rpb24gYnV0dG9ucyBzaG93biBpbiBoZXJvXHJcbi5idG4tYWN0aW9uIHtcclxuICBAZXh0ZW5kICVoZXJvLWJ0bjtcclxufVxyXG5cclxuLmJ0bi1tZXNzYWdlIHtcclxuICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwyNTUsMjU1LC4xNSk7IGJvcmRlcjogMS41cHggc29saWQgcmdiYSgyNTUsMjU1LDI1NSwuMzUpO1xyXG4gIGNvbG9yOiAjZmZmO1xyXG4gICY6aG92ZXIgeyBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwyNTUsMjU1LC4yNSk7IH1cclxufVxyXG5cclxuLmJ0bi1sZWF2ZSB7XHJcbiAgYmFja2dyb3VuZDogcmdiYSgyMzksNjgsNjgsLjE1KTsgYm9yZGVyOiAxLjVweCBzb2xpZCByZ2JhKDIzOSw2OCw2OCwuNCk7XHJcbiAgY29sb3I6ICNmY2E1YTU7XHJcbiAgJjpob3ZlciB7IGJhY2tncm91bmQ6IHJnYmEoMjM5LDY4LDY4LC4yNSk7IH1cclxufVxyXG5cclxuLm1lbWJlci10YWcge1xyXG4gIGRpc3BsYXk6IGlubGluZS1mbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDZweDtcclxuICBiYWNrZ3JvdW5kOiByZ2JhKDE2LDE4NSwxMjksLjE4KTsgYm9yZGVyOiAxcHggc29saWQgcmdiYSgxNiwxODUsMTI5LC40NSk7XHJcbiAgY29sb3I6ICNlY2ZkZjU7XHJcbiAgcGFkZGluZzogMTBweCAxOHB4OyBib3JkZXItcmFkaXVzOiAxMnB4OyBmb250LXNpemU6IDEzcHg7IGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgbWF0LWljb24geyBmb250LXNpemU6IDE4cHg7IHdpZHRoOiAxOHB4OyBoZWlnaHQ6IDE4cHg7IGNvbG9yOiAjNmVlN2I3OyB9XHJcbn1cclxuXHJcbi8vIFByaXZhY3kgYmFkZ2VzIHVzZWQgaW5saW5lIGluIGhlcm8tYWN0aW9uc1xyXG4uYmFkZ2UtZnVsbCB7XHJcbiAgZGlzcGxheTogaW5saW5lLWZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGdhcDogNnB4O1xyXG4gIHBhZGRpbmc6IDhweCAxNHB4OyBib3JkZXItcmFkaXVzOiAxMHB4OyBmb250LXNpemU6IDEycHg7IGZvbnQtd2VpZ2h0OiA3MDA7XHJcbiAgYmFja2dyb3VuZDogcmdiYSgyNTUsMjU1LDI1NSwuMTIpOyBib3JkZXI6IDFweCBzb2xpZCByZ2JhKDI1NSwyNTUsMjU1LC4yNSk7XHJcbiAgY29sb3I6IHJnYmEoMjU1LDI1NSwyNTUsLjcpO1xyXG4gIG1hdC1pY29uIHsgZm9udC1zaXplOiAxNnB4OyB3aWR0aDogMTZweDsgaGVpZ2h0OiAxNnB4OyB9XHJcbn1cclxuXHJcbi5iYWRnZS1wcml2YXRlIHtcclxuICBkaXNwbGF5OiBpbmxpbmUtZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZ2FwOiA2cHg7XHJcbiAgcGFkZGluZzogOHB4IDE0cHg7IGJvcmRlci1yYWRpdXM6IDEwcHg7IGZvbnQtc2l6ZTogMTJweDsgZm9udC13ZWlnaHQ6IDcwMDtcclxuICBiYWNrZ3JvdW5kOiByZ2JhKDIzMywyMTMsMjU1LC4xNSk7IGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjMzLDIxMywyNTUsLjQpO1xyXG4gIGNvbG9yOiAjZTlkNWZmO1xyXG4gIG1hdC1pY29uIHsgZm9udC1zaXplOiAxNnB4OyB3aWR0aDogMTZweDsgaGVpZ2h0OiAxNnB4OyB9XHJcbn1cclxuXHJcbi5vd25lci10YWcge1xyXG4gIGRpc3BsYXk6IGlubGluZS1mbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDZweDtcclxuICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwyNTUsMjU1LC4xOCk7IGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsLjM1KTtcclxuICBwYWRkaW5nOiA4cHggMTZweDsgYm9yZGVyLXJhZGl1czogMTJweDsgZm9udC1zaXplOiAxM3B4OyBmb250LXdlaWdodDogNjAwO1xyXG4gIG1hdC1pY29uIHsgZm9udC1zaXplOiAxNnB4OyB3aWR0aDogMTZweDsgaGVpZ2h0OiAxNnB4OyBjb2xvcjogI2ZmZDU0ZjsgfVxyXG59XHJcblxyXG4vLyDDosKUwoDDosKUwoAgU3RhdHMgcmliYm9uXHJcbi5oZXJvLXJpYmJvbiB7XHJcbiAgZGlzcGxheTogZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZ2FwOiAwO1xyXG4gIGJhY2tncm91bmQ6IHJnYmEoMCwwLDAsLjI1KTsgYmFja2Ryb3AtZmlsdGVyOiBibHVyKDEycHgpO1xyXG4gIGJvcmRlci1yYWRpdXM6IDE2cHggMTZweCAwIDA7XHJcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcclxufVxyXG5cclxuLnJpYmJvbi1zdGF0IHtcclxuICBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDEycHg7XHJcbiAgcGFkZGluZzogMThweCAyOHB4OyBmbGV4OiAxO1xyXG4gIG1hdC1pY29uIHsgZm9udC1zaXplOiAyMnB4OyB3aWR0aDogMjJweDsgaGVpZ2h0OiAyMnB4OyBvcGFjaXR5OiAuODsgfVxyXG4gIC5ydiB7IGRpc3BsYXk6IGJsb2NrOyBmb250LXNpemU6IDE4cHg7IGZvbnQtd2VpZ2h0OiA4MDA7IGxpbmUtaGVpZ2h0OiAxLjE7IH1cclxuICAucmwgeyBkaXNwbGF5OiBibG9jazsgZm9udC1zaXplOiAxMXB4OyBvcGFjaXR5OiAuNzsgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTsgbGV0dGVyLXNwYWNpbmc6IC42cHg7IH1cclxufVxyXG5cclxuLnJpYmJvbi1kaXZpZGVyIHsgd2lkdGg6IDFweDsgaGVpZ2h0OiAzNnB4OyBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwyNTUsMjU1LC4yKTsgZmxleC1zaHJpbms6IDA7IH1cclxuXHJcbi8vIMOiwpTCgMOiwpTCgMOiwpTCgCBCb2R5IGxheW91dCDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoBcclxuLmRldGFpbC1ib2R5IHtcclxuICBkaXNwbGF5OiBncmlkO1xyXG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogMWZyIDM2MHB4O1xyXG4gIGdhcDogMjRweDtcclxuICBtYXgtd2lkdGg6IDEyODBweDtcclxuICBtYXJnaW46IDAgYXV0bztcclxuICBwYWRkaW5nOiAyOHB4IDMycHggNTZweDtcclxufVxyXG5cclxuLmNvbC1tYWluLCAuY29sLXNpZGUgeyBkaXNwbGF5OiBmbGV4OyBmbGV4LWRpcmVjdGlvbjogY29sdW1uOyBnYXA6IDIwcHg7IH1cclxuXHJcbi8vIMOiwpTCgMOiwpTCgMOiwpTCgCBDYXJkIGJhc2Ugw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAXHJcbi5kZXRhaWwtY2FyZCB7XHJcbiAgYmFja2dyb3VuZDogI2ZmZjtcclxuICBib3JkZXItcmFkaXVzOiAkcmFkaXVzO1xyXG4gIGJveC1zaGFkb3c6ICRzaGFkb3c7XHJcbiAgcGFkZGluZzogMjRweDtcclxuICBvdmVyZmxvdzogaGlkZGVuO1xyXG59XHJcblxyXG4uY2FyZC1oZWFkIHtcclxuICBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDEwcHg7IG1hcmdpbi1ib3R0b206IDIwcHg7XHJcbiAgbWF0LWljb24geyBjb2xvcjogJGJyYW5kOyBmb250LXNpemU6IDIycHg7IHdpZHRoOiAyMnB4OyBoZWlnaHQ6IDIycHg7IH1cclxuICBoMyB7IG1hcmdpbjogMDsgZm9udC1zaXplOiAxNnB4OyBmb250LXdlaWdodDogNzAwOyBjb2xvcjogIzExMTgyNzsgZmxleDogMTsgfVxyXG59XHJcblxyXG4uY291bnQtdGFnIHtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAkbmF2eSwgJGJyYW5kKTtcclxuICBjb2xvcjogI2ZmZjsgZm9udC1zaXplOiAxMnB4OyBmb250LXdlaWdodDogNzAwO1xyXG4gIHBhZGRpbmc6IDJweCAxMHB4OyBib3JkZXItcmFkaXVzOiA5OTlweDtcclxufVxyXG5cclxuLnBjdC1iYWRnZSB7XHJcbiAgYmFja2dyb3VuZDogcmdiYSgyMSwgMTAxLCAxOTIsIC4xKTsgY29sb3I6ICRicmFuZDtcclxuICBmb250LXNpemU6IDE0cHg7IGZvbnQtd2VpZ2h0OiA4MDA7IHBhZGRpbmc6IDNweCAxMnB4OyBib3JkZXItcmFkaXVzOiA5OTlweDtcclxufVxyXG5cclxuLy8gw6LClMKAw6LClMKAw6LClMKAIFByb2dyZXNzIGNhcmQgw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAXHJcbi5wcm9nLXRyYWNrIHtcclxuICBoZWlnaHQ6IDEwcHg7IGJhY2tncm91bmQ6ICNmM2Y0ZjY7IGJvcmRlci1yYWRpdXM6IDk5cHg7IG92ZXJmbG93OiBoaWRkZW47IG1hcmdpbi1ib3R0b206IDE0cHg7XHJcbiAgLnByb2ctZmlsbCB7XHJcbiAgICBoZWlnaHQ6IDEwMCU7IGJvcmRlci1yYWRpdXM6IDk5cHg7IHRyYW5zaXRpb246IHdpZHRoIC44cyBjdWJpYy1iZXppZXIoLjQsMCwuMiwxKTtcclxuICAgICYucGYtd2FybiAgICB7IGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgI2Y1OWUwYiwgI2Q5NzcwNik7IH1cclxuICAgICYucGYtYWNjZW50ICB7IGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgIzhiNWNmNiwgIzdjM2FlZCk7IH1cclxuICAgICYucGYtcHJpbWFyeSB7IGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCg5MGRlZywgIzEwYjk4MSwgIzA1OTY2OSk7IH1cclxuICB9XHJcbn1cclxuXHJcbi5wcm9nLXJvdyB7IGRpc3BsYXk6IGZsZXg7IGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjsgfVxyXG4ucHJvZy1jb2wgeyBkaXNwbGF5OiBmbGV4OyBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xyXG4gICYucmlnaHQgeyBhbGlnbi1pdGVtczogZmxleC1lbmQ7IH1cclxuICAucHJvZy1sYmwgeyBmb250LXNpemU6IDEycHg7IGNvbG9yOiAjOWNhM2FmOyB9XHJcbiAgLnByb2ctdmFsIHsgZm9udC1zaXplOiAxOHB4OyBmb250LXdlaWdodDogODAwO1xyXG4gICAgJi5jb2xsZWN0ZWQgeyBjb2xvcjogIzEwYjk4MTsgfVxyXG4gICAgJi5yZW1haW5pbmcgeyBjb2xvcjogIzZiNzI4MDsgfVxyXG4gIH1cclxufVxyXG5cclxuLmdvYWwtcmVhY2hlZCB7XHJcbiAgdGV4dC1hbGlnbjogY2VudGVyOyBtYXJnaW4tdG9wOiAxMnB4O1xyXG4gIGJhY2tncm91bmQ6ICNkY2ZjZTc7IGNvbG9yOiAjMTY2NTM0OyBwYWRkaW5nOiAxMHB4OyBib3JkZXItcmFkaXVzOiAxMHB4O1xyXG4gIGZvbnQtc2l6ZTogMTRweDsgZm9udC13ZWlnaHQ6IDYwMDtcclxufVxyXG5cclxuLy8gw6LClMKAw6LClMKAw6LClMKAIEluZm8gZ3JpZCDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoBcclxuLmluZm8tZ3JpZCB7XHJcbiAgZGlzcGxheTogZ3JpZDsgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiByZXBlYXQoYXV0by1maWxsLCBtaW5tYXgoMTgwcHgsIDFmcikpOyBnYXA6IDEycHg7XHJcbn1cclxuXHJcbi5pZy1pdGVtIHtcclxuICBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDEycHg7XHJcbiAgYmFja2dyb3VuZDogI2Y5ZmFmYjsgYm9yZGVyLXJhZGl1czogMTJweDsgcGFkZGluZzogMTJweDtcclxuXHJcbiAgLmlnLWljb24ge1xyXG4gICAgd2lkdGg6IDM2cHg7IGhlaWdodDogMzZweDsgYm9yZGVyLXJhZGl1czogMTBweDtcclxuICAgIGJhY2tncm91bmQ6IHJnYmEoMjEsIDEwMSwgMTkyLCAuMSk7IGRpc3BsYXk6IGZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGp1c3RpZnktY29udGVudDogY2VudGVyOyBmbGV4LXNocmluazogMDtcclxuICAgIG1hdC1pY29uIHsgY29sb3I6ICRicmFuZDsgZm9udC1zaXplOiAxOHB4OyB3aWR0aDogMThweDsgaGVpZ2h0OiAxOHB4OyB9XHJcbiAgfVxyXG4gIC5pZy1sYmwgeyBkaXNwbGF5OiBibG9jazsgZm9udC1zaXplOiAxMXB4OyBjb2xvcjogIzljYTNhZjsgfVxyXG4gIC5pZy12YWwgeyBkaXNwbGF5OiBibG9jazsgZm9udC1zaXplOiAxNHB4OyBmb250LXdlaWdodDogNzAwOyBjb2xvcjogIzExMTgyNzsgbWFyZ2luLXRvcDogMnB4OyB9XHJcbn1cclxuXHJcbi8vIMOiwpTCgMOiwpTCgMOiwpTCgCBSdWxlcyDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoBcclxuLnJ1bGVzLWxpc3QgeyBkaXNwbGF5OiBmbGV4OyBmbGV4LWRpcmVjdGlvbjogY29sdW1uOyBnYXA6IDA7IH1cclxuXHJcbi5ydWxlLXJvdyB7XHJcbiAgZGlzcGxheTogZmxleDsgYWxpZ24taXRlbXM6IGZsZXgtc3RhcnQ7IGdhcDogMTRweDtcclxuICBwYWRkaW5nOiAxNHB4IDA7IGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjZjNmNGY2O1xyXG4gICY6bGFzdC1jaGlsZCB7IGJvcmRlci1ib3R0b206IG5vbmU7IH1cclxuXHJcbiAgLnJ1bGUtbnVtIHtcclxuICAgIHdpZHRoOiAyOHB4OyBoZWlnaHQ6IDI4cHg7IGJvcmRlci1yYWRpdXM6IDhweDsgZmxleC1zaHJpbms6IDA7XHJcbiAgICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAkbmF2eSwgJGJyYW5kKTtcclxuICAgIGNvbG9yOiAjZmZmOyBmb250LXNpemU6IDEycHg7IGZvbnQtd2VpZ2h0OiA4MDA7XHJcbiAgICBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjsgbWFyZ2luLXRvcDogMnB4O1xyXG4gIH1cclxuICAucnVsZS1ib2R5IHsgZmxleDogMTtcclxuICAgIHN0cm9uZyB7IGZvbnQtc2l6ZTogMTRweDsgY29sb3I6ICMxMTE4Mjc7IH1cclxuICAgIHAgeyBtYXJnaW46IDRweCAwIDA7IGZvbnQtc2l6ZTogMTNweDsgY29sb3I6ICM2YjcyODA7IGxpbmUtaGVpZ2h0OiAxLjU7IH1cclxuICB9XHJcbiAgLnJ1bGUtdGFnIHsgZm9udC1zaXplOiAxMHB4OyBmb250LXdlaWdodDogNzAwOyBwYWRkaW5nOiAycHggOHB4OyBib3JkZXItcmFkaXVzOiA5OTlweDtcclxuICAgICYuZGVmYXVsdCB7IGJhY2tncm91bmQ6ICNlZGU5ZmU7IGNvbG9yOiAjNWIyMWI2OyB9XHJcbiAgfVxyXG59XHJcblxyXG4vLyDDosKUwoDDosKUwoDDosKUwoAgTWVtYmVyc2hpcCBnYXVnZSDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoDDosKUwoBcclxuLmdhdWdlLWNhcmQgeyB0ZXh0LWFsaWduOiBjZW50ZXI7IH1cclxuXHJcbi5nYXVnZS1yaW5nIHtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7IHdpZHRoOiAxNjBweDsgbWFyZ2luOiAwIGF1dG8gMjBweDtcclxuXHJcbiAgLnJpbmctc3ZnIHsgd2lkdGg6IDEwMCU7IHRyYW5zZm9ybTogcm90YXRlKC05MGRlZyk7IH1cclxuXHJcbiAgLnJpbmctYmcgIHsgZmlsbDogbm9uZTsgc3Ryb2tlOiAjZjNmNGY2OyBzdHJva2Utd2lkdGg6IDg7IH1cclxuICAucmluZy1maWxsIHtcclxuICAgIGZpbGw6IG5vbmU7IHN0cm9rZS13aWR0aDogODsgc3Ryb2tlLWxpbmVjYXA6IHJvdW5kO1xyXG4gICAgc3Ryb2tlLWRhc2hhcnJheTogMjUxLjI7IC8vIDLDj8KAIMODwpcgNDBcclxuICAgIHRyYW5zaXRpb246IHN0cm9rZS1kYXNob2Zmc2V0IC45cyBjdWJpYy1iZXppZXIoLjQsMCwuMiwxKTtcclxuICB9XHJcblxyXG4gIC8vIFJpbmcgY29sb3VyIHBlciBiYW5uZXIgdHlwZVxyXG4gIC5yYy1iYW5uZXItaW52ZXN0bWVudCB7IHN0cm9rZTogIzE5NzZkMjsgfVxyXG4gIC5yYy1iYW5uZXItcHJvcGVydHkgICB7IHN0cm9rZTogIzM4OGUzYzsgfVxyXG4gIC5yYy1iYW5uZXItZmFtaWx5ICAgICB7IHN0cm9rZTogI2Y1N2MwMDsgfVxyXG4gIC5yYy1iYW5uZXItYnVyaWFsICAgICB7IHN0cm9rZTogIzc5NTU0ODsgfVxyXG4gIC5yYy1iYW5uZXItcm90YXRpb25hbCB7IHN0cm9rZTogIzhlMjRhYTsgfVxyXG4gIC5yYy1iYW5uZXItZGVmYXVsdCAgICB7IHN0cm9rZTogJGJyYW5kOyB9XHJcblxyXG4gIC5nYXVnZS1sYWJlbCB7XHJcbiAgICBwb3NpdGlvbjogYWJzb2x1dGU7IGluc2V0OiAwOyBkaXNwbGF5OiBmbGV4OyBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xyXG4gICAgYWxpZ24taXRlbXM6IGNlbnRlcjsganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgICAuZ2wtbnVtIHsgZm9udC1zaXplOiAzMnB4OyBmb250LXdlaWdodDogODAwOyBjb2xvcjogIzExMTgyNzsgbGluZS1oZWlnaHQ6IDE7IH1cclxuICAgIC5nbC1kZW4geyBmb250LXNpemU6IDE0cHg7IGNvbG9yOiAjOWNhM2FmOyB9XHJcbiAgICAuZ2wtc3ViIHsgZm9udC1zaXplOiAxMXB4OyBjb2xvcjogIzljYTNhZjsgdGV4dC10cmFuc2Zvcm06IHVwcGVyY2FzZTsgbGV0dGVyLXNwYWNpbmc6IC42cHg7IH1cclxuICB9XHJcbn1cclxuXHJcbi5nYXVnZS1tZXRhIHtcclxuICBkaXNwbGF5OiBmbGV4OyBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjsgZ2FwOiAzMnB4O1xyXG4gIC5nbS1pdGVtIHsgZGlzcGxheTogZmxleDsgZmxleC1kaXJlY3Rpb246IGNvbHVtbjsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZ2FwOiAycHg7IH1cclxuICAuZ20tbnVtIHsgZm9udC1zaXplOiAyMnB4OyBmb250LXdlaWdodDogODAwOyB9XHJcbiAgLmdtLWxibCB7IGZvbnQtc2l6ZTogMTFweDsgY29sb3I6ICM5Y2EzYWY7IHRleHQtdHJhbnNmb3JtOiB1cHBlcmNhc2U7IGxldHRlci1zcGFjaW5nOiAuNXB4OyB9XHJcbiAgLmF2YWlsYWJsZSAuZ20tbnVtIHsgY29sb3I6ICMxMGI5ODE7IH1cclxuICAuYWRtaW5zICAgIC5nbS1udW0geyBjb2xvcjogJGJyYW5kOyB9XHJcbn1cclxuXHJcbi8vIMOiwpTCgMOiwpTCgMOiwpTCgCBNZW1iZXJzIMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgFxyXG4ubWVtYmVyLWxpc3QgeyBkaXNwbGF5OiBmbGV4OyBmbGV4LWRpcmVjdGlvbjogY29sdW1uOyBnYXA6IDA7IH1cclxuXHJcbi5tZW1iZXItcm93IHtcclxuICBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDEycHg7XHJcbiAgcGFkZGluZzogMTBweCAwOyBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2Y5ZmFmYjtcclxuICAmOmxhc3QtY2hpbGQgeyBib3JkZXItYm90dG9tOiBub25lOyB9XHJcbn1cclxuXHJcbi5tZW1iZXItYXZhdGFyIHtcclxuICB3aWR0aDogNDBweDsgaGVpZ2h0OiA0MHB4OyBib3JkZXItcmFkaXVzOiAxMnB4OyBmbGV4LXNocmluazogMDtcclxuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjZTVlN2ViLCAjZDFkNWRiKTtcclxuICBjb2xvcjogIzM3NDE1MTsgZm9udC1zaXplOiAxNHB4OyBmb250LXdlaWdodDogNzAwO1xyXG4gIGRpc3BsYXk6IGZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGp1c3RpZnktY29udGVudDogY2VudGVyO1xyXG5cclxuICAmLmFkbWluLWF2IHtcclxuICAgIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsIHJnYmEoMjEsIDEwMSwgMTkyLCAuMTUpLCByZ2JhKDUsIDE1MCwgMTA1LCAuMikpO1xyXG4gICAgY29sb3I6ICRicmFuZDtcclxuICB9XHJcbn1cclxuXHJcbi5tZW1iZXItaW5mbyB7IGZsZXg6IDE7IG1pbi13aWR0aDogMDtcclxuICAubS1uYW1lIHsgZGlzcGxheTogYmxvY2s7IGZvbnQtc2l6ZTogMTRweDsgZm9udC13ZWlnaHQ6IDYwMDsgY29sb3I6ICMxMTE4Mjc7IHdoaXRlLXNwYWNlOiBub3dyYXA7IG92ZXJmbG93OiBoaWRkZW47IHRleHQtb3ZlcmZsb3c6IGVsbGlwc2lzOyB9XHJcbiAgLm0tZW1haWwsIC5tLW1ldGEgeyBkaXNwbGF5OiBibG9jazsgZm9udC1zaXplOiAxMnB4OyBjb2xvcjogIzljYTNhZjsgfVxyXG59XHJcblxyXG4ubS1yb2xlLXRhZyB7XHJcbiAgZm9udC1zaXplOiAxMHB4OyBmb250LXdlaWdodDogNzAwOyBwYWRkaW5nOiAzcHggOXB4OyBib3JkZXItcmFkaXVzOiA5OTlweDtcclxuICBiYWNrZ3JvdW5kOiByZ2JhKDIxLCAxMDEsIDE5MiwgLjEpOyBjb2xvcjogJGJyYW5kOyBmbGV4LXNocmluazogMDtcclxufVxyXG5cclxuLm0tc3RhdHVzIHtcclxuICBmb250LXNpemU6IDEwcHg7IGZvbnQtd2VpZ2h0OiA3MDA7IHBhZGRpbmc6IDNweCA5cHg7IGJvcmRlci1yYWRpdXM6IDk5OXB4OyBmbGV4LXNocmluazogMDtcclxuICAmLm1zLWFjdGl2ZSAgIHsgYmFja2dyb3VuZDogI2RjZmNlNzsgY29sb3I6ICMxNjY1MzQ7IH1cclxuICAmLm1zLWluYWN0aXZlIHsgYmFja2dyb3VuZDogI2ZlZjljMzsgY29sb3I6ICM4NTRkMGU7IH1cclxuICAmLm1zLXBlbmRpbmcgIHsgYmFja2dyb3VuZDogI2VkZTlmZTsgY29sb3I6ICM1YjIxYjY7IH1cclxufVxyXG5cclxuLy8gw6LClMKAw6LClMKAw6LClMKAIExvYWRpbmcgc2tlbGV0b24gw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAw6LClMKAXHJcbi5zay1wdWxzZSB7IGFuaW1hdGlvbjogcHVsc2UgMS41cyBlYXNlLWluLW91dCBpbmZpbml0ZTsgfVxyXG4uc2tlbGV0b24taGVybyB7IGhlaWdodDogMzQwcHg7IGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICNlNWU3ZWIsICNkMWQ1ZGIpOyBtYXJnaW4tYm90dG9tOiAyOHB4OyB9XHJcbi5za2VsZXRvbi1ib2R5IHsgZGlzcGxheTogZ3JpZDsgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnIgMzYwcHg7IGdhcDogMjRweDsgbWF4LXdpZHRoOiAxMjgwcHg7IG1hcmdpbjogMCBhdXRvOyBwYWRkaW5nOiAwIDMycHg7IH1cclxuLnNrLWNhcmQge1xyXG4gIGJhY2tncm91bmQ6ICNmZmY7IGJvcmRlci1yYWRpdXM6ICRyYWRpdXM7IHBhZGRpbmc6IDI0cHg7XHJcbiAgYm94LXNoYWRvdzogMCAycHggOHB4IHJnYmEoMCwwLDAsLjA2KTtcclxuICBkaXNwbGF5OiBmbGV4OyBmbGV4LWRpcmVjdGlvbjogY29sdW1uOyBnYXA6IDEycHg7XHJcbn1cclxuLnNrLWxpbmUgeyBib3JkZXItcmFkaXVzOiA2cHg7IGJhY2tncm91bmQ6ICNmM2Y0ZjY7XHJcbiAgJi5zay1oIHsgaGVpZ2h0OiAxOHB4OyB3aWR0aDogNTAlOyB9XHJcbiAgJi5zay1tIHsgaGVpZ2h0OiAxNHB4OyB3aWR0aDogODUlOyB9XHJcbiAgJi5zay1zIHsgaGVpZ2h0OiAxNHB4OyB3aWR0aDogNjUlOyB9XHJcbn1cclxuXHJcbi8vIMOiwpTCgMOiwpTCgMOiwpTCgCBSZXNwb25zaXZlIMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgMOiwpTCgFxyXG5AbWVkaWEgKG1heC13aWR0aDogMTAyNHB4KSB7XHJcbiAgLmRldGFpbC1ib2R5IHsgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnI7IH1cclxuICAuY29sLXNpZGUgeyBkaXNwbGF5OiBncmlkOyBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IHJlcGVhdChhdXRvLWZpbGwsIG1pbm1heCgzMDBweCwgMWZyKSk7IH1cclxuICAuc2tlbGV0b24tYm9keSB7IGdyaWQtdGVtcGxhdGUtY29sdW1uczogMWZyOyB9XHJcbn1cclxuXHJcbkBtZWRpYSAobWF4LXdpZHRoOiA2NDBweCkge1xyXG4gIC5kZXRhaWwtaGVybyAuaGVyby1pbm5lciB7IHBhZGRpbmc6IDIwcHggMTZweCAwOyB9XHJcbiAgLmRldGFpbC1ib2R5IHsgcGFkZGluZzogMjBweCAxNnB4IDQwcHg7IH1cclxuICAuaGVyby1tYWluIHsgZmxleC1kaXJlY3Rpb246IGNvbHVtbjsgfVxyXG4gIC5oZXJvLWFjdGlvbnMgeyBhbGlnbi1pdGVtczogZmxleC1zdGFydDsgfVxyXG4gIC5oZXJvLXJpYmJvbiB7IGZsZXgtd3JhcDogd3JhcDsgYm9yZGVyLXJhZGl1czogMTJweCAxMnB4IDAgMDsgfVxyXG4gIC5yaWJib24tc3RhdCB7IGZsZXg6IG5vbmU7IHdpZHRoOiA1MCU7IGJvcmRlci1ib3R0b206IDFweCBzb2xpZCByZ2JhKDI1NSwyNTUsMjU1LC4xKTsgfVxyXG4gIC5yaWJib24tZGl2aWRlciB7IGRpc3BsYXk6IG5vbmU7IH1cclxuICAuaW5mby1ncmlkIHsgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnIgMWZyOyB9XHJcbiAgLmNvbC1zaWRlIHsgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnI7IH1cclxufVxyXG5cclxuXG4ua3ljLW5vdGUgeyBtYXJnaW46IDhweCAwIDA7IGZvbnQtc2l6ZTogMC44NXJlbTsgY29sb3I6ICM2NDc0OGI7IH1cbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
  }));
}
_staticBlock();

/***/ })

}]);
//# sourceMappingURL=src_app_components_stokvel-detail_stokvel-detail_component_ts.js.map