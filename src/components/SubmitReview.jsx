import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useKYC } from '../context/KYCContext'
import { ArrowLeft, CheckCircle, Upload, Wifi, WifiOff, Volume2, RefreshCw } from 'lucide-react'
import VoiceGuidance from './VoiceGuidance'
import OfflineIndicator from './OfflineIndicator'

const SubmitReview = () => {
  const navigate = useNavigate()
  const { state, actions } = useKYC()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionStatus, setSubmissionStatus] = useState(null)
  const [showSuccess, setShowSuccess] = useState(false)
  
  const isHindi = state.selectedLanguage?.code === 'hi'

  const handleSubmit = async () => {
    setIsSubmitting(true)
    
    const submissionData = {
      id: Date.now().toString(),
      language: state.selectedLanguage,
      documentType: state.selectedDocumentType,
      documentImage: state.capturedDocument,
      faceVerification: state.faceVerificationData,
      timestamp: new Date().toISOString(),
      status: 'pending'
    }

    try {
      if (state.isOffline) {
        // Store in offline queue
        actions.addToQueue(submissionData)
        setSubmissionStatus('queued')
        
        if ('speechSynthesis' in window) {
          const text = isHindi 
            ? 'आपका डेटा ऑफलाइन सेव कर दिया गया है। इंटरनेट आने पर अपने आप अपलोड हो जाएगा।'
            : 'Your data has been saved offline. It will be uploaded automatically when internet is available.'
          
          const utterance = new SpeechSynthesisUtterance(text)
          utterance.lang = isHindi ? 'hi-IN' : 'en-US'
          speechSynthesis.speak(utterance)
        }
      } else {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 3000))
        
        // Simulate successful submission
        setSubmissionStatus('success')
        
        if ('speechSynthesis' in window) {
          const text = isHindi 
            ? 'आपका KYC सफलतापूर्वक जमा हो गया है। आपको 24 घंटे में परिणाम मिल जाएगा।'
            : 'Your KYC has been submitted successfully. You will receive results within 24 hours.'
          
          const utterance = new SpeechSynthesisUtterance(text)
          utterance.lang = isHindi ? 'hi-IN' : 'en-US'
          speechSynthesis.speak(utterance)
        }
      }
      
      setShowSuccess(true)
      
    } catch (error) {
      setSubmissionStatus('error')
      actions.setError('submission', isHindi 
        ? 'जमा करने में त्रुटि हुई'
        : 'Error submitting data'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleRetry = () => {
    setSubmissionStatus(null)
    setShowSuccess(false)
    handleSubmit()
  }

  const handleNewKYC = () => {
    actions.resetKYC()
    navigate('/')
  }

  const handleBack = () => {
    actions.prevStep()
    navigate('/face-verification')
  }

  const playVoiceGuidance = () => {
    if ('speechSynthesis' in window) {
      const text = isHindi 
        ? 'कृपया अपनी जानकारी की समीक्षा करें और जमा करें बटन दबाएं।'
        : 'Please review your information and press the submit button.'
      
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = isHindi ? 'hi-IN' : 'en-US'
      speechSynthesis.speak(utterance)
    }
  }

  useEffect(() => {
    setTimeout(playVoiceGuidance, 1000)
    actions.updateProgress(100)
  }, [])

  if (showSuccess) {
    return (
      <div className="container">
        <OfflineIndicator />
        
        <div className="step-container">
          <div className="text-center">
            <svg className="success-checkmark" viewBox="0 0 52 52">
              <circle className="success-checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
              <path className="success-checkmark-check" fill="none" d="m14.1 27.2l7.1 7.2 16.7-16.8"/>
            </svg>
            
            <h1 className="heading-large" style={{ color: 'var(--success-color)' }}>
              {isHindi ? 'सफल!' : 'Success!'}
            </h1>
            
            <p style={{ fontSize: '18px', marginBottom: '20px' }}>
              {submissionStatus === 'queued' 
                ? (isHindi 
                  ? 'आपका KYC ऑफलाइन सेव हो गया है'
                  : 'Your KYC has been saved offline'
                )
                : (isHindi 
                  ? 'आपका KYC सफलतापूर्वक जमा हो गया'
                  : 'Your KYC has been submitted successfully'
                )
              }
            </p>

            {submissionStatus === 'queued' && (
              <div style={{ 
                backgroundColor: '#fff3cd', 
                border: '1px solid #ffeaa7',
                borderRadius: 'var(--radius)',
                padding: '15px',
                marginBottom: '20px'
              }}>
                <WifiOff size={24} style={{ color: '#856404', marginBottom: '10px' }} />
                <p style={{ color: '#856404', fontSize: '14px' }}>
                  {isHindi 
                    ? 'इंटरनेट कनेक्शन आने पर आपका डेटा अपने आप अपलोड हो जाएगा।'
                    : 'Your data will be automatically uploaded when internet connection is restored.'
                  }
                </p>
              </div>
            )}

            <div style={{ 
              backgroundColor: '#d4edda',
              border: '1px solid #c3e6cb',
              borderRadius: 'var(--radius)',
              padding: '15px',
              marginBottom: '20px'
            }}>
              <h3 style={{ fontSize: '16px', marginBottom: '10px', color: 'var(--success-color)' }}>
                {isHindi ? 'अगले कदम:' : 'Next Steps:'}
              </h3>
              <ul style={{ textAlign: 'left', fontSize: '14px', color: '#155724' }}>
                <li>{isHindi ? 'आपको 24 घंटे में ईमेल/SMS मिलेगा' : 'You will receive email/SMS within 24 hours'}</li>
                <li>{isHindi ? 'KYC स्थिति ऑनलाइन चेक कर सकते हैं' : 'You can check KYC status online'}</li>
                <li>{isHindi ? 'कोई समस्या हो तो हमसे संपर्क करें' : 'Contact us if you face any issues'}</li>
              </ul>
            </div>

            <button 
              className="btn-large btn-primary" 
              onClick={handleNewKYC}
              style={{ width: '100%' }}
            >
              <CheckCircle size={20} />
              {isHindi ? 'नया KYC शुरू करें' : 'Start New KYC'}
            </button>
          </div>
        </div>

        <VoiceGuidance />
      </div>
    )
  }

  return (
    <div className="container">
      <OfflineIndicator />
      
      <div className="step-container">
        <div className="text-center">
          <h1 className="heading-large">
            {isHindi ? 'समीक्षा और जमा करें' : 'Review & Submit'}
          </h1>
          <p className="text-muted">
            {isHindi 
              ? 'अपनी जानकारी की जांच करें और जमा करें'
              : 'Review your information and submit'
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

        <div className="review-section" style={{ marginTop: '20px' }}>
          {/* Language */}
          <div className="review-item" style={{ 
            backgroundColor: '#f8f9fa',
            borderRadius: 'var(--radius)',
            padding: '15px',
            marginBottom: '15px'
          }}>
            <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>
              {isHindi ? 'चयनित भाषा:' : 'Selected Language:'}
            </h3>
            <p>{state.selectedLanguage?.name} ({state.selectedLanguage?.native})</p>
          </div>

          {/* Document Type */}
          <div className="review-item" style={{ 
            backgroundColor: '#f8f9fa',
            borderRadius: 'var(--radius)',
            padding: '15px',
            marginBottom: '15px'
          }}>
            <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>
              {isHindi ? 'दस्तावेज़ प्रकार:' : 'Document Type:'}
            </h3>
            <p>{state.selectedDocumentType?.name}</p>
          </div>

          {/* Document Image */}
          {state.capturedDocument && (
            <div className="review-item" style={{ 
              backgroundColor: '#f8f9fa',
              borderRadius: 'var(--radius)',
              padding: '15px',
              marginBottom: '15px'
            }}>
              <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>
                {isHindi ? 'दस्तावेज़ विवरण:' : 'Document Details:'}
              </h3>
              
              {/* Document Details */}
              {state.capturedDocument.details && (
                <div style={{ marginBottom: '15px' }}>
                  {Object.entries(state.capturedDocument.details).map(([key, value]) => (
                    <div key={key} style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      padding: '5px 0',
                      borderBottom: '1px solid #e9ecef'
                    }}>
                      <span style={{ fontWeight: '600', textTransform: 'capitalize' }}>
                        {key.replace(/([A-Z])/g, ' $1').trim()}:
                      </span>
                      <span>{value}</span>
                    </div>
                  ))}
                </div>
              )}
              
              {/* Document Image */}
              {state.capturedDocument.image && (
                <>
                  <h4 style={{ fontSize: '14px', marginBottom: '8px' }}>
                    {isHindi ? 'दस्तावेज़ की तस्वीर:' : 'Document Image:'}
                  </h4>
                  <img 
                    src={state.capturedDocument.image} 
                    alt="Document"
                    style={{ 
                      width: '100%', 
                      maxWidth: '200px',
                      borderRadius: '8px',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}
                  />
                </>
              )}
            </div>
          )}

          {/* Face Verification */}
          {state.faceVerificationData && (
            <div className="review-item" style={{ 
              backgroundColor: '#f8f9fa',
              borderRadius: 'var(--radius)',
              padding: '15px',
              marginBottom: '15px'
            }}>
              <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>
                {isHindi ? 'चेहरे का सत्यापन:' : 'Face Verification:'}
              </h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <img 
                  src={state.faceVerificationData.selfie} 
                  alt="Selfie"
                  style={{ 
                    width: '80px', 
                    height: '80px',
                    borderRadius: '50%',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                  }}
                />
                <div>
                  <p style={{ color: 'var(--success-color)', fontWeight: '600' }}>
                    ✓ {isHindi ? 'सत्यापित' : 'Verified'}
                  </p>
                  <p style={{ fontSize: '14px', color: 'var(--text-light)' }}>
                    {isHindi ? 'सभी जांच पास' : 'All checks passed'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Connection Status */}
        <div className="connection-status" style={{ 
          backgroundColor: state.isOffline ? '#fff3cd' : '#d4edda',
          borderRadius: 'var(--radius)',
          padding: '15px',
          marginBottom: '20px',
          textAlign: 'center'
        }}>
          {state.isOffline ? (
            <>
              <WifiOff size={24} style={{ color: '#856404', marginBottom: '8px' }} />
              <p style={{ color: '#856404', marginBottom: '5px', fontWeight: '600' }}>
                {isHindi ? 'ऑफलाइन मोड' : 'Offline Mode'}
              </p>
              <p style={{ color: '#856404', fontSize: '14px' }}>
                {isHindi 
                  ? 'डेटा स्थानीय रूप से सेव होगा और बाद में अपलोड होगा'
                  : 'Data will be saved locally and uploaded later'
                }
              </p>
            </>
          ) : (
            <>
              <Wifi size={24} style={{ color: '#155724', marginBottom: '8px' }} />
              <p style={{ color: '#155724', marginBottom: '5px', fontWeight: '600' }}>
                {isHindi ? 'ऑनलाइन' : 'Online'}
              </p>
              <p style={{ color: '#155724', fontSize: '14px' }}>
                {isHindi ? 'तुरंत अपलोड होगा' : 'Will be uploaded immediately'}
              </p>
            </>
          )}
        </div>

        {state.errors.submission && (
          <div className="error-message" style={{ 
            color: 'var(--error-color)', 
            textAlign: 'center', 
            marginBottom: '15px',
            fontSize: '14px'
          }}>
            {state.errors.submission}
          </div>
        )}

        {/* Submit Button */}
        <div className="submit-section">
          {submissionStatus === 'error' ? (
            <button 
              className="btn-large btn-primary" 
              onClick={handleRetry}
              style={{ width: '100%' }}
            >
              <RefreshCw size={20} />
              {isHindi ? 'फिर से कोशिश करें' : 'Retry'}
            </button>
          ) : (
            <button 
              className="btn-large btn-primary" 
              onClick={handleSubmit}
              disabled={isSubmitting}
              style={{ 
                width: '100%',
                opacity: isSubmitting ? 0.6 : 1,
                cursor: isSubmitting ? 'not-allowed' : 'pointer'
              }}
            >
              {isSubmitting ? (
                <>
                  <div className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }} />
                  {isHindi ? 'जमा कर रहे हैं...' : 'Submitting...'}
                </>
              ) : (
                <>
                  <Upload size={20} />
                  {isHindi ? 'KYC जमा करें' : 'Submit KYC'}
                </>
              )}
            </button>
          )}
        </div>

        <div className="navigation-controls" style={{ marginTop: '20px' }}>
          <button 
            className="btn-large btn-outline" 
            onClick={handleBack}
            disabled={isSubmitting}
            style={{ width: '100%' }}
          >
            <ArrowLeft size={20} />
            {isHindi ? 'वापस' : 'Back'}
          </button>
        </div>
      </div>

      <VoiceGuidance />
    </div>
  )
}

export default SubmitReview
