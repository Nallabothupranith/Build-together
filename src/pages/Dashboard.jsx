import { UserButton } from "@clerk/clerk-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-sky-50 p-10">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-sky-600">
          Build Together – Home
        </h1>
        <UserButton afterSignOutUrl="/" />
      </div>

      <p className="mt-6 text-gray-700 text-lg">
        Welcome! You are signed in and ready to build projects together 🚀
      </p>
    </div>
  );
}
