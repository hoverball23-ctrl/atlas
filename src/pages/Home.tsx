
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowRight, MapPin, Play } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { assets } from '../data/assets';

const Home: React.FC = () => {
  const { t } = useTranslation();
  const featuredProducts = products.filter(p => p.featured).slice(0, 3);
  const scrollRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: scrollRef });
  
  const heroParallax = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const textParallax = useTransform(scrollYProgress, [0, 0.5], [0, 100]);

  return (
    <div ref={scrollRef} className="w-full overflow-hidden bg-tadelakt">
      
      {/* SECTION 1: CINEMATIC HERO */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: heroParallax }} className="absolute inset-0 z-0">
          {/* Using centralized asset */}
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img 
            src={assets.hero_main}
            alt="Moroccan Texture" 
            className="w-full h-full object-cover scale-110"
          />
        </motion.div>

        <div className="relative z-20 text-center max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
          >
            <span className="block text-secondary uppercase tracking-[0.4em] text-xs md:text-sm mb-8 font-bold animate-fade-in">
              The Moroccan Essence, Reimagined
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display text-white mb-10 leading-[0.9] tracking-tight">
              Crafted by <span className="italic font-light">Nature.</span> <br />
              Perfected by <span className="italic font-light">Morocco.</span>
            </h1>
            <div className="flex flex-col items-center gap-8">
               <Link 
                to="/shop" 
                className="group relative inline-flex items-center px-12 py-5 overflow-hidden text-sm font-bold text-white uppercase tracking-widest border border-white/30 hover:bg-white hover:text-primary transition-all duration-500"
              >
                <span className="relative z-10">Shop the Collection</span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration