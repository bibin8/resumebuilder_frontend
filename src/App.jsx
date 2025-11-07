import {Route,Routes} from 'react-router-dom'
import './App.css'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import LandingPage from './pages/LandingPage.jsx'
import PageNotFound from './pages/PageNotFound.jsx'
import ResumeGenerator from './pages/ResumeGenerator.jsx'
import History from './pages/History.jsx'
import Form from './pages/Form.jsx'


function App() {
return (
<>
<Header/>
<Routes>
{/* http://localhost:5173/ */}
<Route path='/' element={<LandingPage/>}/>
<Route path='/resumegenerator' element={<ResumeGenerator/>}/>
<Route path='/form' element={<Form />}/>
<Route path='/history' element={<History/>}/>
<Route path='*' element={<PageNotFound/>}/>
</Routes>
<Footer/>
</>
)
}
export default App