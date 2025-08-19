import React from 'react'
import { MdOutlineEmail } from "react-icons/md";
import { IoMdPhonePortrait } from "react-icons/io";
import { RiWhatsappLine } from "react-icons/ri";
import { SiInstagram } from "react-icons/si";
import { IoLogoLinkedin } from "react-icons/io5";


const Footer = () => {
  return (
    <div className='bg text-center text-light p-5'>
      <h4>Contact Us</h4>
      <h6 className='mt-4'><MdOutlineEmail className='fs-4' />
rBuilder@gmail.com</h6>
      <h6><IoMdPhonePortrait className='fs-4' />
9867456345</h6>
      <br />
      <h5>Connect with us</h5>
      <div>
      <RiWhatsappLine className='fs-4 me-3' />
      <SiInstagram className='fs-4 me-3' />
      <IoLogoLinkedin className='fs-4 me-3' />


      </div>
      <p className='mt-3'>Designed & built with ❤ using React</p>
    </div>
  )
}

export default Footer