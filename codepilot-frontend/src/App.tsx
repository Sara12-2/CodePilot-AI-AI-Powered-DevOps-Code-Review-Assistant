import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import SignIn from './pages/SignIn'
import Dashboard from './pages/Dashboard'
import Repositories from './pages/Repositories'
import ReviewDetail from './pages/ReviewDetail'
import Ask from './pages/Ask'
import Settings from './pages/Settings'

export default function App() {
  return (
    <Routes>
      <Route path="/signin" element={<SignIn />} />
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="repositories" element={<Repositories />} />
        <Route path="reviews/:id" element={<ReviewDetail />} />
        <Route path="ask" element={<Ask />} />
        <Route path="settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
