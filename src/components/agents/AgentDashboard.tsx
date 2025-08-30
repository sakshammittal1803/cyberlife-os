import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Bot, 
  Play, 
  Square, 
  RefreshCw, 
  Activity, 
  Clock,
  AlertCircle,
  CheckCircle,
  Cpu,
  MemoryStick
} from 'lucide-react';
import { Agent } from '@/types';

const AgentDashboard = () => {
  const [agents, setAgents] = useState<Agent[]>([
    {
      id: 'research-001',
      name: 'Research Agent',
      status: 'running',
      type: 'research',
      goal: 'Web research and data analysis',
      stats: {
        execution_count: 1247,
        error_count: 3,
        avg_execution_time: 2.4,
        last_execution: '2024-01-15T10:30:00Z',
        cpu_usage: 12.5,
        memory_usage: 156
      },
      logs: []
    },
    {
      id: 'monitor-002',
      name: 'System Monitor',
      status: 'running',
      type: 'monitoring',
      goal: 'Continuous system health monitoring',
      stats: {
        execution_count: 5649,
        error_count: 0,
        avg_execution_time: 0.8,
        last_execution: '2024-01-15T10:29:45Z',
        cpu_usage: 5.2,
        memory_usage: 89
      },
      logs: []
    },
    {
      id: 'optimize-003',
      name: 'Optimization Agent',
      status: 'stopped',
      type: 'optimization',
      goal: 'Performance optimization and tuning',
      stats: {
        execution_count: 892,
        error_count: 12,
        avg_execution_time: 15.6,
        last_execution: '2024-01-15T09:15:22Z',
        cpu_usage: 0,
        memory_usage: 0
      },
      logs: []
    },
    {
      id: 'security-004',
      name: 'Security Agent',
      status: 'running',
      type: 'security',
      goal: 'Security monitoring and threat detection',
      stats: {
        execution_count: 3421,
        error_count: 1,
        avg_execution_time: 3.7,
        last_execution: '2024-01-15T10:29:58Z',
        cpu_usage: 8.9,
        memory_usage: 134
      },
      logs: []
    },
    {
      id: 'nlp-005',
      name: 'NLP Processor',
      status: 'error',
      type: 'nlp',
      goal: 'Natural language processing and understanding',
      stats: {
        execution_count: 2156,
        error_count: 45,
        avg_execution_time: 4.2,
        last_execution: '2024-01-15T10:25:14Z',
        cpu_usage: 0,
        memory_usage: 67
      },
      logs: []
    },
    {
      id: 'data-006',
      name: 'Data Collector',
      status: 'starting',
      type: 'data',
      goal: 'Automated data collection and preprocessing',
      stats: {
        execution_count: 756,
        error_count: 8,
        avg_execution_time: 7.1,
        last_execution: '2024-01-15T10:20:33Z',
        cpu_usage: 15.3,
        memory_usage: 201
      },
      logs: []
    }
  ]);

  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);

  const getStatusIcon = (status: Agent['status']) => {
    switch (status) {
      case 'running':
        return <CheckCircle className="h-4 w-4 text-success" />;
      case 'stopped':
        return <Square className="h-4 w-4 text-muted-foreground" />;
      case 'error':
        return <AlertCircle className="h-4 w-4 text-destructive" />;
      case 'starting':
        return <RefreshCw className="h-4 w-4 text-warning animate-spin" />;
      default:
        return <Bot className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: Agent['status']) => {
    switch (status) {
      case 'running':
        return 'text-success';
      case 'stopped':
        return 'text-muted-foreground';
      case 'error':
        return 'text-destructive';
      case 'starting':
        return 'text-warning';
      default:
        return 'text-foreground';
    }
  };

  const toggleAgent = (agentId: string) => {
    setAgents(prev => prev.map(agent => 
      agent.id === agentId 
        ? { 
            ...agent, 
            status: agent.status === 'running' ? 'stopped' : 
                   agent.status === 'stopped' ? 'starting' : agent.status
          }
        : agent
    ));

    // Simulate startup delay
    if (agents.find(a => a.id === agentId)?.status === 'stopped') {
      setTimeout(() => {
        setAgents(prev => prev.map(agent => 
          agent.id === agentId ? { ...agent, status: 'running' } : agent
        ));
      }, 2000);
    }
  };

  const restartAgent = (agentId: string) => {
    setAgents(prev => prev.map(agent => 
      agent.id === agentId ? { ...agent, status: 'starting' } : agent
    ));

    setTimeout(() => {
      setAgents(prev => prev.map(agent => 
        agent.id === agentId ? { ...agent, status: 'running' } : agent
      ));
    }, 2000);
  };

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setAgents(prev => prev.map(agent => ({
        ...agent,
        stats: {
          ...agent.stats,
          cpu_usage: agent.status === 'running' 
            ? Math.max(0, agent.stats.cpu_usage + (Math.random() - 0.5) * 2)
            : 0,
          memory_usage: agent.status === 'running'
            ? Math.max(0, agent.stats.memory_usage + (Math.random() - 0.5) * 10)
            : agent.status === 'error' ? agent.stats.memory_usage : 0
        }
      })));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full flex">
      {/* Agent Grid */}
      <div className="flex-1 p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {agents.map((agent) => (
            <Card 
              key={agent.id} 
              className={`cyber-panel cursor-pointer transition-all ${
                selectedAgent?.id === agent.id ? 'cyber-glow ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedAgent(agent)}
            >
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-mono flex items-center gap-2">
                    <Bot className="h-4 w-4 text-primary" />
                    {agent.name}
                  </CardTitle>
                  {getStatusIcon(agent.status)}
                </div>
                <Badge 
                  variant="outline" 
                  className={`text-xs ${getStatusColor(agent.status)}`}
                >
                  {agent.status.toUpperCase()}
                </Badge>
              </CardHeader>
              
              <CardContent className="space-y-3">
                <p className="text-xs text-muted-foreground">
                  {agent.goal}
                </p>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <Cpu className="h-3 w-3" />
                    <span>CPU: {agent.stats.cpu_usage.toFixed(1)}%</span>
                    <Progress value={agent.stats.cpu_usage} className="flex-1 h-1" />
                  </div>
                  
                  <div className="flex items-center gap-2 text-xs">
                    <MemoryStick className="h-3 w-3" />
                    <span>RAM: {agent.stats.memory_usage}MB</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-xs">
                    <Activity className="h-3 w-3" />
                    <span>Executions: {agent.stats.execution_count}</span>
                  </div>
                </div>
                
                <div className="flex gap-1">
                  <Button
                    size="sm"
                    variant={agent.status === 'running' ? 'destructive' : 'default'}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleAgent(agent.id);
                    }}
                    className="flex-1 h-7 text-xs"
                    disabled={agent.status === 'starting'}
                  >
                    {agent.status === 'running' ? (
                      <>
                        <Square className="h-3 w-3 mr-1" />
                        Stop
                      </>
                    ) : (
                      <>
                        <Play className="h-3 w-3 mr-1" />
                        Start
                      </>
                    )}
                  </Button>
                  
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={(e) => {
                      e.stopPropagation();
                      restartAgent(agent.id);
                    }}
                    className="h-7 px-2"
                    disabled={agent.status === 'starting'}
                  >
                    <RefreshCw className="h-3 w-3" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Agent Details Panel */}
      {selectedAgent && (
        <div className="w-80 border-l border-border p-4">
          <ScrollArea className="h-full">
            <div className="space-y-4">
              <div>
                <h3 className="font-mono text-lg neon-text">{selectedAgent.name}</h3>
                <p className="text-sm text-muted-foreground">{selectedAgent.goal}</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-mono text-sm text-primary">Performance Metrics</h4>
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span>Total Executions:</span>
                    <span className="font-mono">{selectedAgent.stats.execution_count}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Error Count:</span>
                    <span className="font-mono text-destructive">{selectedAgent.stats.error_count}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg Execution Time:</span>
                    <span className="font-mono">{selectedAgent.stats.avg_execution_time}s</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Last Execution:</span>
                    <span className="font-mono">
                      {new Date(selectedAgent.stats.last_execution).toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-mono text-sm text-primary">Resource Usage</h4>
                <div className="space-y-2">
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>CPU Usage</span>
                      <span>{selectedAgent.stats.cpu_usage.toFixed(1)}%</span>
                    </div>
                    <Progress value={selectedAgent.stats.cpu_usage} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span>Memory Usage</span>
                      <span>{selectedAgent.stats.memory_usage}MB</span>
                    </div>
                    <Progress value={(selectedAgent.stats.memory_usage / 512) * 100} className="h-2" />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-mono text-sm text-primary">Recent Activity</h4>
                <div className="text-xs text-muted-foreground">
                  <p>• Processed 15 research queries</p>
                  <p>• Updated knowledge base</p>
                  <p>• Generated 3 reports</p>
                  <p>• Handled 8 API requests</p>
                </div>
              </div>
            </div>
          </ScrollArea>
        </div>
      )}
    </div>
  );
};

export default AgentDashboard;