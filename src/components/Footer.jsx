import { assets } from '../assets/assets.js'
import Logo from '../assets/logo.png'

const Footer = ( {notify} ) => {
  return (
    <footer className='bg-gray-900 min-h-72 pt-8 pb-4 px-8 md:px-20 lg:px-32 lg:pt-12 w-full'>
      <div
      className='flex flex-col md:grid md:grid-cols-2 lg:grid-cols-[3fr_2fr] md:gap-5 md:items-start mb-5'
      >
    <div className='first-div lg:grid grid-cols-2 gap-5 mb-8'>
     <div className='flex flex-col gap-4 overflow-hidden'>
        <img src={assets.logo_dark} alt='Estate Logo' aria-label='Estate logo'
        className='w-32'
        />
        <p className='text-gray-400'>
        Flash Estate is a forward-thinking real estate brokerage focused on speed, transparency, and high-impact transactions. We specialize in rapidly matching discerning
        </p>
      </div>

      <div className='mt-8 lg:mt-0 lg:flex flex-col lg:items-center'>
        <h1 className='text-white text-2xl font-bold mb-2'>
            Company
        </h1>
        <ul className='flex flex-col gap-2 text-gray-400'>
            <li>Home</li>
            <li>About Us</li>
            <li>Contact us</li>
            <li>Privacy Policy</li>
        </ul>
      </div>
    </div>
    {/* subscribe div and logo */}
    <div className='flex flex-col gap-4'>
        <div className=''>
        <h1 className='text-white text-2xl font-bold mb-2'>
            Subscribe to our newsletter
        </h1>
        <p className='text-gray-400 mb-4'>
           The latest news, articles, and resources, sent to your inbox weekly.
        </p>
        <form action="" className='cta flex gap-2 h-max' onSubmit={event => event.preventDefault()}>
            <input type="text" placeholder='enter your email' 
            className='py-2 px-4 rounded-lg w-full'
            />
            <button
                type="submit"
                className={`bg-blue-600 px-4 py-2 rounded-lg text-white self-center transform transition duration-100 hover:scale-105 hover:bg-blue-500 active:translate-y-2 `}
                onClick={() => {
                    setTimeout(() => {
                        notify('subscribed successfully', {type: 'default', autoClose: 1600})
                    },400)
                }}

                > Subscribe
            </button>
        </form>
        
      </div>
      <img src={Logo} alt="" 
        className='w-40 self-center mt-5 sm:hidden md:block lg:hidden'
        />
    </div>
      </div>
      <p className='text-center text-sm text-gray-500 mt-8'>
        @2025 all rights reserved
      </p>
    </footer>
  )
}

export default Footer
