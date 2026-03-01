import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue'
import Forecast from '../views/Forecast.vue'
import Alerts from '../views/Alerts.vue'
import Settings from '../views/Settings.vue'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', component: Dashboard },
        { path: '/forecast', component: Forecast },
        { path: '/alerts', component: Alerts },
        { path: '/settings', component: Settings },
    ]
})

export default router
