"use client";

import { GitFork, Terminal, LineChart, CalendarRange, Sparkles, Shield, Cpu, Zap } from "lucide-react";

export default function Features() {
  return (
    <section id="features" className="relative py-20 md:py-28 overflow-hidden bg-slate-950/20">
      
      {/* Background radial overlay */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-brand-cyan/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[400px] h-[400px] bg-brand-purple/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 px-3 py-1 text-xs font-semibold text-brand-cyan mb-4">
            <Cpu className="h-3 w-3" />
            <span>Core Capabilities</span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Meet the Proactive{" "}
            <span className="bg-gradient-to-r from-brand-cyan to-brand-purple bg-clip-text text-transparent">
              MindFlow Engine
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            A beautiful unified suite of tools designed to replace multiple SaaS tools, enhanced with local and cloud-based AI reasoning.
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Neural Automations (Spans 2 columns on desktop) */}
          <div className="md:col-span-2 rounded-2xl glass-panel glass-panel-hover p-6 md:p-8 flex flex-col justify-between overflow-hidden relative group">
            <div className="absolute top-0 right-0 h-40 w-40 bg-brand-purple/10 rounded-full blur-3xl pointer-events-none group-hover:bg-brand-purple/20 transition-all duration-300"></div>
            
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-purple/10 text-brand-purple border border-brand-purple/20 mb-6">
                <GitFork className="h-5 w-5" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Neural Automations</h3>
              <p className="text-sm text-slate-400 max-w-md">
                Connect your workspace directly to external webhooks and trigger complex, multi-agent AI task sequences using our simple visual node interface.
              </p>
            </div>

            {/* Visual Node Editor Mockup */}
            <div className="mt-8 rounded-xl bg-slate-950/50 border border-white/[0.04] p-4 flex flex-col gap-4 overflow-x-auto">
              <div className="flex items-center justify-between min-w-[500px]">
                
                {/* Node 1: Trigger */}
                <div className="p-3 rounded-lg bg-[#090522] border border-brand-purple/30 flex flex-col gap-1 w-36 shadow-lg shadow-brand-purple/5">
                  <div className="flex items-center gap-1.5 text-[10px] text-brand-purple font-semibold uppercase tracking-wider">
                    <Zap className="h-3 w-3" /> Trigger
                  </div>
                  <span className="text-xs font-bold text-white">Project Blocked</span>
                  <span className="text-[8px] text-slate-500">Status changed in board</span>
                </div>

                {/* Connection Line */}
                <div className="flex-1 h-[2px] bg-gradient-to-r from-brand-purple to-brand-cyan relative">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-2 w-2 bg-brand-cyan rounded-full animate-ping"></div>
                </div>

                {/* Node 2: Action (AI) */}
                <div className="p-3 rounded-lg bg-[#04081c] border border-brand-cyan/30 flex flex-col gap-1 w-36 shadow-lg shadow-brand-cyan/5">
                  <div className="flex items-center gap-1.5 text-[10px] text-brand-cyan font-semibold uppercase tracking-wider">
                    <Sparkles className="h-3 w-3 animate-pulse" /> AI Agent
                  </div>
                  <span className="text-xs font-bold text-white">Analyze Blocker</span>
                  <span className="text-[8px] text-slate-500">LLM creates draft checklist</span>
                </div>

                {/* Connection Line */}
                <div className="flex-1 h-[2px] bg-gradient-to-r from-brand-cyan to-brand-emerald relative">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-2 w-2 bg-brand-emerald rounded-full animate-ping animate-delay-300"></div>
                </div>

                {/* Node 3: Result */}
                <div className="p-3 rounded-lg bg-[#031510] border border-brand-emerald/30 flex flex-col gap-1 w-36 shadow-lg shadow-brand-emerald/5">
                  <div className="flex items-center gap-1.5 text-[10px] text-brand-emerald font-semibold uppercase tracking-wider">
                    <Shield className="h-3 w-3" /> Output
                  </div>
                  <span className="text-xs font-bold text-white">Slack Notify Team</span>
                  <span className="text-[8px] text-slate-500">Post summary & link</span>
                </div>

              </div>
            </div>
          </div>

          {/* Card 2: Command Bar CMD+K (Spans 1 column) */}
          <div className="rounded-2xl glass-panel glass-panel-hover p-6 md:p-8 flex flex-col justify-between overflow-hidden relative group">
            <div className="absolute top-0 right-0 h-40 w-40 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none group-hover:bg-brand-cyan/20 transition-all duration-300"></div>
            
            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20 mb-6">
                <Terminal className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Omnipresent CMD+K</h3>
              <p className="text-sm text-slate-400">
                Invoke the global search bar anywhere in the app to trigger shortcuts, query documents, or request AI updates.
              </p>
            </div>

            {/* CMD+K list display */}
            <div className="mt-8 rounded-lg bg-slate-950/80 border border-white/[0.05] overflow-hidden">
              <div className="px-3.5 py-2.5 border-b border-white/[0.05] bg-slate-900/50 flex items-center justify-between">
                <span className="text-[10px] font-semibold text-slate-400">Search Workspace...</span>
                <span className="text-[9px] bg-slate-800 text-slate-500 px-1 rounded">ESC</span>
              </div>
              <div className="p-1.5 flex flex-col gap-1">
                <div className="px-2 py-1.5 rounded bg-brand-cyan/10 border border-brand-cyan/20 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-brand-cyan">/summarize</span>
                  <span className="text-[8px] text-slate-500">Summarize active sprint docs</span>
                </div>
                <div className="px-2 py-1.5 rounded hover:bg-white/5 flex items-center justify-between transition-colors">
                  <span className="text-[10px] font-semibold text-slate-300">/generate-tasks</span>
                  <span className="text-[8px] text-slate-500">Create ticket checklist</span>
                </div>
                <div className="px-2 py-1.5 rounded hover:bg-white/5 flex items-center justify-between transition-colors">
                  <span className="text-[10px] font-semibold text-slate-300">/add-integration</span>
                  <span className="text-[8px] text-slate-500">Connect Github repository</span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 3: Real-time Metrics (Spans 1 column) */}
          <div className="rounded-2xl glass-panel glass-panel-hover p-6 md:p-8 flex flex-col justify-between overflow-hidden relative group">
            <div className="absolute top-0 right-0 h-40 w-40 bg-brand-emerald/10 rounded-full blur-3xl pointer-events-none group-hover:bg-brand-emerald/20 transition-all duration-300"></div>

            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-emerald/10 text-brand-emerald border border-brand-emerald/20 mb-6">
                <LineChart className="h-5 w-5" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Metrics & Insights</h3>
              <p className="text-sm text-slate-400">
                Track how much engineering time you save using automated workflows, structured code reviews, and meeting summaries.
              </p>
            </div>

            {/* SVG Chart display */}
            <div className="mt-8 rounded-lg bg-slate-950/60 border border-white/[0.04] p-3 flex flex-col gap-2">
              <div className="flex justify-between items-center text-[10px] text-slate-400">
                <span>Time Saved Weekly</span>
                <span className="text-brand-emerald font-bold">+34 hrs</span>
              </div>
              
              {/* Actual Mini SVG Line Chart */}
              <div className="h-14 w-full flex items-end">
                <svg className="h-full w-full overflow-visible" viewBox="0 0 100 30" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10b981" stopOpacity="0.2"/>
                      <stop offset="100%" stopColor="#10b981" stopOpacity="0"/>
                    </linearGradient>
                  </defs>
                  {/* Fill path */}
                  <path d="M0,30 Q20,15 40,22 T80,8 T100,2 L100,30 L0,30 Z" fill="url(#chartGlow)" />
                  {/* Line path */}
                  <path d="M0,30 Q20,15 40,22 T80,8 T100,2" fill="none" stroke="#10b981" strokeWidth="1.5" />
                  {/* Glowing dot at the end */}
                  <circle cx="100" cy="2" r="2" fill="#10b981" className="animate-pulse" />
                </svg>
              </div>
            </div>
          </div>

          {/* Card 4: Timeline & Gantt Chart (Spans 2 columns on desktop) */}
          <div className="md:col-span-2 rounded-2xl glass-panel glass-panel-hover p-6 md:p-8 flex flex-col justify-between overflow-hidden relative group">
            <div className="absolute top-0 right-0 h-40 w-40 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none group-hover:bg-brand-cyan/20 transition-all duration-300"></div>

            <div>
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-cyan/10 text-brand-cyan border border-brand-cyan/20 mb-6">
                <CalendarRange className="h-5 w-5" />
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-white mb-2">Predictive Timeline Schedules</h3>
              <p className="text-sm text-slate-400 max-w-md">
                View auto-assigned task timelines that predict developer velocity, flag blockers ahead of time, and balance workloads dynamically.
              </p>
            </div>

            {/* Mock Timeline UI */}
            <div className="mt-8 rounded-xl bg-slate-950/50 border border-white/[0.04] p-4 flex flex-col gap-3">
              <div className="grid grid-cols-5 gap-2 text-[9px] text-slate-500 border-b border-white/[0.04] pb-2 font-semibold">
                <span>TASK NAME</span>
                <span>MON</span>
                <span>TUE</span>
                <span>WED</span>
                <span>THU/FRI</span>
              </div>
              
              {/* Row 1 */}
              <div className="grid grid-cols-5 gap-2 items-center">
                <span className="text-[10px] font-medium text-slate-300 truncate">Landing Design</span>
                <div className="col-span-2 h-5 rounded-full bg-gradient-to-r from-brand-purple/40 to-brand-cyan/40 border border-brand-cyan/30 flex items-center px-2">
                  <span className="text-[8px] text-white font-bold truncate">Completed</span>
                </div>
                <div></div>
                <div></div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-5 gap-2 items-center">
                <span className="text-[10px] font-medium text-slate-300 truncate">API Integration</span>
                <div></div>
                <div className="col-span-3 h-5 rounded-full bg-gradient-to-r from-brand-cyan/40 to-brand-emerald/40 border border-brand-emerald/30 flex items-center px-2 relative">
                  <span className="text-[8px] text-white font-bold truncate">Active Dev</span>
                  <div className="absolute top-1/2 right-1.5 -translate-y-1/2 h-1.5 w-1.5 bg-brand-emerald rounded-full animate-ping"></div>
                </div>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-5 gap-2 items-center">
                <span className="text-[10px] font-medium text-slate-300 truncate">Core testing</span>
                <div></div>
                <div></div>
                <div></div>
                <div className="h-5 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center px-2">
                  <span className="text-[8px] text-slate-500 truncate">Pending API</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
