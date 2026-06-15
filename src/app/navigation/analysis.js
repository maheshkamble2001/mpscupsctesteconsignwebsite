import { HomeIcon, ChartBarIcon } from '@heroicons/react/24/outline';
import DashboardsIcon from 'assets/dualicons/dashboards.svg?react'
import { NAV_TYPE_ROOT, NAV_TYPE_ITEM } from 'constants/app.constant'

const ROOT_DASHBOARDS = '/student'

const path = (root, item) => `${root}${item}`;

export const analysis = {
    id: 'analysis',
    type: NAV_TYPE_ROOT,
    role: 200000,
    // 👇 root click karte hi home khulega
    path: path(ROOT_DASHBOARDS, '/analysis'),  
    title: 'Dashboard',
    transKey: 'nav.student.analysis',
    Icon: DashboardsIcon,
    childs: [
        // ❌ ab home child disable kar diya
        // {
        //     id: 'dashboards.home',
        //     path: path(ROOT_DASHBOARDS, '/home'),
        //     role: 100000,
        //     type: NAV_TYPE_ITEM,
        //     title: 'Home',
        //     transKey: 'nav.dashboards.home',
        //     Icon: HomeIcon,
        // },
        // {
        //     id: 'dashboards.reports',
        //     path: path(ROOT_DASHBOARDS, '/reports'),
        //     type: NAV_TYPE_ITEM,
        //     title: 'Reports',
        //     Icon: ChartBarIcon,
        // },
    ]   
}
