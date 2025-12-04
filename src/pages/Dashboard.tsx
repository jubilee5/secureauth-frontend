import React, { useState, type FC } from 'react';
import {
  Home, Users, Key, ListChecks, Settings, Shield, Search, Menu, X, UserCheck, Zap, Lock, MessageSquare, ChevronLeft,
  MessageSquare as ChatIcon, Shield as ShieldIcon,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
    ResponsiveContainer, 
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, 
    PieChart, Pie, Cell, 
    type PieLabelRenderProps
} from 'recharts';

//Type Definitions
interface NavItem { name: string; icon: FC<React.SVGProps<SVGSVGElement>>; href: string; current: boolean; }
interface PrimaryStat { value: string; description: string; }
interface SecondaryStat { icon: FC<React.SVGProps<SVGSVGElement>>; value: string; label: string; iconBgColor: string; iconTextColor: string; }
interface StatGroup { mainTitle: string; primary: PrimaryStat; secondary: SecondaryStat[]; }

interface ChartPayload {
    name: string;
    value: string | number;
    color: string;
    dataKey?: string;
    payload?: boolean; 
    unit?: string;
}

interface CustomTooltipProps {
    active?: boolean;
    payload?: ChartPayload[];
    label?: string | number;
}

const CustomTooltip: FC<CustomTooltipProps> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <Card className="p-2 text-xs">
          <p className="font-semibold">{`Month: ${label}`}</p>
          {payload.map((p, index: number) => (
            <p key={index} style={{ color: p.color }}>
              {`${p.name}: ${p.value}`}
            </p>
          ))}
        </Card>
      );
    }
    return null;
};

//Mock Data
const navigation: NavItem[] = [
  { name: 'Dashboard', icon: Home, href: '#', current: true },
  { name: 'User Management', icon: Users, href: '#', current: false },
  { name: 'Roles & Access', icon: ListChecks, href: '#', current: false },
  { name: 'Audit & Activity', icon: MessageSquare, href: '#', current: false },
  { name: 'API Key Management', icon: Key, href: '#', current: false },
  { name: 'System Settings', icon: Settings, href: '#', current: false },
];

const dashboardStats: StatGroup[] = [
  {
    mainTitle: 'New Sign-ups',
    primary: { value: '4.5K', description: 'Since last month' },
    secondary: [
      { icon: UserCheck, value: '1.2K', label: 'Since last month', iconBgColor: 'bg-blue-200/50', iconTextColor: 'text-blue-600' },
      { icon: ChatIcon, value: '353', label: 'Failed / Total', iconBgColor: 'bg-red-200/50', iconTextColor: 'text-red-600' },
    ],
  },
  {
    mainTitle: 'Active Sessions',
    primary: { value: '1.2M', description: 'Current utilization' },
    secondary: [
      { icon: Zap, value: '78K', label: 'Failed / Total', iconBgColor: 'bg-yellow-200/50', iconTextColor: 'text-yellow-600' },
      { icon: ShieldIcon, value: '23', label: 'High-risk flagged', iconBgColor: 'bg-green-200/50', iconTextColor: 'text-green-600' },
    ],
  },
];

const chartData = [
  { name: 'Jan', Feignt: 24, Ebeert: 20 },
  { name: 'Feb', Feignt: 13, Ebeert: 22 },
  { name: 'Mar', Feignt: 98, Ebeert: 32 },
  { name: 'Apr', Feignt: 39, Ebeert: 17 },
  { name: 'May', Feignt: 80, Ebeert: 40 },
  { name: 'Jun', Feignt: 50, Ebeert: 60 },
  { name: 'Jul', Feignt: 43, Ebeert: 21 },
  { name: 'Aug', Feignt: 65, Ebeert: 45 },
];

const authMethodData = [
  { name: 'SSO/OAuth', value: 471, color: '#3b82f6' },
  { name: 'Tgh-risk Total', value: 353, color: '#f87171' },
  { name: 'Current', value: 176, color: '#fbbf24' },
];

const DashboardPanel: FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <Card className="flex flex-col">
    <CardHeader className="border-b">
      <CardTitle>{title}</CardTitle>
    </CardHeader>
    <CardContent className="p-6">
      {children}
    </CardContent>
  </Card>
);

// Navigation sidebar.
const Sidebar: FC<{
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}> = ({ isOpen, setIsOpen, isCollapsed, setIsCollapsed }) => (
  <>
    {/* Mobile Overlay */}
    {isOpen && (
      <div
        className="fixed inset-0 z-30 bg-gray-900 bg-opacity-75 md:hidden transition-opacity"
        onClick={() => setIsOpen(false)}
      ></div>
    )}

    {/* Sidebar Content */}
    <div
      className={`fixed top-0 left-0 h-full ${isCollapsed ? 'w-20' : 'w-64'} bg-white border-r border-gray-200 p-4 transition-all duration-300 ease-in-out z-50
        ${isOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}
        md:translate-x-0 md:relative md:shadow-none md:z-10`}
    >
      {/* Collapse*/}
      <div className="flex justify-between items-center mb-6">
        <div className={`flex items-center space-x-2 transition-opacity duration-300 ${isCollapsed ? 'opacity-0 w-0' : 'opacity-100 w-auto'}`}>
          <Shield className="w-6 h-6 text-blue-600" />
          <span className="text-xl font-bold text-gray-800">SecureAuth</span>
        </div>
        
        {/* Mobile Close Button */}
        <button className={`p-2 md:hidden text-gray-500 hover:text-gray-900 rounded-lg ${isCollapsed ? 'hidden' : 'block'}`} onClick={() => setIsOpen(false)}>
          <X className="w-6 h-6" />
        </button>

        {/* Desktop Collapse Toggle Button  */}
        <button
            className={`hidden md:block p-2 text-gray-500 hover:bg-gray-100 rounded-full transition-transform duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50 ${isCollapsed ? 'mx-auto' : 'mr-0'}`}
            onClick={() => setIsCollapsed(!isCollapsed)}
        >
            <ChevronLeft className={`w-6 h-6 transform transition-transform duration-300 ${isCollapsed ? 'rotate-180' : 'rotate-0'}`} />
        </button>

      </div>

      {/* User Profile */}
      <div className={`flex items-center p-3 mb-6 bg-blue-50 rounded-lg border border-blue-100 ${isCollapsed ? 'justify-center' : 'justify-start'}`}>
        <img
          className="h-6 w-6 rounded-full object-cover ring-2 ring-blue-500 shrink-0"
          src={`https://placehold.co/100x100/3b82f6/ffffff?text=JF`}
          alt="User Avatar"
          onError={(e) => {
            (e.target as HTMLImageElement).onerror = null;
            (e.target as HTMLImageElement).src = `https://placehold.co/100x100/3b82f6/ffffff?text=JF`;
          }}
        />
        <div className={`ml-3 overflow-hidden transition-all duration-300 ${isCollapsed ? 'w-0 opacity-0 hidden' : 'w-auto opacity-100 block'}`}>
          <p className="text-sm font-semibold text-gray-900">Jaydon Frankie</p>
          <p className="text-xs text-blue-600">Admin</p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="space-y-1">
        {navigation.map((item) => (
          <Button
            key={item.name}
            variant={item.current ? "default" : "ghost"}
            className={`w-full justify-start text-sm ${isCollapsed ? 'px-0 justify-center' : 'px-3 justify-start'}`}
            asChild
          >
            <a href={item.href}>
              <item.icon className={`h-5 w-5 shrink-0 ${!isCollapsed ? 'mr-3' : ''}`} aria-hidden="true" />
              <span className={`transition-opacity duration-300 whitespace-nowrap ${isCollapsed ? 'opacity-0 w-0' : 'opacity-100 w-auto'}`}>
                {item.name}
              </span>
            </a>
          </Button>
        ))}
      </nav>
    </div>
  </>
);


// Renders the primary stat group card structure.

const StatGroupCard: FC<StatGroup> = ({ mainTitle, primary, secondary }) => {
    const Icon1 = secondary[0].icon;
    const Icon2 = secondary[1].icon;

    return (
      <Card className="p-0 border-none shadow-none bg-gray-50">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-gray-200">
          
          {/* Primary Stat Block  */}
          <div className="md:col-span-1 p-4 flex flex-col justify-between">
              <div>
                  <h4 className="text-lg font-semibold text-gray-900">{mainTitle}</h4>
                  <p className="text-sm text-gray-500 mb-4">Value</p>
              </div>
              <div className='flex items-center space-x-4'>
                <p className="text-4xl font-extrabold text-gray-900">{primary.value}</p>
                <Lock className='w-6 h-6 text-gray-500' />
              </div>
              <p className="text-xs text-gray-500 mt-2">{primary.description}</p>
          </div>

          {/* Secondary Stats Group */}
          <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-gray-200 p-4">
            
              {/* Secondary Stat 1 */}
              <div className="flex items-center space-x-3 pr-3 pb-4 sm:pb-0">
                  <div className={`p-3 rounded-xl ${secondary[0].iconBgColor} ${secondary[0].iconTextColor} shrink-0`}>
                      <Icon1 className="w-6 h-6" />
                  </div>
                  <div>
                      <p className="text-2xl font-bold text-gray-900">{secondary[0].value}</p>
                      <p className="text-xs text-gray-500">{secondary[0].label}</p>
                  </div>
              </div>

              {/* Secondary Stat 2  */}
              <div className="flex items-center space-x-3 pl-3 pt-4 sm:pt-0">
                  <div className={`p-3 rounded-xl ${secondary[1].iconBgColor} ${secondary[1].iconTextColor} shrink-0`}>
                      <Icon2 className="w-6 h-6" />
                  </div>
                  <div>
                      <p className="text-2xl font-bold text-gray-900">{secondary[1].value}</p>
                      <p className="text-xs text-gray-500">{secondary[1].label}</p>
                  </div>
              </div>
          </div>

          {/* Placeholder for Session Activity Data */}
          <div className="md:col-span-1 flex flex-col justify-center p-4">
              <h4 className="text-sm font-semibold uppercase text-gray-500">Session Activity Data</h4>
              <p className="text-xs text-green-500 mt-1">math cned</p>
              <div className='flex space-x-3 mt-2'>
                  <span className='flex items-center text-xs text-gray-500'><span className='w-2 h-2 bg-blue-600 rounded-full mr-1'></span> Feignt</span>
                  <span className='flex items-center text-xs text-gray-500'><span className='w-2 h-2 bg-blue-400 rounded-full mr-1'></span> Eb/eert</span>
              </div>
          </div>
        </div>
      </Card>
    );
};

// Line Chart Component

const ActivityLineChart: FC = () => {
//   interface TooltipProps {
//   active?: boolean;
//   payload?: Array<{ name: string; value: string | number; color: string }>;
//   label?: string | number;
// }
//     const CustomTooltip: FC<TooltipProps> = ({ active, payload, label }) => {
//         if (active && payload && payload.length) {
//           return (
//             <Card className="p-2 text-xs">
//               <p className="font-semibold">{`Month: ${label}`}</p>
//               {payload.map((p, index: number) => (
//                 <p key={index} style={{ color: p.color }}>
//                   {`${p.name}: ${p.value}`}
//                 </p>
//               ))}
//             </Card>
//           );
//         }
//         return null;
//     };
   return (
      <DashboardPanel title="Session Activity Data">
        <div className='h-80 w-full'>
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis dataKey="name" stroke="#6b7280" tickLine={false} axisLine={false} />
                    <YAxis stroke="#6b7280" tickLine={false} axisLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend />
                    <Line type="monotone" dataKey="Feignt" stroke="#3b82f6" activeDot={{ r: 8 }} strokeWidth={2} />
                    <Line type="monotone" dataKey="Ebeert" stroke="#60a5fa" activeDot={{ r: 8 }} strokeWidth={2} />
                </LineChart>
            </ResponsiveContainer>
        </div>
      </DashboardPanel>
    );
};



 // Pie Chart Component using Recharts
const AuthMethodPieChart: FC = () => {
  const COLORS = authMethodData.map(d => d.color);
  
  const RADIAN = Math.PI / 180;
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }:PieLabelRenderProps) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-(midAngle ?? 0) * RADIAN);
    const y = cy + radius * Math.sin(-(midAngle ?? 0) * RADIAN);

    return (
      <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central">
        {`${((percent ?? 0) * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <DashboardPanel title="Auth Method Data">
      <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
        
        {/* Mock Pie Chart */}
        <div className="w-full sm:w-1/2 flex justify-center order-1 sm:order-2">
            <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                    <Pie
                        data={authMethodData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={5}
                        dataKey="value"
                        labelLine={false}
                        label={renderCustomizedLabel}
                    >
                        {authMethodData.map((_entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip />
                </PieChart>
            </ResponsiveContainer>
        </div>

        {/* Legend  */}
        <div className="w-full sm:w-1/2 flex flex-col items-start space-y-2 order-2 sm:order-1">
          <h4 className='text-sm font-semibold uppercase text-gray-500'>User name</h4>
          {authMethodData.map((item, index) => (
            <div key={index} className="flex items-center text-sm">
              <span className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></span>
              <div className='flex flex-col'>
                <span className="text-gray-700 font-medium">{item.name}</span>
                <span className="text-xs text-gray-500 font-semibold">{item.value}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardPanel>
  );
};

const App: FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false); 
  const leftPaddingClass = isCollapsed ? 'md:pl-20' : 'md:pl-64';

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  function setIsOpen(_arg0: boolean): void {
    throw new Error('Function not implemented.');
  }

  // Removed unused setIsOpen function

  return (
    <div className="flex h-screen bg-gray-100 font-inter"> 
      {/* Sidebar */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen}
        isCollapsed={isCollapsed} 
        setIsCollapsed={setIsCollapsed} 
      />
      {/*  Dynamic left padding  */}
      <div className={`flex flex-col flex-1 overflow-y-auto transition-all duration-300 ${leftPaddingClass}`}>
        
        {/* Header*/}
        <header className="sticky top-0 z-20 flex items-center justify-between h-16 px-4 bg-white border-b border-gray-200 shadow-sm">
            {/* Left Side (Mobile menu button) */}
            <div className="flex items-center space-x-2 sm:space-x-4 shrink-0">
                <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsOpen(true)}>
                    <Menu className="w-6 h-6" />
                </Button>
            </div>

            {/* Right Side (Icons and Profile) */}
            <div className="flex items-center space-x-4 shrink-0">
                <Button variant="ghost" size="icon" className="hidden md:inline-flex">
                    <Search className="w-6 h-6" />
                </Button>
                {/* Profile Avatar  */}
                <div className="sm:flex items-center space-x-2 cursor-pointer">
                    <img
                        className="h-7 w-7 rounded-full object-cover ring-2 ring-gray-200"
                        src={`https://placehold.co/100x100/3b82f6/ffffff?text=JF`}
                        alt="User Avatar"
                    />
                </div>
            </div>
        </header>


        {/* Dashboard Content  */}
        <main className="flex-1 p-4 md:px-8 md:py-8 bg-gray-100"> 
          <Card 
            className="p-0 border-2 shadow-xl w-full"
          > 

            {/* Dashboard Header/Welcome Section  */}
            <div className="p-6 md:p-8 border-b border-gray-200">
              <h1 className="text-3xl font-bold text-gray-900">SecureAuth Dashboard</h1>
              <p className="text-gray-600 mt-1">Snapshot of your system performance and security metrics.</p>
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-1 divide-y divide-gray-200 p-6 md:p-8">
              {dashboardStats.map((group, index) => (
                <div key={index} className='py-4 first:pt-0 last:pb-0'>
                    <StatGroupCard {...group} />
                </div>
              ))}
            </div>

            {/* Charts Section  */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 p-6 md:p-8 border-t border-gray-200">
              <ActivityLineChart />
              <AuthMethodPieChart />
            </div>

            {/* Audit Logs Table */}
            <div className="p-6 md:p-8 border-t border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Latest Audit Logs</h2>
              <Card className='p-0 border-gray-200'>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[150px]">Timestamp</TableHead>
                      <TableHead>User ID</TableHead>
                      <TableHead>Action</TableHead>
                      <TableHead className="text-right">Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">2025-01-20 10:30:45</TableCell>
                      <TableCell>user-1001</TableCell>
                      <TableCell>LOGIN_SUCCESS</TableCell>
                      <TableCell className="text-right">
                        <span className="inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800 px-2 py-0.5">Completed</span>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">2025-01-20 10:29:12</TableCell>
                      <TableCell>user-2045</TableCell>
                      <TableCell>PASSWORD_RESET</TableCell>
                      <TableCell className="text-right">
                         <span className="inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800 px-2 py-0.5">Processing</span>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </Card>
            </div>

          </Card> 
        </main>
      </div>
    </div>
  );
};

export default App;