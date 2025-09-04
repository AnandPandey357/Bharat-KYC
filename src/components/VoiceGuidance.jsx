import React, { useState, useEffect } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { useKYC } from '../context/KYCContext'

const VoiceGuidance = () => {
  const { state, actions } = useKYC()
  const [isPlaying, setIsPlaying] = useState(false)

  const toggleVoiceGuidance = () => {
    actions.toggleVoiceGuidance()
    
    if (!state.isVoiceGuidanceActive) {
      // Start voice guidance
      setIsPlaying(true)
      provideContextualGuidance()
    } else {
      // Stop voice guidance
      setIsPlaying(false)
      if ('speechSynthesis' in window) {
        speechSynthesis.cancel()
      }
    }
  }

  const provideContextualGuidance = () => {
    if (!('speechSynthesis' in window)) return;

    const isHindi = state.selectedLanguage?.code === 'hi'
    let guidanceText = ''

    // Provide guidance based on current step
    switch (state.currentStep) {
      case 0:
        guidanceText = isHindi 
          ? 'KYC ऐप में आपका स्वागत है। यह एक सरल 5-चरणीय प्रक्रिया है जो 3-5 मिनट में पूरी होगी।'
          : 'Welcome to KYC App. This is a simple 5-step process that will take 3-5 minutes to complete.'
        break
      case 1:
        guidanceText = isHindi 
          ? 'कृपया अपनी पसंदीदा भाषा चुनें। यह भाषा आपको पूरी प्रक्रिया में सहायता प्रदान करेगी।'
          : 'Please select your preferred language. This language will guide you throughout the process.'
        break
      case 2:
        guidanceText = isHindi 
          ? 'अपना दस्तावेज़ प्रकार चुनें। आधार कार्ड, पैन कार्ड, ड्राइविंग लाइसेंस या वोटर आईडी में से चुनें।'
          : 'Select your document type. Choose from Aadhaar Card, PAN Card, Driving License, or Voter ID.'
        break
      case 3:
        guidanceText = isHindi 
          ? 'अपने दस्तावेज़ की तस्वीर लें। दस्तावेज़ को फ्रेम के अंदर रखें और सुनिश्चित करें कि यह साफ दिखाई दे।'
          : 'Take a photo of your document. Keep the document inside the frame and ensure it is clearly visible.'
        break
      case 4:
        guidanceText = isHindi 
          ? 'चेहरे का सत्यापन करें। कैमरे के सामने अपना चेहरा रखें और निर्देशों का पालन करें।'
          : 'Verify your face. Position your face in front of the camera and follow the instructions.'
        break
      case 5:
        guidanceText = isHindi 
          ? 'अपनी जानकारी की समीक्षा करें और जमा करें। सभी विवरण सही हैं तो जमा करें बटन दबाएं।'
          : 'Review your information and submit. If all details are correct, press the submit button.'
        break
      default:
        guidanceText = isHindi 
          ? 'KYC प्रक्रिया में आपकी सहायता के लिए यहां हूं।'
          : 'I am here to help you with the KYC process.'
    }

    const utterance = new SpeechSynthesisUtterance(guidanceText)
    utterance.lang = isHindi ? 'hi-IN' : 'en-US'
    utterance.rate = 0.9
    utterance.pitch = 1
    
    utterance.onstart = () => setIsPlaying(true)
    utterance.onend = () => setIsPlaying(false)
    utterance.onerror = () => setIsPlaying(false)

    speechSynthesis.speak(utterance)
  }

  const handleClick = (e) => {
    e.preventDefault()
    e.stopPropagation()
    toggleVoiceGuidance()
  }

  return (
    <button 
      className={`voice-guidance ${isPlaying ? 'active' : ''}`}
      onClick={handleClick}
      title={state.isVoiceGuidanceActive 
        ? (state.selectedLanguage?.code === 'hi' ? 'आवाज बंद करें' : 'Turn off voice') 
        : (state.selectedLanguage?.code === 'hi' ? 'आवाज चालू करें' : 'Turn on voice')
      }
      aria-label="Voice guidance toggle"
    >
      {state.isVoiceGuidanceActive ? (
        <VolumeX size={24} />
      ) : (
        <Volume2 size={24} />
      )}
    </button>
  )
}

export default VoiceGuidance
