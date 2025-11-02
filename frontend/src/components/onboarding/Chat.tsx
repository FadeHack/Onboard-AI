// src/components/onboarding/Chat.tsx
import { useRef, useEffect, useState } from 'react';
import { useChatStore, type Message } from '@/store/chatStore';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Bot, User, Send, Loader2, Zap, Sparkles, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import './chat-markdown.css';

const ChatMessage = ({ message }: { message: Message }) => {
  const isAgent = message.role === 'agent';
  return (
    <div className={cn("flex items-start gap-3 group", !isAgent && "flex-row-reverse")}>
      <Avatar className={cn(
        "h-7 w-7 shrink-0",
        isAgent ? "bg-gradient-to-br from-blue-600 to-cyan-600" : "bg-gradient-to-br from-purple-600 to-pink-600"
      )}>
        <AvatarFallback className="bg-transparent">
          {isAgent ? <Bot className="h-4 w-4 text-white" /> : <User className="h-4 w-4 text-white" />}
        </AvatarFallback>
      </Avatar>
      
      <div className={cn(
        "flex-1 space-y-1",
        !isAgent && "flex flex-col items-end"
      )}>
        <div className={cn(
          "inline-block rounded-2xl px-4 py-2.5 text-sm max-w-[85%]",
          isAgent 
            ? "bg-muted/50 prose prose-sm dark:prose-invert markdown-content"
            : "bg-gradient-to-br from-blue-600 to-cyan-600 text-white"
        )}>
          {isAgent ? (
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                a: ({node, ...props}) => <a {...props} target="_blank" rel="noopener noreferrer" />
              }}
            >
              {message.content}
            </ReactMarkdown>
          ) : (
            <p className="whitespace-pre-wrap">{message.content}</p>
          )}
        </div>
      </div>
    </div>
  );
};

// Suggested prompts component
const SuggestedPrompts = ({ onSelect, className }: { onSelect: (text: string) => void; className?: string }) => {
  const suggestions = [
    { text: "Show my tasks", icon: "📋", category: "tasks" },
    { text: "Schedule a meeting with my manager", icon: "📅", category: "meetings" },
    { text: "Provision my Slack account", icon: "💬", category: "accounts" },
    { text: "Show my personal info", icon: "👤", category: "info" },
  ];

  return (
    <div className={cn("animate-in fade-in-0 slide-in-from-bottom-2 duration-300", className)}>
      <div className="flex items-center gap-2 mb-2">
        <Lightbulb className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
        <p className="text-xs font-medium text-muted-foreground">Quick suggestions:</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion, index) => (
          <button
            key={index}
            onClick={() => onSelect(suggestion.text)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs bg-muted/50 hover:bg-muted border border-border/50 hover:border-blue-500/30 transition-all"
          >
            <span>{suggestion.icon}</span>
            <span>{suggestion.text}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export const Chat = () => {
  const { messages, isLoading, sendMessage } = useChatStore();
  const [input, setInput] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(true);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Show suggestions after every 2 agent messages
  useEffect(() => {
    const agentMessages = displayMessages.filter(m => m.role === 'agent');
    if (agentMessages.length > 0 && agentMessages.length % 2 === 0) {
      setShowSuggestions(true);
    }
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isLoading) {
      sendMessage(input.trim());
      setInput('');
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (text: string) => {
    setInput(text);
    setShowSuggestions(false);
  };

  const quickActions = [
    { text: "Show my tasks", icon: "📋" },
    { text: "I finished the orientation task", icon: "✅" },
    { text: "Schedule a meeting with my manager", icon: "📅" },
    { text: "Show my upcoming meetings", icon: "🗓️" },
    { text: "Provision my Slack account", icon: "💬" },
    { text: "Get my Slack account details", icon: "🔑" },
    { text: "Show my personal info", icon: "👤" },
    { text: "What's the company policy on remote work?", icon: "❓" },
  ];

  const displayMessages = messages.filter(msg => 
    !(msg.role === 'agent' && msg.content.toLowerCase().includes("hello! i'm your onboarding"))
  );

  return (
    <div className="h-full flex flex-col bg-background">
      {/* Messages Area */}
      <div 
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto px-4 py-6 min-h-0"
      >
        <div className="max-w-3xl mx-auto space-y-6">
          {displayMessages.length === 0 && (
            <div className="flex flex-col items-center text-center py-8">
              <div className="h-16 w-16 rounded-full bg-gradient-to-br from-blue-600/10 to-cyan-600/10 flex items-center justify-center mb-4 relative">
                <Bot className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                <div className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center animate-pulse">
                  <Zap className="h-3 w-3 text-white" />
                </div>
              </div>
              <h3 className="font-semibold text-lg mb-2">Your AI Agent is Ready</h3>
              <p className="text-sm text-muted-foreground max-w-md mb-6">
                I can autonomously handle tasks, provision accounts, schedule meetings, and answer your questions. Just tell me what you need!
              </p>
              
              {/* Capabilities Section */}
              <div className="w-full max-w-2xl mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <h4 className="text-sm font-semibold">What I Can Do</h4>
                </div>
                <div className="grid grid-cols-2 gap-3 text-left">
                  <div className="p-3 rounded-lg bg-blue-500/5 border border-blue-500/20">
                    <p className="text-xs font-semibold text-blue-600 dark:text-blue-400 mb-1">📋 Task Management</p>
                    <p className="text-xs text-muted-foreground">View tasks, mark as complete</p>
                  </div>
                  <div className="p-3 rounded-lg bg-purple-500/5 border border-purple-500/20">
                    <p className="text-xs font-semibold text-purple-600 dark:text-purple-400 mb-1">📅 Meetings</p>
                    <p className="text-xs text-muted-foreground">Schedule and view meetings</p>
                  </div>
                  <div className="p-3 rounded-lg bg-green-500/5 border border-green-500/20">
                    <p className="text-xs font-semibold text-green-600 dark:text-green-400 mb-1">💬 Account Provisioning</p>
                    <p className="text-xs text-muted-foreground">Create and access accounts</p>
                  </div>
                  <div className="p-3 rounded-lg bg-orange-500/5 border border-orange-500/20">
                    <p className="text-xs font-semibold text-orange-600 dark:text-orange-400 mb-1">❓ Q&A</p>
                    <p className="text-xs text-muted-foreground">Company info and policies</p>
                  </div>
                </div>
              </div>

              {/* Example Prompts */}
              <div className="w-full max-w-2xl">
                <p className="text-xs text-muted-foreground mb-3">Try these examples:</p>
                <div className="grid grid-cols-2 gap-2">
                  {quickActions.map((action, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      className="justify-start text-left h-auto py-2.5 px-3 hover:bg-blue-500/5 hover:border-blue-500/30 transition-all"
                      onClick={() => setInput(action.text)}
                    >
                      <span className="mr-2 text-base">{action.icon}</span>
                      <span className="text-xs flex-1">{action.text}</span>
                    </Button>
                  ))}
                </div>
              </div>

              {/* Pro Tips */}
              <div className="w-full max-w-2xl mt-6 p-4 rounded-lg bg-muted/50 border border-border/50">
                <p className="text-xs font-semibold mb-2">💡 Pro Tips</p>
                <ul className="text-xs text-muted-foreground space-y-1 text-left">
                  <li>• Be natural - just tell me what you need</li>
                  <li>• I take initiative - no need to confirm every action</li>
                  <li>• Say "I finished [task name]" to mark tasks complete</li>
                  <li>• I'll assume reasonable defaults if details are missing</li>
                </ul>
              </div>
            </div>
          )}
          
          {displayMessages.map((msg) => <ChatMessage key={msg.id} message={msg} />)}
          
          {/* Show suggestions after conversation starts */}
          {displayMessages.length > 0 && showSuggestions && !isLoading && (
            <SuggestedPrompts onSelect={handleSuggestionClick} />
          )}
          
          {isLoading && (
            <div className="flex items-start gap-3">
              <Avatar className="h-7 w-7 shrink-0 bg-gradient-to-br from-blue-600 to-cyan-600">
                <AvatarFallback className="bg-transparent">
                  <Bot className="h-4 w-4 text-white" />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="inline-block rounded-2xl px-4 py-2.5 text-sm bg-muted/50">
                  <div className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin text-blue-600 dark:text-blue-400"/>
                    <span className="text-muted-foreground">Working on it...</span>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>
        
      {/* Input Area */}
      <div className="border-t bg-background p-4 shrink-0">
        <div className="max-w-3xl mx-auto">
          <form onSubmit={handleSendMessage} className="relative">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage(e);
                }
              }}
              placeholder="Tell me what you need... (e.g., 'Show my tasks' or 'I finished the orientation')"
              className="min-h-[52px] max-h-32 resize-none rounded-xl border-2 pr-12 focus-visible:ring-1 text-sm"
              disabled={isLoading}
            />
            <Button 
              type="submit" 
              size="icon"
              className="absolute bottom-2 right-2 h-8 w-8 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 shadow-sm" 
              disabled={isLoading || !input.trim()}
            >
              <Send className="h-4 w-4" />
            </Button>
          </form>
          <p className="text-xs text-muted-foreground text-center mt-2">
            I'll take action automatically - just ask naturally!
          </p>
        </div>
      </div>
    </div>
  );
};