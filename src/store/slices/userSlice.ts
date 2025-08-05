import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface User {
  id: string
  memberName: string
  username: string
  noOfPortfolios: number
  idVerification: 'Verified' | 'Not Verified' | 'In Progress'
  portfolioVerification: 'Verified' | 'Not Verified' | 'In Progress'
  location: string
  size: string
  subscription: 'Basic' | 'Premium' | 'Advanced' | 'Standard'
  avatar?: string
  fullName?: string
  introduction?: string
  portfolios?: Portfolio[]
  subscriptionDetails?: SubscriptionInfo
  verificationDocuments?: VerificationDoc[]
}

export interface Portfolio {
  id: string
  name: string
  type: string
  verification: 'Verified' | 'Not Verified' | 'In Progress'
  size: string
}

export interface SubscriptionInfo {
  plan: string
  memberSince: string
  freeMonthsUsed: number
  totalReferrals: number
  remainingFreeMonths: number
  billingHistory: BillingRecord[]
}

export interface BillingRecord {
  invoice: string
  billingDate: string
  status: 'Paid' | 'Pending' | 'Failed'
  amount: string
  plan: string
}

export interface VerificationDoc {
  type: 'Selfie' | 'ID Card'
  status: 'Pending' | 'Approved' | 'Rejected'
  file: string
}

export interface UsersState {
  users: User[]
  filteredUsers: User[]
  selectedUser: User | null
  currentPage: number
  itemsPerPage: number
  totalPages: number
  filters: {
    search: string
    portfolioType: string[]
    verification: string[]
    location: string
    size: string[]
    subscription: string[]
  }
  loading: boolean
  error: string | null
}

const initialState: UsersState = {
  users: [],
  filteredUsers: [],
  selectedUser: null,
  currentPage: 1,
  itemsPerPage: 10,
  totalPages: 1,
  filters: {
    search: '',
    portfolioType: [],
    verification: [],
    location: '',
    size: [],
    subscription: []
  },
  loading: false,
  error: null
}

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setUsers: (state, action: PayloadAction<User[]>) => {
      state.users = action.payload
      state.filteredUsers = action.payload
      state.totalPages = Math.ceil(action.payload.length / state.itemsPerPage)
    },
    setSelectedUser: (state, action: PayloadAction<User | null>) => {
      state.selectedUser = action.payload
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload
    },
    setFilters: (state, action: PayloadAction<Partial<UsersState['filters']>>) => {
      state.filters = { ...state.filters, ...action.payload }
      state.currentPage = 1
    },
    applyFilters: (state) => {
      let filtered = state.users

      // Search filter
      if (state.filters.search) {
        const searchTerm = state.filters.search.toLowerCase()
        filtered = filtered.filter(user => 
          user.memberName.toLowerCase().includes(searchTerm) ||
          user.username.toLowerCase().includes(searchTerm) ||
          user.location.toLowerCase().includes(searchTerm)
        )
      }

      // Verification filter
      if (state.filters.verification.length > 0) {
        filtered = filtered.filter(user => 
          state.filters.verification.includes(user.idVerification) ||
          state.filters.verification.includes(user.portfolioVerification)
        )
      }

      // Location filter
      if (state.filters.location) {
        filtered = filtered.filter(user => 
          user.location.toLowerCase().includes(state.filters.location.toLowerCase())
        )
      }

      // Size filter
      if (state.filters.size.length > 0) {
        filtered = filtered.filter(user => 
          state.filters.size.includes(user.size)
        )
      }

      // Subscription filter
      if (state.filters.subscription.length > 0) {
        filtered = filtered.filter(user => 
          state.filters.subscription.includes(user.subscription)
        )
      }

      state.filteredUsers = filtered
      state.totalPages = Math.ceil(filtered.length / state.itemsPerPage)
      state.currentPage = 1
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    }
  }
})

export const {
  setUsers,
  setSelectedUser,
  setCurrentPage,
  setFilters,
  applyFilters,
  setLoading,
  setError
} = usersSlice.actions

export default usersSlice.reducer