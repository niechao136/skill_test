<template>
    <div>
        <AicsLayoutHeader
            :title="headerTitle"
            :breadcrumbs="headerBreadcrumbs"
            :isShowBack="headerIsShowBack"
            @breadcrumbClick="headerBreadcrumbClick"
            @backClick="headerBackClick"
        />

        <AicsLayoutBody>
            <router-view></router-view>
        </AicsLayoutBody>

        <AicsLayoutNav
            :logoSubtitle="navLogoSubtitle"
            :isShowBrand="navIsShowBrand"
            :brandId="navBrandId"
            :brandValue="navBrandValue"
            :brandOptions="navBrandOptions"
            :homeHref="navHomeHref"
            :navList="navLists"
            :userName="navUserName"
            :userActions="navUserActions"
            :userFooter="navUserFooter"
            :userRule="navUserRule"
            @pathChange="navPathChange"
            @userActionClick="navUserActionClick"
            @brandChange="navBrandChange"
        />
    </div>
</template>

<script lang="ts">
//#region Import
//#region Vue
import { Vue, Component } from 'vue-property-decorator';
import { RouteConfig } from 'vue-router';
//#endregion

//#region Module
import * as Rx from 'rxjs';
import * as RxOperator from 'rxjs/operators';
//#endregion

//#region Framework
import { I18nService, I18nNamespace } from '@/../helpers';
import { LayoutNavModel, LayoutHeaderModel, UserControlNavModel } from '@/../components';
//#endregion

//#region Src
import { NavListOriginal } from '@/config';
import { IHeaderControl } from '@/stores/router';
//#endregion

//#region Views
//#endregion

//#region Components
import { AicsLayoutNav, AicsLayoutHeader, AicsLayoutBody } from '@/../components';
//#endregion

//#region Components Src
//#endregion

//#region Components Views
//#endregion
//#endregion

@Component({
    components: {
        AicsLayoutNav,
        AicsLayoutHeader,
        AicsLayoutBody,
    },
})
export default class VuePageClass extends Vue {
    //#region Prop
    //#endregion

    //#region Variables

    private headerTitle: string = '';
    private headerBreadcrumbs: LayoutHeaderModel.IBreadcrumb[] = [];
    private headerControl: IHeaderControl = undefined;
    private headerIsShowBack: boolean = false;

    private navLogoSubtitle: string = 'Sub Title';
    private navIsShowBrand: boolean = true;
    private navBrandId: string = 'Brand Id';
    private navBrandValue: LayoutNavModel.IBlandValue = { key: 'brand1', value: 'Brand 1' };
    private navBrandOptions: LayoutNavModel.IBlandOption[] = [
        { key: 'brand1', value: 'Brand 1' },
        { key: 'brand2', value: 'Brand 2' },
        { key: 'brand3', value: 'Brand 3' },
    ];
    private navHomeHref: string = __webpack_public_path__.replace(/\/$/, '');
    private navLists: LayoutNavModel.IList[] = [];
    private navUserName: string = 'User Name';
    private navUserRule: string = 'User Rule';
    private navUserActions: UserControlNavModel.IAction[] = [
        {
            groupName: this.$i18n.User_Language,
            actions: I18nNamespace.I18nOptions.map((n) => n.value),
        },
        this.$i18n.User_Logout,
    ];
    private navUserFooter: UserControlNavModel.IFooter = {
        webVersion: 'v1.0.0.0',
        serverVersion: 'v1.0.0.0',
    };

    private routerNamePathDirectory: { [key: string]: string } = {};
    private routerRedirectPaths: object = {};
    private routerCurrentPath: string = '';

    private stop$: Rx.Subject<boolean> = new Rx.Subject();
    //#endregion

    //#region Computed
    //#endregion

    //#region Watch
    //#endregion

    //#region Vue Life
    private async beforeCreate(): Promise<void> {}
    private async created(): Promise<void> {}
    private async beforeMount(): Promise<void> {}
    private async mounted(): Promise<void> {
        this.routerCurrentPath = this.$router.currentRoute.path;

        this.initRouterRedirectPath();

        this.$store.routerNativeReload$
            .pipe(
                RxOperator.skip(1),
                RxOperator.filter((n) => !!n),
                RxOperator.takeUntil(this.stop$),
                RxOperator.concatMap(async (x) => {
                    if (x.hasCleanCurrentPath) {
                        this.routerCurrentPath = undefined;
                    } else {
                        this.routerCurrentPath = x.path;
                    }
                }),
            )
            .subscribe();

        this.$store.headerControl$
            .pipe(
                RxOperator.filter((n) => !!n),
                RxOperator.takeUntil(this.stop$),
                RxOperator.concatMap(async (x) => {
                    this.headerTitle = x.title;

                    this.headerBreadcrumbs = x.breadcrumbs.map((n) => {
                        return {
                            text: n.title,
                        };
                    });

                    this.headerIsShowBack = !!x.back;

                    this.headerControl = JSON.parse(JSON.stringify(x));
                }),
            )
            .subscribe();

        this.initNavList();
    }
    private async beforeDestroy(): Promise<void> {}
    private async destroyed(): Promise<void> {
        this.stop$.next();
    }
    //#endregion

    //#region Init
    private initNavList(): LayoutNavModel.IList[];
    private initNavList(navLists: LayoutNavModel.IList[]): LayoutNavModel.IList[];
    private initNavList(navLists?: LayoutNavModel.IList[]): LayoutNavModel.IList[] {
        let isDeepZero: boolean = true;

        if (!navLists) {
            isDeepZero = false;

            navLists = JSON.parse(JSON.stringify(NavListOriginal));
        }

        let _navLists: LayoutNavModel.IList[] = [];
        for (let nav of navLists) {
            nav.title = this.$i18n[nav.titleI18nKey];

            if (!!nav.child) {
                nav.child = this.initNavList(nav.child);
            }

            _navLists.push(nav);
        }

        if (!isDeepZero) {
            this.navLists = _navLists;
            this.$store.navLists$.next(_navLists);
        }

        return _navLists;
    }

    private initRouterRedirectPath(): object;
    private initRouterRedirectPath(routers: RouteConfig[]): object;
    private initRouterRedirectPath(routers?: RouteConfig[]): object {
        let _routers: RouteConfig[] = routers ?? this.$router.options.routes;

        let nameDirectory: object = {};
        for (let router of _routers) {
            this.routerNamePathDirectory[router.path] = router.name;

            if (!!router.redirect) {
                this.routerRedirectPaths[router.path] = router.redirect['name'];
            }
            if (!!router.name) {
                nameDirectory[router.name] = router.path;
            }
            if (!!router.children) {
                let _nameDirectory = this.initRouterRedirectPath(router.children);
                nameDirectory = {
                    ...nameDirectory,
                    ..._nameDirectory,
                };
            }
        }

        if (!routers) {
            Object.keys(this.routerRedirectPaths).forEach((value, index, array) => {
                this.routerRedirectPaths[value] = nameDirectory[this.routerRedirectPaths[value]];
            });
        }

        return nameDirectory;
    }
    //#endregion

    //#region View Event
    //#region nav
    private async navUserActionClick(action: string, index: number, e: PointerEvent): Promise<void>;
    private async navUserActionClick(action: string[], index: number[], e: PointerEvent): Promise<void>;
    private async navUserActionClick(action: string | string[], index: number | number[], e: PointerEvent): Promise<void> {
        if (typeof action === 'string') {
            switch (action) {
                case this.$i18n.User_Logout:
                    break;
            }
        } else if (Array.isArray(action)) {
            switch (action[0]) {
                case this.$i18n.User_Language:
                    I18nService.currentLanguage = I18nService.languageoptions.find((n) => n.value === action[1]).key as I18nNamespace.II18nKey;
                    break;
            }
        }
    }

    private async navBrandChange(value: LayoutNavModel.IBlandValue): Promise<void> {}

    private async navPathChange(href: string): Promise<void> {
        if (this.routerCurrentPath === undefined) {
            this.routerCurrentPath = href;
        } else {
            this.$store.routerReload$.next({ path: href, isResetFilter: true });
        }
    }
    //#endregion

    //#region header
    private async headerBreadcrumbClick(text: string, index: number): Promise<void> {
        let href: string = this.headerControl.breadcrumbs[index].path;
        if (!href) {
            return null;
        }

        if (!!this.routerRedirectPaths[href]) {
            if (this.routerRedirectPaths[href] !== this.$router.currentRoute.path) {
                this.$router.push({
                    name: this.routerNamePathDirectory[href],
                    path: href,
                    params: this.headerControl.breadcrumbs[index].target,
                });
                return null;
            }

            href = this.routerRedirectPaths[href];
        }

        if (this.routerCurrentPath !== undefined && this.routerCurrentPath !== href) {
            this.$router.push({
                name: this.routerNamePathDirectory[href],
                path: href,
                params: this.headerControl.breadcrumbs[index].target,
            });
        } else {
            this.$store.routerReload$.next({ path: href, target: this.headerControl.breadcrumbs[index].target, isResetFilter: true });
        }
    }

    private headerBackClick(): void {
        let href: string = this.headerControl.back?.path;
        if (!href) {
            return null;
        }

        if (!!this.routerRedirectPaths[href]) {
            if (this.routerRedirectPaths[href] !== this.$router.currentRoute.path) {
                this.$router.push({
                    name: this.routerNamePathDirectory[href],
                    path: href,
                    params: this.headerControl.back?.target,
                });
                this.headerControl = undefined;
                return null;
            }

            href = this.routerRedirectPaths[href];
        }

        if (this.routerCurrentPath !== undefined && this.routerCurrentPath !== href) {
            this.$router.push({
                name: this.routerNamePathDirectory[href],
                path: href,
                params: this.headerControl.back?.target,
            });
        } else {
            this.$store.routerReload$.next({ path: href, target: this.headerControl.back?.target, isResetFilter: false });
        }
    }
    //#endregion
}
</script>

<style scoped lang="scss">
.header {
    &--content {
        height: 100%;
    }
}
</style>
