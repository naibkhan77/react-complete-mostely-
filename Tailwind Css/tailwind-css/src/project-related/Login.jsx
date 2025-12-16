import React from 'react'

const Login = () => {
    return (
        <div className='flex flex-col sm:flex-row h-screen'>
            {/* Image div */}
            <div className='w-full sm:w-1/2 hidden sm:block'>
                <img src="https://edurank.org/assets/img/uni-logos/islamia-college-peshawar-logo.png" alt="University" className='w-40px h-auto rounded-full px-52 py-52 '/>
            </div>

            {/* Text and Login button div */}
            <div className='flex flex-col justify-between w-full sm:w-1/2 p-4'>
                {/* Centered text */}
                <div className='flex justify-center items-center flex-grow'>
                    <h1 className='text-xl font-bold text-center'>
                        Welcome to University Management <span>System</span>
                    </h1>
                </div>

                {/* Login button at the bottom */}
                <div className='flex justify-center items-center'>
                    <button className='bg-blue-900 text-white py-2 px-4 rounded text-xl mb-32 pt-32'>
                        Login
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Login