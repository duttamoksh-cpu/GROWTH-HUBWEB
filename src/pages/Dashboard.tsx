import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Users, BookOpen, GraduationCap, ChevronRight, Play, Star, Zap, 
  CheckCircle2, Search, Bell, Settings, Award, Flame, Calendar,
  PieChart, ArrowUpRight, TrendingUp, Clock
} from 'lucide-react';
import { Button, Card } from '../components/ui-core';
import confetti from 'canvas-confetti';

export function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const handleCelebrate = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#813588', '#00C2FF', '#FFC107']
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-100 hidden lg:flex flex-col p-6 sticky top-0 h-screen">
        <div className="flex items-center gap-2 mb-10">
          <div className="w-8 h-8 rounded-lg gradient-purple flex items-center justify-center text-white">
            <Zap size={20} fill="white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-brand-purple">GROWTH <span className="text-brand-cyan">HUB</span></span>
        </div>

        <nav className="flex-1 space-y-2">
          <SidebarLink icon={<Layout size={20} />} label="Dashboard" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
          <SidebarLink icon={<BookOpen size={20} />} label="My Courses" active={activeTab === 'courses'} onClick={() => setActiveTab('courses')} />
          <SidebarLink icon={<Award size={20} />} label="Achievements" />
          <SidebarLink icon={<Calendar size={20} />} label="Schedule" />
          <SidebarLink icon={<PieChart size={20} />} label="Analytics" />
          <SidebarLink icon={<Users size={20} />} label="Study Groups" />
        </nav>

        <div className="mt-auto">
          <div className="bg-brand-purple/5 p-4 rounded-xl mb-4 text-center">
            <p className="text-xs font-bold text-brand-purple uppercase mb-2">Pro Plan</p>
            <p className="text-[10px] text-slate-500 mb-3 leading-tight">Unlock all 3D visual concepts & mock tests</p>
            <Button size="sm" className="w-full text-xs">Upgrade Now</Button>
          </div>
          <SidebarLink icon={<Settings size={20} />} label="Settings" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900">Welcome back, Moksh! 👋</h1>
            <p className="text-slate-500">Master today's goal: Quantum Mechanics Intro</p>
          </div>
          
          <div className="flex items-center gap-4 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search topics..." 
                className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-purple/20 transition-all text-sm"
              />
            </div>
            <button className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-all relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="w-10 h-10 rounded-xl bg-brand-purple text-white flex items-center justify-center font-bold">
              M
            </div>
          </div>
        </header>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          <StatCard icon={<Flame className="text-orange-500" />} label="Streak" value="12 Days" color="bg-orange-50" />
          <StatCard icon={<Zap className="text-brand-cyan" />} label="XP Points" value="2,450" color="bg-cyan-50" />
          <StatCard icon={<Award className="text-brand-yellow" />} label="Badges" value="8" color="bg-yellow-50" />
          <StatCard icon={<Clock className="text-purple-500" />} label="Study Time" value="48.5h" color="bg-purple-50" />
        </div>

        {/* Dashboard Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            {/* Continue Learning */}
            <section>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-slate-900">Continue Learning</h2>
                <button className="text-sm font-bold text-brand-purple">View All</button>
              </div>
              <Card className="group cursor-pointer">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-48 aspect-video rounded-xl bg-slate-100 overflow-hidden relative">
                    <img 
                      src="https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=400" 
                      alt="Physics" 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:opacity-100 opacity-0 transition-opacity">
                      <Play fill="white" size={32} />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-brand-purple mb-2 uppercase tracking-wider">
                      <Clock size={14} /> 12 mins left
                    </div>
                    <h3 className="text-xl font-bold mb-2">Molecular Structure & Bonding</h3>
                    <p className="text-slate-500 text-sm mb-4">Chapter 4: The world of atoms and their invisible connections.</p>
                    <div className="space-y-2">
                       <div className="flex justify-between items-end">
                        <span className="text-xs font-bold text-slate-400">Progress</span>
                        <span className="text-sm font-bold text-slate-900">75%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: '75%' }} className="h-full gradient-purple" />
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </section>

            {/* Recommended Quizzes */}
            <section>
              <h2 className="text-xl font-bold text-slate-900 mb-4">Quick Quizzes</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <QuizCard title="Organic Chemistry" questions={15} time="10m" color="bg-cyan-500" onStart={handleCelebrate} />
                <QuizCard title="Newton's Laws" questions={10} time="8m" color="bg-brand-purple" onStart={handleCelebrate} />
              </div>
            </section>
          </div>

          <div className="space-y-8">
            {/* Leaderboard */}
            <section>
              <Card>
                <div className="flex items-center gap-2 mb-6 text-brand-purple">
                  <TrendingUp size={24} />
                  <h3 className="text-lg font-bold">Class Leaderboard</h3>
                </div>
                <div className="space-y-4">
                  <LeaderboardItem rank={1} name="Aarav S." points="3,200" isCurrentUser={false} />
                  <LeaderboardItem rank={2} name="Sanya K." points="2,850" isCurrentUser={false} />
                  <LeaderboardItem rank={3} name="Moksh D." points="2,450" isCurrentUser={true} />
                  <LeaderboardItem rank={4} name="Isha R." points="2,100" isCurrentUser={false} />
                </div>
                <Button variant="ghost" className="w-full mt-6 text-sm">View Rankings</Button>
              </Card>
            </section>

            {/* Daily Goal */}
            <section>
              <Card className="gradient-purple text-white border-0">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="font-bold text-lg">Daily Goal</h3>
                  <div className="p-2 bg-white/20 rounded-lg">
                    <Zap size={20} />
                  </div>
                </div>
                <div className="text-center py-6">
                  <div className="relative inline-block">
                    <svg className="w-32 h-32 transform -rotate-90">
                      <circle cx="64" cy="64" r="56" className="stroke-white/20 fill-none" strokeWidth="8" />
                      <motion.circle 
                        cx="64" cy="64" r="56" 
                        className="stroke-white fill-none" 
                        strokeWidth="8" 
                        strokeDasharray={351.85}
                        initial={{ strokeDashoffset: 351.85 }}
                        animate={{ strokeDashoffset: 351.85 * (1 - 0.7) }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <p className="text-2xl font-black">70%</p>
                      <p className="text-[10px] uppercase font-bold text-white/70">Done</p>
                    </div>
                  </div>
                </div>
                <p className="text-center text-sm text-white/80 mb-6">You're just 1 lesson away from hititng your goal!</p>
                <Button variant="secondary" className="w-full" onClick={handleCelebrate}>Finish Goal</Button>
              </Card>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}

function SidebarLink({ icon, label, active = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
        active 
          ? "bg-brand-purple text-white shadow-lg shadow-brand-purple/20" 
          : "text-slate-500 hover:bg-slate-50 hover:text-brand-purple"
      )}
    >
      {icon}
      {label}
    </button>
  );
}

function StatCard({ icon, label, value, color }: { icon: React.ReactNode, label: string, value: string, color: string }) {
  return (
    <Card className="flex flex-col items-center justify-center p-4 text-center">
      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-2", color)}>
        {icon}
      </div>
      <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">{label}</p>
      <p className="text-lg font-black text-slate-900 leading-tight">{value}</p>
    </Card>
  );
}

function QuizCard({ title, questions, time, color, onStart }: { title: string, questions: number, time: string, color: string, onStart: () => void }) {
  return (
    <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between hover:shadow-md transition-all">
      <div className="flex items-center gap-4">
        <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg", color)}>
          <GraduationCap size={24} />
        </div>
        <div>
          <h4 className="font-bold text-slate-900">{title}</h4>
          <p className="text-xs text-slate-500">{questions} Questions • {time}</p>
        </div>
      </div>
      <button 
        onClick={onStart}
        className="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 hover:bg-brand-purple hover:text-white transition-all flex items-center justify-center"
      >
        <Play size={18} fill="currentColor" />
      </button>
    </div>
  );
}

function LeaderboardItem({ rank, name, points, isCurrentUser }: { rank: number, name: string, points: string, isCurrentUser: boolean }) {
  return (
    <div className={cn(
      "flex items-center justify-between p-3 rounded-xl",
      isCurrentUser ? "bg-brand-purple/5 border border-brand-purple/10" : ""
    )}>
      <div className="flex items-center gap-3">
        <span className={cn(
          "w-6 h-6 flex items-center justify-center rounded-full text-xs font-black",
          rank === 1 ? "bg-yellow-100 text-yellow-600" : 
          rank === 2 ? "bg-slate-100 text-slate-500" : 
          rank === 3 ? "bg-orange-100 text-orange-600" : "text-slate-300"
        )}>
          {rank}
        </span>
        <span className={cn("text-sm font-bold", isCurrentUser ? "text-brand-purple" : "text-slate-700")}>{name}</span>
      </div>
      <span className="text-xs font-black text-slate-400">{points} XP</span>
    </div>
  );
}
