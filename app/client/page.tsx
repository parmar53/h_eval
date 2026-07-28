// TODO: client view — list this client's own session notes.
// Left empty intentionally — build this out as part of the task.

import { createClient } from '../../lib/supabase-server'
import {redirect} from 'next/navigation'

export default async function ClientPage() {
  const supabase = createClient()
  const { data: {user} } = await supabase.auth.getUser()
  if (!user) redirect ('/login')

    const { data: notes} = await supabase.from('session_notes').select('id, content, created_at').eq('client_id', user.id).order
('created_at', {ascending: false})

  return (
    <div style ={{maxWidth: 480, margin: '2rem auto'}}>
      <h1> My Session Notes</h1>
      {notes?.length ? notes.map((note) => (
        <div key={note.id} style={{border: '1px solid #ccc', padding: 12, marginBottom: 8}}>
          <p>{note.content}</p>
          <small>{new Date(note.created_at).toLocaleString()}</small>
        </div>)) : (
        <p>You have no session notes yet.</p>
      )}
    </div>
  )
}