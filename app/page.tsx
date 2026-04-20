"use client";

import React, { useState } from "react"; // useState අලුතෙන් එකතු කළා
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  Sparkles, CalendarHeart, Phone, MapPin, Mail, Clock, Menu, X // Menu සහ X අලුතෙන් එකතු කළා
} from "lucide-react";

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/85 backdrop-blur-md shadow-sm border-b border-pink-100"
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-light tracking-widest text-gray-900">
          AURA <span className="text-pink-400 font-medium">ELEGANCE</span>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          <a href="#home" className="text-gray-600 hover:text-pink-500 transition-colors text-sm font-medium">Home</a>
          <a href="#about" className="text-gray-600 hover:text-pink-500 transition-colors text-sm font-medium">About</a>
          <a href="#services" className="text-gray-600 hover:text-pink-500 transition-colors text-sm font-medium">Services</a>
          <a href="#booking" className="text-gray-600 hover:text-pink-500 transition-colors text-sm font-medium">Book Appointment</a>
          <a href="#booking" className="bg-gray-900 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors shadow-lg shadow-gray-200">
            Book Now
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button 
          className="md:hidden text-gray-900 p-2" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full bg-white border-b border-pink-100 shadow-xl py-4 px-6 flex flex-col space-y-4"
        >
          <a href="#home" onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-pink-500 font-medium text-lg">Home</a>
          <a href="#about" onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-pink-500 font-medium text-lg">About</a>
          <a href="#services" onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-pink-500 font-medium text-lg">Services</a>
          <a href="#booking" onClick={() => setIsOpen(false)} className="text-gray-600 hover:text-pink-500 font-medium text-lg">Book Appointment</a>
        </motion.div>
      )}
    </motion.nav>
  );
};

// ... (මෙහි Hero, About, Services, Booking සහ Footer components කලින් තිබුණු ආකාරයටම තබාගන්න)

const Hero = () => {
  return (
    <section id="home" className="pt-32 pb-20 px-6 min-h-[90vh] flex items-center justify-center">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6"
        >
          <div className="inline-flex items-center space-x-2 bg-white px-4 py-2 rounded-full shadow-sm text-pink-500 text-sm font-medium">
            <Sparkles size={16} />
            <span>Premium Women&apos;s Salon</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-light text-gray-900 leading-tight">
            Discover Your <br />
            <span className="font-medium text-pink-400">Natural Radiance.</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-md leading-relaxed">
            Experience unparalleled beauty and relaxation in our minimalist, calming clinic. Tailored skincare and beauty treatments just for you.
          </p>
          <div className="pt-4 flex space-x-4">
            <a 
              href="#booking"
              className="bg-pink-400 text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-pink-500 transition-all shadow-xl shadow-pink-200 flex items-center space-x-2"
            >
              <span>Book a Consultation</span>
            </a>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative h-125 w-full rounded-[3rem] overflow-hidden shadow-2xl shadow-pink-200/50 bg-white p-4"
        >
          <div className="w-full h-full rounded-[2.5rem] bg-pink-50 overflow-hidden relative">
            <Image 
              src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=1000" 
              alt="Soft elegant salon interior"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover opacity-90 hover:scale-105 transition-transform duration-700"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative h-150 rounded-[3rem] overflow-hidden"
        >
          <Image 
            src="https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&q=80&w=1000" 
            alt="Relaxing spa environment"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6"
        >
          <h2 className="text-4xl md:text-5xl font-light text-gray-900">
            The Philosophy of <br/>
            <span className="font-medium text-pink-400">Pure Elegance</span>
          </h2>
          <p className="text-gray-600 leading-relaxed text-lg">
            At Aura Elegance, we believe that beauty is deeply connected to your inner peace. Our sanctuary was created to provide women with a luxurious, calming space to unwind and rejuvenate. 
          </p>
          <p className="text-gray-600 leading-relaxed text-lg">
            Our expert therapists and stylists use only the finest, carefully selected products. Every treatment is a bespoke ritual, tailored to enhance your unique features and restore your spirit.
          </p>
          <div className="pt-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
               src="https://upload.wikimedia.org/wikipedia/commons/f/fd/Signature_placeholder.svg" 
               alt="Founder Signature" 
               className="h-12 opacity-50"
            />
            <p className="text-sm font-medium text-gray-800 mt-2">Isabella Thorne, Founder</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Services = () => {
  const servicesList = [
    { title: "Signature Facial", desc: "Deep cleansing and hydration for a glowing complexion.", price: "Rs. 8,500", img: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800" },
    { title: "Luxury Hair Styling", desc: "Expert cutting, coloring, and nourishing hair spa.", price: "Rs. 12,000", img: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800" },
    { title: "Aromatherapy Massage", desc: "Melt away stress with our warm essential oils.", price: "Rs. 15,000", img: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800" },
    { title: "Nail Artistry", desc: "Premium manicures and pedicures with lasting finish.", price: "Rs. 5,000", img: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800" },
    { title: "Bridal Packages", desc: "Complete beauty preparation for your special day.", price: "Rs. 45,000", img: "https://images.unsplash.com/photo-1595959183082-7b570b7e08e2?auto=format&fit=crop&q=80&w=800" },
    { title: "Body Polishing", desc: "Exfoliation treatments for silky smooth, soft skin.", price: "Rs. 10,500", img: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&q=80&w=800" },
  ];

  return (
    <section id="services" className="py-24 px-6 bg-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-light text-gray-900">Our <span className="font-medium text-pink-400">Treatments</span></h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Carefully curated services designed to enhance your natural beauty.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {servicesList.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-4xl overflow-hidden shadow-xl shadow-pink-100/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group flex flex-col"
            >
              <div className="relative h-64 w-full overflow-hidden">
                <Image 
                  src={service.img} 
                  alt={service.title} 
                  fill 
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />
              </div>
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-3 gap-2">
                  <h3 className="text-2xl font-medium text-gray-900">{service.title}</h3>
                  <span className="bg-pink-50 text-pink-500 font-medium px-3 py-1 rounded-full text-sm whitespace-nowrap">
                    {service.price}
                  </span>
                </div>
                <p className="text-gray-600 leading-relaxed">{service.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Booking = () => {
  return (
    <section id="booking" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl shadow-pink-100 flex flex-col lg:flex-row gap-12"
        >
          <div className="lg:w-2/5 space-y-8">
            <div>
              <div className="inline-flex items-center justify-center w-12 h-12 bg-pink-50 rounded-2xl mb-4">
                <CalendarHeart className="text-pink-400" size={24} />
              </div>
              <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-4">
                Reserve Your <br/><span className="font-medium text-pink-400">Experience</span>
              </h2>
              <p className="text-gray-600">
                Book your session online. Our team will contact you shortly to confirm the details of your appointment.
              </p>
            </div>
            
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <div className="flex items-center space-x-4 text-gray-600">
                <Phone className="text-pink-400" size={20} />
                <span>+94 77 123 4567</span>
              </div>
              <div className="flex items-center space-x-4 text-gray-600">
                <Mail className="text-pink-400" size={20} />
                <span>hello@auraelegance.com</span>
              </div>
              <div className="flex items-center space-x-4 text-gray-600">
                <Clock className="text-pink-400" size={20} />
                <span>Open Everyday: 9 AM - 8 PM</span>
              </div>
            </div>
          </div>

          <div className="lg:w-3/5">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-5" onSubmit={(e) => e.preventDefault()} suppressHydrationWarning>
              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input type="text" placeholder="Jane Doe" className="w-full px-5 py-4 rounded-2xl bg-[#FDF1F4]/50 border-none focus:ring-2 focus:ring-pink-200 outline-none transition-all text-gray-800 placeholder-gray-400" suppressHydrationWarning />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <input type="email" placeholder="jane@example.com" className="w-full px-5 py-4 rounded-2xl bg-[#FDF1F4]/50 border-none focus:ring-2 focus:ring-pink-200 outline-none transition-all text-gray-800 placeholder-gray-400" suppressHydrationWarning />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <input type="tel" placeholder="+94 7X XXX XXXX" className="w-full px-5 py-4 rounded-2xl bg-[#FDF1F4]/50 border-none focus:ring-2 focus:ring-pink-200 outline-none transition-all text-gray-800 placeholder-gray-400" suppressHydrationWarning />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date</label>
                <input type="date" className="w-full px-5 py-4 rounded-2xl bg-[#FDF1F4]/50 border-none focus:ring-2 focus:ring-pink-200 outline-none transition-all text-gray-800" suppressHydrationWarning />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Time</label>
                <input type="time" className="w-full px-5 py-4 rounded-2xl bg-[#FDF1F4]/50 border-none focus:ring-2 focus:ring-pink-200 outline-none transition-all text-gray-800" suppressHydrationWarning />
              </div>

              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Service Needed</label>
                <select className="w-full px-5 py-4 rounded-2xl bg-[#FDF1F4]/50 border-none focus:ring-2 focus:ring-pink-200 outline-none transition-all text-gray-800 appearance-none" suppressHydrationWarning>
                  <option>Signature Facial</option>
                  <option>Luxury Hair Styling</option>
                  <option>Aromatherapy Massage</option>
                  <option>Nail Artistry</option>
                  <option>Bridal Packages</option>
                  <option>Body Polishing</option>
                </select>
              </div>

              <div className="col-span-1 md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Special Notes or Messages</label>
                <textarea rows={3} placeholder="Any specific requests or skin conditions we should know about?" className="w-full px-5 py-4 rounded-2xl bg-[#FDF1F4]/50 border-none focus:ring-2 focus:ring-pink-200 outline-none transition-all text-gray-800 placeholder-gray-400 resize-none" suppressHydrationWarning></textarea>
              </div>

              <div className="col-span-1 md:col-span-2 mt-2">
                <button type="submit" className="w-full bg-gray-900 text-white py-4 rounded-2xl font-medium hover:bg-pink-400 transition-colors shadow-lg shadow-gray-200 text-lg" suppressHydrationWarning>
                  Confirm Appointment
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-white border-t border-pink-100 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="md:col-span-2 space-y-6">
          <div className="text-2xl font-light tracking-widest text-gray-900">
            AURA <span className="text-pink-400 font-medium">ELEGANCE</span>
          </div>
          <p className="text-gray-500 max-w-sm leading-relaxed">
            Your premium sanctuary for beauty, relaxation, and inner peace. Let us help you discover your natural radiance.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 rounded-full bg-pink-50 flex items-center justify-center text-pink-400 hover:bg-pink-400 hover:text-white transition-all">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-pink-50 flex items-center justify-center text-pink-400 hover:bg-pink-400 hover:text-white transition-all">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-pink-50 flex items-center justify-center text-pink-400 hover:bg-pink-400 hover:text-white transition-all">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-gray-900 font-medium mb-6">Quick Links</h4>
          <ul className="space-y-4">
            <li><a href="#home" className="text-gray-500 hover:text-pink-400 transition-colors">Home</a></li>
            <li><a href="#about" className="text-gray-500 hover:text-pink-400 transition-colors">About Us</a></li>
            <li><a href="#services" className="text-gray-500 hover:text-pink-400 transition-colors">Treatments</a></li>
            <li><a href="#booking" className="text-gray-500 hover:text-pink-400 transition-colors">Book Online</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-gray-900 font-medium mb-6">Visit Us</h4>
          <ul className="space-y-4 text-gray-500">
            <li className="flex items-start space-x-3">
              <MapPin size={20} className="text-pink-400 shrink-0 mt-1" />
              <span>123 Elegance Avenue,<br />Colombo 07, Sri Lanka</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-pink-50 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400 gap-4">
        <p>&copy; {new Date().getFullYear()} Aura Elegance Clinic. All rights reserved.</p>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-pink-400 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-pink-400 transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

// --- Main Page Export ---

export default function Page() {
  return (
    <main className="min-h-screen relative overflow-hidden selection:bg-pink-200 selection:text-pink-900">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Booking />
      <Footer />
    </main>
  );
}