import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { assets } from '../assets/assets.js';

const Navbar = ({ isOpen, setIsOpen }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect for navbar visibility
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Add background when scrolled
      if (currentScrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Handle show/hide based on scroll direction
      if (currentScrollY <= 10) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Navbar variants for animation
  const navbarVariants = {
    visible: {
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20,
        mass: 1
      }
    },
    hidden: {
      y: "-100%",
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 20,
        mass: 1
      }
    }
  };

  // Background variants
  const backgroundVariants = {
    transparent: {
      backgroundColor: "rgba(0, 0, 0, 0)",
      backdropFilter: "blur(0px)",
      boxShadow: "0 0px 0px rgba(0,0,0,0)",
    },
    scrolled: {
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      backdropFilter: "blur(10px)",
      boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    }
  };

  // Menu item animation variants
  const menuItemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.3,
        ease: "easeOut"
      }
    }),
    hover: {
      scale: 1.05,
      color: "#d1d5db", // gray-300
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    }
  };

  // Button animation variants
  const buttonVariants = {
    initial: { scale: 1 },
    hover: {
      scale: 1.05,
      backgroundColor: "#f3f4f6", // gray-100
      transition: {
        duration: 0.2,
        ease: "easeInOut"
      }
    },
    tap: {
      scale: 0.95,
      transition: {
        duration: 0.1
      }
    }
  };

  // Logo animation variants
  const logoVariants = {
    initial: { scale: 1 },
    hover: {
      scale: 1.05,
      rotate: [0, -5, 5, 0],
      transition: {
        duration: 0.4,
        ease: "easeInOut"
      }
    }
  };

  // Hamburger menu icon variants
  const hamburgerVariants = {
    open: {
      rotate: 180,
      opacity: 0.8,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    closed: {
      rotate: 0,
      opacity: 1,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  // Menu items data
  const menuItems = [
    { href: "#Header", label: "Home" },
    { href: "#About", label: "About" },
    { href: "#Projects", label: "Project" },
    { href: "#Reviews", label: "Reviews" },
    { href: "#contact", label: "Contact us" }
  ];

  return (
    <AnimatePresence mode="wait">
      <motion.nav
        id='navigation-bar'
        className="fixed top-0 left-0 w-full z-50"
        variants={navbarVariants}
        initial="visible"
        animate={isVisible ? "visible" : "hidden"}
        exit="hidden"
      >
        <motion.div
          className="flex h-16 justify-between px-3 items-center py-2 lg:px-20"
          variants={backgroundVariants}
          animate={isScrolled ? "scrolled" : "transparent"}
          initial="transparent"
        >
          {/* Logo */}
          <motion.img
            src={assets.logo}
            alt="Logo"
            className="w-24 cursor-pointer"
            variants={logoVariants}
            initial="initial"
            whileHover="hover"
            whileTap={{ scale: 0.95 }}
          />

          {/* Desktop Menu */}
          <motion.ul
            id='menu'
            className="hidden md:flex gap-10 text-sm lg:text-base text-white items-center"
            initial="hidden"
            animate="visible"
          >
            {menuItems.map((item, index) => (
              <motion.li
                key={index}
                custom={index}
                variants={menuItemVariants}
                initial="hidden"
                animate="visible"
                whileHover="hover"
              >
                <a href={item.href} className="block">
                  {item.label}
                </a>
              </motion.li>
            ))}
          </motion.ul>

          {/* Sign In Button */}
          <motion.button
            className="hidden lg:block bg-white text-black font-bold px-6 py-2 rounded-lg text-sm whitespace-nowrap"
            variants={buttonVariants}
            initial="initial"
            whileHover="hover"
            whileTap="tap"
          >
            Sign in
          </motion.button>

          {/* Hamburger Menu */}
          <motion.div
            className="hamburger-menu md:hidden"
            data-tooltip={isOpen ? 'close sidebar' : 'open sidebar'}
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.9 }}
          >
            <motion.img
              src={isOpen ? assets.cross_icon : assets.menu_icon}
              alt={isOpen ? "Close menu" : "Open menu"}
              className={`w-5 cursor-pointer select-none ${isOpen && 'invert'}`}
              variants={hamburgerVariants}
              animate={isOpen ? "open" : "closed"}
              initial={false}
            />
          </motion.div>
        </motion.div>
      </motion.nav>
    </AnimatePresence>
  );
};

export default Navbar;