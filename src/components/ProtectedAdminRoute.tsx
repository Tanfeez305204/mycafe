import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

const ProtectedAdminRoute = ({ children }: { children: JSX.Element }) => {
  const [loading, setLoading] = useState(true);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setIsAuth(!!data.user);
      setLoading(false);
    });
  }, []);

  if (loading) return null;

  return isAuth ? children : <Navigate to="/admin-login" />;
};

export default ProtectedAdminRoute;
