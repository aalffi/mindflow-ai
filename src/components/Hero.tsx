"use client";

import { ArrowRight, Play, CheckCircle2, Terminal, MessageSquareCode, Sparkles, Activity } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Neon Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-purple/15 rounded-full blur-[120px] pointer-events-none animate-pulse-slow"></div>
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-brand-cyan/15 rounded-full blur-[100px] pointer-events-none animate-pulse-slow animate-delay-200"></div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 grid-bg opacity-35 pointer-events-none"></div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Announcement Badge */}
        <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-purple/30 bg-brand-purple/10 px-3.5 py-1.5 text-xs font-semibold text-brand-purple hover:border-brand-purple/60 hover:bg-brand-purple/20 transition-all duration-300 mb-8 cursor-pointer select-none">
          <Sparkles className="h-3.5 w-3.5 text-brand-cyan animate-pulse" />
          <span>Introducing MindFlow Workspace 2.0</span>
          <ArrowRight className="h-3 w-3" />
        </div>

        {/* Headline */}
        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl leading-tight">
          The AI-Powered Workspace for{" "}
          <span className="bg-gradient-to-r from-brand-cyan via-brand-purple to-brand-emerald bg-clip-text text-transparent animate-delay-200">
            Supercharged Productivity
          </span>
        </h1>

        {/* Sub-headline */}
        <p className="mx-auto mt-6 max-w-2xl text-base sm:text-lg md:text-xl text-slate-400 font-medium">
          MindFlow AI consolidates your projects, notes, and automations into a single workspace, powered by proactive intelligence that handles the busywork.
        </p>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto relative group rounded-full p-[1px] cursor-pointer shadow-lg shadow-brand-purple/25 hover:shadow-brand-purple/40 transition-all duration-300">
            <span className="absolute inset-0 bg-gradient-to-r from-brand-purple via-brand-cyan to-brand-purple animate-border-shimmer bg-[length:200%_auto] rounded-full"></span>
            <div className="relative flex items-center justify-center gap-2 rounded-full bg-[#030014] hover:bg-transparent px-8 py-4 text-base font-bold text-white transition-all duration-300">
              Get Started Free
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </div>
          </button>
          
          <button className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 px-8 py-4 text-base font-bold text-slate-200 hover:text-white transition-all duration-300 cursor-pointer">
            <Play className="h-4 w-4 fill-current text-brand-cyan" />
            Watch 2-Min Demo
          </button>
        </div>

        {/* UI Dashboard Mockup */}
        <div className="mt-16 md:mt-24 relative mx-auto max-w-5xl rounded-2xl glass-panel shadow-2xl shadow-black/80 p-3 md:p-4 animate-float border-white/[0.08]">
          {/* Subtle Glow Reflection inside dashboard wrapper */}
          <div className="absolute -inset-0.5 bg-gradient-to-tr from-brand-purple/20 via-transparent to-brand-cyan/20 rounded-2xl blur-md opacity-70 pointer-events-none"></div>

          {/* Actual Mockup container */}
          <div className="relative rounded-xl bg-[#030014]/85 overflow-hidden flex flex-col border border-white/[0.05] aspect-[16/10]">
            
            {/* Window Controls & Path */}
            <div className="flex h-11 items-center justify-between px-4 border-b border-white/[0.05] bg-slate-950/45">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full bg-red-500/80"></span>
                <span className="h-3 w-3 rounded-full bg-yellow-500/80"></span>
                <span className="h-3 w-3 rounded-full bg-green-500/80"></span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1 rounded bg-white/5 text-[10px] text-slate-400 font-mono tracking-wider">
                <Terminal className="h-3 w-3 text-brand-cyan" />
                <span>workspace.mindflow.ai/zenith-project</span>
              </div>
              <div className="w-12"></div> {/* Spacer to align path center */}
            </div>

            {/* Dashboard Workspace Layout */}
            <div className="flex flex-1 overflow-hidden">
              
              {/* Sidebar */}
              <div className="hidden sm:flex w-16 md:w-20 flex-col items-center py-6 border-r border-white/[0.05] bg-slate-950/20 gap-8">
                <div className="h-8 w-8 rounded bg-gradient-to-br from-brand-purple to-brand-cyan p-[1px]">
                  <div className="h-full w-full bg-[#030014] rounded flex items-center justify-center font-bold text-white text-xs">M</div>
                </div>
                <div className="flex flex-1 flex-col gap-6 text-slate-500">
                  <span className="p-2 bg-white/5 text-brand-cyan rounded-lg cursor-pointer"><Activity className="h-5 w-5" /></span>
                  <span className="p-2 hover:bg-white/5 hover:text-white rounded-lg transition-colors cursor-pointer"><CheckCircle2 className="h-5 w-5" /></span>
                  <span className="p-2 hover:bg-white/5 hover:text-white rounded-lg transition-colors cursor-pointer"><MessageSquareCode className="h-5 w-5" /></span>
                </div>
                <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center text-[10px] text-slate-300">
                  JD
                </div>
              </div>

              {/* Main Content Pane */}
              <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
                
                {/* Center Column: Task list & Analytics */}
                <div className="flex-1 p-4 md:p-6 overflow-hidden flex flex-col gap-4 text-left">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-sm md:text-base font-bold text-white">Zenith Project Board</h3>
                      <p className="text-[10px] md:text-xs text-slate-400">Team sprint planning & executions</p>
                    </div>
                    <span className="text-[10px] bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20 px-2 py-0.5 rounded-full font-semibold">Active Sprint</span>
                  </div>

                  {/* Tasks List */}
                  <div className="flex flex-col gap-2.5 overflow-y-auto max-h-[160px] md:max-h-none">
                    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] flex items-center justify-between group hover:bg-white/[0.04] hover:border-brand-purple/20 transition-all duration-300">
                      <div className="flex items-center gap-3">
                        <input type="checkbox" defaultChecked className="accent-brand-purple rounded h-4 w-4 bg-transparent border-white/20" />
                        <div>
                          <p className="text-xs font-semibold text-slate-200 line-through">Draft AI automation schema</p>
                          <p className="text-[9px] text-slate-500">Updated 2h ago • Assigned to John</p>
                        </div>
                      </div>
                      <span className="text-[9px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded">Completed</span>
                    </div>

                    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] flex items-center justify-between group hover:bg-white/[0.04] hover:border-brand-cyan/20 transition-all duration-300">
                      <div className="flex items-center gap-3">
                        <input type="checkbox" className="accent-brand-cyan rounded h-4 w-4 bg-transparent border-white/20" />
                        <div>
                          <p className="text-xs font-semibold text-white">Optimize vector embedding database queries</p>
                          <p className="text-[9px] text-slate-500">High priority • Assigned to AI Agent</p>
                        </div>
                      </div>
                      <span className="text-[9px] bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20 px-2 py-0.5 rounded animate-pulse">In Progress</span>
                    </div>

                    <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04] flex items-center justify-between group hover:bg-white/[0.04] hover:border-brand-purple/20 transition-all duration-300">
                      <div className="flex items-center gap-3">
                        <input type="checkbox" className="accent-brand-purple rounded h-4 w-4 bg-transparent border-white/20" />
                        <div>
                          <p className="text-xs font-semibold text-white">Design dashboard landing layout</p>
                          <p className="text-[9px] text-slate-500">Normal priority • Assigned to Sarah</p>
                        </div>
                      </div>
                      <span className="text-[9px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded">To Do</span>
                    </div>
                  </div>

                  {/* AI Suggestion Alert Box */}
                  <div className="relative mt-2 p-3.5 rounded-lg border border-brand-purple/25 bg-brand-purple/5 overflow-hidden">
                    <div className="absolute top-0 right-0 h-16 w-16 bg-brand-purple/10 rounded-full blur-lg"></div>
                    <div className="flex items-start gap-2.5">
                      <Sparkles className="h-4.5 w-4.5 text-brand-purple shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-xs font-bold text-slate-200">MindFlow AI Recommendation</h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          {"Detected redundancy between \"Draft AI automation schema\" and \"Vector embedding optimization\". I can combine these workflows for you."}
                        </p>
                        <div className="flex gap-2 mt-2">
                          <button className="text-[9px] bg-brand-purple text-white px-2.5 py-1 rounded font-bold hover:bg-brand-purple/90 transition-colors cursor-pointer">Merge Workflows</button>
                          <button className="text-[9px] bg-transparent text-slate-400 border border-white/10 hover:border-white/20 px-2.5 py-1 rounded font-bold transition-colors cursor-pointer">Dismiss</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: AI Chat Assistant Panel */}
                <div className="w-full md:w-72 border-t md:border-t-0 md:border-l border-white/[0.05] bg-slate-950/20 p-4 flex flex-col justify-between text-left">
                  <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-2 pb-3 border-b border-white/[0.05]">
                      <div className="h-6 w-6 rounded-full bg-brand-purple/10 flex items-center justify-center border border-brand-purple/20">
                        <Sparkles className="h-3 w-3 text-brand-purple" />
                      </div>
                      <span className="text-xs font-bold text-white">MindFlow Assistant</span>
                    </div>

                    {/* Chat Messages */}
                    <div className="flex flex-col gap-3 text-[10px] md:text-xs">
                      {/* User message */}
                      <div className="self-end bg-slate-900 border border-white/5 rounded-lg rounded-tr-none p-2 max-w-[85%] text-slate-300">
                        Suggest automatic triggers for design reviews.
                      </div>
                      
                      {/* AI response */}
                      <div className="self-start bg-brand-purple/10 border border-brand-purple/20 rounded-lg rounded-tl-none p-2.5 max-w-[90%] text-slate-200">
                        {"I've configured 2 triggers:"}
                        <ul className="list-disc list-inside mt-1 space-y-0.5 text-slate-400">
                          <li>Figma export &rarr; Slack notify</li>
                          <li>Design tag &rarr; Auto task assign</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Input Chat mockup */}
                  <div className="relative mt-4">
                    <input 
                      type="text" 
                      placeholder="Ask MindFlow..." 
                      disabled
                      className="w-full rounded-md bg-white/[0.03] border border-white/[0.08] px-3 py-2 text-[10px] text-slate-300 placeholder-slate-500 focus:outline-none"
                    />
                    <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                      <span className="text-[8px] bg-slate-800 text-slate-500 px-1 py-0.5 rounded font-mono">⌘K</span>
                      <ArrowRight className="h-3 w-3 text-brand-purple" />
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
