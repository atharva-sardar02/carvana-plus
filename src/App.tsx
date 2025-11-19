import { useState } from 'react'
import './index.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Carvana Clone</h1>
          <p className="text-lg text-muted-foreground mb-8">
            Full-stack e-commerce platform for used car sales
          </p>
          <div className="space-y-4">
            <div className="p-6 border rounded-lg">
              <h2 className="text-2xl font-semibold mb-2">Project Setup Complete</h2>
              <p className="text-muted-foreground mb-4">
                React + TypeScript + Vite + Tailwind CSS + ShadCN UI
              </p>
              <button
                onClick={() => setCount((count) => count + 1)}
                className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
              >
                Count is {count}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App

