import Image from 'next/image'

export default function Services() {
  const services = [
    {
      icon: '/img/quality-icon-01-services.png',
      heading: 'expert beauticians',
      description: 'Beauty Experts dolor sit amet semiadicing elit maecenas sa faubus mollis expo sail and beauty exten interdum.'
    },
    {
      icon: '/img/quality-icon-02-services.png',
      heading: 'quality services',
      description: 'Hair Styling Services sit amet semiadicing elit maecenas sa faubus mollis expo sail and beauty exten interdum.'
    },
    {
      icon: '/img/quality-icon-03-services.png',
      heading: 'beauty products',
      description: 'Hair color or Product sit amet semiadicing elit maecenas sa faubus mollis expo sail and beauty exten interdum.'
    }
  ]

  return (
    <section id="services" className="mt-20 flex flex-col md:flex-row justify-evenly">
      {services.map((service, index) => (
        <div key={index} className="flex flex-col items-center justify-center m-6">
          <Image 
            src={service.icon} 
            alt={service.heading}
            width={100}
            height={100}
            className="w-auto h-auto"
          />
          <h3 className="font-cinzel text-2xl font-medium mt-6 mb-4">
            {service.heading}
          </h3>
          <p className="font-zen leading-relaxed text-center text-gray-500 max-w-[350px]">
            {service.description}
          </p>
        </div>
      ))}
    </section>
  )
}

