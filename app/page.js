
'use client'
import { useState } from 'react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = (e) => {
    e.preventDefault()
    alert(`Iniciando sesión con: ${email}`)
  }

  return (
    <div className="min-h-screen bg-blue-900 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
        
        {/* Header rojo */}
        <div className="bg-red-600 p-8 text-center">
          <div className="w-20 h-20 bg-white rounded-full mx-auto mb-4 flex items-center justify-center">
            <span className="text-red-600 text-3xl font-black">AE</span>
          </div>
          <h1 className="text-white text-2xl font-bold">Colegio Albert Einstein</h1>
          <p className="text-red-100 text-sm mt-1">Sistema de Gestión de Tickets</p>
        </div>

        {/* Formulario */}
        <div className="p-8">
          <h2 className="text-blue-900 text-xl font-bold mb-6 text-center">Iniciar Sesión</h2>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Correo electrónico
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="usuario@einstein.edu"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors duration-200 mt-2"
            >
              Ingresar al Sistema
            </button>
          </form>

          <p className="text-center text-xs text-gray-400 mt-6">
            ¿Olvidaste tu contraseña? Contacta al Administrador TI
          </p>
        </div>

        {/* Footer */}
        <div className="bg-blue-900 py-3 text-center">
          <p className="text-blue-200 text-xs">© 2026 GrowCorp · Todos los derechos reservados</p>
        </div>

      </div>
    </div>
  )
}