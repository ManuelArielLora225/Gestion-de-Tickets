import React, { createContext, useState, useContext } from "react";
import ticketsData from "../data/ticketsData";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [usuarioActual, setUsuarioActual] = useState(null);
  const [tickets, setTickets] = useState(ticketsData);

  const agregarTicket = (nuevoTicket) => {
    const ticketConId = {
      ...nuevoTicket,
      id: tickets.length > 0 ? Math.max(...tickets.map(t => t.id)) + 1 : 1,
    };
    setTickets([ticketConId, ...tickets]);
    return ticketConId;
  };

  const actualizarTicket = (id, ticketActualizado) => {
    setTickets(tickets.map(ticket => 
      ticket.id === id ? { ...ticket, ...ticketActualizado } : ticket
    ));
  };

  const agregarComentario = (ticketId, comentario) => {
    setTickets(tickets.map(ticket => {
      if (ticket.id === ticketId) {
        const nuevoEstado = comentario.rol === "tecnico" 
          ? "Esperando por usuario" 
          : "Esperando por soporte";
        
        return {
          ...ticket,
          comentarios: [...ticket.comentarios, comentario],
          estado: ticket.estado !== "Resuelto" && ticket.estado !== "Cancelado" 
            ? nuevoEstado 
            : ticket.estado
        };
      }
      return ticket;
    }));
  };

  return (
    <AppContext.Provider
      value={{
        usuarioActual,
        setUsuarioActual,
        tickets,
        setTickets,
        agregarTicket,
        actualizarTicket,
        agregarComentario,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext debe usarse dentro de AppProvider");
  }
  return context;
};