import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"

const barData = [
    { name: 'Mon', usage: 5 },
    { name: 'Tue', usage: 10 },
    { name: 'Wed', usage: 18 },
    { name: 'Thu', usage: 14 },
    { name: 'Fri', usage: 8 },
    { name: 'Sat', usage: 11 },
    { name: 'Sun', usage: 6 },
]

const pieData = [
    { name: 'Labs', value: 40, color: '#3B82F6' },
    { name: 'Halls', value: 30, color: '#10B981' },
    { name: 'Offices', value: 15, color: '#F59E0B' },
    { name: 'Other', value: 15, color: '#EF4444' },
]

import { useElectricityStore } from "../lib/electricity-store"

export default function DetailsPage() {
    const history = useElectricityStore((state) => state.history)
    
    const chartData = history.length > 0 ? history.slice(-7) : barData
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Detailed Analytics</h1>
            </div>

            <div className="flex gap-2 p-1 bg-muted/50 rounded-xl w-fit">
                {['Day', 'Week', 'Month', 'Year'].map((label) => (
                    <button
                        key={label}
                        className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${label === 'Day' ? 'bg-primary text-white shadow-sm' : 'hover:bg-muted text-muted-foreground'
                            }`}
                    >
                        {label}
                    </button>
                ))}
            </div>

            <div className="grid gap-6 md:grid-cols-1 lg:grid-cols-2">
                <div className="p-6 rounded-3xl bg-card border shadow-sm flex flex-col gap-6">
                    <h2 className="text-xl font-bold">Hourly Consumption (kW)</h2>
                    <div className="h-[250px] w-full">
                        <ResponsiveContainer width="100%" height="100%" debounce={100}>
                            <BarChart data={chartData}>
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94A3B8' }} />
                                <YAxis hide />
                                <Tooltip
                                    cursor={{ fill: 'rgba(0,0,0,0.05)', radius: 8 }}
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                />
                                <Bar dataKey="usage" fill="#2563EB" radius={[4, 4, 0, 0]} barSize={30} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="p-6 rounded-3xl bg-card border shadow-sm flex flex-col gap-6">
                    <h2 className="text-xl font-bold">Usage Distribution</h2>
                    <div className="h-[250px] w-full flex items-center justify-center">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        {pieData.map((item) => (
                            <div key={item.name} className="flex items-center gap-2">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                                <span className="text-sm font-medium">{item.name}</span>
                                <span className="text-sm text-muted-foreground">{item.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="p-8 rounded-3xl bg-primary text-primary-foreground flex items-center justify-between overflow-hidden relative">
                <div className="z-10">
                    <h2 className="text-2xl font-bold mb-1">Efficiency Score</h2>
                    <p className="opacity-80 text-sm">Your school is performing better than 85% of others.</p>
                </div>
                <div className="text-6xl font-bold z-10">8.4</div>
                <div className="absolute top-[-20%] right-[-10%] w-[150px] h-[150px] bg-white/10 rounded-full blur-3xl" />
                <div className="absolute bottom-[-20%] left-[-10%] w-[150px] h-[150px] bg-white/10 rounded-full blur-3xl" />
            </div>
        </div>
    )
}
