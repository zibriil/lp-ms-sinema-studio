import { CheckCircleIcon } from '@heroicons/react/24/solid';

function CTA() {
  return (
    <section className="w-full relative bg-black lg:mt-48 mt-80">
      <div>
        {/* Overlay gradient */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent 
                  transition-opacity duration-700 group-hover:opacity-80"
        />

        {/* Glow blur */}
        <div className="absolute inset-0 flex items-center justify-center transition duration-700">
          <div
            className="w-[450px] h-[450px] rounded-full bg-cyan-400/20 blur-3xl 
                    transition-all duration-700 group-hover:scale-125 group-hover:bg-cyan-400/30"
          />
        </div>
        <div className="max-w-7xl mx-auto lg:px-15 px-8 py-24 grid lg:grid-cols-3 grid-cols-1 gap-44 justify-center relative">
          <div className="w-full h-full md:col-span-1">
            <img
              src="/images/cta/ms-studio-cta.jpg"
              loading="lazy"
              className="object-cover lg:w-sm w-xs absolute lg:-top-22 -top-44 lg:left-63 left-[50%] transform -translate-x-1/2"
              alt="MS Studio Asset"
            />
          </div>
          <div className="relative text-white md:col-span-2">
            <h2 className="md:text-5xl text-3xl font-extrabold uppercase md:leading-14 leading-normal">
              Siap Punya Foto yang Nggak Ada Duanya?
            </h2>
            <p className="md:text-xl text-lg font-semibold mt-6 mb-10">
              Slot terbatas setiap bulannya karena kami lebih mementingkan
              kualitas daripada kuantitas. Jangan tunggu momen lewat begitu
              saja.
            </p>
            <a
              href="https://wa.me/6289699316647"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 uppercase px-6 py-5 bg-white text-rose-600 font-bold border-2 border-rose-600  group hover:-translate-y-2 transition-transform duration-300"
            >
              <CheckCircleIcon className="size-6" />
              <span>Amankan Jadwal Saya</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CTA;
