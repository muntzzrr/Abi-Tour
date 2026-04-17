'use client'

import React, { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import { 
  Menu, X, MapPin, CheckCircle2, Plane, Bus, Gift, Briefcase, 
  ChevronRight, Star, Users, ShieldCheck, HeartHandshake, MessageCircle,
  Phone, Mail, Facebook, Instagram, Clock, Quote
} from 'lucide-react'

const WA_PHONE = "6281234567890"
const WA_LINK = `https://wa.me/${WA_PHONE}`

const LOGO_WHITE = "https://myimgs.org/storage/images/20245/logo abi putih.png"
const LOGO_COLOR = "https://myimgs.org/storage/images/20244/vk9b6zc9pnrg80cxayp8wrwjs4_result_0.png"

const packages = [
  {
    name: "Paket 10 Hari",
    subtitle: "Perjalanan Ibadah Efisien",
    prices: { quad: "21.250.000", triple: "22.000.000", double: "22.750.000" },
    popular: false
  },
  {
    name: "Paket 13 Hari",
    subtitle: "Lebih Lama di Tanah Suci",
    prices: { quad: "22.750.000", triple: "23.750.000", double: "24.750.000" },
    popular: true
  },
  {
    name: "Paket 20 Hari",
    subtitle: "Ibadah Maksimal & Penuh Berkah",
    prices: { quad: "26.000.000", triple: "28.000.000", double: "30.000.000" },
    popular: false
  }
]

const facilities = [
  {
    icon: <Plane className="h-6 w-6 text-sky-500" />,
    title: "Akomodasi & Penerbangan",
    items: [
      "Penerbangan: Direct Flight (Saudi Airlines)",
      "Hotel Madinah (Bintang 3): Alsyam 1 / Raudhoh Aqiq / Sama' Almasi",
      "Hotel Mekah (Bintang 3): Fajar Badi 1 / Mathir Jiwar / Grand Rayah"
    ]
  },
  {
    icon: <Bus className="h-6 w-6 text-sky-500" />,
    title: "Transportasi",
    items: [
      "Bus Full AC untuk perjalanan Pulang Pergi (PP)",
      "Mobilitas ziarah penuh kenyamanan"
    ]
  },
  {
    icon: <Gift className="h-6 w-6 text-amber-500" />,
    title: "Fasilitas Tambahan (GRATIS)",
    items: [
      "Suntik Meningitis",
      "Tour Toif"
    ]
  },
  {
    icon: <Briefcase className="h-6 w-6 text-amber-500" />,
    title: "Perlengkapan Jemaah",
    items: [
      "Tas Koper, Tas Tenteng Troli, Tas Paspor, Tas Sendal",
      "Kain Ihram (Laki-laki) & Mukenah (Perempuan)",
      "Buku Panduan Umroh & Bantal Leher",
      "Bakal Batik Seragam & Jilbab (Perempuan)"
    ]
  }
]

const testimonials = [
  {
    text: "Pelayanan sangat memuaskan. Dari awal pendaftaran sampai kepulangan diurus dengan sangat baik. Pembimbingnya sabar dan sangat menguasai materi ibadah. Hotelnya juga dekat dengan masjid.",
    name: "Fatima Khoury",
    username: "jamaah_2023",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&q=80"
  },
  {
    text: "Alhamdulillah umroh pertama keluarga kami berjalan lancar. Makanannya cocok di lidah, full menu Indonesia. Bus yang digunakan saat city tour juga sangat nyaman dan ber-AC dingin.",
    name: "Hassan Ali",
    username: "keluarga_ali",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&q=80"
  },
  {
    text: "Sangat direkomendasikan untuk yang mencari paket umroh berkualitas. Harga terjangkau tapi fasilitas bintang 5. Apalagi dapat tiket kereta cepat Haramain, sangat menyingkat waktu perjalanan.",
    name: "Jorge Martínez",
    username: "jorge_mz12",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&q=80"
  },
  {
    text: "Pendamping muthawwif sangat informatif saat ziarah mekah madinah. Penanganan bagasi rapi sehingga kami tidak repot urus koper. Terima kasih Abi Tour atas pengalaman spiritual yang luar biasa ini.",
    name: "Nicolás Sánchez",
    username: "nicolas_2024",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80"
  },
  {
    text: "Terharu dengan pelayanan ekstra berupa kursi roda gratis untuk orang tua kami. Staff sangat sigap membantu di setiap rute ibadah. Mabrur bersama Abi Tour insya Allah.",
    name: "Noel Jensen",
    username: "noel_jensen",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop&q=80"
  },
  {
    text: "Fasilitas perlengkapan komplit dan koper kualitas bagus. Kami tidak pusing persiapan lagi. Semuanya transparan dan sesuai dengan janji akad di awal pendaftaran.",
    name: "Ahmad Khan",
    username: "ahmad_k88",
    avatar: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?w=150&h=150&fit=crop&q=80"
  }
]

const advantages = [
  {
    icon: <Users className="h-8 w-8 text-sky-500" />,
    title: "Pembimbing Berpengalaman",
    desc: "Dibimbing langsung oleh asatidz bersertifikat dan berpengalaman."
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-amber-500" />,
    title: "Fasilitas Terjamin",
    desc: "Akomodasi dan transportasi terbaik demi kenyamanan ibadah Anda."
  },
  {
    icon: <HeartHandshake className="h-8 w-8 text-sky-500" />,
    title: "Layanan Sepenuh Hati",
    desc: "Kami melayani dari hati untuk memastikan ibadah Anda mabrur."
  }
]

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const elem = document.getElementById(id)
    elem?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-white selection:bg-sky-200 selection:text-sky-900 font-sans">
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <Link href="/" className="flex items-center z-50 transition-transform hover:scale-105 active:scale-95">
              <img 
                src={isScrolled ? LOGO_COLOR : LOGO_WHITE} 
                alt="Abi Tour Logo" 
                className="h-14 sm:h-16 w-auto object-contain transition-all duration-300 drop-shadow-md"
              />
            </Link>

            <div className="hidden md:flex items-center gap-8">
              <a href="#mengapa" onClick={(e) => scrollToSection(e, 'mengapa')} className={`text-sm font-medium hover:text-sky-400 transition-colors ${isScrolled ? 'text-slate-600' : 'text-white/90'}`}>Keunggulan</a>
              <a href="#paket" onClick={(e) => scrollToSection(e, 'paket')} className={`text-sm font-medium hover:text-sky-400 transition-colors ${isScrolled ? 'text-slate-600' : 'text-white/90'}`}>Harga Paket</a>
              <a href="#fasilitas" onClick={(e) => scrollToSection(e, 'fasilitas')} className={`text-sm font-medium hover:text-sky-400 transition-colors ${isScrolled ? 'text-slate-600' : 'text-white/90'}`}>Fasilitas</a>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${isScrolled ? 'bg-sky-500 text-white hover:bg-sky-600 shadow-md hover:shadow-lg' : 'bg-white text-slate-900 hover:bg-gray-100 shadow-lg'}`}>
                Hubungi Kami
              </a>
            </div>

            <button className="md:hidden z-50 p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen 
                ? <X className={`h-6 w-6 ${isScrolled ? 'text-slate-900' : 'text-slate-900'}`} /> 
                : <Menu className={`h-6 w-6 ${isScrolled ? 'text-slate-900' : 'text-white'}`} />
              }
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="fixed inset-0 bg-white z-40 pt-24 px-6 flex flex-col gap-6">
             <a href="#mengapa" onClick={(e) => scrollToSection(e, 'mengapa')} className="text-xl font-medium text-slate-800">Keunggulan Kami</a>
             <a href="#paket" onClick={(e) => scrollToSection(e, 'paket')} className="text-xl font-medium text-slate-800">Harga Paket Umroh</a>
             <a href="#fasilitas" onClick={(e) => scrollToSection(e, 'fasilitas')} className="text-xl font-medium text-slate-800">Fasilitas Jemaah</a>
             <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="mt-4 px-6 py-4 bg-sky-500 text-white text-center rounded-xl font-semibold text-lg flex justify-center items-center gap-2 shadow-lg">
                <MessageCircle className="h-5 w-5" /> Chat WhatsApp
             </a>
          </div>
        )}
      </nav>

      <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-xl hover:scale-110 active:scale-95 transition-all outline-none border-4 border-white/50 focus:ring-4 focus:ring-[#25D366]/30">
        <MessageCircle size={32} className="fill-current" />
      </a>

      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0 bg-slate-900">
          <Image
            src="https://upload.wikimedia.org/wikipedia/commons/7/79/The_Kaaba_during_Hajj.jpg"
            alt="Mekkah Background"
            fill
            className="object-cover object-center opacity-70"
            priority
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-slate-900/90" />

        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-10">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6">
            <span className="flex h-2 w-2 rounded-full bg-amber-400 animate-pulse"></span>
            <span className="text-sm font-medium text-white tracking-wide uppercase">Pendaftaran Terbuka</span>
          </motion.div>
          
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 leading-tight tracking-tight">
            Wujudkan Niat Suci Anda<br className="hidden md:block"/> Bersama <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-sky-500">Abi Tour</span>
          </motion.h1>
          
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-lg md:text-2xl text-slate-200 mb-6 max-w-2xl mx-auto font-light">
            Solusi perjalanan umroh terpercaya dengan pelayanan profesional dan fasilitas kenyamanan maksimal.
          </motion.p>
          
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#paket" onClick={(e) => scrollToSection(e, 'paket')} className="w-full sm:w-auto px-8 py-4 bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white font-semibold rounded-full transition-all duration-300 shadow-xl hover:-translate-y-0.5 text-lg flex items-center justify-center gap-2 group">
              Lihat Paket Umroh
              <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold rounded-full transition-all duration-300 shadow-lg text-lg flex items-center justify-center gap-2">
              <MessageCircle className="h-5 w-5" />
              Hubungi WhatsApp
            </a>
          </motion.div>
        </div>
      </section>

      <section id="mengapa" className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Mengapa Memilih Abi Tour?</h2>
            <div className="h-1 w-20 bg-amber-500 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {advantages.map((adv, idx) => (
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: idx * 0.1 }} key={idx} className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow border border-slate-100 flex flex-col items-center text-center">
                <div className="h-16 w-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 shadow-inner text-amber-500">
                  {adv.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{adv.title}</h3>
                <p className="text-slate-600 leading-relaxed">{adv.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="paket" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Pilihan Paket Kenyamanan Anda</h2>
            <p className="text-slate-600 text-lg">Transparan, terjangkau, dan fasilitas terjamin.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
            {packages.map((pkg) => (
              <div 
                key={pkg.name} 
                className={`flex flex-col rounded-[2rem] overflow-hidden transition-all duration-300 bg-white relative ${pkg.popular ? 'border-2 border-[#dfaf35] shadow-2xl scale-100 lg:scale-105 z-10' : 'shadow-xl border border-slate-100'}`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 right-6 bg-[#dfaf35] text-white text-[11px] font-bold px-4 py-1.5 rounded-b-lg uppercase tracking-wider z-10">
                    Best Seller
                  </div>
                )}
                
                <div className={`py-8 px-6 text-center text-white ${pkg.popular ? 'bg-[#1badd1]' : 'bg-[#0f172a]'}`}>
                  <h3 className="text-2xl font-bold mb-1">{pkg.name}</h3>
                  <p className="text-sm font-light text-white/80">{pkg.subtitle}</p>
                </div>

                <div className="p-6 md:p-8 space-y-6">
                  <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                    <div className="text-left">
                      <div className="font-bold text-slate-800">QUAD</div>
                      <div className="text-xs text-slate-500">4 Orang/Kamar</div>
                    </div>
                    <div className="text-xl font-bold text-[#1badd1]">
                      IDR {pkg.prices.quad}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                    <div className="text-left">
                      <div className="font-bold text-slate-800">TRIPLE</div>
                      <div className="text-xs text-slate-500">3 Orang/Kamar</div>
                    </div>
                    <div className="text-xl font-bold text-[#1badd1]">
                      IDR {pkg.prices.triple}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                    <div className="text-left">
                      <div className="font-bold text-slate-800">DOUBLE</div>
                      <div className="text-xs text-slate-500">2 Orang/Kamar</div>
                    </div>
                    <div className="text-xl font-bold text-[#1badd1]">
                      IDR {pkg.prices.double}
                    </div>
                  </div>

                  <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className={`mt-6 w-full block text-center py-3 md:py-4 rounded-xl font-semibold transition-all ${pkg.popular ? 'bg-[#dfaf35] hover:bg-[#c99d2d] text-white shadow-md' : 'bg-slate-100 hover:bg-slate-200 text-slate-800'}`}>
                    Pilih Paket Ini
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-amber-50 border border-amber-200 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
             <div className="absolute -right-10 -top-10 text-amber-200/40 transform rotate-12 scale-150">
                <ShieldCheck size={200} />
             </div>
             <div className="relative z-10 flex-1">
                <h3 className="text-2xl font-bold text-amber-900 flex items-center gap-2 mb-3">
                  <Star className="h-6 w-6 text-amber-600 fill-amber-600" />
                  Informasi Penting
                </h3>
                <p className="text-amber-800 text-lg">Booking seat terbatas hanya dengan <span className="font-bold bg-amber-200 px-2 rounded">DP Rp 2.500.000,-</span></p>
                <div className="mt-4 flex items-start gap-2 bg-white/50 p-4 rounded-xl">
                  <CheckCircle2 className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                  <p className="text-sm text-amber-900"><strong>Catatan:</strong> Harga belum termasuk pembuatan Paspor, Visa Progresif, dan Transportasi VFS.</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      <section id="fasilitas" className="py-24 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Fasilitas & Layanan Kami</h2>
            <p className="text-lg text-slate-600">Nilai tambah dari kami untuk memastikan ibadah Anda berjalan khusyuk dan lancar.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {facilities.map((fac, idx) => (
              <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-14 w-14 rounded-2xl bg-slate-50 shadow-inner flex items-center justify-center">
                    {fac.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">{fac.title}</h3>
                </div>
                <ul className="space-y-4">
                  {fac.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-slate-600">
                      <div className="mt-1 h-2 w-2 rounded-full bg-sky-400 shrink-0"></div>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="testimoni" className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block px-4 py-1.5 rounded-full border border-amber-500/30 text-amber-600 text-sm font-semibold tracking-wider uppercase mb-6 bg-amber-50">
              Testimonials
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">Our trusted clients</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testi, idx) => (
              <div key={idx} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-md transition-all">
                <Quote className="h-10 w-10 text-slate-200 fill-slate-200 mb-6 rotate-180" />
                
                <p className="text-slate-600 leading-relaxed mb-8 min-h-[120px]">
                  {testi.text.split(/(pelayanan sangat memuaskan|full menu indonesia|kereta cepat haramain|penanganan bagasi rapi|kursi roda gratis|transparan)/i).map((part, i) => 
                    part.toLowerCase().match(/(pelayanan sangat memuaskan|full menu indonesia|kereta cepat haramain|penanganan bagasi rapi|kursi roda gratis|transparan)/) 
                      ? <strong key={i} className="text-amber-500 font-semibold">{part}</strong> 
                      : part
                  )}
                </p>
                
                <div className="flex items-center gap-4 border-t border-slate-100 pt-6 mt-auto">
                  <img 
                    src={testi.avatar} 
                    alt={testi.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900">{testi.name}</h4>
                    <span className="text-sm text-slate-500">@{testi.username}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-sky-500 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Kuota Terbatas!</h2>
          <p className="text-xl md:text-2xl text-sky-100 mb-10 font-light">Segera amankan seat Anda.</p>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-white text-sky-600 hover:bg-slate-50 font-bold rounded-full text-xl shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all hover:scale-105 active:scale-95 group">
            <MessageCircle className="h-7 w-7 text-[#25D366] group-hover:scale-110 transition-transform" />
            Amankan Seat Sekarang
          </a>
        </div>
      </section>

      <footer className="bg-slate-900 text-slate-300 py-16 border-t-[8px] border-amber-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-sm lg:text-base">
            <div className="space-y-4">
              <div className="flex items-center mb-6">
                <img src={LOGO_WHITE} alt="Abi Tour Logo Minimalist" className="h-20 w-auto object-contain" />
              </div>
              <p className="leading-relaxed opacity-80">
                Penyelenggara Tour & Travel Haji dan Umroh resmi yang berfokus pada kenyamanan ibadah Anda.
              </p>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white mb-6">Kontak Kami</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-sky-400 shrink-0" />
                  <span>+62 812-3456-7890</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-sky-400 shrink-0" />
                  <span>info@abitour.com</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white mb-6">Temukan Kami</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-sky-400 shrink-0 mt-1" />
                  <span className="leading-relaxed">Jl. Contoh Alamat No. 12<br/>Jakarta Selatan</span>
                </li>
                <li className="flex items-start gap-3 pt-2">
                  <Clock className="h-5 w-5 text-sky-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">Senin - Sabtu<br/>08.00 - 17.00</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold text-white mb-6">Media Sosial</h4>
              <div className="flex gap-4">
                <a href="#" className="h-10 w-10 rounded-full bg-slate-800 hover:bg-sky-500 flex items-center justify-center transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="h-10 w-10 rounded-full bg-slate-800 hover:bg-sky-500 flex items-center justify-center transition-colors">
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
            &copy; {new Date().getFullYear()} Abi Tour. Hak Cipta Dilindungi.
          </div>
        </div>
      </footer>
    </div>
  )
}
