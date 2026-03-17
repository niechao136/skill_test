import * as Rx from 'rxjs';
import Vue from 'vue';

import { LayoutNavModel } from '@/../components';

import { IHeaderControl, navLists$, headerControl$, IRouterReload, routerReload$, IRouterNativeReload, routerNativeReload$ } from './router';

declare module 'vue/types/vue' {
    export interface Vue {
        $store: {
            navLists$: Rx.BehaviorSubject<LayoutNavModel.IList[]>;
            headerControl$: Rx.Subject<IHeaderControl>;
            routerReload$: Rx.BehaviorSubject<IRouterReload>;
            routerNativeReload$: Rx.BehaviorSubject<IRouterNativeReload>;
        };
    }
}

Vue.prototype.$store = {
    navLists$: navLists$,
    routerReload$: routerReload$,
    routerNativeReload$: routerNativeReload$,
    headerControl$: headerControl$,
};
