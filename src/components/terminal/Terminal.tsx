import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Terminal as TerminalIcon, Send } from 'lucide-react';

interface TerminalLine {
  id: string;
  type: 'command' | 'output' | 'error';
  content: string;
  timestamp: Date;
}

const Terminal = () => {
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: '1',
      type: 'output',
      content: 'Cyberlife OS Terminal v2.0.1',
      timestamp: new Date()
    },
    {
      id: '2',
      type: 'output',
      content: 'Welcome to the Cyberlife OS command interface.',
      timestamp: new Date()
    },
    {
      id: '3', 
      type: 'output',
      content: 'Type "help" for available commands.',
      timestamp: new Date()
    }
  ]);
  const [currentCommand, setCurrentCommand] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Auto-scroll to bottom when new lines are added
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const executeCommand = async (command: string) => {
    if (!command.trim()) return;

    // Add command to history
    setCommandHistory(prev => [...prev, command]);
    setHistoryIndex(-1);

    // Add command line
    const commandLine: TerminalLine = {
      id: Date.now().toString(),
      type: 'command',
      content: `cyberlife@os:~$ ${command}`,
      timestamp: new Date()
    };

    setLines(prev => [...prev, commandLine]);

    // Simulate command execution
    setTimeout(() => {
      const response = processCommand(command);
      const outputLine: TerminalLine = {
        id: (Date.now() + 1).toString(),
        type: response.type,
        content: response.content,
        timestamp: new Date()
      };
      setLines(prev => [...prev, outputLine]);
    }, 100);

    setCurrentCommand('');
  };

  const processCommand = (command: string): { type: 'output' | 'error'; content: string } => {
    const cmd = command.toLowerCase().trim();
    
    switch (cmd) {
      case 'help':
        return {
          type: 'output',
          content: `Available commands:
  help          - Show this help message
  agents        - List all agents
  tools         - List available tools
  status        - Show system status
  clear         - Clear terminal
  version       - Show version info
  chat <msg>    - Send message to AI
  ps            - List running processes`
        };
      
      case 'agents':
        return {
          type: 'output',
          content: `Active Agents (17):
  research-agent      [RUNNING]  - Web research and analysis
  monitor-agent       [RUNNING]  - System monitoring
  optimization-agent  [STOPPED]  - Performance optimization
  security-agent      [RUNNING]  - Security monitoring
  ... and 13 more`
        };
      
      case 'tools':
        return {
          type: 'output',
          content: `Tool Categories (32):
  AI/ML (45 tools)     Azure (32 tools)     System (28 tools)
  File (22 tools)      Network (18 tools)   Git (15 tools)
  ... 290+ tools total. Use 'tools <category>' for details.`
        };
      
      case 'status':
        return {
          type: 'output',
          content: `System Status:
  CPU: 23% | Memory: 67% | Disk: 45%
  Agents: 14/17 running | Tools: 290 available
  Network: Connected | Voice: Active`
        };
      
      case 'clear':
        setTimeout(() => setLines([]), 0);
        return { type: 'output', content: '' };
      
      case 'version':
        return {
          type: 'output',
          content: 'Cyberlife OS v2.0.1 (Neural Core Build 20241127)'
        };
      
      case 'ps':
        return {
          type: 'output',
          content: `PID    COMMAND           CPU%   MEM%
1234   research-agent    2.1    145MB
1235   monitor-agent     0.8    89MB  
1236   security-agent    1.2    112MB
1237   cyberlife-core    15.3   892MB`
        };
      
      default:
        if (cmd.startsWith('chat ')) {
          const message = command.substring(5);
          return {
            type: 'output',
            content: `[AI]: Processing your message: "${message}"\nResponse: This is a simulated AI response. Full chat interface available in Chat window.`
          };
        }
        
        return {
          type: 'error',
          content: `Command not found: ${command}. Type 'help' for available commands.`
        };
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      executeCommand(currentCommand);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setCurrentCommand(commandHistory[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setCurrentCommand('');
        } else {
          setHistoryIndex(newIndex);
          setCurrentCommand(commandHistory[newIndex]);
        }
      }
    }
  };

  return (
    <div className="h-full flex flex-col bg-background terminal-glow">
      {/* Terminal Header */}
      <div className="flex items-center gap-2 p-2 border-b border-border bg-muted/20">
        <TerminalIcon className="h-4 w-4 text-primary" />
        <span className="text-sm font-mono neon-text">cyberlife@os:~$</span>
        <div className="flex-1" />
        <div className="flex gap-1">
          <div className="w-3 h-3 rounded-full bg-destructive animate-glow-pulse" />
          <div className="w-3 h-3 rounded-full bg-warning" />
          <div className="w-3 h-3 rounded-full bg-success" />
        </div>
      </div>

      {/* Terminal Content */}
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-1 font-mono text-sm">
          {lines.map((line) => (
            <div key={line.id} className="flex">
              <span className={`whitespace-pre-wrap ${
                line.type === 'command' ? 'text-primary' :
                line.type === 'error' ? 'text-destructive' :
                'text-foreground'
              }`}>
                {line.content}
              </span>
            </div>
          ))}
          
          {/* Cursor line */}
          <div className="flex items-center">
            <span className="text-primary font-mono">cyberlife@os:~$ </span>
            <Input
              ref={inputRef}
              value={currentCommand}
              onChange={(e) => setCurrentCommand(e.target.value)}
              onKeyDown={handleKeyDown}
              className="border-0 bg-transparent p-0 font-mono text-foreground focus-visible:ring-0 focus-visible:ring-offset-0"
              placeholder=""
              autoComplete="off"
            />
            <span className="text-primary animate-terminal-blink font-mono">█</span>
          </div>
        </div>
      </ScrollArea>

      {/* Quick Actions */}
      <div className="p-2 border-t border-border bg-muted/10">
        <div className="flex gap-2 text-xs">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => executeCommand('help')}
            className="h-6 text-xs"
          >
            Help
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => executeCommand('agents')}
            className="h-6 text-xs"
          >
            Agents
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => executeCommand('status')}
            className="h-6 text-xs"
          >
            Status
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={() => executeCommand('clear')}
            className="h-6 text-xs"
          >
            Clear
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Terminal;