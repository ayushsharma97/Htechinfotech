import React from "react";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm();

  const onSubmit = (data) => {
    alert(`Thank you for contacting us, ${data.name}. We will get back soon!`);
    reset();
  };

  return (
    <motion.div
      className="contact-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div
        className="contact-container"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        <h1>Contact H-Tech Solution</h1>
        <p>We’d love to hear from you</p>

        <form className="contact-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="input-group">
            <input
              id="name"
              type="text"
              placeholder=" "
              {...register("name", { required: "Name is required" })}
              aria-invalid={errors.name ? "true" : "false"}
            />
            <label htmlFor="name">Full Name*</label>
            {errors.name && <p className="error">{errors.name.message}</p>}
          </div>

          <div className="input-group">
            <input
              id="email"
              type="email"
              placeholder=" "
              {...register("email", {
                required: "Email is required",
                pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
              })}
              aria-invalid={errors.email ? "true" : "false"}
            />
            <label htmlFor="email">Email*</label>
            {errors.email && <p className="error">{errors.email.message}</p>}
          </div>

          <div className="input-group">
            <textarea
              id="message"
              placeholder=" "
              rows="5"
              {...register("message", { required: "Message is required" })}
              aria-invalid={errors.message ? "true" : "false"}
            ></textarea>
            <label htmlFor="message">Message*</label>
            {errors.message && <p className="error">{errors.message.message}</p>}
          </div>

          <motion.button
            type="submit"
            className="btn-submit"
            whileHover={{ scale: 1.05, boxShadow: "0 8px 20px #4789c2" }}
            whileTap={{ scale: 0.95 }}
          >
            Send Message
          </motion.button>

          {isSubmitSuccessful && <p className="success-msg">Thank you! We will respond soon.</p>}
        </form>
      </motion.div>
    </motion.div>
  );
};

export default Contact;