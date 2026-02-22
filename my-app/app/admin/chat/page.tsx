'use client';

import React, { useState } from 'react';

// 1. Interface definition para hindi mag-red ang TypeScript
interface Ticket {
  id: string;
  user: string;
  status: string;
}

export default function AdminChatPage() {
  // 2. State definition na tumatanggap ng Ticket object o null
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

  // Sample Data (Dito papasok yung database mo later)
  const tickets: Ticket[] = [
    { id: '1234', user: 'Prof. Juan Dela Cruz', status: 'Urgent' },
    { id: '1235', user: 'Prof. Maria Clara', status: 'New' },
    { id: '1236', user: 'Prof. Jose Rizal', status: 'Pending' },
  ];

  return (
    <div className="flex h-screen w-full bg-slate-50 overflow-hidden text-slate-900">
      
      {/* 1. SIDEBAR - Ticket List */}
      <div className="w-80 bg-white border-r flex flex-col shadow-sm">
        <div className="p-4 border-b bg-slate-900 text-white">
          <h1 className="font-bold text-lg">Admin Support</h1>
          <p className="text-xs text-slate-400">Manage all incoming tickets</p>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {tickets.map((ticket) => (
            <div 
              key={ticket.id}
              onClick={() => setSelectedTicket(ticket)}
              className={`p-4 border-b cursor-pointer transition-colors ${
                selectedTicket?.id === ticket.id ? 'bg-blue-50 border-l-4 border-l-blue-600' : 'hover:bg-gray-50'
              }`}
            >
              <div className="flex justify-between items-start mb-1">
                <span className="font-bold text-sm">#{ticket.id}</span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${
                  ticket.status === 'Urgent' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                }`}>
                  {ticket.status}
                </span>
              </div>
              <p className="text-sm font-medium">{ticket.user}</p>
      
            </div>
          ))}
        </div>
      </div>

      {/* 2. MAIN CHAT AREA */}
      <div className="flex-1 flex flex-col bg-white">
        {selectedTicket ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b flex justify-between items-center shadow-sm">
              <div>
                <h2 className="font-bold text-gray-800">{selectedTicket.user}</h2>
                
              </div>
              <div className="flex gap-2">
                <button className="text-xs bg-green-500 text-white px-3 py-1.5 rounded hover:bg-green-600 transition">
                  Mark as Resolved
                </button>
              </div>
            </div>

            {/* Messages Display */}
            <div className="flex-1 p-6 overflow-y-auto bg-slate-50 space-y-4">
              {/* Halimbawa ng User Message */}
              <div className="flex justify-start">
                <div className="bg-white border p-3 rounded-lg shadow-sm max-w-md text-sm">
                  <p className="font-bold text-[10px] text-blue-600 mb-1">{selectedTicket.user}</p>
                  I cannot access my dashboard since this morning. Please help!
                </div>
              </div>
              {/* Halimbawa ng Admin Message */}
              <div className="flex justify-end">
                <div className="bg-blue-600 text-white p-3 rounded-lg shadow-md max-w-md text-sm">
                  <p className="font-bold text-[10px] text-blue-200 mb-1">Support Admin</p>
                  Hello! This is Support Admin. We are looking into your issue now.
                </div>
              </div>
            </div>

            {/* Input Box */}
            <div className="p-4 border-t bg-white">
              <div className="flex gap-2 bg-gray-100 p-2 rounded-xl">
                <input 
                  type="text" 
                  placeholder="Type your official reply..." 
                  className="flex-1 bg-transparent px-4 py-2 text-sm focus:outline-none text-slate-900"
                />
                <button className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-semibold hover:bg-blue-700">
                  Reply
                </button>
              </div>
            </div>
          </>
        ) : (
          /* Empty State - Kapag wala pang pinipiling ticket */
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
            <svg className="w-16 h-16 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <p>Select a ticket from the list to start responding</p>
          </div>
        )}
      </div>

      {/* 3. RIGHT SIDEBAR - User Details */}
{selectedTicket && (
  <div className="w-64 border-l bg-gray-50 p-6 hidden lg:block overflow-y-auto">
    <h3 className="font-bold text-sm mb-6 text-gray-400 uppercase tracking-widest">User Profile</h3>
    
    <div className="flex flex-col items-center mb-6">
      {/* Profile Picture Placeholder */}
      <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center border-2 border-blue-200 shadow-sm mb-3">
        <span className="text-2xl font-bold text-blue-600">
          {selectedTicket.user.charAt(0)} {/* Initial ng name */}
        </span>
      </div>
      
      {/* Username / Display Name */}
      <p className="font-bold text-lg text-slate-800 text-center leading-tight">
        {selectedTicket.user}
      </p>
      <p className="text-xs text-green-500 font-medium">● Online</p>
    </div>

    <div className="space-y-5">
      {/* Username Field */}
      <div>
        <p className="text-[10px] uppercase text-gray-400 font-bold tracking-wider">Username</p>
        <p className="text-sm font-medium text-slate-700">@{selectedTicket.user.toLowerCase().replace(/\s+/g, '_')}</p>
      </div>

      {/* Email Field */}
      <div>
        <p className="text-[10px] uppercase text-gray-400 font-bold tracking-wider">Email Address</p>
        <p className="text-sm font-medium text-slate-700">user_{selectedTicket.id}@example.com</p>
      </div>

      

      {/* Joined Date */}
      <div>
        <p className="text-[10px] uppercase text-gray-400 font-bold tracking-wider">Member Since</p>
        <p className="text-xs font-medium text-slate-600">February 2024</p>
      </div>
    </div>

    {/* Quick Actions for Admin */}
    <div className="mt-8 pt-4 border-t border-gray-200">
       <button className="w-full text-left text-xs text-red-500 font-semibold hover:underline">
         Block User
       </button>
    </div>
  </div>
)}
    </div>
  );
}