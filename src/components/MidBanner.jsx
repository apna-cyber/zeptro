import React from 'react'


const MidBanner = () => {
  return (
    <div className='bg-grey-500 md:py-24'>
      <div className='relative max-w-7xl h-[550px] pt-27 mx-auto bg-cover md:rounded-2xl md:h-[600px]' style={{ backgroundImage: `url(${"../images/banner1.jpg"})`, backgroundPosition: 'center', backgroundAttachment: 'fixed' }}>
        <div className='absolute inset-0 bg-black/50 bg-opacity-50 md:rounded-2xl flex items-center justify-center'>
          <div className='text-center text-white px-4'>
            <h1 className='text-3xl md:text-5xl lg:text-6xl font-bold mb-4'>Next-Gen Electronics at Your Fingertips</h1>
            <p className='text-lg md:text-xl mb-6'>Discover the latest tech innovations with unbeatable prices and free shipping on all orders.</p>
            <button className='bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-4 md:py-3 md:px-6 rounded-lg transition duration-300'>Shop Now</button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default MidBanner
