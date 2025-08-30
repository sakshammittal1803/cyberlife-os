import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Terminal, 
  Bot, 
  Wrench, 
  MessageSquare, 
  Folder, 
  Settings,
  Activity,
  Menu,
  Clock,
  Mic
} from 'lucide-react';
import { DesktopWindow } from '@/types';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface TaskbarProps {
  windows: DesktopWindow[];
  activeWindow: string | null;
  onOpenWindow: (component: string, title: string) => void;
  onFocusWindow: (windowId: string) => void;
  onCloseWindow: (windowId: string) => void;
}

const Taskbar = ({ 
  windows, 
  activeWindow, 
  onOpenWindow, 
  onFocusWindow,
  onCloseWindow 
}: TaskbarProps) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update time every second
  useState(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  });

  const taskbarApps = [
    { id: 'terminal', title: 'Terminal', icon: Terminal, component: 'Terminal' },
    { id: 'agents', title: 'Agents', icon: Bot, component: 'AgentDashboard' },
    { id: 'tools', title: 'Tools', icon: Wrench, component: 'ToolBrowser' },
    { id: 'chat', title: 'Chat', icon: MessageSquare, component: 'ChatInterface' },
    { id: 'files', title: 'Files', icon: Folder, component: 'FileManager' },
    { id: 'monitor', title: 'System', icon: Activity, component: 'SystemMonitor' },
  ];

  return (
    <div className="h-12 bg-card/90 backdrop-blur-md border-t border-border flex items-center px-2 gap-2">
      {/* System Menu */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="sm" className="cyber-button">
            <Menu className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent 
          align="start" 
          className="cyber-panel animate-slide-up"
        >
          <DropdownMenuItem onClick={() => onOpenWindow('Settings', 'Settings')}>
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            System Information
          </DropdownMenuItem>
          <DropdownMenuItem>
            About Cyberlife OS
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* App Launcher Buttons */}
      <div className="flex gap-1">
        {taskbarApps.map((app) => {
          const Icon = app.icon;
          const isActive = windows.some(w => w.component === app.component);
          
          return (
            <Button
              key={app.id}
              variant="ghost"
              size="sm"
              onClick={() => onOpenWindow(app.component, app.title)}
              className={`cyber-button transition-all duration-200 ${
                isActive ? 'cyber-glow bg-primary/20' : ''
              }`}
              title={app.title}
            >
              <Icon className="h-4 w-4" />
            </Button>
          );
        })}
      </div>

      {/* Window List */}
      <div className="flex-1 flex gap-1 px-2">
        {windows.map((window) => (
          <Button
            key={window.id}
            variant="ghost"
            size="sm"
            onClick={() => onFocusWindow(window.id)}
            onDoubleClick={() => onCloseWindow(window.id)}
            className={`max-w-48 text-xs truncate transition-all duration-200 ${
              activeWindow === window.id 
                ? 'cyber-glow bg-primary/30 text-primary' 
                : 'hover:bg-muted/50'
            }`}
            title={window.title}
          >
            {window.title}
          </Button>
        ))}
      </div>

      {/* System Tray */}
      <div className="flex items-center gap-2">
        {/* System Status Indicators */}
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <div className="w-2 h-2 bg-success rounded-full animate-glow-pulse" title="System Online" />
          <span className="neon-text">ONLINE</span>
        </div>
        
        {/* AI Controls */}
        <div className="flex gap-1">
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 w-8 p-0 cyber-button"
            onClick={() => window.dispatchEvent(new CustomEvent('toggleAIPrompt'))}
            title="AI Prompt"
          >
            <Bot className="h-4 w-4 text-primary" />
          </Button>
          
          <Button 
            variant="ghost" 
            size="sm" 
            className="h-8 w-8 p-0 cyber-button"
            onClick={() => window.dispatchEvent(new CustomEvent('toggleVoiceControl'))}
            title="Voice Control"
          >
            <Mic className="h-4 w-4 text-primary" />
          </Button>
        </div>

        {/* Clock */}
        <div className="flex items-center gap-1 text-xs text-foreground font-mono">
          <Clock className="h-3 w-3" />
          <span>{currentTime.toLocaleTimeString()}</span>
        </div>
      </div>
    </div>
  );
};

export default Taskbar;