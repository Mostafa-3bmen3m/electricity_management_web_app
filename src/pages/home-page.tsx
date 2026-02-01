import { Bolt, Calendar, Activity, AlertTriangle, Zap } from "lucide-react"
import { Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts"

const data = [
    { name: '00:00', usage: 3 },
    { name: '04:00', usage: 2 },
    { name: '08:00', usage: 5 },
    { name: '12:00', usage: 3.1 },
    { name: '16:00', usage: 4 },
    { name: '20:00', usage: 3 },
    { name: '23:59', usage: 4 },
]

export default function HomePage() {
    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Welcome Back, Admin</h1>
                <p className="text-muted-foreground mt-2">School Electricity Monitoring System</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard title="Today's Usage" value="245 kWh" icon={Bolt} color="text-blue-500" bgColor="bg-blue-500/10" />
                <StatCard title="Est. Monthly" value="7,240 kWh" icon={Calendar} color="text-orange-500" bgColor="bg-orange-500/10" />
                <StatCard title="Active Devices" value="128" icon={Activity} color="text-green-500" bgColor="bg-green-500/10" />
                <StatCard title="Alerts" value="2" icon={AlertTriangle} color="text-red-500" bgColor="bg-red-500/10" />
            </div>

            <div className="grid gap-4">
                <div className="p-6 rounded-3xl bg-card border shadow-sm">
                    <h2 className="text-xl font-bold mb-6">Usage Overview</h2>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                />
                                <Area type="monotone" dataKey="usage" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorUsage)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                <h2 className="text-xl font-bold">Recent Activity</h2>
                <div className="grid gap-4">
                    <ActivityItem title="Main Hall AC turned off" time="2 mins ago" icon={Zap} color="text-blue-500" />
                    <ActivityItem title="Unusual surge in Cluster B" time="15 mins ago" icon={Activity} color="text-orange-500" />
                    <ActivityItem title="Library lighting optimized" time="1 hour ago" icon={Bolt} color="text-green-500" />
                </div>
            </div>
        </div>
    )
}

function StatCard({ title, value, icon: Icon, color, bgColor }: any) {
    return (
        <div className="p-6 rounded-3xl bg-card border shadow-sm flex flex-col gap-4">
            <div className={`${bgColor} ${color} p-2 rounded-xl w-fit`}>
                <Icon size={20} />
            </div>
            <div>
                <p className="text-2xl font-bold">{value}</p>
                <p className="text-sm text-muted-foreground">{title}</p>
            </div>
        </div>
    )
}

function ActivityItem({ title, time, icon: Icon, color }: any) {
    return (
        <div className="p-4 rounded-3xl bg-card border shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className={`p-2 rounded-xl bg-muted/50 ${color}`}>
                    <Icon size={18} />
                </div>
                <div>
                    <p className="font-semibold text-sm">{title}</p>
                    <p className="text-xs text-muted-foreground">{time}</p>
                </div>
            </div>
            <div className="text-muted-foreground/30">
                <Bolt size={16} />
            </div>
        </div>
    )
}
