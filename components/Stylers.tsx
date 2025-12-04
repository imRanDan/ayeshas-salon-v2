import Image from 'next/image'

export default function Stylers() {
  const stylers = [
    { image: '/img/Styler-01.jpg', name: 'alita willims', type: 'colourist' },
    { image: '/img/Styler-02.jpg', name: 'ayesha lake', type: 'styler' },
    { image: '/img/Styler-03.jpg', name: 'alen smith', type: 'beautician' },
    { image: '/img/Styler-01.jpg', name: 'charles juarez', type: 'styler' }
  ]

  return (
    <section className="font-cinzel flex justify-center items-center text-center">
      <div className="w-full">
        <h2 className="py-8 text-5xl font-light">our stylers</h2>
        <div className="flex flex-col xl:flex-row justify-center">
          {stylers.map((styler, index) => (
            <div key={index} className="xl:mx-4 mb-8 xl:mb-0">
              <Image 
                src={styler.image} 
                alt={styler.name}
                width={300}
                height={400}
                className="w-full max-w-full"
              />
              <h4 className="mt-2 text-2xl font-light">{styler.name}</h4>
              <h5 className="my-2 font-light font-zen uppercase">{styler.type}</h5>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

