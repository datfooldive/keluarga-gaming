import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const easeOut = [0.22, 1, 0.36, 1] as const

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } }
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: easeOut } }
}

function App() {
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 150])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9])

  const members = [
    { role: 'Founder FF', name: 'KAGE_Admin', seed: 'Felix' },
    { role: 'Moderator ML', name: 'Zero_Cool', seed: 'Zero' },
    { role: 'MVP MC', name: 'Lunanight', seed: 'Luna' },
    { role: 'Legend FF', name: 'Viper99', seed: 'Rogue' },
  ]

  const gallery = [
    { title: 'Turnamen Free Fire', seed: 'ffwinner' },
    { title: 'Push Rank ML', seed: 'mlrank' },
    { title: 'Build Minecraft', seed: 'mcbuild' },
    { title: 'Squad Booyah', seed: 'ffbattle' },
    { title: 'Mabar ML', seed: 'mlsquad' },
    { title: 'Server KAGE MC', seed: 'mcserver' },
  ]

  return (
    <div className="bg-[#0a0a0a] text-zinc-100 selection:bg-white selection:text-black min-h-screen">
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: easeOut }}
        className="fixed w-full z-50 bg-black/80 backdrop-blur-md border-b border-zinc-800"
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-extrabold tracking-tighter uppercase">KAGE</h1>
          <div className="hidden md:flex space-x-8 text-xs font-medium uppercase tracking-widest text-zinc-400">
            <a href="#home" className="hover:text-white transition">Beranda</a>
            <a href="#members" className="hover:text-white transition">Anggota</a>
            <a href="#gallery" className="hover:text-white transition">Galeri</a>
            <a href="#join" className="hover:text-white transition border-b border-white pb-1 text-white">Gabung</a>
          </div>
        </div>
      </motion.nav>

      <section id="home" ref={heroRef} className="relative h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

        <motion.div
          style={{ y, scale, opacity }}
          className="text-center relative z-10"
        >
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-xs uppercase tracking-[0.5em] text-zinc-500 mb-4 block"
          >
            Komunitas Resmi
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-6 italic uppercase"
          >
            Keluarga Geming
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-3 mb-6"
          >
            <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 border border-yellow-500/50 text-xs uppercase tracking-wider">Free Fire</span>
            <span className="px-3 py-1 bg-blue-500/20 text-blue-400 border border-blue-500/50 text-xs uppercase tracking-wider">Mobile Legends</span>
            <span className="px-3 py-1 bg-green-500/20 text-green-400 border border-green-500/50 text-xs uppercase tracking-wider">Minecraft</span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="max-w-xl mx-auto text-zinc-400 text-sm md:text-base leading-relaxed"
          >
            Komunitas gaming fokus Free Fire, Mobile Legends, dan Minecraft. Solidaritas dan kenyamanan utama. Bermain bukan sekadar menang, tapi tentang keluarga.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-10"
          >
            <a href="#join" className="px-8 py-3 bg-white text-black font-bold uppercase text-xs tracking-widest hover:bg-zinc-200 transition inline-block">
              Gabung Sekarang
            </a>
          </motion.div>
        </motion.div>
      </section>

      <hr className="border-zinc-900 mx-auto max-w-7xl" />

      <motion.section
        id="members"
        className="py-24 max-w-7xl mx-auto px-6"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
      >
        <motion.h3 variants={fadeInUp} className="text-3xl font-bold uppercase mb-12 italic">Member Inti</motion.h3>
        <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-8" variants={staggerContainer}>
          {members.map((m) => (
            <motion.div key={m.seed} variants={scaleIn} className="group">
              <div className="aspect-square bg-zinc-900 overflow-hidden mb-4 grayscale hover:grayscale-0 transition duration-500">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${m.seed}`} alt={m.name} className="w-full h-full object-cover" />
              </div>
              <p className="text-xs text-zinc-500 uppercase tracking-widest">{m.role}</p>
              <h4 className="font-bold text-lg uppercase tracking-tight">{m.name}</h4>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      <motion.section
        id="gallery"
        className="py-24 bg-zinc-950"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={staggerContainer}
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.h3 variants={fadeInUp} className="text-3xl font-bold uppercase mb-12 italic">Galeri</motion.h3>
          <motion.div className="grid grid-cols-2 md:grid-cols-3 gap-4" variants={staggerContainer}>
            {gallery.map((g) => (
              <motion.div
                key={g.seed}
                variants={fadeInUp}
                whileHover={{ scale: 1.02, y: -5 }}
                transition={{ duration: 0.3 }}
                className="group relative aspect-video bg-zinc-900 overflow-hidden cursor-pointer"
              >
                <img
                  src={`https://picsum.photos/seed/${g.seed}/400/225`}
                  alt={g.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition flex items-center justify-center">
                  <span className="text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition text-white font-bold">
                    {g.title}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <motion.section
        id="join"
        className="py-24 max-w-7xl mx-auto px-6 text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={staggerContainer}
      >
        <motion.h3 variants={fadeInUp} className="text-4xl font-extrabold uppercase italic mb-8">Gabung Klan</motion.h3>
        <motion.div className="flex flex-wrap justify-center gap-6" variants={staggerContainer}>
          {['Discord', 'WhatsApp Group', 'TikTok'].map((platform) => (
            <motion.a
              key={platform}
              href="#"
              variants={fadeInUp}
              whileHover={{ scale: 1.05, backgroundColor: "#ffffff", color: "#000000" }}
              whileTap={{ scale: 0.95 }}
              className="w-full md:w-64 py-4 border border-zinc-800 uppercase font-bold text-xs tracking-widest transition"
            >
              {platform}
            </motion.a>
          ))}
        </motion.div>
      </motion.section>

      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="py-12 border-t border-zinc-900"
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center opacity-50 text-[10px] uppercase tracking-widest">
          <p>&copy; 2026 Keluarga Geming. Bebas Hak Cipta.</p>
          <div className="mt-4 md:mt-0 space-x-6">
            <a href="#" className="hover:text-white transition">Privasi</a>
            <a href="#" className="hover:text-white transition">Syarat</a>
            <a href="#" className="hover:text-white transition">Bantuan</a>
          </div>
        </div>
      </motion.footer>
    </div>
  )
}

export default App
