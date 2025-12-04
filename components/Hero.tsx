import Image from 'next/image'

export default function Hero() {
  return (
    <section 
      id="home" 
      className="hero flex items-start pl-12 flex-col justify-center h-[35vh] md:h-screen bg-cover bg-no-repeat bg-center"
      style={{ backgroundImage: 'url(/img/ayesha-hairsalon-main.jpeg)' }}
    >
      <h1 className="font-cinzel text-3xl md:text-5xl font-light text-white drop-shadow-md">
        blonde
        <br />
        & highlight
      </h1>
      <h4 className="hidden md:block font-cinzel text-white font-light mt-4">
        divide your uniqueness by your hairs in style
      </h4>
      <button className="text-white bg-black border-none mt-8 px-6 py-4 uppercase">
        our services
      </button>
      <div className="hidden xl:block font-cinzel text-white mt-8 bg-black px-4 py-8 max-w-[270px]">
        <h4 className="text-2xl font-thin">your first visit?</h4>
        <p className="my-5 text-2xl">
          -20% off for the first classic hair coloring
        </p>
        <button className="bg-white text-black border-none px-8 py-4 uppercase">
          book online
        </button>
      </div>
    </section>
  )
}

