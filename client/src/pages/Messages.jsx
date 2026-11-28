import ResourceManager from '../components/ResourceManager.jsx'

const fields = [
  { name: 'firstname', label: 'First name', required: true },
  { name: 'lastname', label: 'Last name', required: true },
  { name: 'email', label: 'Email', type: 'email', required: true },
  { name: 'contactNumber', label: 'Contact number', type: 'tel' },
  { name: 'message', label: 'Message', type: 'textarea' },
]

// admin only (guarded by AdminRoute in App.jsx)
export default function Messages() {
  return (
    <section className="section narrow">
      <h1>Contact messages</h1>
      <ResourceManager
        endpoint="/api/contacts"
        itemName="contact"
        fields={fields}
        emptyText="No messages yet."
        renderItem={(c) => (
          <>
            <h2>{c.firstname} {c.lastname}</h2>
            <p className="tools">{c.email}{c.contactNumber ? ` · ${c.contactNumber}` : ''}</p>
            {c.message && <p>{c.message}</p>}
          </>
        )}
      />
    </section>
  )
}
