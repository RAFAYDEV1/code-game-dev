'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Layout, Terminal } from 'lucide-react';
import { soundFX } from '@/lib/audio';

interface LiveCodeEditorProps {
  initialCode: {
    html: string;
    css: string;
    js: string;
  };
  onRunSuccess?: () => void;
}

export function LiveCodeEditor({ initialCode, onRunSuccess }: LiveCodeEditorProps) {
  const [activeTab, setActiveTab] = useState<'html' | 'css' | 'js'>('html');
  const [htmlCode, setHtmlCode] = useState(initialCode.html);
  const [cssCode, setCssCode] = useState(initialCode.css);
  const [jsCode, setJsCode] = useState(initialCode.js);
  const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
  const [previewKey, setPreviewKey] = useState(0);

  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Sync if initialCode changes
  useEffect(() => {
    setHtmlCode(initialCode.html);
    setCssCode(initialCode.css);
    setJsCode(initialCode.js);
    setConsoleLogs([]);
  }, [initialCode]);

  const generateSourceDoc = () => {
    return `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <style>
            ${cssCode}
          </style>
          <script>
            // Intercept console.log and post back to parent window
            (function() {
              const originalLog = console.log;
              const originalError = console.error;
              console.log = function(...args) {
                originalLog.apply(console, args);
                window.parent.postMessage({ type: 'CONSOLE_LOG', payload: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') }, '*');
              };
              console.error = function(...args) {
                originalError.apply(console, args);
                window.parent.postMessage({ type: 'CONSOLE_ERROR', payload: args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') }, '*');
              };
              window.onerror = function(msg) {
                window.parent.postMessage({ type: 'CONSOLE_ERROR', payload: msg }, '*');
              };
            })();
          </script>
        </head>
        <body>
          ${htmlCode}
          <script>
            try {
              ${jsCode}
            } catch (err) {
              console.error(err.message);
            }
          </script>
        </body>
      </html>
    `;
  };

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'CONSOLE_LOG') {
        setConsoleLogs((prev) => [...prev.slice(-20), `> ${event.data.payload}`]);
      } else if (event.data?.type === 'CONSOLE_ERROR') {
        setConsoleLogs((prev) => [...prev.slice(-20), `[ERROR] ${event.data.payload}`]);
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const handleRun = () => {
    soundFX.playClick();
    setConsoleLogs([]);
    setPreviewKey((k) => k + 1);
    if (onRunSuccess) onRunSuccess();
  };

  const handleReset = () => {
    soundFX.playClick();
    setHtmlCode(initialCode.html);
    setCssCode(initialCode.css);
    setJsCode(initialCode.js);
    setConsoleLogs([]);
    setPreviewKey((k) => k + 1);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-4 h-[650px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900 shadow-2xl">
      {/* Code Editor Panel */}
      <div className="flex-1 flex flex-col bg-slate-950 border-r border-slate-800">
        {/* Editor Tabs & Toolbar */}
        <div className="flex items-center justify-between px-3 py-2 bg-slate-900 border-b border-slate-800">
          <div className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('html')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'html'
                  ? 'bg-orange-500/20 text-orange-400 border border-orange-500/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-orange-400" />
              HTML
            </button>
            <button
              onClick={() => setActiveTab('css')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'css'
                  ? 'bg-sky-500/20 text-sky-400 border border-sky-500/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-sky-400" />
              CSS
            </button>
            <button
              onClick={() => setActiveTab('js')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'js'
                  ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/40'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-yellow-400" />
              JS
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleReset}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 text-xs flex items-center gap-1"
              title="Reset to Starter Code"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
            <button
              onClick={handleRun}
              className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-emerald-900/40 transition-all hover:scale-102"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Run Code</span>
            </button>
          </div>
        </div>

        {/* Textarea Code Input */}
        <div className="flex-1 relative font-mono text-sm">
          {activeTab === 'html' && (
            <textarea
              value={htmlCode}
              onChange={(e) => setHtmlCode(e.target.value)}
              className="w-full h-full p-4 bg-transparent text-orange-200 outline-none resize-none leading-relaxed font-mono selection:bg-orange-950 selection:text-orange-100"
              spellCheck={false}
              placeholder="Write your HTML code here..."
            />
          )}
          {activeTab === 'css' && (
            <textarea
              value={cssCode}
              onChange={(e) => setCssCode(e.target.value)}
              className="w-full h-full p-4 bg-transparent text-sky-200 outline-none resize-none leading-relaxed font-mono selection:bg-sky-950 selection:text-sky-100"
              spellCheck={false}
              placeholder="Write your CSS styling here..."
            />
          )}
          {activeTab === 'js' && (
            <textarea
              value={jsCode}
              onChange={(e) => setJsCode(e.target.value)}
              className="w-full h-full p-4 bg-transparent text-yellow-200 outline-none resize-none leading-relaxed font-mono selection:bg-yellow-950 selection:text-yellow-100"
              spellCheck={false}
              placeholder="Write your JavaScript code here..."
            />
          )}
        </div>
      </div>

      {/* Live Preview & Console Output */}
      <div className="flex-1 flex flex-col bg-slate-900">
        <div className="flex items-center justify-between px-3 py-2 bg-slate-950 border-b border-slate-800 text-xs font-semibold text-slate-400">
          <div className="flex items-center gap-1.5">
            <Layout className="w-4 h-4 text-emerald-400" />
            <span>Interactive Runtime Preview</span>
          </div>
          <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded-full">
            Sandboxed
          </span>
        </div>

        {/* Render Iframe */}
        <div className="flex-1 bg-white relative">
          <iframe
            key={previewKey}
            ref={iframeRef}
            srcDoc={generateSourceDoc()}
            title="Live Sandbox"
            sandbox="allow-scripts allow-modals"
            className="w-full h-full border-none"
          />
        </div>

        {/* Mini Console Log Terminal */}
        <div className="h-36 bg-slate-950 border-t border-slate-800 flex flex-col font-mono text-xs">
          <div className="px-3 py-1.5 bg-slate-900/60 border-b border-slate-800 flex items-center justify-between text-slate-400 text-[11px]">
            <div className="flex items-center gap-1">
              <Terminal className="w-3.5 h-3.5 text-indigo-400" />
              <span>Dev Console Output</span>
            </div>
            {consoleLogs.length > 0 && (
              <button
                onClick={() => setConsoleLogs([])}
                className="hover:text-slate-200 text-[10px]"
              >
                Clear
              </button>
            )}
          </div>
          <div className="flex-1 p-2.5 overflow-y-auto space-y-1 text-slate-300">
            {consoleLogs.length === 0 ? (
              <span className="text-slate-600 italic">No output yet. Run your code to print logs.</span>
            ) : (
              consoleLogs.map((log, index) => (
                <div
                  key={index}
                  className={log.startsWith('[ERROR]') ? 'text-rose-400' : 'text-emerald-300'}
                >
                  {log}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
