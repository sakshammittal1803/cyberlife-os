import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { 
  Cpu, 
  MemoryStick, 
  HardDrive, 
  Wifi, 
  Activity, 
  Thermometer,
  Zap,
  Clock,
  Server,
  AlertTriangle
} from 'lucide-react';
import { SystemStats } from '@/types';

const SystemMonitor = () => {
  const [stats, setStats] = useState<SystemStats>({
    cpu: {
      usage: 23.5,
      cores: 8,
      temperature: 42
    },
    memory: {
      used: 6.8,
      total: 16,
      percentage: 42.5
    },
    disk: {
      used: 256,
      total: 512,
      percentage: 50
    },
    network: {
      upload: 1.2,
      download: 5.8
    }
  });

  const [processes] = useState([
    { id: 1, name: 'cyberlife-core', cpu: 15.3, memory: 892, status: 'running' },
    { id: 2, name: 'research-agent', cpu: 2.1, memory: 145, status: 'running' },
    { id: 3, name: 'monitor-agent', cpu: 0.8, memory: 89, status: 'running' },
    { id: 4, name: 'security-agent', cpu: 1.2, memory: 112, status: 'running' },
    { id: 5, name: 'nlp-processor', cpu: 0.0, memory: 67, status: 'error' },
    { id: 6, name: 'data-collector', cpu: 3.4, memory: 201, status: 'starting' }
  ]);

  const [systemLogs] = useState([
    { id: 1, time: '10:30:15', level: 'INFO', message: 'Agent research-001 completed task successfully' },
    { id: 2, time: '10:29:58', level: 'INFO', message: 'Security scan completed - no threats detected' },
    { id: 3, time: '10:29:45', level: 'WARN', message: 'High memory usage detected on nlp-processor' },
    { id: 4, time: '10:28:12', level: 'ERROR', message: 'Agent nlp-005 crashed with error code 502' },
    { id: 5, time: '10:27:33', level: 'INFO', message: 'System backup completed successfully' },
    { id: 6, time: '10:26:54', level: 'INFO', message: 'Tool file-converter executed by user' }
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prevStats => ({
        cpu: {
          ...prevStats.cpu,
          usage: Math.max(0, Math.min(100, prevStats.cpu.usage + (Math.random() - 0.5) * 5)),
          temperature: Math.max(20, Math.min(80, prevStats.cpu.temperature + (Math.random() - 0.5) * 2))
        },
        memory: {
          ...prevStats.memory,
          used: Math.max(0, Math.min(prevStats.memory.total, prevStats.memory.used + (Math.random() - 0.5) * 0.5)),
          percentage: (prevStats.memory.used / prevStats.memory.total) * 100
        },
        disk: {
          ...prevStats.disk,
          used: Math.max(0, Math.min(prevStats.disk.total, prevStats.disk.used + (Math.random() - 0.5) * 0.1)),
          percentage: (prevStats.disk.used / prevStats.disk.total) * 100
        },
        network: {
          upload: Math.max(0, prevStats.network.upload + (Math.random() - 0.5) * 0.5),
          download: Math.max(0, prevStats.network.download + (Math.random() - 0.5) * 2)
        }
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return 'bg-destructive';
    if (percentage >= 60) return 'bg-warning';
    return 'bg-success';
  };

  const getLogLevelColor = (level: string) => {
    switch (level) {
      case 'ERROR':
        return 'text-destructive';
      case 'WARN':
        return 'text-warning';
      case 'INFO':
        return 'text-success';
      default:
        return 'text-foreground';
    }
  };

  const getProcessStatusColor = (status: string) => {
    switch (status) {
      case 'running':
        return 'bg-success';
      case 'error':
        return 'bg-destructive';
      case 'starting':
        return 'bg-warning';
      default:
        return 'bg-muted-foreground';
    }
  };

  return (
    <div className="h-full p-4 space-y-4 overflow-auto">
      {/* System Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* CPU Card */}
        <Card className="cyber-panel">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-mono flex items-center gap-2">
              <Cpu className="h-4 w-4 text-primary" />
              CPU Usage
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-mono neon-text">
                {stats.cpu.usage.toFixed(1)}%
              </span>
              <Badge variant="outline" className="text-xs">
                {stats.cpu.cores} cores
              </Badge>
            </div>
            <Progress 
              value={stats.cpu.usage} 
              className="h-2"
            />
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Thermometer className="h-3 w-3" />
              <span>{stats.cpu.temperature}°C</span>
            </div>
          </CardContent>
        </Card>

        {/* Memory Card */}
        <Card className="cyber-panel">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-mono flex items-center gap-2">
              <MemoryStick className="h-4 w-4 text-primary" />
              Memory
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-mono neon-text">
                {stats.memory.percentage.toFixed(1)}%
              </span>
              <span className="text-xs text-muted-foreground">
                {stats.memory.used.toFixed(1)}/{stats.memory.total}GB
              </span>
            </div>
            <Progress 
              value={stats.memory.percentage} 
              className="h-2"
            />
            <div className="text-xs text-muted-foreground">
              {((stats.memory.total - stats.memory.used) * 1024).toFixed(0)}MB available
            </div>
          </CardContent>
        </Card>

        {/* Disk Card */}
        <Card className="cyber-panel">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-mono flex items-center gap-2">
              <HardDrive className="h-4 w-4 text-primary" />
              Storage
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-mono neon-text">
                {stats.disk.percentage.toFixed(1)}%
              </span>
              <span className="text-xs text-muted-foreground">
                {stats.disk.used}/{stats.disk.total}GB
              </span>
            </div>
            <Progress 
              value={stats.disk.percentage} 
              className="h-2"
            />
            <div className="text-xs text-muted-foreground">
              {stats.disk.total - stats.disk.used}GB free
            </div>
          </CardContent>
        </Card>

        {/* Network Card */}
        <Card className="cyber-panel">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-mono flex items-center gap-2">
              <Wifi className="h-4 w-4 text-primary" />
              Network
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>↑ Upload</span>
                <span className="font-mono">{stats.network.upload.toFixed(1)} MB/s</span>
              </div>
              <div className="flex justify-between text-xs">
                <span>↓ Download</span>
                <span className="font-mono">{stats.network.download.toFixed(1)} MB/s</span>
              </div>
            </div>
            <div className="flex items-center gap-2 text-xs text-success">
              <div className="w-2 h-2 bg-success rounded-full animate-glow-pulse" />
              <span>Connected</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Processes and Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Running Processes */}
        <Card className="cyber-panel">
          <CardHeader>
            <CardTitle className="text-sm font-mono flex items-center gap-2">
              <Server className="h-4 w-4 text-primary" />
              Active Processes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-64">
              <div className="space-y-2">
                {processes.map((process) => (
                  <div 
                    key={process.id} 
                    className="flex items-center justify-between p-2 bg-muted/20 rounded border"
                  >
                    <div className="flex items-center gap-2">
                      <div 
                        className={`w-2 h-2 rounded-full ${getProcessStatusColor(process.status)}`}
                      />
                      <span className="text-sm font-mono">{process.name}</span>
                    </div>
                    
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{process.cpu.toFixed(1)}% CPU</span>
                      <span>{process.memory}MB</span>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* System Logs */}
        <Card className="cyber-panel">
          <CardHeader>
            <CardTitle className="text-sm font-mono flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              System Logs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-64">
              <div className="space-y-1">
                {systemLogs.map((log) => (
                  <div key={log.id} className="flex items-start gap-2 p-2 text-xs">
                    <span className="text-muted-foreground font-mono">
                      {log.time}
                    </span>
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${getLogLevelColor(log.level)}`}
                    >
                      {log.level}
                    </Badge>
                    <span className="flex-1 text-foreground">
                      {log.message}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      {/* Health Status */}
      <Card className="cyber-panel">
        <CardHeader>
          <CardTitle className="text-sm font-mono flex items-center gap-2">
            <Zap className="h-4 w-4 text-primary" />
            System Health
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-success rounded-full animate-glow-pulse" />
              <div>
                <p className="text-sm font-mono">Core Services</p>
                <p className="text-xs text-muted-foreground">All systems operational</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-warning rounded-full" />
              <div>
                <p className="text-sm font-mono">Agent Status</p>
                <p className="text-xs text-muted-foreground">14/17 agents running</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-success rounded-full animate-glow-pulse" />
              <div>
                <p className="text-sm font-mono">Security</p>
                <p className="text-xs text-muted-foreground">No threats detected</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SystemMonitor;