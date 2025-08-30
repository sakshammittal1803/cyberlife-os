import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Minimize2, Maximize2, X, Move } from 'lucide-react';
import { DesktopWindow } from '@/types';
import Terminal from '@/components/terminal/Terminal';
import AgentDashboard from '@/components/agents/AgentDashboard';
import ToolBrowser from '@/components/tools/ToolBrowser';
import ChatInterface from '@/components/chat/ChatInterface';
import FileManager from '@/components/files/FileManager';
import SystemMonitor from '@/components/system/SystemMonitor';

interface WindowManagerProps {
  windows: DesktopWindow[];
  activeWindow: string | null;
  onFocus: (windowId: string) => void;
  onClose: (windowId: string) => void;
  onUpdate: (windowId: string, updates: Partial<DesktopWindow>) => void;
}

const WindowManager = ({ 
  windows, 
  activeWindow, 
  onFocus, 
  onClose, 
  onUpdate 
}: WindowManagerProps) => {
  const [dragState, setDragState] = useState<{
    windowId: string;
    isDragging: boolean;
    offset: { x: number; y: number };
  } | null>(null);

  const renderWindowContent = (component: string) => {
    switch (component) {
      case 'Terminal':
        return <Terminal />;
      case 'AgentDashboard':
        return <AgentDashboard />;
      case 'ToolBrowser':
        return <ToolBrowser />;
      case 'ChatInterface':
        return <ChatInterface />;
      case 'FileManager':
        return <FileManager />;
      case 'SystemMonitor':
        return <SystemMonitor />;
      default:
        return (
          <div className="flex items-center justify-center h-full text-muted-foreground">
            Component: {component}
          </div>
        );
    }
  };

  const handleMouseDown = (windowId: string, e: React.MouseEvent) => {
    const window = windows.find(w => w.id === windowId);
    if (!window) return;

    const rect = (e.target as HTMLElement).closest('.window')?.getBoundingClientRect();
    if (!rect) return;

    setDragState({
      windowId,
      isDragging: true,
      offset: {
        x: e.clientX - window.position.x,
        y: e.clientY - window.position.y
      }
    });

    onFocus(windowId);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!dragState?.isDragging) return;

    const newPosition = {
      x: Math.max(0, e.clientX - dragState.offset.x),
      y: Math.max(0, e.clientY - dragState.offset.y)
    };

    onUpdate(dragState.windowId, { position: newPosition });
  };

  const handleMouseUp = () => {
    setDragState(null);
  };

  // Add global mouse event listeners
  useState(() => {
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  });

  return (
    <div className="absolute inset-0">
      {windows.map((window) => (
        <div
          key={window.id}
          className={`window absolute cyber-panel animate-fade-in ${
            activeWindow === window.id ? 'cyber-glow' : ''
          }`}
          style={{
            left: window.position.x,
            top: window.position.y,
            width: window.size.width,
            height: window.size.height,
            zIndex: window.zIndex,
            display: window.isMinimized ? 'none' : 'flex',
            flexDirection: 'column'
          }}
          onClick={() => onFocus(window.id)}
        >
          {/* Window Header */}
          <div 
            className="flex items-center justify-between p-2 bg-muted/50 border-b border-border cursor-move select-none"
            onMouseDown={(e) => handleMouseDown(window.id, e)}
          >
            <div className="flex items-center gap-2">
              <Move className="h-3 w-3 text-muted-foreground" />
              <span className="text-sm font-mono text-foreground">
                {window.title}
              </span>
            </div>
            
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onUpdate(window.id, { isMinimized: true })}
                className="h-6 w-6 p-0 hover:bg-warning/20"
              >
                <Minimize2 className="h-3 w-3" />
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  const isMaximized = !window.isMaximized;
                  onUpdate(window.id, {
                    isMaximized,
                    position: isMaximized ? { x: 0, y: 0 } : { x: 100, y: 50 },
                    size: isMaximized 
                      ? { width: globalThis.innerWidth || 1920, height: (globalThis.innerHeight || 1080) - 48 }
                      : { width: 800, height: 600 }
                  });
                }}
                className="h-6 w-6 p-0 hover:bg-primary/20"
              >
                <Maximize2 className="h-3 w-3" />
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onClose(window.id)}
                className="h-6 w-6 p-0 hover:bg-destructive/20"
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          </div>

          {/* Window Content */}
          <div className="flex-1 overflow-hidden">
            {renderWindowContent(window.component)}
          </div>
        </div>
      ))}
    </div>
  );
};

export default WindowManager;