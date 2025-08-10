import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Proposal from './components/ui/proposal'
import ExecutiveSummary from './pages/executiveSummary';
import Navbar  from './components/Navbar';
import HomePage from './pages/HomePage';
import Services from './pages/services'
import Samples from './pages/samples';
import Contact  from './pages/contact';
export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path='/Contact' element={<Contact/>} />
        <Route path='/Samples' element={<Samples/>} />
        <Route path='/services' element={<Services/>}  />   
        <Route path='/' element={<HomePage/>}/>
        <Route path="/Executive-Summary" element={<ExecutiveSummary/>}/>
        <Route path="/Proposal"element={<Proposal />} />
      </Routes>
    </Router>
  )
}
 