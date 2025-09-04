import React, { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useKYC } from '../context/KYCContext'
import { Camera, ArrowLeft, ArrowRight, Upload, Check, AlertCircle, FileText, User, CreditCard, Car } from 'lucide-react'
import VoiceGuidance from './VoiceGuidance'

const DocumentCapture = () => {
  const navigate = useNavigate()
  const { state, actions } = useKYC()
  const [documentData, setDocumentData] = useState({})
  const [errors, setErrors] = useState({})
  const [isValid, setIsValid] = useState(false)
  const fileInputRef = useRef(null)

  const documentType = state.selectedDocumentType

  useEffect(() => {
    if (!documentType) {
      navigate('/document-type')
      return
    }
    
    // Load existing data if any
    if (state.capturedDocument) {
      setDocumentData(state.capturedDocument)
    }
  }, [documentType, navigate, state.capturedDocument])

  // Document field configurations
  const documentFields = {
    'aadhaar': [
      {
        id: 'aadhaarNumber',
        label: 'आधार संख्या / Aadhaar Number',
        placeholder: 'XXXX XXXX XXXX',
        type: 'text',
        required: true,
        maxLength: 14,
        pattern: /^\d{4}\s\d{4}\s\d{4}$/,
        hint: '12 अंकों की आधार संख्या दर्ज करें'
      },
      {
        id: 'fullName',
        label: 'पूरा नाम / Full Name',
        placeholder: 'जैसा कि आधार कार्ड पर है',
        type: 'text',
        required: true,
        hint: 'आधार कार्ड पर दिखाए गए अनुसार पूरा नाम'
      },
      {
        id: 'dateOfBirth',
        label: 'जन्म तिथि / Date of Birth',
        placeholder: 'DD/MM/YYYY',
        type: 'date',
        required: true,
        hint: 'आधार कार्ड के अनुसार जन्म तिथि'
      },
      {
        id: 'gender',
        label: 'लिंग / Gender',
        type: 'select',
        required: true,
        options: [
          { value: '', label: 'चुनें / Select' },
          { value: 'male', label: 'पुरुष / Male' },
          { value: 'female', label: 'महिला / Female' },
          { value: 'other', label: 'अन्य / Other' }
        ]
      }
    ],
    'pan': [
      {
        id: 'panNumber',
        label: 'PAN संख्या / PAN Number',
        placeholder: 'ABCDE1234F',
        type: 'text',
        required: true,
        maxLength: 10,
        pattern: /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
        hint: '10 अक्षरों का PAN नंबर (जैसे: ABCDE1234F)'
      },
      {
        id: 'fullName',
        label: 'पूरा नाम / Full Name',
        placeholder: 'जैसा कि PAN कार्ड पर है',
        type: 'text',
        required: true,
        hint: 'PAN कार्ड पर दिखाए गए अनुसार पूरा नाम'
      },
      {
        id: 'fatherName',
        label: 'पिता का नाम / Father\'s Name',
        placeholder: 'जैसा कि PAN कार्ड पर है',
        type: 'text',
        required: true,
        hint: 'PAN कार्ड पर दिखाए गए अनुसार पिता का नाम'
      },
      {
        id: 'dateOfBirth',
        label: 'जन्म तिथि / Date of Birth',
        placeholder: 'DD/MM/YYYY',
        type: 'date',
        required: true,
        hint: 'PAN कार्ड के अनुसार जन्म तिथि'
      }
    ],
    'driving_license': [
      {
        id: 'licenseNumber',
        label: 'लाइसेंस संख्या / License Number',
        placeholder: 'DL1420110012345',
        type: 'text',
        required: true,
        maxLength: 16,
        hint: 'ड्राइविंग लाइसेंस संख्या दर्ज करें'
      },
      {
        id: 'fullName',
        label: 'पूरा नाम / Full Name',
        placeholder: 'जैसा कि लाइसेंस पर है',
        type: 'text',
        required: true,
        hint: 'ड्राइविंग लाइसेंस पर दिखाए गए अनुसार पूरा नाम'
      },
      {
        id: 'dateOfBirth',
        label: 'जन्म तिथि / Date of Birth',
        placeholder: 'DD/MM/YYYY',
        type: 'date',
        required: true,
        hint: 'ड्राइविंग लाइसेंस के अनुसार जन्म तिथि'
      },
      {
        id: 'issueDate',
        label: 'जारी करने की तिथि / Issue Date',
        placeholder: 'DD/MM/YYYY',
        type: 'date',
        required: true,
        hint: 'लाइसेंस जारी करने की तिथि'
      },
      {
        id: 'validUpto',
        label: 'वैधता तिथि / Valid Upto',
        placeholder: 'DD/MM/YYYY',
        type: 'date',
        required: true,
        hint: 'लाइसेंस की वैधता समाप्ति तिथि'
      }
    ],
    'voter_id': [
      {
        id: 'voterIdNumber',
        label: 'वोटर ID संख्या / Voter ID Number',
        placeholder: 'ABC1234567',
        type: 'text',
        required: true,
        maxLength: 10,
        hint: 'वोटर आईडी संख्या दर्ज करें'
      },
      {
        id: 'fullName',
        label: 'पूरा नाम / Full Name',
        placeholder: 'जैसा कि वोटर ID पर है',
        type: 'text',
        required: true,
        hint: 'वोटर आईडी पर दिखाए गए अनुसार पूरा नाम'
      },
      {
        id: 'fatherName',
        label: 'पिता का नाम / Father\'s Name',
        placeholder: 'जैसा कि वोटर ID पर है',
        type: 'text',
        required: true,
        hint: 'वोटर आईडी पर दिखाए गए अनुसार पिता का नाम'
      },
      {
        id: 'address',
        label: 'पता / Address',
        placeholder: 'जैसा कि वोटर ID पर है',
        type: 'textarea',
        required: true,
        hint: 'वोटर आईडी पर दिखाया गया पता'
      }
    ]
  }

  // Validation functions
  const validateField = (fieldId, value, field) => {
    if (field.required && !value.trim()) {
      return 'यह फील्ड आवश्यक है / This field is required'
    }

    if (field.pattern && value && !field.pattern.test(value)) {
      switch (fieldId) {
        case 'aadhaarNumber':
          return 'कृपया सही आधार संख्या दर्ज करें (जैसे: 1234 5678 9012)'
        case 'panNumber':
          return 'कृपया सही PAN संख्या दर्ज करें (जैसे: ABCDE1234F)'
        default:
          return 'कृपया सही प्रारूप में दर्ज करें'
      }
    }

    if (field.maxLength && value.length > field.maxLength) {
      return `अधिकतम ${field.maxLength} अक्षर होने चाहिए`
    }

    return null
  }

  const validateAllFields = () => {
    const fields = documentFields[documentType.id] || []
    const newErrors = {}
    let valid = true

    fields.forEach(field => {
      const value = documentData[field.id] || ''
      const error = validateField(field.id, value, field)
      if (error) {
        newErrors[field.id] = error
        valid = false
      }
    })

    setErrors(newErrors)
    setIsValid(valid)
    return valid
  }

  useEffect(() => {
    validateAllFields()
  }, [documentData, documentType])

  const handleInputChange = (fieldId, value) => {
    setDocumentData(prev => ({
      ...prev,
      [fieldId]: value
    }))

    // Clear error for this field
    if (errors[fieldId]) {
      setErrors(prev => ({
        ...prev,
        [fieldId]: null
      }))
    }

    // Format Aadhaar number
    if (fieldId === 'aadhaarNumber') {
      const formatted = value.replace(/\D/g, '').replace(/(\d{4})(\d{4})(\d{4})/, '$1 $2 $3')
      if (formatted !== value) {
        setDocumentData(prev => ({
          ...prev,
          [fieldId]: formatted
        }))
      }
    }

    // Format PAN number
    if (fieldId === 'panNumber') {
      const formatted = value.toUpperCase()
      if (formatted !== value) {
        setDocumentData(prev => ({
          ...prev,
          [fieldId]: formatted
        }))
      }
    }
  }

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setDocumentData(prev => ({
          ...prev,
          documentImage: e.target.result,
          fileName: file.name
        }))
      }
      reader.readAsDataURL(file)
    }
  }

  const handleNext = () => {
    if (!validateAllFields()) {
      return
    }

    actions.setCapturedDocument({
      ...documentData,
      documentType: documentType,
      timestamp: new Date().toISOString()
    })

    actions.nextStep()
    navigate('/face-verification')
  }

  const handleBack = () => {
    navigate('/document-type')
  }

  const getDocumentIcon = () => {
    switch (documentType?.id) {
      case 'aadhaar':
        return <User className="w-8 h-8 text-white" />
      case 'pan':
        return <CreditCard className="w-8 h-8 text-white" />
      case 'driving_license':
        return <Car className="w-8 h-8 text-white" />
      case 'voter_id':
        return <FileText className="w-8 h-8 text-white" />
      default:
        return <FileText className="w-8 h-8 text-white" />
    }
  }

  const renderField = (field) => {
    const value = documentData[field.id] || ''
    const error = errors[field.id]

    if (field.type === 'select') {
      return (
        <div key={field.id} className="form-group-gov">
          <label className="label-gov">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <select
            className={`input-gov ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : ''}`}
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            required={field.required}
          >
            {field.options.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {field.hint && (
            <p className="text-sm text-gray-600 mt-1 flex items-center gap-1">
              <span className="text-blue-500">💡</span>
              {field.hint}
            </p>
          )}
          {error && (
            <div className="flex items-center gap-2 mt-1 text-red-600 text-sm">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}
        </div>
      )
    }

    if (field.type === 'textarea') {
      return (
        <div key={field.id} className="form-group-gov md:col-span-2">
          <label className="label-gov">
            {field.label}
            {field.required && <span className="text-red-500 ml-1">*</span>}
          </label>
          <textarea
            className={`input-gov min-h-[100px] resize-y ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : ''}`}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            required={field.required}
            rows={3}
          />
          {field.hint && (
            <p className="text-sm text-gray-600 mt-1 flex items-center gap-1">
              <span className="text-blue-500">💡</span>
              {field.hint}
            </p>
          )}
          {error && (
            <div className="flex items-center gap-2 mt-1 text-red-600 text-sm">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}
        </div>
      )
    }

    // Enhanced input styling based on field type
    const getInputIcon = () => {
      switch (field.id) {
        case 'aadhaarNumber':
          return '🆔'
        case 'panNumber':
          return '💳'
        case 'licenseNumber':
          return '🚗'
        case 'voterIdNumber':
          return '🗳️'
        case 'fullName':
        case 'fatherName':
          return '👤'
        case 'dateOfBirth':
        case 'issueDate':
        case 'validUpto':
          return '📅'
        case 'gender':
          return '⚧'
        case 'address':
          return '🏠'
        default:
          return '📝'
      }
    }

    return (
      <div key={field.id} className="form-group-gov">
        <label className="label-gov">
          <span className="flex items-center gap-2">
            <span>{getInputIcon()}</span>
            {field.label}
            {field.required && <span className="text-red-500">*</span>}
          </span>
        </label>
        <div className="relative">
          <input
            type={field.type}
            className={`input-gov ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-100' : ''}`}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => handleInputChange(field.id, e.target.value)}
            required={field.required}
            maxLength={field.maxLength}
          />
          {/* Show character count for fields with maxLength */}
          {field.maxLength && value && (
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-gray-400">
              {value.length}/{field.maxLength}
            </div>
          )}
        </div>
        {field.hint && (
          <p className="text-sm text-gray-600 mt-1 flex items-center gap-1">
            <span className="text-blue-500">💡</span>
            {field.hint}
          </p>
        )}
        {error && (
          <div className="flex items-center gap-2 mt-1 text-red-600 text-sm">
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}
      </div>
    )
  }

  if (!documentType) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50 flex items-center justify-center p-4">
        <div className="card-gov max-w-md w-full text-center p-8">
          <div className="mb-6">
            <AlertCircle size={64} className="text-red-500 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">
              दस्तावेज़ प्रकार चुनें
            </h2>
            <p className="text-gray-600">
              कृपया पहले दस्तावेज़ प्रकार का चयन करें
            </p>
          </div>
          <button 
            onClick={() => navigate('/document-type')} 
            className="btn-gov w-full"
          >
            दस्तावेज़ प्रकार चुनें
          </button>
        </div>
      </div>
    )
  }

  const fields = documentFields[documentType.id] || []

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      <VoiceGuidance 
        text={`कृपया ${documentType.name} की जानकारी दर्ज करें। सभी आवश्यक फील्ड भरना जरूरी है।`}
        language={state.selectedLanguage?.code || 'hi'}
      />
      
      {/* Mobile-optimized container */}
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <div className="card-gov mobile-safe">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-gov-saffron to-gov-green p-6 text-white">
            <div className="flex items-center gap-4">
              <div className="bg-white/20 p-3 rounded-xl backdrop-blur-sm">
                {getDocumentIcon()}
              </div>
              <div className="flex-1">
                <h1 className="text-2xl md:text-3xl font-bold mb-2">
                  {documentType.name} की जानकारी
                </h1>
                <p className="text-white/90 text-sm md:text-base">
                  कृपया सभी आवश्यक जानकारी सही-सही भरें
                </p>
              </div>
            </div>
          </div>

          {/* Form Content */}
          <div className="p-6 md:p-8">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {fields.map(renderField)}
              </div>

              {/* Document Upload Section */}
              <div className="col-span-full">
                <div className="form-group-gov">
                  <label className="label-gov">
                    📸 दस्तावेज़ की तस्वीर / Document Photo
                    <span className="text-gray-400 font-normal"> (वैकल्पिक / Optional)</span>
                  </label>
                  
                  <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 hover:border-gov-saffron transition-colors duration-300">
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                      accept="image/*"
                      className="hidden"
                    />
                    
                    {documentData.documentImage ? (
                      <div className="space-y-4">
                        <div className="relative mx-auto max-w-xs">
                          <img 
                            src={documentData.documentImage} 
                            alt="Document" 
                            className="w-full h-48 object-cover rounded-xl shadow-lg"
                          />
                          <div className="absolute -top-2 -right-2 bg-green-500 text-white p-2 rounded-full">
                            <Check size={16} />
                          </div>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-2 text-green-600 font-medium">
                            <Check size={20} />
                            <span>{documentData.fileName}</span>
                          </div>
                          <button
                            type="button"
                            className="mt-2 text-gov-saffron hover:text-gov-green transition-colors"
                            onClick={() => fileInputRef.current?.click()}
                          >
                            नई तस्वीर चुनें / Choose New Photo
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                          <Camera size={32} className="text-gray-400" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-700 mb-2">
                          दस्तावेज़ की तस्वीर अपलोड करें
                        </h3>
                        <p className="text-gray-500 mb-4 text-sm">
                          JPG, PNG फॉर्मेट में, अधिकतम 5MB
                        </p>
                        <button
                          type="button"
                          className="btn-gov-outline inline-flex items-center gap-2"
                          onClick={() => fileInputRef.current?.click()}
                        >
                          <Upload size={20} />
                          फाइल चुनें / Choose File
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* Footer Navigation */}
          <div className="bg-gray-50 px-6 py-4 md:px-8 md:py-6">
            <div className="flex flex-col sm:flex-row gap-4 sm:justify-between">
              <button 
                onClick={handleBack} 
                className="btn-gov-outline w-full sm:w-auto order-2 sm:order-1"
              >
                <ArrowLeft size={20} />
                <span className="ml-2">वापस</span>
              </button>
              <button 
                onClick={handleNext} 
                className={`btn-gov w-full sm:w-auto order-1 sm:order-2 ${!isValid ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'}`}
                disabled={!isValid}
              >
                <span className="mr-2">आगे</span>
                <ArrowRight size={20} />
              </button>
            </div>
            
            {/* Progress indicator */}
            <div className="mt-4 flex items-center justify-center gap-2">
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((step) => (
                  <div
                    key={step}
                    className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                      step <= 3 ? 'bg-gov-saffron' : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-gray-500 ml-2">Step 3 of 5</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DocumentCapture
