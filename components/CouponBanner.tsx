export default function CouponBanner() {
  return (
    <section 
      className="font-cinzel py-20 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: 'url(/img/coupon-banner-bg-img.jpeg)' }}
    >
      <div className="flex flex-col justify-center items-center">
        <h3 className="text-2xl font-light">colour day offer!</h3>
        <h4 className="text-4xl font-light max-w-[70vw] text-center">
          -10% on haircut color and make-up
        </h4>
        <button className="px-10 py-5 bg-black text-white uppercase mt-4">
          book appointment
        </button>
      </div>
    </section>
  )
}

