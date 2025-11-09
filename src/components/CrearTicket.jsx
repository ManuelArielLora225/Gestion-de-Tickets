import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import dayjs from "dayjs";

const CrearTicket = () => {
  const { usuarioActual, agregarTicket } = useAppContext();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    resumen: "",
    tipoProblema: "",
    areaAfectada: "",
    nivelUrgencia: "",
    nivelImpacto: "",
    descripcion: "",
  });

  if (!usuarioActual) {
    navigate("/");
    return null;
  }

  const tiposProblema = [
    "Problemas con el equipo",
    "Problemas con aplicaciones",
    "Problemas de red",
    "Problemas de correo o comunicaciones",
    "Problemas de accesos",
    "Sistemas internos",
    "Base de datos",
    "Problemas de seguridad",
    "Solicitudes de servicio",
  ];

  const areasAfectadas = [
    "Operaciones",
    "Finanzas",
    "Recursos Humanos",
    "Tecnología",
    "Comercial / Ventas",
    "Atención al Cliente",
    "Marketing",
    "Legal / Cumplimiento",
  ];

  const nivelesUrgencia = ["Menor", "Medio", "Alto", "Crítico"];
  const nivelesImpacto = ["Menor", "Moderado", "Significativo", "Extenso"];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nuevoTicket = {
      ...formData,
      comentarios: [],
      estado: "Esperando por soporte",
      creadoPor: usuarioActual.nombre,
      fechaCreacion: dayjs().format("YYYY-MM-DD HH:mm"),
    };

    agregarTicket(nuevoTicket);
    navigate("/dashboard");
  };

  const handleCancel = () => {
    setFormData({
      resumen: "",
      tipoProblema: "",
      areaAfectada: "",
      nivelUrgencia: "",
      nivelImpacto: "",
      descripcion: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Crear Nuevo Ticket</h1>
              <p className="text-sm text-gray-600 mt-1">
                Completa el formulario para registrar tu solicitud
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

      {/* Form */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-6 space-y-6">
          
          {/* Resumen */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Resumen <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="resumen"
              value={formData.resumen}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
              placeholder="Título corto del problema"
              required
            />
          </div>

          {/* Tipo de Problema y Área Afectada */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Tipo de Problema <span className="text-red-500">*</span>
              </label>
              <select
                name="tipoProblema"
                value={formData.tipoProblema}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                required
              >
                <option value="">Selecciona una opción</option>
                {tiposProblema.map((tipo, index) => (
                  <option key={index} value={tipo}>
                    {tipo}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Área Afectada <span className="text-red-500">*</span>
              </label>
              <select
                name="areaAfectada"
                value={formData.areaAfectada}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                required
              >
                <option value="">Selecciona una opción</option>
                {areasAfectadas.map((area, index) => (
                  <option key={index} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Nivel de Urgencia e Impacto */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nivel de Urgencia <span className="text-red-500">*</span>
              </label>
              <select
                name="nivelUrgencia"
                value={formData.nivelUrgencia}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                required
              >
                <option value="">Selecciona una opción</option>
                {nivelesUrgencia.map((nivel, index) => (
                  <option key={index} value={nivel}>
                    {nivel}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nivel de Impacto <span className="text-red-500">*</span>
              </label>
              <select
                name="nivelImpacto"
                value={formData.nivelImpacto}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                required
              >
                <option value="">Selecciona una opción</option>
                {nivelesImpacto.map((nivel, index) => (
                  <option key={index} value={nivel}>
                    {nivel}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Descripción */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Descripción <span className="text-red-500">*</span>
            </label>
            <textarea
              name="descripcion"
              value={formData.descripcion}
              onChange={handleChange}
              rows="6"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition resize-none"
              placeholder="Explica detalladamente el problema..."
              required
            ></textarea>
          </div>

          {/* Botones */}
          <div className="flex gap-4 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-200 shadow-md hover:shadow-lg"
            >
              Guardar Ticket
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="px-8 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 rounded-lg transition duration-200"
            >
              Limpiar
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default CrearTicket;