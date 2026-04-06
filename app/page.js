'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  
  return (
    <main style={{ background: '#1A3A52', minHeight: '100vh', color: '#fff' }}>
      {/* Nav */}
      <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 100, background: 'rgba(26, 58, 82, 0.95)', backdropFilter: 'blur(20px)' }}>
        <img src="/images/LOGO_APPROVED.png" alt="Rainwater" style={{ height: '40px', width: 'auto' }} />
        <div style={{ display: 'flex', gap: '40px' }}>
          {['Story', 'Water', 'Venues', 'Contact'].map(item => (
            <a key={item} href={'#' + item.toLowerCase()} style={{ color: '#fff', textDecoration: 'none', fontSize: '13px', letterSpacing: '2px', textTransform: 'uppercase' }}>{item}</a>
          ))}
        </div>
      </nav>

      {/* Hero */}
      <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', position: 'relative', paddingTop: '80px' }}>
        <motion.img src="/images/LOGO_APPROVED.png" alt="Rainwater" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} style={{ width: '200px', marginBottom: '40px' }} />
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} style={{ color: '#7EB8DA', fontSize: '14px', letterSpacing: '6px', textTransform: 'uppercase', marginBottom: '20px' }}>Est. 2024 · Melbourne, Australia</motion.span>
        <motion.h1 initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }} style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(40px, 8vw, 80px)', fontWeight: 300, letterSpacing: '10px', lineHeight: 1, marginBottom: '30px', color: '#fff' }}>PRECISION IN EVERY DROP</motion.h1>
        <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 1.5 }} style={{ width: '60px', height: '1px', background: '#C4A35A', margin: '0 auto 30px' }} />
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }} style={{ color: 'rgba(255,255,255,0.7)', fontSize: '18px', fontFamily: 'Cormorant Garamond, serif', fontStyle: 'italic', letterSpacing: '2px' }}>Premium Rainwater, Sourced from Victorian Skies.</motion.p>
        <motion.a href='#water' initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2 }} style={{ marginTop: '60px', padding: '18px 50px', border: '1px solid #7EB8DA', color: '#7EB8DA', textDecoration: 'none', fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase' }}>Discover More</motion.a>
      </section>

      {/* Story */}
      <section id='story' style={{ padding: '150px 40px', background: '#fff' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <span style={{ color: '#7EB8DA', fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase' }}>The Origin</span>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 300, color: '#1A3A52', marginTop: '20px', lineHeight: 1.2 }}>Harvested from Victorian Skies,<br /><em>Served on Melbourne's Finest Tables.</em></h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', marginTop: '80px' }}>
            <p style={{ color: '#6B7280', lineHeight: 2 }}>Rainwater begins its journey high above the pristine landscapes of Victoria, Australia. Carried by the Southern Ocean winds, our water falls clean and pure. We sterilise with UV light and bottle without adding fluoride.</p>
            <p style={{ color: '#6B7280', lineHeight: 2 }}>Each bottle carries the character of the clouds it came from. Served in restaurants that understand the difference between water and fine water.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '40px', marginTop: '100px', textAlign: 'center' }}>
            <div><div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '72px', color: '#1A3A52' }}>180+</div><div style={{ color: '#6B7280', fontSize: '13px' }}>Days of Rain Per Year</div></div>
            <div><div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '72px', color: '#1A3A52' }}>100%</div><div style={{ color: '#6B7280', fontSize: '13px' }}>Pure — No Fluoride</div></div>
            <div><div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '72px', color: '#1A3A52' }}>UV</div><div style={{ color: '#6B7280', fontSize: '13px' }}>Sterilised</div></div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section id='water' style={{ padding: '150px 40px', background: '#F8F9FA' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <span style={{ color: '#7EB8DA', fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase' }}>The Water</span>
          <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(36px, 6vw, 64px)', fontWeight: 300, color: '#1A3A52', marginTop: '20px' }}>Two Expressions of Purity</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '60px', marginTop: '80px' }}>
            <div style={{ background: '#fff', padding: '40px', textAlign: 'center', boxShadow: '0 20px 60px rgba(26, 58, 82, 0.08)' }}>
              <img src="/images/label-vector-v7.png" alt="Rainwater Still" style={{ width: '150px', marginBottom: '30px' }} />
              <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '36px', color: '#1A3A52', marginBottom: '10px' }}>Classically Still</h3>
              <div style={{ color: '#7EB8DA', fontSize: '12px', letterSpacing: '3px', marginBottom: '30px' }}>STILL WATER</div>
              <p style={{ color: '#6B7280', lineHeight: 1.8 }}>Pure, still water harvested from Victorian clouds. Perfectly balanced, utterly clean.</p>
            </div>
            <div style={{ background: '#1A3A52', padding: '40px', textAlign: 'center' }}>
              <img src="/images/label-vector-v7.png" alt="Rainwater Sparkling" style={{ width: '150px', marginBottom: '30px', opacity: 0.8 }} />
              <h3 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '36px', color: '#fff', marginBottom: '10px' }}>Delicately Sparkling</h3>
              <div style={{ color: '#7EB8DA', fontSize: '12px', letterSpacing: '3px', marginBottom: '30px' }}>SPARKLING WATER</div>
              <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8 }}>Light, fine bubbles that dance on the palate with a gentle effervescence.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Venues */}
      <section id='venues' style={{ padding: '150px 40px', background: '#fff', textAlign: 'center' }}>
        <span style={{ color: '#7EB8DA', fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase' }}>For Venues</span>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(36px, 6vw, 56px)', fontWeight: 300, color: '#1A3A52', marginTop: '20px' }}>The Table Moment</h2>
        <p style={{ color: '#6B7280', lineHeight: 2, fontSize: '18px', maxWidth: '700px', margin: '40px auto 0' }}>"Would you like still, sparkling, or Rainwater?"<br /><br />When your sommelier presents Rainwater, it signals that every detail has been considered.</p>
      </section>

      {/* Contact */}
      <section id='contact' style={{ padding: '150px 40px', background: '#1A3A52', textAlign: 'center' }}>
        <span style={{ color: '#7EB8DA', fontSize: '12px', letterSpacing: '4px', textTransform: 'uppercase' }}>Contact</span>
        <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(36px, 6vw, 48px)', fontWeight: 300, color: '#fff', marginTop: '20px' }}>Partner With Us</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: '30px' }}>Wholesale enquiries only. Fine dining venues in Melbourne.</p>
        <p style={{ color: '#7EB8DA', marginTop: '20px' }}>hello@rainwater.com.au</p>
      </section>
    </main>
  );
}
