import { 
  BarChart3, Calendar, CheckCircle2, Clock, 
  TrendingUp, Users, Zap, BookOpen, ChevronRight,
  ShieldCheck, MessageCircle, Info
} from 'lucide-react';
import { Card, Button } from '../components/ui-core';
import { motion } from 'motion/react';

export function ParentDashboard() {
  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar (Simplified) */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 hidden lg:flex flex-col p-6 sticky top-0 h-screen text-white">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 rounded-lg gradient-purple flex items-center justify-center">
            <Zap size={20} fill="white" />
          </div>
          <span className="text-xl font-bold tracking-tight">GROWTH HUB</span>
        </div>

        <div className="mb-8">
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-4">Parent Portal</p>
          <nav className="space-y-2">
            <ParentSidebarLink icon={<Layout size={20} />} label="Child Progress" active />
            <ParentSidebarLink icon={<BarChart3 size={20} />} label="Exam Scores" />
            <ParentSidebarLink icon={<Clock size={20} />} label="Study Timer" />
            <ParentSidebarLink icon={<MessageCircle size={20} />} label="Teacher Chat" />
          </nav>
        </div>

        <div className="mt-auto bg-slate-800 p-4 rounded-xl">
           <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-brand-purple flex items-center justify-center font-bold">JD</div>
              <div>
                <p className="text-sm font-bold">John Doe</p>
                <p className="text-[10px] text-slate-400">Premium Account</p>
              </div>
           </div>
           <Button variant="ghost" className="w-full text-xs text-slate-300 hover:text-white justify-start px-2">Log out</Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10">
        <header className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-brand-purple font-bold text-sm mb-1">
              <ShieldCheck size={16} />
              <span>Secure Parent Monitoring</span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900">Moksh's Learning Path</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100 flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                <Users size={16} className="text-slate-500" />
              </div>
              <select className="bg-transparent border-none focus:ring-0 text-sm font-bold text-slate-700 outline-none">
                <option>Moksh Dutta (Class 10)</option>
                <option>Add another child</option>
              </select>
            </div>
          </div>
        </header>

        {/* Overview Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">
          <Card className="border-l-4 border-l-brand-purple">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-bold text-slate-500">Weekly Activity</p>
              <TrendingUp className="text-green-500" size={18} />
            </div>
            <div className="flex items-end gap-2">
              <p className="text-3xl font-black text-slate-900">14.5 hrs</p>
              <span className="text-xs font-bold text-green-500 mb-1">+15% vs last week</span>
            </div>
          </Card>
          
          <Card className="border-l-4 border-l-brand-cyan">
             <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-bold text-slate-500">Concept Mastery</p>
              <CheckCircle2 className="text-brand-cyan" size={18} />
            </div>
            <div className="flex items-end gap-2">
              <p className="text-3xl font-black text-slate-900">82%</p>
              <span className="text-xs font-bold text-slate-400 mb-1">Target: 90%</span>
            </div>
          </Card>

          <Card className="border-l-4 border-l-brand-yellow">
             <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-bold text-slate-500">Upcoming Tests</p>
              <Calendar className="text-brand-yellow" size={18} />
            </div>
            <div className="flex items-end gap-2">
              <p className="text-3xl font-black text-slate-900">02</p>
              <span className="text-xs font-bold text-slate-400 mb-1">Next: Math (Monday)</span>
            </div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Detailed Progress Table */}
          <Card>
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
              <BookOpen size={20} className="text-brand-purple" />
              Subject Performance
            </h3>
            <div className="space-y-6">
              <SubjectProgress name="Physics" progress={88} status="Excellent" color="bg-brand-purple" />
              <SubjectProgress name="Mathematics" progress={72} status="Improving" color="bg-brand-cyan" />
              <SubjectProgress name="Chemistry" progress={92} status="Mastery" color="bg-brand-yellow" />
              <SubjectProgress name="Biology" progress={64} status="Needs Attention" color="bg-slate-400" />
            </div>
          </Card>

          {/* Daily Schedule */}
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold">Recent Learning Session</h3>
              <Info size={16} className="text-slate-400" />
            </div>
            <div className="relative pl-6 border-l-2 border-slate-100 space-y-8">
              <TimelineItem 
                time="Today, 4:30 PM" 
                title="Watched 'Quantum Theories'" 
                duration="22 mins" 
                xp="+120 XP" 
                active 
              />
              <TimelineItem 
                time="Today, 3:15 PM" 
                title="Completed Quiz: Newton's Laws" 
                duration="15 mins" 
                xp="8/10 Score" 
              />
              <TimelineItem 
                time="Yesterday" 
                title="Practice Test: Motion in 2D" 
                duration="45 mins" 
                xp="85% Score" 
              />
            </div>
            <Button variant="outline" className="w-full mt-8 text-sm">Download Weekly Report</Button>
          </Card>
        </div>
      </main>
    </div>
  );
}

function SubjectProgress({ name, progress, status, color }: { name: string, progress: number, status: string, color: string }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <span className="font-bold text-slate-700">{name}</span>
        <span className={cn("text-[10px] font-bold px-2 py-0.5 rounded-full", 
          status === 'Excellent' ? 'bg-purple-100 text-brand-purple' :
          status === 'Mastery' ? 'bg-yellow-100 text-yellow-600' :
          status === 'Improving' ? 'bg-cyan-100 text-brand-cyan' : 'bg-slate-100 text-slate-500'
        )}>{status}</span>
      </div>
      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={cn("h-full", color)} 
        />
      </div>
    </div>
  );
}

function TimelineItem({ time, title, duration, xp, active = false }: { time: string, title: string, duration: string, xp: string, active?: boolean }) {
  return (
    <div className="relative">
      <div className={cn(
        "absolute -left-[31px] top-1 w-4 h-4 rounded-full border-4 border-white shadow-sm",
        active ? "bg-brand-cyan" : "bg-slate-200"
      )} />
      <div>
        <p className="text-xs font-bold text-slate-400 mb-1">{time}</p>
        <p className="text-sm font-bold text-slate-800">{title}</p>
        <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
          <span className="flex items-center gap-1"><Clock size={12} /> {duration}</span>
          <span className="flex items-center gap-1 font-bold text-brand-purple lowercase italic">{xp}</span>
        </div>
      </div>
    </div>
  );
}

function ParentSidebarLink({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button className={cn(
      "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
      active ? "bg-brand-purple text-white shadow-lg shadow-brand-purple/20" : "text-slate-400 hover:text-white hover:bg-slate-800"
    )}>
      {icon}
      {label}
    </button>
  );
}

function Layout({ children }: { children: React.ReactNode }) {
  return <div className="flex items-center gap-2">{children}</div>;
}
