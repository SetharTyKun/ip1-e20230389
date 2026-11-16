import { createApp } from 'vue'
import { createPinia } from 'pinia'
import FloatingVue from 'floating-vue'
import 'floating-vue/dist/style.css'   // library first

import App from './App.vue'
import { router } from './router/index.ts'
import './assets/main.css'

createApp(App).use(router).use(createPinia()).use(FloatingVue).mount('#app')


// use(router): makes RouterView and RouterLink work.