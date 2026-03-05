import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Users, DollarSign, TrendingUp, Activity, LogOut, BarChart3, Settings } from 'lucide-react'
import axios from 'axios'

export default function AdminDashboardPage() {
    const navigate = useNavigate()
    const [stats, setStats] = useState(null)
    const [loading, setLoading] = useState(true)
    const [admin, setAdmin] = useState(null)

    useEffect(() => {
        // Check if admin is logged in
        const adminToken = localStorage.getItem('admin_token')
        const adminUser = localStorage.getItem('admin_user')

        if (!adminToken) {
            navigate('/admin/login')
            return
        }

        setAdmin(JSON.parse(adminUser))
        fetchStats(adminToken)
    }, [navigate])

    const fetchStats = async (token) => {
        try {
            const response = await axios.get('http://localhost:8000/api/v1/admin/stats', {
                headers: { Authorization: `Bearer ${token}` }
            })
            setStats(response.data)
        } catch (error) {
            console.error('Failed to fetch stats:', error)
            if (error.response?.status === 401) {
                navigate('/admin/login')
            }
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = () => {
        localStorage.removeItem('admin_token')
        localStorage.removeItem('admin_user')
        navigate('/admin/login')
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-900 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-temple-gold"></div>
            </div>
        )
    }

    const statCards = [
        {
            title: 'Total Users',
            value: stats?.total_users || 0,
            icon: Users,
            color: 'from-blue-500 to-blue-600',
            change: '+12%'
        },
        {
            title: 'Active Users',
            value: stats?.active_users || 0,
            icon: Activity,
            color: 'from-green-500 to-green-600',
            change: '+8%'
        },
        {
            title: 'Total Revenue',
            value: `₹${stats?.total_revenue || 0}`,
            icon: DollarSign,
            color: 'from-temple-gold to-yellow-600',
            change: '+23%'
        },
        {
            title: 'Growth',
            value: `${stats?.growth?.users_this_month || 0}`,
            icon: TrendingUp,
            color: 'from-purple-500 to-purple-600',
            change: '+15%'
        }
    ]

    return (
        <div className="min-h-screen bg-gray-900">
            {/* Header */}
            <div className="bg-gray-800 border-b border-gray-700">
                <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-white">Admin Dashboard</h1>
                        <p className="text-gray-400 text-sm">Welcome back, {admin?.name}</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
                    >
                        <LogOut className="w-4 h-4" />
                        Logout
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 py-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {statCards.map((stat, index) => {
                        const Icon = stat.icon
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="bg-gray-800 rounded-lg p-6 border border-gray-700"
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                                        <Icon className="w-6 h-6 text-white" />
                                    </div>
                                    <span className="text-green-400 text-sm font-medium">{stat.change}</span>
                                </div>
                                <h3 className="text-gray-400 text-sm mb-1">{stat.title}</h3>
                                <p className="text-white text-2xl font-bold">{stat.value}</p>
                            </motion.div>
                        )
                    })}
                </div>

                {/* Subscriptions */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                        <h2 className="text-white text-xl font-bold mb-4 flex items-center">
                            <BarChart3 className="w-5 h-5 mr-2" />
                            Subscriptions
                        </h2>
                        <div className="space-y-4">
                            {Object.entries(stats?.subscriptions || {}).map(([plan, count]) => (
                                <div key={plan} className="flex items-center justify-between">
                                    <span className="text-gray-400 capitalize">{plan} Plan</span>
                                    <span className="text-white font-bold">{count} users</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                        <h2 className="text-white text-xl font-bold mb-4 flex items-center">
                            <Settings className="w-5 h-5 mr-2" />
                            Quick Actions
                        </h2>
                        <div className="space-y-3">
                            <button className="w-full text-left px-4 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg text-white transition">
                                View All Users
                            </button>
                            <button className="w-full text-left px-4 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg text-white transition">
                                Revenue Reports
                            </button>
                            <button className="w-full text-left px-4 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg text-white transition">
                                System Settings
                            </button>
                        </div>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                    <h2 className="text-white text-xl font-bold mb-4">Recent Activity</h2>
                    <div className="text-gray-400 text-center py-8">
                        No recent activity to display
                    </div>
                </div>
            </div>
        </div>
    )
}
