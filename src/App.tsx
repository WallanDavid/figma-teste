import { Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './components/ProtectedRoute'
import { MainFeed } from './pages/MainFeed'
import { Signup } from './pages/Signup'
import { getUsername } from './utils/username'

function App() {
  const username = getUsername()

  return (
    <Routes>
      <Route
        path="/"
        element={username ? <Navigate to="/feed" replace /> : <Signup />}
      />
      <Route
        path="/feed"
        element={
          <ProtectedRoute>
            <MainFeed />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

export default App
