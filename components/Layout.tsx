import React from 'react';
import { ViewState } from '../types';
import { Home, MessageCircle, Timer, BookHeart, Menu } from 'lucide-react';

interface LayoutProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ currentView, onChangeView, children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const NavItem = ({ view, icon: Icon, label }: { view: ViewState; icon: any; label: string }) => (
    <button
      onClick={() => {
        onChangeView(view);
        setIsMobileMenuOpen(false);
      }}
      className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 w-full ${
        currentView === view
          ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30'
          : 'text-slate-500 hover:bg-slate-100'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar - Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 p-6">
        <div className="flex items-center space-x-2 mb-10 px-2">
          <div className="w-8 h-8 bg-gradient-to-tr from-primary-500 to-primary-300 rounded-lg flex items-center justify-center text-white font-bold">
            H
          </div>
          <h1 className="text-xl font-bold text-slate-800">한걸음</h1>
        </div>
        
        <nav className="flex-1 space-y-2">
          <NavItem view={ViewState.DASHBOARD} icon={Home} label="홈 & 퀘스트" />
          <NavItem view={ViewState.CHAT} icon={MessageCircle} label="루미 코치" />
          <NavItem view={ViewState.STUDY_TIMER} icon={Timer} label="집중 타이머" />
          <NavItem view={ViewState.JOURNAL} icon={BookHeart} label="마음 일기" />
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-100">
          <p className="text-xs text-slate-400 text-center">
            당신의 속도로, 천천히<br/>하지만 확실하게.
          </p>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 z-20 flex items-center justify-between px-4">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center text-white font-bold">H</div>
          <span className="font-bold text-slate-800">한걸음</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-600">
          <Menu />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-30 bg-white p-4 pt-20 animate-fade-in">
           <nav className="space-y-2">
            <NavItem view={ViewState.DASHBOARD} icon={Home} label="홈 & 퀘스트" />
            <NavItem view={ViewState.CHAT} icon={MessageCircle} label="루미 코치" />
            <NavItem view={ViewState.STUDY_TIMER} icon={Timer} label="집중 타이머" />
            <NavItem view={ViewState.JOURNAL} icon={BookHeart} label="마음 일기" />
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto w-full relative pt-16 md:pt-0">
        <div className="max-w-4xl mx-auto p-4 md:p-8 h-full">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
