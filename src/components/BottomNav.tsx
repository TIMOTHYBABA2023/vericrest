import { Home, Search, Shield, CreditCard, User } from 'lucide-react'
import type { Screen, UserMode } from '../App'

interface BottomNavProps {
  currentScreen: Screen
  navigate: (screen: Screen) => void
  userMode: UserMode
}

const BottomNav = ({ currentScreen, navigate, userMode }: BottomNavProps) => {
  const tabs = userMode === 'worker'
    ? [
        { icon: Home, label: 'Home', screen: 'marketplace' as Screen },
        { icon: Shield, label: 'Passport', screen: 'trust-passport' as Screen },
        { icon: CreditCard, label: 'Payments', screen: 'escrow-payment' as Screen },
        { icon: User, label: 'Profile', screen: 'profile-deep-dive' as Screen },
      ]
    : [
        { icon: Home, label: 'Home', screen: 'marketplace' as Screen },
        { icon: Search, label: 'Search', screen: 'marketplace' as Screen },
        { icon: Shield, label: 'Verify', screen: 'trust-passport' as Screen },
        { icon: CreditCard, label: 'Pay', screen: 'escrow-payment' as Screen },
        { icon: User, label: 'Profile', screen: 'profile-deep-dive' as Screen },
      ]

  return (
    <nav className="flex items-center justify-around bg-white border-t border-gray-100 shadow-lg px-2 py-2 z-50">
      {tabs.map(({ icon: Icon, label, screen }) => {
        const isActive = currentScreen === screen
        return (
          <button
            key={label}
            onClick={() => navigate(screen)}
            className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-200 group"
          >
            <div className={`p-1.5 rounded-lg transition-all duration-200 ${isActive ? 'bg-gold/10' : 'group-hover:bg-gray-50'}`}>
              <Icon
                size={20}
                className={`transition-colors duration-200 ${isActive ? 'text-gold' : 'text-gray-400 group-hover:text-navy'}`}
                strokeWidth={isActive ? 2.5 : 1.8}
              />
            </div>
            <span className={`text-[10px] font-medium transition-colors duration-200 ${isActive ? 'text-gold' : 'text-gray-400 group-hover:text-navy'}`}>
              {label}
            </span>
            {isActive && (
              <div className="w-1 h-1 rounded-full bg-gold" />
            )}
          </button>
        )
      })}
    </nav>
  )
}

export default BottomNav
