'use client';

import { motion } from 'motion/react';
import {
  BoltIcon,
  PaintBrushIcon,
  PhotoIcon,
} from '@heroicons/react/24/outline';

function WhyUs() {
  const points = [
    {
      title: 'Kreatif Tanpa Tatas',
      subtitle: 'Setiap sesi dipersonalisasi dengan konsep unik.',
      icon: <PaintBrushIcon className="size-6" />,
    },
    {
      title: 'Energi yang Hidup',
      subtitle: 'Bukan foto kaku, tapi karya penuh ekspresi.',
      icon: <BoltIcon className="size-6" />,
    },
    {
      title: 'Hasil Cetak & Digital Premium',
      subtitle: 'Karena memori indah pantas tampil elegan.',
      icon: <PhotoIcon className="size-6" />,
    },
  ];

  return (
    <section id="why-us" className="w-full mb-48 bg-gray-100 py-12">
      <div className="max-w-7xl p-6 mx-auto">
        <motion.div
          className="grid lg:grid-cols-2 grid-cols-1 justify-center items-center gap-12"
          initial={{ opacity: 0, y: 80, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{
            type: 'spring',
            stiffness: 120,
            damping: 12,
          }}
        >
          <div className="">
            <span className="md:text-xl text-lg bg-rose-600 text-white font-bold uppercase mb-1 tracking-wide w-fit">
              Kenapa Harus Kami?
            </span>
            <h2 className="lg:text-5xl md:text-4xl text-3xl uppercase font-extrabold lg:leading-14">
              {/* Bosan dengan foto yang terasa sama semua? */}
              Kami Tidak Sekadar Memotret
            </h2>
            <p className="md:text-2xl text-lg font-semibold mt-3">
              {/* Kami hadir untuk merobek pola lama */}
              Karena foto bagus itu mudah. Foto yang berkarakter, itu seni.
            </p>
          </div>
          <div className="">
            <ul className="space-y-4">
              {points.map(point => (
                <li key={point.title} className="flex items-center gap-6">
                  <div className="bg-linear-65 from-black to-rose-600 text-white p-4">
                    {point.icon}
                  </div>
                  <div className="md:space-y-1">
                    <h3 className="md:text-2xl text-xl font-bold">
                      {point.title}
                    </h3>
                    <p className="md:text-lg text-base font-semibold">
                      {point.subtitle}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default WhyUs;
