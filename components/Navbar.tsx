'use client';

import { Bars2Icon, XMarkIcon } from '@heroicons/react/24/solid';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import * as motion from 'motion/react-client';
import Portal from './Portal';
import { AnimatePresence } from 'motion/react';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '/#service', label: 'Service' },
    { href: '#price', label: 'Price' },
    { href: '/#gallery', label: 'Gallery' },
    { href: '/#about-us', label: 'About Us' },
    { href: '/#contact', label: 'Contact' },
  ];

  return (
    <nav className="w-full bg-[#c7a07a] md:px-12 md:py-8 p-6">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div>
          <Link href="/">
            <Image
              src="/images/logos/logo-msstudio-transparent-black.png"
              width={500}
              height={500}
              priority
              alt="Logo MS Studio"
              className="object-cover w-44"
            />
          </Link>
        </div>
        <div className="lg:hidden">
          <button
            aria-labelledby="menu button"
            onClick={() => setIsOpen(open => !open)}
            className="relative w-10 h-10 flex flex-col justify-center items-center"
          >
            <Bars2Icon className="size-10" />
          </button>
        </div>

        {/* Desktop */}
        <div className="hidden lg:block">
          <ul className="flex gap-8 uppercase font-bold">
            {navLinks.map(item => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="hover:text-white transition-colors duration-300"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Tablet & Mobile */}
        <AnimatePresence>
          {isOpen && (
            <Portal>
              {/* Overlay */}
              <motion.div
                className="fixed inset-0 bg-black/50 z-50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
              >
                {/* Sidebar */}
                <motion.div
                  className="absolute right-0 top-0 h-full md:min-w-xs min-w-72 bg-white shadow-xl p-6"
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{
                    type: 'spring',
                    stiffness: 120,
                    damping: 18,
                    mass: 0.9,
                  }}
                  onClick={e => e.stopPropagation()} // cegah close pas klik dalam
                >
                  {/* Tombol Close */}
                  <button className="mt-6" onClick={() => setIsOpen(false)}>
                    <XMarkIcon className="size-8" />
                  </button>

                  {/* Menu Items dengan staggered animation */}
                  <motion.ul
                    className="flex flex-col gap-6 text-xl mt-8 font-semibold"
                    initial="hidden"
                    animate="show"
                    exit="hidden"
                    variants={{
                      hidden: { opacity: 0, x: 30 },
                      show: {
                        opacity: 1,
                        x: 0,
                        transition: {
                          staggerChildren: 0.1,
                          delayChildren: 0.2,
                        },
                      },
                    }}
                  >
                    {navLinks.map(item => (
                      <motion.li
                        key={item.label}
                        variants={{
                          hidden: { opacity: 0, x: 30 },
                          show: { opacity: 1, x: 0 },
                        }}
                      >
                        <Link href={item.href}>{item.label}</Link>
                      </motion.li>
                    ))}
                  </motion.ul>
                </motion.div>
              </motion.div>
            </Portal>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}

export default Navbar;
