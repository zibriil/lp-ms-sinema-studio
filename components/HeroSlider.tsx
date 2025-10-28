'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/solid';

const slides = [
  {
    imgUrl: '/images/hero-slider/slider-01.jpg',
  },
  {
    imgUrl: '/images/hero-slider/slider-02.jpg',
  },
  {
    imgUrl: '/images/hero-slider/slider-03.jpg',
  },
  {
    imgUrl: '/images/hero-slider/slider-04.jpg',
  },
  {
    imgUrl: '/images/hero-slider/slider-05.jpg',
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0); // 1 = next, -1 = prev

  const nextSlide = () => {
    setCurrent(prev => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrent(prev => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrent(index);
  };

  // Ambil 2 slide: current & next
  const visibleSlides = [
    slides[current],
    slides[(current + 1) % slides.length],
  ];

  return (
    <div className="relative lg:h-full md:h-[120vh] h-[75vh] w-full overflow-hidden">
      <div className="flex h-full w-full">
        {visibleSlides.map(slide => (
          <motion.div
            key={slide.imgUrl}
            className="relative w-1/2 h-full"
            // initial={{ x: direction > 0 ? 150 : -500 }}
            // animate={{ x: 0 }}
            // exit={{ x: direction > 0 ? -150 : 150 }}
            // transition={{
            //   type: 'spring',
            //   stiffness: 120, // semakin besar makin "keras"
            //   damping: 12, // semakin kecil makin mantul
            //   mass: 0.8, // bisa diatur biar lembut
            // }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              type: 'spring',
              stiffness: 120,
              damping: 10,
            }}
          >
            <Image
              src={slide.imgUrl}
              alt="MS Sinema Studio Image"
              fill
              className="object-cover w-full h-full"
              sizes="(max-width: 768px) 100vw, 
           (max-width: 1200px) 50vw, 
           33vw"
            />
            {/* <div className="absolute inset-0 bg-black/40" /> */}
          </motion.div>
        ))}
      </div>

      <div className="absolute bottom-8 left-0 right-0 flex justify-center space-x-3">
        {slides.map((_, index) => (
          <button
            role="button"
            key={index}
            name="dot button"
            aria-label="dot button"
            onClick={() => goToSlide(index)}
            className={`w-4 h-4 rounded-full transition ${
              index === current ? 'bg-rose-600' : 'bg-white/60'
            }`}
          />
        ))}
      </div>

      <div className="hidden md:block lg:block">
        <button
          role="button"
          name="arrow left button"
          aria-label="arrow left button"
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/40 hover:bg-white/60 text-black rounded-full p-3"
        >
          <ChevronLeftIcon className="size-6" />
        </button>
        <button
          role="button"
          name="arrow right button"
          aria-label="arrow left button"
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/40 hover:bg-white/60 text-black rounded-full p-3"
        >
          <ChevronRightIcon className="size-6" />
        </button>
      </div>
    </div>
  );
}
