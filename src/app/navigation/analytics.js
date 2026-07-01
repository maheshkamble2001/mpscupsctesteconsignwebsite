import { ChartBarIcon, } from '@heroicons/react/24/outline';
import { NAV_TYPE_ROOT, NAV_TYPE_ITEM } from 'constants/app.constant'
import { Building2, UserCircle2Icon, } from 'lucide-react';

const ROOT_DASHBOARDS = '/analytics'

const path = (root, item) => `${root}${item}`;

export const analytics = {
    id: 'analytics',
    type: NAV_TYPE_ROOT,
    role: 100000,
    path: '/student/analytics',
    title: 'Analytics Score',
    Icon: ChartBarIcon,
    childs: [
        // {
        //     id: 'mocktest',
        //     path: path(ROOT_DASHBOARDS, '/mock-test'),
        //     type: NAV_TYPE_ITEM,
        //     role: 700001,
        //     title: "Mock Test",
        //     Icon: ChartBarIcon,
        // },


    ]

}
