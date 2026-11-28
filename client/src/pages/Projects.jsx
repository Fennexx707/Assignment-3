import ResourceManager from '../components/ResourceManager.jsx'

const fields = [
  { name: 'title', label: 'Project title', required: true },
  { name: 'firstname', label: 'First name', required: true },
  { name: 'lastname', label: 'Last name', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'completion', label: 'Completion date', type: 'date' },
  { name: 'description', label: 'Description', type: 'textarea' },
]

export default function Projects() {
  return (
    <section className="section">
      <h1>Projects</h1>

      <div className="pulse-divider">
        <svg className="pulse" viewBox="0 0 800 120" aria-hidden="true" preserveAspectRatio="none">
          <path d="M0 60h250l25-45 40 90 35-70 25 25h425" pathLength="1" />
        </svg>
      </div>

      <p className="lead">A few things I've built while studying:</p>

      <ResourceManager
        endpoint="/api/projects"
        itemName="project"
        fields={fields}
        emptyText="No projects have been added yet."
        renderItem={(p) => (
          <>
            <h2>{p.title}</h2>
            <p className="tools">{p.firstname} {p.lastname} ({p.email})</p>
            {p.completion && <p><strong>Completed:</strong> {new Date(p.completion).toLocaleDateString()}</p>}
            {p.description && <p>{p.description}</p>}
          </>
        )}
      />
    </section>
  )
}
