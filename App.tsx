import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import ChatInterface from './components/ChatInterface';
import FocusTimer from './components/FocusTimer';
import { ViewState, UserStats, Task, ChatMessage } from './types';

// Mock Journal Component (Placeholder for brevity)
const JournalPlaceholder = () => (
  <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-white rounded-3xl border border-slate-200">
    <h3 className="text-xl font-bold text-slate-800 mb-2">마음 일기</h3>
    <p className="text-slate-500">오늘 느낀 감정을 기록하고 AI의 위로를 받아보세요.</p>
    <div className="mt-8 p-4 bg-slate-50 rounded-xl text-sm text-slate-400">
      준비 중인 기능입니다.
    </div>
  </div>
);

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>(ViewState.DASHBOARD);
  
  // App State
  const [stats, setStats] = useState<UserStats>({
    level: 1,
    currentXp: 0,
    nextLevelXp: 100,
    streakDays: 1,
    totalStudyMinutes: 0,
  });

  const [tasks, setTasks] = useState<Task[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  // Load initial state (Mock persistence)
  useEffect(() => {
    // Check if first visit
    if (messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          role: 'model',
          text: '안녕하세요! 저는 당신의 페이스메이커 루미예요. 오늘 기분은 좀 어떠신가요? 무리하지 말고 천천히 이야기 나눠봐요.',
          timestamp: new Date()
        }
      ]);
    }
  }, [messages.length]);

  const handleAddTask = (task: Task) => {
    setTasks(prev => [task, ...prev]);
  };

  const handleCompleteTask = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task || task.completed) return;

    // Update Task
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, completed: true } : t));

    // Update Stats (XP & Level up logic)
    setStats(prev => {
      let newXp = prev.currentXp + task.xpReward;
      let newLevel = prev.level;
      let newNextLevelXp = prev.nextLevelXp;

      if (newXp >= prev.nextLevelXp) {
        newXp -= prev.nextLevelXp;
        newLevel += 1;
        newNextLevelXp = Math.floor(prev.nextLevelXp * 1.5);
        // Could trigger level up modal here
      }

      return {
        ...prev,
        currentXp: newXp,
        level: newLevel,
        nextLevelXp: newNextLevelXp,
      };
    });
  };

  const handleSendMessage = (text: string, isUser: boolean) => {
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      role: isUser ? 'user' : 'model',
      text,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleSessionComplete = (minutes: number) => {
    setStats(prev => ({
      ...prev,
      totalStudyMinutes: prev.totalStudyMinutes + minutes,
      currentXp: prev.currentXp + (minutes * 2) // 2 XP per minute of study
    }));
  };

  const renderContent = () => {
    switch (currentView) {
      case ViewState.DASHBOARD:
        return (
          <Dashboard 
            stats={stats} 
            tasks={tasks} 
            onCompleteTask={handleCompleteTask}
            onAddTask={handleAddTask}
          />
        );
      case ViewState.CHAT:
        return (
          <ChatInterface 
            messages={messages} 
            onSendMessage={handleSendMessage} 
          />
        );
      case ViewState.STUDY_TIMER:
        return (
          <FocusTimer onSessionComplete={handleSessionComplete} />
        );
      case ViewState.JOURNAL:
        return <JournalPlaceholder />;
      default:
        return <Dashboard stats={stats} tasks={tasks} onCompleteTask={handleCompleteTask} onAddTask={handleAddTask} />;
    }
  };

  return (
    <Layout currentView={currentView} onChangeView={setCurrentView}>
      {renderContent()}
    </Layout>
  );
};

export default App;
