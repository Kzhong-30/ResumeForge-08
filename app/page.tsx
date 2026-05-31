'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { ResumeData, defaultResumeData, ZoomLevel, TemplateType } from '@/types';
import { useUndoRedo } from '@/hooks/useUndoRedo';
import { useToast } from '@/contexts/ToastContext';
import EditorPanel from '@/components/EditorPanel';
import PreviewPanel from '@/components/PreviewPanel';
import TemplateSelector from '@/components/TemplateSelector';
import ExportButtons from '@/components/ExportButtons';
import ConfirmDialog from '@/components/ConfirmDialog';

const STORAGE_KEY = 'resume-builder-data';

function loadFromStorage(): ResumeData {
  if (typeof window === 'undefined') return defaultResumeData;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (isValidResumeData(parsed)) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to load from localStorage:', e);
  }
  return defaultResumeData;
}

function isValidResumeData(data: unknown): data is ResumeData {
  if (!data || typeof data !== 'object') return false;
  const d = data as Record<string, unknown>;
  
  if (typeof d.personalInfo !== 'object' || d.personalInfo === null) return false;
  if (!Array.isArray(d.workExperiences)) return false;
  if (!Array.isArray(d.projectExperiences)) return false;
  if (!Array.isArray(d.educations)) return false;
  if (!Array.isArray(d.skills)) return false;
  if (typeof d.selfEvaluation !== 'string') return false;
  if (!['classic', 'modern', 'tech'].includes(d.template as string)) return false;
  
  return true;
}

export default function Home() {
  const {
    state: resumeData,
    setState: setResumeData,
    undo,
    redo,
    canUndo,
    canRedo,
    reset: resetData,
  } = useUndoRedo<ResumeData>(defaultResumeData, { maxHistory: 50 });
  
  const [zoomLevel, setZoomLevel] = useState<ZoomLevel>(1);
  const [isInitialized, setIsInitialized] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [printFriendlyOverride, setPrintFriendlyOverride] = useState<TemplateType | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    const loaded = loadFromStorage();
    resetData(loaded);
    setIsInitialized(true);
  }, [resetData]);

  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (isInitialized) {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
      }
      saveTimerRef.current = setTimeout(() => {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(resumeData));
        } catch (e) {
          console.error('Failed to save to localStorage:', e);
        }
      }, 500);
    }

    return () => {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
      }
    };
  }, [resumeData, isInitialized]);

  const handleTemplateChange = useCallback((template: TemplateType) => {
    setResumeData({ ...resumeData, template });
    showToast('模板已切换', 'info');
  }, [resumeData, setResumeData, showToast]);

  const handleImport = useCallback((data: ResumeData) => {
    setResumeData(data);
    showToast('数据导入成功', 'success');
  }, [setResumeData, showToast]);

  const handleClearAll = useCallback(() => {
    setShowClearConfirm(true);
  }, []);

  const confirmClearAll = useCallback(() => {
    resetData(defaultResumeData);
    setShowClearConfirm(false);
    showToast('已清空所有内容', 'info');
  }, [resetData, showToast]);

  const handleUndo = useCallback(() => {
    undo();
    showToast('已撤销', 'info');
  }, [undo, showToast]);

  const handleRedo = useCallback(() => {
    redo();
    showToast('已重做', 'info');
  }, [redo, showToast]);

  const zoomLevels: { value: ZoomLevel; label: string }[] = [
    { value: 0.75, label: '75%' },
    { value: 1, label: '100%' },
    { value: 1.25, label: '125%' },
  ];

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <header className="bg-white shadow-sm border-b border-gray-200 px-2 md:px-6 py-2 md:py-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div className="flex items-center gap-2 md:gap-4">
            <h1 className="text-lg md:text-xl font-bold text-gray-800">简历制作工具</h1>
            <TemplateSelector
              currentTemplate={resumeData.template}
              onChange={handleTemplateChange}
            />
          </div>
          <div className="flex items-center gap-2 md:gap-4 flex-wrap">
            <div className="flex items-center gap-1">
              <button
                onClick={handleUndo}
                disabled={!canUndo}
                className="px-2 py-1 text-xs md:text-sm bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                title="撤销 (Ctrl+Z)"
              >
                ↩ 撤销
              </button>
              <button
                onClick={handleRedo}
                disabled={!canRedo}
                className="px-2 py-1 text-xs md:text-sm bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                title="重做 (Ctrl+Y)"
              >
                ↪ 重做
              </button>
              <button
                onClick={handleClearAll}
                className="px-2 py-1 text-xs md:text-sm bg-gray-100 rounded hover:bg-red-100 hover:text-red-600 transition-all duration-200"
                title="一键清空"
              >
                清空
              </button>
            </div>
            
            <div className="hidden md:block w-px h-6 bg-gray-300" />
            
            <div className="flex items-center gap-2">
              <span className="text-xs md:text-sm text-gray-600">缩放：</span>
              <div className="flex gap-1">
                {zoomLevels.map((level) => (
                  <button
                    key={level.value}
                    onClick={() => setZoomLevel(level.value)}
                    className={`px-2 md:px-3 py-1 text-xs md:text-sm rounded transition-all duration-200 ${
                      zoomLevel === level.value
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {level.label}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="hidden md:block text-sm text-gray-500">
              A4 纸比例
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 overflow-hidden flex flex-col md:flex-row">
        <div className="w-full md:w-[450px] border-b md:border-b-0 md:border-r border-gray-200 bg-white overflow-hidden flex flex-col transition-all duration-300 mobile-scroll">
          <EditorPanel data={resumeData} onChange={setResumeData} />
        </div>

        <div className="flex-1 bg-gray-200 overflow-hidden transition-all duration-300">
          <PreviewPanel 
            data={resumeData} 
            zoomLevel={zoomLevel} 
            forceTemplate={printFriendlyOverride ?? undefined}
          />
        </div>
      </main>

      <footer className="bg-white shadow-inner border-t border-gray-200 px-2 md:px-6 py-2 md:py-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div className="text-xs md:text-sm text-gray-500">
            提示：右侧为实时预览，编辑内容将即时更新
          </div>
          <ExportButtons 
            data={resumeData} 
            onImport={handleImport} 
            zoomLevel={zoomLevel} 
            onZoomChange={setZoomLevel}
            onPrintFriendlyStart={() => setPrintFriendlyOverride('modern')}
            onPrintFriendlyEnd={() => setPrintFriendlyOverride(null)}
          />
        </div>
      </footer>

      <ConfirmDialog
        isOpen={showClearConfirm}
        title="确认清空"
        message="确定要清空所有内容吗？此操作不可恢复。"
        onConfirm={confirmClearAll}
        onCancel={() => setShowClearConfirm(false)}
        confirmText="确认清空"
        confirmVariant="danger"
      />
    </div>
  );
}
