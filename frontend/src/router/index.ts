import { createRouter, createWebHistory } from "vue-router";

// export const router = createRouter({
//   history: createWebHistory(),
//   scrollBehavior() {
//     return { top: 0 }
//   },
//   routes: [
//     // public
//     { path: '/', name: 'home', component: () => import('@/views/HomeView.vue') },
//     { path: '/login', name: 'login', component: () => import('@/views/LoginView.vue') },
//     { path: '/signup', name: 'register', component: () => import('@/views/SignUpView.vue') },

//     // catalogue (members and librarians)
//     { path: '/books', name: 'books', component: () => import('@/views/BookView.vue') },
//     { path: '/books/:id', name: 'book-detail', component: () => import('@/views/BookDetailView.vue') },

//     // members
//     { path: '/my-loans', name: 'my-loans', component: () => import('@/views/MyLoansView.vue') },
//     { path: '/bookmarks', name: 'bookmarks', component: () => import('@/views/BookmarkView.vue')},
    
//     // librarians
//     { path: '/staff/books', name: 'staff-books', component: () => import('@/views/StaffBooksView.vue') },
//     { path: '/staff/loans', name: 'staff-loans', component: () => import('@/views/StaffLoansView.vue') },
//     { path: '/staff/lend', name: 'staff-lend', component: () => import('@/views/StaffLendView.vue') },

//     // anything else
//     { path: "/:pathMatch(.*)*", name: "not-found", component: () => import('@/views/NotFoundView.vue') },
//   ],
// });


export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/cats', name: 'cats', component: () => import('@/components/Parent.vue') },
    { path: '/helloworld', name: 'hello-world', component: () => import('@/components/HelloWorld.vue') }
  ]
})