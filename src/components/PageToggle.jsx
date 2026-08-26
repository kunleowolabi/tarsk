import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const PageToggle = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { signOut } = useAuth()

  const isOverview = location.pathname === '/'

  const handleSignOut = async () => {
    await signOut()
    navigate('/login')
  }

  return (
    <header className="relative flex items-center justify-center px-8 py-5 bg-white">
      <div
        className="absolute left-8 flex items-center gap-2 cursor-pointer"
        onClick={() => navigate('/')}
      >
        <img src="/logo-icon.svg" alt="Tarsk" className="w-8 h-8" />
        <span className="text-lg font-semibold text-black tracking-tight">Tarsk</span>
      </div>

      <div className="bg-gray-100 rounded-full p-1 flex">
        <button
          onClick={() => navigate('/')}
          className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
            isOverview ? 'bg-black text-white' : 'text-gray-400 hover:text-black'
          }`}
        >
          Overview
        </button>
        <button
          onClick={() => navigate('/tasks')}
          className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
            !isOverview ? 'bg-black text-white' : 'text-gray-400 hover:text-black'
          }`}
        >
          Tasks
        </button>
      </div>

      <div className="absolute right-8 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-500">
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </div>
        <button
          onClick={handleSignOut}
          className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-black transition-colors"
          title="Sign out"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
        </button>
      </div>
    </header>
  )
}

export default PageToggle