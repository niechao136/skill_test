import { WebPath } from '@/config/path';
import { LayoutNavModel } from '@/../components';

/**
 *
 */
export const NavListOriginal: LayoutNavModel.IList[] = [
    {
        title: undefined,
        titleI18nKey: 'Navigation_Page',
        href: WebPath.Page,
        icon: {
            element: 'img',
            attributes: {
                src: require('@/assets/images/icon/16/navigation-bar/common/home/normal.svg'),
            },
        },
        exactPath: true,
    },
];
