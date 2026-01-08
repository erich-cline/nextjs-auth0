import LogoutButton from "@/components/LogoutButton";
// import Profile from "@/components/Profile";
import { auth0 } from "@/lib/auth0";
import { redirect } from "next/navigation";

export default async function HomePage() {
  const session = await auth0.getSession();

  if (!session?.user) {
    redirect("/");
  }

  return (
    <div className="app-container">
      <div className="main-card-wrapper">
        <img
          src="https://cdn.auth0.com/quantum-assets/dist/latest/logos/auth0/auth0-lockup-en-ondark.png"
          alt="Auth0 Logo"
          className="auth0-logo"
        />
        <h1 className="main-title">Protected Home Page</h1>

        <div className="action-card">
          <div className="logged-in-section">
            <p className="logged-in-message">🔒 This is a protected route</p>
            {/* <Profile /> */}
            <LogoutButton />
          </div>
        </div>
      </div>
    </div>
  );
}
