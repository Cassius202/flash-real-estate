import { motion, AnimatePresence } from 'framer-motion';
import { assets } from '../assets/assets.js';
import { useRef } from 'react';

const Sidebar = ({ isOpen, setIsOpen, notify }) => {
  const timerRef = useRef(null);

  return (
    <AnimatePresence>
      {/* 1. Toggle everything based on isOpen */}
      {isOpen && (
        <>
          {/* Backdrop: Animates opacity */}
          <motion.div
            className="fixed inset-0 bg-slate-950/30 backdrop-blur-sm z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)} // Close when clicking outside
          />

          {/* Sidebar: Animates slide */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-70 rounded-l-xl md:hidden select-none fixed top-0 right-0 h-screen bg-gradient-to-b from-gray-900 to-gray-700 z-50 pt-16 pb-10 overflow-hidden"
            onMouseLeave={() => {
              timerRef.current = setTimeout(() => setIsOpen(false), 700);
            }}
            onMouseOver={() => {
              if (timerRef.current) clearTimeout(timerRef.current);
            }}
          >
            <ul className="sidebar-menu h-full flex flex-col mx-6 text-white text-lg gap-5">
              <a href="#Header" className="px-4 py-2 rounded-full inline-block" onClick={() => setIsOpen(false)}>Home</a>
              <a href="#About" className="px-4 py-2 rounded-full inline-block" onClick={() => setIsOpen(false)}>About</a>
              <a href="#Projects" className="px-4 py-2 rounded-full inline-block" onClick={() => setIsOpen(false)}>Project</a>
              <a href="#Reviews" className="px-4 py-2 rounded-full inline-block" onClick={() => setIsOpen(false)}>Reviews</a>
              <a href="#Contact" className="px-4 py-2 rounded-full inline-block" onClick={() => setIsOpen(false)}>Contact Us</a>

              <button className="bg-white mt-auto rounded-full py-2 text-gray-950 mx-2 transition duration-100 transform hover:scale-105 hover:bg-gray-100">
                Sign Up
              </button>

              <div
                className='self-center mt-4 text-sm text-center cursor-pointer'
                onClick={(e) => {
                  e.stopPropagation(); // Prevent closing sidebar when clicking email
                  notify('email copied successfully', { type: 'success', autoClose: 1300 })
                }}
              >
                <span className='text-gray-200 font-thin'>reach us at</span> cassiusejekwu@gmail.com
              </div>

              <div className="w-20 mx-3 self-center">
                <img src={assets.logo} alt="Logo" className="h-full" />
              </div>
            </ul>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default Sidebar;