"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Settings, Save, AlertCircle, Shield, Bell } from "lucide-react"

interface SystemSettingsProps {
  onSave?: (settings: SystemSettings) => void
}

interface SystemSettings {
  general: {
    systemName: string
    supportEmail: string
    defaultSlaHours: number
    maintenanceMode: boolean
  }
  notifications: {
    emailNotifications: boolean
    smsNotifications: boolean
    slackIntegration: boolean
    webhookUrl: string
  }
  security: {
    sessionTimeout: number
    passwordMinLength: number
    requireTwoFactor: boolean
    allowSelfRegistration: boolean
  }
  sla: {
    lowPriority: number
    mediumPriority: number
    highPriority: number
    criticalPriority: number
  }
}

export function SystemSettings({ onSave }: SystemSettingsProps) {
  const [settings, setSettings] = useState<SystemSettings>({
    general: {
      systemName: "Professional Ticketing System",
      supportEmail: "support@company.com",
      defaultSlaHours: 24,
      maintenanceMode: false,
    },
    notifications: {
      emailNotifications: true,
      smsNotifications: false,
      slackIntegration: false,
      webhookUrl: "",
    },
    security: {
      sessionTimeout: 480, // 8 hours in minutes
      passwordMinLength: 8,
      requireTwoFactor: false,
      allowSelfRegistration: true,
    },
    sla: {
      lowPriority: 72,
      mediumPriority: 24,
      highPriority: 8,
      criticalPriority: 2,
    },
  })

  const [isSaving, setIsSaving] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  const handleSave = async () => {
    setIsSaving(true)
    try {
      await onSave?.(settings)
      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 3000)
    } catch (error) {
      console.error("Failed to save settings:", error)
    } finally {
      setIsSaving(false)
    }
  }

  const updateSettings = (section: keyof SystemSettings, key: string, value: any) => {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [key]: value,
      },
    }))
  }

  return (
    <div className="space-y-6">
      {saveSuccess && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>Settings saved successfully!</AlertDescription>
        </Alert>
      )}

      {/* General Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Settings className="h-5 w-5" />
            <span>General Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="systemName">System Name</Label>
              <Input
                id="systemName"
                value={settings.general.systemName}
                onChange={(e) => updateSettings("general", "systemName", e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="supportEmail">Support Email</Label>
              <Input
                id="supportEmail"
                type="email"
                value={settings.general.supportEmail}
                onChange={(e) => updateSettings("general", "supportEmail", e.target.value)}
              />
            </div>
          </div>
          <div>
            <Label htmlFor="defaultSla">Default SLA (Hours)</Label>
            <Input
              id="defaultSla"
              type="number"
              value={settings.general.defaultSlaHours}
              onChange={(e) => updateSettings("general", "defaultSlaHours", Number.parseInt(e.target.value) || 24)}
              className="w-32"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Switch
              id="maintenanceMode"
              checked={settings.general.maintenanceMode}
              onCheckedChange={(checked) => updateSettings("general", "maintenanceMode", checked)}
            />
            <Label htmlFor="maintenanceMode">Maintenance Mode</Label>
            {settings.general.maintenanceMode && (
              <Badge variant="destructive" className="ml-2">
                Active
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      {/* SLA Configuration */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <AlertCircle className="h-5 w-5" />
            <span>SLA Configuration</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="lowPriority">Low Priority (Hours)</Label>
              <Input
                id="lowPriority"
                type="number"
                value={settings.sla.lowPriority}
                onChange={(e) => updateSettings("sla", "lowPriority", Number.parseInt(e.target.value) || 72)}
              />
            </div>
            <div>
              <Label htmlFor="mediumPriority">Medium Priority (Hours)</Label>
              <Input
                id="mediumPriority"
                type="number"
                value={settings.sla.mediumPriority}
                onChange={(e) => updateSettings("sla", "mediumPriority", Number.parseInt(e.target.value) || 24)}
              />
            </div>
            <div>
              <Label htmlFor="highPriority">High Priority (Hours)</Label>
              <Input
                id="highPriority"
                type="number"
                value={settings.sla.highPriority}
                onChange={(e) => updateSettings("sla", "highPriority", Number.parseInt(e.target.value) || 8)}
              />
            </div>
            <div>
              <Label htmlFor="criticalPriority">Critical Priority (Hours)</Label>
              <Input
                id="criticalPriority"
                type="number"
                value={settings.sla.criticalPriority}
                onChange={(e) => updateSettings("sla", "criticalPriority", Number.parseInt(e.target.value) || 2)}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Security Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="h-5 w-5" />
            <span>Security Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="sessionTimeout">Session Timeout (Minutes)</Label>
              <Input
                id="sessionTimeout"
                type="number"
                value={settings.security.sessionTimeout}
                onChange={(e) => updateSettings("security", "sessionTimeout", Number.parseInt(e.target.value) || 480)}
              />
            </div>
            <div>
              <Label htmlFor="passwordMinLength">Minimum Password Length</Label>
              <Input
                id="passwordMinLength"
                type="number"
                value={settings.security.passwordMinLength}
                onChange={(e) => updateSettings("security", "passwordMinLength", Number.parseInt(e.target.value) || 8)}
              />
            </div>
          </div>
          <Separator />
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Switch
                id="requireTwoFactor"
                checked={settings.security.requireTwoFactor}
                onCheckedChange={(checked) => updateSettings("security", "requireTwoFactor", checked)}
              />
              <Label htmlFor="requireTwoFactor">Require Two-Factor Authentication</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="allowSelfRegistration"
                checked={settings.security.allowSelfRegistration}
                onCheckedChange={(checked) => updateSettings("security", "allowSelfRegistration", checked)}
              />
              <Label htmlFor="allowSelfRegistration">Allow Self Registration</Label>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notification Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Bell className="h-5 w-5" />
            <span>Notification Settings</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <Switch
                id="emailNotifications"
                checked={settings.notifications.emailNotifications}
                onCheckedChange={(checked) => updateSettings("notifications", "emailNotifications", checked)}
              />
              <Label htmlFor="emailNotifications">Email Notifications</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="smsNotifications"
                checked={settings.notifications.smsNotifications}
                onCheckedChange={(checked) => updateSettings("notifications", "smsNotifications", checked)}
              />
              <Label htmlFor="smsNotifications">SMS Notifications</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Switch
                id="slackIntegration"
                checked={settings.notifications.slackIntegration}
                onCheckedChange={(checked) => updateSettings("notifications", "slackIntegration", checked)}
              />
              <Label htmlFor="slackIntegration">Slack Integration</Label>
            </div>
          </div>
          <div>
            <Label htmlFor="webhookUrl">Webhook URL</Label>
            <Input
              id="webhookUrl"
              type="url"
              placeholder="https://hooks.slack.com/services/..."
              value={settings.notifications.webhookUrl}
              onChange={(e) => updateSettings("notifications", "webhookUrl", e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSave} disabled={isSaving} className="min-w-32">
          <Save className="h-4 w-4 mr-2" />
          {isSaving ? "Saving..." : "Save Settings"}
        </Button>
      </div>
    </div>
  )
}
