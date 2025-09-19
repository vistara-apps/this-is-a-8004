import React, { useState, useRef, useEffect } from 'react'
import { Check, AlertTriangle, Info, Copy } from 'lucide-react'
import Button from './Button'

function EnvVarEditor() {
  const [envContent, setEnvContent] = useState(`# Database Configuration
DATABASE_URL=postgresql://user:password@localhost:5432/myapp
DB_HOST=localhost
DB_PORT=5432

# API Keys
OPENAI_API_KEY=sk-...
STRIPE_SECRET_KEY=sk_test_...
JWT_SECRET=

# Development Settings
NODE_ENV=development
PORT=3000
DEBUG=true`)

  const [hints, setHints] = useState([])
  const [validationResults, setValidationResults] = useState([])
  const [hoveredLine, setHoveredLine] = useState(null)
  const textareaRef = useRef(null)

  // Common environment variable patterns and hints
  const envPatterns = {
    'DATABASE_URL': {
      pattern: /^postgresql:\/\/.*$/,
      hint: 'PostgreSQL connection string format: postgresql://user:password@host:port/database',
      example: 'postgresql://user:password@localhost:5432/myapp'
    },
    'OPENAI_API_KEY': {
      pattern: /^sk-[a-zA-Z0-9]{48}$/,
      hint: 'OpenAI API key should start with "sk-" followed by 48 characters',
      example: 'sk-1234567890abcdef...'
    },
    'STRIPE_SECRET_KEY': {
      pattern: /^sk_(test_|live_)[a-zA-Z0-9]{99}$/,
      hint: 'Stripe secret key format: sk_test_... or sk_live_... followed by 99 characters',
      example: 'sk_test_1234567890abcdef...'
    },
    'JWT_SECRET': {
      pattern: /^.{32,}$/,
      hint: 'JWT secret should be at least 32 characters long for security',
      example: 'your-super-secret-jwt-key-at-least-32-chars'
    },
    'PORT': {
      pattern: /^[0-9]{1,5}$/,
      hint: 'Port number should be between 1-65535',
      example: '3000'
    }
  }

  useEffect(() => {
    validateEnvContent()
  }, [envContent])

  const validateEnvContent = () => {
    const lines = envContent.split('\n')
    const results = []
    const newHints = []

    lines.forEach((line, index) => {
      if (line.trim() === '' || line.trim().startsWith('#')) return

      const match = line.match(/^([A-Z_][A-Z0-9_]*)=(.*)$/)
      if (match) {
        const [, key, value] = match
        const pattern = envPatterns[key]

        if (pattern) {
          const isValid = pattern.pattern.test(value)
          results.push({
            line: index + 1,
            key,
            value,
            isValid,
            message: isValid ? 'Valid format' : pattern.hint,
            type: isValid ? 'success' : value ? 'warning' : 'error'
          })

          if (!isValid) {
            newHints.push({
              line: index + 1,
              key,
              hint: pattern.hint,
              example: pattern.example
            })
          }
        } else {
          results.push({
            line: index + 1,
            key,
            value,
            isValid: true,
            message: 'No validation rule defined',
            type: 'info'
          })
        }
      } else if (line.trim()) {
        results.push({
          line: index + 1,
          key: 'INVALID',
          value: line,
          isValid: false,
          message: 'Invalid environment variable format. Use KEY=value',
          type: 'error'
        })
      }
    })

    setValidationResults(results)
    setHints(newHints)
  }

  const getLineValidation = (lineNumber) => {
    return validationResults.find(result => result.line === lineNumber)
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(envContent)
  }

  const generateSecureValue = (key) => {
    switch (key) {
      case 'JWT_SECRET':
        return Array.from({length: 64}, () => Math.random().toString(36)[2]).join('')
      case 'OPENAI_API_KEY':
        return 'sk-' + Array.from({length: 48}, () => Math.random().toString(36)[2]).join('')
      default:
        return ''
    }
  }

  const insertSuggestion = (key, value) => {
    const lines = envContent.split('\n')
    const targetLine = lines.findIndex(line => line.startsWith(`${key}=`))
    
    if (targetLine !== -1) {
      lines[targetLine] = `${key}=${value}`
      setEnvContent(lines.join('\n'))
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold">Environment Variables</h3>
          <p className="text-sm text-text-secondary">
            Edit your .env file with intelligent validation and hints
          </p>
        </div>
        <Button
          variant="secondary"
          onClick={copyToClipboard}
          className="flex items-center space-x-2"
        >
          <Copy className="w-4 h-4" />
          <span>Copy</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Editor */}
        <div className="lg:col-span-2">
          <div className="relative">
            <textarea
              ref={textareaRef}
              value={envContent}
              onChange={(e) => setEnvContent(e.target.value)}
              className="env-editor w-full h-96 p-4 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Enter your environment variables..."
              onMouseMove={(e) => {
                const textarea = e.target
                const lines = textarea.value.substr(0, textarea.selectionStart).split('\n')
                setHoveredLine(lines.length)
              }}
              onMouseLeave={() => setHoveredLine(null)}
            />
            
            {/* Line numbers and validation indicators */}
            <div className="absolute left-2 top-4 pointer-events-none">
              {envContent.split('\n').map((_, index) => {
                const lineNumber = index + 1
                const validation = getLineValidation(lineNumber)
                
                return (
                  <div key={index} className="flex items-center h-5 text-xs">
                    <span className="text-text-secondary w-6 text-right mr-2">
                      {lineNumber}
                    </span>
                    {validation && (
                      <div className="w-2 h-2 rounded-full ml-1">
                        {validation.type === 'success' && <Check className="w-2 h-2 text-green-500" />}
                        {validation.type === 'warning' && <AlertTriangle className="w-2 h-2 text-yellow-500" />}
                        {validation.type === 'error' && <AlertTriangle className="w-2 h-2 text-red-500" />}
                        {validation.type === 'info' && <Info className="w-2 h-2 text-blue-500" />}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Hints and validation */}
        <div className="space-y-4">
          {/* Validation summary */}
          <div className="bg-bg rounded-lg p-4">
            <h4 className="font-semibold mb-3">Validation Results</h4>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {validationResults.map((result, index) => (
                <div key={index} className="flex items-start space-x-2 text-sm">
                  <div className="mt-0.5">
                    {result.type === 'success' && <Check className="w-3 h-3 text-green-500" />}
                    {result.type === 'warning' && <AlertTriangle className="w-3 h-3 text-yellow-500" />}
                    {result.type === 'error' && <AlertTriangle className="w-3 h-3 text-red-500" />}
                    {result.type === 'info' && <Info className="w-3 h-3 text-blue-500" />}
                  </div>
                  <div>
                    <div className="font-medium">{result.key}</div>
                    <div className="text-text-secondary text-xs">{result.message}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hints */}
          {hints.length > 0 && (
            <div className="bg-bg rounded-lg p-4">
              <h4 className="font-semibold mb-3">Suggestions</h4>
              <div className="space-y-3">
                {hints.map((hint, index) => (
                  <div key={index} className="hint-popup p-3">
                    <div className="font-medium text-sm mb-1">{hint.key}</div>
                    <div className="text-xs text-text-secondary mb-2">{hint.hint}</div>
                    <div className="flex items-center justify-between">
                      <code className="text-xs bg-surface px-2 py-1 rounded">
                        {hint.example}
                      </code>
                      {hint.key === 'JWT_SECRET' && (
                        <Button
                          variant="primary"
                          onClick={() => insertSuggestion(hint.key, generateSecureValue(hint.key))}
                          className="text-xs px-2 py-1"
                        >
                          Generate
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Common variables */}
          <div className="bg-bg rounded-lg p-4">
            <h4 className="font-semibold mb-3">Common Variables</h4>
            <div className="space-y-2">
              {Object.keys(envPatterns).map(key => (
                <button
                  key={key}
                  onClick={() => {
                    if (!envContent.includes(`${key}=`)) {
                      setEnvContent(prev => prev + `\n${key}=`)
                    }
                  }}
                  className="block w-full text-left text-sm p-2 rounded hover:bg-surface transition-colors"
                >
                  {key}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EnvVarEditor