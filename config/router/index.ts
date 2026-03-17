import { Vue } from 'vue-property-decorator';
import VueRouter, { RouteConfig } from 'vue-router';

import { WebPath } from '@/config';

// 此VueRouter是自己自定義引入暴露出來的，即是自定義的，以下的VueRouter同樣是這樣
// 解決兩次訪問相同路由地址報錯
const originalPush = VueRouter.prototype.push;
VueRouter.prototype.push = function push(location) {
    return originalPush.call(this, location).catch((err) => err);
};

//#region import component
//#region Container
const Container = () => import(/* webpackChunkName: "chunk_Container" */ '@/containers/container.vue');
//#endregion

//#region Home
const Home = async () => {
    return (await import(/* webpackChunkName: "chunk_Home" */ '@/views/home')).Home;
};
//#endregion

//#region Page
const Page = async () => {
    return (await import(/* webpackChunkName: "chunk_Page" */ '@/views/page')).Page;
};
//#endregion
//#endregion import component

let title: string = Vue.prototype.$i18n.Login_Title;
window.document.title = title;

let routes: Array<RouteConfig> = [];

routes = [
    //#region Home
    {
        path: WebPath.Home,
        redirect: { name: 'Home' },
        component: Container,
        meta: { title: `${title}-Home` },
        children: [
            {
                path: WebPath.Home,
                name: 'Home',
                component: Home,
                meta: { title: `${title}-Home` },
            },
            {
                path: WebPath.Page,
                name: 'Page',
                component: Page,
                meta: { title: `${title}-Page` },
            },
        ],
    },
    //#endregion

    {
        path: '*',
        redirect: { name: 'Home' },
    },
];

Vue.use(VueRouter);

const router = new VueRouter({
    mode: 'history',
    base: process.env.BASE_URL,
    routes,
});

router.beforeEach((to, from, next) => {
    Vue.prototype.$store.routerNativeReload$.next({
        path: to.path,
        hasCleanCurrentPath: !to.query || Object.keys(to.query).length === 0 ? true : to.query['clean'] === 'true',
    });

    next();
});

router.afterEach((to, from) => {
    window.document.title = to.meta.title;

    Vue.prototype.$store.routerReload$.next({
        path: to.path,
        target: !to.params || Object.keys(to.params).length === 0 ? undefined : to.params,
    });
});

export default router;
