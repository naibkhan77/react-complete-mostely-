import React from 'react'

const HeadlineCard = () => {

    return (

    <div className='mx-w-[1640p] mx-auto p-4 py-12 grid md:grid-cols-3 gap-6'>
        {/* card  */}
        <div className='rounded-xl relative'>
            {/* overlay */}
            <div className='absolute w-full h-full bg-black/50 rounded-xl text-white'>
                <p className='font-bold px-2 pt-4 text-2xl'>Sun's Out, BOGO's Out</p>
                <p className='px-2'>through 8/26</p>
                <button className='border-white rounded-full p-2 bg-white text-black mx-2 absolute bottom-4'>Order Now</button>
            </div>
                <img 
                 className='mx-h-[160px] md:mx-h-[200px] w-full object-cover rounded-xl'
                src="https://images.pexels.com/photos/842545/pexels-photo-842545.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="/" />
        </div>
        {/* card  */}
        <div className='rounded-xl relative'>
            {/* overlay */}
            <div className='absolute w-full h-full bg-black/50 rounded-xl text-white'>
                <p className='font-bold px-2 pt-4 text-2xl'>New Restaurants</p>
                <p className='px-2'>Added Daily</p>
                <button className='border-white rounded-full p-2 bg-white text-black mx-2 absolute bottom-4'>Order Now</button>
            </div>
                <img 
                 className='mx-h-[160px] md:mx-h-[200px] w-full object-cover rounded-xl'
                src="https://images.pexels.com/photos/750073/pexels-photo-750073.jpeg?auto=compress&cs=tinysrgb&w=600" alt="/" />
        </div>
        {/* card  */}
        <div className='rounded-xl relative'>
            {/* overlay */}
            <div className='absolute w-full h-full bg-black/50 rounded-xl text-white'>
                <p className='font-bold px-2 pt-4 text-2xl'>We Deliver Desserts Too</p>
                <p className='px-2'>Tasty Treats</p>
                <button className='border-white rounded-full p-2 bg-white text-black mx-2 absolute bottom-4'>Order Now</button>
            </div>
                <img 
                 className='mx-h-[160px] md:mx-h-[200px] w-full object-cover rounded-xl'
                src="https://images.pexels.com/photos/1199960/pexels-photo-1199960.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt="/" />
        </div>

    </div>
    )
}

export default HeadlineCard