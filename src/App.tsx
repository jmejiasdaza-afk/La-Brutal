/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState, RefObject, FormEvent } from 'react';
import { 
  motion, 
  useMotionValue, 
  useTransform, 
  useSpring,
} from 'motion/react';
import { 
  ArrowRight, 
  Flame, 
  Beef, 
  Leaf, 
  Instagram, 
  Twitter, 
  Facebook, 
  Youtube 
} from 'lucide-react';

export default function App() {
  // Parallax physical spring motion values tracked from mouse position relative to center
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth) - 0.5;
      const y = (e.clientY / innerHeight) - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const springConfig = { stiffness: 100, damping: 30 };
  const moveX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-30, 30]), springConfig);
  const moveY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-30, 30]), springConfig);

  // References for section-by-section dynamic navigation scrolling
  const section1Ref = useRef<HTMLDivElement | null>(null);
  const section2Ref = useRef<HTMLDivElement | null>(null);
  const section3Ref = useRef<HTMLDivElement | null>(null);
  const section4Ref = useRef<HTMLDivElement | null>(null);
  const section5Ref = useRef<HTMLDivElement | null>(null);
  const section6Ref = useRef<HTMLDivElement | null>(null);

  const scrollToSection = (ref: RefObject<HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // State to support dynamic feedback elements without external services
  const [reservationName, setReservationName] = useState('');
  const [reservationPeople, setReservationPeople] = useState('2');
  const [reservationDate, setReservationDate] = useState('');
  const [reservationSuccess, setReservationSuccess] = useState(false);

  const handleReservation = (e: FormEvent) => {
    e.preventDefault();
    if (reservationName && reservationDate) {
      setReservationSuccess(true);
      setTimeout(() => setReservationSuccess(false), 5000);
    }
  };

  return (
    <div className="h-screen w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth bg-black selection:bg-burger-yellow selection:text-black">
      
      {/* 1. SECCIÓN 1: HÉROE CON VIDEO DE FONDO */}
      <section 
        id="section-hero"
        ref={section1Ref}
        className="w-full h-screen snap-start relative overflow-hidden flex flex-col justify-between"
      >
        {/* Fullscreen Video Background - Unfiltered for Cinematic High-Contrast Vibrancy */}
        <div className="absolute inset-0 w-full h-full z-0">
          <video 
            autoPlay 
            muted 
            loop 
            playsInline 
            className="h-full w-full object-cover"
            src="https://bismrhwimuntpawgrdsa.supabase.co/storage/v1/object/public/VIDEOS%20WEB/herosm.mp4"
          />
          {/* Subtle bottom gradient to blend into black background of index without overpowering original colors */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black to-transparent pointer-events-none" />
        </div>

        {/* Top Header / Branding */}
        <header className="relative z-10 w-full px-6 py-6 md:px-12 flex justify-between items-center">
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="font-poppins font-black text-3xl md:text-5xl text-white tracking-tighter drop-shadow-[0_4px_15px_rgba(0,0,0,0.8)]"
          >
            LA BRUTAL
          </motion.div>

          <motion.button 
            onClick={() => scrollToSection(section5Ref)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-poppins font-bold px-6 py-2.5 rounded-full border border-white/20 backdrop-blur-md transition-all text-xs tracking-wider cursor-pointer"
          >
            VER MENÚ
          </motion.button>
        </header>

        {/* Center Contents */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-start justify-center flex-1 py-12">
          {/* Badge in Angle with Entrance Animations */}
          <motion.div 
            initial={{ scale: 0.8, opacity: 0, rotate: -3 }}
            animate={{ scale: 1, opacity: 1, rotate: -2 }}
            transition={{ duration: 0.6, delay: 0.2, type: 'spring' }}
            className="bg-white text-black font-poppins font-black px-4 py-2 text-xs md:text-sm tracking-widest uppercase inline-block mb-3 shadow-[0_10px_25px_rgba(0,0,0,0.5)] transform -skew-x-2"
          >
            DOBLE CARNE. QUESO INFINITO.
          </motion.div>

          {/* Epic Volcanic Textured Headings */}
          <h1 className="flex flex-col mb-6">
            <motion.span
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="burger-textured text-[50px] font-black leading-[0.75] md:text-[110px]"
            >
              LA MÁS
            </motion.span>
            <motion.span
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="burger-textured text-[50px] font-black leading-[0.75] md:text-[110px]"
            >
              BRUTAL
            </motion.span>
          </h1>

          {/* Call to Action Button */}
          <motion.button 
            onClick={() => scrollToSection(section2Ref)}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="cursor-pointer group flex items-center justify-center gap-3 bg-gradient-to-r from-burger-orange to-burger-yellow px-8 py-4.5 rounded-full text-black font-poppins font-black text-xs md:text-sm tracking-widest uppercase shadow-[0_15px_30px_rgba(242,125,38,0.4)]"
          >
            EXPLORAR MENU 
            <motion.span 
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
              className="inline-block"
            >
              <ArrowRight className="h-5 w-5 stroke-[3]" />
            </motion.span>
          </motion.button>
        </div>

        {/* Seamless scrolling background indicator */}
        <div className="relative z-10 w-full flex flex-col items-center justify-center pb-8">
          <p className="text-[10px] font-poppins font-bold text-white/40 tracking-widest mb-2 select-none uppercase">
            Desliza para encender el fuego
          </p>
          <div className="w-[2px] h-12 bg-gradient-to-b from-burger-yellow to-transparent animate-bounce" />
        </div>
      </section>

      {/* 2. SECCIÓN 2: EXPLOSIÓN DE SABOR (Fuego en tu boca) */}
      <section 
        id="section-flavor"
        ref={section2Ref}
        className="w-full h-screen snap-start relative overflow-hidden flex flex-col justify-center"
      >
        {/* Parallax Background Layer */}
        <motion.img 
          alt="Explosion de Sabor"
          className="h-full w-full object-cover absolute inset-0 select-none pointer-events-none"
          src="https://bismrhwimuntpawgrdsa.supabase.co/storage/v1/object/public/VIDEOS%20WEB/1.png"
          style={{ x: moveX, y: moveY, scale: 1.15 }}
        />

        {/* Side Overlay for Cinema Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent z-1 pointer-events-none" />

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-start justify-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <h2 className="font-poppins text-5xl font-black italic md:text-8xl leading-[0.9] text-white uppercase mb-6 select-none">
              FUEGO EN <br />
              <span className="text-burger-yellow drop-shadow-[0_4px_10px_rgba(255,194,34,0.4)]">
                TU BOCA
              </span>
            </h2>

            <p className="font-poppins font-bold text-lg md:text-xl text-white/90 leading-relaxed mb-8 max-w-xl">
              Receta volcánica con chiles ahumados, carne de pastoreo y nuestra salsa secreta "Hellfire".
            </p>

            <motion.button 
              onClick={() => scrollToSection(section3Ref)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer font-poppins font-black text-xs tracking-widest uppercase border-2 border-white/40 bg-white/5 hover:bg-burger-yellow hover:text-black hover:border-burger-yellow backdrop-blur-md text-white px-8 py-4 rounded-full transition-all duration-300"
            >
              PROBAR AHORA
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* 3. SECCIÓN 3: CALIDAD PREMIUM */}
      <section 
        id="section-quality"
        ref={section3Ref}
        className="w-full h-screen snap-start relative overflow-hidden flex flex-col justify-center"
      >
        {/* Parallax Background Layer */}
        <motion.img 
          alt="Calidad Premium"
          className="h-full w-full object-cover absolute inset-0 select-none pointer-events-none"
          src="https://bismrhwimuntpawgrdsa.supabase.co/storage/v1/object/public/VIDEOS%20WEB/2.png"
          style={{ x: moveX, y: moveY, scale: 1.15 }}
        />

        {/* Side Overlay for Legibility */}
        <div className="absolute inset-0 bg-gradient-to-tr from-black via-black/40 to-transparent z-1 pointer-events-none" />

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center flex-1 h-full z-10 justify-items-center">
          
          <div className="mb-8 md:mb-12">
            <motion.span 
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              className="inline-block bg-burger-orange text-white font-poppins font-black text-xs md:text-sm tracking-[0.25em] px-6 py-2 rounded-full uppercase mb-4 shadow-lg text-center"
            >
              MATERIA PRIMA ARROLLADORA
            </motion.span>
            
            <motion.h2 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              className="font-poppins text-5xl md:text-8xl font-black uppercase text-white leading-none tracking-tight"
            >
              CALIDAD <br />
              <span className="text-burger-yellow">PREMIUM</span>
            </motion.h2>
          </div>

          {/* Feature Grid - 3 Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
            {/* Cards featuring group-hover CSS custom styling transformations */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="group cursor-pointer bg-black/45 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 transition-all duration-300 transform hover:-translate-y-2.5 hover:bg-burger-yellow"
            >
              <div className="mb-6 inline-flex bg-white/5 group-hover:bg-black/10 p-4 rounded-2xl text-burger-yellow group-hover:text-black transition-all">
                <Beef className="h-8 w-8 transition-colors duration-300" />
              </div>
              <h3 className="font-poppins font-black text-lg md:text-xl text-white group-hover:text-black mb-2 tracking-tight transition-colors duration-300">
                CARNE SELECCIONADA
              </h3>
              <p className="font-sans text-sm text-white/70 group-hover:text-black/80 transition-colors duration-300 leading-relaxed">
                Cortes con 100% grasa natural de ganado premium certificado.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="group cursor-pointer bg-black/45 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 transition-all duration-300 transform hover:-translate-y-2.5 hover:bg-burger-yellow"
            >
              <div className="mb-6 inline-flex bg-white/5 group-hover:bg-black/10 p-4 rounded-2xl text-burger-yellow group-hover:text-black transition-all">
                <Leaf className="h-8 w-8 transition-colors duration-300" />
              </div>
              <h3 className="font-poppins font-black text-lg md:text-xl text-white group-hover:text-black mb-2 tracking-tight transition-colors duration-300">
                HUERTO LOCAL
              </h3>
              <p className="font-sans text-sm text-white/70 group-hover:text-black/80 transition-colors duration-300 leading-relaxed">
                Vegetales frescos y crujientes recolectados e integrados cada mañana.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="group cursor-pointer bg-black/45 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 transition-all duration-300 transform hover:-translate-y-2.5 hover:bg-burger-yellow"
            >
              <div className="mb-6 inline-flex bg-white/5 group-hover:bg-black/10 p-4 rounded-2xl text-burger-yellow group-hover:text-black transition-all">
                <Flame className="h-8 w-8 transition-colors duration-300" />
              </div>
              <h3 className="font-poppins font-black text-lg md:text-xl text-white group-hover:text-black mb-2 tracking-tight transition-colors duration-300">
                PARRILLA REAL
              </h3>
              <p className="font-sans text-sm text-white/70 group-hover:text-black/80 transition-colors duration-300 leading-relaxed">
                Ahúmado auténtico al fuego de mezquite y carbón vegetal de encino.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. SECCIÓN 4: MÁXIMA EXPERIENCIA (Triple Placer) */}
      <section 
        id="section-experience"
        ref={section4Ref}
        className="w-full h-screen snap-start relative overflow-hidden flex flex-col justify-end"
      >
        {/* Parallax Background Layer */}
        <motion.img 
          alt="Triple Placer"
          className="h-full w-full object-cover absolute inset-0 select-none pointer-events-none"
          src="https://bismrhwimuntpawgrdsa.supabase.co/storage/v1/object/public/VIDEOS%20WEB/3.png"
          style={{ x: moveX, y: moveY, scale: 1.15 }}
        />

        {/* High-Contrast Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent z-1 pointer-events-none" />

        {/* Content Container - Flexed downwards dynamically */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-24 md:pb-36 lg:pb-40 flex flex-col items-start gap-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h2 className="font-poppins text-5xl font-black italic md:text-[110px] lg:text-[140px] leading-[0.8] text-white uppercase drop-shadow-[0_10px_30px_rgba(0,0,0,0.9)] select-none">
              TRIPLE <br />
              <span className="text-burger-yellow block mt-2">
                PLACER
              </span>
            </h2>

            <p className="font-poppins font-medium text-base md:text-xl text-white leading-relaxed my-6 md:max-w-xl drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)]">
              No es solo una hamburguesa, es un monumento al sabor. Tres niveles de carne angus premium y queso fundido.
            </p>

            <motion.button 
              onClick={() => scrollToSection(section5Ref)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer bg-burger-orange text-white hover:bg-burger-yellow hover:text-black font-poppins font-black text-xs tracking-[0.2em] uppercase rounded-full py-4.5 px-10 transition-colors duration-300 shadow-2xl"
            >
              RESERVAR MESA
            </motion.button>
          </motion.div>
        </div>
      </section>

      {/* 5. SECCIÓN 5: MENÚ COMPLETO DESTACADO (Menú a la Carta) */}
      <section 
        id="section-menu"
        ref={section5Ref}
        className="w-full md:h-screen snap-start relative overflow-hidden flex flex-col justify-between py-12 md:py-8 bg-black"
      >
        {/* Full Section Background Texture Image with light opacity */}
        <div className="absolute inset-0 w-full h-full select-none pointer-events-none z-0">
          <img 
            alt="Fondo Menu"
            className="h-full w-full object-cover opacity-90 filter brightness-50"
            src="https://bismrhwimuntpawgrdsa.supabase.co/storage/v1/object/public/VIDEOS%20WEB/4.png"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        {/* Content Container - Layout responsive with 3 Grid columns on Desktop */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex-1 flex flex-col justify-center gap-10 md:gap-4">
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-6 items-center w-full">
            
            {/* Columna Izquierda: Burgers */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              className="flex flex-col gap-6"
            >
              <h3 className="font-poppins font-black italic text-3xl md:text-4xl text-burger-orange uppercase tracking-tight skew-y-[-1deg] border-b border-burger-orange/35 pb-2">
                BURGER
              </h3>

              {/* List of 4 Menu Items */}
              <div className="flex flex-col gap-5">
                {[
                  {
                    name: "Vikingo King",
                    price: "$12",
                    desc: "Doble carne, queso cheddar, cebolla crispy y salsa vikinga."
                  },
                  {
                    name: "Brutal Inferno",
                    price: "$13",
                    desc: "Carne de pastoreo, jalapeños caramelizados, provolone fundido y aioli picante."
                  },
                  {
                    name: "Godfather Smokey",
                    price: "$14",
                    desc: "Doble carne premium, tocino glaseado en maple, cheddar envejecido y reducción bourbon."
                  },
                  {
                    name: "Lava Trufada",
                    price: "$15",
                    desc: "Doble smash burger, crema de trufa negra, cebolla asada y queso brie derretido."
                  }
                ].map((item, idx) => (
                  <div key={idx} className="group flex flex-col gap-1">
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-poppins font-black text-white group-hover:text-burger-yellow transition-colors duration-300 text-lg md:text-xl uppercase tracking-wide">
                        {item.name}
                      </h4>
                      <span className="font-mono text-burger-yellow font-black text-md">
                        {item.price}
                      </span>
                    </div>
                    <p className="font-sans text-xs md:text-sm text-white/70 leading-relaxed pr-6">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Columna Central: Immersive Taste Overlay */}
            <div className="relative flex items-center justify-center min-h-[220px] md:min-h-[300px] z-10 w-full">
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6 }}
                className="burger-textured text-7xl md:text-[100px] lg:text-[130px] font-black tracking-tighter opacity-90 select-none text-center"
              >
                BRUTAL <br />
                PREMIUM
              </motion.div>
              <div className="absolute font-script text-burger-orange text-5xl md:text-7xl lg:text-8xl rotate-[-12deg] drop-shadow-[0_12px_20px_rgba(0,0,0,1)] z-20 pointer-events-none font-black select-none">
                Taste
              </div>
            </div>

            {/* Columna Derecha: Extra Patty */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              className="flex flex-col gap-6"
            >
              <h3 className="font-poppins font-black italic text-3xl md:text-4xl text-burger-orange uppercase tracking-tight skew-y-[1deg] border-b border-burger-orange/35 pb-2 text-right">
                EXTRA PATTY
              </h3>

              {/* List of 3 Menu Items right-aligned */}
              <div className="flex flex-col gap-6">
                {[
                  {
                    name: "The Kraken",
                    price: "$15",
                    desc: "Triple piso de carne, Bacon ahumado y extra de salsa Bourbon."
                  },
                  {
                    name: "Vulcano Triple Hawk",
                    price: "$18",
                    desc: "Tres piezas de carne smash, queso pepper jack, salsa hellfire y chiles toreados."
                  },
                  {
                    name: "Catarata de Queso",
                    price: "$17",
                    desc: "Triple carne bañada en una corona de queso cheddar fundido inyectado al momento."
                  }
                ].map((item, idx) => (
                  <div key={idx} className="group flex flex-col gap-1 text-right items-end">
                    <div className="flex justify-between items-baseline w-full gap-2 flex-row-reverse">
                      <h4 className="font-poppins font-black text-white group-hover:text-burger-yellow transition-colors duration-300 text-lg md:text-xl uppercase tracking-wide">
                        {item.name}
                      </h4>
                      <span className="font-mono text-burger-yellow font-black text-md">
                        {item.price}
                      </span>
                    </div>
                    <p className="font-sans text-xs md:text-sm text-white/70 leading-relaxed pl-6">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>

          </div>

          {/* Insignia Giratoria inferior */}
          <div className="w-full flex justify-center py-4">
            <motion.div 
              whileHover={{ rotate: 4, scale: 1.05 }}
              className="bg-burger-yellow text-black font-poppins font-black text-xs md:text-sm tracking-widest uppercase py-3 px-6 shadow-2xl inline-block transform rotate-2 pointer-events-auto rounded-md select-none"
            >
              Unique Taste / & Elegant
            </motion.div>
          </div>

          {/* Bloque Footer Integrado de la sección */}
          <div className="border-t border-white/10 pt-6 mt-4 flex flex-col md:flex-row justify-between items-center gap-6 w-full">
            <div className="flex flex-col items-center md:items-start gap-2">
              <span className="text-[10px] font-poppins font-black tracking-widest text-white/40 uppercase">
                Sigue la ruta del fuego
              </span>
              <div className="flex gap-4 items-center">
                <a href="#instagram" className="text-white hover:text-burger-yellow transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#twitter" className="text-white hover:text-burger-yellow transition-colors">
                  <Twitter className="h-5 w-5" />
                </a>
                <a href="#facebook" className="text-white hover:text-burger-yellow transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
                <a href="#youtube" className="text-white hover:text-burger-yellow transition-colors">
                  <Youtube className="h-5 w-5" />
                </a>
              </div>
            </div>

            {/* Quick Interactive Reservation Form Panel */}
            <div className="bg-black/60 backdrop-blur-md border border-white/10 rounded-xl p-4 max-w-sm w-full">
              <form onSubmit={handleReservation} className="flex flex-col gap-2">
                <div className="text-xs font-poppins font-black text-burger-orange uppercase tracking-wide">
                  RESERVAR EN SECN 5
                </div>
                <div className="flex gap-1.5">
                  <input 
                    type="text" 
                    placeholder="Tu Nombre" 
                    required
                    value={reservationName}
                    onChange={(e) => setReservationName(e.target.value)}
                    className="bg-white/10 focus:bg-white/20 text-white placeholder-white/40 rounded px-2 py-1 text-xs outline-none grow transition-colors duration-200 border border-white/10"
                  />
                  <input 
                    type="date"
                    required
                    value={reservationDate}
                    onChange={(e) => setReservationDate(e.target.value)}
                    className="bg-white/10 focus:bg-white/20 text-white rounded px-2 py-1 text-xs outline-none transition-colors duration-200 border border-white/10 select-none"
                  />
                </div>
                <div className="flex gap-1.5 items-center">
                  <select 
                    value={reservationPeople}
                    onChange={(e) => setReservationPeople(e.target.value)}
                    className="bg-white/10 focus:bg-white/20 text-white rounded px-2 py-1 text-xs outline-none transition-colors border border-white/10"
                  >
                    <option value="1">1 Persona</option>
                    <option value="2">2 Personas</option>
                    <option value="4">4 Personas</option>
                    <option value="6">6 Personas</option>
                  </select>
                  <button 
                    type="submit" 
                    className="bg-burger-orange hover:bg-burger-yellow hover:text-black text-white font-poppins font-black text-[10px] tracking-wider uppercase rounded px-3 py-1.5 transition-all duration-200 cursor-pointer w-full"
                  >
                    APARTAR
                  </button>
                </div>
              </form>
              {reservationSuccess && (
                <p className="text-green-400 text-[10px] font-poppins font-bold mt-2 text-center">
                  ¡Reserva apartada para {reservationName} el {reservationDate}! Te esperamos.
                </p>
              )}
            </div>

            {/* Delivery contact info */}
            <div className="text-center md:text-right">
              <span className="text-[10px] font-poppins font-black tracking-widest text-white/40 uppercase block mb-1">
                Delivery Order:
              </span>
              <a href="tel:2222222222" className="text-burger-yellow text-3xl font-poppins font-black tracking-tighter hover:scale-105 inline-block transition-transform duration-200">
                222-222-2222
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 6. SECCIÓN 6: FOOTER CINEMÁTICO INTEGRAL */}
      <section 
        id="section-footer"
        ref={section6Ref}
        className="w-full h-screen snap-start relative overflow-hidden flex flex-col justify-between bg-black pt-16 md:pt-24 pb-8 border-t border-white/10"
      >
        <div className="absolute inset-0 z-0 pointer-events-none opacity-20 bg-radial-[circle_at_center,_var(--tw-gradient-stops)] from-burger-purple via-black to-black" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex-1 flex flex-col justify-between">
          
          {/* Main Top Slate */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
              <motion.h2 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="font-poppins font-black text-6xl md:text-8xl tracking-tighter text-white inline-block mb-3 bg-gradient-to-br from-white to-white/40 -webkit-background-clip-text text-transparent"
              >
                BURGXR
              </motion.h2>
              <p className="font-poppins font-bold text-lg text-burger-orange uppercase tracking-widest mb-6">
                SABOR SALVAJE DESDE 2026
              </p>

              <div className="grid grid-cols-2 gap-4 max-w-xs mt-4">
                <div className="flex flex-col gap-1">
                  <span className="font-poppins font-black text-[10px] text-white/40 tracking-wider uppercase">REGIONES</span>
                  <p className="font-sans text-sm text-white/80">Madrid Sur, ES</p>
                  <p className="font-sans text-sm text-white/80">Barcelona Centro, ES</p>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-poppins font-black text-[10px] text-white/40 tracking-wider uppercase">HORARIOS</span>
                  <p className="font-sans text-sm text-white/80">Sáb y Dom: 12h - 01h</p>
                  <p className="font-sans text-sm text-white/80">Lun a Vie: 13h - 23h</p>
                </div>
              </div>
            </div>

            {/* Links and Actions grouped */}
            <div className="flex flex-col md:items-end gap-10">
              <div className="flex flex-col md:items-end gap-3">
                <span className="font-poppins font-black text-[10px] tracking-[0.25em] text-white/30 uppercase">
                  CONEXIONES DIRECTAS
                </span>
                
                {/* Interest links in condensed bold font */}
                <div className="flex flex-col md:items-end gap-2 font-poppins font-black text-2xl md:text-4xl text-right">
                  <a href="#instagram" className="text-white/60 hover:text-burger-yellow transition-all duration-300 transform hover:translate-x-1.5">
                    INSTAGRAM
                  </a>
                  <a href="#tiktok" className="text-white/60 hover:text-burger-yellow transition-all duration-300 transform hover:translate-x-1.5">
                    TIKTOK
                  </a>
                  <a href="#twitter" className="text-white/60 hover:text-burger-yellow transition-all duration-300 transform hover:translate-x-1.5">
                    TWITTER
                  </a>
                </div>
              </div>

              {/* Quick newsletter call */}
              <div className="w-full md:max-w-sm flex flex-col md:items-end gap-2">
                <span className="font-poppins font-black text-[10px] tracking-wider text-white/40 uppercase">
                  RECIBIR OFERTAS BRUTALES
                </span>
                <div className="flex w-full overflow-hidden rounded-full border border-white/20 bg-white/5 focus-within:border-burger-yellow transition-colors duration-300">
                  <input 
                    type="email" 
                    placeholder="Tu correo electrónico" 
                    className="bg-transparent text-sm text-white px-4 py-3 grow outline-none placeholder-white/30"
                  />
                  <button className="bg-burger-yellow text-black px-6 font-poppins font-bold text-xs tracking-wider cursor-pointer transition-transform duration-200 hover:-translate-x-1">
                    UNIRSE
                  </button>
                </div>
              </div>

            </div>
          </div>

          {/* Bottom Copyright and Credit */}
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-poppins font-black text-xs tracking-[0.2em] text-white/40 uppercase">
              © 2026 Techne Creativ. Hecho con fuego.
            </p>
            <div className="flex gap-6 text-xs text-white/50">
              <a href="#terminos" className="hover:text-burger-yellow transition-colors">Términos y condiciones</a>
              <a href="#privacidad" className="hover:text-burger-yellow transition-colors">Aviso de Privacidad</a>
            </div>
          </div>

        </div>
      </section>

      {/* Invisible SVG Distortion Filter for Analog Texture Style Rough Edges */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <filter id="rough-edges">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="5" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4" />
        </filter>
      </svg>

    </div>
  );
}
