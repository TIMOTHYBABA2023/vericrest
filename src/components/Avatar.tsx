interface AvatarProps {
  name: string
  size?: number
  bgColor?: string
  textColor?: string
  className?: string
  badge?: boolean
}

const initials = (name: string) =>
  name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()

const colorMap: Record<string, string> = {
  Kaltume: '#7C3AED',
  Ngozi: '#0891B2',
  Istifanus: '#059669',
  Bature: '#D97706',
  Amina: '#DC2626',
}

const Avatar = ({ name, size = 56, bgColor, textColor = '#fff', className = '', badge = false }: AvatarProps) => {
  const bg = bgColor || colorMap[name.split(' ')[0]] || '#002147'
  const fontSize = Math.round(size * 0.36)

  return (
    <div className={`relative flex-shrink-0 ${className}`} style={{ width: size, height: size }}>
      {/* Ring */}
      <div
        className="absolute inset-0 rounded-full"
        style={{ border: '2px solid #D4AF37', padding: 2 }}
      />
      <div
        className="w-full h-full rounded-full flex items-center justify-center font-bold select-none"
        style={{
          backgroundColor: bg,
          color: textColor,
          fontSize,
          fontFamily: 'DM Sans, sans-serif',
          border: '3px solid #D4AF37',
        }}
      >
        {initials(name)}
      </div>
      {badge && (
        <div
          className="absolute -bottom-0.5 -right-0.5 rounded-full flex items-center justify-center"
          style={{ width: size * 0.32, height: size * 0.32, backgroundColor: '#D4AF37', border: '2px solid white' }}
        >
          <svg viewBox="0 0 12 12" width={size * 0.18} height={size * 0.18}>
            <path d="M2.5 6l2.5 2.5 4.5-5" stroke="#002147" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </svg>
        </div>
      )}
    </div>
  )
}

export default Avatar
