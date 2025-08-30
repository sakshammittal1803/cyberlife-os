import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  Send, 
  Mic, 
  MicOff, 
  Paperclip, 
  Bot, 
  User,
  Image,
  FileText
} from 'lucide-react';
import { ChatMessage } from '@/types';

const ChatInterface = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'system',
      content: 'Cyberlife OS AI Assistant initialized. How can I help you today?',
      timestamp: new Date(),
      agent: 'system'
    }
  ]);
  const [currentMessage, setCurrentMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom when new messages are added
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const sendMessage = async () => {
    if (!currentMessage.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: currentMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setCurrentMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: generateAIResponse(currentMessage),
        timestamp: new Date(),
        agent: 'ai-assistant'
      };
      
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 2000);
  };

  const generateAIResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('agent')) {
      return `I can help you manage your agents! Currently, you have 17 agents running. Would you like me to show you their status or help you configure specific agents?`;
    } else if (input.includes('tool')) {
      return `You have access to 290+ tools across 32 categories. I can help you find the right tool for your task or execute tools for you. What would you like to accomplish?`;
    } else if (input.includes('system') || input.includes('status')) {
      return `System status: CPU at 23%, Memory at 67%, all core services running normally. 14 out of 17 agents are currently active. Is there something specific you'd like me to check?`;
    } else if (input.includes('help')) {
      return `I'm your Cyberlife OS AI assistant! I can help you with:
• Managing and monitoring your 17 AI agents
• Finding and executing tools from our 290+ tool library
• System administration and monitoring
• File operations and automation
• Research and analysis tasks
• And much more! Just ask me anything.`;
    } else {
      return `I understand you're asking about "${userInput}". Let me process that for you. I can access all Cyberlife OS capabilities including agents, tools, and system functions to help you with this request.`;
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // In real implementation, this would start/stop voice recording
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const getMessageIcon = (role: ChatMessage['role']) => {
    switch (role) {
      case 'user':
        return <User className="h-4 w-4" />;
      case 'assistant':
        return <Bot className="h-4 w-4 text-primary" />;
      case 'system':
        return <Bot className="h-4 w-4 text-success" />;
      default:
        return <Bot className="h-4 w-4" />;
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Chat Header */}
      <div className="p-4 border-b border-border bg-muted/20">
        <div className="flex items-center gap-3">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-primary text-primary-foreground">
              <Bot className="h-4 w-4" />
            </AvatarFallback>
          </Avatar>
          <div>
            <h3 className="font-mono text-sm neon-text">Cyberlife AI Assistant</h3>
            <p className="text-xs text-muted-foreground">
              Connected to 17 agents • 290+ tools available
            </p>
          </div>
        </div>
      </div>

      {/* Message Area */}
      <ScrollArea className="flex-1 p-4" ref={scrollRef}>
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${
                message.role === 'user' ? 'flex-row-reverse' : 'flex-row'
              }`}
            >
              <Avatar className="h-8 w-8">
                <AvatarFallback className={
                  message.role === 'user' 
                    ? 'bg-secondary text-secondary-foreground' 
                    : 'bg-primary text-primary-foreground'
                }>
                  {getMessageIcon(message.role)}
                </AvatarFallback>
              </Avatar>
              
              <div className={`max-w-[70%] ${
                message.role === 'user' ? 'text-right' : 'text-left'
              }`}>
                <div className={`cyber-panel p-3 ${
                  message.role === 'user' 
                    ? 'bg-primary/20 text-foreground' 
                    : 'bg-muted/50'
                }`}>
                  <p className="text-sm whitespace-pre-wrap">{message.content}</p>
                </div>
                
                <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                  <span>{message.timestamp.toLocaleTimeString()}</span>
                  {message.agent && (
                    <>
                      <span>•</span>
                      <span>{message.agent}</span>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
          
          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-3">
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary text-primary-foreground">
                  <Bot className="h-4 w-4" />
                </AvatarFallback>
              </Avatar>
              
              <div className="cyber-panel p-3 bg-muted/50">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Input Area */}
      <div className="p-4 border-t border-border bg-muted/10">
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="h-9 px-3"
          >
            <Paperclip className="h-4 w-4" />
          </Button>
          
          <Button
            variant="outline"
            size="sm"
            className="h-9 px-3"
          >
            <Image className="h-4 w-4" />
          </Button>
          
          <div className="flex-1 relative">
            <Input
              ref={inputRef}
              value={currentMessage}
              onChange={(e) => setCurrentMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything about your system, agents, or tools..."
              className="pr-20"
            />
            
            <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleRecording}
                className={`h-6 w-6 p-0 ${
                  isRecording ? 'text-destructive animate-glow-pulse' : ''
                }`}
              >
                {isRecording ? <MicOff className="h-3 w-3" /> : <Mic className="h-3 w-3" />}
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={sendMessage}
                disabled={!currentMessage.trim()}
                className="h-6 w-6 p-0"
              >
                <Send className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex gap-2 mt-2 text-xs">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setCurrentMessage('Show me system status')}
            className="h-6 text-xs"
          >
            System Status
          </Button>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setCurrentMessage('List all running agents')}
            className="h-6 text-xs"
          >
            Agent Status
          </Button>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setCurrentMessage('Find tools for data analysis')}
            className="h-6 text-xs"
          >
            Find Tools
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;