import { useState, useEffect } from 'react';
import Taskbar from './Taskbar';
import WindowManager from './WindowManager';
import { DesktopWindow } from '@/types';
import cyberWallpaper from '@/assets/cyber-wallpaper.jpg';
import AIPrompt from '../ai/AIPrompt';
import VoiceControl from '../ai/VoiceControl';

const Desktop = () => {
  const [windows, setWindows] = useState<DesktopWindow[]>([]);
  const [activeWindow, setActiveWindow] = useState<string | null>(null);
  const [showAIPrompt, setShowAIPrompt] = useState(false);
  const [showVoiceControl, setShowVoiceControl] = useState(false);

  // Listen for global AI prompt and voice control events
  useEffect(() => {
    const handleToggleAI = () => setShowAIPrompt(prev => !prev);
    const handleToggleVoice = () => setShowVoiceControl(prev => !prev);

    window.addEventListener('toggleAIPrompt', handleToggleAI);
    window.addEventListener('toggleVoiceControl', handleToggleVoice);

    return () => {
      window.removeEventListener('toggleAIPrompt', handleToggleAI);
      window.removeEventListener('toggleVoiceControl', handleToggleVoice);
    };
  }, []);

  const openWindow = (component: string, title: string) => {
    const newWindow: DesktopWindow = {
      id: `${component}-${Date.now()}`,
      title,
      component,
      position: { x: 100 + windows.length * 50, y: 50 + windows.length * 30 },
      size: { width: 800, height: 600 },
      isMinimized: false,
      isMaximized: false,
      zIndex: Math.max(...windows.map(w => w.zIndex), 0) + 1
    };

    setWindows(prev => [...prev, newWindow]);
    setActiveWindow(newWindow.id);
  };

  const closeWindow = (windowId: string) => {
    setWindows(prev => prev.filter(w => w.id !== windowId));
    if (activeWindow === windowId) {
      const remainingWindows = windows.filter(w => w.id !== windowId);
      setActiveWindow(remainingWindows.length > 0 ? remainingWindows[remainingWindows.length - 1].id : null);
    }
  };

  const focusWindow = (windowId: string) => {
    setActiveWindow(windowId);
    setWindows(prev => prev.map(w => 
      w.id === windowId 
        ? { ...w, zIndex: Math.max(...prev.map(w => w.zIndex)) + 1 }
        : w
    ));
  };

  const updateWindow = (windowId: string, updates: Partial<DesktopWindow>) => {
    setWindows(prev => prev.map(w => 
      w.id === windowId ? { ...w, ...updates } : w
    ));
  };

  return (
    <div className="h-screen w-full overflow-hidden relative">
      {/* Desktop Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: `url(${cyberWallpaper})`,
          filter: 'brightness(0.7)'
        }}
      />
      
      {/* Overlay gradient for better contrast */}
      <div className="absolute inset-0 bg-gradient-to-br from-background/30 via-transparent to-background/50" />
      
      {/* Desktop Content Area */}
      <div className="relative h-full flex flex-col">
        {/* Main Desktop Area */}
        <div className="flex-1 relative">
          <WindowManager 
            windows={windows}
            activeWindow={activeWindow}
            onFocus={focusWindow}
            onClose={closeWindow}
            onUpdate={updateWindow}
          />
        </div>
        
        {/* Taskbar */}
        <Taskbar 
          windows={windows}
          activeWindow={activeWindow}
          onOpenWindow={openWindow}
          onFocusWindow={focusWindow}
          onCloseWindow={closeWindow}
        />

        {/* AI Components */}
        <AIPrompt 
          isOpen={showAIPrompt}
          onClose={() => setShowAIPrompt(false)}
        />
        
        <VoiceControl 
          isOpen={showVoiceControl}
          onClose={() => setShowVoiceControl(false)}
        />
      </div>
    </div>
  );
};

export default Desktop;