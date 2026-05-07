'use client'
import { useState } from 'react'

const tickets = [
  { id: 1, titulo: 'Sin internet en Aula 420', sede: 'Sede Primaria', categoria: 'Internet', estado: 'PENDIENTE', fecha: '14/04/2026', tecnico: null },
  { id: 2, titulo: 'PC no enciende - Lab cómputo', sede: 'Sede Inicial', categoria: 'PC', estado: 'EN PROCESO', fecha: '13/04/2026', tecnico: 'Juan Pérez' },
  { id: 3, titulo: 'Proyector sin señal Aula 305', sede: 'Sede Primaria', categoria: 'Proyector', estado: 'SOLUCIONADO', fecha: '12/04/2026', tecnico: 'Juan Pérez' },
  { id: 4, titulo: 'Impresora secretaría atascada', sede: 'Sede Inicial', categoria: 'Impresora', estado: 'SIN SOLUCIÓN', fecha: '11/04/2026', tecnico: 'Ana Torres' },
  { id: 5, titulo: 'Cámara piso 2 sin imagen', sede: 'Sede Primaria', categoria: 'Cámara', estado: 'PENDIENTE', fecha: '14/04/2026', tecnico: null },
]

const estadoConfig = {
  'PENDIENTE':    { color: 'bg-yellow-100 text-yellow-800', dot: 'bg-yellow-400' },
  'EN PROCESO':   { color: 'bg-blue-100 text-blue-800',   dot: 'bg-blue-500' },
  'SOLUCIONADO':  { color: 'bg-green-100 text-green-800', dot: 'bg-green-500' },
  'SIN SOLUCIÓN': { color: 'bg-red-100 text-red-800',     dot: 'bg-red-500' },
}

export default function DashboardAdmin() {
  const [filtro, setFiltro] = useState('TODOS')

  const resumen = [
    { label: 'Pendientes',    valor: tickets.filter(t => t.estado === 'PENDIENTE').length,    color: 'border-yellow-400', texto: 'text-yellow-600' },
    { label: 'En Proceso',    valor: tickets.filter(t => t.estado === 'EN PROCESO').length,   color: 'border-blue-500',   texto: 'text-blue-600' },
    { label: 'Solucionados',  valor: tickets.filter(t => t.estado === 'SOLUCIONADO').length,  color: 'border-green-500',  texto: 'text-green-600' },
    { label: 'Sin Solución',  valor: tickets.filter(t => t.estado === 'SIN SOLUCIÓN').length, color: 'border-red-500',    texto: 'text-red-600' },
  ]

  const ticketsFiltrados = filtro === 'TODOS' ? tickets : tickets.filter(t => t.estado === filtro)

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
          <span className="text-sm bg-red-600 px-3 py-1 rounded-full font-medium">Administrador</span>
          <button className="text-blue-300 hover:text-white text-sm">Cerrar sesión</button>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto p-6">
        <h1 className="text-2xl font-bold text-blue-900 mb-6">Panel de Control</h1>

        {/* Tarjetas resumen */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {resumen.map((item) => (
            <div key={item.label} className={`bg-white rounded-xl p-5 border-l-4 ${item.color} shadow-sm`}>
              <p className="text-gray-500 text-sm">{item.label}</p>
              <p className={`text-3xl font-black ${item.texto}`}>{item.valor}</p>
            </div>
          ))}
        </div>

        {/* Filtros */}
        <div className="flex gap-2 mb-4 flex-wrap">
          {['TODOS', 'PENDIENTE', 'EN PROCESO', 'SOLUCIONADO', 'SIN SOLUCIÓN'].map(f => (
            <button
              key={f}
              onClick={() => setFiltro(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filtro === f ? 'bg-blue-900 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-100'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Tabla de tickets */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-blue-900 text-white">
              <tr>
                <th className="text-left px-4 py-3">#</th>
                <th className="text-left px-4 py-3">Título</th>
                <th className="text-left px-4 py-3">Sede</th>
                <th className="text-left px-4 py-3">Categoría</th>
                <th className="text-left px-4 py-3">Estado</th>
                <th className="text-left px-4 py-3">Técnico</th>
                <th className="text-left px-4 py-3">Fecha</th>
              </tr>
            </thead>
            <tbody>
              {ticketsFiltrados.map((ticket, i) => (
                <tr key={ticket.id} className={`border-t border-gray-100 hover:bg-gray-50 ${i % 2 === 0 ? '' : 'bg-gray-50/50'}`}>
                  <td className="px-4 py-3 text-gray-400 font-mono">{ticket.id}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">{ticket.titulo}</td>
                  <td className="px-4 py-3 text-gray-600">{ticket.sede}</td>
                  <td className="px-4 py-3 text-gray-600">{ticket.categoria}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1 w-fit ${estadoConfig[ticket.estado].color}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${estadoConfig[ticket.estado].dot}`}></span>
                      {ticket.estado}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{ticket.tecnico || <span className="text-red-400 text-xs">Sin asignar</span>}</td>
                  <td className="px-4 py-3 text-gray-500">{ticket.fecha}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}