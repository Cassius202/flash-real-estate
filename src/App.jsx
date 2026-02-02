import Header from './components/Header'
import Sidebar from './components/Sidebar'
import About from './components/About'
import Projects from './components/Projects'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'

import { ToastContainer, toast } from 'react-toastify';

import { useState, useEffect } from 'react'

const App = () => {
  const [isOpen, setIsOpen] = useState(false);

  const validTypes = ["info", "success", "error", "warning", "default"];
  const notify = (message, options = {}) => {
    const type = validTypes.includes(options.type) ? options.type : "info";
    toast(message, { type, ...options });
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [isOpen]);
  return (
    <div className="App">
      <section className="website" id="website">
        <ToastContainer 
        closeOnClick
        toastStyle={{
            fontFamily: 'inherit',
            minWidth: '160px',
            padding: '0.75rem 1rem',
            color: '#333',
            opacity: '0.9',
            borderRadius: '.5rem',
            scale: '.9'// Prevent toasts from being too narrow
          }}
        />
        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} notify={notify} />
        <Header isOpen={isOpen} setIsOpen={setIsOpen} />
        <About />
        <Projects />
        <Testimonials />
        <Contact notify={notify} />
        <Footer notify={notify} />
      </section>
    </div> 
  )
}

export default App
