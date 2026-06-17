import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppProvider } from './context/AppContext'
import Layout from './components/Layout'
import Home from './pages/Home'
import Watch from './pages/Watch'
import UploadPage from './pages/Upload'
import Channel from './pages/Channel'
import Subscriptions, { Trending, Library } from './pages/Subscriptions'
import Login, { Signup } from './pages/Login'

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="watch/:videoId" element={<Watch />} />
            <Route path="upload" element={<UploadPage />} />
            <Route path="channel" element={<Channel />} />
            <Route path="subscriptions" element={<Subscriptions />} />
            <Route path="trending" element={<Trending />} />
            <Route path="library" element={<Library />} />
            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}
