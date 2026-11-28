import ResourceManager from '../components/ResourceManager.jsx'

const fields = [
  { name: 'title', label: 'Qualification', required: true },
  { name: 'firstname', label: 'First name', required: true },
  { name: 'lastname', label: 'Last name', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'completion', label: 'Completion date', type: 'date' },
  { name: 'description', label: 'Description', type: 'textarea' },
]

export default function Education() {
  return (
    <section className="section narrow">
      <h1>Education</h1>
      <ResourceManager
        endpoint="/api/qualifications"
        itemName="qualification"
        fields={fields}
        emptyText="No qualifications have been added yet."
        renderItem={(q) => (
          <>
            {q.completion && <p className="timeline-dates">Completed {new Date(q.completion).toLocaleDateString()}</p>}
            <h2>{q.title}</h2>
            <p className="school">{q.firstname} {q.lastname} ({q.email})</p>
            {q.description && <p>{q.description}</p>}
          </>
        )}
      />
    </section>
  )
}
