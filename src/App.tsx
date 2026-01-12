import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import { HomeIcon, UsersIcon, CalendarIcon, BriefcaseIcon, ChartBarIcon } from '@heroicons/react/24/outline'

// 
export const navigationItems = [
  { name: 'Dashboard', href: '/dashboard', icon: HomeIcon, current: true },
  { name: 'Employees', href: '#', icon: UsersIcon, current: false },
  { name: 'Leave', href: '#', icon: CalendarIcon, current: false },
  { name: 'Positions', href: '#', icon: BriefcaseIcon, current: false },
];

export default function App() {
  const [employees, setEmployees] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchLiveStats() {
      try {
        // FETCHING EMPLOYEES FROM SUPABASE
        const { data, error } = await supabase.from('employees').select('*')
        if (error) throw error
        setEmployees(data || [])
      } catch (err) {
        console.error('Supabase error:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchLiveStats()
  }, [])

  //  LIVE STATS
  const stats = [
    { id: 1, name: 'Total Employees', value: employees.length, icon: UsersIcon, change: '+10%', changeType: 'increase' },
    { id: 2, name: 'On Leave Today', value: '0', icon: CalendarIcon, change: '0%', changeType: 'neutral' },
    { id: 3, name: 'Open Positions', value: '2', icon: BriefcaseIcon, change: '+1', changeType: 'increase' },
    { id: 4, name: 'Avg Performance', value: '4.5', icon: ChartBarIcon, change: '+0.2', changeType: 'increase' },
  ]

  if (loading) return <div className="p-10">Syncing with Supabase...</div>

  return (
    <div className="py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <h1 className="text-2xl font-semibold text-gray-900">HR Dashboard</h1>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        {/* STATS CARDS */}
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div key={item.id} className="relative bg-white pt-5 px-4 pb-12 sm:pt-6 sm:px-6 shadow rounded-lg overflow-hidden border">
              <dt>
                <div className="absolute bg-indigo-500 rounded-md p-3">
                  <item.icon className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                <p className="ml-16 text-sm font-medium text-gray-500 truncate">{item.name}</p>
              </dt>
              <dd className="ml-16 pb-6 flex items-baseline sm:pb-7">
                <p className="text-2xl font-semibold text-gray-900">{item.value}</p>
              </dd>
            </div>
          ))}
        </div>

        {/* DATA TABLE */}
        <div className="mt-8 bg-white shadow rounded-lg p-6 border">
          <h2 className="text-lg font-medium mb-4">Live Employee List</h2>
          <ul className="divide-y divide-gray-200">
            {employees.map((emp) => (
              <li key={emp.id} className="py-4 flex justify-between">
                <span className="font-medium">{emp.name}</span>
                <span className="text-gray-500 text-sm">ID: {emp.id}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}