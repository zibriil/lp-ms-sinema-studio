'use client';

import { EnvelopeIcon, MapPinIcon, PhoneIcon } from '@heroicons/react/24/solid';
import Image from 'next/image';
import {
  IconBrandInstagram,
  IconBrandTiktok,
  IconBrandWhatsapp,
} from '@tabler/icons-react';
import { Spotlight } from './ui/spotlight-new';
import { useState } from 'react';
import {
  DocumentCheckIcon,
  DocumentDuplicateIcon,
} from '@heroicons/react/24/outline';
import { motion } from 'motion/react';

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const phoneNum = '089699316647';
  const currentYear = new Date().getFullYear();

  async function handleCopy() {
    try {
      await navigator.clipboard?.writeText(phoneNum);
      setCopied(true);

      setTimeout(() => setCopied(false), 3000);
    } catch (error) {
      console.error('Gagal copy teks', error);
    }
  }

  return (
    <div className="w-full relative overflow-hidden">
      <Spotlight />
      <div className="max-w-7xl mx-auto px-6 py-8 mt-32">
        <div id="contact" className="py-12">
          <motion.div
            className="flex lg:items-center lg:justify-between lg:flex-row flex-col justify-center gap-12"
            initial={{ opacity: 0, y: 80, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              type: 'spring',
              stiffness: 120,
              damping: 12,
            }}
          >
            <div className="flex items-center gap-4">
              <div className="border border-rose-100 text-rose-600 p-3 rounded-full">
                <MapPinIcon className="size-6" />
              </div>
              <a
                href="https://maps.app.goo.gl/J2Hatvmm4EgV153R8"
                target="_blank"
                rel="noopener noreferrer"
                title="Lihat map"
              >
                <div className="max-w-xs text-lg space-y-1">
                  <div className="text-gray-500 font-medium">Alamat Studio</div>
                  Jl. Raya Pasir Putih, Pasir Putih, Kec. Sawangan, Kota Depok,
                  Jawa Barat 16514
                </div>
              </a>
            </div>

            <div className="flex items-center gap-4">
              <div className="border border-rose-100 text-rose-600 p-3 rounded-full">
                <PhoneIcon className="size-6" />
              </div>
              <button
                title={`${copied ? 'Number copied' : 'Copy number'}`}
                onClick={handleCopy}
                className="cursor-pointer"
              >
                <div className="max-w-xs text-lg space-y-1">
                  <div className="text-gray-500 text-left">Nomor HP/WA</div>
                  <div className="flex items-center gap-2">
                    <span>0896-9931-6647</span>
                    {copied ? (
                      <DocumentCheckIcon className="size-5" />
                    ) : (
                      <DocumentDuplicateIcon className="size-5" />
                    )}
                  </div>
                </div>
              </button>
            </div>

            <div className="flex items-center gap-4">
              <div className="border border-rose-100 text-rose-600 p-3 rounded-full">
                <EnvelopeIcon className="size-6" />
              </div>
              <a href="mailto:mscinema68@gmail.com" title="Kirim email">
                <div className="max-w-xs text-lg space-y-1">
                  <div className="text-gray-500">Alamat Email</div>
                  <div>mscinema68@gmail.com</div>
                </div>
              </a>
            </div>
          </motion.div>
        </div>
        <motion.div
          className="py-20 border-t border-gray-200"
          initial={{ opacity: 0, y: 80, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{
            type: 'spring',
            stiffness: 120,
            damping: 12,
          }}
        >
          <div className="flex justify-center">
            <div className="lg:max-w-2xl">
              <Image
                src="/images/logos/logo-msstudio-transparent-black.png"
                priority
                width={500}
                height={500}
                alt="Logo MS Studio"
                className="w-72 mx-auto"
              />
              <div>
                <p className="mt-4 text-2xl text-center">
                  MS Sinema Studio lahir dari kegelisahan: kenapa banyak foto
                  bagus, tapi terasa kosong? Kami percaya fotografi bukan
                  sekadar menekan tombol kamera, tapi menangkap jiwa di balik
                  setiap momen.
                </p>
                <p className="mt-4 text-2xl text-center">
                  Sejak awal berdiri, MS Sinema Studio berkomitmen untuk
                  menciptakan karya visual yang hidup, personal, dan
                  anti-mainstream. Dari portrait, prewedding, hingga brand
                  campaign, setiap frame kami buat seolah sebuah adegan
                  film—penuh emosi, cerita, dan karakter.
                </p>
              </div>
              <div className="flex md:flex-row flex-col md:gap-16 gap-8 mt-8">
                <ul className="flex justify-center items-center w-full gap-6">
                  <li>
                    <a
                      href="https://www.instagram.com/studiosawangan"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block border-2 p-3 rounded-full hover:bg-rose-200 transition-colors duration-300"
                      title="Instagram"
                    >
                      {/* <Instagram /> */}
                      <IconBrandInstagram />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.tiktok.com/@studiosawangan"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block border-2 p-3 rounded-full hover:bg-rose-200 transition-colors duration-300"
                      title="Tiktok"
                    >
                      <IconBrandTiktok />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://wa.me/6289699316647"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block border-2 p-3 rounded-full hover:bg-rose-200 transition-colors duration-300"
                      title="WhatsApp"
                    >
                      {/* <WhatsApp /> */}
                      <IconBrandWhatsapp />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <div className="bg-[#c7a07a] flex justify-center p-6 text-center">
        <p>
          Copyright &copy; {currentYear} <strong>MS Sinema Studio</strong>. All
          rights reserved.
        </p>
      </div>
    </div>
  );
}
