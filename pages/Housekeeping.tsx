import React, { useState } from 'react';
import { Plus, Users, Clock, Brush, CheckCircle } from 'lucide-react';
import { Room } from '../types';

const INITIAL_ROOMS: Room[] = [
  { id: 101, name: "Villa Anggrek (Pool)", type: "Premium", status: "clean", price: 2500000, guest: "Budi Santoso", checkOut: "2023-11-30" },
  { id: 102, name: "Villa Melati (Garden)", type: "Standard", status: "dirty", price: 1500000, guest: null, checkOut: null },
  { id: 103, name: "Villa Mawar (Suite)", type: "Suite", status: "occupied", price: 3500000, guest: "Sarah Jenkins", checkOut: "2023-12-02" },
  { id: 104, name: "Villa Kamboja", type: "Standard", status: "maintenance", price: 1500000, guest: null, checkOut: null },
  { id: 105, name: "Villa Teratai", type: "Premium", status: "clean", price: 2500000, guest: null, checkOut: null },
  { id: 106, name: "Villa Cempaka", type: "Standard", status: "clean", price: 1500000, guest: null, checkOut: null },
];

const Housekeeping: React.FC = () => {
  const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS);

  const toggleRoomStatus = (id: number) => {
    setRooms(rooms.map(room => {
      if (room.id === id) {
        if (room.status === 'dirty') return { ...room, status: 'clean' };
        if (room.status === 'clean') return { ...room, status: 'dirty' };
      }
      return room;
    }));
  };

  return (
    <div className="space-y-8 animate-fade-in">
       <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Housekeeping</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Real-time room cleanliness and maintenance status.</p>
        </div>
        <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/30 flex items-center gap-2 transition-all">
           <Plus size={18} /> Create Task
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {rooms.map((room) => (
          <div key={room.id} className="bg-white dark:bg-slate-900 rounded-2xl p-1 shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-shadow group">
            <div className={`rounded-xl p-5 h-full flex flex-col ${room.status === 'dirty' ? 'bg-rose-50/50 dark:bg-rose-900/10' : 'bg-white dark:bg-slate-900/50'}`}>
                <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shadow-sm ${
                            room.status === 'clean' ? 'bg-emerald-500' : 
                            room.status === 'dirty' ? 'bg-rose-500' : 
                            room.status === 'occupied' ? 'bg-blue-500' : 'bg-amber-500'
                        }`}>
                            {room.name.charAt(6)}
                        </div>
                        <div>
                            <h3 className="font-bold text-slate-800 dark:text-white">{room.name}</h3>
                            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">{room.type}</p>
                        </div>
                    </div>
                    <div className={`w-3 h-3 rounded-full ${
                            room.status === 'clean' ? 'bg-emerald-500' : 
                            room.status === 'dirty' ? 'bg-rose-500 animate-pulse' : 
                            room.status === 'occupied' ? 'bg-blue-500' : 'bg-amber-500'
                    }`}></div>
                </div>

                <div className="space-y-3 mb-6 flex-1">
                    <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300 bg-white/60 dark:bg-slate-800/50 p-2 rounded-lg">
                        <Users size={16} className="text-slate-400 dark:text-slate-500"/>
                        <span className="font-medium">{room.guest || "-"}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300 bg-white/60 dark:bg-slate-800/50 p-2 rounded-lg">
                        <Clock size={16} className="text-slate-400 dark:text-slate-500"/>
                        <span className="font-medium">{room.checkOut ? `Out: ${room.checkOut}` : "No schedule"}</span>
                    </div>
                </div>

                {room.status === 'dirty' ? (
                    <button 
                    onClick={() => toggleRoomStatus(room.id)}
                    className="w-full py-3 bg-white dark:bg-slate-800 border border-rose-200 dark:border-rose-900/30 text-rose-600 dark:text-rose-400 rounded-xl text-sm font-bold hover:bg-rose-600 hover:text-white dark:hover:bg-rose-500 flex justify-center items-center gap-2 transition-all shadow-sm"
                    >
                    <Brush size={16} /> Mark as Clean
                    </button>
                ) : room.status === 'clean' ? (
                    <div className="flex gap-2">
                        <button className="flex-1 py-3 bg-slate-50 dark:bg-slate-800 text-slate-400 dark:text-slate-500 rounded-xl text-sm font-bold cursor-default flex justify-center items-center gap-2">
                            <CheckCircle size={16} /> Ready
                        </button>
                        <button onClick={() => toggleRoomStatus(room.id)} className="px-3 py-3 bg-slate-50 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 rounded-xl transition-colors">
                            <Clock size={16} />
                        </button>
                    </div>
                ) : (
                    <button className="w-full py-3 bg-slate-100 dark:bg-slate-800 text-slate-400 dark:text-slate-500 rounded-xl text-sm font-medium cursor-not-allowed border border-transparent">
                        Currently In Use
                    </button>
                )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Housekeeping;