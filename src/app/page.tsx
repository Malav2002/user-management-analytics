'use client'
import { Provider } from 'react-redux'
import { store } from '@/store'
import MainContent from '@/components/MainContent'
import { useEffect } from 'react'

export default function Home() {
  return (
    <Provider store={store}>
      <div className="min-h-screen bg-gray-50">
        <MainContent />
      </div>
    </Provider>
  )
}