"use client";

import React, { useState, Fragment } from "react";
import {
  Dialog,
  DialogPanel,
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
} from "@headlessui/react";
import {
  Bars3Icon,
  XMarkIcon,
  UserCircleIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";


const navigation = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Products", href: "/products" },
  { name: "Appointment", href: "/appointment" },
  { name: "Contact Us", href: "/contactUs" },
];

export default function NavbarClient({ user }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <nav className="mx-auto flex w-full items-center justify-between px-6 py-4 lg:px-8">
        {/* Logo */}
        <div className="flex flex-1">
          <Link href="/" className="flex items-center gap-2">
            <img
              alt="Logo"
              src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=600"
              className="h-8 w-auto"
            />
            <span className="font-semibold text-indigo-600 hidden sm:block">
              Manglam EyeCare
            </span>
          </Link>
        </div>

        {/* Links */}
        <div className="hidden lg:flex lg:gap-x-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`text-sm font-medium transition-colors ${
                pathname === item.href
                  ? "text-indigo-600"
                  : "text-gray-700 hover:text-indigo-600"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Right Section */}
        <div className="flex flex-1 items-center justify-end gap-5">
          {/* Cart */}
          <div className="relative cursor-pointer">
            <svg
              width="20"
              height="20"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M.583.583h2.333l1.564 7.81a1.17 1.17 0 0 0 1.166.94h5.67a1.17 1.17 0 0 0 1.167-.94l.933-4.893H3.5m2.333 8.75a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0m6.417 0a.583.583 0 1 1-1.167 0 .583.583 0 0 1 1.167 0"
                stroke="#615fff"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="absolute -top-2 -right-3 text-xs text-white bg-indigo-500 w-[18px] h-[18px] rounded-full flex items-center justify-center">
              3
            </span>
          </div>

          {/* Profile / Login */}
          <div className="hidden lg:flex">
            {user ? (
              <Menu as="div" className="relative">
                <MenuButton className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100">
                  <UserCircleIcon className="h-6 w-6 text-gray-600" />
                  <span className="truncate max-w-[100px]">{user.name}</span>
                </MenuButton>
                <Transition
                  as={Fragment}
                  enter="transition ease-out duration-100"
                  enterFrom="transform opacity-0 scale-95"
                  enterTo="transform opacity-100 scale-100"
                  leave="transition ease-in duration-75"
                  leaveFrom="transform opacity-100 scale-100"
                  leaveTo="transform opacity-0 scale-95"
                >
                  <MenuItems className="absolute right-0 mt-2 w-48 origin-top-right rounded-md bg-white shadow-lg ring-1 ring-black/5 focus:outline-none z-50">
                    <MenuItem>
                      {({ active }) => (
                        <div
                          className={`block px-4 py-2 text-sm ${
                            active ? "bg-gray-100" : ""
                          }`}
                        >
                          {user.name}
                        </div>
                      )}
                    </MenuItem>
                    <MenuItem>
                      {({ active }) => (
                        <div
                          className={`block px-4 py-2 text-sm ${
                            active ? "bg-gray-100" : ""
                          }`}
                        >
                          {user.email}
                        </div>
                      )}
                    </MenuItem>
                    <MenuItem>
                      {({ active }) => (
                        <button
                          onClick={async () => {
                            const res=await fetch("/api/auth/logOut", { method: "POST" });
                            const {message} = await res.json();
                            toast.success(message);
                            
                            router.push('/'); // redirect to home/login
                            router.refresh();
                          }}
                          className={`block w-full text-left px-4 py-2 text-sm ${
                            active ? "bg-gray-100" : ""
                          }`}
                        >
                          Log out
                        </button>
                      )}
                    </MenuItem>
                  </MenuItems>
                </Transition>
              </Menu>
            ) : (
              <Link
                href="/auth/login"
                className="cursor-pointer px-6 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full text-sm"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden -m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700 hover:bg-gray-100"
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
     
        <AnimatePresence>
      {mobileMenuOpen && (
        <Dialog
          open={mobileMenuOpen}
          onClose={setMobileMenuOpen}
          className="relative z-50 lg:hidden"
        >
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/40"
          />

          {/* Sliding Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-y-0 right-0 flex w-80 max-w-sm bg-white shadow-xl"
          >
            <div className="flex flex-col w-full">
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b">
                {user ? (
                  <h2
                    className="text-lg font-semibold truncate max-w-[200px]"
                    title={user.name}
                  >
                    Hi, {user.name}
                  </h2>
                ) : (
                  
                    <span className="font-semibold text-indigo-600">
                      Manglam EyeCare
                    </span>
                  
                )}

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-md text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto px-4">
                {/* Navigation */}
                <div className="space-y-2 py-6">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block rounded-lg px-3 py-2 text-base font-medium transition ${
                        pathname === item.href
                          ? "text-indigo-600 bg-gray-50"
                          : "text-gray-700 hover:bg-gray-100"
                      }`}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>

                {/* User Section */}
                <div className="py-6 border-t space-y-2">
                  {user ? (
                    <>
                      <div
                        className="block rounded-lg px-3 py-2 text-base font-medium text-gray-700 truncate"
                        title={user.name}
                      >
                        {user.name}
                      </div>
                      <div
                        className="block rounded-lg px-3 py-2 text-base font-medium text-gray-500 truncate"
                        title={user.email}
                      >
                        {user.email}
                      </div>
                      <button
                        onClick={async () => {
                          const res = await fetch("/api/auth/logOut", {
                            method: "POST",
                          });
                          const { message } = await res.json();
                          toast.success(message);

                          setMobileMenuOpen(false);
                          router.push("/");
                          router.refresh();
                        }}
                        className="block w-full text-left rounded-lg px-3 py-2 text-base font-medium text-gray-700 hover:bg-gray-100 transition"
                      >
                        Log out
                      </button>
                    </>
                  ) : (
                    <Link
                      href="/auth/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block w-full text-center rounded-lg px-3 py-2 text-base font-medium text-white bg-indigo-500 hover:bg-indigo-600 transition"
                    >
                      Login
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </Dialog>
      )}
    </AnimatePresence>
      
    </div>
  );
}
