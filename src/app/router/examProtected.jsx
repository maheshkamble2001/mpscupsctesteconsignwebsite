// Import Dependencies
import { Navigate } from "react-router";

// Local Imports
import { AppLayout } from "app/layouts/AppLayout";
import { DynamicLayout } from "app/layouts/DynamicLayout";
import AuthGuard from "middleware/AuthGuard";
import RoleGuard from "middleware/RoleGuard";
import StudentAuthGuard from "middleware/StudentAuthGuard";
import { ExamDynamicLayout } from "app/layouts/ExamDynamicLayout";

// ----------------------------------------------------------------------

const examProtected = {
    id: "examprotected",
    // Component: StudentAuthGuard,
    children: [
        {
            Component: ExamDynamicLayout,
            children: [
                {
                    index: true,
                    element: <Navigate to="/exam" />,
                },
                {
                    path: "exam",
                    children: [
                        {
                            index: true,
                            element: <Navigate to="/exam/take" />,
                        },
                        {
                            path: "take",
                            lazy: async () => {
                                const CurrentPage = (await import("app/pages/exam/MockTest/index"))
                                    .default;

                                return {
                                    Component: () => (
                                        <CurrentPage />
                                    ),
                                };
                            },
                        },
                        {
                            path: "instruction",
                            lazy: async () => {
                                const CurrentPage = (await import("app/pages/exam/MockTest/examInstruction"))
                                    .default;

                                return {
                                    Component: () => (
                                        <CurrentPage />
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

export { examProtected };
