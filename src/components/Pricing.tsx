"use client";

import { useState } from "react";
import { Check, Sparkles } from "lucide-react";

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  // Pricing calculations
  const starterPrice = 0;
  const proPrice = isYearly ? 19 : 29;
  const enterprisePrice = "Custom";

  return (
    <section id="pricing" className="relative py-20 md:py-28 overflow-hidden">
      
      {/* Background glow overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-purple/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            Flexible Plans for{" "}
            <span className="bg-gradient-to-r from-brand-cyan to-brand-purple bg-clip-text text-transparent">
              Any Team Size
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-400">
            Get started for free or upgrade to unlock advanced automated neural capabilities. No hidden contracts.
          </p>
        </div>

        {/* Pricing Toggle Switch */}
        <div className="flex justify-center items-center gap-3.5 mb-16">
          <span className={`text-sm font-semibold transition-colors duration-300 ${!isYearly ? "text-white" : "text-slate-400"}`}>
            Monthly Billing
          </span>
          
          <button 
            onClick={() => setIsYearly(!isYearly)}
            className="relative h-7 w-12 rounded-full bg-slate-900 border border-white/10 p-0.5 transition-colors duration-300 cursor-pointer focus:outline-none"
          >
            <div 
              className={`h-5 w-5 rounded-full bg-brand-cyan transition-transform duration-300 ${
                isYearly ? "translate-x-6 bg-brand-purple" : "translate-x-0"
              }`}
            />
          </button>

          <span className={`text-sm font-semibold transition-colors duration-300 flex items-center gap-1.5 ${isYearly ? "text-white" : "text-slate-400"}`}>
            Yearly Billing
            <span className="text-[10px] bg-brand-emerald/15 text-brand-emerald border border-brand-emerald/20 px-2 py-0.5 rounded-full font-bold">
              Save 34%
            </span>
          </span>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          
          {/* Card 1: Starter */}
          <div className="rounded-2xl glass-panel p-8 flex flex-col justify-between relative group hover:border-white/20 transition-all duration-300">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Starter</span>
              <div className="mt-4 flex items-baseline">
                <span className="text-5xl font-extrabold text-white">${starterPrice}</span>
                <span className="text-slate-500 text-sm ml-2">/ month</span>
              </div>
              <p className="mt-4 text-sm text-slate-400">
                Essential tools for individuals and small startups looking to boost organization.
              </p>
              
              {/* Divider */}
              <div className="my-6 border-b border-white/[0.06]"></div>

              {/* Features List */}
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-sm text-slate-300">
                  <Check className="h-4.5 w-4.5 text-brand-cyan shrink-0" />
                  <span>3 Active Team Projects</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-300">
                  <Check className="h-4.5 w-4.5 text-brand-cyan shrink-0" />
                  <span>5GB Storage Space</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-300">
                  <Check className="h-4.5 w-4.5 text-brand-cyan shrink-0" />
                  <span>Basic GPT-4o Assistance</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-300">
                  <Check className="h-4.5 w-4.5 text-brand-cyan shrink-0" />
                  <span>Workspace Search</span>
                </li>
              </ul>
            </div>

            <button className="mt-8 w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 font-bold transition-all duration-300 cursor-pointer">
              Get Started Free
            </button>
          </div>

          {/* Card 2: Pro (Featured Plan with Neon Border Glow) */}
          <div className="rounded-2xl bg-[#090522]/60 backdrop-blur-xl border border-brand-purple/40 p-8 flex flex-col justify-between relative shadow-xl shadow-brand-purple/10">
            {/* Spotlight Accent */}
            <div className="absolute top-0 right-0 h-32 w-32 bg-brand-purple/20 rounded-full blur-3xl pointer-events-none"></div>
            
            {/* Featured Badge */}
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan px-4 py-1 text-xs font-bold text-white shadow-md">
              <Sparkles className="h-3 w-3" />
              Most Popular
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">Pro Developer</span>
              <div className="mt-4 flex items-baseline">
                <span className="text-5xl font-extrabold text-white">${proPrice}</span>
                <span className="text-slate-400 text-sm ml-2">/ month</span>
              </div>
              <p className="mt-4 text-sm text-slate-300">
                Advanced AI capabilities, full automations, and custom workflows for growing engineering teams.
              </p>
              
              {/* Divider */}
              <div className="my-6 border-b border-white/[0.06]"></div>

              {/* Features List */}
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-sm text-slate-200">
                  <Check className="h-4.5 w-4.5 text-brand-purple shrink-0" />
                  <span>Unlimited Projects & Tasks</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-200">
                  <Check className="h-4.5 w-4.5 text-brand-purple shrink-0" />
                  <span>100GB Storage Space</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-200">
                  <Check className="h-4.5 w-4.5 text-brand-purple shrink-0" />
                  <span>Pro Active Agent Assistant</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-200">
                  <Check className="h-4.5 w-4.5 text-brand-purple shrink-0" />
                  <span>Visual Neural Automations</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-200">
                  <Check className="h-4.5 w-4.5 text-brand-purple shrink-0" />
                  <span>Priority Slack Support</span>
                </li>
              </ul>
            </div>

            <button className="mt-8 w-full py-3 rounded-xl bg-gradient-to-r from-brand-purple to-brand-cyan hover:opacity-90 text-white font-bold transition-all duration-300 cursor-pointer shadow-lg shadow-brand-purple/20">
              Upgrade to Pro
            </button>
          </div>

          {/* Card 3: Enterprise */}
          <div className="rounded-2xl glass-panel p-8 flex flex-col justify-between relative group hover:border-white/20 transition-all duration-300">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Enterprise</span>
              <div className="mt-4 flex items-baseline">
                <span className="text-4xl font-extrabold text-white">{enterprisePrice}</span>
              </div>
              <p className="mt-4 text-sm text-slate-400">
                Custom models, audit logs, VPC deployments, and dedicated account specialists.
              </p>
              
              {/* Divider */}
              <div className="my-6 border-b border-white/[0.06]"></div>

              {/* Features List */}
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-sm text-slate-300">
                  <Check className="h-4.5 w-4.5 text-brand-cyan shrink-0" />
                  <span>Custom AI Model Integration</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-300">
                  <Check className="h-4.5 w-4.5 text-brand-cyan shrink-0" />
                  <span>VPC / On-Premise Deployments</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-300">
                  <Check className="h-4.5 w-4.5 text-brand-cyan shrink-0" />
                  <span>Dedicated Support Account Manager</span>
                </li>
                <li className="flex items-center gap-3 text-sm text-slate-300">
                  <Check className="h-4.5 w-4.5 text-brand-cyan shrink-0" />
                  <span>Custom SLAs & Security Review</span>
                </li>
              </ul>
            </div>

            <button className="mt-8 w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 font-bold transition-all duration-300 cursor-pointer">
              Contact Sales
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
