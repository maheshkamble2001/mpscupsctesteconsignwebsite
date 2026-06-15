import {  ChartBarIcon,   } from '@heroicons/react/24/outline';
import { NAV_TYPE_ROOT, NAV_TYPE_ITEM } from 'constants/app.constant'
import { Building2, UserCircle2Icon, } from 'lucide-react';

const ROOT_DASHBOARDS = '/clientmanagement'

const path = (root, item) => `${root}${item}`;

export const clientmanagement = {
    id: 'clientmanagement',
    type: NAV_TYPE_ROOT,
    role: 700000,
    path: '/clientmanagement',
    title: 'Client Management',
    Icon: UserCircle2Icon,
    childs: [
        {
            id: 'clientmanagement.producer-subscriptions',
            path: path(ROOT_DASHBOARDS, '/producer-subscriptions'),
            type: NAV_TYPE_ITEM,
            role: 700001,
            title: "Producer Subscriptions",
            Icon: ChartBarIcon,
        },
      
      
    ]
    
}
