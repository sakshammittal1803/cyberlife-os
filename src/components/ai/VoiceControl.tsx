import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  Mic, 
  MicOff, 
  X, 
  Volume2,
  VolumeX,
  Settings
} from 'lucide-react';

interface VoiceControlProps {
  isOpen: boolean;
  onClose: () => void;
}

const VoiceControl = ({ isOpen, onClose }: VoiceControlProps) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [volume, setVolume] = useState(0);
  const [confidence, setConfidence] = useState(0);

  // Simulate audio level monitoring
  useEffect(() => {
    if (isListening) {
      const interval = setInterval(() => {
        setVolume(Math.random() * 100);
        setConfidence(Math.random() * 100);
      }, 100);
      return () => clearInterval(interval);
    } else {
      setVolume(0);
      setConfidence(0);
    }
  }, [isListening]);

  const toggleListening = () => {
    if (isListening) {
      setIsListening(false);
      if (transcript) {
        processVoiceCommand();
      }
    } else {
      setIsListening(true);
      setTranscript('');
      // Simulate voice recognition
      setTimeout(() => {
        setTranscript("Show me system status and running agents");
      }, 2000);
    }
  };

  const processVoiceCommand = () => {
    setIsProcessing(true);
    // Simulate command processing
    setTimeout(() => {
      setIsProcessing(false);
      // Execute the command (integrate with system)
      console.log('Executing voice command:', transcript);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed top-4 right-4 z-50">
      <Card className="cyber-panel bg-card/95 backdrop-blur-md border-primary/50 w-80">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-full ${
              isListening ? 'bg-primary/20 animate-glow-pulse' : 'bg-muted/20'
            }`}>
              <Mic className={`h-4 w-4 ${
                isListening ? 'text-primary' : 'text-muted-foreground'
              }`} />
            </div>
            <h3 className="font-mono text-sm neon-text">Voice Control</h3>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-6 w-6 p-0"
          >
            <X className="h-3 w-3" />
          </Button>
        </div>

        {/* Voice Interface */}
        <div className="p-4 space-y-4">
          {/* Main Control Button */}
          <div className="flex items-center justify-center">
            <Button
              onClick={toggleListening}
              disabled={isProcessing}
              className={`h-16 w-16 rounded-full transition-all duration-300 ${
                isListening 
                  ? 'bg-destructive hover:bg-destructive/80 animate-glow-pulse' 
                  : 'bg-primary hover:bg-primary/80'
              }`}
            >
              {isListening ? (
                <MicOff className="h-6 w-6" />
              ) : (
                <Mic className="h-6 w-6" />
              )}
            </Button>
          </div>

          {/* Status */}
          <div className="text-center text-sm">
            {isProcessing ? (
              <span className="text-primary animate-pulse">Processing command...</span>
            ) : isListening ? (
              <span className="text-primary">Listening... Tap to stop</span>
            ) : (
              <span className="text-muted-foreground">Tap to start voice control</span>
            )}
          </div>

          {/* Audio Visualizer */}
          {isListening && (
            <div className="space-y-2">
              <div className="flex items-center gap-1">
                <Volume2 className="h-3 w-3 text-muted-foreground" />
                <div className="flex-1 bg-muted/20 rounded-full h-2">
                  <div 
                    className="bg-primary h-full rounded-full transition-all duration-100"
                    style={{ width: `${volume}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground w-8">
                  {Math.round(volume)}%
                </span>
              </div>
              
              <div className="flex items-center gap-1">
                <Settings className="h-3 w-3 text-muted-foreground" />
                <div className="flex-1 bg-muted/20 rounded-full h-2">
                  <div 
                    className="bg-success h-full rounded-full transition-all duration-100"
                    style={{ width: `${confidence}%` }}
                  />
                </div>
                <span className="text-xs text-muted-foreground w-8">
                  {Math.round(confidence)}%
                </span>
              </div>
            </div>
          )}

          {/* Transcript */}
          {transcript && (
            <div className="bg-muted/20 rounded p-3">
              <div className="text-xs text-muted-foreground mb-1">Recognized:</div>
              <div className="text-sm font-mono">{transcript}</div>
            </div>
          )}

          {/* Quick Commands */}
          <div className="space-y-1">
            <div className="text-xs text-muted-foreground">Try saying:</div>
            <div className="text-xs font-mono space-y-1">
              <div>"Show system status"</div>
              <div>"Open terminal"</div>
              <div>"List running agents"</div>
              <div>"Find tools for..."</div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default VoiceControl;