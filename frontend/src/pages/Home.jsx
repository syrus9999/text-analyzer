import { motion } from 'framer-motion'

export default function Home() {
  return (
    <section className="center narrow">
      <div className="hero">
        <motion.h1 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          TextAnalyzer
        </motion.h1>
        <motion.p className="prose" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
          Paste any comment or short text and our model will analyze its sentiment as
          <strong> Positive</strong>, <strong> Negative</strong>, or <strong> Neutral</strong>, along with a confidence score.
        </motion.p>
        <ul className="feature-list">
          <li>Fast, real-time results shown in a modal</li>
          <li>Clear labels with confidence percentage</li>
          <li>Modern UI with dark theme and subtle animations</li>
        </ul>
        <div className="cta-group">
          <a className="btn btn-primary" href="/using-modal">Try it now</a>
          <a className="btn btn-secondary" href="/how-to-use">Learn how it works</a>
        </div>
      </div>

      <div className="prose" style={{ marginTop: '1rem' }}>
        <h2 style={{ margin: 0, fontSize: '1.3rem' }}>Where it helps</h2>
        <ul className="feature-list">
          <li>Quickly gauge feedback from support tickets or app reviews</li>
          <li>Monitor social comments for sentiment spikes</li>
          <li>Triage messages to prioritize urgent or negative items</li>
        </ul>

        <h2 style={{ margin: 0, fontSize: '1.3rem' }}>Privacy</h2>
        <p>
          Requests are sent to your own backend API. No third-party analytics are used by default.
        </p>
      </div>
    </section>
  )
}


