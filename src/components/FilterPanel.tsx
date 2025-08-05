'use client'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setCurrentView } from '@/store/slices/uiSlice'
import { X } from 'lucide-react'

export default function FilterPanel() {
  const dispatch = useDispatch()
  const [filters, setFilters] = useState({
    portfolioType: {
      verified: false,
      inProgress: false,
      notVerified: false
    },
    portfolioVerification: {
      verified: false,
      inProgress: false,
      notVerified: false
    },
    numberOfPortfolios: {
      one: false,
      two: false,
      three: false,
      fourPlus: false
    },
    location: '',
    size: {
      basic: false,
      premium: false,
      advanced: false,
      standard: false
    },
    subscription: {
      basic: false,
      premium: false,
      advanced: false,
      standard: false
    }
  })

  const handleApplyFilters = () => {
    dispatch(setCurrentView('profile-analytics'))
  }

  const handleFilterChange = (category: string, key: string, value: boolean | string) => {
    setFilters(prev => ({
      ...prev,
      [category]: typeof prev[category as keyof typeof prev] === 'string' 
        ? value 
        : {
            ...prev[category as keyof typeof prev],
            [key]: value
          }
    }))
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
        <button className="text-gray-400 hover:text-gray-600">
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
        {/* Portfolio Type */}
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Portfolio Type</h4>
          <div className="space-y-2">
            {[
              { key: 'verified', label: 'Verified' },
              { key: 'inProgress', label: 'In Progress' },
              { key: 'notVerified', label: 'Not Verified' }
            ].map((item) => (
              <label key={item.key} className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.portfolioType[item.key as keyof typeof filters.portfolioType]}
                  onChange={(e) => handleFilterChange('portfolioType', item.key, e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-600">{item.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Portfolio Verification */}
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Portfolio Verification</h4>
          <div className="space-y-2">
            {[
              { key: 'verified', label: 'Verified' },
              { key: 'inProgress', label: 'In Progress' },
              { key: 'notVerified', label: 'Not Verified' }
            ].map((item) => (
              <label key={item.key} className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.portfolioVerification[item.key as keyof typeof filters.portfolioVerification]}
                  onChange={(e) => handleFilterChange('portfolioVerification', item.key, e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-600">{item.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Number of Portfolios */}
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Number of Portfolios</h4>
          <div className="space-y-2">
            {[
              { key: 'one', label: '1' },
              { key: 'two', label: '2' },
              { key: 'three', label: '3' },
              { key: 'fourPlus', label: '4+' }
            ].map((item) => (
              <label key={item.key} className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.numberOfPortfolios[item.key as keyof typeof filters.numberOfPortfolios]}
                  onChange={(e) => handleFilterChange('numberOfPortfolios', item.key, e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-600">{item.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Location */}
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Location</h4>
          <input
            type="text"
            placeholder="Type to Search"
            value={filters.location}
            onChange={(e) => handleFilterChange('location', '', e.target.value)}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="mt-2">
            <label className="flex items-center">
              <input
                type="checkbox"
                className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-600">United States</span>
            </label>
          </div>
        </div>

        {/* Size */}
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Size</h4>
          <div className="space-y-2">
            {[
              { key: 'basic', label: 'Basic' },
              { key: 'premium', label: 'Premium' },
              { key: 'advanced', label: 'Advanced' },
              { key: 'standard', label: 'Standard' }
            ].map((item) => (
              <label key={item.key} className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.size[item.key as keyof typeof filters.size]}
                  onChange={(e) => handleFilterChange('size', item.key, e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-600">{item.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Subscription */}
        <div>
          <h4 className="font-medium text-gray-900 mb-3">Subscription</h4>
          <div className="space-y-2">
            {[
              { key: 'basic', label: 'Basic' },
              { key: 'premium', label: 'Premium' },
              { key: 'advanced', label: 'Advanced' },
              { key: 'standard', label: 'Standard' }
            ].map((item) => (
              <label key={item.key} className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.subscription[item.key as keyof typeof filters.subscription]}
                  onChange={(e) => handleFilterChange('subscription', item.key, e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-600">{item.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-end space-x-3 mt-6 pt-4 border-t border-gray-200">
        <button className="px-4 py-2 text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50">
          Clear All
        </button>
        <button 
          onClick={handleApplyFilters}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Apply Filters
        </button>
      </div>
    </div>
  )
}