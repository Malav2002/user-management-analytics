'use client'

interface StatusBadgeProps {
  status: string
  type?: 'verification' | 'subscription'
}

export default function StatusBadge({ status, type = 'verification' }: StatusBadgeProps) {
  const getStatusStyles = () => {
    if (type === 'subscription') {
      switch (status) {
        case 'Basic':
          return 'bg-gray-100 text-gray-800'
        case 'Premium':
          return 'bg-blue-100 text-blue-800'
        case 'Advanced':
          return 'bg-purple-100 text-purple-800'
        case 'Standard':
          return 'bg-green-100 text-green-800'
        default:
          return 'bg-gray-100 text-gray-800'
      }
    }

    switch (status) {
      case 'Verified':
        return 'bg-green-100 text-green-800'
      case 'Not Verified':
        return 'bg-red-100 text-red-800'
      case 'In Progress':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusStyles()}`}>
      {status}
    </span>
  )
}