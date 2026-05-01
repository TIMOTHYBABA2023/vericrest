import { Shield } from 'lucide-react'

interface GoldShieldProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  score?: number
  className?: string
  animated?: boolean
}

const sizes = {
  sm: { shield: 32, icon: 16, text: 'text-xs' },
  md: { shield: 48, icon: 22, text: 'text-sm' },
  lg: { shield: 72, icon: 32, text: 'text-base' },
  xl: { shield: 100, icon: 44, text: 'text-xl' },
}

const GoldShield = ({ size = 'md', score, className = '', animated = false }: GoldShieldProps) => {
  const { shield, icon, text } = sizes[size]

  return (
    <div
      className={`relative inline-flex items-center justify-center ${animated ? 'animate-pulse-gold' : ''} ${className}`}
      style={{ width: shield, height: shield }}
    >
      {/* Glow effect */}
      <div
        className="absolute inset-0 rounded-full opacity-20 blur-lg"
        style={{ backgroundColor: '#D4AF37' }}
      />
      {/* Shield */}
      <div className="relative flex items-center justify-center">
        <Shield
          size={shield}
          fill="#D4AF37"
          color="#B8960C"
          strokeWidth={1.5}
        />
        {score !== undefined ? (
          <span
            className={`absolute font-bold text-navy ${text}`}
            style={{ fontFamily: 'DM Sans, sans-serif', letterSpacing: '-0.02em' }}
          >
            {score}
          </span>
        ) : (
          <svg
            className="absolute"
            width={icon}
            height={icon}
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M9 12l2 2 4-4"
              stroke="#002147"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
    </div>
  )
}

export default GoldShield
