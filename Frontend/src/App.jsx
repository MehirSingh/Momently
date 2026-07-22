import React from 'react'
import { BrowserRouter as Router, Routes ,Route } from 'react-router-dom'
import CreatePost from './pages/createpost'
import Feed from './pages/feed'

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/Create-post' element={<CreatePost />} />
        <Route path="/feed" element={<Feed />} />
      </Routes>
    </Router>
  )
}

export default App