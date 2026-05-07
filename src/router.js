import { createRouter, createWebHistory } from "vue-router"
import AddAdPage from "./components/AddAdPage.vue"
import SetAddPage from "./components/SetAddPage.vue"
import MoreInfo from "./components/MoreInfo.vue"
import Home from "./components/Home.vue"


const routes = [
    {path: "/home" ,component:Home},
    {path: "/ads" , component:AddAdPage , children:[{path:"more-info" , component:MoreInfo}]} ,
    {path: "/set-ad" , component: SetAddPage},
    {path:"/more-info" , component:MoreInfo}
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router