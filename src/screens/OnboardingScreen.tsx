import { Shield, Briefcase, Star, Users, Lock, ArrowRight } from 'lucide-react'
import GoldShield from '../components/GoldShield'

interface OnboardingProps {
  onEmployer: () => void
  onWorker: () => void
  onGatekeeper: () => void
}

const OnboardingScreen = ({ onEmployer, onWorker, onGatekeeper }: OnboardingProps) => {
  return (
    <div className="flex flex-col h-full overflow-y-auto animate-fade-in">
      {/* Header / Hero */}
      <div className="navy-pattern px-6 pt-12 pb-8 flex flex-col items-center text-center">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <GoldShield size="md" animated />
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight" style={{ fontFamily: 'Playfair Display, serif' }}>
              VeriCrest
            </h1>
            <p className="text-gold text-xs font-medium tracking-widest uppercase">Jos Protocol</p>
          </div>
        </div>

        {/* Central Gold Badge */}
        <div className="relative mb-6">
          <div className="absolute inset-0 rounded-full opacity-30 blur-2xl" style={{ backgroundColor: '#D4AF37', transform: 'scale(1.5)' }} />
          <GoldShield size="xl" animated />
        </div>

        <h2 className="text-white text-2xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
          Nigeria's Most Trusted<br />Professional Network
        </h2>
        <p className="text-white/60 text-sm max-w-xs leading-relaxed">
          Bank-grade identity verification and reputation infrastructure for Jos, Plateau State
        </p>

        {/* Trust Indicators */}
        <div className="flex items-center gap-4 mt-6 px-4 py-3 rounded-2xl" style={{ backgroundColor: 'rgba(255,255,255,0.08)' }}>
          <div className="flex items-center gap-1.5">
            <Lock size={14} className="text-gold" />
            <span className="text-white/80 text-xs">NIN-Verified</span>
          </div>
          <div className="w-px h-4 bg-white/20" />
          <div className="flex items-center gap-1.5">
            <Shield size={14} className="text-gold" />
            <span className="text-white/80 text-xs">Escrow Protected</span>
          </div>
          <div className="w-px h-4 bg-white/20" />
          <div className="flex items-center gap-1.5">
            <Star size={14} className="text-gold" />
            <span className="text-white/80 text-xs">Rated 4.9★</span>
          </div>
        </div>
      </div>

      {/* Action Cards */}
      <div className="flex-1 bg-white px-5 pt-6 pb-8">
        <p className="text-navy/50 text-xs font-medium tracking-widest uppercase text-center mb-5">
          How do you want to use VeriCrest?
        </p>

        {/* Employer Card */}
        <button
          onClick={onEmployer}
          className="w-full mb-4 group relative overflow-hidden rounded-2xl border-2 border-navy/10 hover:border-gold transition-all duration-200 hover:shadow-xl active:scale-98 p-5 text-left bg-white"
        >
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            style={{ background: 'linear-gradient(135deg, rgba(0,33,71,0.03) 0%, rgba(212,175,55,0.05) 100%)' }} />
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: 'rgba(0,33,71,0.08)' }}>
              <Briefcase size={24} className="text-navy" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-navy text-base mb-0.5">Hire Local Professionals</h3>
              <p className="text-navy/50 text-xs leading-relaxed">
                Find NIN-verified cooks, drivers & housekeepers near you in Jos
              </p>
            </div>
            <ArrowRight size={20} className="text-gold flex-shrink-0 group-hover:translate-x-1 transition-transform duration-200" />
          </div>
          <div className="mt-3 flex gap-2">
            {['Ngozi (Employer)', 'Amina (Payer)'].map(tag => (
              <span key={tag} className="text-xs bg-gold/10 text-gold-dark px-2.5 py-1 rounded-full font-medium">
                {tag}
              </span>
            ))}
          </div>
        </button>

        {/* Worker Card */}
        <button
          onClick={onWorker}
          className="w-full mb-4 group relative overflow-hidden rounded-2xl border-2 border-gold/30 hover:border-gold transition-all duration-200 hover:shadow-xl active:scale-98 p-5 text-left"
          style={{ background: 'linear-gradient(135deg, #002147 0%, #003366 100%)' }}
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 bg-gold/20">
              <Shield size={24} className="text-gold" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-white text-base mb-0.5">Get Verified & Find Work</h3>
              <p className="text-white/50 text-xs leading-relaxed">
                Build your Trust Passport and earn premium rates in Jos
              </p>
            </div>
            <ArrowRight size={20} className="text-gold flex-shrink-0 group-hover:translate-x-1 transition-transform duration-200" />
          </div>
          <div className="mt-3 flex gap-2">
            {['Kaltume (Chef)', 'Istifanus (Driver)'].map(tag => (
              <span key={tag} className="text-xs bg-white/10 text-gold px-2.5 py-1 rounded-full font-medium">
                {tag}
              </span>
            ))}
          </div>
        </button>

        {/* Gatekeeper Card */}
        <button
          onClick={onGatekeeper}
          className="w-full group relative overflow-hidden rounded-2xl border-2 border-gray-100 hover:border-gold/30 transition-all duration-200 hover:shadow-lg active:scale-98 p-5 text-left bg-gray-50"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 bg-white border border-gray-200">
              <Users size={24} className="text-navy/60" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-navy text-base mb-0.5">Estate Security Dashboard</h3>
              <p className="text-navy/50 text-xs leading-relaxed">
                Digital gate management for Bature & estate managers
              </p>
            </div>
            <ArrowRight size={20} className="text-navy/30 flex-shrink-0 group-hover:translate-x-1 group-hover:text-gold transition-all duration-200" />
          </div>
        </button>

        {/* Footer */}
        <p className="text-center text-navy/30 text-xs mt-6">
          Secured by VeriCrest · Jos, Plateau State, Nigeria 🇳🇬
        </p>
      </div>
    </div>
  )
}

export default OnboardingScreen
