import { ChevronLeft, MapPin, Star, Shield, CheckCircle, Lock, Award, CreditCard, MessageSquare } from 'lucide-react'
import type { Screen } from '../App'
import GoldShield from '../components/GoldShield'
import Avatar from '../components/Avatar'
import StarRating from '../components/StarRating'

interface ProfileDeepDiveProps {
  navigate: (screen: Screen) => void
  goBack: () => void
}

const skills = ['Northern Cuisine', 'Continental', 'Pastry & Baking', 'Event Catering', 'Dietary Meals', 'Halal Certified']
const timeline = [
  { year: '2024', employer: 'Mrs. Ngozi Okafor', role: 'Private Chef', duration: '8 months', rating: 5 },
  { year: '2024', employer: 'Luxury Hotels Jos', role: 'Event Chef', duration: '2 months', rating: 5 },
  { year: '2023', employer: 'Dr. Comfort Sule', role: 'Family Chef', duration: '14 months', rating: 5 },
  { year: '2022', employer: 'Plateau Governor\'s Lodge', role: 'Sous Chef', duration: '6 months', rating: 5 },
]

const ProfileDeepDive = ({ navigate, goBack }: ProfileDeepDiveProps) => {
  return (
    <div className="screen-container bg-white animate-fade-in">
      {/* Navy Header */}
      <div className="navy-pattern flex-shrink-0 px-5 pt-10 pb-6">
        <button onClick={goBack} className="flex items-center gap-1 text-white/60 text-sm mb-4 hover:text-white transition-colors">
          <ChevronLeft size={16} />
          Back to Marketplace
        </button>

        <div className="flex items-start gap-4">
          <Avatar name="Kaltume Abdullahi" size={80} badge />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-white text-lg font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
                Kaltume Abdullahi
              </h1>
            </div>
            <p className="text-gold text-sm font-medium">Specialist Chef</p>
            <div className="flex items-center gap-1.5 mt-1">
              <MapPin size={11} className="text-white/40" />
              <span className="text-white/50 text-xs">Jos North, Plateau State</span>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <StarRating rating={4.9} size={13} />
              <span className="text-white/40 text-xs">(127 reviews)</span>
            </div>
          </div>
          <GoldShield size="md" score={850} />
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-2 mt-4">
          {[
            { label: 'Jobs Done', value: '43' },
            { label: 'Yrs Experience', value: '6' },
            { label: 'Repeat Clients', value: '91%' },
          ].map(stat => (
            <div key={stat.label} className="bg-white/10 rounded-xl p-2.5 text-center">
              <p className="text-gold font-bold text-lg">{stat.value}</p>
              <p className="text-white/50 text-[10px]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="scrollable-content px-5 py-5">
        {/* Verification Strip */}
        <div className="flex gap-2 mb-5 flex-wrap">
          {[
            { icon: Shield, text: 'NIN Verified', color: 'text-gold', bg: 'bg-gold/10 border-gold/20' },
            { icon: CheckCircle, text: 'Health Cleared', color: 'text-green-600', bg: 'bg-green-50 border-green-100' },
            { icon: Lock, text: 'Background Check', color: 'text-navy', bg: 'bg-navy/5 border-navy/10' },
            { icon: Award, text: 'Premium Verified', color: 'text-gold-dark', bg: 'bg-gold/10 border-gold/20' },
          ].map(({ icon: Icon, text, color, bg }) => (
            <div key={text} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium ${color} ${bg}`}>
              <Icon size={11} />
              {text}
            </div>
          ))}
        </div>

        {/* About */}
        <div className="mb-5">
          <h2 className="font-bold text-navy text-sm mb-2">About</h2>
          <p className="text-navy/60 text-sm leading-relaxed">
            A highly skilled Specialist Chef from Jos with over 6 years of experience
            in Northern Nigerian, Continental, and event catering. Kaltume is NIN-verified,
            health-cleared, and holds a sterling 5-star reputation across all previous employers.
            She specializes in large-scale event management, dietary-specific cooking,
            and premium residential catering.
          </p>
        </div>

        {/* Skills */}
        <div className="mb-5">
          <h2 className="font-bold text-navy text-sm mb-2">Specializations</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map(skill => (
              <span key={skill} className="bg-navy/5 text-navy px-3 py-1.5 rounded-full text-xs font-medium border border-navy/10">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Employment Timeline */}
        <div className="mb-5">
          <h2 className="font-bold text-navy text-sm mb-3">Employment History</h2>
          <div className="space-y-3">
            {timeline.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100">
                <div className="w-10 h-10 rounded-xl bg-navy flex items-center justify-center text-gold font-bold text-xs flex-shrink-0">
                  {item.year}
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-navy text-sm">{item.employer}</p>
                  <p className="text-navy/50 text-xs">{item.role} · {item.duration}</p>
                </div>
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={12} fill="#D4AF37" color="#D4AF37" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="h-4" />
      </div>

      {/* Bottom CTAs */}
      <div className="flex-shrink-0 px-5 pb-6 pt-3 border-t border-gray-100 flex gap-3">
        <button
          onClick={() => navigate('escrow-payment')}
          className="flex-1 py-3.5 rounded-xl font-bold text-navy text-sm flex items-center justify-center gap-2
            active:scale-95 transition-all duration-200 shadow-md"
          style={{ background: 'linear-gradient(135deg, #D4AF37 0%, #E8C84A 100%)' }}
        >
          <CreditCard size={16} />
          Hire & Pay Securely
        </button>
        <button className="px-4 py-3.5 rounded-xl border-2 border-navy/10 text-navy
          hover:border-navy/20 transition-all duration-200 active:scale-95">
          <MessageSquare size={18} className="text-navy" />
        </button>
      </div>
    </div>
  )
}

export default ProfileDeepDive
