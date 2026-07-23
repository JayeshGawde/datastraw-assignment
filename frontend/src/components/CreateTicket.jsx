import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api";
import { ArrowLeft, Send } from "lucide-react";

export default function CreateTicket() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    customer_name: "",
    customer_email: "",
    subject: "",
    description: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const response = await api.post('/tickets', formData);
      navigate(`/ticket/${response.data.ticket_id}`);
    } catch (err) {
      setError("Failed to create ticket. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <Link to="/" className="inline-flex items-center text-sm text-slate-500 hover:text-blue-600 mb-4 transition-colors">
          <ArrowLeft className="h-4 w-4 mr-1" /> Back to tickets
        </Link>
        <h1 className="text-2xl font-bold text-slate-900">Create New Ticket</h1>
        <p className="text-slate-500 mt-1">Fill out the details below to open a new support request.</p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-xl shadow-sm border border-slate-200 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="customer_name" className="block text-sm font-medium text-slate-700">
              Customer Name
            </label>
            <input
              type="text"
              id="customer_name"
              name="customer_name"
              required
              value={formData.customer_name}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="enter your full name"
            />
          </div>
          
          <div className="space-y-2">
            <label htmlFor="customer_email" className="block text-sm font-medium text-slate-700">
              Customer Email
            </label>
            <input
              type="email"
              id="customer_email"
              name="customer_email"
              required
              value={formData.customer_email}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="name@example.com"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="subject" className="block text-sm font-medium text-slate-700">
            Issue Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            required
            value={formData.subject}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            placeholder="Brief summary of the issue"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="description" className="block text-sm font-medium text-slate-700">
            Detailed Description
          </label>
          <textarea
            id="description"
            name="description"
            required
            rows="5"
            value={formData.description}
            onChange={handleChange}
            className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-y"
            placeholder="Please provide as much detail as possible"
          ></textarea>
        </div>

        <div className="pt-4 flex justify-end gap-3 border-t border-slate-100">
          <Link 
            to="/" 
            className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="px-5 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors flex items-center disabled:opacity-70 disabled:cursor-not-allowed shadow-sm"
          >
            {loading ? 'Creating...' : (
              <>
                <Send className="h-4 w-4 mr-2" />
                Create Ticket
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
