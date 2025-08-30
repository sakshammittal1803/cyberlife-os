import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { 
  Send, 
  X, 
  Bot, 
  Mic, 
  MicOff,
  Minimize2,
  Maximize2
} from 'lucide-react';

interface AIPromptProps {
  isOpen: boolean;
  onClose: () => void;
}

const AIPrompt = ({ isOpen, onClose }: AIPromptProps) => {
  const [prompt, setPrompt] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isOpen && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isOpen]);

  const handleSubmit = async () => {
    if (!prompt.trim()) return;

    setIsLoading(true);
    setResponse('');

    // Simulate AI response
    setTimeout(() => {
      setResponse(`AI Response: I understand you want to "${prompt}". I'm processing this request through the Cyberlife OS system. This would typically involve analyzing your request, selecting the appropriate tools from our 290+ available tools, and coordinating with relevant agents to complete the task.`);
      setIsLoading(false);
    }, 1500);
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    // In real implementation, this would start/stop voice recording
    if (!isRecording) {
      // Simulate voice input
      setTimeout(() => {
        setPrompt("Check system status and show me active agents");
        setIsRecording(false);
      }, 2000);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      handleSubmit();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <Card className={`cyber-panel bg-card/95 backdrop-blur-md border-primary/50 transition-all duration-300 ${
        isMinimized ? 'w-80 h-16' : 'w-full max-w-2xl h-96'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-primary cyber-glow" />
            <h3 className="font-mono text-lg neon-text">AI Command Prompt</h3>
          </div>
          
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMinimized(!isMinimized)}
              className="h-6 w-6 p-0"
            >
              {isMinimized ? <Maximize2 className="h-3 w-3" /> : <Minimize2 className="h-3 w-3" />}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="h-6 w-6 p-0"
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        </div>

        {!isMinimized && (
          <div className="flex flex-col h-full">
            {/* Input Area */}
            <div className="p-4 space-y-3">
              <div className="relative">
                <Textarea
                  ref={textareaRef}
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Enter your command or request... (Ctrl+Enter to send)"
                  className="min-h-[100px] pr-12 resize-none cyber-input"
                />
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleRecording}
                  className={`absolute top-2 right-2 h-8 w-8 p-0 ${
                    isRecording ? 'text-destructive animate-glow-pulse' : 'text-muted-foreground'
                  }`}
                >
                  {isRecording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </Button>
              </div>

              <div className="flex justify-between items-center">
                <div className="text-xs text-muted-foreground">
                  {isRecording ? 'Recording... Click mic to stop' : 'Use voice or type your command'}
                </div>
                
                <Button
                  onClick={handleSubmit}
                  disabled={!prompt.trim() || isLoading}
                  className="cyber-button"
                >
                  <Send className="h-4 w-4 mr-2" />
                  {isLoading ? 'Processing...' : 'Execute'}
                </Button>
              </div>
            </div>

            {/* Response Area */}
            {(response || isLoading) && (
              <div className="flex-1 p-4 border-t border-border">
                <div className="h-full bg-muted/20 rounded p-3 font-mono text-sm">
                  {isLoading ? (
                    <div className="flex items-center gap-2 text-primary">
                      <div className="animate-spin h-4 w-4 border-2 border-primary border-t-transparent rounded-full" />
                      Processing command...
                    </div>
                  ) : (
                    <div className="whitespace-pre-wrap">{response}</div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </Card>
    </div>
  );
};

export default AIPrompt;