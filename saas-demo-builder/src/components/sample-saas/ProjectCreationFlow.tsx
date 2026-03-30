
'use client'

import { useState } from 'react'

interface ProjectCreationFlowProps {
  isFullscreen?: boolean
}

export default function ProjectCreationFlow({ isFullscreen }: ProjectCreationFlowProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [projectData, setProjectData] = useState({
    name: '',
    description: '',
    template: '',
    team: [] as string[],
    deadline: '',
    priority: 'medium'
  })

  const steps = [
    { number: 1, title: 'Project Details', description: 'Basic information about your project' },
    { number: 2, title: 'Choose Template', description: 'Select a template to get started quickly' },
    { number: 3, title: 'Team Assignment', description: 'Add team members to your project' },
    { number: 4, title: 'Timeline & Goals', description: 'Set deadlines and milestones' },
    { number: 5, title: 'Review & Create', description: 'Review your settings and create the project' }
  ]

  const templates = [
    {
      id: 'web-dev',
      name: 'Web Development',
      description: 'Template for web development projects with frontend, backend, and deployment phases',
      tasks: 24,
      duration: '8-12 weeks'
    },
    {
      id: 'mobile-app',
      name: 'Mobile App',
      description: 'Template for iOS and Android app development with design, development, and testing phases',
      tasks: 32,
      duration: '12-16 weeks'
    },
    {
      id: 'marketing',
      name: 'Marketing Campaign',
      description: 'Template for marketing campaigns with planning, execution, and analysis phases',
      tasks: 18,
      duration: '4-8 weeks'
    },
    {
      id: 'product-launch',
      name: 'Product Launch',
      description: 'Template for product launches with pre-launch, launch, and post-launch activities',
      tasks: 28,
      duration: '10-14 weeks'
    }
  ]

  const teamMembers = [
    { id: 1, name: 'Sarah Chen', role: 'Designer', avatar: 'SC', available: true },
    { id: 2, name: 'Mike Johnson', role: 'Developer', avatar: 'MJ', available: true },
    { id: 3, name: 'Emily Davis', role: 'Project Manager', avatar: 'ED', available: false },
    { id: 4, name: 'David Wilson', role: 'Developer', avatar: 'DW', available: true },
    { id: 5, name: 'Lisa Brown', role: 'QA Engineer', avatar: 'LB', available: true },
    { id: 6, name: 'Alex Taylor', role: 'DevOps', avatar: 'AT', available: false }
  ]

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const toggleTeamMember = (memberId: string) => {
    setProjectData(prev => ({
      ...prev,
      team: prev.team.includes(memberId)
        ? prev.team.filter(id => id !== memberId)
        : [...prev.team, memberId]
    }))
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project Name *
              </label>
              <input
                type="text"
                id="project-name-input"
                value={projectData.name}
                onChange={(e) => setProjectData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your project name..."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project Description
              </label>
              <textarea
                id="project-description-input"
                value={projectData.description}
                onChange={(e) => setProjectData(prev => ({ ...prev, description: e.target.value }))}
                rows={4}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Describe what this project is about..."
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Priority Level
              </label>
              <select
                id="project-priority-select"
                value={projectData.priority}
                onChange={(e) => setProjectData(prev => ({ ...prev, priority: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Choose a Template</h3>
              <p className="text-gray-600">Select a template that best matches your project type</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {templates.map((template) => (
                <div
                  key={template.id}
                  id={`template-${template.id}`}
                  onClick={() => setProjectData(prev => ({ ...prev, template: template.id }))}
                  className={`p-4 border-2 rounded-lg cursor-pointer transition-colors ${
                    projectData.template === template.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <h4 className="font-semibold text-gray-900 mb-2">{template.name}</h4>
                  <p className="text-sm text-gray-600 mb-3">{template.description}</p>
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>{template.tasks} tasks</span>
                    <span>{template.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Add Team Members</h3>
              <p className="text-gray-600">Select team members to work on this project</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {teamMembers.map((member) => (
                <div
                  key={member.id}
                  id={`team-member-${member.id}`}
                  onClick={() => member.available && toggleTeamMember(member.id.toString())}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    !member.available
                      ? 'border-gray-200 bg-gray-50 cursor-not-allowed opacity-50'
                      : projectData.team.includes(member.id.toString())
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                      <span className="text-sm font-medium text-gray-700">{member.avatar}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{member.name}</h4>
                      <p className="text-sm text-gray-600">{member.role}</p>
                    </div>
                    <div className="flex items-center">
                      {member.available ? (
                        <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                      ) : (
                        <span className="text-xs text-gray-500">Busy</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-center">
              <p className="text-sm text-gray-600">
                Selected: {projectData.team.length} team member(s)
              </p>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project Deadline
              </label>
              <input
                type="date"
                id="project-deadline-input"
                value={projectData.deadline}
                onChange={(e) => setProjectData(prev => ({ ...prev, deadline: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Project Milestones</h4>
              <div className="space-y-2 text-sm text-blue-800">
                <div className="flex justify-between">
                  <span>Planning Phase</span>
                  <span>Week 1-2</span>
                </div>
                <div className="flex justify-between">
                  <span>Development Phase</span>
                  <span>Week 3-8</span>
                </div>
                <div className="flex justify-between">
                  <span>Testing Phase</span>
                  <span>Week 9-10</span>
                </div>
                <div className="flex justify-between">
                  <span>Deployment</span>
                  <span>Week 11-12</span>
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Success Criteria
              </label>
              <textarea
                id="success-criteria-input"
                rows={3}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Define what success looks like for this project..."
              />
            </div>
          </div>
        )

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Review Your Project</h3>
              <p className="text-gray-600">Please review all the details before creating your project</p>
            </div>
            
            <div className="bg-gray-50 rounded-lg p-6 space-y-4">
              <div>
                <h4 className="font-medium text-gray-900">Project Name</h4>
                <p className="text-gray-600">{projectData.name || 'Not specified'}</p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900">Description</h4>
                <p className="text-gray-600">{projectData.description || 'No description provided'}</p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900">Template</h4>
                <p className="text-gray-600">
                  {templates.find(t => t.id === projectData.template)?.name || 'No template selected'}
                </p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900">Team Members</h4>
                <p className="text-gray-600">{projectData.team.length} members selected</p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900">Deadline</h4>
                <p className="text-gray-600">{projectData.deadline || 'No deadline set'}</p>
              </div>
              
              <div>
                <h4 className="font-medium text-gray-900">Priority</h4>
                <p className="text-gray-600 capitalize">{projectData.priority}</p>
              </div>
            </div>
            
            <div className="text-center">
              <button
                id="create-project-final-btn"
                className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 font-medium text-lg"
                onClick={() => alert('Project created successfully! 🎉')}
              >
                Create Project
              </button>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className={`${isFullscreen ? 'h-full' : 'min-h-screen'} bg-gray-100`}>
      <div className="max-w-4xl mx-auto p-6">
        
        {/* Progress Steps */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6 p-6">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                  step.number === currentStep
                    ? 'bg-blue-600 text-white'
                    : step.number < currentStep
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {step.number < currentStep ? '✓' : step.number}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-1 mx-2 ${
                    step.number < currentStep ? 'bg-green-600' : 'bg-gray-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900">
              {steps[currentStep - 1].title}
            </h2>
            <p className="text-gray-600 mt-1">
              {steps[currentStep - 1].description}
            </p>
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          {renderStepContent()}
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            id="previous-step-btn"
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className="px-6 py-2 text-gray-600 hover:text-gray-800 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
          >
            ← Previous
          </button>
          
          <div className="text-sm text-gray-500 flex items-center">
            Step {currentStep} of {steps.length}
          </div>
          
          <button
            id="next-step-btn"
            onClick={handleNext}
            disabled={currentStep === steps.length}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
          >
            {currentStep === steps.length ? 'Complete' : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  )
}
