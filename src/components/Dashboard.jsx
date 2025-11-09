import React from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const Dashboard = () => {
  const { usuarioActual, setUsuarioActual, tickets } = useAppContext();
  const navigate = useNavigate();

  if (!usuarioActual) {
    navigate("/");
    return null;
  }

  const handleLogout = () => {
    setUsuarioActual(null);
    navigate("/");
  };

  // Filtrar tickets según el rol
  const ticketsFiltrados = usuarioActual.rol === "usuario"
    ? tickets.filter(t => t.creadoPor === usuarioActual.nombre)
    : tickets;

  const ticketsActivos = ticketsFiltrados.filter(
    t => t.estado !== "Resuelto" && t.estado !== "Cancelado"
  );
  const ticketsResueltos = ticketsFiltrados.filter(t => t.estado === "Resuelto");
  const ticketsCancelados = ticketsFiltrados.filter(t => t.estado === "Cancelado");

  const cards = [
    {
      titulo: "Crear Ticket",
      descripcion: "Registra un nuevo ticket de soporte",
      icono: "➕",
      color: "from-green-400 to-green-600",
      ruta: "/crear",
      cantidad: null,
    },
    {
      titulo: "Tickets Activos",
      descripcion: "Ver tickets en curso",
      icono: "📋",
      color: "from-blue-400 to-blue-600",
      ruta: "/tickets",
      cantidad: ticketsActivos.length,
    },
    {
      titulo: "Tickets Resueltos",
      descripcion: "Historial de tickets completados",
      icono: "✅",
      color: "from-purple-400 to-purple-600",
      ruta: "/resueltos",
      cantidad: ticketsResueltos.length,
    },
    {
      titulo: "Tickets Cancelados",
      descripcion: "Tickets que no se completaron",
      icono: "❌",
      color: "from-red-400 to-red-600",
      ruta: "/cancelados",
      cantidad: ticketsCancelados.length,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                Sistema de Tickets
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Bienvenido, <span className="font-semibold">{usuarioActual.nombre}</span>
                {" • "}
                <span className="text-blue-600 capitalize">{usuarioActual.rol}</span>
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Panel de Control
          </h2>
          <p className="text-gray-600">
            Selecciona una opción para gestionar tus tickets
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <div
              key={index}
              onClick={() => navigate(card.ruta)}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden group"
            >
              <div className={`h-2 bg-gradient-to-r ${card.color}`}></div>
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{card.icono}</div>
                  {card.cantidad !== null && (
                    <div className={`px-3 py-1 rounded-full text-white text-sm font-semibold bg-gradient-to-r ${card.color}`}>
                      {card.cantidad}
                    </div>
                  )}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition">
                  {card.titulo}
                </h3>
                <p className="text-sm text-gray-600">
                  {card.descripcion}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Información adicional según el rol */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold text-blue-900 mb-2">
            {usuarioActual.rol === "usuario" && "📌 Como Usuario"}
            {usuarioActual.rol === "tecnico" && "🔧 Como Técnico"}
            {usuarioActual.rol === "admin" && "⚙️ Como Administrador"}
          </h3>
          <p className="text-sm text-blue-800">
            {usuarioActual.rol === "usuario" && 
              "Puedes crear tickets, agregar comentarios y marcarlos como resueltos o cancelados."}
            {usuarioActual.rol === "tecnico" && 
              "Puedes ver todos los tickets activos y agregar comentarios para dar soporte."}
            {usuarioActual.rol === "admin" && 
              "Tienes acceso completo al sistema. Puedes ver, editar, reasignar y cerrar cualquier ticket."}
          </p>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;