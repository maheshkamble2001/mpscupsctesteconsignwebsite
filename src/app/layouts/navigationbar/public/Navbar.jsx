import React, { Fragment, useEffect, useState } from "react";
import { GraduationCap, LogOut, Settings, ChevronDown } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import {
  Popover,
  PopoverButton,
  PopoverPanel,
  Transition,
} from "@headlessui/react";
import { useAuthContext } from "app/contexts/auth/context";

export function Navbar() {
  const { logout } = useAuthContext();
  const navigate = useNavigate();

  // Cookies se User ka naam aur role fetch karna
  const [name, setName] = useState(Cookies.get("name"));
  const [role, setRole] = useState(Cookies.get("rolename"));

  // Login check (Agar name mojood hai cookie me toh user logged in hai)
  const isLoggedIn = !!name;

  // Background mein agar kisi ne role/name update kiya toh ye handle karega
  useEffect(() => {
    const interval = setInterval(() => {
      const cName = Cookies.get("name");
      const cRole = Cookies.get("rolename");

      if (cName !== name) setName(cName);
      if (cRole !== role) setRole(cRole);
    }, 2000);
    return () => clearInterval(interval);
  }, [name, role]);

  // Name se Profile Initials banayenge (Example: Rahul Sharma -> RS)
  const initials = name
    ? name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2)
    : "U";

  return (
    <nav className="flex w-full items-center justify-between border-b border-slate-200 bg-white px-8 py-3">
      {/* Left Section: Logo and Brand */}
      <div className="flex cursor-pointer items-center gap-3">
        <div className="flex items-center justify-center rounded-xl bg-[#0B1A30] p-2.5 text-white shadow-sm">
          <GraduationCap className="h-5 w-5 stroke-[1.5]" />
        </div>
        <div className="flex flex-col justify-center">
          <span className="mb-1 text-lg leading-none font-bold tracking-tight text-[#0B1A30]">
            PrelimsPro
          </span>
          <span className="text-[9px] leading-none font-bold tracking-[0.2em] text-slate-400 uppercase">
            UPSC · PSC
          </span>
        </div>
      </div>

      {/* Middle Section: Links centered evenly */}
      <div className="hidden items-center gap-8 md:flex">
        <Link
          to="#home"
          className="text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
        >
          Home
        </Link>
        <Link
          to="#pricing"
          className="text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
        >
          Pricing
        </Link>
        <Link
          to="/dashboards/home"
          className="text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
        >
          Dashboard
        </Link>
        <Link
          to="#admin"
          className="text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
        >
          Admin
        </Link>
      </div>

      {/* Right Section: Start Mock + Auth */}
      <div className="flex items-center justify-around gap-3">
        <Link
          to={"/exam/take"}
          className="rounded-full bg-[#FF9F1C] px-5 py-2 text-sm font-semibold text-black shadow-sm transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#F09210] hover:shadow-md"
        >
          Start Mock
        </Link>

        {!isLoggedIn ? (
          <Link
            to={"/login"}
            className="text-sm font-medium text-slate-600 transition-colors hover:text-slate-900"
          >
            Log in
          </Link>
        ) : (
          <Popover className="relative">
            <PopoverButton className="group flex items-center gap-3 rounded-full border border-transparent p-1 pr-3 transition-all outline-none hover:border-slate-200 hover:bg-slate-50">
              <div className="flex size-9 items-center justify-center rounded-full bg-[#F5A524] text-[13px] font-bold tracking-tight text-[#0A0E17] shadow-sm transition-transform duration-300 group-hover:scale-105">
                {initials}
              </div>

              <div className="hidden flex-col items-start text-left leading-tight lg:flex">
                <span className="text-[13px] font-bold tracking-tight text-slate-800 transition-colors group-hover:text-slate-900">
                  {name}
                </span>
                <span className="mt-0.5 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                  {role || "User"}
                </span>
              </div>

              <ChevronDown
                size={14}
                className="ml-1 hidden text-slate-400 transition-transform duration-200 group-hover:translate-y-0.5 lg:block"
              />
            </PopoverButton>

            <Transition
              as={Fragment}
              enter="transition duration-200 ease-out"
              enterFrom="opacity-0 translate-y-2 scale-95"
              enterTo="opacity-100 translate-y-0 scale-100"
              leave="transition duration-100 ease-in"
              leaveFrom="opacity-100 translate-y-0 scale-100"
              leaveTo="opacity-0 translate-y-2 scale-95"
            >
              <PopoverPanel className="absolute right-0 z-50 mt-3 w-56 origin-top-right overflow-hidden rounded-2xl border border-slate-100 bg-white p-1.5 shadow-xl">
                <div className="mb-1 rounded-xl bg-slate-50 px-4 py-3">
                  <p className="mb-1 text-[10px] font-bold tracking-widest text-slate-400 uppercase">
                    Active Session
                  </p>
                  <p className="truncate text-sm font-bold text-slate-800">
                    {name}
                  </p>
                </div>

                <div className="space-y-0.5 px-0.5 pt-1">
                  <Link
                    to="/settings/general"
                    className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
                  >
                    <Settings size={16} className="text-slate-400" />
                    <span>Account Settings</span>
                  </Link>

                  <button
                    onClick={() => {
                      logout();
                      navigate("/login");
                    }}
                    className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50"
                  >
                    <LogOut size={16} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </PopoverPanel>
            </Transition>
          </Popover>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
