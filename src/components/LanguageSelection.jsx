import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useKYC } from '../context/KYCContext'
import { ArrowLeft, ArrowRight, Volume2 } from 'lucide-react'
import VoiceGuidance from './VoiceGuidance'
import OfflineIndicator from './OfflineIndicator'

const LanguageSelection = () => {
  const navigate = useNavigate()
  const { state, actions } = useKYC()
  const [selectedLang, setSelectedLang] = useState(state.selectedLanguage)

  const languages = [
    { code: 'hi', name: '🇮🇳 हिंदी', native: 'Hindi', flag: '🇮🇳' },
    { code: 'en', name: '🇬🇧 English', native: 'English', flag: '🇬🇧' },
    { code: 'bn', name: '🇧🇩 বাংলা', native: 'Bengali', flag: '🇧🇩' },
    { code: 'te', name: '🇮🇳 తెలుగు', native: 'Telugu', flag: '🇮🇳' },
    { code: 'mr', name: '🇮🇳 मराठी', native: 'Marathi', flag: '🇮🇳' },
    { code: 'ta', name: '🇮🇳 தமிழ்', native: 'Tamil', flag: '🇮🇳' },
    { code: 'gu', name: '🇮🇳 ગુજરાતી', native: 'Gujarati', flag: '🇮🇳' },
    { code: 'kn', name: '🇮🇳 ಕನ್ನಡ', native: 'Kannada', flag: '🇮🇳' },
    { code: 'ml', name: '🇮🇳 മലയാളം', native: 'Malayalam', flag: '🇮🇳' }
  ]

  const handleLanguageSelect = (language) => {
    setSelectedLang(language)
    actions.setLanguage(language)
    
    // Simulate voice feedback
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(
        `Language selected: ${language.native}`
      )
      utterance.lang = language.code === 'en' ? 'en-US' : 'hi-IN'
      speechSynthesis.speak(utterance)
    }
  }

  const handleNext = () => {
    if (!selectedLang) {
      actions.setError('language', 'Please select a language to continue')
      return
    }
    
    actions.nextStep()
    navigate('/document-type')
  }

  const handleBack = () => {
    actions.prevStep()
    navigate('/')
  }

  const playVoiceGuidance = () => {
    if ('speechSynthesis' in window) {
      const text = selectedLang?.code === 'hi' 
        ? 'कृपया अपनी भाषा चुनें। आप जिस भाषा में सहायता चाहते हैं उसे चुनें।'
        : 'Please select your preferred language. Choose the language you want assistance in.'
      
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = selectedLang?.code === 'hi' ? 'hi-IN' : 'en-US'
      speechSynthesis.speak(utterance)
    }
  }

  useEffect(() => {
    // Auto-play voice guidance when component mounts
    setTimeout(playVoiceGuidance, 1000)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-50 to-orange-100 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-96 h-96 bg-gradient-to-br from-blue-300/20 to-green-300/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute -bottom-40 -left-32 w-96 h-96 bg-gradient-to-tr from-purple-300/20 to-pink-300/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
      </div>

      <OfflineIndicator />
      
      <div className="container mx-auto px-3 sm:px-4 py-3 sm:py-6 max-w-6xl mobile-safe relative z-10">
        <div className="hidden sm:block">
          <VoiceGuidance 
            text={selectedLang?.code === 'hi' 
              ? 'कृपया अपनी भाषा चुनें। आप जिस भाषा में सहायता चाहते हैं उसे चुनें।'
              : 'Please select your preferred language. Choose the language you want assistance in.'
            }
            language={selectedLang?.code || 'hi'}
          />
        </div>

        {/* Header Section */}
        <div className="text-center mb-6 sm:mb-8 px-4">
          <div className="mb-4 sm:mb-6">
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent">
                {selectedLang?.code === 'hi' ? 'भाषा चुनें' : 'Select Language'}
              </span>
            </h1>
            <h2 className="text-base sm:text-lg lg:text-xl text-gray-600 mb-1 sm:mb-2 font-medium">
              {selectedLang?.code === 'hi' ? 'Choose Language' : 'भाषा चुनें'}
            </h2>
            <p className="text-sm sm:text-base text-gray-500 max-w-sm sm:max-w-xl mx-auto leading-relaxed">
              {selectedLang?.code === 'hi' 
                ? 'अपनी पसंदीदा भाषा चुनें जिसमें आप सहायता चाहते हैं'
                : 'Choose your preferred language for guidance'
              }
            </p>
          </div>
          
          {/* Voice guidance button - desktop only */}
          <div className="hidden sm:block">
            <button 
              className="btn-gov-outline inline-flex items-center justify-center gap-2 px-4 py-2 text-sm"
              onClick={playVoiceGuidance}
            >
              <Volume2 size={16} />
              {selectedLang?.code === 'hi' ? 'फिर से सुनें' : 'Listen Again'}
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mb-6 px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-gray-200">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden mb-2">
                <div 
                  className="h-full bg-gradient-to-r from-orange-500 to-green-600 rounded-full transition-all duration-300"
                  style={{ width: `${state.progress}%` }}
                />
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs sm:text-sm font-medium text-gray-600">
                  🏛️ {selectedLang?.code === 'hi' ? 'चरण 1: भाषा चयन' : 'Step 1: Language Selection'}
                </span>
                <span className="text-xs sm:text-sm font-bold text-purple-600">
                  {selectedLang?.code === 'hi' ? '5 में से 1' : 'Step 1 of 5'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Language Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6 mb-8 px-2">
          {languages.map((language) => (
            <div
              key={language.code}
              className={`group relative cursor-pointer transform transition-all duration-300 ${
                selectedLang?.code === language.code ? 'scale-105' : 'hover:scale-102 active:scale-95'
              }`}
              onClick={() => handleLanguageSelect(language)}
            >
              {/* Main card */}
              <div className={`relative bg-white rounded-2xl p-4 sm:p-5 lg:p-6 shadow-lg border-2 transition-all duration-300 min-h-[120px] sm:min-h-[130px] ${
                selectedLang?.code === language.code 
                  ? 'border-orange-500 bg-orange-50 shadow-xl' 
                  : 'border-gray-200 hover:border-gray-300 hover:shadow-xl'
              }`}>
                
                {/* Selected indicator */}
                {selectedLang?.code === language.code && (
                  <div className="absolute -top-2 -right-2 bg-green-500 text-white p-1.5 rounded-full shadow-lg animate-pulse">
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  </div>
                )}

                <div className="flex flex-col items-center justify-center h-full text-center">
                  {/* Flag and language name */}
                  <div className="text-2xl sm:text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">
                    {language.flag}
                  </div>
                  
                  {/* Language name */}
                  <h3 className="text-sm sm:text-base lg:text-lg font-bold text-gray-800 mb-1 leading-tight">
                    {language.name}
                  </h3>
                  
                  {/* Native name */}
                  <p className="text-xs sm:text-sm text-gray-600 leading-tight">
                    {language.native}
                  </p>
                  
                  {/* Click indicator */}
                  <div className="mt-2 text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {selectedLang?.code === 'hi' ? 'चुनने के लिए क्लिक करें' : 'Tap to select'}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Error Message */}
        {state.errors.language && (
          <div className="max-w-md mx-auto mb-6">
            <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="bg-red-500 text-white p-2 rounded-full">
                  <Volume2 size={16} />
                </div>
                <p className="text-red-700 font-medium">
                  {state.errors.language}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="text-center px-4 mt-6">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-md mx-auto">
            <button 
              className="btn-gov-outline flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-3 touch-target text-sm sm:text-base"
              onClick={handleBack}
            >
              <ArrowLeft size={16} className="sm:w-5 sm:h-5" />
              <span>{selectedLang?.code === 'hi' ? 'वापस' : 'Back'}</span>
            </button>
            
            <button 
              className={`btn-gov flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-3 touch-target text-sm sm:text-base ${
                !selectedLang ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'
              }`}
              onClick={handleNext}
              disabled={!selectedLang}
            >
              <span>{selectedLang?.code === 'hi' ? 'आगे बढ़ें' : 'Continue'}</span>
              <ArrowRight size={16} className="sm:w-5 sm:h-5" />
            </button>
          </div>
          
          {!selectedLang && (
            <p className="text-center text-gray-500 text-sm mt-4">
              {selectedLang?.code === 'hi' ? 'कृपया पहले एक भाषा चुनें' : 'Please select a language first'}
            </p>
          )}
        </div>

        {/* Mobile Voice Guidance Button */}
        <div className="sm:hidden fixed bottom-4 right-4 z-50">
          <button
            onClick={playVoiceGuidance}
            className="bg-gradient-to-r from-orange-500 to-green-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transform active:scale-95 transition-all duration-200"
          >
            <Volume2 size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default LanguageSelection
