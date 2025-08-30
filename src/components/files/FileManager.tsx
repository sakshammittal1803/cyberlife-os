import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Folder,
  File,
  Search,
  Upload,
  Download,
  Copy,
  Trash2,
  Edit,
  Eye,
  FolderPlus,
  FileText,
  Image,
  Archive,
  Code,
  Music,
  Video
} from 'lucide-react';

interface FileItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  size?: number;
  modified: Date;
  extension?: string;
  path: string;
}

const FileManager = () => {
  const [currentPath, setCurrentPath] = useState('/home/cyberlife');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);

  const files: FileItem[] = [
    {
      id: '1',
      name: 'agents',
      type: 'folder',
      modified: new Date('2024-01-15T10:30:00'),
      path: '/home/cyberlife/agents'
    },
    {
      id: '2',
      name: 'tools',
      type: 'folder',
      modified: new Date('2024-01-15T09:15:00'),
      path: '/home/cyberlife/tools'
    },
    {
      id: '3',
      name: 'config.json',
      type: 'file',
      size: 2048,
      modified: new Date('2024-01-15T08:45:00'),
      extension: 'json',
      path: '/home/cyberlife/config.json'
    },
    {
      id: '4',
      name: 'system.log',
      type: 'file',
      size: 15678,
      modified: new Date('2024-01-15T10:25:00'),
      extension: 'log',
      path: '/home/cyberlife/system.log'
    },
    {
      id: '5',
      name: 'reports',
      type: 'folder',
      modified: new Date('2024-01-14T16:20:00'),
      path: '/home/cyberlife/reports'
    },
    {
      id: '6',
      name: 'neural_model.py',
      type: 'file',
      size: 8945,
      modified: new Date('2024-01-15T07:30:00'),
      extension: 'py',
      path: '/home/cyberlife/neural_model.py'
    },
    {
      id: '7',
      name: 'backup.tar.gz',
      type: 'file',
      size: 1048576,
      modified: new Date('2024-01-13T22:00:00'),
      extension: 'tar.gz',
      path: '/home/cyberlife/backup.tar.gz'
    },
    {
      id: '8',
      name: 'readme.md',
      type: 'file',
      size: 3421,
      modified: new Date('2024-01-12T14:15:00'),
      extension: 'md',
      path: '/home/cyberlife/readme.md'
    }
  ];

  const getFileIcon = (item: FileItem) => {
    if (item.type === 'folder') {
      return <Folder className="h-4 w-4 text-blue-400" />;
    }

    const ext = item.extension?.toLowerCase();
    switch (ext) {
      case 'json':
      case 'xml':
      case 'yaml':
      case 'yml':
        return <Code className="h-4 w-4 text-yellow-400" />;
      case 'py':
      case 'js':
      case 'ts':
      case 'jsx':
      case 'tsx':
        return <Code className="h-4 w-4 text-green-400" />;
      case 'md':
      case 'txt':
      case 'log':
        return <FileText className="h-4 w-4 text-gray-400" />;
      case 'png':
      case 'jpg':
      case 'jpeg':
      case 'gif':
      case 'svg':
        return <Image className="h-4 w-4 text-purple-400" />;
      case 'zip':
      case 'tar':
      case 'gz':
      case 'tar.gz':
        return <Archive className="h-4 w-4 text-orange-400" />;
      case 'mp3':
      case 'wav':
      case 'flac':
        return <Music className="h-4 w-4 text-pink-400" />;
      case 'mp4':
      case 'avi':
      case 'mkv':
        return <Video className="h-4 w-4 text-red-400" />;
      default:
        return <File className="h-4 w-4 text-gray-400" />;
    }
  };

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return '';
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const toggleSelection = (itemId: string) => {
    setSelectedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleDoubleClick = (item: FileItem) => {
    if (item.type === 'folder') {
      setCurrentPath(item.path);
    } else {
      // Open file preview or editor
      console.log(`Opening file: ${item.name}`);
    }
  };

  const filteredFiles = files.filter(file =>
    file.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pathParts = currentPath.split('/').filter(Boolean);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border bg-muted/20">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-3">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => setCurrentPath('/')}
            className="h-6 px-2 text-xs"
          >
            /
          </Button>
          {pathParts.map((part, index) => (
            <div key={index} className="flex items-center gap-2">
              <span className="text-muted-foreground">/</span>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setCurrentPath('/' + pathParts.slice(0, index + 1).join('/'))}
                className="h-6 px-2 text-xs"
              >
                {part}
              </Button>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search files..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <Button variant="outline" size="sm">
            <Upload className="h-4 w-4 mr-2" />
            Upload
          </Button>
          
          <Button variant="outline" size="sm">
            <FolderPlus className="h-4 w-4 mr-2" />
            New Folder
          </Button>
        </div>
      </div>

      {/* File List */}
      <ScrollArea className="flex-1">
        <div className="p-4">
          {/* Action Bar */}
          {selectedItems.length > 0 && (
            <div className="flex items-center gap-2 mb-4 p-2 bg-muted/20 rounded border">
              <span className="text-sm text-muted-foreground">
                {selectedItems.length} item(s) selected
              </span>
              <div className="flex gap-1 ml-auto">
                <Button variant="ghost" size="sm" className="h-7 px-2">
                  <Copy className="h-3 w-3" />
                </Button>
                <Button variant="ghost" size="sm" className="h-7 px-2">
                  <Download className="h-3 w-3" />
                </Button>
                <Button variant="ghost" size="sm" className="h-7 px-2 text-destructive">
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
          )}

          {/* File Grid */}
          <div className="grid grid-cols-1 gap-1">
            {filteredFiles.map((item) => (
              <div
                key={item.id}
                className={`cyber-panel p-3 cursor-pointer transition-all hover:cyber-glow ${
                  selectedItems.includes(item.id) ? 'ring-2 ring-primary bg-primary/10' : ''
                }`}
                onClick={() => toggleSelection(item.id)}
                onDoubleClick={() => handleDoubleClick(item)}
              >
                <div className="flex items-center gap-3">
                  {getFileIcon(item)}
                  
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-mono truncate">{item.name}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{item.modified.toLocaleDateString()}</span>
                      <span>{item.modified.toLocaleTimeString()}</span>
                      {item.size && <span>{formatFileSize(item.size)}</span>}
                    </div>
                  </div>
                  
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <Eye className="h-3 w-3" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <Edit className="h-3 w-3" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                      <Download className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredFiles.length === 0 && (
            <div className="text-center py-12">
              <Folder className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">
                {searchTerm ? 'No files found matching your search' : 'This folder is empty'}
              </p>
            </div>
          )}
        </div>
      </ScrollArea>

      {/* Status Bar */}
      <div className="p-2 border-t border-border bg-muted/10 text-xs text-muted-foreground">
        <div className="flex justify-between">
          <span>{filteredFiles.length} items</span>
          <span>{formatFileSize(filteredFiles.reduce((sum, file) => sum + (file.size || 0), 0))} total</span>
        </div>
      </div>
    </div>
  );
};

export default FileManager;