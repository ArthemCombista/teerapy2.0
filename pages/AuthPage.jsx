import React from 'react';
import { User, UserPlus } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export default function AuthPage({ type, onLogin }) {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (type === 'login') {
      onLogin(); 
      navigate('/'); 
    } else {
      alert("Registration Successful. Please Login.");
      navigate('/login');
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black px-4 text-white">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-serif uppercase tracking-[0.3em]">
          {type === 'login' ? 'Welcome Back' : 'Join the Family'}
        </h2>
      </div>
      
      <form onSubmit={handleSubmit} className="bg-[#0A0A0A] p-10 border border-zinc-900 w-full max-w-md relative">
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#D4AF37] p-4 rounded-full shadow-xl">
          {type === 'login' ? <User size={24} className="text-black" /> : <UserPlus size={24} className="text-black" />}
        </div>
        
        <h3 className="text-xl font-serif text-center mt-6 mb-8 uppercase tracking-widest">
          {type === 'login' ? 'Sign In' : 'Create Account'}
        </h3>

        <div className="space-y-4">
          {type === 'signup' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <input required className="w-full bg-black border border-zinc-800 p-4 text-xs text-white outline-none focus:border-yellow-600" placeholder="FIRST NAME" />
                <input required className="w-full bg-black border border-zinc-800 p-4 text-xs text-white outline-none focus:border-yellow-600" placeholder="LAST NAME" />
              </div>
              <input required className="w-full bg-black border border-zinc-800 p-4 text-xs text-white outline-none focus:border-yellow-600" placeholder="PHONE NUMBER" />
            </>
          )}
          <input required type="email" className="w-full bg-black border border-zinc-800 p-4 text-xs text-white outline-none focus:border-yellow-600" placeholder="EMAIL ADDRESS" />
          <input required type="password" className="w-full bg-black border border-zinc-800 p-4 text-xs text-white outline-none focus:border-yellow-600" placeholder="PASSWORD" />
          
          <button type="submit" className="w-full bg-[#D4AF37] py-4 text-black font-bold uppercase text-[10px] tracking-[0.3em] hover:bg-yellow-500 transition mt-4 shadow-lg">
            {type === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </div>

        <div className="mt-8 text-center">
          {type === 'login' ? (
            <p className="text-zinc-600 text-[10px] uppercase tracking-widest">
              Don't have an account? <Link to="/signup" className="text-yellow-700 hover:text-yellow-500 ml-1">Signup</Link>
            </p>
          ) : (
            <p className="text-zinc-600 text-[10px] uppercase tracking-widest">
              Already a member? <Link to="/login" className="text-yellow-700 hover:text-yellow-500 ml-1">Login</Link>
            </p>
          )}
        </div>
      </form>
    </div>
  );
}