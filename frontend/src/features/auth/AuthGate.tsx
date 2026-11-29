import { Outlet, useNavigate } from "react-router";
import useAuth from "./hooks/useAuth";
import { useEffect } from "react";

export default function AuthGate() {
  const { isAuth } = useAuth();

  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuth) {
      navigate("/auth", { replace: true })
    }
  }, [isAuth, navigate])

  if (!isAuth) {
    return;
  }


  return (
    <Outlet />
  )
}