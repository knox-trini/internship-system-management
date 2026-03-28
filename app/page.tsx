// app/page.tsx
'use client';

import { useState } from 'react';
import { BarChart3, PlayCircle, User, Settings, LogOut, Users, BookOpen } from 'lucide-react';
import Sidebar from '@/components/SideBar';
import Navbar from '@/components/NavBar';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const courses = [
    {
      title: 'FRONT END',
      description: "Beginner's Guide to Becoming a Professional Front-End Developer",
      mentor: 'Leonardo samsul',
      progress: 45
    },
    {
      title: 'UI/UX DESIGN',
      description: 'Optimizing User Experience with the Best UI/UX Design',
      mentor: 'Bayu Salto',
      progress: 72
    }
  ];

  const mentors = [
    { name: 'Padhang Satrio', role: 'Mentor', expertise: 'UX Design' },
    { name: 'Zakir Horizontals', role: 'Mentor', expertise: 'Full Stack' },
    { name: 'Leonardo Samsul', role: 'Mentor', expertise: 'Frontend' }
  ];

  const handleJoinNow = () => {
    alert('Join Now clicked!');
  };

  const handleLogout = () => {
    alert('Logout clicked!');
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-7xl mx-auto p-6 lg:p-8">
            {/* Online Course Header */}
            <div className="mb-8">
              <div className="flex justify-between items-start flex-wrap gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">ONLINE COURSE</h1>
                  <p className="text-gray-600">
                    Sharpen Your Skills with Professional Online Courses
                  </p>
                </div>
                <button
                  onClick={handleJoinNow}
                  className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm"
                >
                  Join Now
                </button>
              </div>
            </div>

            {/* Statistic Card */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border border-blue-100">
              <div className="flex justify-between items-center flex-wrap gap-4">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-blue-600 mb-1">32%</div>
                    <div className="text-xs text-gray-500">STATISTIC</div>
                  </div>
                  <div className="h-12 w-px bg-blue-200"></div>
                  <div>
                    <p className="text-gray-800 font-semibold text-lg">Good Morning Jason 🎉</p>
                    <p className="text-gray-600 text-sm">Continue your learning to achieve your target!</p>
                  </div>
                </div>
                <BarChart3 className="text-blue-400" size={48} />
              </div>
            </div>

            {/* Continue Watching Section */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <PlayCircle size={20} className="text-blue-600" />
                Continue Watching
              </h2>
              <div className="grid md:grid-cols-2 gap-6">
                {courses.map((course, index) => (
                  <div key={index} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-shadow cursor-pointer group">
                    <div className="mb-3">
                      <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded">
                        {course.title}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">
                      {course.description}
                    </h3>
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <User size={14} />
                        <span>{course.mentor}</span>
                        <span className="text-xs text-gray-400">• Mentor</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-blue-600 rounded-full"
                            style={{ width: `${course.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-xs text-gray-500">{course.progress}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Your Mentor Section */}
            <div className="mb-8">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <Users size={20} className="text-blue-600" />
                YOUR MENTOR
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {mentors.map((mentor, index) => (
                  <div key={index} className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow cursor-pointer group">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform">
                        <User size={20} className="text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800">{mentor.name}</h4>
                        <p className="text-xs text-gray-500">{mentor.role}</p>
                        <p className="text-xs text-blue-600 mt-0.5">{mentor.expertise}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Settings & Logout */}
            <div className="border-t border-gray-200 pt-6 mt-6 flex justify-between items-center">
              <div className="flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors cursor-pointer">
                <Settings size={16} />
                <span className="text-sm font-medium">SETTINGS</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-red-600 hover:text-red-700 transition-colors font-medium"
              >
                <LogOut size={16} />
                <span className="text-sm">Logout</span>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}