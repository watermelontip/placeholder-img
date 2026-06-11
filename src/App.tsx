import { useState, useCallback, useRef } from 'react';
import { Header } from './components/Header';

function App() {
  const [width, setWidth] = useState(400);
  const [height, setHeight] = useState(300);
  const [text, setText] = useState('400 x 300');
  const [bgColor, setBgColor] = useState('#e2e8f0');
  const [textColor, setTextColor] = useState('#64748b');
  const [fontSize, setFontSize] = useState(24);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const generateImage = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, height);

    // Grid pattern
    ctx.strokeStyle = textColor + '20';
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 20) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += 20) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Border
    ctx.strokeStyle = textColor + '40';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, width - 2, height - 2);

    // Text
    ctx.fillStyle = textColor;
    ctx.font = fontSize + 'px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text || width + ' x ' + height, width / 2, height / 2);
  }, [width, height, text, bgColor, textColor, fontSize]);

  const handleDownload = useCallback(() => {
    generateImage();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'placeholder-' + width + 'x' + height + '.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  }, [width, height, generateImage]);

  const handleCopyUrl = useCallback(async () => {
    const url = 'https://placehold.co/' + width + 'x' + height + '/' + bgColor.replace('#', '') + '/' + textColor.replace('#', '') + '?text=' + encodeURIComponent(text);
    try { await navigator.clipboard.writeText(url); } catch {}
  }, [width, height, bgColor, textColor, text]);

  // Generate on mount and when params change
  useState(() => { setTimeout(generateImage, 100); });

  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 bg-clip-text text-transparent mb-3">占位图生成</h2>
          <p className="text-dark-500 dark:text-dark-400 max-w-xl mx-auto">生成自定义占位图片，支持自定义尺寸、颜色、文字</p>
        </div>

        {/* Controls */}
        <div className="glass-card p-4 sm:p-6 mb-6 animate-fade-in">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="text-xs text-dark-500 mb-1 block">宽度</label>
              <input type="number" value={width} onChange={(e) => setWidth(parseInt(e.target.value) || 400)}
                className="w-full px-3 py-2 rounded-lg bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 text-sm text-dark-800 dark:text-dark-200 outline-none" />
            </div>
            <div>
              <label className="text-xs text-dark-500 mb-1 block">高度</label>
              <input type="number" value={height} onChange={(e) => setHeight(parseInt(e.target.value) || 300)}
                className="w-full px-3 py-2 rounded-lg bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 text-sm text-dark-800 dark:text-dark-200 outline-none" />
            </div>
            <div>
              <label className="text-xs text-dark-500 mb-1 block">文字</label>
              <input type="text" value={text} onChange={(e) => setText(e.target.value)}
                placeholder="400 x 300"
                className="w-full px-3 py-2 rounded-lg bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 text-sm text-dark-800 dark:text-dark-200 outline-none" />
            </div>
            <div>
              <label className="text-xs text-dark-500 mb-1 block">字号</label>
              <input type="number" value={fontSize} onChange={(e) => setFontSize(parseInt(e.target.value) || 24)}
                className="w-full px-3 py-2 rounded-lg bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 text-sm text-dark-800 dark:text-dark-200 outline-none" />
            </div>
            <div>
              <label className="text-xs text-dark-500 mb-1 block">背景色</label>
              <div className="flex items-center gap-2">
                <input type="color" value={bgColor} onChange={(e) => setBgColor(e.target.value)} />
                <input type="text" value={bgColor} onChange={(e) => setBgColor(e.target.value)}
                  className="flex-1 px-2 py-2 rounded-lg bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 text-xs font-mono text-dark-800 dark:text-dark-200 outline-none" />
              </div>
            </div>
            <div>
              <label className="text-xs text-dark-500 mb-1 block">文字色</label>
              <div className="flex items-center gap-2">
                <input type="color" value={textColor} onChange={(e) => setTextColor(e.target.value)} />
                <input type="text" value={textColor} onChange={(e) => setTextColor(e.target.value)}
                  className="flex-1 px-2 py-2 rounded-lg bg-dark-50 dark:bg-dark-900 border border-dark-200 dark:border-dark-700 text-xs font-mono text-dark-800 dark:text-dark-200 outline-none" />
              </div>
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={() => { generateImage(); }}
              className="px-4 py-2 text-sm rounded-lg bg-primary-500 hover:bg-primary-600 text-white transition-colors">生成</button>
            <button onClick={handleDownload}
              className="px-4 py-2 text-sm rounded-lg bg-accent-500 hover:bg-accent-600 text-white transition-colors">下载 PNG</button>
            <button onClick={handleCopyUrl}
              className="px-4 py-2 text-sm rounded-lg bg-dark-100 dark:bg-dark-800 text-dark-600 dark:text-dark-300 hover:bg-primary-100 transition-colors">复制 URL</button>
          </div>
        </div>

        {/* Preview */}
        <div className="glass-card p-4 sm:p-6 mb-8 animate-fade-in">
          <h3 className="text-sm font-medium text-dark-600 dark:text-dark-300 mb-4">预览</h3>
          <div className="flex justify-center">
            <canvas ref={canvasRef} className="border border-dark-200 dark:border-dark-700 rounded-lg max-w-full" style={{ maxWidth: Math.min(width, 600) + 'px' }} />
          </div>
        </div>

        <footer className="text-center py-8 border-t border-dark-200 dark:border-dark-800">
          <p className="text-xs text-dark-400 dark:text-dark-500">
            PlaceholderImg — 占位图生成器 · 纯前端 Canvas 生成 ·{' '}
            <a href="https://github.com/watermelontip/placeholder-img" target="_blank" rel="noopener noreferrer" className="text-primary-500 hover:text-primary-400 transition-colors">GitHub</a>
          </p>
        </footer>
      </main>
    </div>
  );
}
export default App;