import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";
import { ArrowLeft, MessageSquare, Clock, User, Mail, Save, FileText } from "lucide-react";

export default function TicketDetail() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Update state
  const [newStatus, setNewStatus] = useState("");
  const [newNote, setNewNote] = useState("");
  const [updating, setUpdating] = useState(false);

  const fetchTicket = async () => {
    try {
      const response = await api.get(`/tickets/${id}`);
      setTicket(response.data);
      setNewStatus(response.data.status);
    } catch (err) {
      setError("Failed to load ticket details.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTicket();
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (newStatus === ticket.status && !newNote.trim()) return;
    
    setUpdating(true);
    try {
      const payload = { status: newStatus };
      if (newNote.trim()) {
        payload.notes = newNote.trim();
      }
      
      await api.put(`/tickets/${id}`, payload);
      setNewNote("");
      fetchTicket(); // refresh ticket data
    } catch (err) {
      console.error("Failed to update ticket", err);
      alert("Failed to update ticket. Please try again.");
    } finally {
      setUpdating(false);
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      'Open': 'bg-blue-100 text-blue-800 border-blue-200',
      'In Progress': 'bg-amber-100 text-amber-800 border-amber-200',
      'Closed': 'bg-emerald-100 text-emerald-800 border-emerald-200',
    };
    return (
      <span className={`px-3 py-1 rounded-full text-sm font-medium border ${styles[status] || 'bg-gray-100 text-gray-800 border-gray-200'}`}>
        {status}
      </span>
    );
  };

  if (loading) return <div className="p-8 text-center text-slate-500">Loading ticket...</div>;
  if (error) return <div className="p-8 text-center text-red-500">{error}</div>;
  if (!ticket) return <div className="p-8 text-center text-slate-500">Ticket not found</div>;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <Link to="/" className="inline-flex items-center text-sm text-slate-500 hover:text-blue-600 mb-4 transition-colors">
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to tickets
        </Link>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-slate-900">{ticket.ticket_id}</h1>
            {getStatusBadge(ticket.status)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content - Left Side */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-semibold text-slate-900 mb-4">{ticket.subject}</h2>
            <div className="prose max-w-none text-slate-700 whitespace-pre-wrap">
              {ticket.description}
            </div>
          </div>

          {/* Notes Section */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-slate-400" />
              Activity & Notes
            </h3>
            
            <div className="space-y-4 mb-6">
              {ticket.notes && ticket.notes.length > 0 ? (
                ticket.notes.map((note, index) => (
                  <div key={index} className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                    <p className="text-slate-800 whitespace-pre-wrap">{note.note_text}</p>
                    <div className="mt-2 flex items-center text-xs text-slate-500">
                      <Clock className="h-3 w-3 mr-1" />
                      {new Date(note.created_at).toLocaleString()}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-slate-500 text-sm italic">No notes added yet.</p>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar - Right Side */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="font-semibold text-slate-900 mb-4 border-b border-slate-100 pb-2">Customer Details</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm">
                <User className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                <span className="text-slate-800">{ticket.customer_name}</span>
              </div>
              <div className="flex items-start gap-3 text-sm">
                <Mail className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
                <a href={`mailto:${ticket.customer_email}`} className="text-blue-600 hover:underline break-all">
                  {ticket.customer_email}
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <h3 className="font-semibold text-slate-900 mb-4 border-b border-slate-100 pb-2">Update Ticket</h3>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Add Note</label>
                <textarea
                  rows="3"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="Type a new note here..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y text-sm"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={updating || (newStatus === ticket.status && !newNote.trim())}
                className="w-full flex justify-center items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium text-sm"
              >
                {updating ? 'Updating...' : (
                  <>
                    <Save className="h-4 w-4" />
                    Save Changes
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
