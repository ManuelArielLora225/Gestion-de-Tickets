import React from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const ListaCancelados = () => {
  const { usuarioActual, tickets } = useAppContext();
  const navigate = useNavigate();

  if (!usuarioActual) {
    navigate("/");
    return null;
  }

  // Filtrar tickets cancelados según el rol
  const ticketsFiltrados = tickets.filter((ticket) => {
    const esCancelado = ticket.estado === "Cancelado";
    
    if (usuarioActual.rol === "usuario") {
      return esCancelado && ticket.creadoPor === usuarioActual.nombre;
    }
    return esCancelado;
  });

  // Ordenar del más reciente al más antiguo
  const ticketsOrdenados = [...ticketsFiltrados].sort((a, b) => {
    return new Date(b.fechaCreacion) - new Date(a.fechaCreacion);
  });

  const getUrgenciaColor = (urgencia) => {
    switch (urgencia) {
      case "Crítico":
        return "bg-red-500";
      case "Alto":
        return "bg-orange-500";
      case "Medio":
        return "bg-yellow-500";
      case "Menor":
        return "bg-green-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Tickets Cancelados</h1>
              <p className="text-sm text-gray-600 mt-1">
                {ticketsOrdenados.length} {ticketsOrdenados.length === 1 ? 'ticket' : 'tickets'} cancelados
              </p>
            </div>
            <button
              onClick={() => navigate("/dashboard")}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
            >
              ← Volver
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {ticketsOrdenados.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-6xl mb-4">❌</div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              No hay tickets cancelados
            </h3>
            <p className="text-gray-600">
              {usuarioActual.rol === "usuario" 
                ? "No has cancelado ningún ticket."
                : "No hay tickets cancelados en el sistema."}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {ticketsOrdenados.map((ticket) => (
              <div
                key={ticket.id}
                onClick={() => navigate(`/detalle/${ticket.id}`)}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-200 cursor-pointer overflow-hidden border-l-4 border-red-500 opacity-90"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      {/* Header del ticket */}
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-lg font-bold text-gray-800 truncate">
                              {ticket.resumen}
                            </h3>
                            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800 border border-red-300 flex-shrink-0">
                              ✕ Cancelado
                            </span>
                          </div>
                          <p className="text-sm text-gray-600">
                            #{ticket.id} • Creado por {ticket.creadoPor}
                          </p>
                        </div>
                      </div>

                      {/* Detalles del ticket */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Tipo</p>
                          <p className="text-sm font-medium text-gray-800">{ticket.tipoProblema}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Área</p>
                          <p className="text-sm font-medium text-gray-800">{ticket.areaAfectada}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Urgencia</p>
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${getUrgenciaColor(ticket.nivelUrgencia)}`}></div>
                            <p className="text-sm font-medium text-gray-800">{ticket.nivelUrgencia}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Impacto</p>
                          <p className="text-sm font-medium text-gray-800">{ticket.nivelImpacto}</p>
                        </div>
                      </div>

                      {/* Footer */}
                      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>📅 {ticket.fechaCreacion}</span>
                          <span>💬 {ticket.comentarios.length} comentarios</span>
                        </div>
                        <span className="text-red-600 font-medium text-sm hover:text-red-700">
                          Ver detalles →
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default ListaCancelados;