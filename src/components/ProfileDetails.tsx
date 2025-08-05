'use client'
import { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from '@/store'
import { setCurrentView } from '@/store/slices/uiSlice'
import { ArrowLeft, Edit, Save, X } from 'lucide-react'
import StatusBadge from './StatusBadge'

export default function ProfileDetail() {
  const dispatch = useDispatch()
  const { selectedUser } = useSelector((state: RootState) => state.users)
  const [activeTab, setActiveTab] = useState<'overview' | 'portfolios' | 'subscriptions' | 'verification'>('overview')
  const [editingUsername, setEditingUsername] = useState(false)
  const [tempUsername, setTempUsername] = useState(selectedUser?.username || '')

  if (!selectedUser) {
    return (
      <div className="p-6">
        <div className="text-center">
          <p className="text-gray-500">No user selected</p>
          <button
            onClick={() => dispatch(setCurrentView('user-management'))}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Back to User Management
          </button>
        </div>
      </div>
    )
  }

  const handleBackClick = () => {
    dispatch(setCurrentView('user-management'))
  }

  const handleSaveUsername = () => {
    // In a real app, this would update the user data
    setEditingUsername(false)
  }

  const handleCancelEdit = () => {
    setTempUsername(selectedUser.username)
    setEditingUsername(false)
  }

  const tabs = [
    { key: 'overview', label: 'Overview' },
    { key: 'portfolios', label: 'Portfolios' },
    { key: 'subscriptions', label: 'Subscriptions' },
    { key: 'verification', label: 'ID Verification' }
  ]

  const renderOverviewTab = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Profile Card */}
      <div className="lg:col-span-1">
        <div className="bg-gradient-to-br from-orange-400 to-orange-500 rounded-lg text-white p-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold">{selectedUser.memberName.charAt(0)}</span>
            </div>
            <div>
              <h3 className="text-xl font-bold">{selectedUser.memberName.split(' ')[0]}</h3>
              <h4 className="text-xl font-bold">{selectedUser.memberName.split(' ')[1]}</h4>
              <p className="text-sm opacity-90 mt-1">Software Engineer</p>
              <p className="text-xs opacity-75 mt-1">Description of occupation and description</p>
            </div>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                value={selectedUser.fullName}
                readOnly
                className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
              <div className="flex items-center space-x-2">
                {editingUsername ? (
                  <>
                    <input
                      type="text"
                      value={tempUsername}
                      onChange={(e) => setTempUsername(e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      onClick={handleSaveUsername}
                      className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                    >
                      <Save className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <>
                    <input
                      type="text"
                      value={selectedUser.username}
                      readOnly
                      className="flex-1 px-3 py-2 border border-gray-200 rounded-lg bg-gray-50"
                    />
                    <button
                      onClick={() => setEditingUsername(true)}
                      className="px-3 py-1 bg-gray-800 text-white text-sm rounded-lg hover:bg-gray-700"
                    >
                      Edit
                    </button>
                  </>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input
                type="text"
                value={selectedUser.location}
                readOnly
                className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50"
              />
            </div>
          </div>

          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-700 mb-2">Introduction</label>
            <textarea
              value={selectedUser.introduction}
              readOnly
              rows={3}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 resize-none"
            />
          </div>

          <div className="mt-6">
            <h4 className="font-medium text-gray-900 mb-3">Portfolios</h4>
            <div className="flex flex-wrap gap-2">
              {selectedUser.portfolios?.map((portfolio, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-800"
                >
                  {portfolio.type}
                </span>
              ))}
            </div>
            <div className="text-sm text-gray-600 mt-2">Total: {selectedUser.noOfPortfolios}</div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderPortfoliosTab = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Profile Card */}
      <div className="lg:col-span-1">
        <div className="bg-gradient-to-br from-orange-400 to-orange-500 rounded-lg text-white p-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold">{selectedUser.memberName.charAt(0)}</span>
            </div>
            <div>
              <h3 className="text-xl font-bold">{selectedUser.memberName.split(' ')[0]}</h3>
              <h4 className="text-xl font-bold">{selectedUser.memberName.split(' ')[1]}</h4>
              <p className="text-sm opacity-90 mt-1">Software Engineer</p>
              <p className="text-xs opacity-75 mt-1">Description of occupation and description</p>
            </div>
          </div>
        </div>
      </div>

      {/* Portfolios List */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Portfolios</h3>
            <div className="space-y-4">
              {selectedUser.portfolios?.map((portfolio, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                        <span className="text-sm font-medium">{index + 1}</span>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900">{portfolio.name}</h4>
                        <p className="text-sm text-gray-600">{portfolio.type}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <StatusBadge status={portfolio.verification} />
                      <span className="text-sm text-gray-600">{portfolio.size}</span>
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                        View Portfolio
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-600">Total: {selectedUser.noOfPortfolios} KB</p>
              <button className="mt-2 text-red-600 hover:text-red-800 text-sm font-medium">
                Block Portfolio
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderSubscriptionsTab = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Profile Card */}
      <div className="lg:col-span-1">
        <div className="bg-gradient-to-br from-orange-400 to-orange-500 rounded-lg text-white p-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold">{selectedUser.memberName.charAt(0)}</span>
            </div>
            <div>
              <h3 className="text-xl font-bold">{selectedUser.memberName.split(' ')[0]}</h3>
              <h4 className="text-xl font-bold">{selectedUser.memberName.split(' ')[1]}</h4>
              <p className="text-sm opacity-90 mt-1">Software Engineer</p>
              <p className="text-xs opacity-75 mt-1">Description of occupation and description</p>
            </div>
          </div>
        </div>

        {/* Subscription Info */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 mt-6">
          <h3 className="font-semibold text-gray-900 mb-4">Current Subscription:</h3>
          <div className="text-lg font-bold text-gray-900 mb-2">
            {selectedUser.subscriptionDetails?.plan}
          </div>
          <div className="text-sm text-gray-600 mb-4">
            Member Since: {selectedUser.subscriptionDetails?.memberSince}
          </div>
          
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Free Months Used</span>
              <span className="text-sm font-medium">{selectedUser.subscriptionDetails?.freeMonthsUsed}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Total Referrals</span>
              <span className="text-sm font-medium">{selectedUser.subscriptionDetails?.totalReferrals}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-600">Remaining Free Months</span>
              <span className="text-sm font-medium">{selectedUser.subscriptionDetails?.remainingFreeMonths}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Billing History */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Billing History</h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left text-sm font-medium text-gray-600 pb-3">Invoice</th>
                    <th className="text-left text-sm font-medium text-gray-600 pb-3">Billing Date</th>
                    <th className="text-left text-sm font-medium text-gray-600 pb-3">Status</th>
                    <th className="text-left text-sm font-medium text-gray-600 pb-3">Amount</th>
                    <th className="text-left text-sm font-medium text-gray-600 pb-3">Plan</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedUser.subscriptionDetails?.billingHistory.map((record, index) => (
                    <tr key={index} className="border-b border-gray-100">
                      <td className="py-3 text-sm text-gray-900">{record.invoice}</td>
                      <td className="py-3 text-sm text-gray-600">{record.billingDate}</td>
                      <td className="py-3">
                        <StatusBadge status={record.status} />
                      </td>
                      <td className="py-3 text-sm text-gray-900">{record.amount}</td>
                      <td className="py-3 text-sm text-gray-600">{record.plan}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderVerificationTab = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Profile Card */}
      <div className="lg:col-span-1">
        <div className="bg-gradient-to-br from-orange-400 to-orange-500 rounded-lg text-white p-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <span className="text-2xl font-bold">{selectedUser.memberName.charAt(0)}</span>
            </div>
            <div>
              <h3 className="text-xl font-bold">{selectedUser.memberName.split(' ')[0]}</h3>
              <h4 className="text-xl font-bold">{selectedUser.memberName.split(' ')[1]}</h4>
              <p className="text-sm opacity-90 mt-1">Software Engineer</p>
              <p className="text-xs opacity-75 mt-1">Description of occupation and description</p>
            </div>
          </div>
        </div>
      </div>

      {/* Verification Documents */}
      <div className="lg:col-span-2">
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Verification Status</h3>
              <StatusBadge status="Verified" />
            </div>

            <div className="mb-6">
              <h4 className="font-medium text-gray-900 mb-4">Submitted Documentation</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedUser.verificationDocuments?.map((doc, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="aspect-video bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-12 h-12 bg-gray-300 rounded-lg mx-auto mb-2"></div>
                        <p className="text-sm text-gray-600">{doc.type}</p>
                        <p className="text-xs text-gray-500">{doc.file}</p>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-900">{doc.type}</span>
                      <div className="flex space-x-2">
                        <button className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700">
                          Approve
                        </button>
                        <button className="px-3 py-1 bg-gray-200 text-gray-700 text-sm rounded-lg hover:bg-gray-300">
                          Reject
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return renderOverviewTab()
      case 'portfolios':
        return renderPortfoliosTab()
      case 'subscriptions':
        return renderSubscriptionsTab()
      case 'verification':
        return renderVerificationTab()
      default:
        return renderOverviewTab()
    }
  }

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <button
          onClick={handleBackClick}
          className="p-2 hover:bg-gray-100 rounded-lg"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-lg font-semibold text-gray-900">Profile Details</h1>
          <p className="text-sm text-gray-600">{selectedUser.memberName}</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as any)}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.key
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {renderTabContent()}
    </div>
  )
}