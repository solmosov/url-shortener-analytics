import { Outlet, useNavigate } from "react-router";
import useAuth from "../features/auth/hooks/useAuth";
import { useEffect } from "react";

export default function AuthLayout() {
  const { isAuth } = useAuth();

  const navigate = useNavigate();

  useEffect(() => {
    if (isAuth) {
      navigate("/", { replace: true })
    }
  }, [isAuth, navigate])

  if (isAuth) {
    return;
  }

  return (
    <>
      <Outlet />
    </>
  )
}