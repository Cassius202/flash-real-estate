import { IoChevronBack } from 'react-icons/io5';
import {useRef, useState, useEffect} from 'react';
 import { projectsData } from '../assets/assets.js';
 import { motion } from 'framer-motion';

const Projects = () => {
    const sliderRef = useRef(null);
    const [position, setPosition ] = useState(0);
    const [index, setIndex] = useState(0);

    useEffect(() => {
        if (sliderRef.current) {
            sliderRef.current.scrollLeft = position;
        }
    } , [position, index])
    
    function handleScroll(direction) {
        if (!sliderRef.current) return;
         let distance = sliderRef.current.offsetWidth;
        // max and min scroll distance 
        const scrollMax = (projectsData.length - 1) * distance;
        const maxIndex = projectsData.length - 1;
        console.log(sliderRef.current.clientWidth);

        if (direction === 'right') {
            if (position === scrollMax && index === maxIndex) {
                console.log('cannot scroll forward again')
                setPosition(0);
                setIndex(0);
            } else {
                setPosition((prevPosition) => prevPosition + distance); 
                setIndex((prevIndex) => prevIndex + 1 )
            }
        } else if (direction === 'left') {
            if (position === 0) {
                console.log('cannot scroll left again');
                setPosition(scrollMax);
            } else {
                 setPosition((prevPosition) => prevPosition - distance); 
                 setIndex((prevIndex) => prevIndex - 1 )
            }
        }

        // sliderRef.current.scrollLeft = position;
    }

  return (
    <motion.section
    initial={{opacity: 0, x: -150}}
    transition={{duration: 1.2}}
    whileInView={{opacity: 1, x: 0}}
    viewport={{once: true}}
    id="Projects" className='Projects is-container flex-col items-center min-h-screen mb-10 py-4 pt-20 px-6 md:px-20 lg:px-32 my-12 w-full overflow-hidden'>
        {/* title */}
        <h1 className="text-2xl sm:text-4xl font-bold mb-2" >Projects <span className="underline underline-offset-4 decoration-1 font-light" >Completed</span></h1>
        <p className='text-gray-600 text-center max-w-[30ch] lg:max-w-lg mt-1 mb-8'>Crafting Spaces, Building Legacies - Explore our Portfolio</p>

        {/* slider buttons  */}
        <div className='is-container flex-col items-center mb-5'>
            <div className="slider-buttons flex gap-3 self-center">
                <div className='bg-gray-400 px-3 py-2 rounded items-center transition transform duration-100 hover:scale-105 hover:opacity-90'
                aria-label='previous project'
                onClick={() => {
                    handleScroll('left')
                }}
                ><IoChevronBack className='invert h-6' /></div>
                <div className='bg-gray-400 px-3 py-2 rounded transition transform duration-100 hover:scale-105 hover:opacity-90'><IoChevronBack className='invert h-6 transform rotate-180'
                aria-label='next project'
                onClick={() => {
                    handleScroll('right')
                }}
                /></div>
            </div>
        </div>
        
        {/* slider itself and contents*/}
       
        <div className="slider-wrapper">
            <div id="image-slider" className="overflow-visible" ref={sliderRef}>
            {projectsData.map((project, index) => (
                <div key={index} className='project-container overflow-visible'>
                    <div className='img-holder h-full w-full'>
                        <img src={project.image} alt={project.title} className="w-full h-full object-cover"/>
                    </div>
                </div>
            ))}
            </div>
            <div className="details flex flex-col items-center justify-center">
                
                <h2 className="Project-name text-gray-950 text-[4vw] md:text-2xl font-semibold">
                    {projectsData[index].title}
                </h2>
                <p className='text-gray-600 text-[3vw] md:text-xl' >
                    {`${projectsData[index].price} | ${projectsData[index].location}`}
                </p>
            </div>
        </div>
    </motion.section>
  )
}

export default Projects
