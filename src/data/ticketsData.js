const ticketsData = [
  {
    id: 1,
    resumen: "El sistema de correo no carga nuevos mensajes",
    tipoProblema: "Problemas de correo o comunicaciones",
    areaAfectada: "Atención al Cliente",
    nivelUrgencia: "Medio",
    nivelImpacto: "Moderado",
    descripcion:
      "Desde ayer el sistema de correo interno no sincroniza nuevos mensajes. Ya reinicié la PC y sigue igual.",
    comentarios: [
      {
        autor: "Juan Pérez",
        rol: "usuario",
        mensaje:
          "No recibo correos nuevos desde ayer. Intenté reiniciar Outlook, pero no funciona.",
        fecha: "2025-11-08 09:10",
      },
    ],
    estado: "Esperando por soporte", // Aún no ha respondido el técnico
    creadoPor: "Juan Pérez",
    fechaCreacion: "2025-11-08 09:05",
  },
  {
    id: 2,
    resumen: "Error al ingresar al portal de empleados",
    tipoProblema: "Problemas de accesos",
    areaAfectada: "Recursos Humanos",
    nivelUrgencia: "Alto",
    nivelImpacto: "Significativo",
    descripcion:
      "Al intentar entrar al portal de empleados aparece un mensaje de 'Usuario no autorizado'.",
    comentarios: [
      {
        autor: "Juan Pérez",
        rol: "usuario",
        mensaje:
          "No puedo entrar al portal de empleados, dice que mi usuario no está autorizado.",
        fecha: "2025-11-09 08:40",
      },
      {
        autor: "Carlos Ruiz",
        rol: "tecnico",
        mensaje:
          "He revisado tu cuenta y parece tener un error en los permisos. Estoy ajustando eso.",
        fecha: "2025-11-09 09:00",
      },
    ],
    estado: "Esperando por usuario", // El técnico ya respondió
    creadoPor: "Juan Pérez",
    fechaCreacion: "2025-11-09 08:35",
  },
  {
    id: 3,
    resumen: "Sistema de facturación se cierra al generar facturas",
    tipoProblema: "Problemas con aplicaciones",
    areaAfectada: "Finanzas",
    nivelUrgencia: "Crítico",
    nivelImpacto: "Extenso",
    descripcion:
      "Cada vez que intento generar una factura, el sistema se cierra sin mostrar error.",
    comentarios: [
      {
        autor: "Juan Pérez",
        rol: "usuario",
        mensaje:
          "El sistema de facturación se cierra cada vez que intento usarlo.",
        fecha: "2025-11-08 14:15",
      },
      {
        autor: "Carlos Ruiz",
        rol: "tecnico",
        mensaje:
          "Reinstalé el módulo de facturación y verifiqué la base de datos. Intente nuevamente, por favor.",
        fecha: "2025-11-08 14:45",
      },
      {
        autor: "Juan Pérez",
        rol: "usuario",
        mensaje: "Perfecto, ya funciona correctamente. Gracias.",
        fecha: "2025-11-08 15:00",
      },
    ],
    estado: "Resuelto", // El usuario confirmó la solución
    creadoPor: "Juan Pérez",
    fechaCreacion: "2025-11-08 13:50",
  },
  {
    id: 4,
    resumen: "Solicitud de instalación de software de diseño",
    tipoProblema: "Solicitudes de servicio",
    areaAfectada: "Marketing",
    nivelUrgencia: "Menor",
    nivelImpacto: "Menor",
    descripcion:
      "Solicito la instalación del software Adobe Illustrator en mi equipo para proyectos de diseño.",
    comentarios: [
      {
        autor: "Juan Pérez",
        rol: "usuario",
        mensaje:
          "Necesito el software Adobe Illustrator instalado en mi computadora.",
        fecha: "2025-11-07 10:00",
      },
      {
        autor: "Carlos Ruiz",
        rol: "tecnico",
        mensaje:
          "Por ahora no tenemos licencias disponibles. Se solicitarán nuevas el próximo mes.",
        fecha: "2025-11-07 10:20",
      },
      {
        autor: "Juan Pérez",
        rol: "usuario",
        mensaje:
          "Entiendo, pueden cancelar la solicitud por el momento. Gracias.",
        fecha: "2025-11-07 10:30",
      },
    ],
    estado: "Cancelado", // El usuario canceló el ticket
    creadoPor: "Juan Pérez",
    fechaCreacion: "2025-11-07 09:55",
  },
];

export default ticketsData;
