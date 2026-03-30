
'use client'

import { useState } from 'react'

interface TeamCollaborationProps {
  isFullscreen?: boolean
}

export default function TeamCollaboration({ isFullscreen }: TeamCollaborationProps) {
  const [activeView, setActiveView] = useState('tasks')
  const [newMessage, setNewMessage] = useState('')
  const [selectedTask, setSelectedTask] = useState<number | null>(null)

  // Sample data
  const tasks = [
    {
      id: 1,
      title: 'Design homepage mockup',
      assignee: 'Sarah Chen',
      status: 'In Progress',
      priority: 'High',
      dueDate: '2025-08-20',
      comments: 3
    },
    {
      id: 2,
      title: 'Implement user authentication',
      assignee: 'Mike Johnson',
      status: 'Review',
      priority: 'High',
      dueDate: '2025-08-18',
      comments: 7
    },
    {
      id: 3,
      title: 'Write API documentation',
      assignee: 'David Wilson',
      status: 'Todo',
      priority: 'Medium',
      dueDate: '2025-08-25',
      comments: 1
    },
    {
      id: 4,
      title: 'Set up CI/CD pipeline',
      assignee: 'Alex Taylor',
      status: 'Completed',
      priority: 'Medium',
      dueDate: '2025-08-15',
      comments: 5
    }
  ]

  const chatMessages = [
    {
      id: 1,
      user: 'Sarah Chen',
      message: 'Just uploaded the latest homepage designs. Would love to get everyone\'s feedback!',
      timestamp: '10:30 AM',
      avatar: 'SC'
    },
    {
      id: 2,
      user: 'Mike Johnson',
      message: 'Looks great! The color scheme really pops. One question about the mobile layout though.',
      timestamp: '10:45 AM',
      avatar: 'MJ'
    },
    {
      id: 3,
      user: 'Emily Davis',
      message: 'Can we schedule a quick call to discuss the user flow? I have some ideas to share.',
      timestamp: '11:15 AM',
      avatar: 'ED'
    },
    {
      id: 4,
      user: 'Alex Taylor',
      message: 'CI/CD pipeline is now live! All tests are passing ✅',
      timestamp: '2:20 PM',
      avatar: 'AT'
    }
  ]

  const teamMembers = [
    { name: 'Sarah Chen', role: 'UI/UX Designer', status: 'online', avatar: 'SC' },
    { name: 'Mike Johnson', role: 'Frontend Developer', status: 'online', avatar: 'MJ' },
    { name: 'Emily Davis', role: 'Project Manager', status: 'away', avatar: 'ED' },
    { name: 'David Wilson', role: 'Backend Developer', status: 'offline', avatar: 'DW' },
    { name: 'Alex Taylor', role: 'DevOps Engineer', status: 'online', avatar: 'AT' },
    { name: 'Lisa Brown', role: 'QA Engineer', status: 'online', avatar: 'LB' }
  ]

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'todo': return 'bg-gray-100 text-gray-800'
      case 'in progress': return 'bg-yellow-100 text-yellow-800'
      case 'review': return 'bg-blue-100 text-blue-800'
      case 'completed': return 'bg-green-100 text-green-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'high': return 'text-red-600'
      case 'medium': return 'text-yellow-600'
      case 'low': return 'text-green-600'
      default: return 'text-gray-600'
    }
  }

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // In a real app, this would send the message
      console.log('Sending message:', newMessage)
      setNewMessage('')
    }
  }

  return (
    <div className={`${isFullscreen ? 'h-full' : 'min-h-screen'} bg-gray-100`}>
      <div className="max-w-7xl mx-auto p-6">
        
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6 p-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Team Collaboration</h1>
              <p className="text-gray-600 mt-1">Manage tasks, communicate, and track progress</p>
            </div>
            <div className="flex space-x-3">
              <button 
                id="invite-member-btn"
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 font-medium"
              >
                + Invite Member
              </button>
              <button 
                id="create-task-btn"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium"
              >
                + New Task
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          
          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* View Tabs */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="border-b border-gray-200">
                <nav className="flex space-x-8 px-6">
                  {[
                    { id: 'tasks', label: 'Task Board' },
                    { id: 'chat', label: 'Team Chat' },
                    { id: 'files', label: 'Files' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      id={`tab-${tab.id}`}
                      onClick={() => setActiveView(tab.id)}
                      className={`py-4 px-1 border-b-2 font-medium text-sm ${
                        activeView === tab.id
                          ? 'border-blue-500 text-blue-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Task Board */}
              {activeView === 'tasks' && (
                <div className="p-6">
                  <div className="space-y-4">
                    {tasks.map((task) => (
                      <div
                        key={task.id}
                        id={`task-${task.id}`}
                        className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 cursor-pointer"
                        onClick={() => setSelectedTask(selectedTask === task.id ? null : task.id)}
                      >
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="font-semibold text-gray-900">{task.title}</h3>
                          <div className="flex space-x-2">
                            <span className={`px-2 py-1 text-xs rounded-full font-medium ${getStatusColor(task.status)}`}>
                              {task.status}
                            </span>
                            <span className={`text-xs font-medium ${getPriorityColor(task.priority)}`}>
                              {task.priority}
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center text-sm text-gray-600">
                          <div className="flex items-center space-x-4">
                            <span>Assigned to: <strong>{task.assignee}</strong></span>
                            <span>Due: {task.dueDate}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                            <span>{task.comments}</span>
                          </div>
                        </div>

                        {selectedTask === task.id && (
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <div className="flex space-x-3">
                              <button 
                                id={`edit-task-${task.id}`}
                                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                              >
                                Edit Task
                              </button>
                              <button 
                                id={`add-comment-${task.id}`}
                                className="text-gray-600 hover:text-gray-700 text-sm font-medium"
                              >
                                Add Comment
                              </button>
                              <button 
                                id={`assign-task-${task.id}`}
                                className="text-green-600 hover:text-green-700 text-sm font-medium"
                              >
                                Reassign
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Team Chat */}
              {activeView === 'chat' && (
                <div className="p-6">
                  <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                    {chatMessages.map((message) => (
                      <div key={message.id} className="flex space-x-3">
                        <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                          <span className="text-xs font-medium text-gray-700">{message.avatar}</span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <span className="font-medium text-gray-900">{message.user}</span>
                            <span className="text-xs text-gray-500">{message.timestamp}</span>
                          </div>
                          <p className="text-gray-700">{message.message}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex space-x-3">
                      <input
                        type="text"
                        id="chat-input"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type your message..."
                        className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                      />
                      <button
                        id="send-message-btn"
                        onClick={handleSendMessage}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium"
                      >
                        Send
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Files */}
              {activeView === 'files' && (
                <div className="p-6">
                  <div className="text-center py-8">
                    <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">File Sharing</h3>
                    <p className="text-gray-600 mb-4">Upload and share files with your team</p>
                    <button 
                      id="upload-file-btn"
                      className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 font-medium"
                    >
                      Upload File
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Team Sidebar */}
          <div className="space-y-6">
            
            {/* Team Members */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Team Members</h3>
              <div className="space-y-3">
                {teamMembers.map((member, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="relative">
                      <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                        <span className="text-xs font-medium text-gray-700">{member.avatar}</span>
                      </div>
                      <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                        member.status === 'online' ? 'bg-green-400' :
                        member.status === 'away' ? 'bg-yellow-400' : 'bg-gray-400'
                      }`}></div>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{member.name}</p>
                      <p className="text-xs text-gray-600">{member.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button 
                  id="schedule-meeting-btn"
                  className="w-full text-left p-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg flex items-center space-x-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span>Schedule Meeting</span>
                </button>
                
                <button 
                  id="create-milestone-btn"
                  className="w-full text-left p-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg flex items-center space-x-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                  <span>Create Milestone</span>
                </button>
                
                <button 
                  id="team-report-btn"
                  className="w-full text-left p-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg flex items-center space-x-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <span>Generate Report</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
