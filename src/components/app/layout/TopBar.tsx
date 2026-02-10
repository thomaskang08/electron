interface TopBarProps {
  title?: string;
}

export function TopBar({ title = 'laura.ai' }: TopBarProps) {
  return (
    <div className="h-12 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div className="flex items-center gap-8">
        {title && (
          <div className="text-sm font-light text-gray-400">{title}</div>
        )}
      </div>

      <div className="flex items-center gap-6 text-xs text-gray-400 font-light">
        <span>●</span>
        <span>trent.1766 @ laura.ai</span>
        <span>Jan/30/2030</span>
      </div>
    </div>
  );
}
