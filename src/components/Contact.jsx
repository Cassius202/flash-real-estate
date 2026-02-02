import { useState } from "react";
import { motion } from 'framer-motion'

const Contact = ({ notify }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.match(/^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/)) {
      newErrors.email = "Valid email is required";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    return newErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          access_key: "YOUR_ACCESS_KEY_HERE", // Replace with your Web3Forms access key
          ...formData,
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim()
        }),
      });

      const result = await response.json();
      if (result.success) {
        notify("Message sent successfully!", {type: 'success', autoClose: 2500});
        setFormData({ name: "", email: "", message: "" });
      } else {
        throw new Error(result.message || "Failed to send message");
      }
    } catch (error) {
      notify(`Error: ${error.message || "An error occurred. Please try again."}`, {type: 'error', autoClose: 2500});
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setErrors(prev => ({ ...prev, [name]: "" }));
  };

  return (
    <motion.section
    initial={{opacity: 0, x:120}}
    transition={{duration: .8}}
    whileInView={{opacity: 1, x: 0}}
    viewport={{once: true}}
    className='is-container flex-col items-center mx-auto mt-28' id='Contact'>
      <h1 className="text-2xl sm:text-4xl font-bold mb-2">
        Contact <span className="underline underline-offset-4 decoration-1 font-light">Us</span>
      </h1>
      <p className="text-gray-600 max-w-80 text-center mb-8 mt-1">
        Ready to Make a Move? Let’s Build Your Future Together
      </p>

      <form className='form-container max-w-2xl mx-auto text-gray-600 pt-8' onSubmit={handleSubmit} noValidate aria-label="Contact form">
        <div className='contact-form flex gap-8'>
          <div className='flex flex-col items-start'>
            <p className='text-gray-700'>Your Name</p>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder='your name'
              required
              className={`w-full max-w-[350px] border border-gray-300 rounded py-2 px-4 mt-2 focus:outline-blue-600 ${
                errors.name ? 'border-red-500' : ''
              }`}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <span id="name-error" className="text-red-500 text-sm mt-1">
                {errors.name}
              </span>
            )}
          </div>
          <div className='flex flex-col items-start'>
            <p className='text-gray-700'>Your Email</p>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder='your email'
              required
              className={`w-full max-w-[350px] border border-gray-300 rounded py-2 px-4 mt-2 focus:outline-blue-600 ${
                errors.email ? 'border-red-500' : ''
              }`}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <span id="email-error" className="text-red-500 text-sm mt-1">
                {errors.email}
              </span>
            )}
          </div>
        </div>
        <div className='flex flex-col items-start mt-5 mb-7'>
          <p className='text-gray-600'>Message</p>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            className={`w-full border border-gray-300 rounded py-3 px-4 min-h-28 focus:outline-blue-600 ${
              errors.message ? 'border-red-500' : ''
            }`}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && (
            <span id="message-error" className="text-red-500 text-sm mt-1">
              {errors.message}
            </span>
          )}
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className={`bg-blue-600 px-4 mb-20 py-2 rounded-lg text-white self-center transform transition duration-100 hover:scale-105 hover:bg-blue-500 active:translate-y-2 ${
            isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
          }`}
          aria-busy={isSubmitting}
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>
      </form>
    </motion.section>
  );
};

export default Contact;