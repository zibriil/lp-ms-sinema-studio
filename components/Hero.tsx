'use client';
// import Image from 'next/image';
import Link from 'next/link';

import { motion } from 'motion/react';
import { CheckCircleIcon, PhotoIcon } from '@heroicons/react/24/outline';
import { Carousel } from './ui/carousel';

export default function Hero() {
  const slideData = [
    {
      title: 'MS Sinema Asset',
      src: '/images/hero-slider/slider-01.jpg',
    },
    {
      title: 'MS Sinema Asset',
      src: '/images/hero-slider/slider-02.jpg',
    },
    {
      title: 'MS Sinema Asset',
      src: '/images/hero-slider/slider-03.jpg',
    },
    {
      title: 'MS Sinema Asset',
      src: '/images/hero-slider/slider-04.jpg',
    },
    {
      title: 'MS Sinema Asset',
      src: '/images/hero-slider/slider-05.jpg',
    },
  ];

  return (
    <section className="w-full relative min-h-screen bg-[#c7a07a] py-6">
      <div className="max-w-7xl mx-auto p-6 grid lg:grid-cols-5 grid-cols-1 lg:gap-3 gap-12">
        <motion.div
          // initial={{
          //   opacity: 0,
          //   y: 20,
          // }}
          // animate={{
          //   opacity: 1,
          //   y: [20, -5, 0],
          // }}
          // transition={{
          //   duration: 0.5,
          //   ease: [0.4, 0.0, 0.2, 1],
          // }}
          initial={{ opacity: 0, y: 80, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{
            type: 'spring',
            stiffness: 120,
            damping: 12,
          }}
          className="w-full relative z-10 lg:col-span-3"
        >
          <h1 className="lg:text-5xl md:text-4xl text-3xl font-extrabold uppercase lg:leading-16 md:leading-14 leading-12 lg:text-left text-center">
            Kami <span className="bg-black text-white">Tidak Hanya</span>{' '}
            Mengambil Foto, Kami{' '}
            <span className="bg-black text-white">Menangkap Jiwa Cerita.</span>
          </h1>
          <p className="text-xl font-semibold max-w-2xl mt-6 mb-12 lg:text-left text-center lg:mx-0 mx-auto">
            Bukan sekadar senyum di depan kamera, tapi momen yang hidup
            selamanya. Studio kami menciptakan karya visual yang berani,
            emosional, dan anti-basi.
          </p>

          <div className="w-full inline-flex lg:flex-row md:flex-row flex-col lg:items-start lg:justify-start items-center justify-center gap-6">
            <a
              href="https://wa.me/6289699316647"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white px-6 py-5 font-semibold uppercase border-2 group hover:-translate-y-2 transition-transform duration-300 shadow-xl"
            >
              <CheckCircleIcon className="size-6 group-hover:text-rose-600" />
              <span>Booking Sekarang</span>
            </a>
            <Link
              href="/#gallery"
              className="inline-flex items-center gap-3 bg-white px-6 py-5 font-semibold uppercase border-2 group hover:-translate-y-2 transition-transform duration-300 shadow-xl"
            >
              <PhotoIcon className="size-6 group-hover:text-rose-600" />
              <span>Lihat Gallery</span>
            </Link>
          </div>

          {/* <div className="flex justify-between w-full gap-8 mt-28">
            <p className="text-left text-xl w-xs">
              Bukan sekadar senyum di depan kamera, tapi momen yang hidup
              selamanya.
            </p>
            <p className="text-right text-xl w-xs">
            </p>
          </div> */}
        </motion.div>
        <div className="relative overflow-hidden w-full h-full pt-2 pb-14 lg:col-span-2">
          {/* <HeroSlider /> */}
          <Carousel slides={slideData} />
        </div>
      </div>
    </section>
  );
}
