import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import TicketList from "./components/TicketList";
import CreateTicket from "./components/CreateTicket";
import TicketDetail from "./components/TicketDetail";
import { Ticket } from "lucide-react";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
        <header className="bg-white border-b border-slate-200 sticky top-0 z-10 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center gap-2">
                <Ticket className="text-blue-600 h-6 w-6" />
                <Link to="/" className="text-xl font-bold text-slate-900 tracking-tight">
                  Datastraw Support
                </Link>
              </div>
              <nav className="flex gap-4">
                <Link to="/" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">
                  Tickets
                </Link>
                <Link to="/create" className="text-white bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md font-medium transition-colors">
                  New Ticket
                </Link>
              </nav>
            </div>
          </div>
        </header>

        <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<TicketList />} />
            <Route path="/create" element={<CreateTicket />} />
            <Route path="/ticket/:id" element={<TicketDetail />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
