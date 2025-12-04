import React, { useState } from 'react';

export default function AuthPagesPreview(){
  const [mode, setMode] = useState<'login'|'register'>('login');
  return (
    <div className="min-h-screen bg-[#0b0710] flex items-center justify-center p-6">
      <AuthCard mode={mode} onToggle={() => setMode(m => m === 'login' ? 'register' : 'login')} />
    </div>
  );
}

function AuthCard({ mode, onToggle }: { mode: 'login'|'register'; onToggle: () => void }){
  return (
    <div className="relative w-full max-w-4xl rounded-lg shadow-2xl" style={{filter: 'drop-shadow(0 10px 30px rgba(128,0,255,0.25))'}}>
      <div className="relative overflow-hidden rounded-lg" style={{border: '2px solid rgba(156, 46, 255, 0.85)'}}>
        {/* Background neon glow */}
        <div className="absolute inset-0 -z-10 bg-linear-to-br from-[#0b0710] via-[#0b0710] to-[#0b0710]"></div>

        <div className="flex flex-col md:flex-row">
          {/* Left panel (info or form depending on mode) */}
          <div className="md:w-1/2 w-full p-8 flex items-center justify-center bg-[linear-gradient(135deg,#120018_0%,#5e1ad4_60%)]">
            <div className="text-white max-w-sm">
              <h2 className="text-4xl font-extrabold drop-shadow-md">{mode === 'login' ? 'WELCOME BACK!' : 'WELCOME'}</h2>
              <p className="mt-4 text-sm opacity-80">{mode === 'login' ? 'Sign in to continue to SecureAuth and manage your account.' : 'Create an account to get started with SecureAuth — quick, secure and delightful.'}</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-white/10" />
                <div className="w-9 h-9 rounded-full bg-white/10" />
                <div className="w-9 h-9 rounded-full bg-white/10" />
              </div>
            </div>
          </div>

          {/* Right panel (form) */}
          <div className="md:w-1/2 w-full p-10 bg-[#0b0710]">
            <div className="max-w-md mx-auto">
              <h3 className="text-3xl font-bold text-white mb-6">{mode === 'login' ? 'Login' : 'Sign Up'}</h3>
              <AuthForm mode={mode} onSuccess={() => { /* noop */ }} />

              <div className="mt-6 text-center text-sm text-white/70">
                {mode === 'login' ? (
                  <>Don't have an account? <button onClick={onToggle} className="text-purple-400 underline ml-1">Sign Up</button></>
                ) : (
                  <>Already have an account? <button onClick={onToggle} className="text-purple-400 underline ml-1">Login</button></>
                )}
              </div>

            </div>
          </div>
        </div>

      </div>
      {/* small pagination dots mimic */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
        <span className={`w-3 h-3 rounded-full ${mode==='login' ? 'bg-white' : 'bg-white/40'}`}></span>
        <span className={`w-3 h-3 rounded-full ${mode==='register' ? 'bg-white' : 'bg-white/40'}`}></span>
      </div>
    </div>
  );
}

function AuthForm({ mode, onSuccess }: { mode: 'login'|'register'; onSuccess: () => void }){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setError(null);
    setLoading(true);
    try{
      // call backend via apiClient in your project; here we just simulate
      await new Promise(r => setTimeout(r, 700));
      onSuccess();
      alert(mode === 'login' ? 'Logged in (demo)' : 'Registered (demo)');
    }catch(err: any){
      setError('Failed — try again');
    }finally{
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      {mode === 'register' && (
        <FloatingInput label="Username" value={name} onChange={v=>setName(v)} />
      )}

      <FloatingInput label="Email" value={email} onChange={v=>setEmail(v)} type="email" />
      <FloatingInput label="Password" value={password} onChange={v=>setPassword(v)} type="password" />

      {error && <div className="text-red-400 text-sm">{error}</div>}

      <div>
        <PrimaryButton type="submit" className="w-full">{loading ? 'Working...' : (mode==='login' ? 'Login' : 'Sign Up')}</PrimaryButton>
      </div>
    </form>
  );
}

function FloatingInput({ label, value, onChange, type = 'text' }: { label: string; value: string; onChange: (v:string)=>void; type?: string }){
  return (
    <label className="relative block">
      <input value={value} onChange={e=>onChange(e.target.value)} type={type} className="peer w-full bg-transparent border-b border-white/20 py-3 px-2 placeholder-transparent text-white focus:outline-none" placeholder={label} />
      <span className="absolute left-2 -top-2 text-sm text-white/70 peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-white/40 transition-all">{label}</span>
    </label>
  );
}

function PrimaryButton({ children, className='', ...rest }: React.ButtonHTMLAttributes<HTMLButtonElement> & { children: React.ReactNode }){
  return (
    <button {...rest} className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-white font-semibold ${className} bg-linear-to-r from-purple-600 to-violet-500 shadow-lg` }>
      {children}
    </button>
  );
}
