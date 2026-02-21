import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Today from './pages/Today'
import Calendar from './pages/Calendar'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Today />} />
        <Route path="/calendar" element={<Calendar />} />
      </Routes>
    </Layout>
  )
}
