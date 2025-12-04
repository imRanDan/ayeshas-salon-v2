import Image from 'next/image'

export default function CallToAction() {
  return (
    <section className="bg-gray-100 flex flex-col xl:flex-row py-24 px-8">
      <div className="xl:max-w-[1200px] xl:flex xl:mx-auto">
        <div className="xl:w-1/2 xl:pr-8">
          <h2 className="font-cinzel text-4xl font-light">
            make your
            <br />
            own momentum
          </h2>
          <p className="font-zen text-gray-500 leading-relaxed my-8">
            Hair Salon volutpat ut nisl in hendrerit. Vestibulum ante ipsum
            astisul primis in faucibus orci luctus et ultrices posuere cubilia
            Curaemil Etiam porttitor, lacus in luctus molestie, libero justo
            ullamcorper nulla, sed lacinia and make the beauty much moe essetful
            and owner erat metus eget diam. Morbi volutpat lectus sit amet diam
            vestibioas beauty products
          </p>
          <button className="border-none text-white bg-black uppercase px-9 py-7 mb-16">
            read more
          </button>
        </div>
        <div 
          className="xl:w-1/2 min-h-[30em] bg-cover bg-no-repeat bg-center"
          style={{ backgroundImage: 'url(/img/make-your-own-momentum-img.jpeg)' }}
        ></div>
      </div>
    </section>
  )
}

