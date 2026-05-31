'use client';

import { useRef, useEffect, useState, useCallback } from 'react';

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
  className?: string;
}

export default function RichTextEditor({
  value,
  onChange,
  placeholder = '在此输入内容...',
  className = '',
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [showPlaceholder, setShowPlaceholder] = useState(!value || value === '<br>');

  useEffect(() => {
    if (editorRef.current) {
      const currentContent = editorRef.current.innerHTML;
      if (currentContent !== value) {
        editorRef.current.innerHTML = value || '';
      }
      setShowPlaceholder(!value || value === '' || value === '<br>');
    }
  }, [value]);

  const updateToolbarState = useCallback(() => {
    setIsBold(document.queryCommandState('bold'));
    setIsItalic(document.queryCommandState('italic'));
    setIsUnderline(document.queryCommandState('underline'));
  }, []);

  const execCommand = useCallback((command: string, value?: string) => {
    document.execCommand(command, false, value);
    updateToolbarState();
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
    editorRef.current?.focus();
  }, [onChange, updateToolbarState]);

  const handleInput = useCallback(() => {
    if (editorRef.current) {
      const content = editorRef.current.innerHTML;
      setShowPlaceholder(!content || content === '' || content === '<br>');
      onChange(content);
    }
  }, [onChange]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey)) {
      switch (e.key.toLowerCase()) {
        case 'b':
          e.preventDefault();
          execCommand('bold');
          break;
        case 'i':
          e.preventDefault();
          execCommand('italic');
          break;
        case 'u':
          e.preventDefault();
          execCommand('underline');
          break;
        case 'z':
          e.preventDefault();
          break;
        case 'y':
          e.preventDefault();
          break;
      }
    }
  }, [execCommand]);

  const handleFocus = useCallback(() => {
    updateToolbarState();
  }, [updateToolbarState]);

  const insertList = useCallback((type: 'ul' | 'ol') => {
    execCommand(type === 'ul' ? 'insertUnorderedList' : 'insertOrderedList');
  }, [execCommand]);

  const buttonClass = (active: boolean) =>
    `px-2 py-1 text-sm border rounded transition-all ${
      active
        ? 'bg-blue-500 text-white border-blue-500'
        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
    }`;

  return (
    <div className={`border border-gray-300 rounded-lg overflow-hidden ${className}`}>
      <div className="flex flex-wrap gap-1 p-2 bg-gray-50 border-b border-gray-300">
        <button
          type="button"
          onClick={() => execCommand('bold')}
          onMouseDown={(e) => e.preventDefault()}
          className={buttonClass(isBold)}
          title="加粗 (Ctrl+B)"
        >
          <strong>B</strong>
        </button>
        <button
          type="button"
          onClick={() => execCommand('italic')}
          onMouseDown={(e) => e.preventDefault()}
          className={buttonClass(isItalic)}
          title="斜体 (Ctrl+I)"
        >
          <em>I</em>
        </button>
        <button
          type="button"
          onClick={() => execCommand('underline')}
          onMouseDown={(e) => e.preventDefault()}
          className={buttonClass(isUnderline)}
          title="下划线 (Ctrl+U)"
        >
          <u>U</u>
        </button>
        
        <div className="w-px h-6 bg-gray-300 mx-1 self-center" />
        
        <button
          type="button"
          onClick={() => insertList('ul')}
          onMouseDown={(e) => e.preventDefault()}
          className={buttonClass(false)}
          title="无序列表"
        >
          • 列表
        </button>
        <button
          type="button"
          onClick={() => insertList('ol')}
          onMouseDown={(e) => e.preventDefault()}
          className={buttonClass(false)}
          title="有序列表"
        >
          1. 列表
        </button>

        <div className="flex-1" />
        
        <span className="text-xs text-gray-400 self-center">
          提示：Ctrl+B 加粗 | Ctrl+I 斜体
        </span>
      </div>
      
      <div className="relative">
        <div
          ref={editorRef}
          contentEditable
          onInput={handleInput}
          onKeyDown={handleKeyDown}
          onFocus={handleFocus}
          onMouseUp={handleFocus}
          onKeyUp={handleFocus}
          className="min-h-[120px] p-3 focus:outline-none text-sm"
          suppressContentEditableWarning
        />
        {showPlaceholder && (
          <div
            className="absolute top-3 left-3 text-gray-400 text-sm pointer-events-none"
          >
            {placeholder}
          </div>
        )}
      </div>
    </div>
  );
}
