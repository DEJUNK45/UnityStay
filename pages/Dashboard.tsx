import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Users, 
  AlertCircle, 
  Wallet, 
  Sparkles, 
  Loader2, 
  Calendar,
  Home,
  ChevronDown,
  BarChart3,
  LineChart,
  X,
  MoreHorizontal
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import { generateBusinessInsight } from '../services/geminiService';
import { RevenueData } from '../types';
import { useTheme } from '../context/ThemeContext';

// Mock Data Generator
const generateData = (range: string, type: string): RevenueData[] => {
  const months6 = ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
  const months12 = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov'];
  
  const selectedMonths = range === '1y' ? months12 : months6;
  
  return selectedMonths.map(month => {
    // Base values
    let baseRevenue = 150 + Math.random() * 200; // 150-350 range
    let baseOccupancy = 60 + Math.random() * 35; // 60-95% range

    // Apply modifiers based on Room Type filter
    if (type === 'premium') {
      baseRevenue *= 1.5;
      baseOccupancy += 5;
    } else if (type === 'standard') {
      baseRevenue *= 0.7;
      baseOccupancy -= 5;
    } else if (type === 'suite') {
      baseRevenue *= 2.0;
      baseOccupancy -= 10; // Suites might have slightly lower occupancy
    }

    // Seasonal adjustments (simulated)
    if (['Jul', 'Aug', 'Dec'].includes(month)) {
      baseRevenue *= 1.2;
      baseOccupancy = Math.min(baseOccupancy + 10, 100);
    }

    return {
      month,
      revenue: Math.round(baseRevenue),
      occupancy: Math.min(Math.round(baseOccupancy), 100)
    };
  });
};

const Dashboard: React.FC = () => {
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);
  const [isWithdrawing, setIsWithdrawing] = useState(false);
  const { isDark } = useTheme();

  // Filter States
  const [timeRange, setTimeRange] = useState('6m');
  const [roomType, setRoomType] = useState('all');
  const [activeMetric, setActiveMetric] = useState<'revenue' | 'occupancy'>('revenue');
  const [chartData, setChartData] = useState<RevenueData[]>([]);

  // Update data when filters change
  useEffect(() => {
    const data = generateData(timeRange, roomType);
    setChartData(data);
  }, [timeRange, roomType]);

  const handleGenerateInsight = async () => {
    setLoadingInsight(true);
    // Calculate average occupancy from current data
    const avgOcc = Math.round(chartData.reduce((acc, curr) => acc + curr.occupancy, 0) / chartData.length) + "%";
    const result = await generateBusinessInsight(chartData, avgOcc);
    setAiInsight(result);
    setLoadingInsight(false);
  };

  const handleWithdraw = () => {
    setIsWithdrawing(true);
    // Simulate API call delay
    setTimeout(() => {
      setIsWithdrawing(false);
      alert("Withdrawal request for IDR 125,000,000 has been successfully initiated. Funds will arrive within 24 hours.");
    }, 1500);
  };

  // Formatter for full values (Tooltips)
  const formatFullCurrency = (val: number) => 
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val * 1000000);

  // Formatter for compact UI (Cards, Axis)
  const formatCompactCurrency = (val: number) => {
    const amount = val * 1000000;
    if (amount >= 1000000000) {
      return `IDR ${(amount / 1000000000).toFixed(2)}B`;
    }
    if (amount >= 1000000) {
      return `IDR ${(amount / 1000000).toFixed(1)}M`;
    }
    return `IDR ${amount}`;
  };

  const totalRevenue = chartData.reduce((acc, curr) => acc + curr.revenue, 0);
  const avgOccupancy = Math.round(chartData.reduce((acc, curr) => acc + curr.occupancy, 0) / chartData.length);

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden bg-slate-900 rounded-3xl p-8 text-white shadow-xl shadow-slate-200 dark:shadow-none border border-slate-800 transition-all">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 translate-y-1/2 -translate-x-1/2"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-end gap-6">
          <div>
             <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 text-xs font-medium mb-3 backdrop-blur-md">Admin Dashboard</span>
             <h2 className="text-3xl font-bold mb-2 tracking-tight">Welcome back, Manager 👋</h2>
             <p className="text-slate-400 max-w-lg">Your property performance report shows a positive trend. Occupancy increased by 12% compared to last month.</p>
          </div>
          
          <div className="flex gap-4">
             <div className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10 min-w-[160px]">
               <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold mb-1">Dividends</p>
               <h3 className="text-xl font-bold">IDR 125M</h3>
             </div>
             <button 
                onClick={handleWithdraw}
                disabled={isWithdrawing}
                className="bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-500/70 disabled:cursor-not-allowed text-white px-6 py-4 rounded-2xl text-sm font-bold transition-all shadow-lg shadow-emerald-500/25 flex items-center gap-2 h-full min-w-[140px] justify-center"
             >
               {isWithdrawing ? <Loader2 size={18} className="animate-spin" /> : <Wallet size={18} />}
               <span>{isWithdrawing ? "Processing..." : "Withdraw"}</span>
             </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100/80 dark:border-slate-800 p-6 group hover:translate-y-[-2px] transition-all duration-300">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                    <TrendingUp size={22} />
                </div>
                <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2 py-1 rounded-lg">+12.5%</span>
            </div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Total Revenue ({timeRange})</p>
            <h3 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">{formatCompactCurrency(totalRevenue)}</h3>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100/80 dark:border-slate-800 p-6 group hover:translate-y-[-2px] transition-all duration-300">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                    <Users size={22} />
                </div>
            </div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Avg. Occupancy</p>
            <h3 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">{avgOccupancy}%</h3>
        </div>
        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100/80 dark:border-slate-800 p-6 group hover:translate-y-[-2px] transition-all duration-300">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 group-hover:scale-110 transition-transform">
                    <AlertCircle size={22} />
                </div>
            </div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-1">Expenses</p>
            <h3 className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">IDR 45.2M</h3>
        </div>
      </div>

      {/* Interactive Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100/80 dark:border-slate-800 p-6">
           
           {/* Analytics Header & Controls */}
           <div className="flex flex-col gap-6 mb-8">
             <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h3 className="text-lg font-bold text-slate-800 dark:text-white flex items-center gap-2">
                      Property Analytics
                      <button 
                        onClick={handleGenerateInsight}
                        disabled={loadingInsight}
                        className="ml-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 transition-colors hover:bg-indigo-200 dark:hover:bg-indigo-900/50"
                      >
                        {loadingInsight ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                        {loadingInsight ? "Analyzing..." : "Ask AI Insight"}
                      </button>
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Real-time performance metrics</p>
                </div>
                
                {/* Metric Toggles */}
                <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                    <button 
                        onClick={() => setActiveMetric('revenue')}
                        className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${activeMetric === 'revenue' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                    >
                        <BarChart3 size={14} /> Revenue
                    </button>
                    <button 
                        onClick={() => setActiveMetric('occupancy')}
                        className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${activeMetric === 'occupancy' ? 'bg-white dark:bg-slate-700 text-emerald-600 dark:text-emerald-400 shadow-sm' : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
                    >
                        <LineChart size={14} /> Occupancy
                    </button>
                </div>
             </div>

             {/* Filters */}
             <div className="flex flex-wrap gap-3 pb-4 border-b border-slate-100 dark:border-slate-800/50">
                 {/* Time Range Filter */}
                 <div className="relative">
                    <div className="absolute left-3 top-2.5 pointer-events-none text-slate-400">
                        <Calendar size={14} />
                    </div>
                    <select 
                        value={timeRange}
                        onChange={(e) => setTimeRange(e.target.value)}
                        className="pl-9 pr-8 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-lg appearance-none cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    >
                        <option value="6m">Last 6 Months</option>
                        <option value="1y">Year to Date</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-2.5 pointer-events-none text-slate-400" />
                 </div>

                 {/* Room Type Filter */}
                 <div className="relative">
                    <div className="absolute left-3 top-2.5 pointer-events-none text-slate-400">
                        <Home size={14} />
                    </div>
                    <select 
                        value={roomType}
                        onChange={(e) => setRoomType(e.target.value)}
                        className="pl-9 pr-8 py-2 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-lg appearance-none cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                    >
                        <option value="all">All Rooms</option>
                        <option value="premium">Premium</option>
                        <option value="standard">Standard</option>
                        <option value="suite">Suite</option>
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-2.5 pointer-events-none text-slate-400" />
                 </div>
             </div>
           </div>

           {/* AI Result Area */}
           {aiInsight && (
             <div className="mb-6 bg-indigo-50/50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800 rounded-xl p-4 text-sm text-slate-700 dark:text-slate-200 relative animate-fade-in">
               <button className="absolute top-3 right-3 text-indigo-300 hover:text-indigo-500 cursor-pointer" onClick={() => setAiInsight(null)}>
                 <X size={16} />
               </button>
               <div className="flex gap-3">
                 <div className="mt-1 min-w-[24px]">
                   <div className="w-6 h-6 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white shadow-sm">
                     <Sparkles size={12} />
                   </div>
                 </div>
                 <div className="prose prose-sm max-w-none dark:prose-invert">
                    <div className="font-bold text-indigo-900 dark:text-indigo-300 mb-1">Gemini Executive Summary</div>
                    <div style={{ whiteSpace: 'pre-line' }}>{aiInsight}</div>
                 </div>
               </div>
             </div>
           )}
           
           {/* Charts Container */}
           <div className="h-72 w-full animate-fade-in">
             <ResponsiveContainer width="100%" height="100%">
               {activeMetric === 'revenue' ? (
                   <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#6366f1" stopOpacity={0.2}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#334155" : "#f1f5f9"} />
                      <XAxis 
                        dataKey="month" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 12, fill: isDark ? '#94a3b8' : '#64748b' }} 
                        dy={10}
                      />
                      <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 12, fill: isDark ? '#94a3b8' : '#64748b' }} 
                        tickFormatter={(val) => `${val/1000}B`}
                      />
                      <Tooltip 
                        cursor={{ fill: isDark ? '#1e293b' : '#f8fafc' }}
                        contentStyle={{ 
                          borderRadius: '12px', 
                          border: 'none', 
                          boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                          backgroundColor: isDark ? '#1e293b' : '#ffffff',
                          color: isDark ? '#f8fafc' : '#1e293b'
                        }}
                        itemStyle={{ color: isDark ? '#e2e8f0' : '#1e293b' }}
                        formatter={(value: number) => [formatFullCurrency(value), 'Revenue']}
                      />
                      <Bar dataKey="revenue" radius={[6, 6, 0, 0]} barSize={40}>
                        {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill="url(#colorRevenue)" className="hover:opacity-80 transition-opacity cursor-pointer" />
                        ))}
                      </Bar>
                   </BarChart>
               ) : (
                   <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorOccupancy" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#334155" : "#f1f5f9"} />
                      <XAxis 
                        dataKey="month" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{ fontSize: 12, fill: isDark ? '#94a3b8' : '#64748b' }} 
                        dy={10}
                      />
                      <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        domain={[0, 100]}
                        tick={{ fontSize: 12, fill: isDark ? '#94a3b8' : '#64748b' }} 
                      />
                      <Tooltip 
                        contentStyle={{ 
                          borderRadius: '12px', 
                          border: 'none', 
                          boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                          backgroundColor: isDark ? '#1e293b' : '#ffffff',
                          color: isDark ? '#f8fafc' : '#1e293b'
                        }}
                        formatter={(value: number) => [`${value}%`, 'Occupancy']}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="occupancy" 
                        stroke="#10b981" 
                        strokeWidth={3}
                        fillOpacity={1} 
                        fill="url(#colorOccupancy)" 
                      />
                   </AreaChart>
               )}
             </ResponsiveContainer>
           </div>
        </div>

        {/* Timeline List (unchanged but wrapped in layout) */}
        <div className="flex flex-col gap-6">
           <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100/80 dark:border-slate-800 p-6 flex-1 flex flex-col">
             <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-slate-800 dark:text-white">Approval Request</h3>
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
             </div>
             <div className="flex-1 space-y-4">
               {[
                 { item: "Replace AC Compressor Villa 3", cost: "IDR 2.5M", req: "Budi (Maintenance)", time: "10:30 AM" },
                 { item: "Repaint Front Gate", cost: "IDR 1.2M", req: "Siti (HK)", time: "Yesterday" },
               ].map((item, idx) => (
                 <div key={idx} className="relative pl-6 pb-4 border-l-2 border-slate-100 dark:border-slate-800 last:border-0 last:pb-0 group">
                   <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 border-white dark:border-slate-900 bg-amber-400 shadow-sm"></div>
                   <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl hover:bg-white dark:hover:bg-slate-800/80 hover:shadow-md transition-all border border-transparent hover:border-slate-100 dark:hover:border-slate-700 cursor-pointer">
                        <div className="flex justify-between items-start mb-1">
                            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{item.time}</span>
                            <MoreHorizontal size={14} className="text-slate-300 dark:text-slate-500" />
                        </div>
                        <h4 className="font-bold text-sm text-slate-800 dark:text-slate-200 mb-1">{item.item}</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">by {item.req}</p>
                        <div className="flex items-center gap-2">
                             <span className="text-indigo-600 dark:text-indigo-300 font-bold text-sm bg-indigo-50 dark:bg-indigo-900/30 px-2 py-0.5 rounded">{item.cost}</span>
                        </div>
                   </div>
                 </div>
               ))}
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;