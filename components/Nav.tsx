"use client";
import { signOut } from "next-auth/react";
import React from "react";

const Nav = () => {
  return (
    <nav className="flex justify-between items-center px-8">
      <p>ResuMate</p>
      <button
        onClick={() => {
          signOut({ callbackUrl: "/" });
        }}
        className="text-[12px] text-black tracking-[0.5em] border-b-2 border-black py-4 hover:text-purple-400 hover:border-purple-400 transition duration-300 active:pb-3 active:text-[16px]"
      >
        SIGN OUT
      </button>
    </nav>
  );
};

export default Nav;
