"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Users, Clock, UserPlus } from "lucide-react"
import type { Queue, User } from "@/lib/api"

interface QueueManagementProps {
  queues: Queue[]
  users: User[]
  onCreateQueue?: (data: { name: string; description: string; slaHours: number }) => void
  onAssignAgent?: (queueId: string, agentId: string) => void
}

export function QueueManagement({ queues, users, onCreateQueue, onAssignAgent }: QueueManagementProps) {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [isAssignDialogOpen, setIsAssignDialogOpen] = useState(false)
  const [selectedQueue, setSelectedQueue] = useState<Queue | null>(null)
  const [newQueue, setNewQueue] = useState({
    name: "",
    description: "",
    slaHours: 24,
  })
  const [selectedAgent, setSelectedAgent] = useState("")

  const agents = users.filter((user) => user.role === "agent")

  const handleCreateQueue = async () => {
    if (onCreateQueue && newQueue.name) {
      await onCreateQueue(newQueue)
      setNewQueue({ name: "", description: "", slaHours: 24 })
      setIsCreateDialogOpen(false)
    }
  }

  const handleAssignAgent = async () => {
    if (onAssignAgent && selectedQueue && selectedAgent) {
      await onAssignAgent(selectedQueue.id, selectedAgent)
      setSelectedAgent("")
      setIsAssignDialogOpen(false)
      setSelectedQueue(null)
    }
  }

  const getAgentNames = (agentIds: string[]) => {
    return agentIds
      .map((id) => users.find((user) => user.id === id)?.name)
      .filter(Boolean)
      .join(", ")
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Queue Management</CardTitle>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Queue
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Queue</DialogTitle>
                <DialogDescription>Create a new service queue for organizing tickets.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name">Queue Name</Label>
                  <Input
                    id="name"
                    value={newQueue.name}
                    onChange={(e) => setNewQueue({ ...newQueue, name: e.target.value })}
                    placeholder="e.g., Technical Support"
                  />
                </div>
                <div>
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    value={newQueue.description}
                    onChange={(e) => setNewQueue({ ...newQueue, description: e.target.value })}
                    placeholder="Brief description of this queue's purpose"
                  />
                </div>
                <div>
                  <Label htmlFor="slaHours">SLA (Hours)</Label>
                  <Input
                    id="slaHours"
                    type="number"
                    value={newQueue.slaHours}
                    onChange={(e) => setNewQueue({ ...newQueue, slaHours: Number.parseInt(e.target.value) || 24 })}
                    min="1"
                    max="168"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreateQueue}>Create Queue</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Queue Name</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>SLA</TableHead>
                <TableHead>Agents</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {queues.length > 0 ? (
                queues.map((queue) => (
                  <TableRow key={queue.id}>
                    <TableCell className="font-medium">{queue.name}</TableCell>
                    <TableCell>{queue.description || "—"}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-1">
                        <Clock className="h-3 w-3" />
                        <span>{queue.sla.resolutionTimeHours}h</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Badge variant="secondary">
                          <Users className="h-3 w-3 mr-1" />
                          {queue.agents.length}
                        </Badge>
                        {queue.agents.length > 0 && (
                          <span className="text-sm text-muted-foreground truncate max-w-32">
                            {getAgentNames(queue.agents)}
                          </span>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSelectedQueue(queue)
                          setIsAssignDialogOpen(true)
                        }}
                      >
                        <UserPlus className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    No queues created yet. Create your first queue to get started.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Assign Agent Dialog */}
        <Dialog open={isAssignDialogOpen} onOpenChange={setIsAssignDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Assign Agent to Queue</DialogTitle>
              <DialogDescription>Assign an agent to the "{selectedQueue?.name}" queue.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="agent">Select Agent</Label>
                <Select value={selectedAgent} onValueChange={setSelectedAgent}>
                  <SelectTrigger>
                    <SelectValue placeholder="Choose an agent" />
                  </SelectTrigger>
                  <SelectContent>
                    {agents.map((agent) => (
                      <SelectItem key={agent.id} value={agent.id}>
                        {agent.name} ({agent.email})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAssignDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleAssignAgent}>Assign Agent</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
    </Card>
  )
}
