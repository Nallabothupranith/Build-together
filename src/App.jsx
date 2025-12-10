import "./App.css";
import { SignedIn, SignedOut, SignIn, UserButton } from "@clerk/clerk-react";

function App() {
  return (
    <div className="h-screen flex items-center justify-center bg-black">
      <SignedOut>
        <SignIn />
      </SignedOut>

      <SignedIn>
        <h1 style={{ color: "white" }}>You are signed in!</h1>
        <UserButton />
      </SignedIn>
    </div>
  );
}

export default App;
