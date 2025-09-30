import { motion } from 'framer-motion'

const members = [
  { name: 'Lakshmi Narayana', role: 'Developer' },
  { name: 'Kavya', role: 'Designer' },
  { name: 'Charitha', role: 'Product' }
]

export default function Team() {
  return (
    <section className="center narrow">
      <motion.h1 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
        Our Team
      </motion.h1>
      <div className="team-grid">
        {members.map((m) => (
          <motion.div key={m.name} className="team-card" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
            <div className="avatar" aria-hidden>👤</div>
            <div className="member-name">{m.name}</div>
            <div className="member-role">{m.role}</div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}


