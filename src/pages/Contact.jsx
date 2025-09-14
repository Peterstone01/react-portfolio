import { motion } from "motion/react";

import React from "react";

import { FaPhoneSquareAlt } from "react-icons/fa";
import { SiGmail } from "react-icons/si";

const Contact = () => {
  return (
    <div className="px-2 lg:px-14 lg:py-5 border-b border-b-light bg-primary  pb-5  xl:min-h-[80vh] w-full ">
      <h1 className="text-center font-bold text-lg py-5 text-white">
        Lets connect
      </h1>
      <motion.div
        initial={{ opacity: 0, scale: 0.6, y: -2 }}
        whileInView={{ scale: 1, opacity: 1, y: 1 }}
        transition={{ duration: 1, ease: "easeInOut" }}
        className="lg:grid grid-cols-12 gap-4 lg:w-[60%] pb-5 rounded-2xl bg-tertiary mx-auto p-2 lg:p-10"
      >
        <div className="col-span-6  font-bold text-lg text-light my-5 text-center">
          <h1 className="my-5">Contact Information</h1>
          <div className=" flex items-start gap-5 justify-start  ">
            <FaPhoneSquareAlt className="text-light size-5" />
            <p className="text-white/60 t">+2348138979218</p>
          </div>
          <div className=" flex items-center gap-5 justify-start ">
            <SiGmail className="text-light size-5" />
            <p className="text-white/60 t">peterogechukwu58@gmail.com</p>
          </div>
        </div>
        <form
          action="https://formspree.io/f/xwpbwbny"
          method="POST"
          className="col-span-6 space-y-3"
        >
          <div className="block lg:flex justify-between items-center gap-2">
            <input
              type="text"
              placeholder="Name"
              name="Name"
              className=" border-light border w-full px-5 rounded-2xl py-2 placeholder:text-light my-2 text-white"
            />
            <input
              type="email"
              name="Email"
              placeholder="Your Email address"
              className=" border-light border w-full  rounded-2xl px-5 py-2  placeholder:text-light text-white"
            />
          </div>
          <textarea
            name="Message"
            placeholder="Enter your Message"
            className=" border-light border px-5  rounded-2xl w-full py-2 h-[100px] text-white  placeholder:text-light"
          ></textarea>
          <button className="px-10 w-full text-white hover:bg-primary delay-75 transition bg-red-500 rounded-2xl my-2 py-2">
            Send
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default Contact;
