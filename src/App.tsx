import { useState } from 'react'
import './App.css'
import BuilderSidebar from './components/BuilderSidebar'
import FormBuilder from './components/FormBuilder'
import type { FormField } from './types/field'

function App() {
  const [fields, setFields] = useState<FormField[]>([])

  const addField = (field: FormField) => {
    setFields((prev) => [...prev, field])
  }

  const updateField = (id: string, changes: Partial<FormField>) => {
    setFields((prev) =>
      prev.map((f) => (f.id === id ? { ...f, ...changes } : f))
    )
  }

  return (
    <div className="flex h-screen w-screen bg-gray-100 overflow-hidden">
      {/* Top header bar */}
      <div className="fixed top-0 left-0 right-0 h-14 bg-white border-b border-gray-200 flex items-center px-6 z-10 shadow-sm">
        <span className="text-lg font-semibold text-gray-800 tracking-tight">
          Form Builder
        </span>
      </div>

      {/* Below header: sidebar + main */}
      <div className="flex w-full h-full pt-14">
        <aside className="w-72 shrink-0 bg-white border-r border-gray-200 h-full overflow-y-auto">
          <BuilderSidebar onAddField={addField} />
        </aside>

        <main className="flex-1 h-full overflow-y-auto bg-gray-100 p-8">
          <FormBuilder
            fields={fields}
            onUpdateField={updateField}
          />
        </main>
      </div>
    </div>
  )
}

export default App
