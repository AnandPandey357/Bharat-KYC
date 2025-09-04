import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useKYC } from '../context/KYCContext'
import { ArrowLeft, ArrowRight, Camera, RotateCcw, Check, Volume2, Eye, Shield } from 'lucide-react'
import VoiceGuidance from './VoiceGuidance'
import OfflineIndicator from './OfflineIndicator'

const FaceVerification = () => {
  const navigate = useNavigate()
  const { state, actions } = useKYC()
  const [capturedSelfie, setCapturedSelfie] = useState(state.faceVerificationData)
  const [verificationStep, setVerificationStep] = useState('capture') // capture, liveness, complete
  const [livenessChecks, setLivenessChecks] = useState({
    faceDetected: false,
    eyesBlink: false,
    headMovement: false,
    lighting: false
  })
  const [cameraStream, setCameraStream] = useState(null)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  
  const isHindi = state.selectedLanguage?.code === 'hi'

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { 
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 480 }
        }
      })
      setCameraStream(stream)
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
    } catch (error) {
      console.error('Error accessing camera:', error)
    }
  }

  const stopCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach(track => track.stop())
      setCameraStream(null)
    }
  }

  const simulateFaceDetection = () => {
    // Simulate AI-powered face detection and liveness checks
    const checks = { ...livenessChecks }
    
    // Simulate progressive liveness detection
    setTimeout(() => {
      checks.faceDetected = true
      setLivenessChecks({ ...checks })
      
      if ('speechSynthesis' in window) {
        const text = isHindi ? 'चेहरा पाया गया' : 'Face detected'
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.lang = isHindi ? 'hi-IN' : 'en-US'
        speechSynthesis.speak(utterance)
      }
    }, 1000)

    setTimeout(() => {
      checks.lighting = true
      setLivenessChecks({ ...checks })
    }, 2000)

    setTimeout(() => {
      checks.eyesBlink = true
      setLivenessChecks({ ...checks })
      
      if ('speechSynthesis' in window) {
        const text = isHindi ? 'कृपया अपनी आंखें झपकाएं' : 'Please blink your eyes'
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.lang = isHindi ? 'hi-IN' : 'en-US'
        speechSynthesis.speak(utterance)
      }
    }, 3000)

    setTimeout(() => {
      checks.headMovement = true
      setLivenessChecks({ ...checks })
      
      if ('speechSynthesis' in window) {
        const text = isHindi ? 'बहुत अच्छा! सत्यापन पूरा हुआ।' : 'Excellent! Verification complete.'
        const utterance = new SpeechSynthesisUtterance(text)
        utterance.lang = isHindi ? 'hi-IN' : 'en-US'
        speechSynthesis.speak(utterance)
      }
      
      // Auto-capture after successful liveness detection
      setTimeout(capturePhoto, 1000)
    }, 5000)
  }

  const capturePhoto = () => {
    const video = videoRef.current
    const canvas = canvasRef.current
    
    if (video && canvas) {
      const context = canvas.getContext('2d')
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      context.drawImage(video, 0, 0)
      
      const imageData = canvas.toDataURL('image/jpeg', 0.8)
      
      const faceData = {
        selfie: imageData,
        livenessChecks: livenessChecks,
        timestamp: Date.now(),
        quality: 'good' // Simulated quality score
      }
      
      setCapturedSelfie(faceData)
      setVerificationStep('complete')
    }
  }

  const retakePhoto = () => {
    setCapturedSelfie(null)
    setVerificationStep('capture')
    setLivenessChecks({
      faceDetected: false,
      eyesBlink: false,
      headMovement: false,
      lighting: false
    })
    startCamera()
  }

  const handleNext = () => {
    if (!capturedSelfie) {
      actions.setError('face', isHindi 
        ? 'कृपया चेहरे का सत्यापन पूरा करें'
        : 'Please complete face verification'
      )
      return
    }
    
    actions.setFaceVerification(capturedSelfie)
    actions.nextStep()
    navigate('/submit')
  }

  const handleBack = () => {
    stopCamera()
    actions.prevStep()
    navigate('/document-capture')
  }

  const startLivenessCheck = () => {
    setVerificationStep('liveness')
    simulateFaceDetection()
  }

  const playVoiceGuidance = () => {
    if ('speechSynthesis' in window) {
      const text = isHindi 
        ? 'अपना चेहरा कैमरे के सामने रखें। हम यह सुनिश्चित करने के लिए कुछ जांच करेंगे कि आप वास्तविक व्यक्ति हैं।'
        : 'Position your face in front of the camera. We will perform some checks to ensure you are a real person.'
      
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = isHindi ? 'hi-IN' : 'en-US'
      speechSynthesis.speak(utterance)
    }
  }

  useEffect(() => {
    if (!capturedSelfie) {
      startCamera()
    }
    setTimeout(playVoiceGuidance, 1000)
    
    return () => stopCamera()
  }, [])

  const allChecksComplete = Object.values(livenessChecks).every(check => check)

  return (
    <div className="container">
      <OfflineIndicator />
      
      <div className="step-container">
        <div className="text-center">
          <h1 className="heading-large">
            {isHindi ? 'चेहरे का सत्यापन' : 'Face Verification'}
          </h1>
          <p className="text-muted">
            {isHindi 
              ? 'सुरक्षा के लिए अपने चेहरे का सत्यापन करें'
              : 'Verify your face for security purposes'
            }
          </p>
          
          <button 
            className="btn-outline" 
            onClick={playVoiceGuidance}
            style={{ margin: '10px auto', padding: '8px 16px', fontSize: '14px', minHeight: 'auto' }}
          >
            <Volume2 size={16} />
            {isHindi ? 'निर्देश सुनें' : 'Listen Instructions'}
          </button>
        </div>

        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${state.progress}%` }}
          />
        </div>

        <div className="camera-overlay">
          {verificationStep === 'complete' && capturedSelfie ? (
            <div className="captured-image">
              <img 
                src={capturedSelfie.selfie} 
                alt="Captured selfie"
                style={{ 
                  width: '100%', 
                  maxWidth: '300px',
                  borderRadius: '50%',
                  boxShadow: 'var(--shadow)',
                  margin: '0 auto',
                  display: 'block'
                }}
              />
              <div className="verification-success" style={{ 
                textAlign: 'center', 
                marginTop: '20px',
                padding: '15px',
                backgroundColor: '#d4edda',
                borderRadius: 'var(--radius)',
                color: 'var(--success-color)'
              }}>
                <Shield size={32} style={{ marginBottom: '10px' }} />
                <p style={{ fontWeight: '600' }}>
                  {isHindi ? 'सत्यापन सफल!' : 'Verification Successful!'}
                </p>
                <p style={{ fontSize: '14px', margin: '5px 0 0 0' }}>
                  {isHindi ? 'आपकी पहचान सत्यापित हो गई है।' : 'Your identity has been verified.'}
                </p>
              </div>
            </div>
          ) : (
            <div className="camera-frame">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="camera-preview"
              />
              <div className="capture-overlay">
                <div className="face-frame" />
                
                {verificationStep === 'liveness' && (
                  <div className="liveness-checks" style={{
                    position: 'absolute',
                    top: '10px',
                    left: '10px',
                    right: '10px',
                    background: 'rgba(0, 0, 0, 0.8)',
                    color: 'white',
                    padding: '15px',
                    borderRadius: '8px',
                    fontSize: '14px'
                  }}>
                    <div style={{ marginBottom: '10px', fontWeight: '600' }}>
                      {isHindi ? 'जीवंतता जांच:' : 'Liveness Checks:'}
                    </div>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                      <div style={{ color: livenessChecks.faceDetected ? '#28a745' : '#ffc107' }}>
                        {livenessChecks.faceDetected ? '✓' : '○'} {isHindi ? 'चेहरा मिला' : 'Face Detected'}
                      </div>
                      <div style={{ color: livenessChecks.lighting ? '#28a745' : '#ffc107' }}>
                        {livenessChecks.lighting ? '✓' : '○'} {isHindi ? 'रोशनी ठीक' : 'Good Lighting'}
                      </div>
                      <div style={{ color: livenessChecks.eyesBlink ? '#28a745' : '#ffc107' }}>
                        {livenessChecks.eyesBlink ? '✓' : '○'} {isHindi ? 'आंख झपकना' : 'Eye Blink'}
                      </div>
                      <div style={{ color: livenessChecks.headMovement ? '#28a745' : '#ffc107' }}>
                        {livenessChecks.headMovement ? '✓' : '○'} {isHindi ? 'सिर हिलाना' : 'Head Movement'}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <canvas ref={canvasRef} style={{ display: 'none' }} />

        <div className="verification-controls" style={{ marginTop: '20px' }}>
          {verificationStep === 'capture' && (
            <button 
              className="btn-large btn-primary" 
              onClick={startLivenessCheck}
              disabled={!cameraStream}
              style={{ width: '100%' }}
            >
              <Eye size={20} />
              {isHindi ? 'सत्यापन शुरू करें' : 'Start Verification'}
            </button>
          )}
          
          {verificationStep === 'liveness' && (
            <div className="text-center">
              <div className="loading">
                <div className="spinner" />
              </div>
              <p style={{ color: 'var(--text-light)', fontSize: '14px' }}>
                {isHindi ? 'कृपया स्थिर रहें और निर्देशों का पालन करें...' : 'Please stay still and follow the instructions...'}
              </p>
            </div>
          )}
          
          {verificationStep === 'complete' && (
            <div className="grid-2" style={{ gap: '10px' }}>
              <button 
                className="btn-large btn-outline" 
                onClick={retakePhoto}
              >
                <RotateCcw size={20} />
                {isHindi ? 'फिर से करें' : 'Retry'}
              </button>
              
              <button 
                className="btn-large btn-primary"
              >
                <Check size={20} />
                {isHindi ? 'पुष्टि करें' : 'Confirm'}
              </button>
            </div>
          )}
        </div>

        {state.errors.face && (
          <div className="error-message" style={{ 
            color: 'var(--error-color)', 
            textAlign: 'center', 
            marginTop: '10px',
            fontSize: '14px'
          }}>
            {state.errors.face}
          </div>
        )}

        <div className="navigation-controls" style={{ marginTop: '20px' }}>
          <div className="grid-2" style={{ gap: '10px' }}>
            <button 
              className="btn-large btn-outline" 
              onClick={handleBack}
            >
              <ArrowLeft size={20} />
              {isHindi ? 'वापस' : 'Back'}
            </button>
            
            <button 
              className="btn-large btn-primary" 
              onClick={handleNext}
              disabled={!capturedSelfie}
              style={{ 
                opacity: capturedSelfie ? 1 : 0.6,
                cursor: capturedSelfie ? 'pointer' : 'not-allowed'
              }}
            >
              {isHindi ? 'आगे' : 'Next'}
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <VoiceGuidance />
    </div>
  )
}

export default FaceVerification
