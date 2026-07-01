import { Navigate } from "react-router";

import { DynamicLayout } from "app/layouts/DynamicLayout";
import AuthGuard from "middleware/AuthGuard";
import RoleGuard from "middleware/RoleGuard";

// ----------------------------------------------------------------------

const protectedRoutes = {
  id: "protected",
  Component: AuthGuard,
  children: [
    {
      Component: DynamicLayout,
      children: [
        {
          index: true,
          element: <Navigate to="/dashboards" />,
        },
        {
          path: "dashboards",
          children: [
            {
              index: true,
              element: <Navigate to="/dashboards/home" />,
            },
            {
              path: "home",
              lazy: async () => {
                const CurrentPage = (await import("app/pages/dashboards/home"))
                  .default;

                return {
                  Component: () => (
                    <RoleGuard userAllowRole={100000}>
                      <CurrentPage />
                    </RoleGuard>
                  ),
                };
              },
            },
          ],
        },
        {
          path: "student",
          children: [
            {
              index: true,
              element: <Navigate to="analysis" />,
            },
            {
              path: "home",
              lazy: async () => {
                const CurrentPage = (await import("app/pages/dashboards/home"))
                  .default;

                return {
                  Component: () => (
                    <RoleGuard userAllowRole={100000}>
                      <CurrentPage />
                    </RoleGuard>
                  ),
                };
              },
            },

            {
              path: "analytics",
              lazy: async () => {
                const CurrentPage = (await import("app/pages/Analytics/index"))
                  .default;

                return {
                  Component: () => (
                    <RoleGuard userAllowRole={100000}>
                      <CurrentPage />
                    </RoleGuard>
                  ),
                };
              },
            },
            {
              path: "tests",
              lazy: async () => {
                const CurrentPage = (await import("app/pages/exam/MockTestList/index"))
                  .default;

                return {
                  Component: () => (
                    <RoleGuard userAllowRole={100000}>
                      <CurrentPage />
                    </RoleGuard>
                  ),
                };
              },
            },

            {
              path: "mocks",
              lazy: async () => {
                const CurrentPage = (await import("app/pages/mock/index"))
                  .default;

                return {
                  Component: () => (
                    <RoleGuard userAllowRole={100000}>
                      <CurrentPage />
                    </RoleGuard>
                  ),
                };
              },
            },
          ],
        },
      ],
    },
  ],
};

export { protectedRoutes };