"use strict";
(self["webpackChunkikage_ui"] = self["webpackChunkikage_ui"] || []).push([["src_app_pages_profile_profile_component_ts"],{

/***/ 2683:
/*!****************************************************!*\
  !*** ./src/app/pages/profile/profile.component.ts ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProfileComponent: () => (/* binding */ ProfileComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var _material_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../material.module */ 9439);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs/operators */ 1318);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs/operators */ 271);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs/operators */ 6647);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs */ 9452);
/* harmony import */ var _components_kyc_banner_kyc_banner_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../components/kyc-banner/kyc-banner.component */ 5647);
/* harmony import */ var _components_phone_settings_phone_settings_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../components/phone-settings/phone-settings.component */ 7171);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _services_user_user_service_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../services/user/user-service.service */ 2915);
/* harmony import */ var _services_stokvel_stokvel_service__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../services/stokvel/stokvel.service */ 7093);
/* harmony import */ var _services_stokvel_transaction_service__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../services/stokvel/transaction.service */ 6881);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/router */ 5422);
/* harmony import */ var _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/material/snack-bar */ 3347);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/material/icon */ 3840);
/* harmony import */ var _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/material/progress-spinner */ 1134);
/* harmony import */ var _angular_material_tabs__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/material/tabs */ 8223);
var _staticBlock;


















function ProfileComponent_div_0_img_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](0, "img", 30);
  }
  if (rf & 2) {
    const user_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("src", user_r2.picture, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵsanitizeUrl"])("alt", user_r2.name);
  }
}
function ProfileComponent_div_0_div_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const user_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().ngIf;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx_r2.getInitials(user_r2.name));
  }
}
function ProfileComponent_div_0_div_36_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 35)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2, "groups");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4, "You haven't joined any stokvels yet.");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function ProfileComponent_div_0_div_36_div_1_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r4);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r2.navigateTo("/stokvels"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6, "Browse Stokvels");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
}
function ProfileComponent_div_0_div_36_div_2_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function ProfileComponent_div_0_div_36_div_2_div_1_Template_div_click_0_listener() {
      const s_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r5).$implicit;
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r2.navigateTo("/stokvels/" + s_r6.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 39)(2, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3, "savings");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "div", 41)(11, "span")(12, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](13, "group");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "span")(16, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](17, "payments");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](19, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](20, "div", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const s_r6 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵclassProp"]("admin", s_r6.isOwner || s_r6.currentUserRole === "ADMIN");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", s_r6.isOwner || s_r6.currentUserRole === "ADMIN" ? "Admin" : "Member", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](s_r6.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](s_r6.description);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate2"](" ", s_r6.totalMembers ?? s_r6.memberCount + s_r6.adminCount, "/", s_r6.maxMembers);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" R", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](19, 10, s_r6.monthlyContribution), "/mo");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngClass", "st-" + (s_r6.status == null ? null : s_r6.status.toLowerCase()));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](s_r6.status);
  }
}
function ProfileComponent_div_0_div_36_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, ProfileComponent_div_0_div_36_div_2_div_1_Template, 22, 12, "div", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const stokvels_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", stokvels_r7);
  }
}
function ProfileComponent_div_0_div_36_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, ProfileComponent_div_0_div_36_div_1_Template, 7, 0, "div", 33)(2, ProfileComponent_div_0_div_36_div_2_Template, 2, 1, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const stokvels_r7 = ctx.ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", stokvels_r7.length === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", stokvels_r7.length > 0);
  }
}
function ProfileComponent_div_0_div_39_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 35)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2, "receipt_long");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4, "No transactions yet. Make a deposit or contribute to a stokvel.");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function ProfileComponent_div_0_div_39_div_1_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r9);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r2.navigateTo("/wallet"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6, "Go to Wallet");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
}
function ProfileComponent_div_0_div_39_div_2_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 47)(1, "div", 48)(2, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "div", 49)(5, "span", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "span", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](9, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](10, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](12, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](13, "span", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const tx_r10 = ctx.$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵstyleProp"]("color", ctx_r2.getTxColor(tx_r10.type));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](ctx_r2.getTxIcon(tx_r10.type));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](tx_r10.description || tx_r10.reference);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind2"](9, 11, tx_r10.createdAt, "medium"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵstyleProp"]("color", ctx_r2.getTxColor(tx_r10.type));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate2"](" ", tx_r10.type === "CREDIT" ? "+" : "-", "R", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind2"](12, 14, tx_r10.amount, "1.2-2"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngClass", "s-" + (tx_r10.status == null ? null : tx_r10.status.toLowerCase()));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](tx_r10.status);
  }
}
function ProfileComponent_div_0_div_39_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, ProfileComponent_div_0_div_39_div_2_div_1_Template, 15, 17, "div", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const txs_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngForOf", txs_r11);
  }
}
function ProfileComponent_div_0_div_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, ProfileComponent_div_0_div_39_div_1_Template, 7, 0, "div", 33)(2, ProfileComponent_div_0_div_39_div_2_Template, 2, 1, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "button", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function ProfileComponent_div_0_div_39_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r8);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r2.navigateTo("/wallet"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5, "open_in_new");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6, " Full Wallet View ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const txs_r11 = ctx.ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", txs_r11.length === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", txs_r11.length > 0);
  }
}
function ProfileComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "app-kyc-banner");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](3, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "div", 5)(5, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](6, ProfileComponent_div_0_img_6_Template, 1, 2, "img", 7)(7, ProfileComponent_div_0_div_7_Template, 2, 1, "div", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "div", 9)(9, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](11, "p", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](13, "div", 11)(14, "span", 12)(15, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](16, "verified_user");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](17, " Auth0 Account");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](18, "span", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function ProfileComponent_div_0_Template_span_click_18_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r1);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r2.navigateTo("/wallet"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](19, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](20, "account_balance_wallet");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](22, "async");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](23, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](24, "div", 14)(25, "button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function ProfileComponent_div_0_Template_button_click_25_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r1);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r2.navigateTo("/wallet"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](26, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](27, "account_balance_wallet");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](28, " My Wallet ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](29, "button", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function ProfileComponent_div_0_Template_button_click_29_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r1);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r2.navigateTo("/dashboard"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](30, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](31, "dashboard");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](32, " Dashboard ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](33, "div", 17)(34, "mat-tab-group", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtwoWayListener"]("selectedIndexChange", function ProfileComponent_div_0_Template_mat_tab_group_selectedIndexChange_34_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r1);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtwoWayBindingSet"](ctx_r2.activeTab, $event) || (ctx_r2.activeTab = $event);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"]($event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](35, "mat-tab", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](36, ProfileComponent_div_0_div_36_Template, 3, 2, "div", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](37, "async");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](38, "mat-tab", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](39, ProfileComponent_div_0_div_39_Template, 7, 2, "div", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](40, "async");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](41, "mat-tab", 22)(42, "div", 23)(43, "div", 24)(44, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](45, "person");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](46, "div")(47, "span", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](48, "Display Name");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](49, "span", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](50);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](51, "div", 24)(52, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](53, "email");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](54, "div")(55, "span", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](56, "Email");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](57, "span", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](58);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](59, "app-phone-settings");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](60, "div", 24)(61, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](62, "fingerprint");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](63, "div")(64, "span", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](65, "User ID");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](66, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](67);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](68, "div", 28)(69, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](70, "info_outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](71, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](72, "Name and email are managed by Auth0. Your mobile number is confirmed with an SMS code.");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](73, "div", 29)(74, "button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function ProfileComponent_div_0_Template_button_click_74_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r1);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r2.navigateTo("/contact-us"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](75, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](76, "help_outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](77, " Contact Support ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](78, "button", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function ProfileComponent_div_0_Template_button_click_78_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r1);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r2.navigateTo("/kyc"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](79, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](80, "verified_user");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](81, " KYC Verification ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()()()()()();
  }
  if (rf & 2) {
    const user_r2 = ctx.ngIf;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", user_r2.picture);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !user_r2.picture);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](user_r2.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](user_r2.email);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" Balance: R", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind2"](23, 13, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](22, 11, ctx_r2.walletBalance$), "1.2-2"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtwoWayProperty"]("selectedIndex", ctx_r2.activeTab);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](37, 16, ctx_r2.userStokvels$));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](40, 18, ctx_r2.recentTransactions$));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](user_r2.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](user_r2.email);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](user_r2.id);
  }
}
function ProfileComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "mat-spinner", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3, "Loading your profile\u2026");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
}
class ProfileComponent {
  constructor(userService, stokvelService, txService, router, snack) {
    this.userService = userService;
    this.stokvelService = stokvelService;
    this.txService = txService;
    this.router = router;
    this.snack = snack;
    this.activeTab = 0;
    this.user$ = this.userService.user$;
    this.userStokvels$ = this.user$.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_6__.switchMap)(user => user?.id ? this.stokvelService.getUserStokvels(user.id).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.of)([]))) : (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.of)([])));
    this.recentTransactions$ = this.txService.getRecentTransactions(10).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.of)([])));
    this.walletBalance$ = this.txService.getBalance().pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_5__.map)(res => res.balance ?? 0), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_4__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.of)(0)));
  }
  getInitials(name) {
    if (!name) return '?';
    return name.split(' ').slice(0, 2).map(w => w[0]).join('').toUpperCase();
  }
  getTxIcon(type) {
    return type === 'CREDIT' ? 'add_circle' : 'remove_circle';
  }
  getTxColor(type) {
    return type === 'CREDIT' ? '#10b981' : '#ef4444';
  }
  navigateTo(path) {
    this.router.navigate([path]);
  }
  static #_ = _staticBlock = () => (this.ɵfac = function ProfileComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || ProfileComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_services_user_user_service_service__WEBPACK_IMPORTED_MODULE_12__.UserService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_services_stokvel_stokvel_service__WEBPACK_IMPORTED_MODULE_13__.StokvelService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_services_stokvel_transaction_service__WEBPACK_IMPORTED_MODULE_14__.TransactionService), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_15__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_16__.MatSnackBar));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({
    type: ProfileComponent,
    selectors: [["app-profile"]],
    decls: 4,
    vars: 6,
    consts: [["class", "profile-page", 4, "ngIf"], ["class", "profile-loading", 4, "ngIf"], [1, "profile-page"], [1, "profile-hero"], [1, "hero-bg"], [1, "hero-content"], [1, "avatar-wrap"], ["class", "avatar-img", 3, "src", "alt", 4, "ngIf"], ["class", "avatar-initials", 4, "ngIf"], [1, "hero-text"], [1, "hero-email"], [1, "hero-badges"], [1, "badge"], [1, "badge", "wallet-badge", 3, "click"], [1, "hero-actions"], [1, "btn-action", 3, "click"], [1, "btn-action", "secondary", 3, "click"], [1, "profile-body"], [1, "profile-tabs", 3, "selectedIndexChange", "selectedIndex"], ["label", "My Stokvels"], ["class", "tab-content", 4, "ngIf"], ["label", "Transaction History"], ["label", "Account Info"], [1, "tab-content", "account-info"], [1, "info-card"], [1, "info-label"], [1, "info-value"], [1, "info-value", "id-mono"], [1, "account-note"], [1, "account-actions"], [1, "avatar-img", 3, "src", "alt"], [1, "avatar-initials"], [1, "tab-content"], ["class", "empty-state", 4, "ngIf"], ["class", "stokvel-grid", 4, "ngIf"], [1, "empty-state"], [1, "stokvel-grid"], ["class", "stokvel-card", 3, "click", 4, "ngFor", "ngForOf"], [1, "stokvel-card", 3, "click"], [1, "sc-header"], [1, "role-tag"], [1, "sc-stats"], [1, "sc-status", 3, "ngClass"], ["class", "tx-list", 4, "ngIf"], [1, "btn-action", "mt-16", 3, "click"], [1, "tx-list"], ["class", "tx-row", 4, "ngFor", "ngForOf"], [1, "tx-row"], [1, "tx-icon"], [1, "tx-info"], [1, "tx-desc"], [1, "tx-date"], [1, "tx-amount"], [1, "tx-status", 3, "ngClass"], [1, "profile-loading"], ["diameter", "48"]],
    template: function ProfileComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](0, ProfileComponent_div_0_Template, 82, 20, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](1, "async");
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](2, ProfileComponent_div_2_Template, 4, 0, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipe"](3, "async");
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](1, 2, ctx.user$));
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵpipeBind1"](3, 4, ctx.user$));
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgIf, _angular_router__WEBPACK_IMPORTED_MODULE_1__.RouterModule, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.ReactiveFormsModule, _material_module__WEBPACK_IMPORTED_MODULE_3__.MaterialModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_17__.MatIcon, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_18__.MatProgressSpinner, _angular_material_tabs__WEBPACK_IMPORTED_MODULE_19__.MatTab, _angular_material_tabs__WEBPACK_IMPORTED_MODULE_19__.MatTabGroup, _components_kyc_banner_kyc_banner_component__WEBPACK_IMPORTED_MODULE_8__.KycBannerComponent, _components_phone_settings_phone_settings_component__WEBPACK_IMPORTED_MODULE_9__.PhoneSettingsComponent, _angular_common__WEBPACK_IMPORTED_MODULE_0__.AsyncPipe, _angular_common__WEBPACK_IMPORTED_MODULE_0__.DecimalPipe, _angular_common__WEBPACK_IMPORTED_MODULE_0__.DatePipe],
    styles: ["@charset \"UTF-8\";\n.profile-page[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  background: #f0f4f8;\n}\n\n.profile-hero[_ngcontent-%COMP%] {\n  position: relative;\n  background: linear-gradient(135deg, #1e3a5f 0%, #2563eb 60%, #7c3aed 100%);\n  padding: 48px 24px 40px;\n  overflow: hidden;\n}\n\n.hero-bg[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  background: radial-gradient(ellipse at 80% 50%, rgba(124, 58, 237, 0.3) 0%, transparent 60%);\n}\n\n.hero-content[_ngcontent-%COMP%] {\n  position: relative;\n  max-width: 900px;\n  margin: 0 auto;\n  display: flex;\n  gap: 24px;\n  align-items: center;\n  flex-wrap: wrap;\n}\n\n.avatar-wrap[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n\n.avatar-img[_ngcontent-%COMP%] {\n  width: 90px;\n  height: 90px;\n  border-radius: 50%;\n  border: 3px solid rgba(255, 255, 255, 0.4);\n  object-fit: cover;\n}\n\n.avatar-initials[_ngcontent-%COMP%] {\n  width: 90px;\n  height: 90px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.2);\n  border: 3px solid rgba(255, 255, 255, 0.4);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  font-size: 2rem;\n  font-weight: 700;\n  color: #fff;\n}\n\n.hero-text[_ngcontent-%COMP%] {\n  flex: 1;\n  color: #fff;\n}\n\n.hero-text[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0 0 4px;\n  font-size: 1.8rem;\n}\n\n.hero-email[_ngcontent-%COMP%] {\n  opacity: 0.8;\n  margin: 0 0 12px;\n}\n\n.hero-badges[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n}\n\n.badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  background: rgba(255, 255, 255, 0.15);\n  border: 1px solid rgba(255, 255, 255, 0.25);\n  padding: 4px 12px;\n  border-radius: 20px;\n  font-size: 0.8rem;\n  color: #fff;\n}\n.badge[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 1rem;\n}\n\n.wallet-badge[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n\n.wallet-badge[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.25);\n}\n\n.hero-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n}\n\n.btn-action[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 10px 20px;\n  border-radius: 8px;\n  background: rgba(255, 255, 255, 0.9);\n  color: #1e3a5f;\n  border: none;\n  cursor: pointer;\n  font-weight: 600;\n  transition: all 0.2s;\n}\n.btn-action[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 1.1rem;\n}\n\n.btn-action[_ngcontent-%COMP%]:hover {\n  background: #fff;\n  transform: translateY(-1px);\n}\n\n.btn-action.secondary[_ngcontent-%COMP%] {\n  background: rgba(255, 255, 255, 0.15);\n  color: #fff;\n  border: 1px solid rgba(255, 255, 255, 0.3);\n}\n\n.btn-action.secondary[_ngcontent-%COMP%]:hover {\n  background: rgba(255, 255, 255, 0.25);\n}\n\n.mt-16[_ngcontent-%COMP%] {\n  margin-top: 16px;\n}\n\n\n\n.profile-body[_ngcontent-%COMP%] {\n  max-width: 900px;\n  margin: 0 auto;\n  padding: 24px 16px;\n}\n\n.profile-tabs[_ngcontent-%COMP%] {\n  background: #fff;\n  border-radius: 12px;\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);\n  overflow: hidden;\n}\n\n.tab-content[_ngcontent-%COMP%] {\n  padding: 24px;\n  min-height: 200px;\n}\n\n\n\n.stokvel-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));\n  gap: 16px;\n}\n\n.stokvel-card[_ngcontent-%COMP%] {\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  padding: 16px;\n  cursor: pointer;\n  transition: all 0.2s;\n}\n\n.stokvel-card[_ngcontent-%COMP%]:hover {\n  border-color: #2563eb;\n  box-shadow: 0 4px 16px rgba(37, 99, 235, 0.1);\n  transform: translateY(-2px);\n}\n\n.sc-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin-bottom: 8px;\n}\n\n.sc-header[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #2563eb;\n}\n\n.role-tag[_ngcontent-%COMP%] {\n  padding: 2px 10px;\n  border-radius: 12px;\n  font-size: 0.75rem;\n  font-weight: 600;\n  background: #dbeafe;\n  color: #1d4ed8;\n}\n\n.role-tag.admin[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #92400e;\n}\n\n.stokvel-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 4px;\n  font-size: 1rem;\n  color: #1e293b;\n}\n\n.stokvel-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 0.85rem;\n  color: #64748b;\n  margin: 0 0 10px;\n  display: -webkit-box;\n  -webkit-line-clamp: 2;\n  -webkit-box-orient: vertical;\n  overflow: hidden;\n}\n\n.sc-stats[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  font-size: 0.8rem;\n  color: #64748b;\n}\n\n.sc-stats[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n}\n.sc-stats[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 0.9rem;\n}\n\n.sc-status[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 600;\n  padding: 2px 8px;\n  border-radius: 8px;\n  background: #d1fae5;\n  color: #065f46;\n  margin-top: 8px;\n  display: inline-block;\n}\n\n.sc-status.st-pending[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #92400e;\n}\n\n.sc-status.st-closed[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #991b1b;\n}\n\n\n\n.tx-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.tx-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px;\n  border-radius: 10px;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n}\n\n.tx-icon[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n}\n\n.tx-info[_ngcontent-%COMP%] {\n  flex: 1;\n}\n\n.tx-desc[_ngcontent-%COMP%] {\n  display: block;\n  font-weight: 500;\n  font-size: 0.9rem;\n}\n\n.tx-date[_ngcontent-%COMP%] {\n  font-size: 0.78rem;\n  color: #94a3b8;\n}\n\n.tx-amount[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 1rem;\n  white-space: nowrap;\n}\n\n.tx-status[_ngcontent-%COMP%] {\n  font-size: 0.72rem;\n  padding: 2px 8px;\n  border-radius: 8px;\n  background: #d1fae5;\n  color: #065f46;\n}\n\n.tx-status.s-pending[_ngcontent-%COMP%] {\n  background: #fef3c7;\n  color: #92400e;\n}\n\n.tx-status.s-failed[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #991b1b;\n}\n\n\n\n.account-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.info-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  padding: 14px 18px;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n}\n\n.info-card[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #2563eb;\n}\n\n.info-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.78rem;\n  color: #94a3b8;\n}\n\n.info-value[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #1e293b;\n}\n\n.id-mono[_ngcontent-%COMP%] {\n  font-family: monospace;\n  font-size: 0.82rem;\n}\n\n.account-note[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  align-items: flex-start;\n  padding: 12px;\n  background: #eff6ff;\n  border-radius: 10px;\n  font-size: 0.85rem;\n  color: #1e40af;\n}\n.account-note[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #2563eb;\n  margin-top: 2px;\n}\n\n.account-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n}\n\n.account-actions[_ngcontent-%COMP%]   .btn-action[_ngcontent-%COMP%] {\n  background: #2563eb;\n  color: #fff;\n}\n\n.account-actions[_ngcontent-%COMP%]   .btn-action[_ngcontent-%COMP%]:hover {\n  background: #1d4ed8;\n}\n\n\n\n.empty-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 12px;\n  padding: 40px;\n  color: #94a3b8;\n  text-align: center;\n}\n\n.empty-state[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 3rem;\n  color: #cbd5e1;\n}\n\n.empty-state[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n}\n\n.empty-state[_ngcontent-%COMP%]   .btn-action[_ngcontent-%COMP%] {\n  background: #2563eb;\n  color: #fff;\n}\n\n\n\n.profile-loading[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  min-height: 60vh;\n  gap: 16px;\n  color: #64748b;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMvcHJvZmlsZS9wcm9maWxlLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLGdCQUFnQjtBQUFoQjtFQUNFLGlCQUFBO0VBQ0EsbUJBQUE7QUFFRjs7QUFDQTtFQUNFLGtCQUFBO0VBQ0EsMEVBQUE7RUFDQSx1QkFBQTtFQUNBLGdCQUFBO0FBRUY7O0FBQ0E7RUFDRSxrQkFBQTtFQUFvQixRQUFBO0VBQ3BCLDRGQUFBO0FBR0Y7O0FBQUE7RUFDRSxrQkFBQTtFQUNBLGdCQUFBO0VBQ0EsY0FBQTtFQUNBLGFBQUE7RUFDQSxTQUFBO0VBQ0EsbUJBQUE7RUFDQSxlQUFBO0FBR0Y7O0FBQUE7RUFBZSxjQUFBO0FBSWY7O0FBSEE7RUFDRSxXQUFBO0VBQWEsWUFBQTtFQUNiLGtCQUFBO0VBQ0EsMENBQUE7RUFDQSxpQkFBQTtBQU9GOztBQUxBO0VBQ0UsV0FBQTtFQUFhLFlBQUE7RUFDYixrQkFBQTtFQUNBLG9DQUFBO0VBQ0EsMENBQUE7RUFDQSxhQUFBO0VBQWUsbUJBQUE7RUFBcUIsdUJBQUE7RUFDcEMsZUFBQTtFQUFpQixnQkFBQTtFQUFrQixXQUFBO0FBYXJDOztBQVZBO0VBQWEsT0FBQTtFQUFTLFdBQUE7QUFldEI7O0FBZEE7RUFBZ0IsZUFBQTtFQUFpQixpQkFBQTtBQW1CakM7O0FBbEJBO0VBQWMsWUFBQTtFQUFjLGdCQUFBO0FBdUI1Qjs7QUFyQkE7RUFBZSxhQUFBO0VBQWUsU0FBQTtFQUFXLGVBQUE7QUEyQnpDOztBQTFCQTtFQUNFLG9CQUFBO0VBQXNCLG1CQUFBO0VBQXFCLFFBQUE7RUFDM0MscUNBQUE7RUFDQSwyQ0FBQTtFQUNBLGlCQUFBO0VBQW1CLG1CQUFBO0VBQ25CLGlCQUFBO0VBQW1CLFdBQUE7QUFpQ3JCO0FBaENFO0VBQVcsZUFBQTtBQW1DYjs7QUFqQ0E7RUFBZ0IsZUFBQTtBQXFDaEI7O0FBcENBO0VBQXNCLHFDQUFBO0FBd0N0Qjs7QUF0Q0E7RUFBZ0IsYUFBQTtFQUFlLFNBQUE7RUFBVyxlQUFBO0FBNEMxQzs7QUEzQ0E7RUFDRSxvQkFBQTtFQUFzQixtQkFBQTtFQUFxQixRQUFBO0VBQzNDLGtCQUFBO0VBQW9CLGtCQUFBO0VBQ3BCLG9DQUFBO0VBQW1DLGNBQUE7RUFDbkMsWUFBQTtFQUFjLGVBQUE7RUFBaUIsZ0JBQUE7RUFDL0Isb0JBQUE7QUFvREY7QUFuREU7RUFBVyxpQkFBQTtBQXNEYjs7QUFwREE7RUFBb0IsZ0JBQUE7RUFBa0IsMkJBQUE7QUF5RHRDOztBQXhEQTtFQUF3QixxQ0FBQTtFQUFvQyxXQUFBO0VBQWEsMENBQUE7QUE4RHpFOztBQTdEQTtFQUE4QixxQ0FBQTtBQWlFOUI7O0FBaEVBO0VBQVMsZ0JBQUE7QUFvRVQ7O0FBbEVBLGVBQUE7QUFDQTtFQUNFLGdCQUFBO0VBQ0EsY0FBQTtFQUNBLGtCQUFBO0FBcUVGOztBQWxFQTtFQUNFLGdCQUFBO0VBQ0EsbUJBQUE7RUFDQSwwQ0FBQTtFQUNBLGdCQUFBO0FBcUVGOztBQWxFQTtFQUNFLGFBQUE7RUFDQSxpQkFBQTtBQXFFRjs7QUFsRUEsd0JBQUE7QUFDQTtFQUNFLGFBQUE7RUFDQSw0REFBQTtFQUNBLFNBQUE7QUFxRUY7O0FBbkVBO0VBQ0UsbUJBQUE7RUFDQSx5QkFBQTtFQUNBLG1CQUFBO0VBQ0EsYUFBQTtFQUNBLGVBQUE7RUFDQSxvQkFBQTtBQXNFRjs7QUFwRUE7RUFBc0IscUJBQUE7RUFBdUIsNkNBQUE7RUFBNEMsMkJBQUE7QUEwRXpGOztBQXpFQTtFQUFhLGFBQUE7RUFBZSxtQkFBQTtFQUFxQixRQUFBO0VBQVUsa0JBQUE7QUFnRjNEOztBQS9FQTtFQUFzQixjQUFBO0FBbUZ0Qjs7QUFsRkE7RUFBWSxpQkFBQTtFQUFtQixtQkFBQTtFQUFxQixrQkFBQTtFQUFvQixnQkFBQTtFQUN0RSxtQkFBQTtFQUFxQixjQUFBO0FBMEZ2Qjs7QUF6RkE7RUFBa0IsbUJBQUE7RUFBcUIsY0FBQTtBQThGdkM7O0FBN0ZBO0VBQW1CLGVBQUE7RUFBaUIsZUFBQTtFQUFpQixjQUFBO0FBbUdyRDs7QUFsR0E7RUFBa0Isa0JBQUE7RUFBb0IsY0FBQTtFQUFnQixnQkFBQTtFQUFrQixvQkFBQTtFQUN0RSxxQkFBQTtFQUF1Qiw0QkFBQTtFQUE4QixnQkFBQTtBQTJHdkQ7O0FBMUdBO0VBQVksYUFBQTtFQUFlLFNBQUE7RUFBVyxpQkFBQTtFQUFtQixjQUFBO0FBaUh6RDs7QUFoSEE7RUFBaUIsYUFBQTtFQUFlLG1CQUFBO0VBQXFCLFFBQUE7QUFzSHJEO0FBdEgrRDtFQUFXLGlCQUFBO0FBeUgxRTs7QUF4SEE7RUFBYSxrQkFBQTtFQUFvQixnQkFBQTtFQUFrQixnQkFBQTtFQUFrQixrQkFBQTtFQUNuRSxtQkFBQTtFQUFxQixjQUFBO0VBQWdCLGVBQUE7RUFBaUIscUJBQUE7QUFrSXhEOztBQWpJQTtFQUF3QixtQkFBQTtFQUFxQixjQUFBO0FBc0k3Qzs7QUFySUE7RUFBdUIsbUJBQUE7RUFBcUIsY0FBQTtBQTBJNUM7O0FBeElBLDJCQUFBO0FBQ0E7RUFBVyxhQUFBO0VBQWUsc0JBQUE7RUFBd0IsU0FBQTtBQThJbEQ7O0FBN0lBO0VBQ0UsYUFBQTtFQUFlLG1CQUFBO0VBQXFCLFNBQUE7RUFDcEMsYUFBQTtFQUFlLG1CQUFBO0VBQXFCLG1CQUFBO0VBQ3BDLHlCQUFBO0FBb0pGOztBQWxKQTtFQUFvQixpQkFBQTtBQXNKcEI7O0FBckpBO0VBQVcsT0FBQTtBQXlKWDs7QUF4SkE7RUFBVyxjQUFBO0VBQWdCLGdCQUFBO0VBQWtCLGlCQUFBO0FBOEo3Qzs7QUE3SkE7RUFBVyxrQkFBQTtFQUFvQixjQUFBO0FBa0svQjs7QUFqS0E7RUFBYSxnQkFBQTtFQUFrQixlQUFBO0VBQWlCLG1CQUFBO0FBdUtoRDs7QUF0S0E7RUFBYSxrQkFBQTtFQUFvQixnQkFBQTtFQUFrQixrQkFBQTtFQUNqRCxtQkFBQTtFQUFxQixjQUFBO0FBNkt2Qjs7QUE1S0E7RUFBdUIsbUJBQUE7RUFBcUIsY0FBQTtBQWlMNUM7O0FBaExBO0VBQXNCLG1CQUFBO0VBQXFCLGNBQUE7QUFxTDNDOztBQW5MQSx1QkFBQTtBQUNBO0VBQWdCLGFBQUE7RUFBZSxzQkFBQTtFQUF3QixTQUFBO0FBeUx2RDs7QUF4TEE7RUFDRSxhQUFBO0VBQWUsbUJBQUE7RUFBcUIsU0FBQTtFQUNwQyxrQkFBQTtFQUFvQixtQkFBQTtFQUNwQix5QkFBQTtFQUEyQixtQkFBQTtBQStMN0I7O0FBN0xBO0VBQXNCLGNBQUE7QUFpTXRCOztBQWhNQTtFQUFjLGNBQUE7RUFBZ0Isa0JBQUE7RUFBb0IsY0FBQTtBQXNNbEQ7O0FBck1BO0VBQWMsZ0JBQUE7RUFBa0IsY0FBQTtBQTBNaEM7O0FBek1BO0VBQVcsc0JBQUE7RUFBd0Isa0JBQUE7QUE4TW5DOztBQTdNQTtFQUNFLGFBQUE7RUFBZSxTQUFBO0VBQVcsdUJBQUE7RUFDMUIsYUFBQTtFQUFlLG1CQUFBO0VBQXFCLG1CQUFBO0VBQ3BDLGtCQUFBO0VBQW9CLGNBQUE7QUFxTnRCO0FBcE5FO0VBQVcsY0FBQTtFQUFnQixlQUFBO0FBd043Qjs7QUF0TkE7RUFBbUIsYUFBQTtFQUFlLFNBQUE7QUEyTmxDOztBQTFOQTtFQUErQixtQkFBQTtFQUFxQixXQUFBO0FBK05wRDs7QUE5TkE7RUFBcUMsbUJBQUE7QUFrT3JDOztBQWhPQSxzQkFBQTtBQUNBO0VBQ0UsYUFBQTtFQUFlLHNCQUFBO0VBQXdCLG1CQUFBO0VBQ3ZDLFNBQUE7RUFBVyxhQUFBO0VBQWUsY0FBQTtFQUFnQixrQkFBQTtBQXdPNUM7O0FBdE9BO0VBQXdCLGVBQUE7RUFBaUIsY0FBQTtBQTJPekM7O0FBMU9BO0VBQWlCLFNBQUE7QUE4T2pCOztBQTdPQTtFQUEyQixtQkFBQTtFQUFxQixXQUFBO0FBa1BoRDs7QUFoUEEsa0JBQUE7QUFDQTtFQUNFLGFBQUE7RUFBZSxzQkFBQTtFQUF3QixtQkFBQTtFQUN2Qyx1QkFBQTtFQUF5QixnQkFBQTtFQUFrQixTQUFBO0VBQVcsY0FBQTtBQXdQeEQiLCJzb3VyY2VzQ29udGVudCI6WyIucHJvZmlsZS1wYWdlIHtcclxuICBtaW4taGVpZ2h0OiAxMDB2aDtcclxuICBiYWNrZ3JvdW5kOiAjZjBmNGY4O1xyXG59XHJcblxyXG4ucHJvZmlsZS1oZXJvIHtcclxuICBwb3NpdGlvbjogcmVsYXRpdmU7XHJcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzFlM2E1ZiAwJSwgIzI1NjNlYiA2MCUsICM3YzNhZWQgMTAwJSk7XHJcbiAgcGFkZGluZzogNDhweCAyNHB4IDQwcHg7XHJcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcclxufVxyXG5cclxuLmhlcm8tYmcge1xyXG4gIHBvc2l0aW9uOiBhYnNvbHV0ZTsgaW5zZXQ6IDA7XHJcbiAgYmFja2dyb3VuZDogcmFkaWFsLWdyYWRpZW50KGVsbGlwc2UgYXQgODAlIDUwJSwgcmdiYSgxMjQsNTgsMjM3LDAuMykgMCUsIHRyYW5zcGFyZW50IDYwJSk7XHJcbn1cclxuXHJcbi5oZXJvLWNvbnRlbnQge1xyXG4gIHBvc2l0aW9uOiByZWxhdGl2ZTtcclxuICBtYXgtd2lkdGg6IDkwMHB4O1xyXG4gIG1hcmdpbjogMCBhdXRvO1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgZ2FwOiAyNHB4O1xyXG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAgZmxleC13cmFwOiB3cmFwO1xyXG59XHJcblxyXG4uYXZhdGFyLXdyYXAgeyBmbGV4LXNocmluazogMDsgfVxyXG4uYXZhdGFyLWltZyB7XHJcbiAgd2lkdGg6IDkwcHg7IGhlaWdodDogOTBweDtcclxuICBib3JkZXItcmFkaXVzOiA1MCU7XHJcbiAgYm9yZGVyOiAzcHggc29saWQgcmdiYSgyNTUsMjU1LDI1NSwwLjQpO1xyXG4gIG9iamVjdC1maXQ6IGNvdmVyO1xyXG59XHJcbi5hdmF0YXItaW5pdGlhbHMge1xyXG4gIHdpZHRoOiA5MHB4OyBoZWlnaHQ6IDkwcHg7XHJcbiAgYm9yZGVyLXJhZGl1czogNTAlO1xyXG4gIGJhY2tncm91bmQ6IHJnYmEoMjU1LDI1NSwyNTUsMC4yKTtcclxuICBib3JkZXI6IDNweCBzb2xpZCByZ2JhKDI1NSwyNTUsMjU1LDAuNCk7XHJcbiAgZGlzcGxheTogZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XHJcbiAgZm9udC1zaXplOiAycmVtOyBmb250LXdlaWdodDogNzAwOyBjb2xvcjogI2ZmZjtcclxufVxyXG5cclxuLmhlcm8tdGV4dCB7IGZsZXg6IDE7IGNvbG9yOiAjZmZmOyB9XHJcbi5oZXJvLXRleHQgaDEgeyBtYXJnaW46IDAgMCA0cHg7IGZvbnQtc2l6ZTogMS44cmVtOyB9XHJcbi5oZXJvLWVtYWlsIHsgb3BhY2l0eTogMC44OyBtYXJnaW46IDAgMCAxMnB4OyB9XHJcblxyXG4uaGVyby1iYWRnZXMgeyBkaXNwbGF5OiBmbGV4OyBnYXA6IDEwcHg7IGZsZXgtd3JhcDogd3JhcDsgfVxyXG4uYmFkZ2Uge1xyXG4gIGRpc3BsYXk6IGlubGluZS1mbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDZweDtcclxuICBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwyNTUsMjU1LDAuMTUpO1xyXG4gIGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4yNSk7XHJcbiAgcGFkZGluZzogNHB4IDEycHg7IGJvcmRlci1yYWRpdXM6IDIwcHg7XHJcbiAgZm9udC1zaXplOiAwLjhyZW07IGNvbG9yOiAjZmZmO1xyXG4gIG1hdC1pY29uIHsgZm9udC1zaXplOiAxcmVtOyB9XHJcbn1cclxuLndhbGxldC1iYWRnZSB7IGN1cnNvcjogcG9pbnRlcjsgfVxyXG4ud2FsbGV0LWJhZGdlOmhvdmVyIHsgYmFja2dyb3VuZDogcmdiYSgyNTUsMjU1LDI1NSwwLjI1KTsgfVxyXG5cclxuLmhlcm8tYWN0aW9ucyB7IGRpc3BsYXk6IGZsZXg7IGdhcDogMTJweDsgZmxleC13cmFwOiB3cmFwOyB9XHJcbi5idG4tYWN0aW9uIHtcclxuICBkaXNwbGF5OiBpbmxpbmUtZmxleDsgYWxpZ24taXRlbXM6IGNlbnRlcjsgZ2FwOiA4cHg7XHJcbiAgcGFkZGluZzogMTBweCAyMHB4OyBib3JkZXItcmFkaXVzOiA4cHg7XHJcbiAgYmFja2dyb3VuZDogcmdiYSgyNTUsMjU1LDI1NSwwLjkpOyBjb2xvcjogIzFlM2E1ZjtcclxuICBib3JkZXI6IG5vbmU7IGN1cnNvcjogcG9pbnRlcjsgZm9udC13ZWlnaHQ6IDYwMDtcclxuICB0cmFuc2l0aW9uOiBhbGwgMC4ycztcclxuICBtYXQtaWNvbiB7IGZvbnQtc2l6ZTogMS4xcmVtOyB9XHJcbn1cclxuLmJ0bi1hY3Rpb246aG92ZXIgeyBiYWNrZ3JvdW5kOiAjZmZmOyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTFweCk7IH1cclxuLmJ0bi1hY3Rpb24uc2Vjb25kYXJ5IHsgYmFja2dyb3VuZDogcmdiYSgyNTUsMjU1LDI1NSwwLjE1KTsgY29sb3I6ICNmZmY7IGJvcmRlcjogMXB4IHNvbGlkIHJnYmEoMjU1LDI1NSwyNTUsMC4zKTsgfVxyXG4uYnRuLWFjdGlvbi5zZWNvbmRhcnk6aG92ZXIgeyBiYWNrZ3JvdW5kOiByZ2JhKDI1NSwyNTUsMjU1LDAuMjUpOyB9XHJcbi5tdC0xNiB7IG1hcmdpbi10b3A6IDE2cHg7IH1cclxuXHJcbi8qIMOiwpTCgMOiwpTCgCBCb2R5IMOiwpTCgMOiwpTCgCAqL1xyXG4ucHJvZmlsZS1ib2R5IHtcclxuICBtYXgtd2lkdGg6IDkwMHB4O1xyXG4gIG1hcmdpbjogMCBhdXRvO1xyXG4gIHBhZGRpbmc6IDI0cHggMTZweDtcclxufVxyXG5cclxuLnByb2ZpbGUtdGFicyB7XHJcbiAgYmFja2dyb3VuZDogI2ZmZjtcclxuICBib3JkZXItcmFkaXVzOiAxMnB4O1xyXG4gIGJveC1zaGFkb3c6IDAgMnB4IDEycHggcmdiYSgwLDAsMCwwLjA4KTtcclxuICBvdmVyZmxvdzogaGlkZGVuO1xyXG59XHJcblxyXG4udGFiLWNvbnRlbnQge1xyXG4gIHBhZGRpbmc6IDI0cHg7XHJcbiAgbWluLWhlaWdodDogMjAwcHg7XHJcbn1cclxuXHJcbi8qIMOiwpTCgMOiwpTCgCBTdG9rdmVscyBncmlkIMOiwpTCgMOiwpTCgCAqL1xyXG4uc3Rva3ZlbC1ncmlkIHtcclxuICBkaXNwbGF5OiBncmlkO1xyXG4gIGdyaWQtdGVtcGxhdGUtY29sdW1uczogcmVwZWF0KGF1dG8tZmlsbCwgbWlubWF4KDI2MHB4LCAxZnIpKTtcclxuICBnYXA6IDE2cHg7XHJcbn1cclxuLnN0b2t2ZWwtY2FyZCB7XHJcbiAgYmFja2dyb3VuZDogI2Y4ZmFmYztcclxuICBib3JkZXI6IDFweCBzb2xpZCAjZTJlOGYwO1xyXG4gIGJvcmRlci1yYWRpdXM6IDEwcHg7XHJcbiAgcGFkZGluZzogMTZweDtcclxuICBjdXJzb3I6IHBvaW50ZXI7XHJcbiAgdHJhbnNpdGlvbjogYWxsIDAuMnM7XHJcbn1cclxuLnN0b2t2ZWwtY2FyZDpob3ZlciB7IGJvcmRlci1jb2xvcjogIzI1NjNlYjsgYm94LXNoYWRvdzogMCA0cHggMTZweCByZ2JhKDM3LDk5LDIzNSwwLjEpOyB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTJweCk7IH1cclxuLnNjLWhlYWRlciB7IGRpc3BsYXk6IGZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGdhcDogOHB4OyBtYXJnaW4tYm90dG9tOiA4cHg7IH1cclxuLnNjLWhlYWRlciBtYXQtaWNvbiB7IGNvbG9yOiAjMjU2M2ViOyB9XHJcbi5yb2xlLXRhZyB7IHBhZGRpbmc6IDJweCAxMHB4OyBib3JkZXItcmFkaXVzOiAxMnB4OyBmb250LXNpemU6IDAuNzVyZW07IGZvbnQtd2VpZ2h0OiA2MDA7XHJcbiAgYmFja2dyb3VuZDogI2RiZWFmZTsgY29sb3I6ICMxZDRlZDg7IH1cclxuLnJvbGUtdGFnLmFkbWluIHsgYmFja2dyb3VuZDogI2ZlZjNjNzsgY29sb3I6ICM5MjQwMGU7IH1cclxuLnN0b2t2ZWwtY2FyZCBoMyB7IG1hcmdpbjogMCAwIDRweDsgZm9udC1zaXplOiAxcmVtOyBjb2xvcjogIzFlMjkzYjsgfVxyXG4uc3Rva3ZlbC1jYXJkIHAgeyBmb250LXNpemU6IDAuODVyZW07IGNvbG9yOiAjNjQ3NDhiOyBtYXJnaW46IDAgMCAxMHB4OyBkaXNwbGF5OiAtd2Via2l0LWJveDtcclxuICAtd2Via2l0LWxpbmUtY2xhbXA6IDI7IC13ZWJraXQtYm94LW9yaWVudDogdmVydGljYWw7IG92ZXJmbG93OiBoaWRkZW47IH1cclxuLnNjLXN0YXRzIHsgZGlzcGxheTogZmxleDsgZ2FwOiAxMnB4OyBmb250LXNpemU6IDAuOHJlbTsgY29sb3I6ICM2NDc0OGI7IH1cclxuLnNjLXN0YXRzIHNwYW4geyBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDRweDsgbWF0LWljb24geyBmb250LXNpemU6IDAuOXJlbTsgfSB9XHJcbi5zYy1zdGF0dXMgeyBmb250LXNpemU6IDAuNzVyZW07IGZvbnQtd2VpZ2h0OiA2MDA7IHBhZGRpbmc6IDJweCA4cHg7IGJvcmRlci1yYWRpdXM6IDhweDtcclxuICBiYWNrZ3JvdW5kOiAjZDFmYWU1OyBjb2xvcjogIzA2NWY0NjsgbWFyZ2luLXRvcDogOHB4OyBkaXNwbGF5OiBpbmxpbmUtYmxvY2s7IH1cclxuLnNjLXN0YXR1cy5zdC1wZW5kaW5nIHsgYmFja2dyb3VuZDogI2ZlZjNjNzsgY29sb3I6ICM5MjQwMGU7IH1cclxuLnNjLXN0YXR1cy5zdC1jbG9zZWQgeyBiYWNrZ3JvdW5kOiAjZmVlMmUyOyBjb2xvcjogIzk5MWIxYjsgfVxyXG5cclxuLyogw6LClMKAw6LClMKAIFRyYW5zYWN0aW9uIGxpc3Qgw6LClMKAw6LClMKAICovXHJcbi50eC1saXN0IHsgZGlzcGxheTogZmxleDsgZmxleC1kaXJlY3Rpb246IGNvbHVtbjsgZ2FwOiAxMHB4OyB9XHJcbi50eC1yb3cge1xyXG4gIGRpc3BsYXk6IGZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGdhcDogMTJweDtcclxuICBwYWRkaW5nOiAxMnB4OyBib3JkZXItcmFkaXVzOiAxMHB4OyBiYWNrZ3JvdW5kOiAjZjhmYWZjO1xyXG4gIGJvcmRlcjogMXB4IHNvbGlkICNlMmU4ZjA7XHJcbn1cclxuLnR4LWljb24gbWF0LWljb24geyBmb250LXNpemU6IDEuNXJlbTsgfVxyXG4udHgtaW5mbyB7IGZsZXg6IDE7IH1cclxuLnR4LWRlc2MgeyBkaXNwbGF5OiBibG9jazsgZm9udC13ZWlnaHQ6IDUwMDsgZm9udC1zaXplOiAwLjlyZW07IH1cclxuLnR4LWRhdGUgeyBmb250LXNpemU6IDAuNzhyZW07IGNvbG9yOiAjOTRhM2I4OyB9XHJcbi50eC1hbW91bnQgeyBmb250LXdlaWdodDogNzAwOyBmb250LXNpemU6IDFyZW07IHdoaXRlLXNwYWNlOiBub3dyYXA7IH1cclxuLnR4LXN0YXR1cyB7IGZvbnQtc2l6ZTogMC43MnJlbTsgcGFkZGluZzogMnB4IDhweDsgYm9yZGVyLXJhZGl1czogOHB4O1xyXG4gIGJhY2tncm91bmQ6ICNkMWZhZTU7IGNvbG9yOiAjMDY1ZjQ2OyB9XHJcbi50eC1zdGF0dXMucy1wZW5kaW5nIHsgYmFja2dyb3VuZDogI2ZlZjNjNzsgY29sb3I6ICM5MjQwMGU7IH1cclxuLnR4LXN0YXR1cy5zLWZhaWxlZCB7IGJhY2tncm91bmQ6ICNmZWUyZTI7IGNvbG9yOiAjOTkxYjFiOyB9XHJcblxyXG4vKiDDosKUwoDDosKUwoAgQWNjb3VudCBpbmZvIMOiwpTCgMOiwpTCgCAqL1xyXG4uYWNjb3VudC1pbmZvIHsgZGlzcGxheTogZmxleDsgZmxleC1kaXJlY3Rpb246IGNvbHVtbjsgZ2FwOiAxMnB4OyB9XHJcbi5pbmZvLWNhcmQge1xyXG4gIGRpc3BsYXk6IGZsZXg7IGFsaWduLWl0ZW1zOiBjZW50ZXI7IGdhcDogMTRweDtcclxuICBwYWRkaW5nOiAxNHB4IDE4cHg7IGJhY2tncm91bmQ6ICNmOGZhZmM7XHJcbiAgYm9yZGVyOiAxcHggc29saWQgI2UyZThmMDsgYm9yZGVyLXJhZGl1czogMTBweDtcclxufVxyXG4uaW5mby1jYXJkIG1hdC1pY29uIHsgY29sb3I6ICMyNTYzZWI7IH1cclxuLmluZm8tbGFiZWwgeyBkaXNwbGF5OiBibG9jazsgZm9udC1zaXplOiAwLjc4cmVtOyBjb2xvcjogIzk0YTNiODsgfVxyXG4uaW5mby12YWx1ZSB7IGZvbnQtd2VpZ2h0OiA2MDA7IGNvbG9yOiAjMWUyOTNiOyB9XHJcbi5pZC1tb25vIHsgZm9udC1mYW1pbHk6IG1vbm9zcGFjZTsgZm9udC1zaXplOiAwLjgycmVtOyB9XHJcbi5hY2NvdW50LW5vdGUge1xyXG4gIGRpc3BsYXk6IGZsZXg7IGdhcDogMTBweDsgYWxpZ24taXRlbXM6IGZsZXgtc3RhcnQ7XHJcbiAgcGFkZGluZzogMTJweDsgYmFja2dyb3VuZDogI2VmZjZmZjsgYm9yZGVyLXJhZGl1czogMTBweDtcclxuICBmb250LXNpemU6IDAuODVyZW07IGNvbG9yOiAjMWU0MGFmO1xyXG4gIG1hdC1pY29uIHsgY29sb3I6ICMyNTYzZWI7IG1hcmdpbi10b3A6IDJweDsgfVxyXG59XHJcbi5hY2NvdW50LWFjdGlvbnMgeyBkaXNwbGF5OiBmbGV4OyBnYXA6IDEycHg7IH1cclxuLmFjY291bnQtYWN0aW9ucyAuYnRuLWFjdGlvbiB7IGJhY2tncm91bmQ6ICMyNTYzZWI7IGNvbG9yOiAjZmZmOyB9XHJcbi5hY2NvdW50LWFjdGlvbnMgLmJ0bi1hY3Rpb246aG92ZXIgeyBiYWNrZ3JvdW5kOiAjMWQ0ZWQ4OyB9XHJcblxyXG4vKiDDosKUwoDDosKUwoAgRW1wdHkgc3RhdGUgw6LClMKAw6LClMKAICovXHJcbi5lbXB0eS1zdGF0ZSB7XHJcbiAgZGlzcGxheTogZmxleDsgZmxleC1kaXJlY3Rpb246IGNvbHVtbjsgYWxpZ24taXRlbXM6IGNlbnRlcjtcclxuICBnYXA6IDEycHg7IHBhZGRpbmc6IDQwcHg7IGNvbG9yOiAjOTRhM2I4OyB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbn1cclxuLmVtcHR5LXN0YXRlIG1hdC1pY29uIHsgZm9udC1zaXplOiAzcmVtOyBjb2xvcjogI2NiZDVlMTsgfVxyXG4uZW1wdHktc3RhdGUgcCB7IG1hcmdpbjogMDsgfVxyXG4uZW1wdHktc3RhdGUgLmJ0bi1hY3Rpb24geyBiYWNrZ3JvdW5kOiAjMjU2M2ViOyBjb2xvcjogI2ZmZjsgfVxyXG5cclxuLyogw6LClMKAw6LClMKAIExvYWRpbmcgw6LClMKAw6LClMKAICovXHJcbi5wcm9maWxlLWxvYWRpbmcge1xyXG4gIGRpc3BsYXk6IGZsZXg7IGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47IGFsaWduLWl0ZW1zOiBjZW50ZXI7XHJcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7IG1pbi1oZWlnaHQ6IDYwdmg7IGdhcDogMTZweDsgY29sb3I6ICM2NDc0OGI7XHJcbn1cclxuXHJcbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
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

/***/ 5647:
/*!***************************************************************!*\
  !*** ./src/app/components/kyc-banner/kyc-banner.component.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   KycBannerComponent: () => (/* binding */ KycBannerComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 4487);
/* harmony import */ var _material_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../material.module */ 9439);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _services_kyc_kyc_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/kyc/kyc.service */ 3161);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/material/icon */ 3840);
var _staticBlock;








function KycBannerComponent_div_0_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 6)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, "verified_user");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "div", 7)(4, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, "Complete your KYC verification");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7, "Verify your identity to join or create stokvels and make contributions.");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "button", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](9, "Verify Now");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
}
function KycBannerComponent_div_0_div_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 9)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, "hourglass_top");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "div", 7)(4, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, "KYC under review");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7, "Your documents are being reviewed. You'll be notified once verification is complete.");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
}
function KycBannerComponent_div_0_div_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 10)(1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, "warning");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "div", 7)(4, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, "KYC rejected");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "button", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](9, "Re-submit");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const status_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("", status_r1.rejectionReason || "Your verification was not approved.", " Please re-submit.");
  }
}
function KycBannerComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](1, 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](2, KycBannerComponent_div_0_div_2_Template, 10, 0, "div", 3)(3, KycBannerComponent_div_0_div_3_Template, 8, 0, "div", 4)(4, KycBannerComponent_div_0_div_4_Template, 10, 1, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const status_r1 = ctx.ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngSwitch", status_r1.kycStatus);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngSwitchCase", "NOT_STARTED");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngSwitchCase", "PENDING");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngSwitchCase", "REJECTED");
  }
}
class KycBannerComponent {
  constructor(kyc) {
    this.kyc = kyc;
  }
  ngOnInit() {
    this.status$ = this.kyc.status$;
    this.kyc.loadStatus().subscribe();
  }
  static #_ = _staticBlock = () => (this.ɵfac = function KycBannerComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || KycBannerComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_services_kyc_kyc_service__WEBPACK_IMPORTED_MODULE_4__.KycService));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: KycBannerComponent,
    selectors: [["app-kyc-banner"]],
    decls: 2,
    vars: 3,
    consts: [["class", "kyc-banner", 4, "ngIf"], [1, "kyc-banner"], [3, "ngSwitch"], ["class", "kyc-banner-inner warn", 4, "ngSwitchCase"], ["class", "kyc-banner-inner info", 4, "ngSwitchCase"], ["class", "kyc-banner-inner error", 4, "ngSwitchCase"], [1, "kyc-banner-inner", "warn"], [1, "kyc-text"], ["routerLink", "/kyc", 1, "kyc-btn"], [1, "kyc-banner-inner", "info"], [1, "kyc-banner-inner", "error"], ["routerLink", "/kyc", 1, "kyc-btn", "danger"]],
    template: function KycBannerComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](0, KycBannerComponent_div_0_Template, 5, 4, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](1, "async");
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](1, 1, ctx.status$));
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgSwitch, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgSwitchCase, _angular_router__WEBPACK_IMPORTED_MODULE_1__.RouterModule, _angular_router__WEBPACK_IMPORTED_MODULE_1__.RouterLink, _material_module__WEBPACK_IMPORTED_MODULE_2__.MaterialModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_5__.MatIcon, _angular_common__WEBPACK_IMPORTED_MODULE_0__.AsyncPipe],
    styles: [".kyc-banner[_ngcontent-%COMP%] {\n  margin-bottom: 16px;\n}\n\n.kyc-banner-inner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 16px;\n  border-radius: 8px;\n  border-left: 4px solid;\n}\n\n.kyc-banner-inner.warn[_ngcontent-%COMP%] {\n  background: #fffbe6;\n  border-color: #f59e0b;\n  color: #92400e;\n}\n\n.kyc-banner-inner.info[_ngcontent-%COMP%] {\n  background: #eff6ff;\n  border-color: #3b82f6;\n  color: #1e40af;\n}\n\n.kyc-banner-inner.error[_ngcontent-%COMP%] {\n  background: #fef2f2;\n  border-color: #ef4444;\n  color: #991b1b;\n}\n\n.kyc-text[_ngcontent-%COMP%] {\n  flex: 1;\n  display: flex;\n  flex-direction: column;\n  font-size: 14px;\n}\n\n.kyc-text[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-weight: 600;\n  margin-bottom: 2px;\n}\n\n.kyc-btn[_ngcontent-%COMP%] {\n  padding: 6px 14px;\n  border-radius: 6px;\n  border: none;\n  cursor: pointer;\n  background: #059669;\n  color: #fff;\n  font-weight: 600;\n}\n\n.kyc-btn.danger[_ngcontent-%COMP%] {\n  background: #dc2626;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvY29tcG9uZW50cy9reWMtYmFubmVyL2t5Yy1iYW5uZXIuY29tcG9uZW50LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUNJO0VBQWMsbUJBQUE7QUFDbEI7O0FBQUk7RUFDRSxhQUFBO0VBQWUsbUJBQUE7RUFBcUIsU0FBQTtFQUNwQyxrQkFBQTtFQUFvQixrQkFBQTtFQUFvQixzQkFBQTtBQU85Qzs7QUFMSTtFQUEyQixtQkFBQTtFQUFxQixxQkFBQTtFQUF1QixjQUFBO0FBVzNFOztBQVZJO0VBQTJCLG1CQUFBO0VBQXFCLHFCQUFBO0VBQXVCLGNBQUE7QUFnQjNFOztBQWZJO0VBQTJCLG1CQUFBO0VBQXFCLHFCQUFBO0VBQXVCLGNBQUE7QUFxQjNFOztBQXBCSTtFQUFZLE9BQUE7RUFBUyxhQUFBO0VBQWUsc0JBQUE7RUFBd0IsZUFBQTtBQTJCaEU7O0FBMUJJO0VBQW1CLGdCQUFBO0VBQWtCLGtCQUFBO0FBK0J6Qzs7QUE5Qkk7RUFDRSxpQkFBQTtFQUFtQixrQkFBQTtFQUFvQixZQUFBO0VBQWMsZUFBQTtFQUNyRCxtQkFBQTtFQUFxQixXQUFBO0VBQWEsZ0JBQUE7QUFzQ3hDOztBQXBDSTtFQUFrQixtQkFBQTtBQXdDdEIiLCJzb3VyY2VzQ29udGVudCI6WyJcbiAgICAua3ljLWJhbm5lciB7IG1hcmdpbi1ib3R0b206IDE2cHg7IH1cbiAgICAua3ljLWJhbm5lci1pbm5lciB7XG4gICAgICBkaXNwbGF5OiBmbGV4OyBhbGlnbi1pdGVtczogY2VudGVyOyBnYXA6IDEycHg7XG4gICAgICBwYWRkaW5nOiAxMnB4IDE2cHg7IGJvcmRlci1yYWRpdXM6IDhweDsgYm9yZGVyLWxlZnQ6IDRweCBzb2xpZDtcbiAgICB9XG4gICAgLmt5Yy1iYW5uZXItaW5uZXIud2FybiAgIHsgYmFja2dyb3VuZDogI2ZmZmJlNjsgYm9yZGVyLWNvbG9yOiAjZjU5ZTBiOyBjb2xvcjogIzkyNDAwZTsgfVxuICAgIC5reWMtYmFubmVyLWlubmVyLmluZm8gICB7IGJhY2tncm91bmQ6ICNlZmY2ZmY7IGJvcmRlci1jb2xvcjogIzNiODJmNjsgY29sb3I6ICMxZTQwYWY7IH1cbiAgICAua3ljLWJhbm5lci1pbm5lci5lcnJvciAgeyBiYWNrZ3JvdW5kOiAjZmVmMmYyOyBib3JkZXItY29sb3I6ICNlZjQ0NDQ7IGNvbG9yOiAjOTkxYjFiOyB9XG4gICAgLmt5Yy10ZXh0IHsgZmxleDogMTsgZGlzcGxheTogZmxleDsgZmxleC1kaXJlY3Rpb246IGNvbHVtbjsgZm9udC1zaXplOiAxNHB4OyB9XG4gICAgLmt5Yy10ZXh0IHN0cm9uZyB7IGZvbnQtd2VpZ2h0OiA2MDA7IG1hcmdpbi1ib3R0b206IDJweDsgfVxuICAgIC5reWMtYnRuIHtcbiAgICAgIHBhZGRpbmc6IDZweCAxNHB4OyBib3JkZXItcmFkaXVzOiA2cHg7IGJvcmRlcjogbm9uZTsgY3Vyc29yOiBwb2ludGVyO1xuICAgICAgYmFja2dyb3VuZDogIzA1OTY2OTsgY29sb3I6ICNmZmY7IGZvbnQtd2VpZ2h0OiA2MDA7XG4gICAgfVxuICAgIC5reWMtYnRuLmRhbmdlciB7IGJhY2tncm91bmQ6ICNkYzI2MjY7IH1cbiAgIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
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

/***/ 6881:
/*!*********************************************************!*\
  !*** ./src/app/services/stokvel/transaction.service.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TransactionService: () => (/* binding */ TransactionService)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common/http */ 3855);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../environments/environment */ 6052);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4205);
var _staticBlock;




class TransactionService {
  constructor(http) {
    this.http = http;
    this.apiUrl = `${_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.apiUrl}transactions`;
  }
  /**
   * Contribute to a stokvel from the wallet (amount + platform fee must be in it). Payouts are made by the
   * rotation, never requested by members.
   */
  contribute(request) {
    return this.http.post(`${this.apiUrl}/contribute`, request);
  }
  /**
   * Get recent transactions for current user
   */
  getRecentTransactions(limit = 10) {
    const params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpParams().set('limit', limit.toString());
    return this.http.get(`${this.apiUrl}/recent`, {
      params
    });
  }
  /**
   * Get account balance for current user
   */
  getBalance() {
    return this.http.get(`${this.apiUrl}/balance`);
  }
  /**
   * Get all transactions for a specific stokvel
   */
  getStokvelTransactions(stokvelId) {
    return this.http.get(`${this.apiUrl}/stokvels/${stokvelId}`);
  }
  /**
   * Starts a wallet top-up through Stitch: nothing is credited until it is paid at the checkout's
   * paymentUrl. Prefer WalletService.topUp.
   */
  depositToWallet(amount) {
    return this.http.post(`${this.apiUrl}/wallet/deposit`, {
      amount,
      currency: 'ZAR'
    });
  }
  /**
   * Transfer funds from wallet to a stokvel
   */
  transferToStokvel(request) {
    return this.http.post(`${this.apiUrl}/wallet/transfer`, request);
  }
  static #_ = _staticBlock = () => (this.ɵfac = function TransactionService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || TransactionService)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpClient));
  }, this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
    token: TransactionService,
    factory: TransactionService.ɵfac,
    providedIn: 'root'
  }));
}
_staticBlock();

/***/ }),

/***/ 7171:
/*!***********************************************************************!*\
  !*** ./src/app/components/phone-settings/phone-settings.component.ts ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PhoneSettingsComponent: () => (/* binding */ PhoneSettingsComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common */ 3683);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 4456);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 4876);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs/operators */ 9475);
/* harmony import */ var _material_module__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../material.module */ 9439);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 4205);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 2481);
/* harmony import */ var _services_wallet_wallet_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../services/wallet/wallet.service */ 9569);
/* harmony import */ var _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/material/snack-bar */ 3347);
/* harmony import */ var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/material/form-field */ 8388);
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/material/input */ 5541);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/material/icon */ 3840);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/material/button */ 4175);
/* harmony import */ var _angular_material_slide_toggle__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/material/slide-toggle */ 8827);
var _staticBlock;















function PhoneSettingsComponent_ng_container_6_span_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "span", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1, "Confirmed");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
}
function PhoneSettingsComponent_ng_container_6_mat_slide_toggle_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "mat-slide-toggle", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("change", function PhoneSettingsComponent_ng_container_6_mat_slide_toggle_4_Template_mat_slide_toggle_change_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r2);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r2.toggleSms($event.checked));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1, " SMS contribution reminders and payout notices ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("checked", ctx_r2.status == null ? null : ctx_r2.status.smsOptIn)("disabled", ctx_r2.busy);
  }
}
function PhoneSettingsComponent_ng_container_6_button_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "button", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function PhoneSettingsComponent_ng_container_6_button_8_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r4);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r2.remove());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1, "Remove");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("disabled", ctx_r2.busy);
  }
}
function PhoneSettingsComponent_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "span", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](3, PhoneSettingsComponent_ng_container_6_span_3_Template, 2, 0, "span", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](4, PhoneSettingsComponent_ng_container_6_mat_slide_toggle_4_Template, 2, 2, "mat-slide-toggle", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](5, "div", 7)(6, "button", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function PhoneSettingsComponent_ng_container_6_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r1);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r2.edit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](8, PhoneSettingsComponent_ng_container_6_button_8_Template, 2, 1, "button", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" ", (ctx_r2.status == null ? null : ctx_r2.status.number) || "Not set", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r2.status == null ? null : ctx_r2.status.verified);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r2.status == null ? null : ctx_r2.status.verified);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"]((ctx_r2.status == null ? null : ctx_r2.status.number) ? "Change" : "Add");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r2.status == null ? null : ctx_r2.status.number);
  }
}
function PhoneSettingsComponent_ng_container_7_form_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "form", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("ngSubmit", function PhoneSettingsComponent_ng_container_7_form_1_Template_form_ngSubmit_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r5);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r2.sendCode());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "mat-form-field", 15)(2, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](3, "South African mobile number");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](4, "input", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](5, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](6, "Enter a South African mobile number");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](7, "button", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](8, "Send code");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](9, "button", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function PhoneSettingsComponent_ng_container_7_form_1_Template_button_click_9_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r5);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r2.editing = false);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](10, "Cancel");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("formGroup", ctx_r2.numberForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("disabled", ctx_r2.numberForm.invalid || ctx_r2.busy);
  }
}
function PhoneSettingsComponent_ng_container_7_form_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "form", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("ngSubmit", function PhoneSettingsComponent_ng_container_7_form_2_Template_form_ngSubmit_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r6);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r2.confirm());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "mat-form-field", 15)(2, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](4, "input", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](5, "button", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](6, "Confirm");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](7, "button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function PhoneSettingsComponent_ng_container_7_form_2_Template_button_click_7_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r6);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r2.resend());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](9, "button", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function PhoneSettingsComponent_ng_container_7_form_2_Template_button_click_9_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r6);
      const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r2.codeSentTo = null);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](10, "Use another number");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("formGroup", ctx_r2.codeForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"]("Code sent to ", ctx_r2.codeSentTo);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("disabled", ctx_r2.codeForm.invalid || ctx_r2.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("disabled", ctx_r2.resendIn > 0 || ctx_r2.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" ", ctx_r2.resendIn > 0 ? "Send again in " + ctx_r2.resendIn + "s" : "Send again", " ");
  }
}
function PhoneSettingsComponent_ng_container_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](1, PhoneSettingsComponent_ng_container_7_form_1_Template, 11, 2, "form", 13)(2, PhoneSettingsComponent_ng_container_7_form_2_Template, 11, 5, "form", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", !ctx_r2.codeSentTo);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r2.codeSentTo);
  }
}
/**
 * The member's mobile number, confirmed with an SMS code. Used for contribution reminders, payout notices and
 * on debit orders.
 */
class PhoneSettingsComponent {
  constructor(fb, wallet, snack) {
    this.fb = fb;
    this.wallet = wallet;
    this.snack = snack;
    this.status = null;
    this.editing = false;
    this.codeSentTo = null;
    this.busy = false;
    /** Seconds until another code can be sent. */
    this.resendIn = 0;
    this.numberForm = this.fb.group({
      number: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_1__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.Validators.pattern(/^(\+?27|0)[6-8]\d[\s-]?\d{3}[\s-]?\d{4}$/)]]
    });
    this.codeForm = this.fb.group({
      code: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_1__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.Validators.pattern(/^\d{6}$/)]]
    });
  }
  ngOnInit() {
    this.wallet.phone().subscribe({
      next: s => this.status = s,
      error: () => this.status = null
    });
  }
  ngOnDestroy() {
    this.countdown?.unsubscribe();
  }
  edit() {
    this.editing = true;
    this.codeSentTo = null;
    this.numberForm.reset({
      number: ''
    });
  }
  sendCode() {
    if (this.numberForm.invalid) return;
    this.call(this.wallet.requestPhoneCode(this.numberForm.value.number), sent => {
      this.codeSentTo = sent.number;
      this.codeForm.reset({
        code: ''
      });
      this.startCountdown(sent.resendInSeconds);
      this.snack.open(`We sent a code to ${sent.number}. It expires in 10 minutes.`, 'Close', {
        duration: 4000
      });
    });
  }
  /** Sends a new code to the same number. */
  resend() {
    if (this.resendIn > 0) return;
    this.sendCode();
  }
  startCountdown(seconds) {
    this.countdown?.unsubscribe();
    this.resendIn = seconds;
    this.countdown = (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.timer)(1000, 1000).subscribe(() => {
      this.resendIn = Math.max(0, this.resendIn - 1);
      if (this.resendIn === 0) this.countdown?.unsubscribe();
    });
  }
  confirm() {
    if (this.codeForm.invalid) return;
    this.call(this.wallet.confirmPhone(this.codeForm.value.code), s => {
      this.status = s;
      this.editing = false;
      this.codeSentTo = null;
      this.snack.open('Mobile number confirmed.', 'Close', {
        duration: 4000
      });
    });
  }
  toggleSms(on) {
    this.call(this.wallet.setSmsOptIn(on), s => this.status = s);
  }
  remove() {
    this.call(this.wallet.removePhone(), () => this.status = {
      number: null,
      verified: false,
      smsOptIn: false,
      resendInSeconds: 0
    });
  }
  call(obs, next) {
    this.busy = true;
    obs.pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.finalize)(() => this.busy = false)).subscribe({
      next,
      error: e => this.snack.open(e?.error?.message || 'Something went wrong. Please try again.', 'Close', {
        duration: 5000
      })
    });
  }
  static #_ = _staticBlock = () => (this.ɵfac = function PhoneSettingsComponent_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || PhoneSettingsComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_services_wallet_wallet_service__WEBPACK_IMPORTED_MODULE_7__.WalletService), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_8__.MatSnackBar));
  }, this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineComponent"]({
    type: PhoneSettingsComponent,
    selectors: [["app-phone-settings"]],
    decls: 8,
    vars: 2,
    consts: [[1, "info-card", "phone-card"], [1, "phone-inner"], [1, "info-label"], [4, "ngIf"], [1, "info-value"], ["class", "tag", 4, "ngIf"], [3, "checked", "disabled", "change", 4, "ngIf"], [1, "actions"], ["mat-stroked-button", "", "color", "primary", 3, "click"], ["mat-button", "", 3, "disabled", "click", 4, "ngIf"], [1, "tag"], [3, "change", "checked", "disabled"], ["mat-button", "", 3, "click", "disabled"], ["class", "inline", 3, "formGroup", "ngSubmit", 4, "ngIf"], [1, "inline", 3, "ngSubmit", "formGroup"], ["appearance", "outline"], ["matInput", "", "formControlName", "number", "inputmode", "tel", "placeholder", "082 123 4567", "autocomplete", "tel"], ["mat-flat-button", "", "color", "primary", "type", "submit", 3, "disabled"], ["mat-button", "", "type", "button", 3, "click"], ["matInput", "", "formControlName", "code", "inputmode", "numeric", "maxlength", "6", "autocomplete", "one-time-code"], ["mat-button", "", "type", "button", 3, "click", "disabled"]],
    template: function PhoneSettingsComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 0)(1, "mat-icon");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](2, "phone_iphone");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](3, "div", 1)(4, "span", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](5, "Mobile number");
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](6, PhoneSettingsComponent_ng_container_6_Template, 9, 5, "ng-container", 3)(7, PhoneSettingsComponent_ng_container_7_Template, 3, 2, "ng-container", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](6);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", !ctx.editing);
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx.editing);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_0__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_0__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_1__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_1__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_1__.FormControlName, _material_module__WEBPACK_IMPORTED_MODULE_4__.MaterialModule, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_9__.MatFormField, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_9__.MatLabel, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_9__.MatError, _angular_material_input__WEBPACK_IMPORTED_MODULE_10__.MatInput, _angular_material_icon__WEBPACK_IMPORTED_MODULE_11__.MatIcon, _angular_material_button__WEBPACK_IMPORTED_MODULE_12__.MatButton, _angular_material_slide_toggle__WEBPACK_IMPORTED_MODULE_13__.MatSlideToggle],
    styles: [".info-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 14px;\n  padding: 14px 18px;\n  background: #f8fafc;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n}\n.info-card[_ngcontent-%COMP%]    > mat-icon[_ngcontent-%COMP%] {\n  color: #2563eb;\n  margin-top: 2px;\n}\n\n.phone-inner[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  flex: 1;\n}\n\n.info-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.78rem;\n  color: #94a3b8;\n}\n\n.info-value[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #1e293b;\n}\n\n.tag[_ngcontent-%COMP%] {\n  margin-left: 8px;\n  padding: 1px 8px;\n  border-radius: 999px;\n  font-size: 0.72rem;\n  font-weight: 600;\n  background: #ecfdf5;\n  color: #047857;\n}\n\n.actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n\n.inline[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: flex-start;\n  gap: 8px;\n}\n.inline[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n  flex: 1 1 240px;\n}\n.inline[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  margin-top: 8px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvY29tcG9uZW50cy9waG9uZS1zZXR0aW5ncy9waG9uZS1zZXR0aW5ncy5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLGFBQUE7RUFBZSx1QkFBQTtFQUF5QixTQUFBO0VBQ3hDLGtCQUFBO0VBQW9CLG1CQUFBO0VBQ3BCLHlCQUFBO0VBQTJCLG1CQUFBO0FBSzdCO0FBSkU7RUFBYSxjQUFBO0VBQWdCLGVBQUE7QUFRL0I7O0FBTkE7RUFBZSxhQUFBO0VBQWUsc0JBQUE7RUFBd0IsUUFBQTtFQUFVLE9BQUE7QUFhaEU7O0FBWkE7RUFBYyxjQUFBO0VBQWdCLGtCQUFBO0VBQW9CLGNBQUE7QUFrQmxEOztBQWpCQTtFQUFjLGdCQUFBO0VBQWtCLGNBQUE7QUFzQmhDOztBQXJCQTtFQUNFLGdCQUFBO0VBQWtCLGdCQUFBO0VBQWtCLG9CQUFBO0VBQXNCLGtCQUFBO0VBQW9CLGdCQUFBO0VBQzlFLG1CQUFBO0VBQXFCLGNBQUE7QUE2QnZCOztBQTNCQTtFQUFXLGFBQUE7RUFBZSxRQUFBO0FBZ0MxQjs7QUEvQkE7RUFDRSxhQUFBO0VBQWUsZUFBQTtFQUFpQix1QkFBQTtFQUF5QixRQUFBO0FBcUMzRDtBQXBDRTtFQUFpQixlQUFBO0FBdUNuQjtBQXRDRTtFQUFTLGVBQUE7QUF5Q1giLCJzb3VyY2VzQ29udGVudCI6WyIuaW5mby1jYXJkIHtcbiAgZGlzcGxheTogZmxleDsgYWxpZ24taXRlbXM6IGZsZXgtc3RhcnQ7IGdhcDogMTRweDtcbiAgcGFkZGluZzogMTRweCAxOHB4OyBiYWNrZ3JvdW5kOiAjZjhmYWZjO1xuICBib3JkZXI6IDFweCBzb2xpZCAjZTJlOGYwOyBib3JkZXItcmFkaXVzOiAxMHB4O1xuICA+IG1hdC1pY29uIHsgY29sb3I6ICMyNTYzZWI7IG1hcmdpbi10b3A6IDJweDsgfVxufVxuLnBob25lLWlubmVyIHsgZGlzcGxheTogZmxleDsgZmxleC1kaXJlY3Rpb246IGNvbHVtbjsgZ2FwOiA4cHg7IGZsZXg6IDE7IH1cbi5pbmZvLWxhYmVsIHsgZGlzcGxheTogYmxvY2s7IGZvbnQtc2l6ZTogMC43OHJlbTsgY29sb3I6ICM5NGEzYjg7IH1cbi5pbmZvLXZhbHVlIHsgZm9udC13ZWlnaHQ6IDYwMDsgY29sb3I6ICMxZTI5M2I7IH1cbi50YWcge1xuICBtYXJnaW4tbGVmdDogOHB4OyBwYWRkaW5nOiAxcHggOHB4OyBib3JkZXItcmFkaXVzOiA5OTlweDsgZm9udC1zaXplOiAwLjcycmVtOyBmb250LXdlaWdodDogNjAwO1xuICBiYWNrZ3JvdW5kOiAjZWNmZGY1OyBjb2xvcjogIzA0Nzg1Nztcbn1cbi5hY3Rpb25zIHsgZGlzcGxheTogZmxleDsgZ2FwOiA4cHg7IH1cbi5pbmxpbmUge1xuICBkaXNwbGF5OiBmbGV4OyBmbGV4LXdyYXA6IHdyYXA7IGFsaWduLWl0ZW1zOiBmbGV4LXN0YXJ0OyBnYXA6IDhweDtcbiAgbWF0LWZvcm0tZmllbGQgeyBmbGV4OiAxIDEgMjQwcHg7IH1cbiAgYnV0dG9uIHsgbWFyZ2luLXRvcDogOHB4OyB9XG59XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
  }));
}
_staticBlock();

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
//# sourceMappingURL=src_app_pages_profile_profile_component_ts.js.map