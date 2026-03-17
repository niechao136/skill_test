import * as Rx from 'rxjs';

import { LayoutNavModel } from '@/../components';

export type TTarget =
    | {
          mode: 'tab';
          path: string;
      }
    | {
          mode: 'view';
          objectId: string;
      };

export interface IHeaderControl {
    title: string;
    target?: TTarget;
    breadcrumbs: {
        title: string;
        path: string;
        target?: TTarget;
    }[];
    back?: {
        path: string;
        target?: TTarget;
    };
}

export interface IRouterReload {
    path: string;
    target?: TTarget;
    isResetFilter: boolean;
}

export interface IRouterNativeReload {
    path: string;
    hasCleanCurrentPath: boolean;
}

export const navLists$: Rx.BehaviorSubject<LayoutNavModel.IList[]> = new Rx.BehaviorSubject(undefined);

export const headerControl$: Rx.BehaviorSubject<IHeaderControl> = new Rx.BehaviorSubject(undefined);

export const routerReload$: Rx.BehaviorSubject<IRouterReload> = new Rx.BehaviorSubject(undefined);

export const routerNativeReload$: Rx.BehaviorSubject<IRouterNativeReload> = new Rx.BehaviorSubject(undefined);
