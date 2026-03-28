// components/Sidebar.tsx
'use client';

import { useState } from 'react';
import { 
  LayoutDashboard, 
  Inbox, 
  BookOpen, 
  CheckSquare, 
  Users,
  Menu,
  X
} from 'lucide-react';

interface NavItemProps {
  icon: any;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export default function SideBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('Dashboard');

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard' },
    { icon: Inbox, label: 'Inbox' },
    { icon: BookOpen, label: 'Lesson' },
    { icon: CheckSquare, label: 'Task' },
    { icon: Users, label: 'Group' },
  ];

  const friends = [
    { name: 'Bagas Mahpie', badge: 'Friend' },
    { name: 'Sir Dandy', badge: 'Old Friend' },
    { name: 'Jhon Tosan', badge: 'Friend' },
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition-colors"
      >
        <Menu size={20} />
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-40 transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static top-0 left-0 h-full w-64 bg-white border-r border-gray-200 
          flex flex-col transform transition-transform duration-300 ease-in-out z-50
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          shadow-xl lg:shadow-none
        `}
      >
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-800">Course</h2>
            <button
              onClick={() => setIsOpen(false)}
              className="lg:hidden p-1 hover:bg-gray-100 rounded-lg"
            >
              <X size={18} className="text-gray-500" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
            OVERVIEW
          </h3>
          <div className="space-y-1">
            {navItems.map((item) => (
              <NavItem
                key={item.label}
                icon={item.icon}
                label={item.label}
                active={activeItem === item.label}
                onClick={() => setActiveItem(item.label)}
              />
            ))}
          </div>

          {/* Friends Section */}
          <div className="mt-8">
            <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
              FRIENDS
            </h3>
            <div className="space-y-2">
              {friends.map((friend) => (
                <div key={friend.name} className="flex justify-between items-center py-1">
                  <span className="text-sm text-gray-700">{friend.name}</span>
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                    {friend.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </nav>
      </aside>
    </>
  );
}

function NavItem({ icon: Icon, label, active = false, onClick }: NavItemProps) {
  return (
    <div
      onClick={onClick}
      className={`
        flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-colors
        ${active 
          ? 'bg-blue-50 text-blue-600' 
          : 'text-gray-600 hover:bg-gray-50'
        }
      `}
    >
      <Icon size={18} />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}