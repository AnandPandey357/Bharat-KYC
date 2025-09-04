import React, { useState, useEffect } from 'react'
import { WifiOff, Wifi } from 'lucide-react'
import { useKYC } from '../context/KYCContext'

const OfflineIndicator = () => {
  const { state } = useKYC()
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (state.isOffline) {
      setShow(true)
    } else {
      // Hide after a delay when coming back online
      const timer = setTimeout(() => setShow(false), 2000)
      return () => clearTimeout(timer)
    }
  }, [state.isOffline])

  if (!show) return null

  const isHindi = state.selectedLanguage?.code === 'hi'

  return (
    <div className={`offline-indicator ${show ? 'show' : ''}`}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
        {state.isOffline ? (
          <>
            <WifiOff size={20} />
            <span>
              {isHindi 
                ? 'ऑफलाइन मोड - डेटा स्थानीय रूप से सेव होगा'
                : 'Offline Mode - Data will be saved locally'
              }
            </span>
          </>
        ) : (
          <>
            <Wifi size={20} />
            <span>
              {isHindi 
                ? 'वापस ऑनलाइन - डेटा सिंक हो रहा है'
                : 'Back Online - Syncing data'
              }
            </span>
          </>
        )}
      </div>
    </div>
  )
}

export default OfflineIndicator
