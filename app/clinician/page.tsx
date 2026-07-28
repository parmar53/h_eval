// TODO: clinician view — create a session note for one of their assigned clients.
// Left empty intentionally — build this out as part of the task.

import { createClient } from '../../lib/supabase-server'
import {redirect} from 'next/navigation'

export default async function ClinicianPage() {
  const supabase = createClient()
  const { data: {user} } = await supabase.auth.getUser()
  if (!user) redirect ('/login')

    const { data: clients} = await supabase.from('clients').select('id, profile_id').eq('clinician_id', user.id)

    async function createNote(formData: FormData) {
      'use server'
      const supabase = createClient()
      const { error } = await supabase.from('session_notes').insert({
    client_id: formData.get('client_id') as string,
    content: formData.get('content') as string,
  })
  if (error) console.error(error)
    }

  return (
    <div style ={{maxWidth: 480, margin: '2rem auto'}}>
      <h1> Create Session Note</h1>
      <form action={createNote}>
        <select name='client_id' required style={{ display: 'block', width: '100%', marginBottom: 8}}>
          {clients?.map((c) => (<option key={c.id} value={c.profile_id}>{c.profile_id}</option>))}
        </select>
        <textarea name='content' placeholder='Session Note' required style={{ display: 'block', width: '100%', marginBottom: 8}} />
        <button type='submit'>Create Note</button>
      </form>
    </div>
  )
}