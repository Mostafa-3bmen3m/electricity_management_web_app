import { Bolt, Activity, AlertTriangle, Zap } from "lucide-react"
import { Tooltip, ResponsiveContainer, AreaChart, Area, XAxis, YAxis } from "recharts"
import { useElectricityData } from "../hooks/use-electricity-data"
import { useElectricityStore } from "../lib/electricity-store"

export default function HomePage() {
    useElectricityData() // Start polling
    const currentUsage = useElectricityStore((state) => state.currentUsage)
    const history = useElectricityStore((state) => state.history)

    const displayUsage = currentUsage ? `${currentUsage.usage} ${currentUsage.unit}` : "---"

    return (
        <div className="flex flex-col gap-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Welcome Back, Admin</h1>
                <p className="text-muted-foreground mt-2">School Electricity Monitoring System</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard title="Current Usage" value={displayUsage} icon={Zap} color="text-yellow-500" bgColor="bg-yellow-500/10" />
                <StatCard title="Today's Est." value="245 kWh" icon={Bolt} color="text-blue-500" bgColor="bg-blue-500/10" />
                <StatCard title="Active Devices" value="128" icon={Activity} color="text-green-500" bgColor="bg-green-500/10" />
                <StatCard title="Alerts" value="0" icon={AlertTriangle} color="text-red-500" bgColor="bg-red-500/10" />
            </div>

            <div className="grid gap-4">
                <div className="p-6 rounded-3xl bg-card border shadow-sm">
                    <h2 className="text-xl font-bold mb-6">Real-time Usage (Watts)</h2>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%" debounce={100}>
                            <AreaChart data={history}>
                                <defs>
                                    <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" hide />
                                <YAxis hide />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                />
                                <Area 
                                    animationDuration={300}
                                    type="monotone" 
                                    dataKey="usage" 
                                    stroke="#2563EB" 
                                    strokeWidth={3} 
                                    fillOpacity={1} 
                                    fill="url(#colorUsage)" 
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                <h2 className="text-xl font-bold">System Status</h2>
                <div className="grid gap-4">
                    <ActivityItem 
                        title={currentUsage ? "ESP32 Connected" : "Connecting to ESP32..."} 
                        time={currentUsage ? "Online" : "Waiting for data..."} 
                        icon={Activity} 
                        color={currentUsage ? "text-green-500" : "text-orange-500"} 
                    />
                    <ActivityItem title="Main Hall AC monitored" time="Active" icon={Zap} color="text-blue-500" />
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
