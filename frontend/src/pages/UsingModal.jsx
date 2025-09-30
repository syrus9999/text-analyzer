import { useState } from 'react'
import { motion } from 'framer-motion'
import Modal from '../components/Modal'
import { analyzeComment } from '../lib/api'

export default function UsingModal() {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('I love this app!')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  const onAnalyze = async () => {
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const data = await analyzeComment(text)
      setResult(data)
      setOpen(true)
    } catch (e) {
      setError(e.message || 'Something went wrong')
      setOpen(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="center narrow">
      <motion.h1 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        Using Modal
      </motion.h1>
      <p>Enter text to analyze sentiment via the backend, then view the result in a modal.</p>
      <div className="analyze-box">
        <textarea rows="3" value={text} onChange={(e) => setText(e.target.value)} />
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          <button onClick={onAnalyze} disabled={loading}>
            {loading ? 'Analyzing…' : 'Analyze'}
          </button>
        </div>
      </div>
      <Modal isOpen={open} onClose={() => setOpen(false)} title={error ? 'Error' : 'Analysis Result'}>
        {error ? (
          <div style={{ color: '#ff6b6b' }}>{error}</div>
        ) : result ? (
          <div>
            <div><strong>Sentiment:</strong> {result.sentiment}</div>
            <div><strong>Confidence:</strong> {Math.round((result.confidence ?? 0) * 100)}%</div>
          </div>
        ) : null}
      </Modal>
    </section>
  )
}


