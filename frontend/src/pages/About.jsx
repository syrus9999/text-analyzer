import { motion } from 'framer-motion'

const apiExample = `POST /analyze
{"comment": "I love this app!"}

→ {"sentiment": "Positive", "confidence": 0.98}`

export default function About() {
  return (
    <section className="center narrow">
      <div className="hero">
        <motion.h1 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          About TextAnalyzer
        </motion.h1>
        <p className="prose">
          Our comment analysis model classifies short text into Positive, Negative, or Neutral sentiment.
          It uses a Transformers-based pipeline when available and falls back to VADER (lexicon-based)
          to ensure reliability across environments.
        </p>
        <ul className="feature-list">
          <li>Three-way sentiment: Positive, Negative, Neutral</li>
          <li>Confidence score from 0–100%</li>
          <li>Robust backend API at <code>/analyze</code></li>
        </ul>
        <h2 style={{ margin: 0, fontSize: '1.3rem' }}>How it works</h2>
        <p className="prose">
          The backend tries a Transformers pipeline (SST-2 fine-tuned) for high-quality predictions.
          If unavailable, it falls back to VADER, a dependable lexicon-based method for short texts.
          Output is mapped to Positive/Negative/Neutral with a simple confidence rule.
        </p>
        <h2 style={{ margin: 0, fontSize: '1.3rem' }}>API example</h2>
        <pre style={{ overflowX: 'auto', padding: '0.75rem', border: '1px solid var(--border)', borderRadius: '10px', background: 'var(--panel)' }}>{apiExample}</pre>
      </div>
    </section>
  )
}


