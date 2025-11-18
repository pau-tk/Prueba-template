import { createApp } from 'vue'
import App from './App.vue'

// estilos de la lib
import '../node_modules/@alegradesign/smile-ui-next/dist/style.css'
// tus estilos (tailwind + overrides)
import './style.css'

createApp(App).mount('#app')
