import { ReactNode } from 'react';
import { Settings } from 'lucide-react';

export interface SidebarItem {
  id: string;
  label: string;
  icon?: ReactNode;
  onClick?: () => void;
  active?: boolean;
}

interface SidebarProps {
  items: SidebarItem[];
  onItemClick?: (itemId: string) => void;
}

export function Sidebar({ items, onItemClick }: SidebarProps) {
  return (
    <div className="w-12 bg-white border-r border-gray-200 flex flex-col items-center py-6 gap-3 h-full">
      {/* Application icons */}
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onItemClick?.(item.id)}
          className={`w-12 h-12 flex items-center justify-center rounded text-xl transition-all hover:bg-gray-200 ${
            item.active ? 'bg-gray-200' : ''
          }`}
          title={item.label}
        >
          {item.icon}
        </button>
      ))}

      <div className="flex-1" />

      {/* Settings icon at bottom */}
      <button
        className="w-12 h-12 flex items-center justify-center rounded transition-all text-gray-600 hover:bg-gray-200"
        title="Settings"
      >
        <Settings size={24} strokeWidth={1.5} />
      </button>
    </div>
  );
}
