import { Routes, Route } from "react-router-dom";
import { SignedIn, SignedOut } from "@clerk/clerk-react";

import BuildTogetherLanding from "./pages/BuildTogetherLanding";
import SignInPage from "./pages/SignInPage";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <Routes>

      {/* Landing Page */}
      <Route path="/" element={<BuildTogetherLanding />} />

      {/* Clerk Sign In (handles Sign Up internally) */}
      <Route path="/sign-in" element={<SignInPage />} />

      {/* Home Page (Protected) */}
      <Route
        path="/dashboard"
        element={
          <>
            <SignedIn>
              <Dashboard />
            </SignedIn>
            <SignedOut>
              <SignInPage />
            </SignedOut>
          </>
        }
      />

    </Routes>
  );
}
