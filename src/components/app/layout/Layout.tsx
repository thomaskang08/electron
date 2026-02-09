import { useState } from 'react';
import { Mail, MessageSquare, FileText, Settings } from 'lucide-react';
import { TopBar } from './TopBar';
import { Sidebar, SidebarItem } from './Sidebar';
import { EmailApp } from '../email';
import { ChatApp } from '../chat';
import { FileApp } from '../file';

const sidebarItems: SidebarItem[] = [
  {
    id: 'email',
    label: 'Email',
    icon: <Mail size={24} strokeWidth={1.5} />,
  },
  {
    id: 'chat',
    label: 'Chat',
    icon: <MessageSquare size={24} strokeWidth={1.5} />,
  },
  {
    id: 'files',
    label: 'Files',
    icon: <FileText size={24} strokeWidth={1.5} />,
  },
  {
    id: 'control',
    label: 'Control Center',
    icon: <Settings size={24} strokeWidth={1.5} />,
  },
];

export function Layout() {
  const [activeItem, setActiveItem] = useState<string | null>('control');

  const handleItemClick = (itemId: string) => {
    setActiveItem(itemId);
  };

  const itemsWithActive = sidebarItems.map((item) => ({
    ...item,
    active: item.id === activeItem,
  }));

  return (
    <div className="h-screen w-screen flex flex-col bg-white overflow-hidden">
      <TopBar title="laura.ai" />
      <div className="flex flex-1 overflow-hidden">
        {sidebarItems.length > 0 && (
          <Sidebar items={itemsWithActive} onItemClick={handleItemClick} />
        )}
        <div className="flex-1 overflow-auto bg-white">
          {activeItem === 'email' && <EmailApp />}
          {activeItem === 'chat' && <ChatApp />}
          {activeItem === 'files' && <FileApp />}
          {activeItem === 'control' && 'control center app'}
        </div>
      </div>
    </div>
  );
}
