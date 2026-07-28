'use client'
import {createClient} from '../../lib/supabase-browser'
import {useState} from 'react'
import {useRouter} from 'next/navigation'

export default function LoginPage(){
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const router = useRouter()
    const supabase = createClient()

    async function handleLogin(e: React.FormEvent) {
        e.preventDefault()
        setError('')
        const {error} = await supabase.auth.signInWithPassword({email, password})
        if (error) setError(error.message)
        else {router.push('/');
        router.refresh()}
    }

    return (
        <div style ={{ maxWidth: '350px', margin: '4rem'}}>
            <h1>Login</h1>
            <form onSubmit={handleLogin}>
                <input value={email} 
                onChange={e => setEmail(e.target.value)} 
                placeholder="Email" type="email" 
                required style={{ display: 'block', width: '100%', marginBottom: 8}} />
                <input value={password} 
                onChange={e => setPassword(e.target.value)} 
                placeholder="Password" 
                type="password" 
                required style={{ display: 'block', width: '100%', marginBottom: 8}} />
                <button type = 'submit'> Login</button>
                </form>
                {error && <p style={{ color: 'red'}}>{error}</p>}
        </div>    )
}
