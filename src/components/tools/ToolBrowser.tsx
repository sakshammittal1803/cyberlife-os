import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Search,
  Filter,
  Wrench,
  Brain,
  Cloud,
  Code,
  Database,
  Network,
  FileText,
  Settings,
  Shield,
  Play,
  Star,
  Clock
} from 'lucide-react';
import { Tool, ToolCategory } from '@/types';

const ToolBrowser = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);

  const categories: ToolCategory[] = [
    {
      id: 'ai-ml',
      name: 'AI/ML',
      description: 'Machine Learning and AI tools',
      icon: 'Brain',
      color: 'text-purple-400',
      tools: []
    },
    {
      id: 'azure',
      name: 'Azure',
      description: 'Microsoft Azure services',
      icon: 'Cloud',
      color: 'text-blue-400',
      tools: []
    },
    {
      id: 'system',
      name: 'System',
      description: 'System administration tools',
      icon: 'Settings',
      color: 'text-green-400',
      tools: []
    },
    {
      id: 'file',
      name: 'File',
      description: 'File operation tools',
      icon: 'FileText',
      color: 'text-yellow-400',
      tools: []
    },
    {
      id: 'network',
      name: 'Network',
      description: 'Network and connectivity tools',
      icon: 'Network',
      color: 'text-cyan-400',
      tools: []
    },
    {
      id: 'database',
      name: 'Database',
      description: 'Database management tools',
      icon: 'Database',
      color: 'text-orange-400',
      tools: []
    }
  ];

  const tools: Tool[] = [
    {
      id: 'ai-text-gen',
      name: 'Text Generator',
      description: 'Generate human-like text using advanced AI models',
      category: 'ai-ml',
      parameters: [
        { name: 'prompt', type: 'string', required: true, description: 'Text prompt for generation' },
        { name: 'max_length', type: 'number', required: false, description: 'Maximum output length' }
      ],
      examples: ['Generate a story about space exploration'],
      tags: ['text', 'generation', 'ai']
    },
    {
      id: 'ai-image-analyze',
      name: 'Image Analyzer',
      description: 'Analyze and describe images using computer vision',
      category: 'ai-ml',
      parameters: [
        { name: 'image', type: 'file', required: true, description: 'Image file to analyze' },
        { name: 'detail_level', type: 'select', required: false, description: 'Analysis detail level', options: ['basic', 'detailed', 'comprehensive'] }
      ],
      examples: ['Analyze product image for defects'],
      tags: ['image', 'vision', 'analysis']
    },
    {
      id: 'azure-vm-create',
      name: 'Create VM',
      description: 'Create and configure Azure virtual machines',
      category: 'azure',
      parameters: [
        { name: 'name', type: 'string', required: true, description: 'VM name' },
        { name: 'size', type: 'select', required: true, description: 'VM size', options: ['Standard_B1s', 'Standard_B2s', 'Standard_D2s_v3'] },
        { name: 'image', type: 'string', required: true, description: 'OS image' }
      ],
      examples: ['Create Ubuntu server for web hosting'],
      tags: ['azure', 'vm', 'cloud']
    },
    {
      id: 'system-monitor',
      name: 'System Monitor',
      description: 'Monitor system performance and resource usage',
      category: 'system',
      parameters: [
        { name: 'duration', type: 'number', required: false, description: 'Monitoring duration in seconds' },
        { name: 'metrics', type: 'select', required: false, description: 'Metrics to track', options: ['cpu', 'memory', 'disk', 'network', 'all'] }
      ],
      examples: ['Monitor CPU usage for 5 minutes'],
      tags: ['monitoring', 'performance', 'system']
    },
    {
      id: 'file-converter',
      name: 'File Converter',
      description: 'Convert files between different formats',
      category: 'file',
      parameters: [
        { name: 'input_file', type: 'file', required: true, description: 'Input file to convert' },
        { name: 'output_format', type: 'select', required: true, description: 'Target format', options: ['pdf', 'docx', 'txt', 'csv', 'json'] }
      ],
      examples: ['Convert Excel file to CSV format'],
      tags: ['conversion', 'file', 'format']
    },
    {
      id: 'network-scanner',
      name: 'Network Scanner',
      description: 'Scan network for devices and open ports',
      category: 'network',
      parameters: [
        { name: 'target', type: 'string', required: true, description: 'IP range or hostname to scan' },
        { name: 'ports', type: 'string', required: false, description: 'Port range to scan' }
      ],
      examples: ['Scan local network for devices'],
      tags: ['network', 'security', 'scanning']
    }
  ];

  const filteredTools = tools.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tool.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tool.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'all' || tool.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const getIcon = (iconName: string) => {
    const icons = {
      Brain,
      Cloud,
      Settings,
      FileText,
      Network,
      Database,
      Wrench
    };
    return icons[iconName as keyof typeof icons] || Wrench;
  };

  const executeTool = (tool: Tool) => {
    // Simulate tool execution
    console.log(`Executing tool: ${tool.name}`);
    // In real implementation, this would open a parameter form
  };

  return (
    <div className="h-full flex">
      {/* Tool Browser */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center gap-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search tools..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>

          {/* Category Filters */}
          <div className="flex gap-2 overflow-x-auto">
            <Button
              variant={selectedCategory === 'all' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory('all')}
              className="whitespace-nowrap"
            >
              All Tools
            </Button>
            {categories.map((category) => {
              const Icon = getIcon(category.icon);
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className="whitespace-nowrap"
                >
                  <Icon className="h-3 w-3 mr-1" />
                  {category.name}
                </Button>
              );
            })}
          </div>
        </div>

        {/* Tool Grid */}
        <ScrollArea className="flex-1 p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTools.map((tool) => (
              <Card 
                key={tool.id}
                className={`cyber-panel cursor-pointer transition-all hover:cyber-glow ${
                  selectedTool?.id === tool.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedTool(tool)}
              >
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-mono flex items-center gap-2">
                    <Wrench className="h-4 w-4 text-primary" />
                    {tool.name}
                  </CardTitle>
                  <div className="flex gap-1">
                    <Badge variant="outline" className="text-xs">
                      {categories.find(c => c.id === tool.category)?.name}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-3">
                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {tool.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1">
                    {tool.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  
                  <div className="flex gap-1">
                    <Button
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        executeTool(tool);
                      }}
                      className="flex-1 h-7 text-xs"
                    >
                      <Play className="h-3 w-3 mr-1" />
                      Execute
                    </Button>
                    
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 px-2"
                    >
                      <Star className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredTools.length === 0 && (
            <div className="text-center py-12">
              <Wrench className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No tools found matching your criteria</p>
            </div>
          )}
        </ScrollArea>
      </div>

      {/* Tool Details Panel */}
      {selectedTool && (
        <div className="w-80 border-l border-border p-4">
          <ScrollArea className="h-full">
            <div className="space-y-4">
              <div>
                <h3 className="font-mono text-lg neon-text">{selectedTool.name}</h3>
                <p className="text-sm text-muted-foreground">{selectedTool.description}</p>
              </div>

              <div className="space-y-2">
                <h4 className="font-mono text-sm text-primary">Parameters</h4>
                <div className="space-y-2">
                  {selectedTool.parameters.map((param) => (
                    <div key={param.name} className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono">{param.name}</span>
                        {param.required && (
                          <Badge variant="destructive" className="text-xs">Required</Badge>
                        )}
                        <Badge variant="outline" className="text-xs">{param.type}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground pl-2">
                        {param.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-mono text-sm text-primary">Examples</h4>
                <div className="space-y-1">
                  {selectedTool.examples.map((example, index) => (
                    <div key={index} className="text-xs bg-muted/20 p-2 rounded border">
                      {example}
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-mono text-sm text-primary">Tags</h4>
                <div className="flex flex-wrap gap-1">
                  {selectedTool.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <Button onClick={() => executeTool(selectedTool)} className="w-full">
                <Play className="h-4 w-4 mr-2" />
                Execute Tool
              </Button>
            </div>
          </ScrollArea>
        </div>
      )}
    </div>
  );
};

export default ToolBrowser;