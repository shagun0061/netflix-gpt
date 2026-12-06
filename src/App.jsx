import { Route, Routes } from 'react-router'
import './App.css'
import HomePage from './Pages/HomePage'
import SignInPage from './Pages/SignInPage'
import SignUpPage from './Pages/SignUpPage'

function App() {

  return (
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/signin' element={<SignInPage />} />
        <Route path='/signup' element={<SignUpPage />} />
        <Route path='*' element={<>404</>}/>
      </Routes>
  )
}

export default App
