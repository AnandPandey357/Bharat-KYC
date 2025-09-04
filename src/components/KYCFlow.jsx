import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useKYC } from '../context/KYCContext'
import { Play, Shield, Globe, Camera, CheckCircle, Award, Clock, Users, ArrowRight } from 'lucide-react'
import VoiceGuidance from './VoiceGuidance'
import OfflineIndicator from './OfflineIndicator'

const KYCFlow = () => {
  const navigate = useNavigate()
  const { state, actions } = useKYC()

  useEffect(() => {
    // Reset KYC state when starting fresh
    actions.resetKYC()
  }, [])

  const handleStartKYC = () => {
    actions.nextStep()
    navigate('/language')
  }

  const features = [
    {
      icon: <Globe className="icon-large" />,
      title: "बहुभाषी सहायता",
      titleEn: "Multi-Language Support",
      description: "हिंदी + 8 क्षेत्रीय भाषाओं में आवाज मार्गदर्शन"
    },
    {
      icon: <Camera className="icon-large" />,
      title: "स्मार्ट दस्तावेज़ कैप्चर",
      titleEn: "Smart Document Capture", 
      description: "सही तस्वीर के लिए वास्तविक समय मार्गदर्शन"
    },
    {
      icon: <Shield className="icon-large" />,
      title: "सुरक्षित और निजी",
      titleEn: "Secure & Private",
      description: "ऑन-डिवाइस प्रोसेसिंग से आपका डेटा सुरक्षित रहता है"
    },
    {
      icon: <CheckCircle className="icon-large" />,
      title: "ऑफलाइन क्षमता",
      titleEn: "Offline Capable",
      description: "इंटरनेट कनेक्शन के बिना भी KYC पूरा करें"
    }
  ]

  const stats = [
    { icon: <Users size={24} />, value: "10 लाख+", label: "सत्यापित उपयोगकर्ता" },
    { icon: <Clock size={24} />, value: "3-5 मिनट", label: "औसत समय" },
    { icon: <Award size={24} />, value: "99.9%", label: "सफलता दर" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-50 to-orange-100 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-32 w-96 h-96 bg-gradient-to-br from-orange-300/20 to-pink-300/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute -bottom-40 -left-32 w-96 h-96 bg-gradient-to-tr from-blue-300/20 to-green-300/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-yellow-300/10 to-red-300/10 rounded-full blur-2xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
      </div>
      
      <OfflineIndicator />
      
      
      
      <div className="container mx-auto px-4 py-12 max-w-6xl mobile-safe relative z-10">
        <VoiceGuidance 
          text="KYC ऐप भारत में आपका स्वागत है। डिजिटल ऑनबोर्डिंग शुरू करने के लिए शुरू करें बटन दबाएं।"
          language={state.selectedLanguage?.code || 'hi'}
        />
        
        {/* Enhanced Main Title Section */}
        <div className="text-center mb-12 md:mb-16">
          <div className="mb-8">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 relative">
              <span className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent animate-pulse">
                KYC
              </span>
              <span className="mx-4 text-gray-300">•</span>
              <span className="bg-gradient-to-r from-green-500 via-blue-500 to-purple-500 bg-clip-text text-transparent animate-pulse" style={{ animationDelay: '0.5s' }}>
                ऐप
              </span>
              <span className="mx-4 text-gray-300">•</span>
              <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 bg-clip-text text-transparent animate-pulse" style={{ animationDelay: '1s' }}>
                भारत
              </span>
            </h1>
            <div className="relative">
              <h2 className="text-2xl md:text-3xl text-gray-700 mb-4 font-semibold">
                <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Know Your Customer
                </span>
                <span className="mx-2">-</span>
                <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                  Digital Onboarding
                </span>
              </h2>
              <div className="absolute -top-2 -right-4 text-2xl animate-bounce">✨</div>
              <div className="absolute -bottom-2 -left-4 text-2xl animate-bounce" style={{ animationDelay: '0.5s' }}>🚀</div>
            </div>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed bg-white/80 backdrop-blur-sm rounded-xl p-4 shadow-lg">
              <span className="font-semibold text-orange-600">🌟 ग्रामीण भारत के लिए</span> डिजिटल ऑनबोर्डिंग समाधान
              <br />
              <span className="text-blue-600 font-medium">Digital solution for rural India with offline capabilities</span>
            </p>
          </div>

          {/* Enhanced Progress indicator */}
          <div className="max-w-md mx-auto mb-10">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
              <div className="relative bg-gray-200 rounded-full h-4 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 h-4 rounded-full transition-all duration-1000 ease-out relative"
                  style={{ width: `${state.progress}%` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/30 to-transparent"></div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
              </div>
              <div className="flex justify-between items-center mt-3">
                <span className="text-sm font-medium text-gray-600">Progress</span>
                <span className="text-lg font-bold bg-gradient-to-r from-orange-500 to-purple-500 bg-clip-text text-transparent">
                  {state.progress}%
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Government Notice */}
        <div className="relative mb-12">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-200/50 to-orange-200/50 rounded-3xl blur-xl"></div>
          <div className="relative bg-gradient-to-br from-white via-blue-50 to-orange-50 rounded-3xl border-l-8 border-gradient-to-b from-orange-500 to-green-500 shadow-2xl overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-300/20 to-orange-300/20 rounded-full -translate-y-16 translate-x-16"></div>
            <div className="p-8 relative">
              <div className="flex items-start gap-6">
                <div className="bg-gradient-to-br from-orange-500 to-red-500 text-white p-4 rounded-2xl shadow-lg flex-shrink-0 transform hover:scale-110 transition-transform duration-300">
                  <Shield size={32} />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3">
                    <span className="text-3xl animate-bounce">📢</span>
                    <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                      सरकारी सूचना / Government Notice
                    </span>
                    <span className="text-3xl animate-bounce" style={{ animationDelay: '0.5s' }}>🏛️</span>
                  </h3>
                  <div className="space-y-3">
                    <p className="text-lg text-gray-700 leading-relaxed font-medium">
                      <span className="bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent font-bold">
                        🛡️ यह आधिकारिक भारत सरकार का KYC पोर्टल है।
                      </span>
                      <br />
                      <span className="text-green-700">
                        आपकी व्यक्तिगत जानकारी पूर्णतः सुरक्षित है। 🔒
                      </span>
                    </p>
                    <p className="text-base italic text-blue-600 bg-blue-50 rounded-lg p-3 border-l-4 border-blue-400">
                      <span className="font-semibold">🇮🇳 This is an official Government of India KYC portal.</span>
                      <br />
                      Your personal information is completely secure with 256-bit encryption.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {stats.map((stat, index) => (
            <div key={index} className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
              <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/50 hover:shadow-2xl hover:scale-105 transition-all duration-300 overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-orange-300/30 to-pink-300/30 rounded-full -translate-y-12 translate-x-12"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-blue-300/30 to-green-300/30 rounded-full translate-y-8 -translate-x-8"></div>
                <div className="relative text-center">
                  <div className="bg-gradient-to-br from-orange-500 to-pink-500 text-white w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300">
                    {stat.icon}
                  </div>
                  <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm font-medium text-gray-600">
                    {stat.label}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div key={index} className="group relative">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 via-pink-400/20 to-orange-400/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
              <div className="relative bg-gradient-to-br from-white via-blue-50/50 to-purple-50/50 rounded-3xl p-8 shadow-xl border border-white/70 hover:shadow-2xl hover:scale-105 transition-all duration-500 overflow-hidden">
                {/* Decorative elements */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-yellow-300/20 to-orange-300/20 rounded-full -translate-y-10 translate-x-10"></div>
                <div className="absolute bottom-0 left-0 w-12 h-12 bg-gradient-to-tr from-blue-300/20 to-green-300/20 rounded-full translate-y-6 -translate-x-6"></div>
                
                <div className="relative text-center">
                  <div className="bg-gradient-to-br from-orange-500 via-pink-500 to-purple-500 text-white w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                      {feature.title}
                    </span>
                  </h3>
                  <h4 className="text-sm font-semibold text-orange-600 mb-4 uppercase tracking-wide">
                    {feature.titleEn}
                  </h4>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Start Button */}
        <div className="text-center">
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-400 via-pink-400 to-purple-400 rounded-3xl blur-2xl opacity-50 animate-pulse"></div>
            <button 
              className="relative bg-gradient-to-r from-orange-500 via-pink-500 to-purple-500 hover:from-orange-600 hover:via-pink-600 hover:to-purple-600 text-white text-2xl font-bold py-8 px-12 rounded-3xl shadow-2xl transform hover:scale-110 hover:rotate-1 transition-all duration-500 w-full max-w-lg mx-auto group overflow-hidden"
              onClick={handleStartKYC}
            >
              {/* Button decorative elements */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="absolute top-2 right-2 text-yellow-300 animate-bounce">✨</div>
              <div className="absolute bottom-2 left-2 text-yellow-300 animate-bounce" style={{ animationDelay: '0.5s' }}>🎯</div>
              
              <div className="relative flex items-center justify-center gap-4">
                <Play size={36} className="group-hover:scale-125 transition-transform duration-300 text-yellow-300" />
                <div>
                  <div className="font-bold text-xl">KYC प्रक्रिया शुरू करें</div>
                  <div className="text-lg opacity-90 font-medium">Start KYC Process</div>
                </div>
                <div className="bg-white/20 rounded-full p-2 group-hover:rotate-90 transition-transform duration-500">
                  <ArrowRight size={24} />
                </div>
              </div>
            </button>
          </div>
          
          <div className="max-w-3xl mx-auto">
            <div className="bg-gradient-to-r from-green-50 via-blue-50 to-purple-50 rounded-2xl p-8 shadow-lg border border-white/50">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="flex items-center justify-center gap-3">
                  <span className="text-3xl animate-pulse">⚡</span>
                  <div>
                    <div className="font-bold text-orange-600">3-5 मिनट</div>
                    <div className="text-sm text-gray-600">केवल</div>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-3xl animate-pulse" style={{ animationDelay: '0.5s' }}>🔒</span>
                  <div>
                    <div className="font-bold text-blue-600">100% सुरक्षित</div>
                    <div className="text-sm text-gray-600">एन्क्रिप्टेड</div>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-3">
                  <span className="text-3xl animate-pulse" style={{ animationDelay: '1s' }}>📱</span>
                  <div>
                    <div className="font-bold text-purple-600">मोबाइल फ्रेंडली</div>
                    <div className="text-sm text-gray-600">डिज़ाइन</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default KYCFlow
