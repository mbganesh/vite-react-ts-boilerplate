import { useAppDispatch, useAppSelector } from './store/hooks'

function App() {
  // Example usage of Redux hooks
  const dispatch = useAppDispatch()
  const count = useAppSelector((state) => state.counter.value)

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">React Vite Starter</h1>
        <p className="text-lg text-gray-400">Edit <code className="text-blue-400">src/App.tsx</code> to get started.</p>
        <p className="mt-4 text-sm text-gray-500">Redux Count: {count} (Dispatch defined: {!!dispatch})</p>
      </div>
    </div>
  )
}

export default App
