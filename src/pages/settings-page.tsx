import { Switch } from "@/components/ui/switch"
import { useTheme } from "next-themes"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Wifi, Info, User, HelpCircle } from "lucide-react"

export default function SettingsPage() {
    const { theme, setTheme } = useTheme()

    return (
        <div className="flex flex-col gap-8 max-w-2xl">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
            </div>

            <div className="space-y-6">
                <div>
                    <h2 className="text-lg font-bold text-primary mb-4">Appearance</h2>
                    <div className="grid gap-4">
                        <SettingTile
                            title="Dark Mode"
                            description="Toggle between light and dark themes"
                            action={
                                <Switch
                                    checked={theme === 'dark'}
                                    onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                                />
                            }
                        />
                        <SettingTile
                            title="Theme Preference"
                            description="Choose how the app looks"
                            action={
                                <Select value={theme} onValueChange={(v) => setTheme(v)}>
                                    <SelectTrigger className="w-[120px]">
                                        <SelectValue placeholder="Theme" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="light">Light</SelectItem>
                                        <SelectItem value="dark">Dark</SelectItem>
                                        <SelectItem value="system">System</SelectItem>
                                    </SelectContent>
                                </Select>
                            }
                        />
                    </div>
                </div>

                <div>
                    <h2 className="text-lg font-bold text-primary mb-4">Hardware</h2>
                    <div className="grid gap-4">
                        <SettingTile
                            title="Sensor Connection"
                            description="Connected to School-WLAN-Main"
                            action={<Wifi className="text-green-500" size={20} />}
                        />
                        <SettingTile
                            title="Update Frequency"
                            description="Every 5 minutes"
                        />
                    </div>
                </div>

                <div>
                    <h2 className="text-lg font-bold text-primary mb-4">About</h2>
                    <div className="grid gap-4">
                        <SettingTile
                            title="App Version"
                            description="v1.0.0 Alpha"
                            icon={Info}
                        />
                        <SettingTile
                            title="Developer"
                            description="Mostafa AbdelMoneim"
                            icon={User}
                        />
                        <SettingTile
                            title="Support"
                            description="Get help with the application"
                            icon={HelpCircle}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

function SettingTile({ title, description, action, icon: Icon }: any) {
    return (
        <div className="p-5 rounded-2xl bg-card border shadow-sm flex items-center justify-between transition-all hover:bg-muted/30">
            <div className="flex items-center gap-4">
                {Icon && (
                    <div className="p-2 rounded-xl bg-muted group-hover:bg-background transition-colors">
                        <Icon size={18} className="text-muted-foreground" />
                    </div>
                )}
                <div>
                    <p className="font-semibold">{title}</p>
                    <p className="text-sm text-muted-foreground">{description}</p>
                </div>
            </div>
            {action && <div>{action}</div>}
        </div>
    )
}
