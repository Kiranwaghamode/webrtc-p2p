import './App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Sender from './components/sender'
import Receiver from './components/receiver'

function App() {

  return (
  <>
    <Router>
      <Routes>
        <Route path="/sender" element={<Sender/>} />
        <Route path="/receiver" element={<Receiver/>} />
      </Routes>
    </Router>
  </>
  )
}

export default App
