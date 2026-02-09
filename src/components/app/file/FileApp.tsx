import { useState } from 'react';
import { ChevronRight, Folder, File, Search, Upload, Download, MoreVertical, Back } from 'lucide-react';

interface FileItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  size?: string;
  modified: string;
  icon?: string;
}

interface BreadcrumbItem {
  name: string;
  path: string;
}

const rootFiles: FileItem[] = [
  {
    id: 'documents',
    name: 'documents',
    type: 'folder',
    modified: 'Feb 8, 2:14 PM',
  },
  {
    id: 'media',
    name: 'media',
    type: 'folder',
    modified: 'Feb 7, 10:30 AM',
  },
  {
    id: 'archive',
    name: 'archive',
    type: 'folder',
    modified: 'Feb 1, 4:22 PM',
  },
  {
    id: 'config.json',
    name: 'config.json',
    type: 'file',
    size: '2.3 KB',
    modified: 'Jan 28, 3:45 PM',
  },
  {
    id: 'readme.md',
    name: 'README.md',
    type: 'file',
    size: '4.1 KB',
    modified: 'Jan 25, 11:20 AM',
  },
];

const documentFiles: FileItem[] = [
  {
    id: 'project-brief.pdf',
    name: 'project-brief.pdf',
    type: 'file',
    size: '1.2 MB',
    modified: 'Feb 8, 1:00 PM',
  },
  {
    id: 'notes.txt',
    name: 'notes.txt',
    type: 'file',
    size: '892 B',
    modified: 'Feb 7, 9:15 AM',
  },
  {
    id: 'presentation.pptx',
    name: 'presentation.pptx',
    type: 'file',
    size: '8.5 MB',
    modified: 'Feb 5, 2:30 PM',
  },
];

const mediaFiles: FileItem[] = [
  {
    id: 'screenshots',
    name: 'screenshots',
    type: 'folder',
    modified: 'Feb 8, 10:00 AM',
  },
  {
    id: 'mockups',
    name: 'mockups',
    type: 'folder',
    modified: 'Feb 6, 3:20 PM',
  },
];

export function FileApp() {
  const [currentPath, setCurrentPath] = useState<string>('root');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null);

  const getFilesForPath = (path: string): FileItem[] => {
    if (path === 'root') return rootFiles;
    if (path === 'documents') return documentFiles;
    if (path === 'media') return mediaFiles;
    return [];
  };

  const getBreadcrumbs = (): BreadcrumbItem[] => {
    if (currentPath === 'root') return [{ name: 'root', path: 'root' }];
    if (currentPath === 'documents') return [
      { name: 'root', path: 'root' },
      { name: 'documents', path: 'documents' },
    ];
    if (currentPath === 'media') return [
      { name: 'root', path: 'root' },
      { name: 'media', path: 'media' },
    ];
    return [{ name: 'root', path: 'root' }];
  };

  const handleDoubleClick = (file: FileItem) => {
    if (file.type === 'folder') {
      setCurrentPath(file.name);
      setSelectedFile(null);
    }
  };

  const handleNavigateBack = () => {
    if (currentPath !== 'root') {
      setCurrentPath('root');
      setSelectedFile(null);
    }
  };

  const currentFiles = getFilesForPath(currentPath);
  const breadcrumbs = getBreadcrumbs();

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Top bar with breadcrumbs and actions */}
      <div className="border-b border-gray-200 px-6 py-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            {currentPath !== 'root' && (
              <button
                onClick={handleNavigateBack}
                className="p-1.5 hover:bg-gray-100 rounded transition-colors"
                title="Back"
              >
                <Back size={18} strokeWidth={1.5} className="text-gray-600" />
              </button>
            )}
            <div className="flex items-center gap-1">
              {breadcrumbs.map((breadcrumb, index) => (
                <div key={breadcrumb.path} className="flex items-center gap-1">
                  {index > 0 && <ChevronRight size={16} strokeWidth={1.5} className="text-gray-400" />}
                  <button
                    onClick={() => setCurrentPath(breadcrumb.path)}
                    className="text-sm text-gray-700 hover:text-gray-900 transition-colors"
                  >
                    {breadcrumb.name}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="p-1.5 hover:bg-gray-100 rounded transition-colors" title="Upload">
              <Upload size={18} strokeWidth={1.5} className="text-gray-600" />
            </button>
            <button className="p-1.5 hover:bg-gray-100 rounded transition-colors" title="Download">
              <Download size={18} strokeWidth={1.5} className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* Search bar */}
        <div className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded hover:border-gray-400 transition-colors max-w-sm">
          <Search size={16} strokeWidth={1.5} className="text-gray-600" />
          <input
            type="text"
            placeholder="Search files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 outline-none text-sm bg-transparent"
          />
        </div>
      </div>

      {/* File list */}
      <div className="flex-1 overflow-y-auto">
        <div className="divide-y divide-gray-200">
          {/* Header row */}
          <div className="px-6 py-3 bg-gray-50 border-b border-gray-200">
            <div className="grid grid-cols-4 gap-4 text-xs font-medium text-gray-600 uppercase tracking-wider">
              <div>Name</div>
              <div>Size</div>
              <div>Modified</div>
              <div></div>
            </div>
          </div>

          {/* File rows */}
          {currentFiles.map((file) => (
            <div
              key={file.id}
              onDoubleClick={() => handleDoubleClick(file)}
              onClick={() => setSelectedFile(file)}
              className={`px-6 py-3 hover:bg-gray-50 transition-colors cursor-pointer border-b border-gray-200 last:border-b-0 ${
                selectedFile?.id === file.id ? 'bg-gray-100' : ''
              }`}
            >
              <div className="grid grid-cols-4 gap-4 items-center">
                <div className="flex items-center gap-2 min-w-0">
                  {file.type === 'folder' ? (
                    <Folder size={16} strokeWidth={1.5} className="text-gray-600 flex-shrink-0" />
                  ) : (
                    <File size={16} strokeWidth={1.5} className="text-gray-600 flex-shrink-0" />
                  )}
                  <span className="text-sm text-gray-900 truncate">{file.name}</span>
                </div>
                <div className="text-sm text-gray-600">{file.size || '—'}</div>
                <div className="text-sm text-gray-600">{file.modified}</div>
                <div className="flex justify-end">
                  <button className="p-1 hover:bg-gray-200 rounded transition-colors opacity-0 hover:opacity-100">
                    <MoreVertical size={16} strokeWidth={1.5} className="text-gray-600" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* File details footer */}
      {selectedFile && (
        <div className="border-t border-gray-200 px-6 py-4 bg-gray-50">
          <div className="grid grid-cols-4 gap-8">
            <div>
              <p className="text-xs text-gray-600 font-medium">Name</p>
              <p className="text-sm text-gray-900 mt-1">{selectedFile.name}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 font-medium">Type</p>
              <p className="text-sm text-gray-900 mt-1 capitalize">{selectedFile.type}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 font-medium">Size</p>
              <p className="text-sm text-gray-900 mt-1">{selectedFile.size || '—'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600 font-medium">Modified</p>
              <p className="text-sm text-gray-900 mt-1">{selectedFile.modified}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
