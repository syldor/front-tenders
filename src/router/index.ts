import store from "@/store";
import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      children: [
        {
          path: "/",
          redirect: '/tenders/list'
        },
        {
          path: "/",
          component: () =>
            import(
              /* webpackChunkName: "Landing" */ "@/components/main/AppPage.vue"
            ),
          children: [
            {
              path: "/admin",
              name: "admin",
              meta: {
                requiresAuth: true,
              },
              component: () =>
                import(
                  /* webpackChunkName: "Admin" */ "@/components/admin/TheAdmin.vue"
                ),
              children: [
                {
                  path: "users",
                  name: "user-list",
                  meta: {
                    requiresAuth: true,
                  },
                  component: () =>
                    import(
                      /* webpackChunkName: "Admin" */ "@/components/admin/UsersList.vue"
                    ),
                },
                {
                  path: ":uid/tenders",
                  name: "user-tenders",
                  meta: {
                    requiresAuth: true,
                  },
                  component: () =>
                    import("@/components/tenders/TendersList.vue"),
                },
                {
                  path: "static",
                  name: "static",
                  meta: {
                    requiresAuth: true,
                  },
                  component: () =>
                    import(
                      /* webpackChunkName: "Admin" */ "@/components/admin/StaticData.vue"
                    ),
                },
                {
                  path: "emails",
                  name: "emails",
                  meta: {
                    requiresAuth: true,
                  },
                  component: () =>
                    import(
                      /* webpackChunkName: "Admin" */ "@/components/admin/EmailsSent.vue"
                    ),
                },
                {
                  path: "audit",
                  name: "audit",
                  meta: {
                    requiresAuth: true,
                  },
                  component: () =>
                    import(
                      /* webpackChunkName: "Admin" */ "@/components/admin/AuditTrail.vue"
                    ),
                },
              ],
            },
            {
              path: "/tenders/list",
              name: "tenders-list",
              meta: {
                requiresAuth: true,
              },
              component: () =>
                import(
                  /* webpackChunkName: "TenderTranslations" */ "@/components/tenders/TendersList.vue"
                ),
            },
            {
              path: "/tenders/:pid/tender",
              name: "tender-tender",
              component: () =>
                import(
                  /* webpackChunkName: "TenderTranslations" */ "@/components/tenders/Tender.vue"
                ),
            },
            {
              path: "/subscription",
              name: "subscription",
              meta: {
                requiresAuth: true,
              },
              component: () =>
                import(
                  /* webpackChunkName: "Login" */ "@/components/account/AccountSubscription.vue"
                ),
            },
            {
              path: "/success",
              name: "success",
              component: () =>
                import(
                  /* webpackChunkName: "Login" */ "@/components/main/PaymentSuccess.vue"
                ),
            },
            {
              path: "/error",
              name: "error",
              component: () =>
                import(
                  /* webpackChunkName: "Login" */ "@/components/main/PaymentError.vue"
                ),
            },
          ],
        },
      ],
    },
    {
      path: "/login",
      name: "login",
      component: () =>
        import(
          /* webpackChunkName: "Login" */ "@/components/main/LoginPage.vue"
        ),
    },
    {
      path: "/register",
      name: "register",
      component: () =>
        import(
          /* webpackChunkName: "Login" */ "@/components/main/LoginPage.vue"
        ),
    },
  ],
});

router.beforeEach(async (to, from, next) => {
  if (to.meta?.requiresAuth) {
    if ((store.state as any).authentication.isUserLoggedIn) {
      next();
    } else {
      next("/login");
    }
  } else {
    next();
  }
});

export default router;
