export default function Footer() {
  return (
    <section className="mt-12 flex flex-col md:flex-row bg-[#1A1A1A] p-10 text-[#F5F5F5] md:justify-between">
      <div id="about" className="md:w-[48%] my-4 md:my-0">
        <h4 className="font-playfair text-2xl font-semibold uppercase mb-2 border-b border-[#EEE] w-fit">
          About Us
        </h4>
        <p className="my-1 font-zen text-base leading-relaxed break-words">
          Ayesha Beauty Salon is a professional beauty destination offering a
          wide range of services, including haircuts, styling, coloring,
          skincare, makeup, and spa treatments. With a focus on quality and
          personalized care, we aim to enhance your natural beauty and provide a
          relaxing, rejuvenating experience.
        </p>
      </div>

      <div id="contact" className="md:w-[48%] my-4 md:my-0">
        <h4 className="font-playfair text-2xl font-semibold uppercase mb-2 border-b border-[#EEE] w-fit">
          Contact Info
        </h4>
        <p className="my-1 font-zen text-base leading-relaxed">Mon - Sun 9:00 AM - 8:00 PM</p>
        <p className="my-1 font-zen text-base leading-relaxed">(+1) 510-860-1035</p>
        <p className="my-1 font-zen text-base leading-relaxed">848 E 28th St, Brooklyn NY, USA</p>
        <p className="my-1 font-zen text-base leading-relaxed">
          <a
            href="mailto:info@dropletthemes.com"
            className="text-[#f5f5f5] no-underline hover:underline"
          >
            info@dropletthemes.com
          </a>
        </p>
      </div>
    </section>
  )
}

