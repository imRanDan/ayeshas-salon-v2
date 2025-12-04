'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

export default function Lookbook() {
  const gridRef = useRef<HTMLDivElement>(null)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const updateLayout = () => {
      const desktop = window.innerWidth >= 768
      setIsDesktop(desktop)
      
      if (gridRef.current) {
        if (desktop) {
          gridRef.current.style.gridTemplateAreas = '"small1 large1 small2" "large2 small3 large3"'
          gridRef.current.style.gridTemplateColumns = 'repeat(3, 22vw)'
          gridRef.current.style.gridTemplateRows = '22vw 22vw'
        } else {
          gridRef.current.style.gridTemplateAreas = 'none'
          gridRef.current.style.gridTemplateColumns = '1fr'
          gridRef.current.style.gridTemplateRows = 'auto'
        }
      }
    }

    updateLayout()
    window.addEventListener('resize', updateLayout)
    return () => window.removeEventListener('resize', updateLayout)
  }, [])

  const images = [
    { src: '/img/Gallery-01.jpg', area: 'small1' },
    { src: '/img/Masonry-01.jpg', area: 'large1' },
    { src: '/img/Gallery-02.jpg', area: 'small2' },
    { src: '/img/Masonry-02.jpg', area: 'large2' },
    { src: '/img/Masonry-03.jpg', area: 'large3' },
    { src: '/img/Gallery-04.jpg', area: 'small3' }
  ]

  return (
    <section id="lookbook" className="pb-12">
      <h2 className="text-center font-cinzel font-light text-5xl py-12">
        our lookbook
      </h2>
      <div 
        ref={gridRef}
        className="grid gap-[0.2em] p-[2%] md:w-2/3 md:mx-auto md:gap-[1vw]"
      >
        {images.map((img, index) => (
          <div 
            key={index} 
            className="overflow-hidden relative aspect-square group m-[5%] md:m-0"
            style={{ gridArea: isDesktop ? img.area : 'auto' }}
          >
            <Image 
              src={img.src} 
              alt={`Gallery image ${index + 1}`}
              fill
              className="object-cover transition-transform duration-200 ease-in-out group-hover:scale-110"
            />
          </div>
        ))}
      </div>
    </section>
  )
}

