import { useState } from 'react'
import { Share2, CheckCircle, Shield, MapPin, ChevronLeft, Star, Lock, Award } from 'lucide-react'
import type { Screen, UserMode } from '../App'
import GoldShield from '../components/GoldShield'
import Avatar from '../components/Avatar'

interface TrustPassportProps {
  navigate: (screen: Screen) => void
  goBack: () => void
  userMode: UserMode
}

const reviews = [
  {
    id: 1,
    madam: 'Mrs. Ngozi Okafor',
    location: 'Rayfield GRA, Jos',
    rating: 5,
    comment: 'Kaltume prepared the most exquisite Egusi and Northern dishes I have ever tasted. She is punctual, hygienic, and completely trustworthy.',
    date: 'March 2025',
    verified: true,
  },
  {
    id: 2,
    madam: 'Mrs. Hajiya Binta',
    location: 'Terminus Area, Jos',
    rating: 5,
    comment: 'She managed my kitchen for our Sallah celebration flawlessly. Over 200 guests, zero complaints. Highly recommended!',
    date: 'February 2025',
    verified: true,
  },
  {
    id: 3,
    madam: 'Mrs. Patricia Jibrin',
    location: 'Anglo-Jos, Jos',
    rating: 5,
    comment: 'My go-to chef for all corporate events. Professional attire, NIN verified, and her presentation is world-class.',
    date: 'January 2025',
    verified: true,
  },
  {
    id: 4,
    madam: 'Mrs. Amina Garba',
    location: 'Jos South',
    rating: 5,
    comment: 'Absolutely impeccable service. She even adapted recipes for our international guests. A true specialist!',
    date: 'December 2024',
    verified: true,
  },
  {
    id: 5,
    madam: 'Dr. Comfort Sule',
    location: 'Rayfield, Jos',
    rating: 5,
    comment: 'Perfect for dietary-specific cooking. Handles gluten-free and diabetic meal plans with expertise.',
    date: 'November 2024',
    verified: true,
  },
]

const TrustPassportScreen = ({ navigate, goBack, userMode }: TrustPassportProps) => {
  const [shared, setShared] = useState(false)

  const handleShare = () => {
    setShared(true)
    setTimeout(() => setShared(false), 3000)
  }

  return (
    <div className="screen-container animate-fade-in">
      {/* Navy Header */}
      <div className="navy-pattern px-5 pt-10 pb-6 flex-shrink-0">
        {/* Back button */}
        {userMode !== 'worker' && (
          <button onClick={goBack} className="flex items-center gap-1 text-white/60 text-sm mb-4 hover:text-white transition-colors">
            <ChevronLeft size={16} />
            Back
          </button>
        )}

        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-gold text-xs font-medium tracking-widest uppercase mb-1">Trust Passport</p>
            <h1 className="text-white text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
              Verified Identity
            </h1>
          </div>
          <GoldShield size="md" animated />
        </div>

        {/* Worker Info */}
        <div className="flex items-center gap-4">
          <Avatar name="Kaltume Abdullahi" size={72} badge />
          <div className="flex-1">
            <h2 className="text-white text-lg font-bold">Kaltume Abdullahi</h2>
            <p className="text-gold text-sm font-medium">Specialist Chef</p>
            <div className="flex items-center gap-1.5 mt-1">
              <MapPin size={12} className="text-white/40" />
              <span className="text-white/60 text-xs">Jos North, Plateau State</span>
            </div>
          </div>
          <GoldShield size="md" score={850} />
        </div>

        {/* Score Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-white/50 text-xs">Portable Reputation Score</span>
            <span className="text-gold font-bold text-sm">850/1000</span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{ width: '85%', background: 'linear-gradient(90deg, #D4AF37 0%, #E8C84A 100%)' }}
            />
          </div>
        </div>
      </div>

      {/* Verification Cards */}
      <div className="flex-shrink-0 px-5 py-4 bg-white border-b border-gray-100">
        <p className="text-navy/40 text-xs font-medium uppercase tracking-widest mb-3">Verification Status</p>
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Biometric NIN', value: '98%', icon: <Shield size={18} className="text-gold" />, status: 'Match', ok: true },
            { label: 'Health Status', value: 'Cleared', icon: <CheckCircle size={18} className="text-green-500" />, status: 'Cleared', ok: true },
            { label: 'Background', value: 'Clean', icon: <Lock size={18} className="text-navy" />, status: 'Verified', ok: true },
          ].map(item => (
            <div key={item.label} className="bg-gray-50 rounded-xl p-3 text-center border border-gray-100">
              <div className="flex justify-center mb-1">{item.icon}</div>
              <p className="text-navy font-bold text-xs">{item.value}</p>
              <p className="text-navy/40 text-[10px] leading-tight mt-0.5">{item.label}</p>
              <div className={`mt-1.5 text-[10px] font-medium px-1.5 py-0.5 rounded-full ${item.ok ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                ✓ {item.status}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Reputation Ledger */}
      <div className="scrollable-content px-5 py-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Award size={16} className="text-gold" />
            <h2 className="font-bold text-navy text-sm">Immutable 5-Star Reputation Ledger</h2>
          </div>
          <span className="text-xs text-navy/40">{reviews.length} entries</span>
        </div>

        <div className="flex flex-col gap-3">
          {reviews.map((review, idx) => (
            <div
              key={review.id}
              className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm animate-slide-up"
              style={{ animationDelay: `${idx * 0.06}s`, animationFillMode: 'both', opacity: 0 }}
            >
              {/* Reviewer */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <p className="font-semibold text-navy text-sm">{review.madam}</p>
                  <div className="flex items-center gap-1 mt-0.5">
                    <MapPin size={10} className="text-navy/30" />
                    <span className="text-navy/40 text-xs">{review.location}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={12} fill="#D4AF37" color="#D4AF37" />
                    ))}
                  </div>
                  {review.verified && (
                    <div className="flex items-center gap-0.5">
                      <CheckCircle size={10} className="text-green-500" />
                      <span className="text-green-600 text-[10px] font-medium">Verified</span>
                    </div>
                  )}
                </div>
              </div>

              <p className="text-navy/60 text-xs leading-relaxed italic">"{review.comment}"</p>

              <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
                <span className="text-navy/30 text-[10px]">{review.date}</span>
                <div className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded bg-gold/20 flex items-center justify-center">
                    <Lock size={8} className="text-gold" />
                  </div>
                  <span className="text-navy/30 text-[10px]">Immutable record</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="h-4" />
      </div>

      {/* Bottom CTA */}
      <div className="flex-shrink-0 px-5 pb-6 pt-3 bg-white border-t border-gray-100">
        <button
          onClick={handleShare}
          className="w-full relative overflow-hidden rounded-2xl py-4 font-bold text-navy flex items-center justify-center gap-2 transition-all duration-300 active:scale-95"
          style={{ background: shared ? 'linear-gradient(135deg, #10B981 0%, #059669 100%)' : 'linear-gradient(135deg, #D4AF37 0%, #E8C84A 100%)' }}
        >
          {shared ? (
            <>
              <CheckCircle size={20} className="text-white success-check" />
              <span className="text-white">Copied to Clipboard! ✓</span>
            </>
          ) : (
            <>
              <Share2 size={18} />
              Share My Gold Profile Link
            </>
          )}
        </button>
        <p className="text-center text-navy/30 text-xs mt-2">
          vericrest.ng/k/kaltume-abdullahi-jos
        </p>

        {/* Liveness check button */}
        <button
          onClick={() => navigate('liveness-check')}
          className="w-full mt-2 py-3 rounded-xl border-2 border-navy/10 text-navy/60 text-sm font-medium
            hover:border-gold/30 hover:text-navy transition-all duration-200 flex items-center justify-center gap-2"
        >
          <Shield size={16} className="text-gold" />
          Run Liveness Verification Check
        </button>
      </div>
    </div>
  )
}

export default TrustPassportScreen
