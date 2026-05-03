import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ArrowLeft, Settings, X, Check, Undo2, Lightbulb, Grid, ChevronRight, Trophy } from 'lucide-react';

// --- Level Data & Solutions ---
const LEVELS = [
  {
    id: 1, gridSize: 5,
    hints: [
      { id: 'h5', r: 0, c: 0, val: 5, color: '#DF1A1A', bgLight: 'rgba(223, 26, 26, 0.2)' },
      { id: 'h8', r: 1, c: 0, val: 8, color: '#009698', bgLight: 'rgba(0, 150, 152, 0.2)' },
      { id: 'h9', r: 3, c: 4, val: 9, color: '#C59100', bgLight: 'rgba(197, 145, 0, 0.2)' },
      { id: 'h3', r: 4, c: 4, val: 3, color: '#854BFF', bgLight: 'rgba(133, 75, 255, 0.2)' },
    ],
    solution: [
      { r1: 0, c1: 0, r2: 0, c2: 4 }, // 5
      { r1: 1, c1: 0, r2: 4, c2: 1 }, // 8
      { r1: 1, c1: 2, r2: 3, c2: 4 }, // 9
      { r1: 4, c1: 2, r2: 4, c2: 4 }, // 3
    ]
  },
  {
    id: 2, gridSize: 5,
    hints: [
      { id: 'h4_1', r: 0, c: 0, val: 4, color: '#2563EB', bgLight: 'rgba(37, 99, 235, 0.2)' },
      { id: 'h6_1', r: 0, c: 4, val: 6, color: '#DB2777', bgLight: 'rgba(219, 39, 119, 0.2)' },
      { id: 'h4_2', r: 2, c: 1, val: 4, color: '#16A34A', bgLight: 'rgba(22, 163, 74, 0.2)' },
      { id: 'h3',   r: 3, c: 4, val: 3, color: '#EA580C', bgLight: 'rgba(234, 88, 12, 0.2)' },
      { id: 'h8',   r: 4, c: 0, val: 8, color: '#854BFF', bgLight: 'rgba(133, 75, 255, 0.2)' },
    ],
    solution: [
      { r1: 0, c1: 0, r2: 1, c2: 1 }, // 4
      { r1: 0, c1: 2, r2: 1, c2: 4 }, // 6
      { r1: 2, c1: 0, r2: 2, c2: 3 }, // 4
      { r1: 2, c1: 4, r2: 4, c2: 4 }, // 3
      { r1: 3, c1: 0, r2: 4, c2: 3 }, // 8
    ]
  },
  {
    id: 3, gridSize: 6,
    hints: [
      { id: 'h6_1', r: 0, c: 2, val: 6, color: '#DF1A1A', bgLight: 'rgba(223, 26, 26, 0.2)' },
      { id: 'h4_1', r: 1, c: 1, val: 4, color: '#009698', bgLight: 'rgba(0, 150, 152, 0.2)' },
      { id: 'h8',   r: 3, c: 3, val: 8, color: '#C59100', bgLight: 'rgba(197, 145, 0, 0.2)' },
      { id: 'h6_2', r: 2, c: 5, val: 6, color: '#854BFF', bgLight: 'rgba(133, 75, 255, 0.2)' },
      { id: 'h6_3', r: 4, c: 0, val: 6, color: '#2563EB', bgLight: 'rgba(37, 99, 235, 0.2)' },
      { id: 'h4_2', r: 5, c: 4, val: 4, color: '#DB2777', bgLight: 'rgba(219, 39, 119, 0.2)' },
      { id: 'h2',   r: 4, c: 4, val: 2, color: '#16A34A', bgLight: 'rgba(22, 163, 74, 0.2)' },
    ],
    solution: [
      { r1: 0, c1: 0, r2: 0, c2: 5 }, // 6
      { r1: 1, c1: 0, r2: 2, c2: 1 }, // 4
      { r1: 1, c1: 2, r2: 4, c2: 3 }, // 8
      { r1: 1, c1: 4, r2: 3, c2: 5 }, // 6
      { r1: 3, c1: 0, r2: 5, c2: 1 }, // 6
      { r1: 5, c1: 2, r2: 5, c2: 5 }, // 4
      { r1: 4, c1: 4, r2: 4, c2: 5 }, // 2
    ]
  },
  {
    id: 4, gridSize: 6,
    hints: [
      { id: 'h9_1', r: 0, c: 0, val: 9, color: '#EA580C', bgLight: 'rgba(234, 88, 12, 0.2)' },
      { id: 'h9_2', r: 2, c: 5, val: 9, color: '#854BFF', bgLight: 'rgba(133, 75, 255, 0.2)' },
      { id: 'h9_3', r: 5, c: 0, val: 9, color: '#16A34A', bgLight: 'rgba(22, 163, 74, 0.2)' },
      { id: 'h9_4', r: 3, c: 3, val: 9, color: '#009698', bgLight: 'rgba(0, 150, 152, 0.2)' },
    ],
    solution: [
      { r1: 0, c1: 0, r2: 2, c2: 2 }, // 9
      { r1: 0, c1: 3, r2: 2, c2: 5 }, // 9
      { r1: 3, c1: 0, r2: 5, c2: 2 }, // 9
      { r1: 3, c1: 3, r2: 5, c2: 5 }, // 9
    ]
  },
  {
    id: 5, gridSize: 7,
    hints: [
      { id: 'h7',   r: 0, c: 3, val: 7, color: '#DF1A1A', bgLight: 'rgba(223, 26, 26, 0.2)' },
      { id: 'h6_1', r: 4, c: 0, val: 6, color: '#009698', bgLight: 'rgba(0, 150, 152, 0.2)' },
      { id: 'h6_2', r: 1, c: 2, val: 6, color: '#C59100', bgLight: 'rgba(197, 145, 0, 0.2)' },
      { id: 'h6_3', r: 2, c: 6, val: 6, color: '#854BFF', bgLight: 'rgba(133, 75, 255, 0.2)' },
      { id: 'h8_1', r: 4, c: 2, val: 8, color: '#2563EB', bgLight: 'rgba(37, 99, 235, 0.2)' },
      { id: 'h8_2', r: 5, c: 6, val: 8, color: '#DB2777', bgLight: 'rgba(219, 39, 119, 0.2)' },
      { id: 'h8_3', r: 6, c: 3, val: 8, color: '#16A34A', bgLight: 'rgba(22, 163, 74, 0.2)' },
    ],
    solution: [
      { r1: 0, c1: 0, r2: 0, c2: 6 }, // 7
      { r1: 1, c1: 0, r2: 6, c2: 0 }, // 6
      { r1: 1, c1: 1, r2: 2, c2: 3 }, // 6
      { r1: 1, c1: 4, r2: 2, c2: 6 }, // 6
      { r1: 3, c1: 1, r2: 4, c2: 4 }, // 8
      { r1: 3, c1: 5, r2: 6, c2: 6 }, // 8
      { r1: 5, c1: 1, r2: 6, c2: 4 }, // 8
    ]
  }
];

// --- Helper Components ---
const Toggle = ({ enabled, onChange }) => (
  <button
    onClick={onChange}
    className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-300 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-[#009698] ${
      enabled ? 'bg-[#009698]' : 'bg-gray-300'
    }`}
    style={{ WebkitTapHighlightColor: 'transparent' }}
  >
    <span
      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-md ring-0 transition duration-300 ease-in-out ${
        enabled ? 'translate-x-6' : 'translate-x-1'
      }`}
    />
  </button>
);

// --- Main Application ---
export default function App() {
  // Game State
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0);
  const [rectangles, setRectangles] = useState([]);
  const [history, setHistory] = useState([]);
  const [completedLevels, setCompletedLevels] = useState([]);
  
  // Interaction State
  const [isDrawing, setIsDrawing] = useState(false);
  const [startCell, setStartCell] = useState(null);
  const [currentCell, setCurrentCell] = useState(null);
  const [isWon, setIsWon] = useState(false);
  
  // App UI State
  const [showSettings, setShowSettings] = useState(false);
  const [showLevels, setShowLevels] = useState(false);
  const [settings, setSettings] = useState({ haptics: true, showErrors: true });

  const gridRef = useRef(null);

  const levelData = LEVELS[currentLevelIdx];
  const GRID_SIZE = levelData.gridSize;
  const TOTAL_CELLS = GRID_SIZE * GRID_SIZE;
  const HINTS = levelData.hints;

  // --- Telegram Web App SDK & Persistence ---
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://telegram.org/js/telegram-web-app.js';
    script.async = true;
    script.onload = () => {
      if (window.Telegram?.WebApp) {
        const tg = window.Telegram.WebApp;
        tg.ready();
        tg.expand();
        if (tg.themeParams?.bg_color) document.body.style.backgroundColor = tg.themeParams.bg_color;
        if (tg.disableVerticalSwipes) tg.disableVerticalSwipes();
      }
    };
    document.body.appendChild(script);

    // Load persisted state
    try {
      const savedSettings = localStorage.getItem('patchesSettingsV2');
      if (savedSettings) setSettings(JSON.parse(savedSettings));

      const savedGame = localStorage.getItem('patchesDataV2');
      if (savedGame) {
        const parsed = JSON.parse(savedGame);
        setCurrentLevelIdx(parsed.levelIdx || 0);
        setRectangles(parsed.rectangles || []);
        setHistory(parsed.history || []);
        setCompletedLevels(parsed.completedLevels || []);
      }
    } catch (e) {
      console.error("Could not load local storage", e);
    }

    return () => document.body.removeChild(script);
  }, []);

  // Save state on change
  useEffect(() => {
    localStorage.setItem('patchesDataV2', JSON.stringify({ 
      levelIdx: currentLevelIdx, 
      rectangles, 
      history,
      completedLevels
    }));
  }, [currentLevelIdx, rectangles, history, completedLevels]);

  useEffect(() => {
    localStorage.setItem('patchesSettingsV2', JSON.stringify(settings));
  }, [settings]);

  // --- Haptics Utility ---
  const triggerHaptic = useCallback((type = 'light') => {
    if (!settings.haptics || !window.Telegram?.WebApp?.HapticFeedback) return;
    try {
      if (['light', 'medium', 'heavy', 'rigid', 'soft'].includes(type)) {
        window.Telegram.WebApp.HapticFeedback.impactOccurred(type);
      } else if (['error', 'success', 'warning'].includes(type)) {
        window.Telegram.WebApp.HapticFeedback.notificationOccurred(type);
      } else if (type === 'selection') {
        window.Telegram.WebApp.HapticFeedback.selectionChanged();
      }
    } catch (e) { /* ignored */ }
  }, [settings.haptics]);

  // --- Level Management ---
  const loadLevel = (idx) => {
    if (idx >= LEVELS.length) return;
    triggerHaptic('rigid');
    setCurrentLevelIdx(idx);
    setRectangles([]);
    setHistory([]);
    setIsWon(false);
    setShowLevels(false);
  };

  // --- Touch & Interaction Logic ---
  const getCellFromEvent = useCallback((e) => {
    if (!gridRef.current) return null;
    const clientX = e.clientX ?? (e.touches && e.touches[0]?.clientX);
    const clientY = e.clientY ?? (e.touches && e.touches[0]?.clientY);
    
    if (clientX === undefined || clientY === undefined) return null;

    const rect = gridRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const cellW = rect.width / GRID_SIZE;
    const cellH = rect.height / GRID_SIZE;

    let c = Math.floor(x / cellW);
    let r = Math.floor(y / cellH);

    r = Math.max(0, Math.min(GRID_SIZE - 1, r));
    c = Math.max(0, Math.min(GRID_SIZE - 1, c));

    return { r, c };
  }, [GRID_SIZE]);

  const handlePointerDown = (e) => {
    if (isWon) return;
    if (e.target.hasPointerCapture(e.pointerId)) e.target.releasePointerCapture(e.pointerId);

    const cell = getCellFromEvent(e);
    if (!cell) return;

    triggerHaptic('selection');
    setIsDrawing(true);
    setStartCell(cell);
    setCurrentCell(cell);
  };

  const handlePointerMove = (e) => {
    if (!isDrawing || isWon) return;
    const cell = getCellFromEvent(e);
    if (cell && (cell.r !== currentCell?.r || cell.c !== currentCell?.c)) {
      triggerHaptic('selection');
      setCurrentCell(cell);
    }
  };

  const checkOverlap = (rect1, rect2) => {
    const r1Min = Math.min(rect1.r1, rect1.r2), r1Max = Math.max(rect1.r1, rect1.r2);
    const c1Min = Math.min(rect1.c1, rect1.c2), c1Max = Math.max(rect1.c1, rect1.c2);
    const r2Min = Math.min(rect2.r1, rect2.r2), r2Max = Math.max(rect2.r1, rect2.r2);
    const c2Min = Math.min(rect2.c1, rect2.c2), c2Max = Math.max(rect2.c1, rect2.c2);
    return !(c1Max < c2Min || c1Min > c2Max || r1Max < r2Min || r1Min > r2Max);
  };

  const handlePointerUp = () => {
    if (!isDrawing || !startCell || !currentCell || isWon) {
        setIsDrawing(false);
        return;
    }
    setIsDrawing(false);

    const newRect = {
      id: Date.now().toString(),
      r1: startCell.r, c1: startCell.c,
      r2: currentCell.r, c2: currentCell.c,
    };

    // Tap to delete existing
    if (startCell.r === currentCell.r && startCell.c === currentCell.c) {
       const clickedExisting = rectangles.find(r => 
         startCell.r >= Math.min(r.r1, r.r2) && startCell.r <= Math.max(r.r1, r.r2) &&
         startCell.c >= Math.min(r.c1, r.c2) && startCell.c <= Math.max(r.c1, r.c2)
       );
       if (clickedExisting) {
         triggerHaptic('medium');
         setHistory([...history, rectangles]);
         setRectangles(rectangles.filter(r => r.id !== clickedExisting.id));
         setStartCell(null); setCurrentCell(null);
         return;
       }
    }

    triggerHaptic('light');
    setHistory([...history, rectangles]);

    // Remove overlaps
    const remainingRects = rectangles.filter(r => !checkOverlap(r, newRect));
    setRectangles([...remainingRects, newRect]);

    setStartCell(null);
    setCurrentCell(null);
  };

  const handlePointerCancel = () => {
    setIsDrawing(false); setStartCell(null); setCurrentCell(null);
  };

  // --- Win Detection Logic ---
  useEffect(() => {
    if (rectangles.length === 0) { setIsWon(false); return; }

    let coveredArea = 0;
    let allValid = true;

    rectangles.forEach(rect => {
      const rMin = Math.min(rect.r1, rect.r2), rMax = Math.max(rect.r1, rect.r2);
      const cMin = Math.min(rect.c1, rect.c2), cMax = Math.max(rect.c1, rect.c2);
      const area = (rMax - rMin + 1) * (cMax - cMin + 1);

      coveredArea += area;

      const containedHints = HINTS.filter(h => 
        h.r >= rMin && h.r <= rMax && h.c >= cMin && h.c <= cMax
      );

      if (containedHints.length !== 1 || containedHints[0].val !== area) {
        allValid = false;
      }
    });

    if (coveredArea === TOTAL_CELLS && allValid && !isWon) {
      if (!completedLevels.includes(currentLevelIdx)) {
         setCompletedLevels([...completedLevels, currentLevelIdx]);
      }
      setIsWon(true);
      triggerHaptic('success');
    } else if (coveredArea !== TOTAL_CELLS || !allValid) {
      setIsWon(false);
    }
  }, [rectangles, currentLevelIdx, HINTS, TOTAL_CELLS, completedLevels, isWon, triggerHaptic]);

  // --- Controls ---
  const handleUndo = () => {
    if (history.length > 0 && !isWon) {
      triggerHaptic('light');
      setRectangles(history[history.length - 1]);
      setHistory(history.slice(0, -1));
    }
  };

  const handleReset = () => {
    if (rectangles.length === 0) return;
    triggerHaptic('rigid');
    setHistory([...history, rectangles]);
    setRectangles([]);
    setIsWon(false);
  };

  const handleHint = () => {
    if (isWon) return;
    triggerHaptic('medium');
    
    const solution = levelData.solution;
    
    // Find a solution piece not currently on the board
    const missing = solution.find(solRect => {
        return !rectangles.some(r =>
            Math.min(r.r1, r.r2) === solRect.r1 && Math.max(r.r1, r.r2) === solRect.r2 &&
            Math.min(r.c1, r.c2) === solRect.c1 && Math.max(r.c1, r.c2) === solRect.c2
        );
    });

    if (missing) {
        setHistory([...history, rectangles]);
        const remaining = rectangles.filter(r => !checkOverlap(r, missing));
        setRectangles([...remaining, { id: `hint-${Date.now()}`, ...missing }]);
    }
  };

  const handleClose = () => {
      triggerHaptic('light');
      if (window.Telegram?.WebApp) window.Telegram.WebApp.close();
  };

  // --- Render Utilities ---
  const getRectStyleInfo = (r1, c1, r2, c2) => {
    const minR = Math.min(r1, r2), maxR = Math.max(r1, r2);
    const minC = Math.min(c1, c2), maxC = Math.max(c1, c2);
    const area = (maxR - minR + 1) * (maxC - minC + 1);

    const containedHints = HINTS.filter(h => 
      h.r >= minR && h.r <= maxR && h.c >= minC && h.c <= maxC
    );

    let bgColor = 'rgba(229, 231, 235, 0.6)'; 
    let borderColor = '#9CA3AF'; 
    let isError = false;
    
    if (containedHints.length === 1) {
      if (area === containedHints[0].val) {
        bgColor = containedHints[0].bgLight;
        borderColor = containedHints[0].color;
      } else {
        isError = true;
      }
    } else if (containedHints.length > 1) {
      isError = true;
    }

    if (isError && settings.showErrors) {
      bgColor = 'rgba(239, 68, 68, 0.25)'; // Red
      borderColor = '#EF4444';
    }

    return {
      top: `${(minR / GRID_SIZE) * 100}%`,
      left: `${(minC / GRID_SIZE) * 100}%`,
      width: `${((maxC - minC + 1) / GRID_SIZE) * 100}%`,
      height: `${((maxR - minR + 1) / GRID_SIZE) * 100}%`,
      backgroundColor: bgColor,
      borderColor: borderColor,
    };
  };

  return (
    <div className="h-[100dvh] w-full bg-gray-50 flex flex-col font-sans text-gray-800 overflow-hidden overscroll-none select-none">
      
      {/* App Header */}
      <header className="flex-none w-full max-w-md mx-auto px-4 py-3 flex items-center justify-between bg-white/80 backdrop-blur-md border-b border-gray-200 z-10 safe-top">
        <button onClick={handleClose} className="p-2 -ml-2 rounded-full hover:bg-gray-100 active:bg-gray-200 text-gray-700 transition-colors focus:outline-none">
          <ArrowLeft size={24} />
        </button>
        <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 text-white rounded-[6px] flex items-center justify-center font-bold text-[11px] shadow-sm">in</div>
            <h1 className="text-xl font-bold tracking-tight">Patches</h1>
        </div>
        <button 
          onClick={() => { triggerHaptic('light'); setShowSettings(true); }}
          className="p-2 -mr-2 rounded-full hover:bg-gray-100 active:bg-gray-200 text-gray-700 transition-colors focus:outline-none"
        >
          <Settings size={24} />
        </button>
      </header>

      {/* Main Scrollable Content */}
      <main className="flex-1 w-full max-w-md mx-auto flex flex-col px-4 py-4 sm:py-6 overflow-y-auto overflow-x-hidden touch-pan-y safe-bottom relative">
        
        {/* Top Action Bar */}
        <div className="flex justify-between items-center mb-4 flex-none">
          <button 
             onClick={() => { triggerHaptic('light'); setShowLevels(true); }}
             className="flex items-center gap-1.5 text-sm font-bold text-gray-700 bg-white px-3.5 py-1.5 rounded-full shadow-sm border border-gray-200 hover:bg-gray-50 active:scale-95 transition-all"
          >
            Level {currentLevelIdx + 1} <Grid size={14} className="text-gray-400" />
          </button>
          <button 
            onClick={handleReset}
            disabled={rectangles.length === 0}
            className="px-4 py-1.5 border-2 border-gray-300 bg-white rounded-full text-sm font-bold text-gray-700 hover:bg-gray-50 active:scale-95 transition-all disabled:opacity-50 disabled:active:scale-100"
          >
            Reset
          </button>
        </div>

        {/* Dynamic Instructions Panel */}
        <div className="bg-white border border-gray-200 rounded-2xl p-4 sm:p-5 mb-5 shadow-sm flex-none">
          <h2 className="text-center font-bold text-gray-800 mb-3 text-base sm:text-lg leading-tight">Complete each shape to fill the grid</h2>
          <div className="grid grid-cols-2 gap-y-3 gap-x-2 text-[13px] sm:text-sm text-gray-700 mb-3 ml-1 sm:ml-2">
            <div className="flex items-center gap-2.5">
                <div className="w-4 h-4 bg-gray-200 border border-gray-400 rounded-[3px] shadow-sm"></div> <span className="truncate">Square</span>
            </div>
            <div className="flex items-center gap-2.5">
                <div className="w-3 h-5 bg-gray-200 border border-gray-400 rounded-[3px] shadow-sm"></div> <span className="truncate">Tall rect</span>
            </div>
            <div className="flex items-center gap-2.5">
                <div className="w-5 h-3 bg-gray-200 border border-gray-400 rounded-[3px] shadow-sm"></div> <span className="truncate">Wide rect</span>
            </div>
            <div className="flex items-center gap-2.5">
                <div className="w-4 h-4 border-2 border-dashed border-gray-400 rounded-[3px] bg-gray-50 shadow-sm"></div> <span className="truncate">Any of above</span>
            </div>
          </div>
          <p className="text-center text-gray-500 text-[13px] sm:text-[14px] font-medium border-t border-gray-100 pt-3">
            If a shape has a number, its size must match it.
          </p>
        </div>

        {/* Game Grid Container */}
        <div className="flex-none flex justify-center items-center w-full mt-auto mb-auto">
          <div 
            className="relative w-full max-w-[380px] aspect-square border-[3px] border-gray-800 rounded-xl sm:rounded-2xl overflow-hidden bg-white shadow-md touch-none"
            ref={gridRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={handlePointerUp}
            onPointerCancel={handlePointerCancel}
            onContextMenu={(e) => e.preventDefault()}
          >
            {/* Dashed Grid Lines Background */}
            <div className="absolute inset-0 grid pointer-events-none z-0" style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`, gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`}}>
              {Array.from({ length: TOTAL_CELLS }).map((_, i) => (
                <div 
                  key={i} 
                  className={`
                    border-gray-200 border-dashed border-b border-r
                    ${i % GRID_SIZE === (GRID_SIZE - 1) ? '!border-r-0' : ''}
                    ${Math.floor(i / GRID_SIZE) === (GRID_SIZE - 1) ? '!border-b-0' : ''}
                  `} 
                />
              ))}
            </div>

            {/* Hint Numbers */}
            {HINTS.map((hint) => (
              <div
                key={hint.id}
                className="absolute z-10 rounded-md sm:rounded-lg text-white flex items-center justify-center font-black shadow-sm pointer-events-none transition-all"
                style={{
                  top: `calc(${(hint.r / GRID_SIZE) * 100}% + 4px)`, left: `calc(${(hint.c / GRID_SIZE) * 100}% + 4px)`,
                  width: `calc(${100 / GRID_SIZE}% - 8px)`, height: `calc(${100 / GRID_SIZE}% - 8px)`,
                  backgroundColor: hint.color,
                  fontSize: `clamp(1rem, ${20 / GRID_SIZE}vw, 2.25rem)`
                }}
              >
                {hint.val}
              </div>
            ))}

            {/* Confirmed Drawn Rectangles */}
            {rectangles.map(rect => {
              const style = getRectStyleInfo(rect.r1, rect.c1, rect.r2, rect.c2);
              return (
                <div key={rect.id} className="absolute z-20 pointer-events-none rounded-lg border-[3px] sm:border-[4px] transition-all duration-200 ease-out" style={style} />
              );
            })}

            {/* Active Drawing Preview */}
            {isDrawing && startCell && currentCell && (
              <div
                className="absolute z-30 pointer-events-none rounded-lg border-[3px] sm:border-[4px] border-gray-800 border-dashed bg-gray-800/10 backdrop-blur-[1px] transition-all duration-[50ms]"
                style={getRectStyleInfo(startCell.r, startCell.c, currentCell.r, currentCell.c)}
              />
            )}

            {/* Win State Overlay */}
            {isWon && (
                <div className="absolute inset-0 z-40 bg-white/90 backdrop-blur-sm flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-500">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-[#009698] rounded-full flex items-center justify-center mb-4 sm:mb-6 text-white shadow-xl transform scale-100 animate-[bounce_1s_ease-in-out]">
                        <Check size={40} strokeWidth={3.5} />
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2">
                        {currentLevelIdx === LEVELS.length - 1 ? 'Game Complete!' : 'Puzzle Solved!'}
                    </h2>
                    
                    {currentLevelIdx < LEVELS.length - 1 ? (
                        <button 
                            onClick={() => loadLevel(currentLevelIdx + 1)}
                            className="mt-4 px-6 py-3 bg-gray-900 text-white rounded-full font-bold shadow-lg hover:bg-gray-800 active:scale-95 transition-all flex items-center gap-2"
                        >
                            Next Level <ChevronRight size={20} />
                        </button>
                    ) : (
                        <button 
                            onClick={() => loadLevel(0)}
                            className="mt-4 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-bold shadow-lg hover:opacity-90 active:scale-95 transition-all flex items-center gap-2"
                        >
                            Play Again <Undo2 size={20} />
                        </button>
                    )}
                </div>
            )}
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="flex gap-4 mt-6 flex-none">
          <button 
            onClick={handleUndo} disabled={history.length === 0 || isWon}
            className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-bold text-[17px] transition-all ${
                history.length > 0 && !isWon ? 'bg-gray-200 text-gray-800 hover:bg-gray-300 active:scale-95 shadow-sm' : 'bg-gray-100 text-gray-400 cursor-not-allowed opacity-60'
            }`}
          >
            <Undo2 size={20} strokeWidth={2.5}/> Undo
          </button>
          <button 
            onClick={handleHint} disabled={isWon}
            className={`flex-1 flex items-center justify-center gap-2 py-4 border-[2.5px] border-gray-800 rounded-2xl font-bold text-[17px] text-gray-800 bg-white transition-all ${
               !isWon ? 'hover:bg-gray-50 active:scale-95 shadow-sm' : 'opacity-60 cursor-not-allowed border-gray-300 text-gray-400'
            }`}
          >
            <Lightbulb size={20} strokeWidth={2.5}/> Hint
          </button>
        </div>

      </main>

      {/* Level Selection Modal */}
      {showLevels && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
          <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm transition-opacity animate-in fade-in" onClick={() => setShowLevels(false)} />
          <div className="relative w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl p-6 pb-8 transform transition-transform animate-in slide-in-from-bottom-full">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Select Level</h3>
              <button onClick={() => setShowLevels(false)} className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 active:scale-95"><X size={20} /></button>
            </div>
            
            <div className="grid grid-cols-5 gap-3 mb-8">
              {LEVELS.map((lvl, idx) => {
                const isCompleted = completedLevels.includes(idx);
                const isCurrent = currentLevelIdx === idx;
                return (
                  <button
                    key={lvl.id}
                    onClick={() => loadLevel(idx)}
                    className={`
                      aspect-square rounded-2xl flex flex-col items-center justify-center font-bold text-lg transition-all active:scale-90
                      ${isCurrent ? 'bg-gray-900 text-white shadow-md ring-4 ring-gray-200' : 
                        isCompleted ? 'bg-green-100 text-green-700 border-2 border-green-200' : 
                        'bg-gray-100 text-gray-700 hover:bg-gray-200'}
                    `}
                  >
                    {isCompleted && !isCurrent ? <Check size={20} strokeWidth={3} className="mb-0.5" /> : lvl.id}
                  </button>
                );
              })}
            </div>
            {completedLevels.length === LEVELS.length && (
                 <div className="mb-6 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 p-4 rounded-2xl flex items-center gap-3 text-yellow-800">
                     <Trophy className="text-yellow-500 flex-shrink-0" size={24} />
                     <p className="text-sm font-bold">You've mastered all levels!</p>
                 </div>
            )}
          </div>
        </div>
      )}

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
          <div className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm transition-opacity animate-in fade-in" onClick={() => setShowSettings(false)} />
          <div className="relative w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl p-6 pb-8 transform transition-transform animate-in slide-in-from-bottom-full">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900">Settings</h3>
              <button onClick={() => setShowSettings(false)} className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 active:scale-95"><X size={20} /></button>
            </div>
            <div className="space-y-6 mb-10">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">Haptic Feedback</h4>
                  <p className="text-sm text-gray-500">Vibrations on move & interactions</p>
                </div>
                <Toggle enabled={settings.haptics} onChange={() => setSettings({...settings, haptics: !settings.haptics})} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-gray-800 text-lg">Show Errors</h4>
                  <p className="text-sm text-gray-500">Highlight invalid overlapping shapes</p>
                </div>
                <Toggle enabled={settings.showErrors} onChange={() => setSettings({...settings, showErrors: !settings.showErrors})} />
              </div>
            </div>
            <button onClick={() => setShowSettings(false)} className="w-full py-4 bg-[#009698] text-white rounded-2xl font-bold text-[17px] hover:bg-[#007f81] active:scale-[0.98] shadow-md transition-all">Done</button>
          </div>
        </div>
      )}
    </div>
  );
}
