import React, { useState } from 'react';
import { Search, Home, MoreHorizontal, MessageSquare, Sparkles, X, Loader2, Copy, Calendar, User, CreditCard } from 'lucide-react';
import { Booking, BookingStatus } from '../types';
import { generateGuestMessage } from '../services/geminiService';

const INITIAL_BOOKINGS: Booking[] = [
  { id: 1, guestName: "Sarah Jenkins", room: "Villa Mawar", checkIn: "2023-11-28", checkOut: "2023-12-02", status: "active", source: "Airbnb", avatar: "SJ", specialReq: "Late check-out request, Vegetarian breakfast" },
  { id: 2, guestName: "Budi Santoso", room: "Villa Anggrek", checkIn: "2023-11-29", checkOut: "2023-11-30", status: "active", source: "Booking.com", avatar: "BS", specialReq: "None" },
  { id: 3, guestName: "Michael Wong", room: "Villa Melati", checkIn: "2023-12-05", checkOut: "2023-12-08", status: "upcoming", source: "Direct", avatar: "MW", specialReq: "Airport pickup needed" },
  { id: 4, guestName: "Citra Lestari", room: "Villa Anggrek", checkIn: "2023-12-01", checkOut: "2023-12-03", status: "upcoming", source: "Traveloka", avatar: "CL", specialReq: "Honeymoon setup" },
];

const ROOM_OPTIONS = [
  "Villa Anggrek (Pool)",
  "Villa Melati (Garden)",
  "Villa Mawar (Suite)",
  "Villa Kamboja",
  "Villa Teratai",
  "Villa Cempaka"
];

const SOURCE_OPTIONS = ["Direct", "Walk-in", "Phone", "Airbnb", "Booking.com", "Traveloka", "Agoda"];

const BookingBadge: React.FC<{ status: string }> = ({ status }) => {
  const styles: Record<string, string> = {
    active: "bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 border-green-100 dark:border-green-900/30",
    upcoming: "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 border-indigo-100 dark:border-indigo-900/30",
    completed: "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-100 dark:border-slate-700",
    cancelled: "bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 border-rose-100 dark:border-rose-900/30"
  };
  return (
    <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${styles[status] || styles.completed}`}>
      {status}
    </span>
  );
};

const Bookings: React.FC = () => {
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);
  const [searchTerm, setSearchTerm] = useState('');
  
  // AI Draft State
  const [selectedBookingForAI, setSelectedBookingForAI] = useState<Booking | null>(null);
  const [loadingDraft, setLoadingDraft] = useState(false);
  const [draftMessage, setDraftMessage] = useState<string | null>(null);

  // Manual Booking Modal State
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [newBooking, setNewBooking] = useState<Partial<Booking>>({
    guestName: '',
    room: ROOM_OPTIONS[0],
    checkIn: '',
    checkOut: '',
    source: 'Direct',
    specialReq: '',
    status: 'upcoming'
  });

  const filteredBookings = bookings.filter(b => 
    b.guestName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    b.id.toString().includes(searchTerm)
  );

  const handleGenerateMessage = async (booking: Booking) => {
    setSelectedBookingForAI(booking);
    setLoadingDraft(true);
    setDraftMessage(null);
    const result = await generateGuestMessage(booking);
    setDraftMessage(result);
    setLoadingDraft(false);
  };

  const handleBookingInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewBooking(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveBooking = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Generate Initials
    const initials = newBooking.guestName 
      ? newBooking.guestName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() 
      : 'GS';

    const bookingToAdd: Booking = {
      id: Math.floor(Math.random() * 10000) + 100, // Simple ID generation
      guestName: newBooking.guestName || 'Guest',
      room: newBooking.room || 'Unknown Room',
      checkIn: newBooking.checkIn || new Date().toISOString().split('T')[0],
      checkOut: newBooking.checkOut || new Date().toISOString().split('T')[0],
      source: newBooking.source || 'Direct',
      specialReq: newBooking.specialReq || 'None',
      status: 'upcoming',
      avatar: initials
    };

    setBookings([bookingToAdd, ...bookings]);
    setIsBookingModalOpen(false);
    
    // Reset form
    setNewBooking({
      guestName: '',
      room: ROOM_OPTIONS[0],
      checkIn: '',
      checkOut: '',
      source: 'Direct',
      specialReq: '',
      status: 'upcoming'
    });
  };

  return (
    <div className="space-y-8 animate-fade-in relative">
      
      {/* --- Manual Booking Modal --- */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-lg border border-white/20 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
             <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
               <h3 className="font-bold text-lg text-slate-800 dark:text-white">New Reservation</h3>
               <button onClick={() => setIsBookingModalOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-white">
                 <X size={20} />
               </button>
             </div>
             
             <form onSubmit={handleSaveBooking} className="p-6 space-y-4 overflow-y-auto">
                {/* Guest Name */}
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Guest Name</label>
                  <div className="relative">
                    <User size={16} className="absolute left-3 top-3 text-slate-400" />
                    <input 
                      type="text" 
                      name="guestName"
                      required
                      value={newBooking.guestName}
                      onChange={handleBookingInputChange}
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 text-sm text-slate-700 dark:text-slate-200 placeholder-slate-400"
                      placeholder="e.g. John Wick"
                    />
                  </div>
                </div>

                {/* Room & Source */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Accommodation</label>
                    <div className="relative">
                        <Home size={16} className="absolute left-3 top-3 text-slate-400" />
                        <select 
                          name="room"
                          value={newBooking.room}
                          onChange={handleBookingInputChange}
                          className="w-full pl-10 pr-8 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 text-sm text-slate-700 dark:text-slate-200 appearance-none"
                        >
                          {ROOM_OPTIONS.map(room => (
                            <option key={room} value={room}>{room}</option>
                          ))}
                        </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Source</label>
                    <div className="relative">
                        <CreditCard size={16} className="absolute left-3 top-3 text-slate-400" />
                        <select 
                          name="source"
                          value={newBooking.source}
                          onChange={handleBookingInputChange}
                          className="w-full pl-10 pr-8 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 text-sm text-slate-700 dark:text-slate-200 appearance-none"
                        >
                          {SOURCE_OPTIONS.map(src => (
                            <option key={src} value={src}>{src}</option>
                          ))}
                        </select>
                    </div>
                  </div>
                </div>

                {/* Dates */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Check In</label>
                    <div className="relative">
                        <Calendar size={16} className="absolute left-3 top-3 text-slate-400" />
                        <input 
                          type="date"
                          name="checkIn"
                          required
                          value={newBooking.checkIn}
                          onChange={handleBookingInputChange}
                          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 text-sm text-slate-700 dark:text-slate-200"
                        />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Check Out</label>
                    <div className="relative">
                        <Calendar size={16} className="absolute left-3 top-3 text-slate-400" />
                        <input 
                          type="date"
                          name="checkOut"
                          required
                          value={newBooking.checkOut}
                          onChange={handleBookingInputChange}
                          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 text-sm text-slate-700 dark:text-slate-200"
                        />
                    </div>
                  </div>
                </div>

                {/* Special Request */}
                <div>
                   <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Special Requests (Optional)</label>
                   <textarea 
                      name="specialReq"
                      value={newBooking.specialReq}
                      onChange={handleBookingInputChange}
                      rows={3}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 text-sm text-slate-700 dark:text-slate-200"
                      placeholder="e.g. Late check-in, Extra bed..."
                   />
                </div>

                <div className="pt-4 flex gap-3">
                   <button 
                     type="button"
                     onClick={() => setIsBookingModalOpen(false)}
                     className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold rounded-xl text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                   >
                     Cancel
                   </button>
                   <button 
                     type="submit"
                     className="flex-1 py-3 bg-indigo-600 text-white font-bold rounded-xl text-sm hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 dark:shadow-indigo-900/20"
                   >
                     Confirm Booking
                   </button>
                </div>
             </form>
          </div>
        </div>
      )}


      {/* --- AI Draft Modal --- */}
      {selectedBookingForAI && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-lg border border-white/20 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
             <div className="p-4 bg-indigo-600 dark:bg-indigo-700 text-white flex justify-between items-center">
               <div className="flex items-center gap-2">
                 <Sparkles size={18} className="text-indigo-200" />
                 <h3 className="font-bold">AI Concierge Drafter</h3>
               </div>
               <button onClick={() => setSelectedBookingForAI(null)} className="text-white/80 hover:text-white">
                 <X size={20} />
               </button>
             </div>
             
             <div className="p-6 overflow-y-auto">
               <div className="mb-4 text-sm text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 p-3 rounded-lg border border-slate-100 dark:border-slate-700">
                 Drafting message for <span className="font-bold text-slate-800 dark:text-white">{selectedBookingForAI.guestName}</span> 
                 <br/>
                 Special Req: <span className="italic">{selectedBookingForAI.specialReq || "None"}</span>
               </div>

               {loadingDraft ? (
                 <div className="py-12 flex flex-col items-center justify-center text-indigo-600 dark:text-indigo-400 gap-3">
                   <Loader2 size={32} className="animate-spin" />
                   <p className="text-sm font-medium animate-pulse">Gemini is writing the perfect welcome message...</p>
                 </div>
               ) : draftMessage ? (
                 <div className="space-y-4">
                   <div className="bg-white dark:bg-slate-800 border-2 border-indigo-50 dark:border-indigo-900/30 rounded-xl p-4 text-sm text-slate-700 dark:text-slate-200 leading-relaxed shadow-sm relative group">
                     <button 
                        className="absolute top-2 right-2 p-2 bg-white dark:bg-slate-700 text-slate-400 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg shadow-sm border border-slate-100 dark:border-slate-600 opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => {
                          navigator.clipboard.writeText(draftMessage);
                        }}
                     >
                       <Copy size={14} />
                     </button>
                     <div style={{ whiteSpace: 'pre-line' }}>{draftMessage}</div>
                   </div>
                   <div className="flex gap-3">
                     <button 
                       onClick={() => handleGenerateMessage(selectedBookingForAI)}
                       className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold rounded-xl text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                     >
                       Regenerate
                     </button>
                     <button 
                       onClick={() => setSelectedBookingForAI(null)}
                       className="flex-1 py-2.5 bg-indigo-600 text-white font-bold rounded-xl text-sm hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 dark:shadow-none"
                     >
                       Close
                     </button>
                   </div>
                 </div>
               ) : null}
             </div>
          </div>
        </div>
      )}

      {/* Header & Filters */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Booking List</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage guest reservations from all channels.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative group flex-1 md:flex-none">
             <Search className="absolute left-3 top-2.5 text-slate-400 dark:text-slate-500 group-focus-within:text-indigo-500 dark:group-focus-within:text-indigo-400 transition-colors" size={18}/>
             <input 
               type="text" 
               placeholder="Search guest or ID..." 
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent w-full md:w-64 transition-all shadow-sm text-slate-800 dark:text-slate-200" 
             />
          </div>
          <button 
            onClick={() => setIsBookingModalOpen(true)}
            className="bg-slate-900 dark:bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-slate-800 dark:hover:bg-indigo-700 transition-colors shadow-lg shadow-slate-900/20 dark:shadow-indigo-500/20 whitespace-nowrap"
          >
            + Manual Booking
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto pb-4">
        <table className="w-full text-left text-sm text-slate-600 dark:text-slate-300 border-separate border-spacing-y-3">
          <thead>
            <tr className="text-slate-400 dark:text-slate-500 text-xs uppercase tracking-wider font-semibold">
              <th className="px-6 pb-2">Guest Profile</th>
              <th className="px-6 pb-2">Accommodation</th>
              <th className="px-6 pb-2">Timeline</th>
              <th className="px-6 pb-2">Channel</th>
              <th className="px-6 pb-2">Status</th>
              <th className="px-6 pb-2 text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredBookings.length > 0 ? (
              filteredBookings.map((booking) => (
                <tr key={booking.id} className="bg-white dark:bg-slate-900 hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 transition-all shadow-sm hover:shadow-md rounded-2xl group">
                  <td className="px-6 py-4 rounded-l-2xl border-y border-l border-slate-100 dark:border-slate-800 group-hover:border-indigo-100 dark:group-hover:border-indigo-900/30">
                      <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold flex items-center justify-center text-xs border border-slate-200 dark:border-slate-700">
                              {booking.avatar}
                          </div>
                          <span className="font-bold text-slate-700 dark:text-slate-200">{booking.guestName}</span>
                      </div>
                  </td>
                  <td className="px-6 py-4 border-y border-slate-100 dark:border-slate-800 group-hover:border-indigo-100 dark:group-hover:border-indigo-900/30">
                      <div className="flex items-center gap-2">
                          <Home size={14} className="text-slate-400 dark:text-slate-500"/>
                          <span>{booking.room}</span>
                      </div>
                  </td>
                  <td className="px-6 py-4 border-y border-slate-100 dark:border-slate-800 group-hover:border-indigo-100 dark:group-hover:border-indigo-900/30">
                    <div className="flex flex-col">
                      <span className="font-medium text-slate-700 dark:text-slate-200">{booking.checkIn}</span>
                      <span className="text-xs text-slate-400 dark:text-slate-500">to {booking.checkOut}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 border-y border-slate-100 dark:border-slate-800 group-hover:border-indigo-100 dark:group-hover:border-indigo-900/30">
                    <span className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-3 py-1 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700">
                      {booking.source}
                    </span>
                  </td>
                  <td className="px-6 py-4 border-y border-slate-100 dark:border-slate-800 group-hover:border-indigo-100 dark:group-hover:border-indigo-900/30">
                    <BookingBadge status={booking.status} />
                  </td>
                  <td className="px-6 py-4 rounded-r-2xl border-y border-r border-slate-100 dark:border-slate-800 text-right group-hover:border-indigo-100 dark:group-hover:border-indigo-900/30">
                    <div className="flex justify-end gap-2">
                       <button 
                          onClick={() => handleGenerateMessage(booking)}
                          className="p-2 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-600 hover:text-white dark:hover:bg-indigo-500 dark:hover:text-white rounded-lg transition-colors border border-indigo-100 dark:border-indigo-900/30" 
                          title="Draft AI Message"
                       >
                         <MessageSquare size={16} />
                       </button>
                       <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 dark:text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                          <MoreHorizontal size={18} />
                       </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="text-center py-10">
                   <div className="flex flex-col items-center justify-center text-slate-400">
                      <Search size={32} className="mb-2 opacity-50" />
                      <p>No bookings found.</p>
                   </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Bookings;