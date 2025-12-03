import React, { useEffect, useState } from 'react';
import { UserStats, Task } from '../types';
import { Trophy, Flame, Zap, CheckCircle2, Circle, RefreshCw } from 'lucide-react';
import { suggestDailyQuest } from '../services/geminiService';

interface DashboardProps {
  stats: UserStats;
  tasks: Task[];
  onCompleteTask: (taskId: string) => void;
  onAddTask: (task: Task) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ stats, tasks, onCompleteTask, onAddTask }) => {
  const [loadingSuggestion, setLoadingSuggestion] = useState(false);

  // Load an AI suggestion if task list is empty on mount
  useEffect(() => {
    if (tasks.length === 0) {
      handleGetSuggestion();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGetSuggestion = async () => {
    setLoadingSuggestion(true);
    try {
      const suggestion = await suggestDailyQuest();
      const newTask: Task = {
        id: Date.now().toString(),
        title: suggestion.title,
        completed: false,
        difficulty: 'easy',
        xpReward: suggestion.xp
      };
      onAddTask(newTask);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingSuggestion(false);
    }
  };

  const progressPercentage = Math.min((stats.currentXp / stats.nextLevelXp) * 100, 100);

  return (
    <div className="space-y-8 animate-fade-in">
      <header>
        <h2 className="text-2xl font-bold text-slate-800 mb-2">오늘의 여정</h2>
        <p className="text-slate-500">작은 성공들이 모여 큰 변화를 만듭니다.</p>
      </header>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 bg-yellow-100 text-yellow-600 rounded-lg">
              <Trophy size={20} />
            </div>
            <span className="text-sm text-slate-500 font-medium">레벨</span>
          </div>
          <div className="text-2xl font-bold text-slate-800">{stats.level}</div>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 col-span-2">
          <div className="flex justify-between items-center mb-2">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                <Zap size={20} />
              </div>
              <span className="text-sm text-slate-500 font-medium">경험치</span>
            </div>
            <span className="text-xs text-slate-400">{stats.currentXp} / {stats.nextLevelXp} XP</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
            <div 
              className="bg-primary-500 h-full rounded-full transition-all duration-500" 
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
              <Flame size={20} />
            </div>
            <span className="text-sm text-slate-500 font-medium">연속일</span>
          </div>
          <div className="text-2xl font-bold text-slate-800">{stats.streakDays}일</div>
        </div>
      </div>

      {/* Quest Board */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-slate-800">오늘의 퀘스트</h3>
          <button 
            onClick={handleGetSuggestion}
            disabled={loadingSuggestion}
            className="flex items-center text-sm text-primary-600 hover:text-primary-700 font-medium disabled:opacity-50"
          >
            <RefreshCw size={16} className={`mr-1 ${loadingSuggestion ? 'animate-spin' : ''}`} />
            새로운 추천받기
          </button>
        </div>

        <div className="grid gap-3">
          {tasks.map((task) => (
            <div 
              key={task.id}
              onClick={() => !task.completed && onCompleteTask(task.id)}
              className={`group relative p-4 rounded-2xl border transition-all duration-300 cursor-pointer flex items-center justify-between
                ${task.completed 
                  ? 'bg-slate-50 border-slate-200 opacity-60' 
                  : 'bg-white border-slate-200 hover:border-primary-300 hover:shadow-md'
                }`}
            >
              <div className="flex items-center space-x-4">
                <div className={`transition-colors duration-300 ${task.completed ? 'text-green-500' : 'text-slate-300 group-hover:text-primary-500'}`}>
                  {task.completed ? <CheckCircle2 size={24} /> : <Circle size={24} />}
                </div>
                <div>
                  <h4 className={`font-medium ${task.completed ? 'text-slate-500 line-through' : 'text-slate-800'}`}>
                    {task.title}
                  </h4>
                  <span className="text-xs text-slate-400">+{task.xpReward} XP</span>
                </div>
              </div>
            </div>
          ))}
          
          {tasks.length === 0 && !loadingSuggestion && (
            <div className="text-center py-10 bg-white rounded-2xl border border-dashed border-slate-300 text-slate-400">
              오늘 할 일을 추가해보세요. 루미에게 추천을 받을 수도 있어요!
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
