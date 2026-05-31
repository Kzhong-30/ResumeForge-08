'use client';

import { useState, KeyboardEvent } from 'react';
import { Skill, skillColors } from '@/types';

interface SkillTagsProps {
  skills: Skill[];
  onChange: (skills: Skill[]) => void;
}

export default function SkillTags({ skills, onChange }: SkillTagsProps) {
  const [inputValue, setInputValue] = useState('');

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault();
      const newSkill: Skill = {
        id: Date.now().toString(),
        name: inputValue.trim(),
        color: skillColors[skills.length % skillColors.length],
      };
      onChange([...skills, newSkill]);
      setInputValue('');
    }
  };

  const removeSkill = (id: string) => {
    onChange(skills.filter(skill => skill.id !== id));
  };

  const addSkill = () => {
    if (inputValue.trim()) {
      const newSkill: Skill = {
        id: Date.now().toString(),
        name: inputValue.trim(),
        color: skillColors[skills.length % skillColors.length],
      };
      onChange([...skills, newSkill]);
      setInputValue('');
    }
  };

  return (
    <div>
      <div className="flex gap-2 mb-3">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="输入技能名称，按回车添加"
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={addSkill}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          添加
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill.id}
            className="inline-flex items-center px-3 py-1 rounded-full text-sm text-white"
            style={{ backgroundColor: skill.color }}
          >
            {skill.name}
            <button
              onClick={() => removeSkill(skill.id)}
              className="ml-2 hover:opacity-75"
            >
              ×
            </button>
          </span>
        ))}
      </div>
    </div>
  );
}
