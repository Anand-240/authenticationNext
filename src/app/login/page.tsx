"use client";

import Link from "next/link";
import React, { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

interface UserLogin {
  email: string;
  password: string;
}

export default function LoginPage() {
  const router = useRouter();
  const [user, setUser] = useState<UserLogin>({
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const isFormValid = user.email.length > 0 && user.password.length > 0 && /\S+@\S+\.\S+/.test(user.email);

  const handleInputChange = useCallback((field: keyof UserLogin) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setUser(prev => ({ ...prev, [field]: e.target.value }));
  }, []);

  const onLogin = async (e?: React.FormEvent) => {
    if (e) {
      e.preventDefault();
    }

    if (!isFormValid) {
      toast.error("Please enter a valid email and password.");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post("/api/users/login", user);
      console.log("Login success", response.data);
      toast.success("Login successful");
      router.push("/profile");
    } catch (error: any) {
      const errorMessage = error.response?.data?.message || error.message || "Login failed. Please try again.";
      console.error("Login failed", errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      onLogin();
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-2xl font-bold mb-4">Login</h1>
      <hr className="w-48 mb-6" />
      
      <form onSubmit={onLogin} className="w-full max-w-md">
        <div className="mb-4">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-600 focus:ring-2 focus:ring-blue-500"
            id="email"
            type="email"
            value={user.email}
            onChange={handleInputChange("email")}
            onKeyDown={handleKeyDown}
            placeholder="Enter your email"
            disabled={loading}
          />
        </div>

        <div className="mb-6">
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:border-gray-600 focus:ring-2 focus:ring-blue-500"
            id="password"
            type="password"
            value={user.password}
            onChange={handleInputChange("password")}
            onKeyDown={handleKeyDown}
            placeholder="Enter your password"
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          disabled={!isFormValid || loading}
          className="w-full p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-waiting focus:outline-none focus:ring-2 focus:ring-blue-500 mb-4 transition-colors"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>

      <Link href="/signup" className="text-blue-600 hover:underline">
        Visit Signup page
      </Link>
    </div>
  );
}