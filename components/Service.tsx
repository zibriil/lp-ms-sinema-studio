'use client';

import { motion } from 'motion/react';
import { Carousel, Card } from '@/components/ui/apple-cards-carousel';

const DummyContent = () => {
  return (
    <>
      {[...new Array(3).fill(1)].map((_, index) => {
        return (
          <div
            key={'dummy-content' + index}
            className="bg-[#F5F5F7] dark:bg-neutral-800 p-8 md:p-14 rounded-3xl mb-4"
          >
            <p className="text-neutral-600 dark:text-neutral-400 text-base md:text-2xl font-sans max-w-3xl mx-auto">
              <span className="font-bold text-neutral-700 dark:text-neutral-200">
                The first rule of Apple club is that you boast about Apple club.
              </span>{' '}
              Keep a journal, quickly jot down a grocery list, and take amazing
              class notes. Want to convert those notes to text? No problem.
              Langotiya jeetu ka mara hua yaar is ready to capture every
              thought.
            </p>
            <img
              src="https://assets.aceternity.com/macbook.png"
              alt="Macbook mockup from Aceternity UI"
              height="500"
              width="500"
              className="md:w-1/2 md:h-1/2 h-full w-full mx-auto object-contain"
            />
          </div>
        );
      })}
    </>
  );
};

export default function Service() {
  const data = [
    {
      title: 'Photo Prewedding',
      src: '/images/service/ms-studio-prewedding.avif',
      // category: 'Tester',
      // content: <DummyContent />,
    },
    {
      title: 'Photo Wedding',
      src: '/images/service/ms-studio-wedding.avif',
      // category: 'Tester',
      // content: <DummyContent />,
    },
    {
      title: 'Photobooth',
      src: '/images/service/ms-studio-photobooth.avif',
      // category: 'Tester',
      // content: <DummyContent />,
    },
    {
      title: 'Event Photography',
      src: '/images/service/ms-studio-event-photography.avif',
      // category: 'Tester',
      // content: <DummyContent />,
    },
    {
      title: 'Self Photo',
      src: '/images/service/ms-studio-self-photo.avif',
      // category: 'Tester',
      // content: <DummyContent />,
    },
    {
      title: 'Pas Photo',
      src: '/images/service/ms-studio-pas-photo.avif',
      // category: 'Tester',
      // content: <DummyContent />,
    },
    {
      title: 'Photo Product',
      src: '/images/service/ms-studio-photo-product.avif',
      // category: 'Tester',
      // content: <DummyContent />,
    },
  ];

  const cards = data.map((card, index) => (
    <Card key={card.src} card={card} index={index} />
  ));

  return (
    <section id="service" className="w-full lg:pl-10 pl-6 py-6 mb-40">
      <motion.div
        className="max-w-7xl mx-auto lg:pr-12 pr-6"
        initial={{ opacity: 0, y: 80, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{
          type: 'spring',
          stiffness: 120,
          damping: 12,
        }}
      >
        <div className="flex lg:flex-row flex-col lg:items-center gap-3">
          <div className="max-w-3xl">
            <span className="lg:text-xl text-lg bg-rose-600 text-white font-bold uppercase mb-1 tracking-wide w-fit">
              Layanan Kami
            </span>
            <h2 className="lg:text-5xl md:text-4xl text-3xl uppercase font-extrabold lg:leading-14">
              Dari Personal hingga Brand, Semua Bisa Jadi Masterpiece
            </h2>
          </div>
          <div className="lg:text-2xl md:text-xl text-lg font-semibold">
            Setiap momen punya gaya. Kami hadir untuk menjadikannya visual yang
            tak terlupakan.
          </div>
        </div>
      </motion.div>
      <Carousel items={cards} />
    </section>
  );
}
