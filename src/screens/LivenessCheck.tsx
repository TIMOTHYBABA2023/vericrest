import { useState, useEffect, useRef } from 'react'
import { X, CheckCircle, Eye } from 'lucide-react'
import type { Screen } from '../App'

interface LivenessCheckProps {
  navigate: (screen: Screen) => void
  goBack: () => void
  previousScreen: Screen
}

type CheckStage = 'intro' | 'camera' | 'blinking' | 'processing' | 'success' | 'error'

const LivenessCheck = ({ navigate, goBack, previousScreen }: LivenessCheckProps) => {
  const [stage, setStage] = useState<CheckStage>('intro')
  const [countdown, setCountdown] = useState(3)
  const [blinkDetected, setBlinkDetected] = useState(false)
  const [matchScore, setMatchScore] = useState(0)
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  // Start camera
  const startCamera = async () => {
    setStage('camera')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
      // Countdown then go to blinking stage
      let count = 3
      setCountdown(count)
      const interval = setInterval(() => {
        count--
        setCountdown(count)
        if (count <= 0) {
          clearInterval(interval)
          setStage('blinking')
        }
      }, 1000)
    } catch {
      // Fallback: simulate camera even if no real camera
      setStage('blinking')
    }
  }

  // Simulate blink detection
  useEffect(() => {
    if (stage !== 'blinking') return
    const timer = setTimeout(() => {
      setBlinkDetected(true)
    }, 2500)
    return () => clearTimeout(timer)
  }, [stage])

  // After blink detected, process
  useEffect(() => {
    if (!blinkDetected) return
    const timer = setTimeout(() => {
      setStage('processing')
      let score = 0
      const scoreInterval = setInterval(() => {
        score += Math.floor(Math.random() * 8) + 5
        if (score >= 98) {
          score = 98
          clearInterval(scoreInterval)
          setMatchScore(score)
          setTimeout(() => setStage('success'), 400)
        } else {
          setMatchScore(score)
        }
      }, 80)
    }, 800)
    return () => clearTimeout(timer)
  }, [blinkDetected])

  // Stop camera on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop())
      }
    }
  }, [])

  const handleSuccess = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop())
    }
    if (previousScreen === 'escrow-payment') {
      // Go back to escrow with success
      navigate('escrow-payment')
    } else {
      navigate(previousScreen)
    }
  }

  return (
    <div className="screen-container navy-pattern animate-fade-in">
      {/* Header */}
      <div className="flex-shrink-0 flex items-center justify-between px-5 pt-10 pb-4">
        <button onClick={goBack} className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors">
          <X size={18} className="text-white" />
        </button>
        <div className="text-center">
          <p className="text-gold text-xs font-medium tracking-widest uppercase">VeriCrest</p>
          <h1 className="text-white font-bold text-sm">Liveness Verification</h1>
        </div>
        <div className="w-10" />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6">
        {/* INTRO STAGE */}
        {stage === 'intro' && (
          <div className="text-center animate-slide-up" style={{ animationFillMode: 'both' }}>
            <div className="w-28 h-28 rounded-full mx-auto mb-6 flex items-center justify-center"
              style={{ border: '4px solid #D4AF37', backgroundColor: 'rgba(212,175,55,0.15)' }}>
              <Eye size={48} className="text-gold" />
            </div>
            <h2 className="text-white text-2xl font-bold mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
              Liveness Check
            </h2>
            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-xs">
              We need to confirm you are a real person. Please look at the camera
              and <span className="text-gold font-semibold">blink once</span> when prompted.
            </p>

            <div className="flex flex-col gap-3 mb-8">
              {[
                'Ensure good lighting',
                'Look directly at the camera',
                'Remove glasses if possible',
                'Blink naturally when prompted',
              ].map((tip, i) => (
                <div key={tip} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-gold text-xs font-bold">{i + 1}</span>
                  </div>
                  <span className="text-white/70 text-sm">{tip}</span>
                </div>
              ))}
            </div>

            <button
              onClick={startCamera}
              className="w-full py-4 rounded-2xl font-bold text-navy text-base shadow-lg active:scale-95 transition-all duration-200"
              style={{ background: 'linear-gradient(135deg, #D4AF37 0%, #E8C84A 100%)' }}
            >
              Open Camera
            </button>
          </div>
        )}

        {/* CAMERA + COUNTDOWN */}
        {stage === 'camera' && (
          <div className="flex flex-col items-center text-center animate-fade-in w-full">
            {/* Camera Frame */}
            <div className="relative mb-6">
              <div
                className="w-64 h-64 rounded-full overflow-hidden camera-ring flex items-center justify-center"
                style={{ border: '4px solid #D4AF37', backgroundColor: 'rgba(0,0,0,0.6)' }}
              >
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                  style={{ transform: 'scaleX(-1)' }}
                />
                {/* Overlay face guide */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-44 h-56 rounded-full border-2 border-dashed border-gold/50"
                  />
                </div>
              </div>
              {/* Countdown */}
              {countdown > 0 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gold flex items-center justify-center">
                  <span className="text-navy font-bold text-xl">{countdown}</span>
                </div>
              )}
            </div>
            <p className="text-white text-lg font-medium">Position your face in the frame</p>
            <p className="text-gold text-sm mt-1">Starting in {countdown}...</p>
          </div>
        )}

        {/* BLINKING STAGE */}
        {stage === 'blinking' && (
          <div className="flex flex-col items-center text-center w-full animate-fade-in">
            <div className="relative mb-6">
              <div
                className="w-64 h-64 rounded-full overflow-hidden camera-ring flex items-center justify-center"
                style={{ border: `4px solid ${blinkDetected ? '#10B981' : '#D4AF37'}`, backgroundColor: 'rgba(0,0,0,0.7)', transition: 'border-color 0.3s' }}
              >
                {/* Simulated camera view with face overlay */}
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="absolute inset-0 w-full h-full object-cover"
                  style={{ transform: 'scaleX(-1)' }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="w-44 h-56 rounded-full border-2 border-dashed border-gold/50 mb-3" />
                </div>
                {blinkDetected && (
                  <div className="absolute inset-0 bg-green-500/20 flex items-center justify-center">
                    <CheckCircle size={48} className="text-green-400 success-check" />
                  </div>
                )}
              </div>
            </div>

            {!blinkDetected ? (
              <>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-gold live-dot" />
                  <p className="text-gold font-semibold text-lg">Blink to Verify</p>
                </div>
                <p className="text-white/50 text-sm">We're detecting your natural blink...</p>
                {/* Scanning animation */}
                <div className="w-64 h-1 bg-white/10 rounded-full mt-4 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      background: 'linear-gradient(90deg, transparent 0%, #D4AF37 50%, transparent 100%)',
                      animation: 'shimmer 1.5s linear infinite',
                      backgroundSize: '200% auto',
                    }}
                  />
                </div>
              </>
            ) : (
              <>
                <CheckCircle size={24} className="text-green-400 mb-2 success-check" />
                <p className="text-green-400 font-semibold text-lg">Blink Detected!</p>
                <p className="text-white/50 text-sm mt-1">Processing your verification...</p>
              </>
            )}
          </div>
        )}

        {/* PROCESSING STAGE */}
        {stage === 'processing' && (
          <div className="flex flex-col items-center text-center animate-fade-in">
            <div
              className="w-28 h-28 rounded-full flex items-center justify-center mb-6"
              style={{ border: '4px solid #D4AF37', background: 'rgba(212,175,55,0.15)' }}
            >
              <span className="text-3xl font-bold text-gold" style={{ fontFamily: 'Playfair Display' }}>
                {matchScore}%
              </span>
            </div>
            <h2 className="text-white font-bold text-xl mb-2">Analyzing...</h2>
            <p className="text-white/50 text-sm mb-4">Comparing biometric signature</p>
            <div className="w-64 h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-100"
                style={{ width: `${matchScore}%`, background: 'linear-gradient(90deg, #D4AF37 0%, #E8C84A 100%)' }}
              />
            </div>
            <p className="text-gold text-xs mt-2">{matchScore}% match</p>
          </div>
        )}

        {/* SUCCESS STAGE */}
        {stage === 'success' && (
          <div className="flex flex-col items-center text-center animate-slide-up" style={{ animationFillMode: 'both' }}>
            <div className="relative mb-6">
              <div className="absolute inset-0 rounded-full bg-green-400/20 blur-2xl scale-150" />
              <div
                className="w-32 h-32 rounded-full flex items-center justify-center success-check"
                style={{ border: '4px solid #10B981', backgroundColor: 'rgba(16,185,129,0.15)' }}
              >
                <CheckCircle size={56} className="text-green-400" />
              </div>
            </div>

            <h2 className="text-white text-2xl font-bold mb-2" style={{ fontFamily: 'Playfair Display, serif' }}>
              Identity Confirmed!
            </h2>
            <p className="text-white/60 text-sm mb-1">Biometric Match</p>
            <p className="text-gold font-bold text-3xl mb-4" style={{ fontFamily: 'Playfair Display' }}>98%</p>

            <div className="flex gap-4 mb-8">
              {[
                { label: 'Liveness', ok: true },
                { label: 'NIN Match', ok: true },
                { label: 'Face ID', ok: true },
              ].map(({ label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5">
                  <div className="w-10 h-10 rounded-full bg-green-500/20 border border-green-400/40 flex items-center justify-center">
                    <CheckCircle size={18} className="text-green-400" />
                  </div>
                  <span className="text-white/50 text-xs">{label}</span>
                </div>
              ))}
            </div>

            <button
              onClick={handleSuccess}
              className="w-full max-w-xs py-4 rounded-2xl font-bold text-navy text-base shadow-lg active:scale-95 transition-all duration-200"
              style={{ background: 'linear-gradient(135deg, #D4AF37 0%, #E8C84A 100%)' }}
            >
              Continue to Payment Release
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex-shrink-0 px-5 pb-6 text-center">
        <p className="text-white/20 text-xs">Biometric data is encrypted & never stored · VeriCrest Security Protocol v2.1</p>
      </div>
    </div>
  )
}

export default LivenessCheck
