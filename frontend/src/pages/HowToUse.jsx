import { motion } from 'framer-motion'

export default function HowToUse() {
  return (
    <section className="center narrow">
      <motion.h1 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        How To Use
      </motion.h1>
      <p>Analyze any text and get a sentiment label and confidence:</p>
      <ol className="steps">
        <li>Go to Using Modal.</li>
        <li>Enter your comment in the text area.</li>
        <li>Click Analyze to send it to the backend.</li>
        <li>View the modal showing Positive/Negative/Neutral and confidence.</li>
      </ol>
      <h2 style={{ margin: 0, fontSize: '1.3rem' }}>Tips</h2>
      <ul className="feature-list">
        <li>Short, focused sentences yield clearer results.</li>
        <li>Avoid pasting very long documents; keep it under a few paragraphs.</li>
        <li>Use neutral phrasing when you want to reduce bias.</li>
      </ul>
    </section>
  )
}


