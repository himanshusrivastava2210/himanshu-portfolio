import { useId, useState } from 'react'
import type { Project } from '../content'
import Logo from './Logo'

const PREVIEW = 6

export default function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false)
  const listId = useId()
  const { name, logo, points, tech } = project
  const long = points.length > PREVIEW + 2
  const shown = long && !open ? points.slice(0, PREVIEW) : points

  return (
    <div className="glass card">
      <div className="card-head">
        <h4>{name}</h4>
        <Logo src={logo} size="md" />
      </div>
      <ul id={listId}>
        {shown.map((point) => <li key={point}>{point}</li>)}
      </ul>
      {long && (
        <button type="button" className="more" aria-expanded={open} aria-controls={listId} onClick={() => setOpen(!open)}>
          {open ? 'Show fewer' : `Show all ${points.length} points`}
        </button>
      )}
      <p className="card-tech">{tech.join(', ')}</p>
    </div>
  )
}
