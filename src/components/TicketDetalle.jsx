import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import dayjs from "dayjs";

const TicketDetalle = () => {
  const { id } = useParams();
  const { usuarioActual, tickets, actualizarTicket, agregarComentario } = useAppContext();
  const navigate = useNavigate();
  const [nuevoComentario, setNuevoComentario] = useState("");

  if (!usuarioActual) {
    navigate("/");
    return null;
  }

  const ticket = tickets.find((t) => t.id === parseInt(id));

  if (!ticket) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">❓</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Ticket no encontrado</h2>
          <button
            onClick={() => navigate("/dashboard")}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
          >
            Volver al Dashboard
          </button>
        </div>
      </div>
    );
  }

  const ticketCerrado = ticket.estado === "Resuelto" || ticket.estado === "Cancelado";

  const handleAgregarComentario = () => {
    if (nuevoComentario.trim() === "") return;

    const comentario = {
      autor: usuarioActual.nombre,
      rol: usuarioActual.rol,
      mensaje: nuevoComentario,
      fecha: dayjs().format("YYYY-MM-DD HH:mm"),
    };

    agregarComentario(ticket.id, comentario);
    setNuevoComentario("");
  };

  const handleResolver = () => {
    actualizarTicket(ticket.id, { estado: "Resuelto" });
  };

  const handleCancelar = () => {
    actualizarTicket(ticket.id, { estado: "Cancelado" });
  };

  const getEstadoColor = (estado) => {
    switch (estado) {
      case "Esperando por soporte":
        return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "Esperando por usuario":
        return "bg-blue-100 text-blue-800 border-blue-300";
      case "Resuelto":
        return "bg-green-100 text-green-800 border-green-300";
      case "Cancelado":
        return "bg-red-100 text-red-800 border-red-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  const getUrgenciaColor = (urgencia) => {
    switch (urgencia) {
      case "Crítico":
        return "text-red-600 bg-red-50";
      case "Alto":
        return "text-orange-600 bg-orange-50";
      case "Medio":
        return "text-yellow-600 bg-yellow-50";
      case "Menor":
        return "text-green-600 bg-green-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const puedeResolverOCancelar = usuarioActual.rol === "usuario" || usuarioActual.rol === "admin";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
              >
                ← Volver
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Ticket #{ticket.id}</h1>
                <p className="text-sm text-gray-600 mt-1">
                  Creado el {ticket.fechaCreacion} por {ticket.creadoPor}
                </p>
              </div>
            </div>
            <span className={`px-4 py-2 rounded-full text-sm font-semibold border ${getEstadoColor(ticket.estado)}`}>
              {ticket.estado}
            </span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Columna Principal */}
          <div className="lg:col-span-2 space-y-6">
            {/* Información del Ticket */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">{ticket.resumen}</h2>
              
              <div className="space-y-3 mb-6">
                <div>
                  <span className="text-sm font-semibold text-gray-600">Descripción:</span>
                  <p className="text-gray-800 mt-1 whitespace-pre-wrap">{ticket.descripcion}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Tipo de Problema</p>
                  <p className="text-sm font-medium text-gray-800">{ticket.tipoProblema}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Área Afectada</p>
                  <p className="text-sm font-medium text-gray-800">{ticket.areaAfectada}</p>
                </div>
              </div>
            </div>

            {/* Comentarios */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">
                💬 Comentarios ({ticket.comentarios.length})
              </h3>

              {ticket.comentarios.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No hay comentarios aún</p>
              ) : (
                <div className="space-y-4 mb-6">
                  {ticket.comentarios.map((comentario, index) => (
                    <div
                      key={index}
                      className={`p-4 rounded-lg border ${
                        comentario.rol === "tecnico" || comentario.rol === "admin"
                          ? "bg-blue-50 border-blue-200"
                          : "bg-gray-50 border-gray-200"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-gray-800">{comentario.autor}</span>
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                            comentario.rol === "admin" 
                              ? "bg-purple-100 text-purple-700"
                              : comentario.rol === "tecnico"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-gray-100 text-gray-700"
                          }`}>
                            {comentario.rol}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500">{comentario.fecha}</span>
                      </div>
                      <p className="text-gray-700 whitespace-pre-wrap">{comentario.mensaje}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Agregar Comentario */}
              {!ticketCerrado && (
                <div className="pt-4 border-t border-gray-200">
                  <textarea
                    value={nuevoComentario}
                    onChange={(e) => setNuevoComentario(e.target.value)}
                    placeholder="Escribe tu comentario..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
                    rows="3"
                  ></textarea>
                  <button
                    onClick={handleAgregarComentario}
                    disabled={nuevoComentario.trim() === ""}
                    className="mt-3 px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition"
                  >
                    Agregar Comentario
                  </button>
                </div>
              )}

              {ticketCerrado && (
                <div className="bg-gray-100 border border-gray-300 rounded-lg p-4 text-center">
                  <p className="text-gray-600 text-sm">
                    Este ticket está {ticket.estado.toLowerCase()} y no se pueden agregar más comentarios.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Detalles */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Detalles</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-xs text-gray-500 mb-1">Urgencia</p>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${getUrgenciaColor(ticket.nivelUrgencia)}`}>
                    {ticket.nivelUrgencia}
                  </span>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Impacto</p>
                  <p className="text-sm font-medium text-gray-800">{ticket.nivelImpacto}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 mb-1">Estado Actual</p>
                  <p className="text-sm font-medium text-gray-800">{ticket.estado}</p>
                </div>
              </div>
            </div>

            {/* Acciones */}
            {!ticketCerrado && puedeResolverOCancelar && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Acciones</h3>
                <div className="space-y-3">
                  <button
                    onClick={handleResolver}
                    className="w-full px-4 py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition"
                  >
                    ✓ Marcar como Resuelto
                  </button>
                  <button
                    onClick={handleCancelar}
                    className="w-full px-4 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition"
                  >
                    ✕ Cancelar Ticket
                  </button>
                </div>
              </div>
            )}

            {ticketCerrado && (
              <div className="bg-gray-100 border border-gray-300 rounded-lg p-6">
                <p className="text-gray-600 text-sm text-center">
                  Este ticket ha sido {ticket.estado.toLowerCase()} y no se puede modificar.
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default TicketDetalle;