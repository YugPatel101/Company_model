"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mic, 
  Send, 
  Sparkles, 
  Award, 
  CheckCircle, 
  AlertCircle, 
  Loader2, 
  MessageSquare,
  RefreshCw
} from "lucide-react";

export default function LiveDemo() {
  const [inputText, setInputText] = useState("");
  const [status, setStatus] = useState<"idle" | "recording" | "typing" | "analyzing" | "completed">("idle");
  const [activeTab, setActiveTab] = useState<"feedback" | "improved">("feedback");
  const typingTimerRef = useRef<NodeJS.Timeout | null>(null);

  const sampleAnswer = "Sure! I've been a frontend engineer for 4 years, specializing in React and Next.js. In my last role at TechCorp, I rebuilt our customer dashboard using Next.js App Router, which improved page load times by 40% and improved Web Vitals. I'm highly focused on writing clean, accessible TypeScript code and optimizing performance.";

  const handleMicClick = () => {
    if (status === "idle") {
      setStatus("recording");
      setInputText("");
      
      // Simulate speech-to-text typing after a short delay
      let i = 0;
      const speed = 25; // typing speed
      
      setTimeout(() => {
        setStatus("typing");
        const type = () => {
          if (i < sampleAnswer.length) {
            setInputText(sampleAnswer.substring(0, i + 1));
            i++;
            typingTimerRef.current = setTimeout(type, speed);
          } else {
            setStatus("idle");
          }
        };
        type();
      }, 1500);
    } else if (status === "recording" || status === "typing") {
      if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
      setInputText(sampleAnswer);
      setStatus("idle");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    setStatus("analyzing");
    
    // Simulate AI analysis delay
    setTimeout(() => {
      setStatus("completed");
    }, 2500);
  };

  const handleReset = () => {
    setInputText("");
    setStatus("idle");
  };

  return (
    <section id="demo" className="py-24 relative overflow-hidden bg-dot-grid">
      <div className="mx-auto max-w-7xl px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            className="text-xs uppercase tracking-widest text-brand-purple font-bold mb-3"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Live Sandbox
          </motion.h2>
          <motion.h3 
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Try the Interactive Interview
          </motion.h3>
          <motion.p 
            className="text-lg text-zinc-400 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Click the microphone to simulate answering the question, then submit to see how the AI evaluates you in real-time.
          </motion.p>
        </div>

        {/* Demo Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-6xl mx-auto">
          
          {/* Left Column - Mock Interview Simulator */}
          <motion.div 
            className="lg:col-span-7 rounded-3xl glass-card border border-white/5 overflow-hidden flex flex-col justify-between min-h-[480px] relative shadow-2xl"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            {/* Simulator Header */}
            <div className="border-b border-zinc-800/60 bg-zinc-950/40 p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-2.5 w-2.5 rounded-full bg-brand-purple animate-ping" />
                <span className="text-sm font-semibold text-zinc-300">Technical mock session #104</span>
              </div>
              <span className="text-xs font-semibold text-zinc-500 bg-zinc-900/60 rounded-lg px-2.5 py-1 border border-zinc-800/80">
                React/Next.js Role
              </span>
            </div>

            {/* Conversational Screen */}
            <div className="p-6 md:p-8 flex-1 flex flex-col gap-6">
              {/* Interviewer Speech */}
              <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-brand-purple to-brand-blue flex items-center justify-center font-bold text-white shadow-md text-sm shrink-0">
                  AI
                </div>
                <div className="rounded-2xl rounded-tl-none bg-zinc-900/80 border border-zinc-800/80 p-5 max-w-[85%]">
                  <p className="text-xs font-semibold text-brand-purple mb-1 uppercase tracking-wider">AI Interviewer</p>
                  <p className="text-sm md:text-base text-zinc-200 leading-relaxed font-medium">
                    &ldquo;Tell me about yourself. Walk me through your background and your experience working with React or Next.js.&rdquo;
                  </p>
                </div>
              </div>

              {/* User Answer Container */}
              {inputText && (
                <div className="flex items-start gap-4 justify-end">
                  <div className="rounded-2xl rounded-tr-none bg-brand-purple/10 border border-brand-purple/20 p-5 max-w-[85%]">
                    <p className="text-xs font-semibold text-purple-300 mb-1 uppercase tracking-wider text-right">Your Response</p>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {inputText}
                      {(status === "recording" || status === "typing") && (
                        <span className="inline-block w-1.5 h-4 ml-1 bg-brand-purple animate-pulse" />
                      )}
                    </p>
                  </div>
                  <div className="h-10 w-10 rounded-xl bg-zinc-800 flex items-center justify-center font-semibold text-zinc-300 text-sm shrink-0">
                    ME
                  </div>
                </div>
              )}

              {/* Recording Animation */}
              {status === "recording" && (
                <div className="flex flex-col items-center justify-center py-6 gap-3">
                  {/* Sound Wave */}
                  <div className="flex items-center gap-1.5 h-8">
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-1 rounded-full bg-brand-purple"
                        animate={{
                          height: [8, 32, 8]
                        }}
                        transition={{
                          duration: 0.6 + i * 0.1,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-purple-300 uppercase tracking-widest animate-pulse">
                    Listening for speech...
                  </span>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSubmit} className="border-t border-zinc-800/60 bg-zinc-950/20 p-5">
              <div className="relative flex items-center bg-zinc-900/60 border border-zinc-800/80 rounded-2xl p-2 focus-within:border-brand-purple/50 transition-colors">
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder={status === "typing" ? "Generating speech simulation..." : "Type your response here..."}
                  disabled={status === "recording" || status === "typing" || status === "analyzing"}
                  className="flex-1 bg-transparent border-0 outline-none resize-none h-12 text-sm text-zinc-200 placeholder-zinc-500 py-2.5 px-3 scrollbar-thin"
                />

                <div className="flex items-center gap-2 pr-2">
                  <button
                    type="button"
                    onClick={handleMicClick}
                    disabled={status === "analyzing"}
                    className={`h-10 w-10 rounded-xl flex items-center justify-center transition-all ${
                      status === "recording" || status === "typing"
                        ? "bg-red-500 text-white animate-pulse"
                        : "bg-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-700/80"
                    }`}
                    title="Simulate Speech Input"
                  >
                    <Mic className="h-5 w-5" />
                  </button>
                  <button
                    type="submit"
                    disabled={!inputText.trim() || status !== "idle"}
                    className="h-10 w-10 rounded-xl bg-brand-purple text-white flex items-center justify-center hover:opacity-90 disabled:opacity-50 disabled:hover:opacity-50 transition-all shadow-md shadow-brand-purple/20"
                  >
                    <Send className="h-4.5 w-4.5" />
                  </button>
                </div>
              </div>
            </form>
          </motion.div>

          {/* Right Column - AI Feedback Panel */}
          <motion.div 
            className="lg:col-span-5 rounded-3xl glass-card border border-white/5 p-6 md:p-8 flex flex-col justify-center min-h-[480px] shadow-2xl relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <AnimatePresence mode="wait">
              {/* IDLE state */}
              {status === "idle" && !inputText && (
                <motion.div
                  key="idle"
                  className="text-center py-10"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <div className="h-14 w-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto mb-6 shadow-md">
                    <Sparkles className="h-6 w-6 text-brand-purple animate-pulse" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">Evaluation Panel</h4>
                  <p className="text-sm text-zinc-400 max-w-xs mx-auto leading-relaxed">
                    Provide an answer on the left by typing or clicking the microphone, then submit to receive detailed AI coaching.
                  </p>
                </motion.div>
              )}

              {/* RECORDING/TYPING state */}
              {(status === "recording" || status === "typing" || (status === "idle" && inputText)) && (
                <motion.div
                  key="typing-state"
                  className="text-center py-10"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <div className="h-14 w-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center mx-auto mb-6 shadow-md">
                    <MessageSquare className="h-6 w-6 text-brand-blue animate-bounce" />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">Answer Drafted</h4>
                  <p className="text-sm text-zinc-400 max-w-xs mx-auto leading-relaxed mb-6">
                    Review your response inside the chat screen, and click the send button to run AI evaluation.
                  </p>
                  <button
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 px-3.5 py-1.5 text-xs font-semibold text-zinc-400 hover:text-white transition-colors"
                  >
                    <RefreshCw className="h-3 w-3" />
                    <span>Clear Answer</span>
                  </button>
                </motion.div>
              )}

              {/* ANALYZING state */}
              {status === "analyzing" && (
                <motion.div
                  key="analyzing-state"
                  className="text-center py-10 flex flex-col items-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Loader2 className="h-10 w-10 text-brand-cyan animate-spin mb-6" />
                  <h4 className="text-xl font-bold text-white mb-3">Analyzing Response</h4>
                  <div className="w-full max-w-[240px] space-y-3 mt-2">
                    <div className="flex items-center justify-between text-xs text-zinc-500 font-semibold">
                      <span>Syntax & Grammar</span>
                      <span className="text-brand-cyan animate-pulse">Running...</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-zinc-500 font-semibold">
                      <span>Semantic Relevance</span>
                      <span className="text-brand-cyan animate-pulse">Running...</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-zinc-500 font-semibold">
                      <span>Structure & Metrics</span>
                      <span className="text-zinc-600">Pending</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* COMPLETED evaluation state */}
              {status === "completed" && (
                <motion.div
                  key="completed-state"
                  className="flex flex-col h-full"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                >
                  {/* Result Header */}
                  <div className="flex items-center justify-between border-b border-zinc-800/60 pb-4 mb-4">
                    <div>
                      <span className="text-xs font-bold text-brand-purple uppercase tracking-wider block mb-1">AI Report</span>
                      <h4 className="text-lg font-bold text-white">Performance Score</h4>
                    </div>
                    <div className="flex items-baseline gap-0.5 rounded-2xl bg-brand-purple/10 px-4 py-2 border border-brand-purple/20 shadow-lg shadow-brand-purple/5">
                      <span className="text-2xl font-extrabold text-purple-400">92</span>
                      <span className="text-xs text-zinc-500">/100</span>
                    </div>
                  </div>

                  {/* Tabs */}
                  <div className="flex border-b border-zinc-800/80 mb-5 text-sm gap-4">
                    <button
                      onClick={() => setActiveTab("feedback")}
                      className={`pb-2.5 font-bold transition-all relative ${
                        activeTab === "feedback" ? "text-brand-purple" : "text-zinc-500 hover:text-zinc-300"
                      }`}
                    >
                      Feedback
                      {activeTab === "feedback" && (
                        <motion.div className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-purple" layoutId="activeTabGlow" />
                      )}
                    </button>
                    <button
                      onClick={() => setActiveTab("improved")}
                      className={`pb-2.5 font-bold transition-all relative ${
                        activeTab === "improved" ? "text-brand-purple" : "text-zinc-500 hover:text-zinc-300"
                      }`}
                    >
                      AI Optimized Answer
                      {activeTab === "improved" && (
                        <motion.div className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-purple" layoutId="activeTabGlow" />
                      )}
                    </button>
                  </div>

                  {/* Tab Contents */}
                  <div className="flex-1 overflow-y-auto max-h-[250px] pr-2 scrollbar-thin">
                    {activeTab === "feedback" ? (
                      <div className="space-y-4">
                        {/* Strengths */}
                        <div className="flex gap-3">
                          <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                          <div>
                            <h5 className="text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1">Strong Points</h5>
                            <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
                              Excellent structured intro utilizing the Past-Present-Future formula. Clear quantification of impact (&ldquo;40% speed upgrade&rdquo;).
                            </p>
                          </div>
                        </div>

                        {/* Weaknesses */}
                        <div className="flex gap-3">
                          <AlertCircle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                          <div>
                            <h5 className="text-xs font-bold text-zinc-300 uppercase tracking-wider mb-1">Improvement Tips</h5>
                            <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
                              To sound more senior, elaborate on which specific React 19 / Next.js features (e.g. Server Components, Suspense boundaries) you utilized for the rebuild.
                            </p>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="rounded-xl bg-zinc-900/60 border border-zinc-800 p-4 relative">
                        <Award className="absolute right-3 top-3 h-5 w-5 text-brand-cyan opacity-25" />
                        <p className="text-xs md:text-sm text-zinc-300 italic leading-relaxed">
                          &ldquo;Sure! I am a senior frontend engineer with 4 years of experience specializing in React and Next.js. In my previous role at TechCorp, I engineered a high-performance customer dashboard using Next.js App Router and React Server Components. By leveraging suspense boundaries and caching mechanisms, I reduced initial page load times by 40% while significantly boosting core web vitals. I prioritize robust TypeScript styling, scalability, and code accessibility.&rdquo;
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Reset button inside report */}
                  <div className="mt-5 pt-4 border-t border-zinc-800/60 flex justify-end">
                    <button
                      onClick={handleReset}
                      className="inline-flex items-center gap-2 rounded-xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-850 px-4 py-2 text-xs font-semibold text-zinc-300 hover:text-white transition-all shadow-sm"
                    >
                      <RefreshCw className="h-3 w-3" />
                      <span>Reset Sandbox</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
