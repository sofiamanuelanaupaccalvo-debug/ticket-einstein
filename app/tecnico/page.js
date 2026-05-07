'use client'
import { useState } from 'react'

const misTickets = [
  { id: 2, titulo: 'PC no enciende - Lab cómputo', sede: 'Sede Inicial', categoria: 'PC', estado: 'EN PROCESO', fecha: '13/04/2026', descripcion: 'La PC del puesto 5 no enciende al presionar el botón de inicio.' },
  { id: 5, titulo: 'Cámara piso 2 sin imagen', sede: 'Sede Primaria', categoria: 'Cámara', estado: 'PENDIENTE', fecha: '14/04/2026', descripcion: 'La cámara del pasillo piso 2 no transmite imagen al NVR.' },
  { id: 6, titulo: 'Teclado no responde Aula 310', sede: 'Sede Primaria', categoria: 'PC', estado: 'PENDIENTE', fecha: '14/04/2026', descripcion: 'Teclado Logitech sin respuesta, ya se probó en otro puerto USB.' },
]

const estadoConfig = {
  'PENDIENTE':    { color: 'bg-yellow-100 text-yellow-800', dot: 'bg-yellow-400' },
  'EN PROCESO':   { color: 'bg-blue-100 text-blue-800',    dot: 'bg-blue-500' },
  'SOLUCIONADO':  { color: 'bg-green-100 text-green-800',  dot: 'bg-green-500' },
  'SIN SOLUCIÓN': { color: 'bg-red-100 text-red-800',      dot: 'bg-red-500' },
}

export default function DashboardTecnico() {
  const [tickets, setTickets] = useState(misTickets)
  const [seleccionado, setSeleccionado] = useState(null)
  const [resolucion, setResolucion] = useState('')
  const [nuevoEstado, setNuevoEstado] = useState('SOLUCIONADO')

  const abrirModal = (ticket) => {
    setSeleccionado(ticket)
    setResolucion('')
    setNuevoEstado('SOLUCIONADO')
  }

  const cerrarTicket = () => {
    if (!resolucion.trim()) return alert('Debes escribir una descripción de resolución.')
    setTickets(prev => prev.map(t =>
      t.id === seleccionado.id ? { ...t, estado: nuevoEstado } : t
    ))
    setSeleccionado(null)
  }

  const resumen = [
    { label: 'Mis tickets',    valor: tickets.length,                                          color: 'border-blue-500',   texto: 'text-blue-700' },
    { label: 'Pendientes',     valor: tickets.filter(t => t.estado === 'PENDIENTE').length,    color: 'border-yellow-400', texto: 'text-yellow-600' },
    { label: 'En Proceso',     valor: tickets.filter(t => t.estado === 'EN PROCESO').length,   color: 'border-blue-400',   texto: 'text-blue-500' },
    { label: 'Completados',    valor: tickets.filter(t => ['SOLUCIONADO','SIN SOLUCIÓN'].includes(t.estado)).length, color: 'border-green-500', texto: 'text-green-600' },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-blue-900 text-white px-6 py-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-red-600 rounded-full flex items-center justify-center font-black text-sm">AE</div>
          <div>
            <p className="font-bold text-sm leading-none">Colegio Albert Einstein</p>
            <p className="text-blue-300 text-xs">Sistema de Tickets</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-blue-200">Bienvenido, <strong>Juan Pérez</strong></span>
          <span className="text-sm bg-blue-700 px-3 py-1 rounded-full font-medium">Técnico TI</span>
          <button className="text-blue-300 hover:text-white text-sm">Cerrar sesión</button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto p-6">
        <h1 className="text-2xl font-bold text-blue-900 mb-6">Mis Tickets Asignados</h1>

        {/* Resumen */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {resumen.map((item) => (
            <div key={item.label} className={`bg-white rounded-xl p-5 border-l-4 ${item.color} shadow-sm`}>
              <p className="text-gray-500 text-sm">{item.label}</p>
              <p className={`text-3xl font-black ${item.texto}`}>{item.valor}</p>
            </div>
          ))}
        </div>

        {/* Lista de tickets */}
        <div className="space-y-3">
          {tickets.map((ticket) => (
            <div key={ticket.id} className="bg-white rounded-xl shadow-sm p-5 flex items-center justify-between gap-4 hover:shadow-md transition-shadow">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-gray-400 text-xs font-mono">#{ticket.id}</span>
                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{ticket.categoria}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1 w-fit ${estadoConfig[ticket.estado].color}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${estadoConfig[ticket.estado].dot}`}></span>
                    {ticket.estado}
                  </span>
                </div>
                <p className="font-semibold text-gray-800">{ticket.titulo}</p>
                <p className="text-sm text-gray-500 mt-0.5">{ticket.sede} · {ticket.fecha}</p>
                <p className="text-sm text-gray-400 mt-1 italic">"{ticket.descripcion}"</p>
              </div>
              {(ticket.estado === 'PENDIENTE' || ticket.estado === 'EN PROCESO') && (
                <button
                  onClick={() => abrirModal(ticket)}
                  className="bg-blue-900 hover:bg-blue-800 text-white text-sm px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors"
                >
                  Registrar resolución
                </button>
              )}
              {(ticket.estado === 'SOLUCIONADO' || ticket.estado === 'SIN SOLUCIÓN') && (
                <span className="text-green-600 text-sm font-medium whitespace-nowrap">✓ Cerrado</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Modal resolución */}
      {seleccionado && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">
            <h2 className="text-blue-900 font-bold text-lg mb-1">Registrar Resolución</h2>
            <p className="text-gray-500 text-sm mb-4">Ticket #{seleccionado.id} — {seleccionado.titulo}</p>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Estado final</label>
              <select
                value={nuevoEstado}
                onChange={(e) => setNuevoEstado(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="SOLUCIONADO">✅ Solucionado</option>
                <option value="SIN SOLUCIÓN">❌ Sin Solución</option>
              </select>
            </div>

            <div className="mb-5">
              <label className="block text-sm font-medium text-gray-700 mb-1">Descripción de la resolución</label>
              <textarea
                value={resolucion}
                onChange={(e) => setResolucion(e.target.value)}
                placeholder="Describe qué se hizo para resolver la incidencia..."
                rows={4}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              />
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setSeleccionado(null)}
                className="flex-1 border border-gray-300 text-gray-600 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={cerrarTicket}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg text-sm font-bold transition-colors"
              >
                Guardar resolución
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}