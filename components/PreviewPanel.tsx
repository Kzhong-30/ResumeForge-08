'use client';

import { ResumeData, ZoomLevel, TemplateType } from '@/types';
import ClassicTemplate from './templates/ClassicTemplate';
import ModernTemplate from './templates/ModernTemplate';
import TechTemplate from './templates/TechTemplate';
import { useState, useEffect, useRef, useCallback, useMemo } from 'react';

interface PreviewPanelProps {
  data: ResumeData;
  zoomLevel: ZoomLevel;
  onPageCountChange?: (count: number) => void;
  forceTemplate?: TemplateType;
}

function renderTemplateByType(template: TemplateType, data: ResumeData) {
  switch (template) {
    case 'classic':
      return <ClassicTemplate data={data} />;
    case 'modern':
      return <ModernTemplate data={data} />;
    case 'tech':
      return <TechTemplate data={data} />;
    default:
      return <ClassicTemplate data={data} />;
  }
}

const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;
const SCALE = 2.8;
const ACTUAL_WIDTH = A4_WIDTH_MM * SCALE;
const ACTUAL_HEIGHT = A4_HEIGHT_MM * SCALE;
const BLOCK_SELECTORS = ['p', 'div', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'section', 'article'];

interface PageBreakInfo {
  elementTop: number;
  pageBoundary: number;
  offsetNeeded: number;
}

export default function PreviewPanel({ data, zoomLevel, onPageCountChange, forceTemplate }: PreviewPanelProps) {
  const [pageCount, setPageCount] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const measureRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [pageBreaks, setPageBreaks] = useState<PageBreakInfo[]>([]);
  
  const effectiveTemplate = forceTemplate || data.template;
  const totalOffset = useMemo(() => 
    pageBreaks.reduce((sum, pb) => sum + pb.offsetNeeded, 0), 
    [pageBreaks]
  );

  const calculatePageBreaks = useCallback(() => {
    if (!measureRef.current) return;
    
    const container = measureRef.current;
    const elements = container.querySelectorAll(BLOCK_SELECTORS.join(','));
    const breaks: PageBreakInfo[] = [];
    let cumulativeOffset = 0;
    
    elements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      const top = rect.top - containerRect.top + cumulativeOffset;
      const bottom = rect.bottom - containerRect.top + cumulativeOffset;
      const height = bottom - top;
      
      const pageIndex = Math.floor(top / ACTUAL_HEIGHT);
      const nextPageBoundary = (pageIndex + 1) * ACTUAL_HEIGHT;
      
      if (bottom > nextPageBoundary && top < nextPageBoundary && height < ACTUAL_HEIGHT * 0.5) {
        const offset = nextPageBoundary - top;
        if (offset > 0 && offset < ACTUAL_HEIGHT * 0.3) {
          breaks.push({
            elementTop: top,
            pageBoundary: nextPageBoundary,
            offsetNeeded: offset,
          });
          cumulativeOffset += offset;
        }
      }
    });
    
    setPageBreaks(breaks);
    
    const scrollHeight = container.scrollHeight + cumulativeOffset;
    const calculatedPageCount = Math.max(1, Math.ceil(scrollHeight / ACTUAL_HEIGHT));
    setPageCount(calculatedPageCount);
    
    if (onPageCountChange) {
      onPageCountChange(calculatedPageCount);
    }
  }, [onPageCountChange]);

  useEffect(() => {
    const timer = setTimeout(calculatePageBreaks, 100);
    return () => clearTimeout(timer);
  }, [data, calculatePageBreaks, effectiveTemplate]);

  useEffect(() => {
    if (currentPage > pageCount) {
      setCurrentPage(1);
    }
  }, [pageCount, currentPage]);

  const goToPage = useCallback((page: number) => {
    if (page >= 1 && page <= pageCount) {
      setCurrentPage(page);
      if (containerRef.current) {
        containerRef.current.scrollTo({
          top: (page - 1) * ACTUAL_HEIGHT,
          behavior: 'smooth',
        });
      }
    }
  }, [pageCount]);

  const handleScroll = useCallback(() => {
    if (containerRef.current) {
      const scrollTop = containerRef.current.scrollTop;
      const newPage = Math.floor(scrollTop / ACTUAL_HEIGHT) + 1;
      if (newPage !== currentPage && newPage >= 1 && newPage <= pageCount) {
        setCurrentPage(newPage);
      }
    }
  }, [currentPage, pageCount]);

  const renderPages = () => {
    const pages = [];
    for (let i = 0; i < pageCount; i++) {
      const pageNum = i + 1;
      
      let offsetForThisPage = 0;
      for (const pb of pageBreaks) {
        if (pb.elementTop < pageNum * ACTUAL_HEIGHT) {
          offsetForThisPage += pb.offsetNeeded;
        }
      }
      
      pages.push(
        <div
          key={i}
          className="relative"
          style={{
            width: `${ACTUAL_WIDTH}px`,
            height: `${ACTUAL_HEIGHT}px`,
            overflow: 'hidden',
            pageBreakInside: 'avoid',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              transform: `translateY(-${i * ACTUAL_HEIGHT - offsetForThisPage}px)`,
            }}
          >
            {renderTemplateByType(effectiveTemplate, data)}
          </div>
          
          <div
            className="absolute bottom-2 left-0 right-0 text-center pointer-events-none select-none"
            style={{
              fontSize: '10px',
              color: 'rgba(100, 100, 100, 0.5)',
              zIndex: 10,
            }}
          >
            - 第 {pageNum} 页 / 共 {pageCount} 页 -
          </div>
          
          {effectiveTemplate === 'tech' ? (
            <div
              className="absolute bottom-6 right-6 pointer-events-none select-none"
              style={{
                fontSize: '12px',
                color: 'rgba(34, 197, 94, 0.2)',
                fontWeight: 'bold',
                transform: 'rotate(-30deg)',
                zIndex: 5,
              }}
            >
              {pageNum}/{pageCount}
            </div>
          ) : (
            <div
              className="absolute bottom-6 right-6 pointer-events-none select-none"
              style={{
                fontSize: '12px',
                color: 'rgba(59, 130, 246, 0.15)',
                fontWeight: 'bold',
                transform: 'rotate(-30deg)',
                zIndex: 5,
              }}
            >
              {pageNum}/{pageCount}
            </div>
          )}
        </div>
      );
    }
    return pages;
  };

  return (
    <div className="flex flex-col items-center h-full p-4 overflow-hidden">
      <div className="mb-3 flex items-center gap-4 flex-shrink-0">
        <span className="text-sm text-gray-600">
          共 {pageCount} 页
        </span>
        {pageCount > 1 && (
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-2 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              上一页
            </button>
            <span className="text-sm font-medium">
              第 {currentPage} 页
            </span>
            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === pageCount}
              className="px-2 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              下一页
            </button>
            <div className="flex gap-1 ml-2 flex-wrap max-w-[200px] overflow-x-auto">
              {Array.from({ length: pageCount }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => goToPage(page)}
                  className={`w-6 h-6 text-xs rounded transition-all duration-200 flex-shrink-0 ${
                    currentPage === page
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div
        ref={containerRef}
        className="shadow-2xl transition-transform duration-300 relative overflow-auto bg-gray-200"
        style={{
          maxHeight: `calc(100vh - 220px)`,
          width: `${ACTUAL_WIDTH * zoomLevel + 24}px`,
        }}
        onScroll={handleScroll}
      >
        <div
          id="resume-preview"
          style={{
            transform: `scale(${zoomLevel})`,
            transformOrigin: 'top left',
            width: `${ACTUAL_WIDTH}px`,
          }}
        >
          {renderPages()}
        </div>
      </div>

      <div
        ref={measureRef}
        style={{
          position: 'absolute',
          left: '-9999px',
          top: 0,
          width: `${ACTUAL_WIDTH}px`,
          visibility: 'hidden',
          pointerEvents: 'none',
        }}
      >
        {renderTemplateByType(effectiveTemplate, data)}
      </div>
    </div>
  );
}
