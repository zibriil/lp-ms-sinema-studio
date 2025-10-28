'use client';

import * as motion from 'motion/react-client';
import { PlayIcon, XMarkIcon } from '@heroicons/react/24/solid';
import Image from 'next/image';
import { useRef, useState } from 'react';

export default function About() {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handlePlay = () => {
    setIsPlaying(true);
    setTimeout(() => {
      videoRef.current?.play();
    }, 100); // beri sedikit delay biar mount dulu
  };

  const handleClose = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0; // reset ke awal
    }
    setIsPlaying(false);
  };

  return (
    <section id="about-us" className="w-full mt-16 mb-32">
      <div className="max-w-7xl mx-auto p-6">
        <div className="my-16 grid lg:grid-cols-2 grid-cols-1 mx-auto w-full gap-8 items-center">
          <motion.div
            className="lg:order-2 lg:text-right"
            initial={{ opacity: 0, y: 80, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              type: 'spring',
              stiffness: 120,
              damping: 12,
            }}
          >
            <div className="mb-6">
              <span className="lg:text-xl text-lg bg-rose-600 text-white font-bold uppercase mb-1 tracking-wide w-fit">
                Tentang Kami
              </span>
              <h2 className="uppercase lg:text-5xl md:text-4xl text-3xl font-extrabold lg:leading-14">
                Cerita Kami Dimulai Dari Cahaya
              </h2>
            </div>
            <div className="lg:text-xl text-lg space-y-3">
              <p>
                MS Sinema Studio lahir dari kegelisahan: kenapa banyak foto
                bagus, tapi terasa kosong? Kami percaya fotografi bukan sekadar
                menekan tombol kamera, tapi menangkap jiwa di balik setiap
                momen.
              </p>
              <p>
                Sejak awal berdiri, MS Sinema Studio berkomitmen untuk
                menciptakan karya visual yang hidup, personal, dan
                anti-mainstream. Dari portrait, prewedding, hingga brand
                campaign, setiap frame kami buat seolah sebuah adegan film—penuh
                emosi, cerita, dan karakter.
              </p>
            </div>
          </motion.div>
          <div className="relative">
            {!isPlaying && (
              <div className="group absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <span className="absolute h-18 w-18 group-hover:animate-ping rounded-full bg-rose-600 opacity-75 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></span>
                <motion.button
                  aria-label="play button"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.8 }}
                  onClick={handlePlay}
                  className="flex relative bg-rose-600 p-4 rounded-full cursor-pointer"
                >
                  <PlayIcon className="size-10 text-white" />
                </motion.button>
              </div>
            )}

            {isPlaying && (
              <button
                aria-label="close button"
                onClick={handleClose}
                className="absolute top-4 right-4 z-30 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition"
              >
                <XMarkIcon className="size-6" />
              </button>
            )}
            {/* <div className="bg-gray-200 grid grid-cols-2"> */}
            <div className="bg-gray-200">
              {isPlaying ? (
                <video
                  ref={videoRef}
                  className="col-span-2 w-full h-full object-cover"
                  controls
                >
                  <source
                    src="/videos/ms-publishing-revisi-ke3.mp4"
                    type="video/mp4"
                  />
                  Browser kamu tidak mendukung video tag.
                </video>
              ) : (
                <>
                  <Image
                    src="/images/about/ms-studio-setup-03.jpg"
                    className="object-cover w-full h-full"
                    width={500}
                    height={500}
                    alt="MS Studio"
                  />
                  {/* <Image
                    src="/images/about/ms-studio-setup-01.jpg"
                    className="object-cover w-full h-full"
                    width={500}
                    height={500}
                    alt="MS Studio"
                  />
                  <Image
                    src="/images/about/ms-studio-setup-02.jpg"
                    className="object-cover w-full h-full"
                    width={500}
                    height={500}
                    alt="MS Studio"
                  /> */}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
