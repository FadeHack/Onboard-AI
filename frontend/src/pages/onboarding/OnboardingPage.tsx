// src/pages/onboarding/OnboardingPage.tsx
import { TaskList } from '@/components/onboarding/TaskList';
import { Chat } from '@/components/onboarding/Chat';
import { Bot, Zap, MessageSquare } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const OnboardingPage = () => {
  return (
    <>
      {/* Desktop Layout */}
      <div className="hidden lg:flex h-[calc(100vh-3.5rem)] gap-0">
        {/* Left Side - Welcome + Tasks */}
        <div className="w-2/5 flex flex-col gap-4 min-h-0 p-4 border-r border-border/40">
          {/* Welcome Card */}
          <Card className="border-border/50 shadow-sm shrink-0">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="h-12 w-12 rounded-xl bg-linear-to-br from-blue-600 to-cyan-600 flex items-center justify-center shadow-md shrink-0">
                  <Bot className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <h1 className="text-2xl font-bold tracking-tight mb-2">
                    Welcome to Your Onboarding!
                  </h1>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Your AI agent can help complete tasks, provision accounts, schedule meetings, and more. Just ask!
                  </p>
                </div>
              </div>

              {/* Quick Info Cards */}
              <div className="grid grid-cols-2 gap-3 mt-6">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-linear-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20">
                  <div className="h-8 w-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <Zap className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">AI Agent</p>
                    <p className="text-sm font-semibold">Active</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-linear-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20">
                  <div className="h-8 w-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <MessageSquare className="h-4 w-4 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Support</p>
                    <p className="text-sm font-semibold">24/7</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Task List */}
          <div className="flex-1 min-h-0 overflow-hidden">
            <TaskList />
          </div>
        </div>

        {/* Right Side - Chat */}
        <div className="flex-1 min-h-0 overflow-hidden">
          <Chat />
        </div>
      </div>

      {/* Mobile Layout with Tabs */}
      <div className="lg:hidden h-[calc(100vh-3.5rem)] flex flex-col">
        {/* Welcome Header - Mobile */}
        <div className="p-4 border-b border-border/40 shrink-0">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-linear-to-br from-blue-600 to-cyan-600 flex items-center justify-center shadow-md">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <div className="flex-1">
              <h1 className="text-lg font-bold">Welcome to Your Onboarding!</h1>
              <p className="text-xs text-muted-foreground">Your AI agent is here to help</p>
            </div>
          </div>
        </div>

        {/* Tabs for Mobile */}
        <Tabs defaultValue="chat" className="flex-1 flex flex-col min-h-0">
          <TabsList className="w-full rounded-none border-b shrink-0">
            <TabsTrigger value="chat" className="flex-1">
              <MessageSquare className="h-4 w-4 mr-2" />
              AI Agent
            </TabsTrigger>
            <TabsTrigger value="tasks" className="flex-1">
              <Zap className="h-4 w-4 mr-2" />
              My Tasks
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="chat" className="flex-1 min-h-0 mt-0">
            <Chat />
          </TabsContent>
          
          <TabsContent value="tasks" className="flex-1 min-h-0 mt-0 p-4">
            <TaskList />
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
};

export default OnboardingPage;