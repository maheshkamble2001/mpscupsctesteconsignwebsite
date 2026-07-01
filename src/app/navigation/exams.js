import { ChartBarIcon, } from '@heroicons/react/24/outline';
import { NAV_TYPE_ROOT, NAV_TYPE_ITEM } from 'constants/app.constant'
import { Building2, UserCircle2Icon, } from 'lucide-react';

const ROOT_DASHBOARDS = '/mocktest'

const path = (root, item) => `${root}${item}`;

export const mocktest = {
    id: 'mocktest',
    type: NAV_TYPE_ROOT,
    role: 100000,
    path: '/student/tests',
    title: 'Exams',
    Icon: UserCircle2Icon,
    childs: [
        // {
        //     id: 'mocktest',
        //     path: path(ROOT_DASHBOARDS, '/mock-test'),x`
        //     type: NAV_TYPE_ITEM,
        //     role: 700001,
        //     title: "Mock Test",
        //     Icon: ChartBarIcon,
        // },


    ]

}
