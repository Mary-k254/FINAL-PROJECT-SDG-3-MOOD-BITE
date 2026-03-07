import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Truck, ShieldCheck, Navigation } from 'lucide-react';

const Home: React.FC = () => {
  const navigate = useNavigate();

  const roles = [
    { title: 'Passenger', icon: <User size={40} />, path: '/passenger', color: 'bg-emerald-500' },
    { title: 'Driver', icon: <Truck size={40} />, path: '/driver', color: 'bg-blue-500' },
    { title: 'Manager', icon: <ShieldCheck size={40} />, path: '/manager', color: 'bg-purple-500' },
  ];

  const handleSelect = (path: string, role: string) => {
    localStorage.setItem('user', JSON.stringify({ name: `Guest ${role}`, role: role.toUpperCase(), id: '00000000-0000-0000-0000-000000000000' }));
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex flex-col items-center justify-center p-6">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-center mb-12"
      >
        <div className="flex items-center justify-center space-x-3 mb-4">
          <div className="bg-emerald-500 p-3 rounded-2xl shadow-[0_0_20px_rgba(16,185,129,0.3)]">
            <Navigation className="text-white" size={32} />
          </div>
          <h1 className="text-4xl font-black tracking-tighter">SMART<span className="text-emerald-500">BOOK</span></h1>
        </div>
        <p className="text-zinc-400 font-medium">Smart Booking Software for Public Transport</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        {roles.map((role, idx) => (
          <motion.button
            key={role.title}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleSelect(role.path, role.title)}
            className="bg-zinc-900 border border-white/5 p-8 rounded-[2.5rem] flex flex-col items-center space-y-4 hover:border-emerald-500/50 transition-colors shadow-2xl"
          >
            <div className={`${role.color} p-5 rounded-3xl text-white shadow-lg`}>
              {role.icon}
            </div>
            <h2 className="text-xl font-bold tracking-tight">{role.title} Portal</h2>
            <p className="text-zinc-500 text-sm text-center">Access the {role.title.toLowerCase()} dashboard and features.</p>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default Home;
