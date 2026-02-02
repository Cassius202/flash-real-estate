import { assets } from '../assets/assets.js'
import { motion } from 'framer-motion'

const About = () => {
  return (
    <motion.section 
    initial={{opacity: 0, x:200}}
    transition={{duration: 1}}
    whileInView={{opacity: 1, x: 0}}
    viewport={{once: true}}
    className='is-container flex-col items-center mx-auto p-14 md:px-20 lg:px-32 mb-16' id='About' >
      <h1 className="text-2xl sm:text-4xl font-bold mb-2" >About <span className="underline underline-offset-4 decoration-1 font-light" >Our Brand</span></h1>
      <p className="text-gray-600 max-w-80 text-center mb-8 mt-1" >Passionate about Properties, Dedicated to our Vision</p>
      <div className='is-container flex-col items-center gap-4 md:flex-row md:items-start md:gap-20'>
        <div className='sm:w-1/2 max-w-lg rounded-2xl overflow-hidden'>
                <img src={assets.brand_img} alt="brand-image"  />
        </div>
        <div className="flex flex-col items-center md:items-start mt-10 text-gray-700">
            <div className="grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28">
                <div>
                    <p className='text-4xl font-medium text-gray-800'>10+</p>
                    <p>Years of Experience</p>
                </div>
                <div>
                    <p className='text-4xl font-medium text-gray-800'>80+</p>
                    <p>Projects completed</p>
                </div>
                <div>
                    <p className='text-4xl font-medium text-gray-800'>20+</p>
                    <p>Mn. Sq. Ft. Delivered</p>
                </div>
                <div>
                    <p className='text-4xl font-medium text-gray-800'>15</p>
                    <p>Ongoing Projects</p>
                </div>
            </div>
            <p className="mt-10 mb-8 max-w-lg text-gray-900 text-justify">
            Flash Estate is a forward-thinking real estate brokerage focused on speed, transparency, and high-impact transactions. We specialize in rapidly matching discerning buyers with their dream properties and securing maximum value for sellers. Leveraging cutting-edge digital marketing and a deep network of local experts, Flash Estate ensures a streamlined, efficient experience from listing to closing. 
        </p>
        <button className="bg-blue-600 px-6 py-2 rounded-lg text-white self-center transform transition duration-100 hover:scale-105 hover:bg-blue-500 active:translate-y-2">Learn More</button>
        </div>
       
      </div>
    </motion.section>
  )
}

export default About
