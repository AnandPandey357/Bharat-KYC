import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import KYCFlow from './components/KYCFlow'
import LanguageSelection from './components/LanguageSelection'
import DocumentType from './components/DocumentType'
import DocumentCapture from './components/DocumentCapture'
import FaceVerification from './components/FaceVerification'
import SubmitReview from './components/SubmitReview'
import { KYCProvider } from './context/KYCContext'
import './App.css'

function App() {
  return (
    <KYCProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<KYCFlow />} />
            <Route path="/language" element={<LanguageSelection />} />
            <Route path="/document-type" element={<DocumentType />} />
            <Route path="/document-capture" element={<DocumentCapture />} />
            <Route path="/face-verification" element={<FaceVerification />} />
            <Route path="/submit" element={<SubmitReview />} />
          </Routes>
        </div>
      </Router>
    </KYCProvider>
  )
}

export default App
