'use client';

import { motion } from 'motion/react';
import { CheckBadgeIcon, CheckIcon } from '@heroicons/react/24/solid';

function Price() {
  const plans = [
    {
      name: 'Hemat',
      price: '4.500K',
      features: [
        'Dokumentasi Akad + Resepsi (6 jam)',
        '1 Fotografer + 1 Videografer',
        'Album cetak 20x30 cm (20 halaman)',
        'Highlight video 3–5 menit',
        'Photobooth 2 jam (unlimited print 4R)',
        'Properti photobooth standar',
      ],
      highlight: false,
    },
    {
      name: 'Favorit',
      price: '7.500K',
      features: [
        'Dokumentasi Full Day (akad + resepsi)',
        '2 Fotografer + 1 Videografer',
        'Album cetak 30x30 cm (30 halaman)',
        'Highlight video 5–7 menit',
        'Photobooth 3 jam (unlimited print 4R + File Digital)',
        'Backdrop custom sesuai tema',
        'Properti photobooth lengkap',
        'Bonus prewedding indoor (2 jam)',
      ],
      highlight: true,
    },
    {
      name: 'Eksklusif',
      price: '11.000K',
      features: [
        'Dokumentasi Full Day (akad + resepsi hingga selesai)',
        '2 Fotografer + 2 Videografer + drone footage',
        'Album cetak 30x40 cm (40 halaman)',
        'Cinematic wedding film 10–15 menit',
        'Photobooth 5 jam (unlimited print + online gallery)',
        'Backdrop custom + dekorasi tambahan',
        'Properti photobooth premium (kayu/akrilik)',
        'Kanvas foto 60x90 cm',
        'Bonus prewedding outdoor (2 jam)',
      ],
      highlight: false,
    },
  ];

  return (
    <section id="price" className="w-full bg-neutral-100 mb-52 py-12">
      <div className="relative max-w-7xl mx-auto p-6">
        <motion.div
          className="max-w-3xl mx-auto lg:mb-24 md:mb-16 mb-12"
          initial={{ opacity: 0, y: 80, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{
            type: 'spring',
            stiffness: 120,
            damping: 12,
          }}
        >
          <div className="text-center">
            <span className="lg:text-xl text-lg bg-rose-600 text-white font-bold uppercase tracking-wide">
              Harga Paket
            </span>
            <h2 className="lg:text-5xl md:text-4xl text-3xl uppercase font-extrabold lg:leading-14 mb-3">
              Paket Bundling Wedding + Photobooth
            </h2>
            <p className="lg:text-2xl md:text-xl text-lg font-semibold">
              Satu paket, dua kenangan: momen sakral + keseruan instan dalam
              satu harga spesial
            </p>
          </div>
        </motion.div>
        <div className="grid lg:grid-cols-3 grid-cols-1 lg:gap-6 md:gap-20 gap-16">
          {plans.map(plan => (
            <motion.div
              key={plan.name}
              whileHover={{ scale: plan.highlight ? 1.05 : 1.03 }}
              whileTap={{ scale: 0.8 }}
              className={`relative shadow-lg transition-all bg-white border border-neutral-200 ${
                plan.highlight && ' scale-105 shadow-2xl z-10'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-rose-600 text-white px-3 py-1.5 rounded-full text-xs font-medium shadow-md flex items-center gap-x-1">
                  <span>Best Seller</span>
                  <CheckBadgeIcon className="size-3" />
                </div>
              )}
              <div className="text-center space-y-8">
                <h4 className="uppercase text-lg font-bold tracking-wider bg-black text-white w-full py-6 mx-auto">
                  Paket {plan.name}
                </h4>
                <div className="text-5xl font-extrabold py-6">
                  <span className="text-2xl">Rp</span> {plan.price}
                </div>
              </div>
              <div className="p-6">
                <a
                  href={`https://wa.me/6289699316647?text=Halo,%20Saya%20ingin%20memesan%20Paket%20${plan.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`Pilih paket ${plan.name}`}
                  className={`w-full inline-block px-6 py-5 text-center font-semibold uppercase ${
                    plan.highlight
                      ? 'bg-gradient-to-tr from-black to-rose-600 text-white shadow-xl'
                      : 'border-2'
                  }`}
                >
                  Pilih Paket
                </a>
              </div>
              <ul className="p-6 space-y-3 text-lg">
                {plan.features.map(feature => (
                  <li className="flex items-center gap-3" key={feature}>
                    <CheckIcon className="size-6 flex-none text-rose-600" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Price;
