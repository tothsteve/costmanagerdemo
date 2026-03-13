import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import CostsPage from './pages/CostsPage'
import CategoriesPage from './pages/CategoriesPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/costs" element={<CostsPage />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="*" element={<Navigate to="/costs" replace />} />
      </Route>
    </Routes>
  )
}
