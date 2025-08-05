'use client'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/store'
import { setUsers } from '@/store/slices/usersSlice'
import { generateSampleData } from '@/utils/sampleData'
import Sidebar from './Sidebar'
import Header from './Header'
import UserManagement from './UserManagement'
import ProfileAnalytics from './ProfileAnalytics'
import ProfileDetail from './ProfileDetail'

export default function MainContent() {
  const dispatch = useDispatch()
  const { currentView } = useSelector((state: RootState) => state.ui)

  useEffect(() => {
    // Generate sample data on app load
    const sampleUsers = generateSampleData()
    dispatch(setUsers(sampleUsers))
  }, [dispatch])

  const renderCurrentView = () => {
    switch (currentView) {
      case 'user-management':
        return <UserManagement />
      case 'profile-analytics':
        return <ProfileAnalytics />
      case 'profile-detail':
        return <ProfileDetail />
      default:
        return <UserManagement />
    }
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto">
          {renderCurrentView()}
        </main>
      </div>
    </div>
  )
}