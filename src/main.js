import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import './assets/style/normalize.css'
import './assets/style/font-awesome.css'

import BaseListItem from './components/ui-element/BaseListItem.vue'
import BaseButton from './components/ui-element/BaseButton.vue'
import BaseItemCard from './components/ui-element/BaseItemCard.vue'
import BaseRating from './components/ui-element/BaseRating.vue'
import BaseModalDialog from './components/ui-element/BaseModalDialog.vue'
import BaseItemListCard from './components/ui-element/BaseItemListCard.vue'
import BaseListContainer from './components/ui-element/BaseListContainer.vue'
import TheSingleWrapper from './components/layout/SingleWrapper.vue'
import TheDoubleWrapper from './components/layout/TheDoubleWrapper.vue'
import ErrorPage from './components/layout/ErrorPage.vue'
import LoadingPage from './components/layout/LoadingPage.vue'


const app = createApp(App)
app.component('base-list-item',BaseListItem)
app.component('base-button',BaseButton)
app.component('base-rating',BaseRating)
app.component('base-item-card',BaseItemCard)
app.component('base-modal-dialog',BaseModalDialog)
app.component('base-item-list-card',BaseItemListCard)
app.component('base-list-container',BaseListContainer)

app.component('single-wrapper',TheSingleWrapper)
app.component('the-double-wrapper',TheDoubleWrapper)
app.component('error-page',ErrorPage)
app.component('loading-page',LoadingPage)

app.use(router)
app.mount('#app')
