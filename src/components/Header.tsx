import React from 'react';
import { Layers, FolderDown, RotateCcw } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  hasFiles: boolean;
  onReset: () => void;
  completedCount: number;
  onDownloadAllZip: () => void;
}

const FEATURE_LABELS: Record<string, string> = {
  compress: 'Compress IMAGE',
  resize: 'Resize IMAGE',
  upscale: 'Upscale PHOTO',
  transparent: 'Make Transparent',
  convert: 'Convert to JPG / WebP',
  crop: 'Crop IMAGE',
  editor: 'Photo Editor',
  watermark: 'Watermark',
};

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  hasFiles,
  onReset,
  completedCount,
  onDownloadAllZip,
}) => {
  const selectedFeatureName = FEATURE_LABELS[activeTab] || 'Compress IMAGE';

  return (
    <header className="sticky top-0 z-40 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        {/* Zone 1 (Left): Selected Feature Name */}
        <div className="flex items-center min-w-0">
          <span className="text-xs sm:text-sm font-semibold text-neutral-700 dark:text-neutral-200 truncate">
            {selectedFeatureName}
          </span>
        </div>

        {/* Zone 2 (Center): Brand Wordmark */}
        <div className="flex items-center justify-center shrink-0">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setActiveTab('compress');
            }}
            className="flex items-center gap-3 group whitespace-nowrap shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-red-600 flex items-center justify-center text-white shadow-xs group-hover:bg-red-700 transition-colors">
              <Layers className="w-5 h-5 stroke-[2.5]" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-red-600 group-hover:text-red-700 transition-colors font-sans">
              Imazon
            </span>
          </a>
        </div>

        {/* Zone 3 (Right): Primary Actions */}
        <div className="flex items-center justify-end gap-2 shrink-0 min-w-0">
          {hasFiles && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-300 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 rounded-lg transition-colors whitespace-nowrap shrink-0"
              title="Clear all images"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Clear</span>
            </button>
          )}

          {completedCount > 1 && (
            <button
              type="button"
              onClick={onDownloadAllZip}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-neutral-900 dark:bg-rose-600 hover:bg-neutral-800 dark:hover:bg-rose-500 rounded-lg shadow-xs transition-all whitespace-nowrap shrink-0"
            >
              <FolderDown className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download ZIP ({completedCount})</span>
              <span className="sm:hidden">ZIP ({completedCount})</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
