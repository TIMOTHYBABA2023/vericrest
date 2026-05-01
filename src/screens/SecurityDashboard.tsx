import { useState } from 'react'
import {
  Shield, LogIn, LogOut, AlertTriangle, Users, Activity,
  CheckCircle, ChevronLeft, X, Bell, BarChart3, Settings, Home, Eye
} from 'lucide-react'
import type { Screen } from '../App'

interface SecurityDashboardProps {
  navigate: (screen: Screen) => void
  goBack: () => void
}

const entryLog = [
  {
    id: 1,
    name: 'Istifanus Dung',
    role: 'Driver',
    status: 'Verified (NIN)',
    action: 'Entered',
    time: '08:00 AM',
    type: 'entry',
    estate: 'Rayfield GRA',
    photo: 'I',
  },
  {
    id: 2,
    name: 'Kaltume Abdullahi',
    role: 'Chef',
    status: 'Verified (NIN)',
    action: 'Entered',
    time: '09:15 AM',
    type: 'entry',
    estate: 'Rayfield GRA',
    photo: 'K',
  },
  {
    id: 3,
    name: 'Comfort Pwajok',
    role: 'Housekeeper',
    status: 'Verified (NIN)',
    action: 'Exited',
    time: '11:30 AM',
    type: 'exit',
    estate: 'Rayfield GRA',
    photo: 'C',
  },
  {
    id: 4,
    name: 'Audu Musa',
    role: 'Plumber',
    status: 'Pending Verification',
    action: 'Denied Entry',
    time: '12:45 PM',
    type: 'denied',
    estate: 'Rayfield GRA',
    photo: 'A',
  },
]

const navItems = [
  { icon: Home, label: 'Overview', active: true },
  { icon: Users, label: 'Workers', active: false },
  { icon: Activity, label: 'Live Log', active: false },
  { icon: BarChart3, label: 'Analytics', active: false },
  { icon: Bell, label: 'Alerts', active: false },
  { icon: Settings, label: 'Settings', active: false },
]

const SecurityDashboard = ({ goBack }: SecurityDashboardProps) => {
  const [showModal, setShowModal] = useState(false)
  const [activeNav, setActiveNav] = useState('Overview')
  const [incidentType, setIncidentType] = useState('')
  const [incidentDesc, setIncidentDesc] = useState('')
  const [reportSubmitted, setReportSubmitted] = useState(false)

  const handleSubmitReport = () => {
    setReportSubmitted(true)
    setTimeout(() => {
      setShowModal(false)
      setReportSubmitted(false)
      setIncidentType('')
      setIncidentDesc('')
    }, 2000)
  }

  return (
    <div className="screen-container bg-gray-50 animate-fade-in">
      {/* Top Bar */}
      <div
        className="flex-shrink-0 flex items-center justify-between px-5 pt-10 pb-4"
        style={{ background: 'linear-gradient(135deg, #002147 0%, #003366 100%)' }}
      >
        <button onClick={goBack} className="flex items-center gap-1 text-white/60 hover:text-white transition-colors">
          <ChevronLeft size={18} />
        </button>
        <div className="text-center">
          <p className="text-gold text-xs font-medium tracking-widest uppercase">Estate Security</p>
          <h1 className="text-white font-bold text-base" style={{ fontFamily: 'Playfair Display, serif' }}>
            Rayfield GRA Dashboard
          </h1>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-green-400 live-dot" />
          <span className="text-green-400 text-xs font-medium">LIVE</span>
        </div>
      </div>

      {/* Sidebar + Content Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-14 bg-navy flex flex-col items-center py-4 gap-1 flex-shrink-0">
          {navItems.map(({ icon: Icon, label }) => (
            <button
              key={label}
              onClick={() => setActiveNav(label)}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 group relative
                ${activeNav === label ? 'bg-gold/20' : 'hover:bg-white/10'}`}
              title={label}
            >
              <Icon
                size={18}
                className={activeNav === label ? 'text-gold' : 'text-white/40 group-hover:text-white/70'}
                strokeWidth={activeNav === label ? 2.5 : 1.8}
              />
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto">
          {/* Stats Row */}
          <div className="grid grid-cols-3 gap-2 p-4">
            {[
              { label: 'Today\'s Entries', value: '12', icon: LogIn, color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100' },
              { label: 'Exits', value: '7', icon: LogOut, color: 'text-navy', bg: 'bg-navy/5', border: 'border-navy/10' },
              { label: 'Alerts', value: '1', icon: AlertTriangle, color: 'text-red-500', bg: 'bg-red-50', border: 'border-red-100' },
            ].map(stat => (
              <div key={stat.label} className={`${stat.bg} ${stat.border} border rounded-xl p-3`}>
                <stat.icon size={16} className={stat.color} />
                <p className={`font-bold text-xl mt-1 ${stat.color}`}>{stat.value}</p>
                <p className="text-navy/40 text-[10px] leading-tight">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Live Entry Log */}
          <div className="px-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Eye size={15} className="text-navy" />
                <h2 className="font-bold text-navy text-sm">Live Entry Log</h2>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500 live-dot" />
                <span className="text-xs text-green-600 font-medium">Real-time</span>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {entryLog.map((entry, idx) => {
                const isEntry = entry.type === 'entry'
                const isDenied = entry.type === 'denied'

                return (
                  <div
                    key={entry.id}
                    className={`rounded-xl p-3 border flex items-center gap-3 animate-slide-up
                      ${isDenied
                        ? 'bg-red-50 border-red-100'
                        : isEntry
                          ? 'bg-green-50 border-green-100'
                          : 'bg-gray-50 border-gray-100'
                      }`}
                    style={{ animationDelay: `${idx * 0.07}s`, animationFillMode: 'both', opacity: 0 }}
                  >
                    {/* Avatar */}
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                      style={{ backgroundColor: isEntry ? '#059669' : isDenied ? '#DC2626' : '#6B7280' }}
                    >
                      {entry.photo}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="font-semibold text-navy text-xs">{entry.name}</p>
                        <span className="text-navy/40 text-xs">–</span>
                        <span className="text-navy/50 text-xs">{entry.role}</span>
                      </div>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        {isEntry && <CheckCircle size={11} className="text-green-600 flex-shrink-0" />}
                        {isDenied && <AlertTriangle size={11} className="text-red-500 flex-shrink-0" />}
                        <span className={`text-xs font-medium ${isDenied ? 'text-red-600' : 'text-green-700'}`}>
                          {entry.status}
                        </span>
                        <span className="text-navy/30 text-xs">–</span>
                        <span className={`text-xs font-semibold ${isDenied ? 'text-red-600' : isEntry ? 'text-green-700' : 'text-navy/60'}`}>
                          {entry.action}
                        </span>
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <p className="text-navy font-bold text-xs">{entry.time}</p>
                      <div className={`w-2 h-2 rounded-full mx-auto mt-1 ${isDenied ? 'bg-red-400' : isEntry ? 'bg-green-500' : 'bg-gray-400'}`} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Security Summary */}
          <div className="px-4 mb-4">
            <div className="bg-navy rounded-2xl p-4 text-white">
              <div className="flex items-center gap-2 mb-3">
                <Shield size={16} className="text-gold" />
                <p className="font-bold text-sm">Estate Security Score</p>
              </div>
              <div className="flex items-end gap-2 mb-2">
                <span className="text-3xl font-bold text-gold" style={{ fontFamily: 'Playfair Display, serif' }}>94%</span>
                <span className="text-white/50 text-xs mb-1">Compliance Rating</span>
              </div>
              <div className="h-2 bg-white/10 rounded-full">
                <div className="h-full rounded-full bg-gold" style={{ width: '94%' }} />
              </div>
              <p className="text-white/40 text-xs mt-2">All verified workers comply with Rayfield GRA protocols</p>
            </div>
          </div>

          {/* Padding for button */}
          <div className="h-24" />
        </div>
      </div>

      {/* Fixed Report Incident Button */}
      <div className="absolute bottom-4 right-4 left-16">
        <button
          onClick={() => setShowModal(true)}
          className="w-full py-3.5 rounded-xl font-bold text-navy text-sm flex items-center justify-center gap-2
            shadow-lg active:scale-95 transition-all duration-200"
          style={{ background: 'linear-gradient(135deg, #D4AF37 0%, #E8C84A 100%)' }}
        >
          <AlertTriangle size={16} />
          Report Incident
        </button>
      </div>

      {/* Incident Modal */}
      {showModal && (
        <div
          className="absolute inset-0 bg-black/50 flex items-end justify-center z-50 modal-backdrop"
          onClick={e => { if (e.target === e.currentTarget) setShowModal(false) }}
        >
          <div
            className="bg-white w-full rounded-t-3xl p-6 animate-slide-up"
            style={{ animationFillMode: 'both' }}
          >
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-bold text-navy text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>
                  Report Incident
                </h3>
                <p className="text-navy/40 text-xs">Rayfield GRA · {new Date().toLocaleDateString()}</p>
              </div>
              <button onClick={() => setShowModal(false)} className="p-2 rounded-xl bg-gray-100 hover:bg-gray-200 transition-colors">
                <X size={16} className="text-navy" />
              </button>
            </div>

            {reportSubmitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 success-check">
                  <CheckCircle size={32} className="text-green-500" />
                </div>
                <p className="font-bold text-navy text-lg">Incident Reported!</p>
                <p className="text-navy/40 text-sm mt-1">VeriCrest Security has been notified</p>
              </div>
            ) : (
              <>
                {/* Incident Type */}
                <div className="mb-4">
                  <label className="text-navy/60 text-xs font-medium mb-2 block">Incident Type</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Unauthorized Entry', 'Identity Mismatch', 'Suspicious Behavior', 'Property Damage'].map(type => (
                      <button
                        key={type}
                        onClick={() => setIncidentType(type)}
                        className={`py-2.5 px-3 rounded-xl text-xs font-medium border-2 text-left transition-all duration-200
                          ${incidentType === type
                            ? 'border-navy bg-navy text-white'
                            : 'border-gray-200 text-navy hover:border-navy/30'
                          }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div className="mb-4">
                  <label className="text-navy/60 text-xs font-medium mb-2 block">Description</label>
                  <textarea
                    value={incidentDesc}
                    onChange={e => setIncidentDesc(e.target.value)}
                    placeholder="Describe the incident in detail..."
                    className="w-full border border-gray-200 rounded-xl p-3 text-sm text-navy
                      placeholder:text-navy/30 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30
                      transition-all duration-200 resize-none h-24 bg-gray-50"
                  />
                </div>

                <button
                  onClick={handleSubmitReport}
                  disabled={!incidentType}
                  className="w-full py-3.5 rounded-xl font-bold text-navy text-sm transition-all duration-200
                    active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
                  style={{ background: 'linear-gradient(135deg, #D4AF37 0%, #E8C84A 100%)' }}
                >
                  Submit Incident Report
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default SecurityDashboard
