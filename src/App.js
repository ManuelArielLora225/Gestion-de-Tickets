import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppProvider } from "./context/AppContext";

// Importar componentes
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import CrearTicket from "./components/CrearTicket";
import ListaTickets from "./components/ListaTickets";
import ListaResueltos from "./components/ListaResueltos";
import ListaCancelados from "./components/ListaCancelados";
import TicketDetalle from "./components/TicketDetalle";

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/crear" element={<CrearTicket />} />
          <Route path="/tickets" element={<ListaTickets />} />
          <Route path="/resueltos" element={<ListaResueltos />} />
          <Route path="/cancelados" element={<ListaCancelados />} />
          <Route path="/detalle/:id" element={<TicketDetalle />} />
        </Routes>
      </Router>
    </AppProvider>
  );
}

export default App;