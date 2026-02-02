import Navbar from './Navbar'
import { motion } from 'framer-motion'

function Header( { isOpen, setIsOpen } ) {

    return (
    <header id="Header" className='pt-10 Header min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden'>
      <Navbar isOpen={isOpen} setIsOpen={setIsOpen} />

      <motion.div 
      initial={{opacity: 0, x:100}}
      transition={{duration: 1.5}}
      whileInView={{opacity: 1, x: 0}}
      viewport={{once: true}}
      className="container text-center mx-auto py-4 px-6 md:px-16 lg:px-28 text-white">
        <h2 className="text-5xl sm:text-6xl md:text-[82px] inline-block max-w-3xl font-semibold pt-20">Explore Homes that fit your dream</h2>
        <p></p>
        <div className='header-buttons mt-16 flex items-center justify-center gap-8'>
            <a href="#Projects" className="ghost-button inline-block bg-transparent border border-white px-6 rounded py-2 transform transition duration-200 hover:scale-105 hover:bg-blue-500 hover:border-blue-500">Projects</a>
            <a href="#" className='px-6 py-2 inline-block bg-blue-500 border border-blue-500 rounded transition duration-200 transform hover:scale-105'>Contact Us</a>
        </div>
      </motion.div >
    </header>
  )
}

export default Header
