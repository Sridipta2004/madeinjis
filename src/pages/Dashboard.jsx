import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  TrendingUp, AlertTriangle, Percent, Building2,
  ArrowUpRight, ArrowDownRight, Upload, FileSearch,
} from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import PageHeader from '../components/PageHeader';
import AnimatedCounter from '../components/AnimatedCounter';
import { useAuth } from '../context/AuthContext';

const roiTrend = [
  { m: 'Jan', v: 10.2 }, { m: 'Feb', v: 10.8 }, { m: 'Mar', v: 11.1 },
  { m: 'Apr', v: 11.5 }, { m: 'May', v: 11.9 }, { m: 'Jun', v: 12.4 },
];

const stats = [
  { label: 'Portfolio ROI', value: 12.4, suffix: '%', change: '+2.1%', positive: true, icon: TrendingUp, description: 'Annual return on investment' },
  { label: 'Vacancy Risk', value: 'Medium', change: '2 leases expiring', positive: false, icon: AlertTriangle, description: 'Based on upcoming expirations' },
  { label: 'Rental Yield', value: 6.4, suffix: '%', change: '+0.3%', positive: true, icon: Percent, description: 'Blended portfolio yield' },
];

const properties = [
  { name: 'Downtown Tower', type: 'Office', roi: '14.2%', yield: '6.8%', vacancy: 'Low', occupancy: 94 },
  { name: 'Harbor Plaza', type: 'Retail', roi: '9.8%', yield: '5.2%', vacancy: 'Medium', occupancy: 82 },
  { name: 'Tech Park West', type: 'Industrial', roi: '16.1%', yield: '7.4%', vacancy: 'Low', occupancy: 97 },
  { name: 'Westside Mall', type: 'Retail', roi: '7.3%', yield: '4.9%', vacancy: 'High', occupancy: 71 },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Welcome back, ${user?.name?.split(' ')[0] || 'there'}`}
        subtitle="Portfolio overview and key performance metrics"
        actions={
          <>
            <Link to="/upload" className="btn-secondary !py-2 !px-4"><Upload className="h-4 w-4" /> Upload</Link>
            <Link to="/analysis" className="btn-primary !py-2 !px-4"><FileSearch className="h-4 w-4" /> Analysis</Link>
          </>
        }
      />

      <motion.div variants={container} initial="hidden" animate="show" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map(({ label, value, suffix, change, positive, icon: Icon, description }) => (
          <motion.div key={label} variants={item} className="stat-card group">
            <div className="flex items-center justify-between">
              <span className="stat-label">{label}</span>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-50 transition-transform duration-300 group-hover:scale-110">
                <Icon className="h-5 w-5 text-navy-600" />
              </div>
            </div>
            <span className="stat-value">
              {typeof value === 'number' ? (
                <AnimatedCounter value={value} suffix={suffix || ''} />
              ) : value}
            </span>
            <div className="flex items-center gap-1 text-sm">
              {positive ? <ArrowUpRight className="h-4 w-4 text-accent-green" /> : <ArrowDownRight className="h-4 w-4 text-accent-red" />}
              <span className={positive ? 'text-accent-green' : 'text-accent-red'}>{change}</span>
            </div>
            <p className="text-xs text-gray-400">{description}</p>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card lg:col-span-1"
        >
          <h2 className="text-sm font-semibold text-navy-900">ROI Trend</h2>
          <p className="text-xs text-gray-500">6-month portfolio performance</p>
          <ResponsiveContainer width="100%" height={160} className="mt-4">
            <AreaChart data={roiTrend}>
              <defs>
                <linearGradient id="roiGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2d6a4f" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#2d6a4f" stopOpacity={0} />
                </linearGradient>
              </defs>
              <Area type="monotone" dataKey="v" stroke="#2d6a4f" strokeWidth={2} fill="url(#roiGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card lg:col-span-2"
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-navy-900">Properties</h2>
            <span className="badge-gray">{properties.length} assets</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gray-200 text-xs font-medium uppercase tracking-wider text-gray-500">
                  <th className="pb-3 pr-4">Property</th>
                  <th className="pb-3 pr-4">Type</th>
                  <th className="pb-3 pr-4">ROI</th>
                  <th className="pb-3 pr-4">Yield</th>
                  <th className="pb-3 pr-4">Risk</th>
                  <th className="pb-3">Occupancy</th>
                </tr>
              </thead>
              <tbody>
                {properties.map((prop, i) => (
                  <motion.tr
                    key={prop.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.08 }}
                    className="border-b border-gray-50 transition-colors hover:bg-gray-50/50 last:border-0"
                  >
                    <td className="py-3.5 pr-4">
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-navy-400" />
                        <span className="font-medium text-navy-800">{prop.name}</span>
                      </div>
                    </td>
                    <td className="py-3.5 pr-4 text-gray-600">{prop.type}</td>
                    <td className="py-3.5 pr-4 font-semibold text-accent-green">{prop.roi}</td>
                    <td className="py-3.5 pr-4 text-gray-600">{prop.yield}</td>
                    <td className="py-3.5 pr-4">
                      <span className={prop.vacancy === 'High' ? 'badge-red' : prop.vacancy === 'Medium' ? 'badge-gray' : 'badge-green'}>
                        {prop.vacancy}
                      </span>
                    </td>
                    <td className="py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="progress-bar w-20">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${prop.occupancy}%` }}
                            transition={{ duration: 1, delay: 0.6 + i * 0.1 }}
                            className={`progress-bar-fill ${prop.occupancy >= 90 ? 'bg-accent-green' : prop.occupancy >= 80 ? 'bg-yellow-500' : 'bg-accent-red'}`}
                          />
                        </div>
                        <span className="text-xs font-medium text-gray-500">{prop.occupancy}%</span>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
