import React from "react";
import { Rocket, Users, Lightbulb, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function BuildTogetherLanding() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-50 via-blue-50 to-cyan-50">

      <div className="w-full max-w-[1400px] bg-white rounded-3xl shadow-xl">

        {/* NAVBAR */}
        <nav className="flex items-center justify-between px-12 py-6">
          <div className="flex items-center gap-2">
            <Rocket className="w-7 h-7 text-sky-600" />
            <span className="text-xl font-bold text-sky-600">
              Build Together
            </span>
          </div>

          <div className="hidden md:flex gap-10 text-gray-600 font-medium">
            <span className="hover:text-sky-600 cursor-pointer">Home</span>
            <span className="hover:text-sky-600 cursor-pointer">How It Works</span>
            <span className="hover:text-sky-600 cursor-pointer">Explore Ideas</span>
            <span className="hover:text-sky-600 cursor-pointer">About</span>
          </div>

          {/* ONLY SIGN IN */}
          <button
            onClick={() => navigate("/sign-in")}
            className="px-6 py-2 rounded-xl bg-sky-600 text-white font-semibold hover:bg-sky-700"
          >
            Sign In
          </button>
        </nav>

        {/* HERO */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-16 px-14 py-20 items-center">

          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              Build Projects. <br />
              <span className="text-sky-600">
                Find Teammates. Grow Together.
              </span>
            </h1>

            <p className="mt-6 text-gray-600 text-lg max-w-xl">
              A collaborative platform where students propose ideas, form teams,
              and build real-world projects together.
            </p>

            <div className="mt-8 flex max-w-xl">
              <input
                placeholder="Search project ideas..."
                className="w-full px-5 py-3 border rounded-l-xl focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
              <button className="bg-sky-600 text-white px-8 rounded-r-xl font-semibold hover:bg-sky-700">
                Search
              </button>
            </div>

            <div className="mt-8 flex gap-4">
              <button className="bg-sky-600 text-white px-7 py-3 rounded-xl font-semibold">
                Post Your Idea
              </button>
              <button className="border border-sky-600 text-sky-600 px-7 py-3 rounded-xl font-semibold hover:bg-sky-50">
                Join a Project
              </button>
            </div>
          </div>

          <div className="grid gap-6">
            <FeatureCard icon={<Lightbulb />} title="Propose Your Idea" />
            <FeatureCard icon={<Users />} title="Find Teammates" />
            <FeatureCard icon={<CheckCircle />} title="Approve & Build" />
          </div>
        </section>

        <div className="text-center py-14 bg-gradient-to-r from-sky-500 to-cyan-500 text-white rounded-b-3xl">
          <h2 className="text-3xl font-bold">
            Your Idea Deserves a Team 🚀
          </h2>
          <p className="mt-3 text-lg">
            Sign in and start collaborating today.
          </p>
        </div>

      </div>
    </div>
  );
}

function FeatureCard({ icon, title }) {
  return (
    <div className="bg-sky-50 p-6 rounded-2xl shadow-sm flex gap-4 items-start">
      <div className="text-sky-600">{icon}</div>
      <div>
        <h3 className="font-bold text-lg">{title}</h3>
        <p className="text-gray-600 text-sm">
          Collaborate with students easily.
        </p>
      </div>
    </div>
  );
}
