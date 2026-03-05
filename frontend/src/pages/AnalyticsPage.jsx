import React, { useState, useEffect } from 'react'
import { Line, Bar, Doughnut } from 'react-chartjs-2'
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
} from 'chart.js'
import api from '../services/api'
import './AnalyticsPage.css'

// Register ChartJS components
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
)

const AnalyticsPage = () => {
    const [analytics, setAnalytics] = useState(null)
    const [loading, setLoading] = useState(true)
    const [timeRange, setTimeRange] = useState('7d')

    useEffect(() => {
        fetchAnalytics()
    }, [timeRange])

    const fetchAnalytics = async () => {
        try {
            setLoading(true)
            const response = await api.get('http://localhost:8000/api/v1/analytics/dashboard')
            setAnalytics(response.data)
        } catch (error) {
            console.error('Error fetching analytics:', error)
        } finally {
            setLoading(false)
        }
    }

    if (loading) {
        return (
            <div className="analytics-page">
                <div className="loading">Loading analytics...</div>
            </div>
        )
    }

    if (!analytics) {
        return (
            <div className="analytics-page">
                <div className="error">Failed to load analytics</div>
            </div>
        )
    }

    const { users, revenue, engagement, top_features } = analytics

    // Chart data
    const userChartData = {
        labels: ['Total Users', 'Active (7d)', 'Active (30d)'],
        datasets: [{
            label: 'Users',
            data: [users.total_users, users.active_users_7d, users.active_users_30d],
            backgroundColor: ['#800020', '#FF6B6B', '#4ECDC4']
        }]
    }

    const featureChartData = {
        labels: top_features.map(f => f.feature),
        datasets: [{
            label: 'Feature Usage',
            data: top_features.map(f => f.count),
            backgroundColor: '#800020'
        }]
    }

    return (
        <div className="analytics-page">
            <div className="analytics-header">
                <h1>📊 Analytics Dashboard</h1>
                <div className="time-range-selector">
                    <button
                        className={timeRange === '7d' ? 'active' : ''}
                        onClick={() => setTimeRange('7d')}
                    >
                        7 Days
                    </button>
                    <button
                        className={timeRange === '30d' ? 'active' : ''}
                        onClick={() => setTimeRange('30d')}
                    >
                        30 Days
                    </button>
                </div>
            </div>

            {/* Key Metrics */}
            <div className="metrics-grid">
                <div className="metric-card">
                    <div className="metric-icon">👥</div>
                    <div className="metric-value">{users.total_users}</div>
                    <div className="metric-label">Total Users</div>
                </div>

                <div className="metric-card">
                    <div className="metric-icon">💰</div>
                    <div className="metric-value">₹{revenue.total_revenue.toLocaleString()}</div>
                    <div className="metric-label">Total Revenue</div>
                </div>

                <div className="metric-card">
                    <div className="metric-icon">⏱️</div>
                    <div className="metric-value">{engagement.average_session_duration_minutes.toFixed(1)}m</div>
                    <div className="metric-label">Avg Session</div>
                </div>

                <div className="metric-card">
                    <div className="metric-icon">📈</div>
                    <div className="metric-value">{users.retention_rate_7d}%</div>
                    <div className="metric-label">Retention (7d)</div>
                </div>
            </div>

            {/* Charts */}
            <div className="charts-grid">
                <div className="chart-card">
                    <h3>User Activity</h3>
                    <Bar data={userChartData} options={{ responsive: true }} />
                </div>

                <div className="chart-card">
                    <h3>Top Features</h3>
                    <Bar data={featureChartData} options={{ responsive: true, indexAxis: 'y' }} />
                </div>
            </div>

            {/* Revenue Breakdown */}
            <div className="revenue-section">
                <h3>Revenue Breakdown</h3>
                <div className="revenue-stats">
                    <div className="revenue-stat">
                        <span>Total Transactions:</span>
                        <strong>{revenue.total_transactions}</strong>
                    </div>
                    <div className="revenue-stat">
                        <span>Average Transaction:</span>
                        <strong>₹{revenue.average_transaction.toFixed(2)}</strong>
                    </div>
                </div>
            </div>

            {/* Engagement Metrics */}
            <div className="engagement-section">
                <h3>Engagement Metrics</h3>
                <div className="engagement-stats">
                    <div className="engagement-stat">
                        <span>Total Sessions:</span>
                        <strong>{engagement.total_sessions}</strong>
                    </div>
                    <div className="engagement-stat">
                        <span>Avg Events per User:</span>
                        <strong>{engagement.average_events_per_user.toFixed(1)}</strong>
                    </div>
                    <div className="engagement-stat">
                        <span>Bounce Rate:</span>
                        <strong>{engagement.bounce_rate}%</strong>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AnalyticsPage
