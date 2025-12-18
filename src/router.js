import { createRouter, createWebHistory } from 'vue-router'
import UserPage from './components/user/UserPage.vue'
import ProductPage from './components/product/ProductPage.vue'
import UserContact from './components/user/UserContact.vue'
import ProductDetailPage from './components/product/ProductDetailPage.vue'
import UserCartPage from './components/user/UserCartPage.vue'
import UserRouterView from './components/user/UserRouterView.vue'
import ProductRouterView from './components/product/ProductRouterView.vue'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            component: UserRouterView,
            path: '/users',
            alias: '/',
            children: [
                {
                    component: UserPage,
                    path: '',
                    children: [
                        {
                            components: {
                                popUpDialog: UserContact
                            },
                            path: 'contact/:userId',
                            props: true
                        }
                    ],
                },
                {
                    component: UserCartPage,
                    path: ':userId',
                    props: true
                }
            ]
        },
        {
            component: ProductRouterView,
            path: '/products',
            children: [
                {
                    component: ProductPage,
                    path: ''
                },
                {
                    component: ProductDetailPage,
                    path: ':productId',
                    props: true
                }
            ]
        }

    ]
})

export default router