'use client'
import { useState } from 'react'

const ticketsIniciales = [
  { id: 1, titulo: 'Sin internet en Aula 420', categoria: 'Internet', estado: 'PENDIENTE', fecha: '14/04/2026', tecnico: null },
  { id: 3, titulo: 'Proyector sin señal Aula 305', categoria: 'Proyector', estado: 'SOLUCIONADO', fecha: '12/04/2026', tecnico: 'Juan Pérez' },
]

const estadoConfig = {
  'PENDIENTE':    { color: 'bg-yellow-100 text-yellow-800', dot: 'bg-yellow-400' },
  'EN PROCESO':   { color: 'bg-blue-100 text-blue-800',    dot: 'bg-blue-500' },
  'SOLUCIONADO':  { color: 'bg-green-100 text-green-800',  dot: 'bg-green-500' },
  'SIN SOLUCIÓN': { color: 'bg-red-100 text-red-800',      dot: 'bg-red-500' },
}

const categorias = ['Internet', 'PC', 'Cámara', 'Impresora', 'Proyector', 'Pizarra interactiva', 'Audio', 'Otro']

export default function DashboardSede() {
  const [tickets, setTickets] = useState(ticketsIniciales)
  const [mostrarFormulario, setMostrarFormulario] = useState(false)
  const [form, setForm] = useState({ titulo: '', descripcion: '', categoria: '', salon: '', numeroEquipo: '' })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const crearTicket = () => {
    if (!form.titulo || !form.descripcion || !form.categoria) {
      return alert('Por favor completa los campos obligatorios.')
    }
    const nuevo = {
      id: tickets.length + 10,
      titulo: form.titulo,
      categoria: form.categoria,
      estado: 'PENDIENTE',
      fecha: new Date().toLocaleDateString('es-PE'),
      tecnico: null,
    }
    setTickets([nuevo, ...tickets])
    setForm({ titulo: '', descripcion: '', categoria: '', salon: '', numeroEquipo: '' })
    setMostrarFormulario(false)
  }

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
          <span className="text-sm text-blue-200">Bienvenida, <strong>María López</strong></span>
          <span className="text-sm bg-gray-600 px-3 py-1 rounded-full font-medium">Sede Primaria</span>
          <button className="text-blue-300 hover:text-white text-sm">Cerrar sesión</button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto p-6">

        {/* Encabezado */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-blue-900">Mis Incidencias</h1>
          <button
            onClick={() => setMostrarFormulario(true)}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg font-bold text-sm transition-colors shadow-sm"
          >
            + Reportar incidencia
          </button>
        </div>

        {/* Resumen rápido */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Total',       valor: tickets.length,                                       color: 'border-blue-500',   texto: 'text-blue-700' },
            { label: 'Pendientes',  valor: tickets.filter(t => t.estado === 'PENDIENTE').length,  color: 'border-yellow-400', texto: 'text-yellow-600' },
            { label: 'Resueltos',   valor: tickets.filter(t => t.estado === 'SOLUCIONADO').length,color: 'border-green-500',  texto: 'text-green-600' },
          ].map(item => (
            <div key={item.label} className={`bg-white rounded-xl p-5 border-l-4 ${item.color} shadow-sm`}>
              <p className="text-gray-500 text-sm">{item.label}</p>
              <p className={`text-3xl font-black ${item.texto}`}>{item.valor}</p>
            </div>
          ))}
        </div>

        {/* Lista de tickets */}
        {tickets.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm">
            <p className="text-gray-400 text-lg">No tienes incidencias registradas</p>
            <p className="text-gray-300 text-sm mt-1">Usa el botón "Reportar incidencia" para crear una</p>
          </div>
        ) : (
          <div className="space-y-3">
            {tickets.map((ticket) => (
              <div key={ticket.id} className="bg-white rounded-xl shadow-sm p-5 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between gap-4">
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
                    <p className="text-sm text-gray-400 mt-1">
                      {ticket.fecha}
                      {ticket.tecnico && <span className="ml-2 text-blue-500">· Técnico: {ticket.tecnico}</span>}
                      {!ticket.tecnico && <span className="ml-2 text-yellow-500">· En espera de asignación</span>}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal nuevo ticket */}
      {mostrarFormulario && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 max-h-[90vh] overflow-y-auto">
            <h2 className="text-blue-900 font-bold text-lg mb-1">Nueva Incidencia</h2>
            <p className="text-gray-400 text-sm mb-5">Completa los datos para reportar el problema</p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Título <span className="text-red-500">*</span></label>
                <input
                  name="titulo"
                  value={form.titulo}
                  onChange={handleChange}
                  placeholder="Ej: Sin internet en Aula 420"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Categoría <span className="text-red-500">*</span></label>
                <select
                  name="categoria"
                  value={form.categoria}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Selecciona una categoría</option>
                  {categorias.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Salón / Área</label>
                <input
                  name="salon"
                  value={form.salon}
                  onChange={handleChange}
                  placeholder="Ej: Aula 305, Laboratorio, Secretaría"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">N° de equipo</label>
                <input
                  name="numeroEquipo"
                  value={form.numeroEquipo}
                  onChange={handleChange}
                  placeholder="Ej: PC-05, CAM-12"
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Descripción <span className="text-red-500">*</span></label>
                <textarea
                  name="descripcion"
                  value={form.descripcion}
                  onChange={handleChange}
                  placeholder="Describe el problema con el mayor detalle posible..."
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setMostrarFormulario(false)}
                className="flex-1 border border-gray-300 text-gray-600 py-2 rounded-lg text-sm hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={crearTicket}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg text-sm font-bold transition-colors"
              >
                Enviar incidencia
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}