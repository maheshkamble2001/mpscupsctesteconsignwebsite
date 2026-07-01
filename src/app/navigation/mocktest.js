import { ChartBarIcon } from '@heroicons/react/24/outline'
import { NAV_TYPE_ROOT, NAV_TYPE_ITEM } from 'constants/app.constant'
import { Building2, UserCircle2Icon, } from 'lucide-react';

const ROOT_DASHBOARDS = '/mocktest'

const path = (root, item) => `${root}${item}`;

export const mocktestNav = {
    id: 'mocks',
    type: NAV_TYPE_ROOT,
    role: 100000,
    path: '/student/mocks',
    title: 'Mock Test',
    Icon: UserCircle2Icon,
    childs: [
        
    ]
}
