'use client';

import { motion } from 'motion/react';
import { DirectionAwareHover } from '@/components/ui/direction-aware-hover';
import Image from 'next/image';
import { IconBrandWhatsapp } from '@tabler/icons-react';

function Theme() {
  const images = [
    { url: '/images/theme/msstudio-setup-yellow.jpg' },
    { url: '/images/theme/msstudio-setup-blue.jpg' },
    { url: '/images/theme/msstudio-setup-red.jpg' },
  ];

  return (
    <section id="ms-studio-setup" className="w-full mb-40">
      <div className="flex justify-center md:mb-8 mb-6 bg-black">
        <Image
          src="/images/logos/logo-msstudio-transparent-white.png"
          width={500}
          height={500}
          className="w-64"
          alt="MS Sinema Studio Logo"
        />
      </div>
      <motion.div
        className="max-w-7xl mx-auto p-6"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{
          type: 'spring',
          stiffness: 70,
          damping: 15,
        }}
      >
        <div className="w-full flex flex-wrap justify-center items-center lg:flex-row flex-col">
          {images.map(img => (
            <DirectionAwareHover key={img.url} imageUrl={img.url}>
              <a
                href="https://wa.me/6289699316647"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex gap-2 border-2 px-5 py-4 uppercase font-semibold tracking-wide hover:bg-white/25 transition-colors duration-300"
              >
                <IconBrandWhatsapp />
                <span>Hubungi Admin</span>
              </a>
            </DirectionAwareHover>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default Theme;
