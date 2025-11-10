"use client";
import { useState } from "react";
import ChatBot from "@/components/Chatbot";
import LeadFinderAgent from "@/components/LeadFinderAgent";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"chat" | "leads">("chat");

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-purple-900 to-black">
      {/* Navigation */}
      <nav className="bg-black/40 backdrop-blur-lg border-b border-purple-700/40 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center items-center h-16 gap-4">
            <button
              onClick={() => setActiveTab("chat")}
              className={`px-6 py-2 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === "chat"
                  ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg"
                  : "bg-gray-800/60 text-gray-300 hover:bg-gray-700/60"
              }`}
            >
              🤖 BrosBot Chat
            </button>
            <button
              onClick={() => setActiveTab("leads")}
              className={`px-6 py-2 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === "leads"
                  ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg"
                  : "bg-gray-800/60 text-gray-300 hover:bg-gray-700/60"
              }`}
            >
              🎯 Lead Finder
            </button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="h-[calc(100vh-4rem)]">
        {activeTab === "chat" ? <ChatBot /> : <LeadFinderAgent />}
      </div>
    </div>
  );
}
