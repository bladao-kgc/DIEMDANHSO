import React from 'react';
import type { UserRole } from '../types/index.ts';
import {
  LayoutDashboard,
  Users,
  FileText,
  QrCode,
  Calendar,
  History,
  UserCheck,
  BarChart3,
} from 'lucide-react';

interface BottomNavProps {
  role: UserRole;
  currentTab: string;
  onTabChange: (tab: string) => void;
  onOpenScanner?: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  role,
  currentTab,
  onTabChange,
  onOpenScanner,
}) => {
  const itemClass = (active: boolean) =>
    `flex flex-col items-center justify-center min-h-[48px] min-w-[44px] transition-colors ${
      active ? 'text-blue-900 font-bold' : 'text-slate-500'
    }`;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 lg:hidden pb-safe">
      <div className={`grid ${role === 'DVTN' ? 'grid-cols-4' : role === 'ADMIN' ? 'grid-cols-5' : 'grid-cols-4'} items-center h-16 px-1`}>
        {role === 'ADMIN' && (
          <>
            <button onClick={() => onTabChange('overview')} className={itemClass(currentTab === 'overview')}>
              <LayoutDashboard className="w-5 h-5" />
              <span className="text-[9px] sm:text-[10px] tracking-tight mt-1 whitespace-nowrap">Tổng quan</span>
            </button>
            <button onClick={() => onTabChange('users')} className={itemClass(currentTab === 'users')}>
              <Users className="w-5 h-5" />
              <span className="text-[9px] sm:text-[10px] tracking-tight mt-1 whitespace-nowrap">Đoàn viên</span>
            </button>
            <button onClick={() => onTabChange('reports')} className={itemClass(currentTab === 'reports')}>
              <FileText className="w-5 h-5" />
              <span className="text-[9px] sm:text-[10px] tracking-tight mt-1 whitespace-nowrap">Báo cáo</span>
            </button>
            <button onClick={() => onTabChange('traffic')} className={itemClass(currentTab === 'traffic')}>
              <BarChart3 className="w-5 h-5" />
              <span className="text-[9px] sm:text-[10px] tracking-tight mt-1 whitespace-nowrap">Truy cập</span>
            </button>
            <button onClick={() => onTabChange('logs')} className={itemClass(currentTab === 'logs')}>
              <History className="w-5 h-5" />
              <span className="text-[9px] sm:text-[10px] tracking-tight mt-1 whitespace-nowrap">Nhật ký</span>
            </button>
          </>
        )}

        {role === 'CANBO' && (
          <>
            <button onClick={() => onTabChange('activities')} className={itemClass(currentTab === 'activities')}>
              <Calendar className="w-5 h-5" />
              <span className="text-[10px] tracking-tight mt-1 whitespace-nowrap">Hoạt động</span>
            </button>
            <button onClick={() => onTabChange('reports')} className={itemClass(currentTab === 'reports')}>
              <FileText className="w-5 h-5" />
              <span className="text-[10px] tracking-tight mt-1 whitespace-nowrap">Báo cáo</span>
            </button>
            <button onClick={() => onTabChange('users')} className={itemClass(currentTab === 'users')}>
              <Users className="w-5 h-5" />
              <span className="text-[10px] tracking-tight mt-1 whitespace-nowrap">Đoàn viên</span>
            </button>
            <button onClick={() => onTabChange('overview')} className={itemClass(currentTab === 'overview')}>
              <LayoutDashboard className="w-5 h-5" />
              <span className="text-[10px] tracking-tight mt-1 whitespace-nowrap">Tổng quan</span>
            </button>
          </>
        )}

        {role === 'DVTN' && (
          <>
            <button onClick={() => onTabChange('my-space')} className={itemClass(currentTab === 'my-space')}>
              <UserCheck className="w-5 h-5" />
              <span className="text-[10px] tracking-tight mt-1 whitespace-nowrap">Cá nhân</span>
            </button>
            <button onClick={() => onTabChange('activities')} className={itemClass(currentTab === 'activities')}>
              <Calendar className="w-5 h-5" />
              <span className="text-[10px] tracking-tight mt-1 whitespace-nowrap">Hoạt động</span>
            </button>
            <button onClick={onOpenScanner} className="flex flex-col items-center justify-center min-h-[48px] min-w-[44px] text-blue-900 font-extrabold">
              <div className="w-9 h-9 rounded-full bg-blue-900 text-amber-400 flex items-center justify-center shadow-sm">
                <QrCode className="w-4 h-4" />
              </div>
              <span className="text-[10px] tracking-tight mt-0.5 whitespace-nowrap">Quét QR</span>
            </button>
            <button onClick={() => onTabChange('history')} className={itemClass(currentTab === 'history')}>
              <History className="w-5 h-5" />
              <span className="text-[10px] tracking-tight mt-1 whitespace-nowrap">Ngày CTXH</span>
            </button>
          </>
        )}
      </div>
    </nav>
  );
};
