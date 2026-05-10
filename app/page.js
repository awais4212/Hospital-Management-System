import React from 'react'
import Link from 'next/link'

const services = [
  { icon: '❤️', bg: '#eef5fc', title: 'Cardiology', desc: 'Advanced heart care including diagnostics, treatment, and cardiac rehabilitation programs.' },
  { icon: '🧠', bg: '#f0fef4', title: 'Neurology', desc: 'Expert diagnosis and treatment of neurological disorders with cutting-edge technology.' },
  { icon: '🦴', bg: '#fff7ed', title: 'Orthopedics', desc: 'Bone, joint and muscle care from injury recovery to complex surgical procedures.' },
  { icon: '🔬', bg: '#fdf4ff', title: 'Pathology Lab', desc: 'Accurate diagnostic testing with results delivered quickly and securely.' },
]

const doctors = [
  { emoji: '👨‍⚕️', bg: '#eef5fc', name: 'Dr. Bilal Raza',   specialty: 'Cardiologist' },
  { emoji: '👩‍⚕️', bg: '#f0fef4', name: 'Dr. Ayesha Khan',  specialty: 'Neurologist' },
  { emoji: '👨‍⚕️', bg: '#fff7ed', name: 'Dr. Omar Farooq',  specialty: 'Orthopedic Surgeon' },
  { emoji: '👩‍⚕️', bg: '#fdf4ff', name: 'Dr. Sara Malik',   specialty: 'Pathologist' },
]

const stats = [
  { num: '50k+', label: 'Patients Served' },
  { num: '120+', label: 'Specialist Doctors' },
  { num: '98%',  label: 'Satisfaction Rate' },
  { num: '24/7', label: 'Emergency Care' },
]

export default function Page() {
  return (
    <main className="min-h-screen bg-white text-slate-700 font-sans">
      

      {/* ── HERO ── */}
      <section className="max-w-6xl mx-auto px-8 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left */}
        <div>
          <span className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-600 text-xs font-medium px-4 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" />
            Trusted Healthcare, Est. 2005
          </span>

          <h1 className="font-serif text-5xl font-bold leading-tight text-slate-900 mb-5">
            Your Health is Our{' '}
            <span className="text-blue-600 underline decoration-sky-400 underline-offset-4">
              Priority
            </span>
          </h1>

          <p className="text-slate-500 text-base leading-relaxed mb-8 max-w-md font-light">
            World-class medical care delivered with compassion. From emergency
            to specialist consultations — we're here for every step of your
            health journey.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link href="#" className="bg-gradient-to-r from-blue-600 to-sky-500 text-white px-7 py-3 rounded-xl text-sm font-medium shadow-lg shadow-blue-200 hover:-translate-y-0.5 transition-transform">
              Book Appointment
            </Link>
            <Link href="#" className="border border-blue-200 text-blue-600 px-7 py-3 rounded-xl text-sm font-medium hover:bg-blue-50 transition-colors">
              Our Services →
            </Link>
          </div>
        </div>

        {/* Right card */}
        <div className="bg-gradient-to-br from-blue-50 to-sky-100 rounded-3xl p-8 border border-blue-100 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {stats.map(({ num, label }) => (
              <div key={label} className="bg-white rounded-2xl p-4 shadow-sm">
                <p className="font-serif text-3xl font-bold text-slate-900">{num}</p>
                <p className="text-xs text-slate-500 mt-1">{label}</p>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm">
            <div className="w-11 h-11 bg-gradient-to-br from-blue-600 to-sky-500 rounded-xl flex items-center justify-center text-xl">
              🏥
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">Next Available Slot</p>
              <p className="text-xs text-slate-500">Today at 2:30 PM — Dr. Ayesha Khan</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="bg-slate-50 py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-medium text-blue-600 tracking-widest uppercase mb-2">What We Offer</p>
          <h2 className="font-serif text-4xl font-bold text-slate-900 mb-10">Comprehensive Medical Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map(({ icon, bg, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-6 border border-slate-100 hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                <div className="w-13 h-13 rounded-xl flex items-center justify-center text-2xl mb-5 w-12 h-12" style={{ background: bg }}>
                  {icon}
                </div>
                <h3 className="font-serif text-lg font-semibold text-slate-900 mb-2">{title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DOCTORS ── */}
      <section className="py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-medium text-blue-600 tracking-widest uppercase mb-2">Our Team</p>
          <h2 className="font-serif text-4xl font-bold text-slate-900 mb-10">Meet Our Specialists</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {doctors.map(({ emoji, bg, name, specialty }) => (
              <div key={name} className="rounded-2xl border border-slate-100 overflow-hidden hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                <div className="h-36 flex items-center justify-center text-6xl" style={{ background: bg }}>
                  {emoji}
                </div>
                <div className="p-4">
                  <h4 className="font-serif text-lg font-semibold text-slate-900">{name}</h4>
                  <span className="text-xs text-blue-600 font-medium">{specialty}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-slate-900 py-20 px-8 text-center">
        <h2 className="font-serif text-4xl font-bold text-white mb-4">Ready to Take the First Step?</h2>
        <p className="text-slate-400 max-w-md mx-auto mb-8 leading-relaxed">
          Book an appointment today and experience healthcare that puts you first.
        </p>
        <a href="#" className="inline-block bg-white text-slate-900 font-semibold px-8 py-3.5 rounded-xl shadow-xl hover:-translate-y-0.5 transition-transform">
          Book an Appointment
        </a>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-slate-900 border-t border-white/10 py-5 text-center text-slate-600 text-xs">
        © 2025 MyHospital. All rights reserved.
      </footer>
    </main>
  )
}