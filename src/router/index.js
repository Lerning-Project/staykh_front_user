import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/hotels',
      name: 'hotels',
      component: () => import('../views/HotelsView.vue'),
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/ContactView.vue'),
    },
    {
      path: '/:slug/rooms',
      name: 'resort-rooms',
      component: () => import('../views/ResortRoomsView.vue'),
    },
    {
      path: '/:slug/rooms/:roomId',
      name: 'room-details',
      component: () => import('../views/RoomDetailsView.vue'),
    },
  ],
})

export default router
