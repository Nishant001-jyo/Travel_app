import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";

export default function Navbar() {
  const router = useRouter();
  const [loggedIn, setLoggedIn] = useState(false);
  const [role, setRole] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("role");

    if (token) {
      setLoggedIn(true);
      setRole(userRole);
    }
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    router.push("/login");
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        width: "100%",
        zIndex: 100,
        background: "rgba(0,0,0,0.7)",
        padding: "15px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "white"
      }}
    >
      {/* LOGO */}
      <Link href="/">
        <h2 style={{ cursor: "pointer" }}>🌍 Travel</h2>
      </Link>

      {/* LINKS */}
      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link href="/">Home</Link>

        {!loggedIn && (
          <>
            <Link href="/login">Login</Link>
            <Link href="/signup">Signup</Link>
          </>
        )}

        {loggedIn && role === "admin" && (
          <Link href="/admin/dashboard">Admin</Link>
        )}

        {loggedIn && (
          <button
            onClick={logout}
            style={{
              background: "#ff5252",
              color: "white",
              border: "none",
              padding: "6px 14px",
              borderRadius: "6px",
              cursor: "pointer"
            }}
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}
