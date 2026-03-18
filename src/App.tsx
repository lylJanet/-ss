/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { 
  Upload, 
  FileText, 
  BarChart3, 
  PieChart as PieChartIcon, 
  Download, 
  CheckCircle2, 
  Loader2, 
  Search, 
  LayoutDashboard, 
  FileSpreadsheet, 
  FileJson,
  ChevronRight,
  Sparkles,
  Zap,
  ShieldCheck,
  Menu,
  X
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  Legend
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for cleaner tailwind classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Mock Data for Charts
const MOCK_BAR_DATA = [
  { name: 'Q1', value: 400 },
  { name: 'Q2', value: 300 },
  { name: 'Q3', value: 600 },
  { name: 'Q4', value: 800 },
];

const MOCK_PIE_DATA = [
  { name: '市场推广', value: 400 },
  { name: '研发投入', value: 300 },
  { name: '运营成本', value: 300 },
  { name: '其他', value: 200 },
];

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

export default function App() {
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [activeTab, setActiveTab] = useState('首页');
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      simulateUpload(e.target.files[0]);
    }
  };

  const simulateUpload = (selectedFile: File) => {
    setFile(selectedFile);
    setUploadProgress(0);
    setAnalysisComplete(false);
    
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 100);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      simulateUpload(e.dataTransfer.files[0]);
    }
  };

  const startAnalysis = () => {
    if (!file) return;
    setIsAnalyzing(true);
    
    // Simulate AI analysis time
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisComplete(true);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-bottom border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
                <Sparkles className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">九灵AI</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              {['首页', '功能', '价格', '关于'].map((item) => (
                <button 
                  key={item}
                  onClick={() => setActiveTab(item)}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-emerald-600",
                    activeTab === item ? "text-emerald-600" : "text-slate-500"
                  )}
                >
                  {item}
                </button>
              ))}
              <button className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-medium hover:bg-slate-800 transition-all active:scale-95">
                登录 / 注册
              </button>
            </div>
            
            <button className="md:hidden text-slate-500">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight"
          >
            让数据分析<span className="text-emerald-600">更智能</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-500 max-w-2xl mx-auto"
          >
            九灵AI 是一款专为办公人群设计的智能分析平台。只需上传文件，AI 即可为您自动提取核心洞察并生成可视化报告。
          </motion.p>
        </div>

        {/* Upload Section */}
        <section className="mb-12">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className={cn(
              "relative group border-2 border-dashed rounded-3xl p-12 transition-all duration-300 flex flex-col items-center justify-center bg-white shadow-sm",
              isDragging ? "border-emerald-500 bg-emerald-50/50" : "border-slate-200 hover:border-emerald-400 hover:shadow-md",
              file && "border-emerald-500/30 bg-emerald-50/10"
            )}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            {!file ? (
              <>
                <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Upload className="text-emerald-600 w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">点击或拖拽文件到此处</h3>
                <p className="text-slate-400 text-sm mb-6">支持 Excel, Word, PDF 格式 (最大 20MB)</p>
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-medium hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 active:scale-95"
                >
                  选择本地文件
                </button>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  className="hidden" 
                  accept=".xlsx,.xls,.doc,.docx,.pdf"
                />
              </>
            ) : (
              <div className="w-full max-w-md">
                <div className="flex items-center gap-4 p-4 bg-white border border-emerald-100 rounded-2xl mb-6">
                  <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
                    {file.name.endsWith('.pdf') ? <FileText className="text-emerald-600" /> : 
                     file.name.includes('xls') ? <FileSpreadsheet className="text-emerald-600" /> : 
                     <FileText className="text-emerald-600" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-900 truncate">{file.name}</p>
                    <p className="text-xs text-slate-400">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                  {uploadProgress === 100 && <CheckCircle2 className="text-emerald-500 w-5 h-5" />}
                  <button 
                    onClick={() => setFile(null)}
                    className="text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
                
                {uploadProgress < 100 && (
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-6">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${uploadProgress}%` }}
                      className="bg-emerald-500 h-full"
                    />
                  </div>
                )}

                <div className="flex gap-4">
                  <button 
                    disabled={isAnalyzing || uploadProgress < 100}
                    onClick={startAnalysis}
                    className={cn(
                      "flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold transition-all shadow-lg active:scale-95",
                      isAnalyzing ? "bg-slate-100 text-slate-400 cursor-not-allowed" : "bg-slate-900 text-white hover:bg-slate-800 shadow-slate-200"
                    )}
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        AI 正在深度分析中...
                      </>
                    ) : (
                      <>
                        <Zap className="w-5 h-5 fill-current" />
                        开始 AI 智能分析
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </section>

        {/* Results Section */}
        <AnimatePresence>
          {analysisComplete && (
            <motion.section 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {/* Text Analysis */}
              <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center">
                      <Search className="text-indigo-600 w-5 h-5" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-900">分析报告摘要</h2>
                  </div>
                  <button className="text-emerald-600 text-sm font-semibold flex items-center gap-1 hover:underline">
                    <Download className="w-4 h-4" /> 导出 PDF
                  </button>
                </div>

                <div className="space-y-6 text-slate-600 leading-relaxed">
                  <p>
                    根据对上传文件 <span className="font-semibold text-slate-900">"{file?.name}"</span> 的深度扫描，九灵AI 提取了以下核心洞察：
                  </p>
                  
                  <div className="bg-emerald-50/50 p-6 rounded-2xl border border-emerald-100/50">
                    <h4 className="text-emerald-900 font-bold mb-3 flex items-center gap-2">
                      <LayoutDashboard className="w-4 h-4" /> 核心结论
                    </h4>
                    <ul className="space-y-3 text-sm text-emerald-800">
                      <li className="flex gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>本季度业务增长率达到 <span className="font-bold">24.5%</span>，主要得益于线上渠道的扩张。</span>
                      </li>
                      <li className="flex gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>运营成本在 Q3 有所上升，建议优化供应链流程以降低支出。</span>
                      </li>
                      <li className="flex gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                        <span>市场推广活动的 ROI 提升了 <span className="font-bold">15%</span>，建议继续加大社交媒体投入。</span>
                      </li>
                    </ul>
                  </div>

                  <p className="text-sm">
                    AI 建议：在接下来的 Q4 阶段，应重点关注客户留存率。数据表明，现有客户的二次转化成本远低于新客获取。
                  </p>
                </div>
              </div>

              {/* Visual Analysis */}
              <div className="space-y-8">
                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-emerald-600" /> 季度趋势分析
                  </h3>
                  <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={MOCK_BAR_DATA}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                        <Tooltip 
                          cursor={{ fill: '#f8fafc' }}
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        />
                        <Bar dataKey="value" fill="#10b981" radius={[6, 6, 0, 0]} barSize={40} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
                  <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <PieChartIcon className="w-5 h-5 text-emerald-600" /> 成本构成比例
                  </h3>
                  <div className="h-[250px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={MOCK_PIE_DATA}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {MOCK_PIE_DATA.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Features Grid */}
        {!analysisComplete && !isAnalyzing && (
          <section className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6">
                <Zap className="text-emerald-600 w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">极速分析</h4>
              <p className="text-slate-500 text-sm">毫秒级文件解析，瞬间提取关键数据，告别繁琐的手工整理。</p>
            </div>
            <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center mb-6">
                <BarChart3 className="text-blue-600 w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">智能可视化</h4>
              <p className="text-slate-500 text-sm">自动匹配最佳图表类型，让枯燥的数据变成直观的视觉语言。</p>
            </div>
            <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck className="text-indigo-600 w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">隐私安全</h4>
              <p className="text-slate-500 text-sm">采用企业级加密技术，您的文件仅供分析使用，绝不外泄。</p>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-24 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-6 h-6 bg-emerald-600 rounded flex items-center justify-center">
              <Sparkles className="text-white w-4 h-4" />
            </div>
            <span className="text-lg font-bold text-slate-900">九灵AI</span>
          </div>
          <p className="text-slate-400 text-sm">© 2026 九灵AI智能办公平台. 保留所有权利.</p>
          <div className="flex justify-center gap-6 mt-6">
            <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors text-sm">服务条款</a>
            <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors text-sm">隐私政策</a>
            <a href="#" className="text-slate-400 hover:text-emerald-600 transition-colors text-sm">联系我们</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
