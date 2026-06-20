import { Navigate, Route, Routes } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import AuthPage from "pages/AuthPage";
import HomePage from "pages/HomePage";
import DashboardPage from "pages/DashboardPage";
import AdminPage from "pages/AdminPage";
import PageNotFound from "pages/404";
import { getProfile } from "services/user";
import Loader from "src/components/templates/modules/Loader";
import { getCookie } from "utils/cookie";

function Router() {
  const accessToken = getCookie("accessToken");
  
  const { data, isLoading, error } = useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
    enabled: !!accessToken, // 👈 کلیدی: فقط اگر توکن وجود داشت اجرا کن
    retry: false,
  });

  // اگر توکن وجود ندارد و در مسیر auth نیستیم
  if (!accessToken && window.location.pathname !== "/auth") {
    return (
      <Routes>
        <Route path="*" element={<Navigate to="/auth" replace />} />
      </Routes>
    );
  }

  if (isLoading && accessToken) return <Loader />;
  
  // اگر خطا رخ داد (مثلاً 401)
  if (error) {
    console.error("Profile error:", error);
    // اگر خطای 401 بود، کاربر را به لاگین هدایت کن
    if (error?.response?.status === 401) {
      return (
        <Routes>
          <Route path="*" element={<Navigate to="/auth" replace />} />
        </Routes>
      );
    }
  }

  console.log({ data, isLoading, error });

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route
        path="/dashboard"
        element={data ? <DashboardPage /> : <Navigate to="/auth" />}
      />
      <Route
        path="/auth"
        element={data ? <Navigate to="/dashboard" /> : <AuthPage />}
      />
      <Route
        path="/admin"
        element={
          data && data.role === "ADMIN" ? ( // 👈 اصلاح: data.role به جای data.data.role
            <AdminPage />
          ) : (
            <Navigate to="/" />
          )
        }
      />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
}

export default Router;