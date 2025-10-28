'use client';

import { useState } from 'react';
import { Lightbox } from 'yet-another-react-lightbox';
import { Zoom } from 'yet-another-react-lightbox/plugins';
import { ColumnsPhotoAlbum } from 'react-photo-album';
import { motion } from 'motion/react';
import slides from '@/data/slides';

import 'yet-another-react-lightbox/styles.css';
import 'react-photo-album/columns.css';
import { ArrowDownIcon } from '@heroicons/react/24/solid';

export default function Gallery() {
  const BATCH_SIZE = 10;
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);
  const visiblePhotos = slides.slice(0, visibleCount);
  const [index, setIndex] = useState(-1);

  return (
    <section id="gallery" className="w-full mb-72">
      <div className="max-w-7xl mx-auto p-6">
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{
            type: 'spring',
            stiffness: 120,
            damping: 12,
          }}
        >
          <div className="flex lg:flex-row flex-col items-center gap-3 mb-16">
            <div className="max-w-3xl">
              <span className="lg:ms-auto lg:text-xl text-lg bg-rose-600 text-white uppercase font-bold mb-1 tracking-wide">
                Gallery Foto
              </span>
              <h2 className="lg:text-5xl md:text-4xl text-3xl uppercase font-extrabold lg:leading-14">
                Visual Bicara Lebih Keras Dari Kata
              </h2>
            </div>
            <p className="lg:text-2xl md:text-xl text-lg font-semibold">
              Setiap foto adalah cerita. <br /> Scroll ke bawah, biarkan mata
              Anda jatuh cinta
            </p>
          </div>
        </motion.div>

        <ColumnsPhotoAlbum
          photos={visiblePhotos}
          columns={3}
          onClick={({ index: current }) => setIndex(current)}
        />

        <Lightbox
          index={index}
          slides={slides}
          open={index >= 0}
          plugins={[Zoom]}
          close={() => setIndex(-1)}
        />

        {visibleCount < slides.length && (
          <button
            name="arrow down button"
            aria-label="load more"
            onClick={() => setVisibleCount(prev => prev + 10)}
            className="flex items-center gap-3 p-3 border-2 border-rose-600 text-xl font-semibold cursor-pointer group hover:bg-rose-600 mx-auto mt-16 transition-colors duration-300"
            title="Load more"
          >
            <ArrowDownIcon className="md:size-8 size-6 text-rose-600 group-hover:text-white" />
          </button>
        )}
      </div>
    </section>
  );
}
