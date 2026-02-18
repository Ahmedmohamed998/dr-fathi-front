import { useState, useRef, useEffect } from 'react';
import { Send, AlertCircle, LogOut, Bot, User, Sparkles, Menu, X } from 'lucide-react';
import { Button } from '../shared/Button';
import { mockStudentData } from '../../data/mockData';
import { QuizModal } from './QuizModal';

interface StudentChatProps {
  onLogout: () => void;
}

export function StudentChat({ onLogout }: StudentChatProps) {
  const [messages, setMessages] = useState(mockStudentData.chatMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const newMessage = {
      id: Date.now().toString(),
      sender: 'student' as const,
      text: inputValue,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages([...messages, newMessage]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      const aiResponse = {
        id: (Date.now() + 1).toString(),
        sender: 'ai' as const,
        text: "That's an excellent question! Let me help you understand this concept better. Based on Dr. Fathy's curriculum, I can provide a detailed explanation...",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 2000);
  };

  const tokenPercentage = (mockStudentData.student.tokensUsed / mockStudentData.student.tokenLimit) * 100;

  const sidebarContent = (
    <>
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-gold-500 rounded-full flex items-center justify-center">
            <User className="text-navy-950" size={24} />
          </div>
          <div>
            <h3 className="font-semibold text-white">{mockStudentData.student.name}</h3>
            <p className="text-xs text-white/50">{mockStudentData.student.email}</p>
          </div>
        </div>
      </div>

      <div className="p-6 border-b border-white/10">
        <div className="flex items-center space-x-2 mb-3">
          <AlertCircle size={16} className="text-orange-400" />
          <h4 className="text-sm font-semibold text-white">Weak Topics</h4>
        </div>
        <div className="space-y-2">
          {mockStudentData.student.weakTopics.map((topic) => (
            <div key={topic} className="px-3 py-2 bg-orange-500/10 border border-orange-500/20 rounded-lg text-sm text-orange-300">
              {topic}
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 border-b border-white/10">
        <h4 className="text-sm font-semibold text-white mb-3">Topic Mastery Progress</h4>
        <div className="space-y-3">
          {mockStudentData.student.topicMastery.map((item) => (
            <div key={item.topic}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-white/60">{item.topic}</span>
                <span className="font-medium text-white">{item.progress}%</span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all ${item.progress >= 70 ? 'bg-green-400' : item.progress >= 50 ? 'bg-gold-500' : 'bg-red-400'
                    }`}
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="p-6 border-b border-white/10">
        <h4 className="text-sm font-semibold text-white mb-2">Token Usage</h4>
        <div className="space-y-2">
          <div className="flex justify-between text-xs">
            <span className="text-white/60">Used</span>
            <span className="font-medium text-white">
              {mockStudentData.student.tokensUsed.toLocaleString()} / {mockStudentData.student.tokenLimit.toLocaleString()}
            </span>
          </div>
          <div className="w-full bg-white/10 rounded-full h-2">
            <div
              className={`h-2 rounded-full transition-all ${tokenPercentage >= 90 ? 'bg-red-400' : tokenPercentage >= 70 ? 'bg-gold-500' : 'bg-gold-400'
                }`}
              style={{ width: `${tokenPercentage}%` }}
            />
          </div>
          <p className="text-xs text-white/40">{Math.round(100 - tokenPercentage)}% remaining</p>
        </div>
      </div>

      <div className="mt-auto p-6">
        <Button variant="outline" className="w-full border-white/20 text-white hover:bg-white/10 hover:text-white" onClick={onLogout}>
          <LogOut size={16} className="mr-2" />
          Logout
        </Button>
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-slate-50 relative">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-navy-950/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="relative w-80 h-full bg-navy-950 flex flex-col custom-scrollbar overflow-y-auto animate-slide-up z-50">
            <div className="flex justify-end p-4">
              <button onClick={() => setSidebarOpen(false)} className="text-white/60 hover:text-white">
                <X size={24} />
              </button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <div className="hidden lg:flex w-80 bg-navy-950 flex-col custom-scrollbar overflow-y-auto">
        {sidebarContent}
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="bg-navy-900 border-b border-navy-800 p-4 lg:p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center min-w-0">
              {/* Mobile hamburger */}
              <button onClick={() => setSidebarOpen(true)} className="lg:hidden mr-3 text-white/70 hover:text-white">
                <Menu size={24} />
              </button>
              <div className="min-w-0">
                <h1 className="text-base sm:text-lg lg:text-2xl font-bold text-white flex items-center truncate">
                  <Sparkles className="text-gold-400 mr-2 flex-shrink-0" size={20} />
                  <span className="truncate">AI Assistant</span>
                  <span className="hidden md:inline truncate">&nbsp;trained on Dr. Fathy's Curriculum</span>
                </h1>
                <p className="text-xs sm:text-sm text-white/50 mt-0.5 truncate">Personalized learning powered by AI</p>
              </div>
            </div>
            <div className="hidden md:flex space-x-2 flex-shrink-0 ml-4">
              <div className="px-3 py-1.5 bg-white/10 rounded-full text-xs font-medium text-gold-400 border border-gold-500/20 whitespace-nowrap">
                Instructor Identity Preserved
              </div>
              <div className="px-3 py-1.5 bg-white/10 rounded-full text-xs font-medium text-green-400 border border-green-500/20 whitespace-nowrap">
                Human-Supervised Learning
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6 space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.sender === 'student' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex items-start space-x-2 sm:space-x-3 max-w-[90%] sm:max-w-2xl ${message.sender === 'student' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                <div className={`flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ${message.sender === 'student' ? 'bg-navy-800' : 'bg-gold-500'}`}>
                  {message.sender === 'student' ? (
                    <User className="text-white" size={16} />
                  ) : (
                    <Bot className="text-navy-950" size={16} />
                  )}
                </div>
                <div className="min-w-0">
                  <div className={`rounded-2xl px-3 sm:px-4 py-2 sm:py-3 ${message.sender === 'student' ? 'bg-navy-800 text-white' : 'bg-white border border-gray-200 border-l-4 border-l-gold-500 text-gray-900 shadow-sm'}`}>
                    <p className="text-sm leading-relaxed whitespace-pre-line break-words">{message.text}</p>
                  </div>
                  <p className="text-xs text-gray-400 mt-1 px-2">{message.timestamp}</p>
                </div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-start space-x-2 sm:space-x-3 max-w-[90%] sm:max-w-2xl">
                <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gold-500 flex items-center justify-center">
                  <Bot className="text-navy-950" size={16} />
                </div>
                <div className="bg-white border border-gray-200 border-l-4 border-l-gold-500 rounded-2xl px-4 py-3 shadow-sm">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-navy-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-navy-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-navy-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="bg-white border-t border-gray-200 p-3 sm:p-4 lg:p-6">
          <div className="flex space-x-2 sm:space-x-3 items-end">
            <div className="flex-1">
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Ask a question..."
                className="w-full px-3 sm:px-4 py-2 sm:py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold-500/40 focus:border-gold-500 resize-none transition-all text-sm"
                rows={2}
              />
            </div>
            <div className="flex space-x-2 flex-shrink-0">
              <Button onClick={() => setShowQuiz(true)} variant="outline" size="lg" className="hidden sm:inline-flex">
                Generate Quiz
              </Button>
              <Button onClick={() => setShowQuiz(true)} variant="outline" className="sm:hidden">
                Quiz
              </Button>
              <Button onClick={handleSend} size="lg">
                <Send size={20} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <QuizModal isOpen={showQuiz} onClose={() => setShowQuiz(false)} />
    </div>
  );
}
