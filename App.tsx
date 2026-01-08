import React, { useState, useEffect, useRef } from 'react';
import { ShieldAlert, Terminal, Clock, Lock, ArrowLeft, RefreshCw, Heart, Activity, FileText, ChevronRight } from 'lucide-react';
import { AppMode, Question, SecurityLevel } from './types';
import { generateAsukaArt } from './services/gemini';
import { HexBackground } from './components/HexBackground';
import { Typewriter } from './components/Typewriter';

// --- CONFIGURATION ---
const TARGET_DATE = "2024-12-04T00:00:00"; // Default: Asuka's Birthday. Change to anniversary.
const PASSWORD = "1204"; // Password for Secret area.
const QUESTIONS: Question[] = [
  { id: 1, text: "明日香出生在哪个国家？", options: ["日本", "德国", "美国", "法国"], correctIndex: 1 },
  { id: 2, text: "她驾驶的是几号机？", options: ["零号机", "初号机", "二号机", "八号机"], correctIndex: 2 },
  { id: 3, text: "她的代表色是什么？", options: ["蓝色", "红色", "黑色", "橙色"], correctIndex: 1 },
  { id: 4, text: "补全经典台词：'你是...'", options: ["笨蛋 (Baka)？", "傻瓜？", "白痴？", "可爱的？"], correctIndex: 0 },
];

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.BOOT);
  const [bootSequence, setBootSequence] = useState(0);

  // Boot Sequence Effect
  useEffect(() => {
    if (mode === AppMode.BOOT) {
      const timeouts = [
        setTimeout(() => setBootSequence(1), 500),
        setTimeout(() => setBootSequence(2), 1200),
        setTimeout(() => setBootSequence(3), 2000),
        setTimeout(() => setBootSequence(4), 2800),
        setTimeout(() => setMode(AppMode.MENU), 3500),
      ];
      return () => timeouts.forEach(clearTimeout);
    }
  }, [mode]);

  return (
    <div className="relative min-h-screen bg-black text-[#fa8c16] font-mono selection:bg-[#fa8c16] selection:text-black">
      {/* Scanline Overlay */}
      <div className="fixed inset-0 z-50 pointer-events-none nerv-bg-scanline opacity-30"></div>
      
      {/* Hex Background */}
      <HexBackground />

      {/* Main Container */}
      <div className="relative z-10 container mx-auto px-4 py-8 max-w-4xl h-full flex flex-col min-h-screen">
        
        {/* Header */}
        <header className="flex justify-between items-end border-b-2 border-[#fa8c16] pb-2 mb-8">
          <div>
            <h1 className="text-4xl font-bold tracking-tighter">NERV</h1>
            <p className="text-xs tracking-[0.3em]">GOD'S IN HIS HEAVEN. ALL'S RIGHT WITH THE WORLD.</p>
          </div>
          <div className="text-right">
            <div className="text-xs border border-[#fa8c16] px-2 py-1 inline-block mb-1">
              系统: <span className="text-red-500 font-bold">MAGI-01</span>
            </div>
            <div className="text-sm font-bold">
              状态: <span className={mode === AppMode.BOOT ? "blink text-red-500" : "text-green-500"}>
                {mode === AppMode.BOOT ? '初始化中' : '正常'}
              </span>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-grow flex flex-col justify-center">
          {mode === AppMode.BOOT && <BootScreen step={bootSequence} />}
          {mode === AppMode.MENU && <MainMenu setMode={setMode} />}
          {mode === AppMode.SYNC_TEST && <SyncTest onBack={() => setMode(AppMode.MENU)} />}
          {mode === AppMode.COUNTDOWN && <Countdown targetDate={TARGET_DATE} onBack={() => setMode(AppMode.MENU)} />}
          {mode === AppMode.SECRET_ACCESS && <SecretLogin onSuccess={() => setMode(AppMode.LOVE_LETTER)} onBack={() => setMode(AppMode.MENU)} />}
          {mode === AppMode.LOVE_LETTER && <LoveLetter onNext={() => setMode(AppMode.GENERATOR)} onBack={() => setMode(AppMode.MENU)} />}
          {mode === AppMode.GENERATOR && <ImageGenerator onBack={() => setMode(AppMode.MENU)} />}
        </main>

        {/* Footer */}
        <footer className="mt-8 border-t border-[#fa8c16]/50 pt-2 flex justify-between text-[10px] text-[#fa8c16]/70 uppercase">
          <div>内部专用 // INTERNAL USE ONLY</div>
          <div>E 计划 // 2024</div>
        </footer>
      </div>
    </div>
  );
};

// --- SUB-COMPONENTS ---

const BootScreen: React.FC<{ step: number }> = ({ step }) => {
  return (
    <div className="space-y-2 text-sm uppercase">
      {step >= 0 && <div className="text-red-500 font-bold"> > BIOS 检查... 正常</div>}
      {step >= 1 && <div> > 载入: CASPER-3... <span className="text-green-500">完成</span></div>}
      {step >= 2 && <div> > 载入: BALTHASAR-2... <span className="text-green-500">完成</span></div>}
      {step >= 3 && <div> > 载入: MELCHIOR-1... <span className="text-green-500">完成</span></div>}
      {step >= 4 && <div className="text-xl font-bold mt-4 blink"> > 系统就绪。欢迎你，驾驶员。</div>}
    </div>
  );
};

const MainMenu: React.FC<{ setMode: (m: AppMode) => void }> = ({ setMode }) => {
  const menuItems = [
    { label: "同步率测试", icon: Activity, mode: AppMode.SYNC_TEST, desc: "检测思维潜层兼容性" },
    { label: "任务倒计时", icon: Clock, mode: AppMode.COUNTDOWN, desc: "距离下一次作战/约会" },
    { label: "最终教条 (绝密)", icon: Lock, mode: AppMode.SECRET_ACCESS, desc: "仅限授权人员访问" },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {menuItems.map((item) => (
        <button
          key={item.label}
          onClick={() => setMode(item.mode)}
          className="group relative border-2 border-[#fa8c16] p-6 text-left hover:bg-[#fa8c16] hover:text-black transition-all duration-150 overflow-hidden"
        >
          {/* Corner Decos */}
          <div className="absolute top-0 left-0 w-2 h-2 bg-[#fa8c16] group-hover:bg-black"></div>
          <div className="absolute bottom-0 right-0 w-2 h-2 bg-[#fa8c16] group-hover:bg-black"></div>
          
          <div className="flex items-center gap-4 mb-2">
            <item.icon size={32} className="stroke-current" />
            <h2 className="text-2xl font-bold">{item.label}</h2>
          </div>
          <p className="text-xs opacity-70 group-hover:opacity-100 font-bold">{item.desc}</p>
        </button>
      ))}
      <div className="md:col-span-2 border border-[#fa8c16]/30 p-4 text-center text-xs">
         警告：人类补完委员会严禁未授权访问。
      </div>
    </div>
  );
};

const SyncTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [syncRate, setSyncRate] = useState(0);

  const handleAnswer = (index: number) => {
    if (index === QUESTIONS[currentQ].correctIndex) {
      setScore(s => s + 1);
    }
    
    if (currentQ < QUESTIONS.length - 1) {
      setCurrentQ(q => q + 1);
    } else {
      setFinished(true);
    }
  };

  useEffect(() => {
    if (finished) {
      // Calculate sync rate (max 400%)
      const percentage = (score / QUESTIONS.length) * 400;
      let current = 0;
      const timer = setInterval(() => {
        if (current < percentage) {
          current += 5;
          setSyncRate(Math.min(current, percentage));
        } else {
          clearInterval(timer);
        }
      }, 20);
      return () => clearInterval(timer);
    }
  }, [finished, score]);

  if (finished) {
    return (
      <div className="text-center space-y-8">
        <h2 className="text-3xl font-bold border-b border-[#fa8c16] inline-block pb-2">测试结果分析</h2>
        
        <div className="relative h-64 w-full border-2 border-[#fa8c16] p-1 flex items-end gap-1 bg-black/50">
           {/* Graph Bars */}
           {Array.from({length: 20}).map((_, i) => (
             <div 
               key={i} 
               className={`flex-1 transition-all duration-1000 ${i/20 * 400 < syncRate ? 'bg-[#fa8c16]' : 'bg-[#fa8c16]/10'}`}
               style={{ height: `${Math.random() * 50 + 50}%`}}
             ></div>
           ))}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-6xl font-bold text-white drop-shadow-[0_0_10px_rgba(255,0,0,0.8)]">
             {syncRate.toFixed(1)}%
           </div>
        </div>

        <div className="text-xl">
           {syncRate === 400 ? "同步率 400% - 完美同步。" : syncRate > 200 ? "同步率高 - 适格者。" : "同步率临界值 - 需加强训练。"}
        </div>

        <button onClick={onBack} className="border border-[#fa8c16] px-8 py-2 hover:bg-[#fa8c16] hover:text-black">
          返回主菜单
        </button>
      </div>
    );
  }

  const q = QUESTIONS[currentQ];

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="mb-4 flex justify-between items-center text-xs">
        <span>Q_CODE: 0{q.id}</span>
        <span>SEQUENCE: {currentQ + 1} / {QUESTIONS.length}</span>
      </div>
      
      <div className="border-t-2 border-b-2 border-[#fa8c16] py-12 mb-8 text-center bg-[#fa8c16]/5">
        <h3 className="text-2xl font-bold">{q.text}</h3>
      </div>

      <div className="grid gap-4">
        {q.options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => handleAnswer(idx)}
            className="border border-[#fa8c16] p-4 text-left hover:bg-[#fa8c16] hover:text-black font-bold transition-colors"
          >
            {String.fromCharCode(65 + idx)}. {opt}
          </button>
        ))}
      </div>
    </div>
  );
};

const Countdown: React.FC<{ targetDate: string; onBack: () => void }> = ({ targetDate, onBack }) => {
  const [timeLeft, setTimeLeft] = useState("");
  
  useEffect(() => {
    const timer = setInterval(() => {
      const diff = new Date(targetDate).getTime() - new Date().getTime();
      if (diff <= 0) {
        setTimeLeft("00:00:00:00");
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      
      setTimeLeft(`${days.toString().padStart(2, '0')}:${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="text-center">
      <div className="inline-block border-2 border-red-600 p-2 mb-8 animate-pulse">
        <h2 className="text-red-600 font-bold text-xl uppercase bg-black px-4">紧急模式: 激活</h2>
      </div>

      <h3 className="text-sm tracking-[0.5em] mb-4">距离目标接触时间 (TIME UNTIL RENDEZVOUS)</h3>
      
      <div className="text-5xl md:text-8xl font-black tracking-widest text-[#fa8c16] drop-shadow-[0_0_15px_rgba(250,140,22,0.5)] mb-12">
        {timeLeft || "计算中..."}
      </div>

      <button onClick={onBack} className="border border-[#fa8c16] px-4 py-2 hover:bg-[#fa8c16] hover:text-black flex items-center gap-2 mx-auto">
        <ArrowLeft size={16} /> 返回
      </button>
    </div>
  );
};

const SecretLogin: React.FC<{ onSuccess: () => void; onBack: () => void }> = ({ onSuccess, onBack }) => {
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input === PASSWORD) {
      onSuccess();
    } else {
      setError(true);
      setInput("");
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="max-w-md mx-auto w-full border-4 border-red-600 p-1 relative bg-black">
      <div className="absolute top-0 left-0 bg-red-600 text-black font-bold px-2 py-1 text-xs">绝密 (TOP SECRET)</div>
      
      <div className="border border-red-600 p-8 text-center space-y-6">
        <ShieldAlert size={64} className="mx-auto text-red-600" />
        <h2 className="text-2xl font-bold text-red-600">访问受限 (RESTRICTED ACCESS)</h2>
        <p className="text-xs text-red-500/80">请输入 MAGI 系统访问代码以进入档案库。</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="w-full bg-black border-b-2 border-red-600 text-center text-2xl text-red-500 focus:outline-none focus:border-[#fa8c16] py-2"
            placeholder="****"
            maxLength={4}
          />
          {error && <div className="text-red-500 font-bold blink">访问被拒绝 (ACCESS DENIED)</div>}
          
          <div className="flex gap-4 justify-center pt-4">
            <button type="button" onClick={onBack} className="text-xs text-[#fa8c16] hover:underline">中止 (ABORT)</button>
            <button type="submit" className="bg-red-600 text-black font-bold px-6 py-2 hover:bg-red-500">确认 (ENTER)</button>
          </div>
        </form>
      </div>
    </div>
  );
};

const LoveLetter: React.FC<{ onNext: () => void; onBack: () => void }> = ({ onNext, onBack }) => {
  const [showButton, setShowButton] = useState(false);
  const [autoImage, setAutoImage] = useState<string | null>(null);
  const [loadingImg, setLoadingImg] = useState(false);

  // Auto-generate a "Gift" image when the letter is opened
  const decryptVisual = async () => {
    setLoadingImg(true);
    try {
      // Specialized prompt for the letter
      const img = await generateAsukaArt("holding a love letter, blushing, looking at viewer, soft lighting");
      setAutoImage(img);
    } catch (e) {
      console.error("Decrypt failed", e);
    } finally {
      setLoadingImg(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto w-full border border-[#fa8c16] p-1 bg-black/90">
      <div className="border border-[#fa8c16] p-8 relative min-h-[60vh] flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-start border-b border-[#fa8c16] pb-4 mb-6">
           <div>
             <h2 className="text-2xl font-bold text-red-500 tracking-widest">机密情报 (CLASSIFIED INFORMATION)</h2>
             <div className="text-xs text-[#fa8c16]/70">保密等级: 5 // 仅限本人 (EYES ONLY)</div>
           </div>
           <FileText className="text-[#fa8c16]" />
        </div>

        {/* Content */}
        <div className="flex-grow flex flex-col md:flex-row gap-8">
           <div className="flex-1 space-y-4 font-mono leading-relaxed text-sm md:text-base">
              <Typewriter 
                text={`主题：人类补完计划-伴侣分析报告\n收件人：我的专属驾驶员\n\n就像二号机需要驾驶员才能启动一样，我意识到如果没有你，我的世界是不完整的。你是唯一能与我的灵魂保持 400% 同步率的人。\n\n即使发生第三次冲击，我也要选择回到有你存在的世界。\n\n感谢你在这个混乱的世界中成为我的伙伴。`}
                speed={50}
                onComplete={() => setShowButton(true)}
                className="whitespace-pre-wrap block"
              />
           </div>

           {/* Visual Attachment Area */}
           <div className="flex-1 flex flex-col items-center justify-center border border-[#fa8c16]/30 bg-[#fa8c16]/5 min-h-[250px] relative p-2">
              {!autoImage && !loadingImg && (
                <button 
                  onClick={decryptVisual}
                  className="group flex flex-col items-center gap-2 hover:text-white transition-colors"
                >
                  <Lock className="w-12 h-12 mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-bold border border-[#fa8c16] px-2 py-1">解密视觉附件</span>
                </button>
              )}
              
              {loadingImg && (
                <div className="text-center space-y-2">
                   <RefreshCw className="animate-spin w-8 h-8 mx-auto text-red-500" />
                   <div className="text-xs blink text-red-500">数据流解密中...</div>
                </div>
              )}

              {autoImage && (
                <div className="relative w-full h-full animate-[fadeIn_1s_ease-out]">
                  <img src={autoImage} alt="Gift" className="w-full h-full object-cover border border-[#fa8c16]" />
                  <div className="absolute bottom-0 left-0 bg-red-600 text-black text-[10px] px-1 font-bold">附件_01.PNG</div>
                </div>
              )}
           </div>
        </div>

        {/* Action Bar */}
        <div className={`mt-8 flex justify-end gap-4 transition-opacity duration-1000 ${showButton ? 'opacity-100' : 'opacity-0'}`}>
           <button onClick={onBack} className="text-xs hover:underline opacity-70">关闭档案</button>
           <button 
             onClick={onNext}
             className="bg-[#fa8c16] text-black font-bold px-6 py-2 flex items-center gap-2 hover:bg-white transition-colors"
           >
             构建专属礼物 <ChevronRight size={16} />
           </button>
        </div>
      </div>
    </div>
  );
};

const ImageGenerator: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt) return;
    setLoading(true);
    setImage(null);
    try {
      const result = await generateAsukaArt(prompt);
      setImage(result);
    } catch (e) {
      console.error(e);
      alert("MAGI 系统错误: 无法生成视觉图像。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto border-2 border-[#fa8c16] p-1 bg-black/80 backdrop-blur-sm">
      <div className="border border-[#fa8c16] p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-[#fa8c16]/30 pb-4">
           <h2 className="text-xl font-bold flex items-center gap-2">
             <Terminal size={20} /> 视觉重构系统
           </h2>
           <button onClick={onBack} className="text-xs hover:text-white">关闭 [X]</button>
        </div>

        <div className="flex gap-4 flex-col md:flex-row">
           <div className="flex-1 space-y-4">
             <div className="bg-[#fa8c16]/5 p-4 border border-[#fa8c16]/30">
               <label className="block text-xs font-bold mb-2">场景指令输入 (SCENARIO INPUT):</label>
               <textarea 
                 value={prompt}
                 onChange={(e) => setPrompt(e.target.value)}
                 className="w-full bg-black border border-[#fa8c16]/50 p-2 text-sm focus:outline-none focus:border-[#fa8c16] h-32 resize-none"
                 placeholder="例如：穿着黄色连衣裙，吃着蛋糕，夕阳背景..."
               />
               <button 
                onClick={handleGenerate}
                disabled={loading || !prompt}
                className={`w-full mt-4 font-bold py-3 text-black transition-all ${loading || !prompt ? 'bg-gray-600 cursor-not-allowed' : 'bg-[#fa8c16] hover:bg-white'}`}
               >
                 {loading ? "MAGI 计算中..." : "启动生成程序"}
               </button>
             </div>
             
             <div className="text-[10px] text-[#fa8c16]/60">
               <p>> 神经连接：稳定</p>
               <p>> 图形单元：GEMINI-3-PRO</p>
               <p>> 目标：惣流·明日香·兰格雷</p>
             </div>
           </div>

           <div className="flex-1 aspect-square border border-[#fa8c16]/30 bg-black flex items-center justify-center relative overflow-hidden group">
              {loading && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/90 z-10">
                   <div className="text-center space-y-2">
                     <RefreshCw className="animate-spin mx-auto text-[#fa8c16]" size={32} />
                     <div className="text-xs blink">构建中...</div>
                   </div>
                </div>
              )}
              
              {!image && !loading && (
                <div className="text-center opacity-50">
                  <Heart className="mx-auto mb-2" />
                  <span className="text-xs">无数据</span>
                </div>
              )}

              {image && (
                <>
                  <img src={image} alt="Generated Asuka" className="w-full h-full object-cover" />
                  <a 
                    href={image} 
                    download="asuka_custom.png"
                    className="absolute bottom-4 right-4 bg-[#fa8c16] text-black text-xs font-bold px-3 py-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    下载数据
                  </a>
                </>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default App;