import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface UIState {
  activeTab: 'overview' | 'portfolios' | 'subscriptions' | 'verification'
  sidebarCollapsed: boolean
  currentView: 'user-management' | 'profile-analytics' | 'profile-detail'
  showFilters: boolean
  editingField: string | null
}

const initialState: UIState = {
  activeTab: 'overview',
  sidebarCollapsed: false,
  currentView: 'user-management',
  showFilters: false,
  editingField: null
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setActiveTab: (state, action: PayloadAction<UIState['activeTab']>) => {
      state.activeTab = action.payload
    },
    setSidebarCollapsed: (state, action: PayloadAction<boolean>) => {
      state.sidebarCollapsed = action.payload
    },
    setCurrentView: (state, action: PayloadAction<UIState['currentView']>) => {
      state.currentView = action.payload
    },
    setShowFilters: (state, action: PayloadAction<boolean>) => {
      state.showFilters = action.payload
    },
    setEditingField: (state, action: PayloadAction<string | null>) => {
      state.editingField = action.payload
    }
  }
})

export const {
  setActiveTab,
  setSidebarCollapsed,
  setCurrentView,
  setShowFilters,
  setEditingField
} = uiSlice.actions

export default uiSlice.reducer
