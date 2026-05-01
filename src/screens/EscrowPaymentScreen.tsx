import { useState } from 'react'
import { Shield, Lock, ChevronLeft, CheckCircle, CreditCard, Zap } from 'lucide-react'
import type { Screen } from '../App'

interface EscrowPaymentProps {
  navigate: (screen: Screen) => void
  goBack: () => void
}

const EscrowPaymentScreen = ({ navigate, goBack }: EscrowPaymentProps) => {
  const [confirmed] = useState(false)
  const [releasing, setReleasing] = useState(false)

  const handleConfirm = () => {
    setReleasing(true)
    navigate('liveness-check')
  }

  if (confirmed) {
    return (
      <div className="screen-container bg-white animate-fade-in">
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          {/* Success Animation */}
          <div className="relative mb-6">
            <div className="absolute inset-0 rounded-full bg-green-400/20 blur-2xl scale-150" />
            <div className="w-28 h-28 rounded-full bg-green-50 border-4 border-green-400 flex items-center justify-center success-check">
              <CheckCircle size={56} className="text-green-500" />
            </div>
          </div>

          <h1 className="text-navy text-2xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
            Funds Released!
          </h1>
          <p className="text-navy/50 text-sm mb-1">Payment successfully transferred to</p>
          <p className="text-navy font-bold text-lg mb-4">Kaltume Abdullahi</p>

          <div className="w-full bg-green-50 border border-green-100 rounded-2xl p-4 mb-6">
            <div className="flex justify-between items-center">
              <span className="text-navy/60 text-sm">Amount Released</span>
              <span className="font-bold text-navy text-lg">₦100,000</span>
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-navy/60 text-sm">Transaction ID</span>
              <span className="text-navy/40 text-xs font-mono">VRC-2025-JOS-0847</span>
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-navy/60 text-sm">Status</span>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span className="text-green-600 text-sm font-semibold">Confirmed</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3 w-full">
            <button
              onClick={goBack}
              className="flex-1 py-3.5 rounded-xl border-2 border-navy/10 text-navy font-semibold text-sm
                hover:border-navy/20 transition-all duration-200 active:scale-95"
            >
              Back to Home
            </button>
            <button
              className="flex-1 py-3.5 rounded-xl font-bold text-navy text-sm active:scale-95 transition-all duration-200"
              style={{ background: 'linear-gradient(135deg, #D4AF37 0%, #E8C84A 100%)' }}
            >
              Download Receipt
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="screen-container bg-white animate-fade-in">
      {/* Header */}
      <div className="flex-shrink-0 px-5 pt-10 pb-5 border-b border-gray-100">
        <button onClick={goBack} className="flex items-center gap-1 text-navy/50 text-sm mb-4 hover:text-navy transition-colors">
          <ChevronLeft size={16} />
          Back
        </button>
        <p className="text-navy/40 text-xs font-medium uppercase tracking-widest">Secure Escrow</p>
        <h1 className="text-navy text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
          Amina's Payment
        </h1>
      </div>

      <div className="scrollable-content px-5 py-6">
        {/* Central Escrow Badge */}
        <div className="flex flex-col items-center mb-8">
          <div className="relative mb-4">
            <div className="absolute inset-0 rounded-full opacity-20 blur-xl scale-150" style={{ backgroundColor: '#D4AF37' }} />
            <div
              className="w-28 h-28 rounded-full flex flex-col items-center justify-center relative"
              style={{ background: 'linear-gradient(135deg, #002147 0%, #003366 100%)', border: '4px solid #D4AF37' }}
            >
              <Shield size={40} fill="#D4AF37" color="#B8960C" strokeWidth={1.5} />
            </div>
          </div>
          <div className="text-center">
            <p className="font-bold text-navy text-base">Funds Secured in Escrow</p>
            <p className="text-navy/40 text-xs mt-1">Released only after biometric confirmation</p>
          </div>

          {/* Security badges */}
          <div className="flex gap-3 mt-4">
            {[
              { icon: Lock, label: 'Encrypted', color: 'text-navy' },
              { icon: Shield, label: 'Protected', color: 'text-gold' },
              { icon: Zap, label: 'Instant', color: 'text-green-600' },
            ].map(({ icon: Icon, label, color }) => (
              <div key={label} className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center">
                  <Icon size={18} className={color} />
                </div>
                <span className="text-navy/40 text-[10px]">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Breakdown */}
        <div className="bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden mb-5">
          <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
            <CreditCard size={15} className="text-navy/50" />
            <h2 className="font-bold text-navy text-sm">Payment Breakdown</h2>
          </div>

          <div className="px-4 py-4 space-y-3">
            {/* Worker */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-navy font-medium text-sm">Kaltume Abdullahi</p>
                <p className="text-navy/40 text-xs">Specialist Chef · 1 Month</p>
              </div>
              <span className="font-bold text-navy text-base">₦100,000</span>
            </div>

            <div className="border-t border-dashed border-gray-200" />

            {/* Service Fee */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-navy/60 text-sm">VeriCrest Service Fee</p>
                <p className="text-navy/30 text-xs">5% Trust & Verification</p>
              </div>
              <span className="text-navy/60 text-sm">₦5,000</span>
            </div>

            {/* Insurance */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-navy/60 text-sm">Escrow Protection</p>
                <p className="text-navy/30 text-xs">Money-back guarantee</p>
              </div>
              <span className="text-green-600 text-sm font-medium">FREE</span>
            </div>

            <div className="border-t border-gray-200 mt-2" />

            {/* Total */}
            <div
              className="flex items-center justify-between py-2 px-3 rounded-xl"
              style={{ background: 'linear-gradient(135deg, rgba(0,33,71,0.05) 0%, rgba(212,175,55,0.08) 100%)' }}
            >
              <div>
                <p className="font-bold text-navy text-sm">Total Secure Payment</p>
                <p className="text-navy/40 text-xs">Held in VeriCrest Escrow</p>
              </div>
              <span
                className="font-bold text-navy text-xl"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                ₦105,000
              </span>
            </div>
          </div>
        </div>

        {/* Trust Indicator */}
        <div className="flex items-center gap-3 bg-navy/5 rounded-xl p-3 mb-6">
          <CheckCircle size={18} className="text-green-500 flex-shrink-0" />
          <p className="text-navy/60 text-xs leading-relaxed">
            Payment protected by VeriCrest escrow. Funds are released only after
            biometric confirmation from both parties.
          </p>
        </div>

        {/* Timeline */}
        <div className="mb-6">
          <h3 className="font-bold text-navy text-sm mb-3">Payment Timeline</h3>
          {[
            { step: 'Payment Initiated', status: 'done', time: 'Today, 10:00 AM' },
            { step: 'Funds in Escrow', status: 'done', time: 'Today, 10:01 AM' },
            { step: 'Biometric Release', status: 'pending', time: 'Awaiting' },
            { step: 'Worker Receives Funds', status: 'upcoming', time: 'After release' },
          ].map(({ step, status, time }, idx) => (
            <div key={step} className="flex items-start gap-3">
              <div className="flex flex-col items-center">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2
                  ${status === 'done' ? 'bg-green-500 border-green-500' :
                    status === 'pending' ? 'bg-gold border-gold' : 'bg-white border-gray-200'}`}>
                  {status === 'done' && <CheckCircle size={12} className="text-white" />}
                  {status === 'pending' && <div className="w-2 h-2 rounded-full bg-white live-dot" />}
                </div>
                {idx < 3 && <div className={`w-0.5 h-6 ${status === 'done' ? 'bg-green-300' : 'bg-gray-200'}`} />}
              </div>
              <div className="pt-0.5 pb-4">
                <p className={`text-sm font-medium ${status === 'done' ? 'text-navy' : status === 'pending' ? 'text-gold-dark' : 'text-navy/30'}`}>
                  {step}
                </p>
                <p className="text-navy/30 text-xs">{time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="flex-shrink-0 px-5 pb-6 pt-3 border-t border-gray-100">
        <button
          onClick={handleConfirm}
          disabled={releasing}
          className="w-full py-4 rounded-2xl font-bold text-navy text-base flex items-center justify-center gap-3
            shadow-lg active:scale-95 transition-all duration-200 disabled:opacity-70"
          style={{ background: releasing ? '#E8C84A' : 'linear-gradient(135deg, #D4AF37 0%, #E8C84A 100%)' }}
        >
          {releasing ? (
            <>
              <div className="w-5 h-5 border-2 border-navy/40 border-t-navy rounded-full animate-spin" />
              Opening Biometric Check...
            </>
          ) : (
            <>
              <Shield size={20} />
              Confirm Biometric Release
            </>
          )}
        </button>
        <p className="text-center text-navy/30 text-xs mt-2">
          You'll be asked to complete a liveness check
        </p>
      </div>
    </div>
  )
}

export default EscrowPaymentScreen
