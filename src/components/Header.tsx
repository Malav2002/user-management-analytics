'use client'
import { useSelector } from 'react-redux'
import { RootState } from '@/store'
import { Search, Bell, Menu } from 'lucide-react'

export default function Header() {
  const { currentView } = useSelector((state: RootState) => state.ui)

  const getTitle = () => {
    switch (currentView) {
      case 'user-management':
        return 'User Management & Profile Analytics - Portfolio Database'
      case 'profile-analytics':
        return 'User Management & Profile Analytics - Portfolio Database Filter ON'
      case 'profile-detail':
        return 'Profile Details'
      default:
        return 'User Management & Profile Analytics'
    }
  }

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-gray-100 rounded-lg lg:hidden">
            <Menu className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-lg font-semibold text-gray-900">{getTitle()}</h1>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1 bg-gray-100 p-1 rounded-lg">
            <button className="px-3 py-1 text-sm font-medium text-white bg-blue-600 rounded-md">
              Features
            </button>
            <button className="px-3 py-1 text-sm font-medium text-gray-600 hover:text-gray-900">
              Templates
            </button>
            <button className="px-3 py-1 text-sm font-medium text-gray-600 hover:text-gray-900">
              Pricing
            </button>
            <button className="px-3 py-1 text-sm font-medium text-gray-600 hover:text-gray-900">
              Search
            </button>
          </nav>

          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search..."
              className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Notifications */}
          <button className="p-2 hover:bg-gray-100 rounded-lg relative">
            <Bell className="w-5 h-5 text-gray-600" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
              3
            </span>
          </button>

          {/* User Profile */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-medium">DC</span>
            </div>
            <div className="hidden md:block">
              <div className="text-sm font-medium text-gray-900">Devanshi Chitalai</div>
              <div className="text-xs text-gray-500">Admin</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}