import { useState } from 'react'
import { profile } from '../content'

export default function CopyEmail() {
  const [status, setStatus] = useState('')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('Copied')
    } catch {
      setStatus('Copy failed')
    }
    setTimeout(() => setStatus(''), 2000)
  }
  return (
    <span className="copy">
      <button type="button" className="icon-btn" onClick={copy} aria-label="Copy email address" title="Copy email address">
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {status === 'Copied' ? (
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          ) : (
            <><rect x="9" y="9" width="11" height="11" rx="2.5" /><path d="M5.5 15H5a1.5 1.5 0 0 1-1.5-1.5v-8A2 2 0 0 1 5.5 3.5h8A1.5 1.5 0 0 1 15 5v.5" /></>
          )}
        </svg>
      </button>
      <span className="copy-status" role="status">{status}</span>
    </span>
  )
}
