 import { assets, testimonialsData } from '../assets/assets.js';
 import { motion } from 'framer-motion'

const Testimonials = () => {

  return (
    <motion.section 
    initial={{opacity: 0, x: -200}}
    transition={{duration: 1.2}}
    whileInView={{opacity: 1, x: 0}}
    viewport={{once: true}}

    id="Reviews" className='Testimonials is-container flex-col items-center min-h-screen mb-10 py-4 pt-20 px-6 md:px-20 lg:px-32 my-12 w-full overflow-hidden'>

        <h1 className="text-2xl sm:text-4xl font-bold mb-2" >Customer <span className="underline underline-offset-4 decoration-1 font-light" >Testimonials</span></h1>
        <p className='text-gray-600 text-center max-w-[30ch] lg:max-w-lg mt-1 mb-8'>Real Stories from Those Who Found Home with Us</p>

        <div className='review-box flex flex-wrap justify-center gap-8'>
            { testimonialsData.map((testimonial, index) => {
                return <div key={index} className='max-w-[340px] border shadow-lg rounded px-8 py-12 text-center'>
                    <img 
                    className='w-20 h-20 rounded-full mx-auto mb-4'
                    src={testimonial.image} alt={testimonial.alt} />
                    <h2 className='text-xl text-gray-700 font-medium'>{testimonial.name}</h2>
                    <p className='mb-3 text-gray-500 text-sm' >{testimonial.title}</p>
                    <div className="star-rating flex gap-1 justify-center">
                        {
                           Array.from({length: testimonial.rating}, (_, index) => (
                            <img key={index} src={assets.star_icon} className='w-6'/>
                           ))
                        }
                        {/* {Array.from({length: testimonial.rating})} */}
                    </div>
                    <p className='text-gray-600 mt-3'>
                        {testimonial.text}
                    </p>
                </div>
            }) }
        </div>
    </motion.section>
  )
}

export default Testimonials;
