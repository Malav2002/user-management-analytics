'use client'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/store'
import { setCurrentView } from '@/store/slices/uiSlice'
import { 
  Users, 
  BarChart3, 
  Settings, 
  LogOut,
  ChevronRight
} from 'lucide-react'

const menuItems = [
  {
    section: 'Admin Dashboard',
    items: [
      { id: 'user-management', label: 'User Management and Profile Analytics', icon: Users, active: true },
      { id: 'admin-tools', label: 'Admin Tools', icon: Settings },
      { id: 'performance', label: 'Performance Metrics', icon: BarChart3 },
      { id: 'feedback', label: 'Feedback and Support', icon: Users }
    ]
  }
]

export default function Sidebar() {
  const dispatch = useDispatch()
  const { currentView } = useSelector((state: RootState) => state.ui)

  const handleMenuClick = (itemId: string) => {
    if (itemId === 'user-management') {
      dispatch(setCurrentView('user-management'))
    }
  }

  return (
    <div className="w-64 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo/Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">FM</span>
          </div>
          <span className="font-semibold text-gray-900">FindMe</span>
        </div>
      </div>

      {/* Welcome Section */}
      <div className="p-6">
        <div className="text-sm text-gray-600 mb-1">Welcome to</div>
        <div className="font-semibold text-gray-900">Admin Dashboard</div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4">
        {menuItems.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-8">
            <div className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3 px-2">
              {section.section}
            </div>
            <ul className="space-y-1">
              {section.items.map((item) => {
                const Icon = item.icon
                const isActive = item.active || currentView === item.id
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => handleMenuClick(item.id)}
                      className={`w-full flex items-center px-3 py-2 text-sm rounded-lg transition-colors ${
                        isActive
                          ? 'bg-blue-50 text-blue-700 border-l-2 border-blue-700'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <Icon className="w-5 h-5 mr-3" />
                      <span className="flex-1 text-left">{item.label}</span>
                      {isActive && <ChevronRight className="w-4 h-4" />}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <button className="flex items-center w-full px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg">
          <Settings className="w-5 h-5 mr-3" />
          Setting
        </button>
        <button className="flex items-center w-full px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg mt-1">
          <LogOut className="w-5 h-5 mr-3" />
          Logout
        </button>
      </div>

      {/* Copyright */}
      <div className="p-4 text-xs text-gray-400 text-center border-t border-gray-200">
        © 2025, FindMe
      </div>
    </div>
  )
}