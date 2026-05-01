import { useState } from 'react'
import { Search, MapPin, Filter, ChevronRight, CheckCircle, Zap } from 'lucide-react'
import type { Screen } from '../App'
import GoldShield from '../components/GoldShield'
import StarRating from '../components/StarRating'
import Avatar from '../components/Avatar'

interface MarketplaceProps {
  navigate: (screen: Screen) => void
  userMode: 'employer' | 'worker' | 'gatekeeper' | null
}

const filters = [
  { id: 'nin', label: 'NIN-Verified Only', icon: '🪪' },
  { id: 'hausa', label: 'Language: Hausa', icon: '🗣️' },
  { id: 'berom', label: 'Language: Berom', icon: '🗣️' },
  { id: 'health', label: 'Health-Cleared', icon: '🏥' },
]

const workers = [
  {
    id: 1,
    name: 'Kaltume Abdullahi',
    role: 'Specialist Chef',
    location: 'Jos North',
    rating: 4.9,
    reviews: 127,
    score: 850,
    nin: true,
    health: true,
    language: 'Hausa',
    available: true,
    jobs: 43,
    tagline: 'Northern & Continental Cuisine Expert',
  },
  {
    id: 2,
    name: 'Istifanus Dung',
    role: 'Specialized Driver',
    location: 'Bukuru',
    rating: 4.8,
    reviews: 89,
    score: 820,
    nin: true,
    health: true,
    language: 'Berom',
    available: true,
    jobs: 61,
    tagline: 'Luxury & Executive Transport',
  },
  {
    id: 3,
    name: 'Comfort Pwajok',
    role: 'Housekeeper',
    location: 'Rayfield',
    rating: 4.7,
    reviews: 54,
    score: 790,
    nin: true,
    health: false,
    language: 'Berom',
    available: false,
    jobs: 28,
    tagline: 'Premium Residential Care',
  },
]

const MarketplaceScreen = ({ navigate }: MarketplaceProps) => {
  const [activeFilters, setActiveFilters] = useState<string[]>([])
  const [searchQuery, setSearchQuery] = useState('')

  const toggleFilter = (id: string) => {
    setActiveFilters(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    )
  }

  const filteredWorkers = workers.filter(w => {
    if (activeFilters.includes('nin') && !w.nin) return false
    if (activeFilters.includes('health') && !w.health) return false
    if (activeFilters.includes('hausa') && w.language !== 'Hausa') return false
    if (activeFilters.includes('berom') && w.language !== 'Berom') return false
    if (searchQuery && !w.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !w.role.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  return (
    <div className="screen-container bg-white animate-fade-in">
      {/* Header */}
      <div className="px-5 pt-12 pb-4 bg-white border-b border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-navy/40 text-xs font-medium uppercase tracking-widest">Welcome back</p>
            <h1 className="text-navy text-xl font-bold" style={{ fontFamily: 'Playfair Display, serif' }}>
              Ngozi's Marketplace
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 live-dot" />
            <span className="text-xs text-green-600 font-medium">Live</span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-3">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-navy/30" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Find specialized staff near Rayfield, Jos..."
            className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 text-sm text-navy
              placeholder:text-navy/30 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold/30
              transition-all duration-200 bg-gray-50"
          />
        </div>

        {/* Filter Pills - horizontally scrollable */}
        <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
          {filters.map(({ id, label, icon }) => {
            const active = activeFilters.includes(id)
            return (
              <button
                key={id}
                onClick={() => toggleFilter(id)}
                className={`pill-filter flex-shrink-0 ${active ? 'active' : 'inactive'}`}
              >
                <span>{icon}</span>
                <span>{label}</span>
                {active && <span className="text-gold">✓</span>}
              </button>
            )
          })}
        </div>
      </div>

      {/* Content */}
      <div className="scrollable-content px-5 py-4">
        {/* Stats row */}
        <div className="flex gap-3 mb-4">
          {[
            { label: 'Available Now', value: '24', color: 'text-green-600', bg: 'bg-green-50' },
            { label: 'NIN-Verified', value: '189', color: 'text-navy', bg: 'bg-navy/5' },
            { label: 'Avg Rating', value: '4.8★', color: 'text-gold-dark', bg: 'bg-gold/10' },
          ].map(stat => (
            <div key={stat.label} className={`flex-1 ${stat.bg} rounded-xl p-3 text-center`}>
              <p className={`font-bold text-base ${stat.color}`}>{stat.value}</p>
              <p className="text-navy/50 text-xs">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Section Header */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-bold text-navy text-sm">
            {filteredWorkers.length} Professionals Found
          </h2>
          <button className="flex items-center gap-1 text-xs text-gold-dark font-medium">
            <Filter size={12} />
            Sort by Rating
          </button>
        </div>

        {/* Worker Cards */}
        <div className="flex flex-col gap-4">
          {filteredWorkers.map((worker, idx) => (
            <button
              key={worker.id}
              onClick={() => navigate('profile-deep-dive')}
              className="card text-left p-4 animate-slide-up w-full"
              style={{ animationDelay: `${idx * 0.05}s`, animationFillMode: 'both', opacity: 0 }}
            >
              <div className="flex items-start gap-3">
                <div className="relative">
                  <Avatar name={worker.name} size={60} badge={worker.nin} />
                  {worker.available && (
                    <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white" />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-navy text-sm leading-tight">{worker.name}</h3>
                      <p className="text-navy/50 text-xs">{worker.role}</p>
                    </div>
                    {/* Gold Shield Score */}
                    <div className="flex-shrink-0">
                      <GoldShield size="sm" score={worker.score} />
                    </div>
                  </div>

                  <p className="text-navy/60 text-xs mt-1 italic">"{worker.tagline}"</p>

                  <div className="flex items-center gap-3 mt-2">
                    <StarRating rating={worker.rating} size={12} />
                    <span className="text-navy/40 text-xs">({worker.reviews})</span>
                  </div>

                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center gap-1">
                      <MapPin size={11} className="text-gold" />
                      <span className="text-navy/50 text-xs">{worker.location}</span>
                    </div>
                    {worker.nin && (
                      <div className="flex items-center gap-1">
                        <CheckCircle size={11} className="text-green-500" />
                        <span className="text-green-600 text-xs font-medium">NIN</span>
                      </div>
                    )}
                    {worker.health && (
                      <div className="flex items-center gap-1">
                        <CheckCircle size={11} className="text-green-500" />
                        <span className="text-green-600 text-xs font-medium">Health</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1">
                      <Zap size={11} className="text-gold" />
                      <span className="text-navy/50 text-xs">{worker.jobs} jobs</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                <div className="flex gap-1.5">
                  {!worker.available && (
                    <span className="text-xs bg-red-50 text-red-500 px-2 py-0.5 rounded-full">Unavailable</span>
                  )}
                  {worker.available && (
                    <span className="text-xs bg-green-50 text-green-600 px-2 py-0.5 rounded-full font-medium">Available Now</span>
                  )}
                  <span className="text-xs bg-gold/10 text-gold-dark px-2 py-0.5 rounded-full">{worker.language}</span>
                </div>
                <div className="flex items-center gap-1 text-gold text-xs font-semibold">
                  View Profile
                  <ChevronRight size={14} className="text-gold" />
                </div>
              </div>
            </button>
          ))}
        </div>

        {filteredWorkers.length === 0 && (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search size={24} className="text-gray-300" />
            </div>
            <p className="text-navy/40 font-medium">No workers match your filters</p>
            <p className="text-navy/25 text-sm mt-1">Try adjusting your search criteria</p>
          </div>
        )}

        <div className="h-8" />
      </div>
    </div>
  )
}

export default MarketplaceScreen
