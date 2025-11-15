"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { redirect, useSearchParams } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";
import Error from "next/error";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import User from "@/models/User";
export type SignupFormState =
  | { visible: false } // form hidden
  | { visible: true; fromSignInError?: boolean };

const LoginForm = () => {
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [showSignupForm, setShowSignupForm] = useState<SignupFormState>({
    visible: false,
  });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<React.ReactNode>(null);
  const [signUpError, setSignUpError] = useState<React.ReactNode>(null);

  const handleAuthentication = async () => {
    await signIn("google", {
      redirect: false,
      callbackUrl: "/dashboard",
    });
  };

  const handleLoginSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const result = await signIn("credentials", {
      redirect: false,
      email,
      password,
      callbackUrl: "/dashboard",
    });

    if (!result?.ok) {
      setLoginError(result?.error);
    } else if (result?.error) {
      console.error(result?.error);
    } else if (result?.ok) {
      window.location.href = result.url || "/dashboard";
    }
  };

  const handleSignUpSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const res = await fetch("/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      console.error(data.error);
      setSignUpError(data.error);
      return;
    }

    await signIn("credentials", {
      redirect: false,
      email,
      password,
      callbackUrl: "/dashboard",
    });

    window.location.href = "/dashboard";
  };

  return (
    <main>
      <div
        className={`flex flex-col items-center justify-between min-h-screen bg-white pt-18 pb-24 px-36 bg-center bg-no-repeat bg-contain`}
        style={{
          backgroundImage: "url(/images/resumate-logo.jpeg)",
        }}
      >
        <div className={`flex flex-col items-center w-full  mt-12`}>
          <div
            className={`flex flex-col items-center justify-center mb-8 text-center gap-4`}
          >
            <h2 className={`text-[18px] text-black tracking-[0.5em]`}>
              DOC SMART
            </h2>
            <h1 className={`font-bold text-[36px] leading-tight`}>
              by Dominic <br />
              Abbott
            </h1>

            {/* <Image
              className="position-absolute"
              src="/images/resumate-logo.png"
              alt="Resumate Logo"
              width={600}
              height={600}
            /> */}
          </div>
        </div>
        <div
          className={`flex flex-col w-full gap-20 ${
            showSignupForm.visible ? "items-end" : undefined
          }`}
        >
          <div
            className={`flex w-full ${
              showSignupForm.visible ? "justify-end" : "justify-between"
            }`}
          >
            {!showSignupForm.visible && (
              <button
                className="text-[18px] text-black tracking-[0.5em] border-b-2 border-black py-4 hover:text-purple-400 hover:border-purple-400 transition duration-300 active:pb-3 active:text-[16px]"
                onClick={() => {
                  setShowLoginForm((prev) => !prev);
                  setLoginError(null);
                }}
              >
                LOG IN
              </button>
            )}
            {!showLoginForm && (
              <button
                onClick={() => {
                  setShowSignupForm((prev) => ({
                    visible: !prev.visible,
                    fromSigninError: false,
                  }));
                  setSignUpError(null);
                }}
                className="text-[18px] text-black tracking-[0.5em] border-b-2 border-black py-4 hover:text-purple-400 hover:border-purple-400 transition duration-300 active:pb-3 active:text-[16px]"
              >
                SIGN UP
              </button>
            )}
          </div>
          {showLoginForm && (
            <div className="flex flex-col gap-4  w-[50%]">
              <button
                className="flex items-center justify-center gap-3 text-[18px] text-black border-2 border-black p-2 hover:text-purple-400 hover:border-purple-400 transition duration-300 active:pb-3 active:text-[16px]"
                onClick={handleAuthentication}
              >
                <img
                  src="/icons/google.svg"
                  alt="Google Icon"
                  className="w-6 h-6"
                />
                Log in with Google
              </button>
              <form
                className="flex flex-col gap-4"
                onSubmit={handleLoginSubmit}
              >
                <input
                  type="text"
                  placeholder="Username"
                  className="p-2 rounded border border-gray-400 w-full"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                  }}
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="p-2 rounded border border-gray-400 w-full"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                  }}
                />
                <button
                  type="submit"
                  className="bg-purple-500 text-white py-2 px-4 rounded w-full hover:bg-purple-600 transition duration-300"
                >
                  Submit
                </button>
                {loginError && (
                  <div className="mt-2">
                    <span className="text-red-500 text-sm">
                      {loginError} -{" "}
                      <button
                        className="underline text-purple-600"
                        onClick={() => {
                          setShowLoginForm(false);
                          setShowSignupForm((prev) => ({
                            ...prev,
                            visible: true,
                          }));
                          setLoginError(null);
                        }}
                      >
                        Create an account
                      </button>
                    </span>
                  </div>
                )}
              </form>
            </div>
          )}
          {showSignupForm.visible && (
            <div className="flex flex-col gap-4  w-[50%]">
              <button
                className="flex items-center justify-center gap-3 text-[18px] text-black border-2 border-black p-2 hover:text-purple-400 hover:border-purple-400 transition duration-300 active:pb-3 active:text-[16px]"
                onClick={handleAuthentication}
              >
                <img
                  src="/icons/google.svg"
                  alt="Google Icon"
                  className="w-6 h-6"
                />
                Sign up with Google
              </button>
              <form
                className="flex flex-col gap-4 "
                onSubmit={handleSignUpSubmit}
              >
                <input
                  type="text"
                  placeholder="Username"
                  className="p-2 rounded border border-gray-400 w-full"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                  }}
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                  }}
                  className="p-2 rounded border border-gray-400 w-full"
                />
                <button
                  type="submit"
                  className="bg-purple-500 text-white py-2 px-4 rounded w-full hover:bg-purple-600 transition duration-300"
                >
                  Submit
                </button>
              </form>
              {signUpError && (
                <div className="text-red-500 text-sm flex items-center gap-2">
                  <span>{signUpError}</span>
                  <button
                    className="underline text-purple-600"
                    onClick={() => {
                      setShowLoginForm(true);
                      setShowSignupForm((prev) => ({
                        ...prev,
                        visible: false,
                      }));
                      setSignUpError(null);
                    }}
                  >
                    Log in
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
};

export default LoginForm;
