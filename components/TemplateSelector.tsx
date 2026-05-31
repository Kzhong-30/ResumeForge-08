'use client';

import { TemplateType } from '@/types';

interface TemplateSelectorProps {
  currentTemplate: TemplateType;
  onChange: (template: TemplateType) => void;
}

const templates: { id: TemplateType; name: string; icon: string }[] = [
  { id: 'classic', name: '经典商务', icon: '📋' },
  { id: 'modern', name: '现代简约', icon: '✨' },
  { id: 'tech', name: '技术风格', icon: '💻' },
];

export default function TemplateSelector({ currentTemplate, onChange }: TemplateSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-sm text-gray-600 font-medium">模板：</span>
      <div className="flex gap-1">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onChange(template.id)}
            className={`px-3 py-1.5 text-sm rounded-lg transition-all flex items-center gap-1 ${
              currentTemplate === template.id
                ? 'bg-blue-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <span>{template.icon}</span>
            <span>{template.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
