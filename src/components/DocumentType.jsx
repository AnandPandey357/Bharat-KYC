import React, { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useKYC } from '../context/KYCContext'
import { ArrowLeft, ArrowRight, CreditCard, FileText, Car, Volume2, CheckCircle, Info, Clock, Shield } from 'lucide-react'
import VoiceGuidance from './VoiceGuidance'
import OfflineIndicator from './OfflineIndicator'

const DocumentType = () => {
  const navigate = useNavigate()
  const { state, actions } = useKYC()
  const isHindi = state.selectedLanguage?.code === 'hi'
  const [selectedDoc, setSelectedDoc] = useState(null)

  const documentTypes = useMemo(() => [
    {
      id: 'aadhaar',
      name: isHindi ? 'आधार कार्ड' : 'Aadhaar Card',
      icon: <CreditCard className="w-8 h-8 text-white" />,
      description: isHindi ? 'पहचान और पते का प्रमाण' : 'Identity & Address Proof',
      emoji: '🆔',
      color: 'from-blue-500 to-blue-700',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-500',
      details: {
        hindi: {
          fullName: 'भारतीय विशिष्ट पहचान प्राधिकरण',
          requirements: ['12 अंकों की आधार संख्या', 'स्पष्ट तस्वीर', 'सभी कोने दिखाई दें'],
          timeNeeded: '2-3 मिनट',
          acceptance: '99.5% स्वीकृति दर'
        },
        english: {
          fullName: 'Unique Identification Authority of India',
          requirements: ['12-digit Aadhaar number', 'Clear photo', 'All corners visible'],
          timeNeeded: '2-3 minutes',
          acceptance: '99.5% acceptance rate'
        }
      }
    },
    {
      id: 'pan',
      name: isHindi ? 'पैन कार्ड' : 'PAN Card',
      icon: <FileText className="w-8 h-8 text-white" />,
      description: isHindi ? 'स्थायी खाता संख्या' : 'Permanent Account Number',
      emoji: '�',
      color: 'from-green-500 to-green-700',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-500',
      details: {
        hindi: {
          fullName: 'आयकर विभाग, भारत सरकार',
          requirements: ['10 अक्षरों का PAN नंबर', 'स्पष्ट तस्वीर', 'हस्ताक्षर दिखाई दे'],
          timeNeeded: '2-3 मिनट',
          acceptance: '98.8% स्वीकृति दर'
        },
        english: {
          fullName: 'Income Tax Department, Government of India',
          requirements: ['10-character PAN number', 'Clear photo', 'Signature visible'],
          timeNeeded: '2-3 minutes',
          acceptance: '98.8% acceptance rate'
        }
      }
    },
    {
      id: 'driving_license',
      name: isHindi ? 'ड्राइविंग लाइसेंस' : 'Driving License',
      icon: <Car className="w-8 h-8 text-white" />,
      description: isHindi ? 'ड्राइविंग का प्रमाण पत्र' : 'Driving Authorization',
      emoji: '🚗',
      color: 'from-orange-500 to-orange-700',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-500',
      details: {
        hindi: {
          fullName: 'परिवहन विभाग, राज्य सरकार',
          requirements: ['लाइसेंस संख्या', 'वैधता तिथि', 'फोटो स्पष्ट हो'],
          timeNeeded: '3-4 मिनट',
          acceptance: '97.2% स्वीकृति दर'
        },
        english: {
          fullName: 'Transport Department, State Government',
          requirements: ['License number', 'Validity date', 'Clear photo'],
          timeNeeded: '3-4 minutes',
          acceptance: '97.2% acceptance rate'
        }
      }
    },
    {
      id: 'voter_id',
      name: isHindi ? 'वोटर आईडी' : 'Voter ID',
      icon: <FileText className="w-8 h-8 text-white" />,
      description: isHindi ? 'मतदाता पहचान पत्र' : 'Voter Identity Card',
      emoji: '🗳️',
      color: 'from-purple-500 to-purple-700',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-500',
      details: {
        hindi: {
          fullName: 'भारतीय निर्वाचन आयोग',
          requirements: ['मतदाता संख्या', 'स्पष्ट तस्वीर', 'पता दिखाई दे'],
          timeNeeded: '2-3 मिनट',
          acceptance: '96.8% स्वीकृति दर'
        },
        english: {
          fullName: 'Election Commission of India',
          requirements: ['Voter number', 'Clear photo', 'Address visible'],
          timeNeeded: '2-3 minutes',
          acceptance: '96.8% acceptance rate'
        }
      }
    }
  ], [isHindi])

  const handleDocumentSelect = (docType) => {
    setSelectedDoc(docType)
    actions.setDocumentType(docType)
    
    // Voice feedback
    if ('speechSynthesis' in window) {
      const text = isHindi 
        ? `${docType.name} चुना गया। अब दस्तावेज़ की जानकारी भरें।`
        : `${docType.name} selected. Now fill document information.`
      
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = isHindi ? 'hi-IN' : 'en-US'
      speechSynthesis.speak(utterance)
    }
    
    // Direct navigation to document capture
    actions.nextStep()
    navigate('/document-capture')
  }

  const handleBack = () => {
    actions.prevStep()
    navigate('/language')
  }

  const playVoiceGuidance = () => {
    if ('speechSynthesis' in window) {
      const text = isHindi 
        ? 'कृपया अपना दस्तावेज़ प्रकार चुनें। आप जिस दस्तावेज़ की तस्वीर लेना चाहते हैं उसे चुनें।'
        : 'Please select your document type. Choose the document you want to capture.'
      
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = isHindi ? 'hi-IN' : 'en-US'
      speechSynthesis.speak(utterance)
    }
  }

  useEffect(() => {
    setTimeout(playVoiceGuidance, 1000)
  }, [])

  // Sync selected document from state when documentTypes are available
  useEffect(() => {
    if (state.selectedDocumentType && documentTypes.length > 0) {
      const matchingDoc = documentTypes.find(doc => doc.id === state.selectedDocumentType.id)
      if (matchingDoc) {
        setSelectedDoc(matchingDoc)
      }
    }
  }, [state.selectedDocumentType, documentTypes])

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
            text={isHindi 
              ? 'कृपया अपना दस्तावेज़ प्रकार चुनें। आप जिस दस्तावेज़ की तस्वीर लेना चाहते हैं उसे चुनें।'
              : 'Please select your document type. Choose the document you want to capture.'
            }
            language={state.selectedLanguage?.code || 'hi'}
          />
        </div>

        {/* Header Section */}
        <div className="text-center mb-6 sm:mb-8 px-4">
          <div className="mb-4 sm:mb-6">
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3">
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-green-600 bg-clip-text text-transparent">
                {isHindi ? 'दस्तावेज़ चुनें' : 'Select Document'}
              </span>
            </h1>
            <h2 className="text-base sm:text-lg lg:text-xl text-gray-600 mb-1 sm:mb-2 font-medium">
              {isHindi ? 'Choose Document' : 'दस्तावेज़ चुनें'}
            </h2>
            <p className="text-sm sm:text-base text-gray-500 max-w-sm sm:max-w-xl mx-auto leading-relaxed">
              {isHindi 
                ? 'वह दस्तावेज़ चुनें जिसकी आप तस्वीर लेना चाहते हैं'
                : 'Choose the document you want to capture'
              }
            </p>
          </div>
          
          <button 
            className="btn-gov-outline inline-flex items-center gap-2 mb-6"
            onClick={playVoiceGuidance}
          >
            <Volume2 size={20} />
            {isHindi ? 'फिर से सुनें' : 'Listen Again'}
          </button>

          {/* Progress Bar */}
          <div className="max-w-md mx-auto mb-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
              <div className="relative bg-gray-200 rounded-full h-3 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-blue-500 via-purple-500 to-green-500 h-3 rounded-full transition-all duration-1000 ease-out"
                  style={{ width: `${state.progress}%` }}
                />
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-xs sm:text-sm font-medium text-gray-600">
                  🏛️ {isHindi ? 'चरण 2: दस्तावेज़ चयन' : 'Step 2: Document Selection'}
                </span>
                <span className="text-xs sm:text-sm font-bold text-purple-600">
                  {isHindi ? '5 में से 2' : 'Step 2 of 5'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Document Cards Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-8 px-2">
          {documentTypes.map((docType) => (
            <div
              key={docType.id}
              className={`group relative cursor-pointer transform transition-all duration-300 ${
                selectedDoc?.id === docType.id ? 'scale-105' : 'hover:scale-102 active:scale-95'
              }`}
              onClick={() => handleDocumentSelect(docType)}
            >
              {/* Main card */}
              <div className={`relative bg-white rounded-2xl p-3 sm:p-4 lg:p-6 shadow-lg border-2 transition-all duration-300 min-h-[160px] sm:min-h-[180px] lg:min-h-[220px] ${
                selectedDoc?.id === docType.id 
                  ? `${docType.borderColor} ${docType.bgColor} shadow-xl` 
                  : 'border-gray-200 hover:border-gray-300 hover:shadow-xl'
              }`}>
                
                {/* Selected indicator */}
                {selectedDoc?.id === docType.id && (
                  <div className="absolute -top-2 -right-2 bg-green-500 text-white p-1.5 rounded-full shadow-lg animate-pulse">
                    <CheckCircle size={14} className="sm:w-4 sm:h-4" />
                  </div>
                )}

                <div className="flex flex-col items-center justify-center h-full text-center">
                  {/* Icon container */}
                  <div className={`bg-gradient-to-br ${docType.color} w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl flex items-center justify-center mb-2 sm:mb-3 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <div className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 text-white">
                      {docType.icon}
                    </div>
                  </div>
                  
                  {/* Document name */}
                  <h3 className="text-sm sm:text-base lg:text-lg font-bold text-gray-800 mb-1 leading-tight">
                    {docType.name}
                  </h3>
                  
                  {/* Description - hidden on mobile for cleaner look */}
                  <p className="hidden sm:block text-xs lg:text-sm text-gray-600 mb-2 leading-tight">
                    {docType.description}
                  </p>
                  
                  {/* Stats - simplified for mobile */}
                  <div className="w-full mt-auto">
                    <div className="flex flex-col gap-1">
                      <div className="bg-blue-50 rounded-lg p-1.5 sm:p-2">
                        <div className="flex items-center justify-center gap-1 text-blue-600">
                          <Clock size={10} className="sm:w-3 sm:h-3" />
                          <span className="font-medium text-xs">
                            {isHindi ? 
                              (docType.details.hindi.timeNeeded.split(' ')[0] + ' मिनट') : 
                              (docType.details.english.timeNeeded.split(' ')[0] + ' min')
                            }
                          </span>
                        </div>
                      </div>
                      <div className="bg-green-50 rounded-lg p-1.5 sm:p-2">
                        <div className="flex items-center justify-center gap-1 text-green-600">
                          <Shield size={10} className="sm:w-3 sm:h-3" />
                          <span className="font-medium text-xs">
                            {isHindi ? 
                              (docType.details.hindi.acceptance.split('%')[0] + '%') : 
                              (docType.details.english.acceptance.split('%')[0] + '%')
                            }
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Error Message */}
        {state.errors.documentType && (
          <div className="max-w-md mx-auto mb-6">
            <div className="bg-red-50 border-l-4 border-red-500 rounded-lg p-4">
              <div className="flex items-center gap-3">
                <div className="bg-red-500 text-white p-2 rounded-full">
                  <Info size={16} />
                </div>
                <p className="text-red-700 font-medium">
                  {state.errors.documentType}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Help Text */}
        <div className="text-center mb-6">
          <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-xl p-3 sm:p-4 max-w-md mx-auto border border-blue-200">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Info size={16} className="text-blue-500" />
              <h3 className="text-sm sm:text-base font-bold text-gray-800">
                {isHindi ? 'जानकारी' : 'Information'}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              {isHindi 
                ? 'दस्तावेज़ चुनने के बाद सीधे जानकारी भरें।'
                : 'After selecting, fill information directly.'
              }
            </p>
          </div>
        </div>

        {/* Navigation - Back Button Only */}
        <div className="text-center px-4 mt-6">
          <button 
            className="btn-gov-outline inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 touch-target text-sm sm:text-base min-w-[120px]"
            onClick={handleBack}
          >
            <ArrowLeft size={16} className="sm:w-5 sm:h-5" />
            <span>{isHindi ? 'वापस' : 'Back'}</span>
          </button>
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

export default DocumentType
