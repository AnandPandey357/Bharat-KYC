import React, { createContext, useContext, useReducer, useEffect } from 'react'

const KYCContext = createContext()

// Helper function to get stored document type
const getStoredDocumentType = () => {
  try {
    const stored = localStorage.getItem('kyc_document_type')
    return stored ? JSON.parse(stored) : null
  } catch (error) {
    console.warn('Error parsing stored document type:', error)
    localStorage.removeItem('kyc_document_type')
    return null
  }
}

// Helper function to safely get from localStorage
const safeGetFromLocalStorage = (key) => {
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : null
  } catch (error) {
    console.warn(`Error parsing stored ${key}:`, error)
    localStorage.removeItem(key)
    return null
  }
}

// Initial state
const initialState = {
  currentStep: 0,
  selectedLanguage: safeGetFromLocalStorage('kyc_language'),
  selectedDocumentType: getStoredDocumentType(),
  capturedDocument: safeGetFromLocalStorage('kyc_captured_document'),
  faceVerificationData: null,
  isOffline: !navigator.onLine,
  submissionQueue: [],
  progress: 0,
  isVoiceGuidanceActive: false,
  errors: {}
}

// Action types
const actionTypes = {
  SET_LANGUAGE: 'SET_LANGUAGE',
  SET_DOCUMENT_TYPE: 'SET_DOCUMENT_TYPE',
  SET_CAPTURED_DOCUMENT: 'SET_CAPTURED_DOCUMENT',
  SET_FACE_VERIFICATION: 'SET_FACE_VERIFICATION',
  NEXT_STEP: 'NEXT_STEP',
  PREV_STEP: 'PREV_STEP',
  SET_OFFLINE_STATUS: 'SET_OFFLINE_STATUS',
  ADD_TO_QUEUE: 'ADD_TO_QUEUE',
  REMOVE_FROM_QUEUE: 'REMOVE_FROM_QUEUE',
  UPDATE_PROGRESS: 'UPDATE_PROGRESS',
  TOGGLE_VOICE_GUIDANCE: 'TOGGLE_VOICE_GUIDANCE',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR',
  RESET_KYC: 'RESET_KYC'
}

// Reducer function
function kycReducer(state, action) {
  switch (action.type) {
    case actionTypes.SET_LANGUAGE:
      const newLanguage = {
        ...state,
        selectedLanguage: action.payload,
        errors: { ...state.errors, language: null }
      }
      try {
        localStorage.setItem('kyc_language', JSON.stringify(action.payload))
      } catch (error) {
        console.warn('Error saving language to localStorage:', error)
      }
      return newLanguage
    
    case actionTypes.SET_DOCUMENT_TYPE:
      const newDocType = {
        ...state,
        selectedDocumentType: action.payload,
        errors: { ...state.errors, documentType: null }
      }
      // Only store serializable data in localStorage
      try {
        const serializableDoc = {
          id: action.payload.id,
          name: action.payload.name,
          description: action.payload.description,
          emoji: action.payload.emoji
        }
        localStorage.setItem('kyc_document_type', JSON.stringify(serializableDoc))
      } catch (error) {
        console.warn('Error saving document type to localStorage:', error)
      }
      return newDocType
    
    case actionTypes.SET_CAPTURED_DOCUMENT:
      const newCaptured = {
        ...state,
        capturedDocument: action.payload,
        errors: { ...state.errors, document: null }
      }
      try {
        localStorage.setItem('kyc_captured_document', JSON.stringify(action.payload))
      } catch (error) {
        console.warn('Error saving captured document to localStorage:', error)
      }
      return newCaptured
    
    case actionTypes.SET_FACE_VERIFICATION:
      return {
        ...state,
        faceVerificationData: action.payload,
        errors: { ...state.errors, face: null }
      }
    
    case actionTypes.NEXT_STEP:
      const nextStep = Math.min(state.currentStep + 1, 4)
      return {
        ...state,
        currentStep: nextStep,
        progress: (nextStep / 4) * 100
      }
    
    case actionTypes.PREV_STEP:
      const prevStep = Math.max(state.currentStep - 1, 0)
      return {
        ...state,
        currentStep: prevStep,
        progress: (prevStep / 4) * 100
      }
    
    case actionTypes.SET_OFFLINE_STATUS:
      return {
        ...state,
        isOffline: action.payload
      }
    
    case actionTypes.ADD_TO_QUEUE:
      return {
        ...state,
        submissionQueue: [...state.submissionQueue, action.payload]
      }
    
    case actionTypes.REMOVE_FROM_QUEUE:
      return {
        ...state,
        submissionQueue: state.submissionQueue.filter(item => item.id !== action.payload)
      }
    
    case actionTypes.UPDATE_PROGRESS:
      return {
        ...state,
        progress: action.payload
      }
    
    case actionTypes.TOGGLE_VOICE_GUIDANCE:
      return {
        ...state,
        isVoiceGuidanceActive: !state.isVoiceGuidanceActive
      }
    
    case actionTypes.SET_ERROR:
      return {
        ...state,
        errors: {
          ...state.errors,
          [action.payload.field]: action.payload.message
        }
      }
    
    case actionTypes.CLEAR_ERROR:
      const { [action.payload]: removed, ...remainingErrors } = state.errors
      return {
        ...state,
        errors: remainingErrors
      }
    
    case actionTypes.RESET_KYC:
      localStorage.removeItem('kyc_language')
      localStorage.removeItem('kyc_document_type')
      localStorage.removeItem('kyc_captured_document')
      return {
        ...initialState,
        isOffline: state.isOffline
      }
    
    default:
      return state
  }
}

// Context Provider
export function KYCProvider({ children }) {
  const [state, dispatch] = useReducer(kycReducer, initialState)

  // Monitor online/offline status
  useEffect(() => {
    const handleOnline = () => dispatch({ type: actionTypes.SET_OFFLINE_STATUS, payload: false })
    const handleOffline = () => dispatch({ type: actionTypes.SET_OFFLINE_STATUS, payload: true })

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  // Save state to localStorage for offline persistence
  useEffect(() => {
    localStorage.setItem('kycState', JSON.stringify(state))
  }, [state])

  // Load state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('kycState')
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState)
        // Only restore certain fields, not the entire state
        if (parsedState.selectedLanguage) {
          dispatch({ type: actionTypes.SET_LANGUAGE, payload: parsedState.selectedLanguage })
        }
        if (parsedState.submissionQueue && parsedState.submissionQueue.length > 0) {
          parsedState.submissionQueue.forEach(item => {
            dispatch({ type: actionTypes.ADD_TO_QUEUE, payload: item })
          })
        }
      } catch (error) {
        console.error('Error loading saved KYC state:', error)
      }
    }
  }, [])

  // Action creators
  const actions = {
    setLanguage: (language) => dispatch({ type: actionTypes.SET_LANGUAGE, payload: language }),
    setDocumentType: (docType) => dispatch({ type: actionTypes.SET_DOCUMENT_TYPE, payload: docType }),
    setCapturedDocument: (document) => dispatch({ type: actionTypes.SET_CAPTURED_DOCUMENT, payload: document }),
    setFaceVerification: (faceData) => dispatch({ type: actionTypes.SET_FACE_VERIFICATION, payload: faceData }),
    nextStep: () => dispatch({ type: actionTypes.NEXT_STEP }),
    prevStep: () => dispatch({ type: actionTypes.PREV_STEP }),
    addToQueue: (item) => dispatch({ type: actionTypes.ADD_TO_QUEUE, payload: item }),
    removeFromQueue: (id) => dispatch({ type: actionTypes.REMOVE_FROM_QUEUE, payload: id }),
    updateProgress: (progress) => dispatch({ type: actionTypes.UPDATE_PROGRESS, payload: progress }),
    toggleVoiceGuidance: () => dispatch({ type: actionTypes.TOGGLE_VOICE_GUIDANCE }),
    setError: (field, message) => dispatch({ type: actionTypes.SET_ERROR, payload: { field, message } }),
    clearError: (field) => dispatch({ type: actionTypes.CLEAR_ERROR, payload: field }),
    resetKYC: () => dispatch({ type: actionTypes.RESET_KYC })
  }

  return (
    <KYCContext.Provider value={{ state, actions }}>
      {children}
    </KYCContext.Provider>
  )
}

// Custom hook to use KYC context
export function useKYC() {
  const context = useContext(KYCContext)
  if (!context) {
    throw new Error('useKYC must be used within a KYCProvider')
  }
  return context
}

export default KYCContext
