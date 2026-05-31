'use client';

import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { ResumeData, ZoomLevel, TemplateType } from '@/types';
import { isValidResumeData } from '@/utils/validation';
import { useToast } from '@/contexts/ToastContext';
import { useRef, ChangeEvent, useState, useCallback } from 'react';
import ConfirmDialog from './ConfirmDialog';

interface ExportButtonsProps {
  data: ResumeData;
  onImport: (data: ResumeData) => void;
  zoomLevel: ZoomLevel;
  onZoomChange?: (zoom: ZoomLevel) => void;
  onPrintFriendlyStart?: () => void;
  onPrintFriendlyEnd?: () => void;
}

const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;

export default function ExportButtons({ data, onImport, zoomLevel, onZoomChange, onPrintFriendlyStart, onPrintFriendlyEnd }: ExportButtonsProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);
  const [showImportConfirm, setShowImportConfirm] = useState(false);
  const [pendingImportData, setPendingImportData] = useState<ResumeData | null>(null);
  const [showPrintModeConfirm, setShowPrintModeConfirm] = useState(false);
  const { showToast } = useToast();

  const createPrintFriendlyData = useCallback((originalData: ResumeData): ResumeData => {
    if (originalData.template !== 'tech') return originalData;
    
    return {
      ...originalData,
      template: 'modern',
    };
  }, []);

  const getBackgroundForTemplate = useCallback((template: TemplateType, isPrintFriendly: boolean): string => {
    if (template === 'tech' && !isPrintFriendly) {
      return '#1f2937';
    }
    return '#ffffff';
  }, []);

  const renderTemplateToString = useCallback((template: TemplateType, renderData: ResumeData, pageCount: number): HTMLElement => {
    const container = document.createElement('div');
    container.style.width = `${A4_WIDTH_MM * 2.8}px`;
    container.style.position = 'relative';

    for (let i = 0; i < pageCount; i++) {
      const pageWrapper = document.createElement('div');
      pageWrapper.style.width = `${A4_WIDTH_MM * 2.8}px`;
      pageWrapper.style.height = `${A4_HEIGHT_MM * 2.8}px`;
      pageWrapper.style.position = 'relative';
      pageWrapper.style.overflow = 'hidden';
      pageWrapper.style.pageBreakInside = 'avoid';
      pageWrapper.style.backgroundColor = getBackgroundForTemplate(renderData.template, renderData.template !== 'tech');
      
      const contentDiv = document.createElement('div');
      contentDiv.style.position = 'absolute';
      contentDiv.style.top = '0';
      contentDiv.style.left = '0';
      contentDiv.style.right = '0';
      contentDiv.style.bottom = '0';
      contentDiv.style.transform = `translateY(-${i * A4_HEIGHT_MM * 2.8}px)`;

      const hiddenContainer = document.createElement('div');
      hiddenContainer.style.position = 'absolute';
      hiddenContainer.style.left = '-9999px';
      hiddenContainer.style.top = '0';
      hiddenContainer.style.width = `${A4_WIDTH_MM * 2.8}px`;
      hiddenContainer.style.visibility = 'hidden';
      
      const originalPreview = document.getElementById('resume-preview');
      if (originalPreview) {
        hiddenContainer.innerHTML = originalPreview.innerHTML;
        const pages = hiddenContainer.querySelectorAll('[class*="relative"]');
        if (pages.length > i) {
          contentDiv.innerHTML = pages[i].innerHTML;
        }
      }
      
      pageWrapper.appendChild(contentDiv);

      const pageIndicator = document.createElement('div');
      pageIndicator.style.position = 'absolute';
      pageIndicator.style.bottom = '8px';
      pageIndicator.style.left = '0';
      pageIndicator.style.right = '0';
      pageIndicator.style.textAlign = 'center';
      pageIndicator.style.fontSize = '10px';
      pageIndicator.style.color = 'rgba(100, 100, 100, 0.5)';
      pageIndicator.textContent = `- 第 ${i + 1} 页 / 共 ${pageCount} 页 -`;
      pageWrapper.appendChild(pageIndicator);

      container.appendChild(pageWrapper);
    }

    return container;
  }, [getBackgroundForTemplate]);

  const exportToPDF = useCallback(async (printFriendly: boolean = false) => {
    setShowPrintModeConfirm(false);
    setIsExporting(true);
    setExportProgress(0);

    try {
      if (printFriendly && onPrintFriendlyStart) {
        onPrintFriendlyStart();
        setExportProgress(5);
        await new Promise(resolve => setTimeout(resolve, 200));
      }

      const previewElement = document.getElementById('resume-preview');
      if (!previewElement) {
        showToast('无法找到预览区域', 'error');
        setIsExporting(false);
        if (onPrintFriendlyEnd) onPrintFriendlyEnd();
        return;
      }

      const renderData = data;
      
      const pageElements = previewElement.querySelectorAll('[style*="pageBreakInside: avoid"]') ||
                          previewElement.querySelectorAll('[style*="pageBreakInside:avoid"]') ||
                          [];
      let pageCount = pageElements.length;
      
      if (pageCount === 0) {
        const measureContainer = document.createElement('div');
        measureContainer.style.position = 'absolute';
        measureContainer.style.left = '-9999px';
        measureContainer.style.top = '0';
        measureContainer.style.width = `${A4_WIDTH_MM * 2.8}px`;
        measureContainer.style.visibility = 'hidden';
        measureContainer.innerHTML = previewElement.innerHTML;
        document.body.appendChild(measureContainer);
        
        const pages = measureContainer.querySelectorAll('[style*="pageBreakInside"]');
        pageCount = Math.max(1, pages.length || 1);
        
        document.body.removeChild(measureContainer);
      }

      if (pageCount === 0) {
        pageCount = 1;
      }

      setExportProgress(10);
      await new Promise(resolve => setTimeout(resolve, 50));

      const clonedContainer = document.createElement('div');
      clonedContainer.style.position = 'absolute';
      clonedContainer.style.left = '-9999px';
      clonedContainer.style.top = '0';
      clonedContainer.style.width = `${A4_WIDTH_MM * 2.8}px`;
      clonedContainer.style.backgroundColor = getBackgroundForTemplate(renderData.template, printFriendly);
      
      const originalPreview = document.getElementById('resume-preview');
      if (originalPreview) {
        const clonedContent = originalPreview.cloneNode(true) as HTMLElement;
        clonedContent.style.transform = 'none';
        clonedContent.style.transformOrigin = 'top left';
        clonedContent.style.width = `${A4_WIDTH_MM * 2.8}px`;
        clonedContainer.appendChild(clonedContent);
      }
      
      document.body.appendChild(clonedContainer);

      setExportProgress(25);
      await new Promise(resolve => setTimeout(resolve, 50));

      try {
        const canvas = await html2canvas(clonedContainer.firstChild as HTMLElement, {
          scale: 2,
          useCORS: true,
          logging: false,
          backgroundColor: getBackgroundForTemplate(renderData.template, printFriendly),
          width: A4_WIDTH_MM * 2.8,
          windowWidth: A4_WIDTH_MM * 2.8,
          onclone: () => {
            setExportProgress(50);
          },
        });

        setExportProgress(65);

        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF({
          orientation: 'portrait',
          unit: 'mm',
          format: 'a4',
        });

        const imgWidth = A4_WIDTH_MM;
        const pageHeight = A4_HEIGHT_MM;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        let heightLeft = imgHeight;
        let position = 0;
        let pageNum = 1;
        const totalPages = Math.ceil(imgHeight / pageHeight);

        setExportProgress(75);

        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;

        while (heightLeft >= 0) {
          position = heightLeft - imgHeight;
          pdf.addPage();
          pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
          heightLeft -= pageHeight;
          pageNum++;
          const progress = 75 + Math.floor((pageNum / totalPages) * 20);
          setExportProgress(Math.min(progress, 95));
        }

        setExportProgress(95);

        const printModeText = printFriendly ? '打印版_' : '';
        const fileName = data.personalInfo.name ? `${printModeText}${data.personalInfo.name}_简历.pdf` : `${printModeText}简历.pdf`;
        pdf.save(fileName);

        setExportProgress(100);
        showToast('PDF导出成功', 'success');
      } finally {
        document.body.removeChild(clonedContainer);
      }

      setTimeout(() => {
        setIsExporting(false);
        setExportProgress(0);
        if (printFriendly && onPrintFriendlyEnd) {
          onPrintFriendlyEnd();
        }
      }, 500);

    } catch (error) {
      console.error('PDF导出失败:', error);
      showToast('PDF导出失败，请重试', 'error');
      setIsExporting(false);
      setExportProgress(0);
      if (printFriendly && onPrintFriendlyEnd) {
        onPrintFriendlyEnd();
      }
    }
  }, [data, showToast, createPrintFriendlyData, getBackgroundForTemplate, onPrintFriendlyStart, onPrintFriendlyEnd]);

  const handleExportClick = useCallback(() => {
    if (data.template === 'tech') {
      setShowPrintModeConfirm(true);
    } else {
      exportToPDF(false);
    }
  }, [data.template, exportToPDF]);

  const exportToJSON = useCallback(() => {
    try {
      const jsonStr = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const fileName = data.personalInfo.name ? `${data.personalInfo.name}_简历数据.json` : '简历数据.json';
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('JSON导出成功', 'success');
    } catch (error) {
      console.error('JSON导出失败:', error);
      showToast('JSON导出失败，请重试', 'error');
    }
  }, [data, showToast]);

  const handleImportClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileSelect = useCallback((e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const importedData = JSON.parse(event.target?.result as string);
        
        if (!isValidResumeData(importedData)) {
          showToast('导入失败：数据格式不正确', 'error');
          return;
        }
        
        setPendingImportData(importedData);
        setShowImportConfirm(true);
      } catch (error) {
        console.error('JSON解析失败:', error);
        showToast('文件格式错误，请选择有效的JSON文件', 'error');
      }
    };
    reader.readAsText(file);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [showToast]);

  const confirmImport = useCallback(() => {
    if (pendingImportData) {
      onImport(pendingImportData);
      setPendingImportData(null);
    }
    setShowImportConfirm(false);
  }, [pendingImportData, onImport]);

  const cancelImport = useCallback(() => {
    setPendingImportData(null);
    setShowImportConfirm(false);
  }, []);

  return (
    <div className="flex items-center gap-3 flex-wrap">
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileSelect}
        className="hidden"
        id="json-import-input"
      />
      <button
        onClick={handleImportClick}
        className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-all duration-200 text-sm"
      >
        导入 JSON
      </button>
      <button
        onClick={exportToJSON}
        className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-all duration-200 text-sm"
      >
        导出 JSON
      </button>
      <button
        onClick={handleExportClick}
        disabled={isExporting}
        className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-200 text-sm disabled:opacity-50 disabled:cursor-not-allowed min-w-[100px]"
      >
        {isExporting ? (
          <span className="flex items-center gap-2">
            <span className="animate-spin">◌</span>
            {exportProgress}%
          </span>
        ) : (
          '导出 PDF'
        )}
      </button>

      <ConfirmDialog
        isOpen={showImportConfirm}
        title="确认导入"
        message={
          <div>
            <p>导入将覆盖当前所有内容，确定要继续吗？</p>
            {pendingImportData && (
              <p className="mt-2 text-xs text-gray-500">
                数据预览：{pendingImportData.personalInfo.name || '未命名'} - {pendingImportData.personalInfo.position || '未填写'}
              </p>
            )}
          </div>
        }
        onConfirm={confirmImport}
        onCancel={cancelImport}
        confirmText="确认导入"
        confirmVariant="default"
      />

      <ConfirmDialog
        isOpen={showPrintModeConfirm}
        title="导出选项"
        message={
          <div className="space-y-3">
            <p>检测到您使用的是技术风格（深色）模板：</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => exportToPDF(false)}
                className="p-3 border-2 border-gray-300 rounded-lg hover:border-blue-500 transition-all text-left"
              >
                <div className="font-medium">深色背景导出</div>
                <div className="text-xs text-gray-500 mt-1">保持深色模板风格</div>
              </button>
              <button
                onClick={() => exportToPDF(true)}
                className="p-3 border-2 border-blue-500 bg-blue-50 rounded-lg hover:border-blue-600 transition-all text-left"
              >
                <div className="font-medium text-blue-700">打印友好模式</div>
                <div className="text-xs text-gray-500 mt-1">浅色背景，更适合打印</div>
              </button>
            </div>
          </div>
        }
        onConfirm={() => {}}
        onCancel={() => setShowPrintModeConfirm(false)}
        confirmVariant="default"
        hideButtons
      />
    </div>
  );
}
