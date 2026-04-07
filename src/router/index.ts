import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('../components/AppSidebar.vue'),
    children: [
      { path: '', redirect: '/chat' },
      { path: '/chat', name: 'Chat' , component: () => import('../views/ChatView.vue') },
      { path: '/history', name: 'History' , component: () => import('../views/HistoryView.vue') },
      { path: '/settings', name: 'Settings',   component: () => import('../views/SettingsView.vue') },
      { path: '/upload', name: 'Upload', component: () => import('../views/UploadView.vue') },
    ]
  }
]

export const router = createRouter({ history: createWebHistory(), routes })
