import { createApp } from 'vue'
import App from './App.vue'
import Aos from 'aos'
import 'aos/dist/aos.css'
import router from './router'

import './assets/css/main.css'

const app = createApp(App)
    app.use(router)
    app.mount('#app')
    Aos.init({
        duration: 3000,
        once: true
    })

