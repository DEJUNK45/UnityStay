import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  UserPlus, 
  Phone, 
  Mail, 
  MoreHorizontal, 
  X,
  Briefcase,
  Edit2
} from 'lucide-react';
import { Employee, EmployeeStatus } from '../types';

const INITIAL_EMPLOYEES: Employee[] = [
  { id: 1, name: "Aditya Wiguna", role: "General Manager", email: "aditya@unitystay.com", phone: "+62 812 3456 7890", status: "active", avatar: "AW", joinDate: "2022-01-15" },
  { id: 2, name: "Siti Rahma", role: "Housekeeping Lead", email: "siti@unitystay.com", phone: "+62 813 4567 8901", status: "active", avatar: "SR", joinDate: "2022-03-10" },
  { id: 3, name: "Budi Santoso", role: "Maintenance", email: "budi@unitystay.com", phone: "+62 811 2345 6789", status: "on_leave", avatar: "BS", joinDate: "2022-05-20" },
  { id: 4, name: "John Doe", role: "Receptionist", email: "john@unitystay.com", phone: "+62 819 8765 4321", status: "active", avatar: "JD", joinDate: "2023-01-05" },
  { id: 5, name: "Lina Kusuma", role: "Chef", email: "lina@unitystay.com", phone: "+62 856 7890 1234", status: "active", avatar: "LK", joinDate: "2023-02-15" },
];

const EmployeeBadge: React.FC<{ status: EmployeeStatus }> = ({ status }) => {
  const styles = {
    active: "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/30",
    on_leave: "bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-900/30",
    terminated: "bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-100 dark:border-slate-700",
  };
  
  const labels = {
    active: "Active",
    on_leave: "On Leave",
    terminated: "Terminated"
  };

  return (
    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${styles[status]}`}>
      {labels[status]}
    </span>
  );
};

const Employees: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<Employee>>({
    name: '',
    role: '',
    email: '',
    phone: '',
    status: 'active',
  });

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (employee?: Employee) => {
    if (employee) {
      setEditingEmployee(employee);
      setFormData(employee);
    } else {
      setEditingEmployee(null);
      setFormData({
        name: '',
        role: '',
        email: '',
        phone: '',
        status: 'active',
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingEmployee(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingEmployee) {
      // Edit
      setEmployees(employees.map(emp => emp.id === editingEmployee.id ? { ...emp, ...formData } as Employee : emp));
    } else {
      // Add
      const newId = Math.max(...employees.map(e => e.id)) + 1;
      const initials = formData.name?.split(' ').map((n: string) => n[0]).join('').substring(0, 2).toUpperCase() || 'U';
      const newEmployee: Employee = {
        id: newId,
        avatar: initials,
        joinDate: new Date().toISOString().split('T')[0],
        ...formData as Employee // simplified typing
      };
      setEmployees([...employees, newEmployee]);
    }
    handleCloseModal();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="space-y-8 animate-fade-in relative">
      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md border border-white/20 dark:border-slate-800 overflow-hidden">
             <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
               <h3 className="font-bold text-lg text-slate-800 dark:text-white">
                 {editingEmployee ? 'Edit Employee' : 'Add New Employee'}
               </h3>
               <button onClick={handleCloseModal} className="text-slate-400 hover:text-slate-600 dark:hover:text-white">
                 <X size={20} />
               </button>
             </div>
             
             <form onSubmit={handleSubmit} className="p-6 space-y-4">
               <div>
                 <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Full Name</label>
                 <input 
                   type="text" 
                   name="name"
                   required
                   value={formData.name}
                   onChange={handleInputChange}
                   className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 text-sm text-slate-700 dark:text-slate-200"
                   placeholder="e.g. John Doe"
                 />
               </div>

               <div>
                 <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Role / Position</label>
                 <div className="relative">
                   <Briefcase size={16} className="absolute left-3 top-3 text-slate-400" />
                   <input 
                     type="text" 
                     name="role"
                     required
                     value={formData.role}
                     onChange={handleInputChange}
                     className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 text-sm text-slate-700 dark:text-slate-200"
                     placeholder="e.g. Housekeeping"
                   />
                 </div>
               </div>

               <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Email</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 text-sm text-slate-700 dark:text-slate-200"
                      placeholder="email@company.com"
                    />
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Phone</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 text-sm text-slate-700 dark:text-slate-200"
                      placeholder="+62..."
                    />
                 </div>
               </div>

               <div>
                 <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">Employment Status</label>
                 <select 
                   name="status"
                   value={formData.status}
                   onChange={handleInputChange}
                   className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 text-sm text-slate-700 dark:text-slate-200 appearance-none"
                 >
                   <option value="active">Active</option>
                   <option value="on_leave">On Leave</option>
                   <option value="terminated">Terminated</option>
                 </select>
               </div>

               <div className="pt-4 flex gap-3">
                 <button 
                   type="button"
                   onClick={handleCloseModal}
                   className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold rounded-xl text-sm hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                 >
                   Cancel
                 </button>
                 <button 
                   type="submit"
                   className="flex-1 py-3 bg-indigo-600 text-white font-bold rounded-xl text-sm hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 dark:shadow-indigo-900/20"
                 >
                   {editingEmployee ? 'Save Changes' : 'Create Employee'}
                 </button>
               </div>
             </form>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Employees</h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Manage your team members and roles.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative group flex-1 md:flex-none">
             <Search className="absolute left-3 top-2.5 text-slate-400 dark:text-slate-500 group-focus-within:text-indigo-500 dark:group-focus-within:text-indigo-400 transition-colors" size={18}/>
             <input 
               type="text" 
               placeholder="Search employee..." 
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="pl-10 pr-4 py-2.5 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-transparent w-full md:w-64 transition-all shadow-sm text-slate-800 dark:text-slate-200" 
              />
          </div>
          <button 
            onClick={() => handleOpenModal()}
            className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-500/20 whitespace-nowrap flex items-center gap-2"
          >
            <UserPlus size={18} />
            Add Employee
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredEmployees.map((employee) => (
          <div key={employee.id} className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-md transition-all group relative">
             <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => handleOpenModal(employee)}
                  className="p-2 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 bg-slate-50 dark:bg-slate-800 rounded-lg"
                >
                  <Edit2 size={16} />
                </button>
             </div>
             
             <div className="flex items-start gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-indigo-500/20">
                  {employee.avatar}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-800 dark:text-white">{employee.name}</h3>
                  <p className="text-sm text-indigo-600 dark:text-indigo-400 font-medium mb-2">{employee.role}</p>
                  <EmployeeBadge status={employee.status} />
                </div>
             </div>

             <div className="space-y-3 pt-4 border-t border-slate-50 dark:border-slate-800/50">
               <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                 <Mail size={16} className="text-slate-300 dark:text-slate-600" />
                 <span>{employee.email}</span>
               </div>
               <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                 <Phone size={16} className="text-slate-300 dark:text-slate-600" />
                 <span>{employee.phone}</span>
               </div>
             </div>

             <div className="mt-4 pt-4 border-t border-slate-50 dark:border-slate-800/50 flex justify-between items-center text-xs text-slate-400">
                <span>Joined {employee.joinDate}</span>
                <span className="font-semibold text-slate-300 dark:text-slate-600">ID: #{employee.id.toString().padStart(3, '0')}</span>
             </div>
          </div>
        ))}
      </div>
      
      {filteredEmployees.length === 0 && (
        <div className="text-center py-20">
          <div className="w-16 h-16 bg-slate-50 dark:bg-slate-800/50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300 dark:text-slate-600">
            <Search size={32} />
          </div>
          <p className="text-slate-500 dark:text-slate-400">No employees found matching your search.</p>
        </div>
      )}
    </div>
  );
};

export default Employees;