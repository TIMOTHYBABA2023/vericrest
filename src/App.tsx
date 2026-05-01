import { useState } from 'react'
import OnboardingScreen from './screens/OnboardingScreen'
import MarketplaceScreen from './screens/MarketplaceScreen'
import TrustPassportScreen from './screens/TrustPassportScreen'
import SecurityDashboard from './screens/SecurityDashboard'
import EscrowPaymentScreen from './screens/EscrowPaymentScreen'
import ProfileDeepDive from './screens/ProfileDeepDive'
import LivenessCheck from './screens/LivenessCheck'
import BottomNav from './components/BottomNav'

export type Screen =
  | 'onboarding'
  | 'marketplace'
  | 'trust-passport'
  | 'security-dashboard'
  | 'escrow-payment'
  | 'profile-deep-dive'
  | 'liveness-check'

export type UserMode = 'employer' | 'worker' | 'gatekeeper' | null

function App() {
  const [screen, setScreen] = useState<Screen>('onboarding')
  const [previousScreen, setPreviousScreen] = useState<Screen>('onboarding')
  const [userMode, setUserMode] = useState<UserMode>(null)

  const navigate = (to: Screen) => {
    setPreviousScreen(screen)
    setScreen(to)
  }

  const goBack = () => {
    setScreen(previousScreen)
  }

  const showBottomNav = ['marketplace', 'trust-passport', 'escrow-payment', 'profile-deep-dive'].includes(screen)
//   const showSidebar = ['security-dashboard'].includes(screen)

  return (
    <div className="flex h-full bg-gray-50 overflow-hidden" style={{ maxWidth: 480, margin: '0 auto', position: 'relative' }}>
      <div className="flex flex-col flex-1 h-full overflow-hidden">
        {/* Screen Renderer */}
        <div className="flex-1 overflow-hidden relative" key={screen}>
          {screen === 'onboarding' && (
            <OnboardingScreen
              onEmployer={() => { setUserMode('employer'); navigate('marketplace') }}
              onWorker={() => { setUserMode('worker'); navigate('trust-passport') }}
              onGatekeeper={() => { setUserMode('gatekeeper'); navigate('security-dashboard') }}
            />
          )}
          {screen === 'marketplace' && (
            <MarketplaceScreen
              navigate={navigate}
              userMode={userMode}
            />
          )}
          {screen === 'trust-passport' && (
            <TrustPassportScreen
              navigate={navigate}
              goBack={goBack}
              userMode={userMode}
            />
          )}
          {screen === 'security-dashboard' && (
            <SecurityDashboard
              navigate={navigate}
              goBack={goBack}
            />
          )}
          {screen === 'escrow-payment' && (
            <EscrowPaymentScreen
              navigate={navigate}
              goBack={goBack}
            />
          )}
          {screen === 'profile-deep-dive' && (
            <ProfileDeepDive
              navigate={navigate}
              goBack={goBack}
            />
          )}
          {screen === 'liveness-check' && (
            <LivenessCheck
              navigate={navigate}
              goBack={goBack}
              previousScreen={previousScreen}
            />
          )}
        </div>
        {showBottomNav && (
          <BottomNav currentScreen={screen} navigate={navigate} userMode={userMode} />
        )}
      </div>
    </div>
  )
}

export default App
