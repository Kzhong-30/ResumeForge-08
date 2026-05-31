'use client';

import { ResumeData } from '@/types';

interface TechTemplateProps {
  data: ResumeData;
}

function renderRichText(html: string) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

export default function TechTemplate({ data }: TechTemplateProps) {
  const { personalInfo, workExperiences, projectExperiences, educations, skills, selfEvaluation } = data;

  return (
    <div className="w-full h-full" style={{ fontFamily: 'Consolas, Monaco, monospace' }}>
      <div className="bg-gray-900 text-white p-8">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-green-400">$</span>
          <span className="text-cyan-400">const</span>
          <span className="text-yellow-300">developer</span>
          <span className="text-white">=</span>
          <span className="text-orange-400">{'{'}</span>
        </div>
        <div className="pl-8 space-y-1">
          <div className="text-sm">
            <span className="text-cyan-400">name:</span>
            <span className="text-green-400 ml-2">"{personalInfo.name || '姓名'}"</span>
            <span className="text-gray-500">,</span>
          </div>
          <div className="text-sm">
            <span className="text-cyan-400">position:</span>
            <span className="text-green-400 ml-2">"{personalInfo.position || '职位'}"</span>
            <span className="text-gray-500">,</span>
          </div>
          <div className="text-sm text-gray-400">
            <span className="text-cyan-400">contact:</span>
            <span className="ml-2">
              {personalInfo.phone && `电话: ${personalInfo.phone}`}
              {personalInfo.email && ` | 邮箱: ${personalInfo.email}`}
              {personalInfo.website && ` | 网站: ${personalInfo.website}`}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2 mt-4">
          <span className="text-orange-400">{'}'}</span>
          <span className="text-gray-500">;</span>
        </div>
      </div>

      <div className="p-8 bg-gray-800 text-gray-200">
        {personalInfo.bio && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-gray-500">//</span>
              <h2 className="text-cyan-400 font-bold">个人简介</h2>
            </div>
            <div className="bg-gray-700 p-4 rounded border-l-4 border-green-500">
              <p className="text-sm text-gray-300 leading-relaxed">{personalInfo.bio}</p>
            </div>
          </div>
        )}

        {workExperiences.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-gray-500">//</span>
              <h2 className="text-cyan-400 font-bold">工作经历</h2>
              <span className="text-gray-500">[]</span>
            </div>
            {workExperiences.map((exp) => (
              <div key={exp.id} className="mb-4 bg-gray-700 p-4 rounded">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-sm">
                      <span className="text-yellow-300">company:</span>
                      <span className="text-green-400 ml-2">"{exp.company}"</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-yellow-300">position:</span>
                      <span className="text-orange-400 ml-2">"{exp.position}"</span>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400 bg-gray-600 px-2 py-1 rounded">{exp.period}</span>
                </div>
                <div className="mt-3 text-sm text-gray-300 leading-relaxed">
                  {renderRichText(exp.description)}
                </div>
              </div>
            ))}
          </div>
        )}

        {projectExperiences.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-gray-500">//</span>
              <h2 className="text-cyan-400 font-bold">项目经验</h2>
              <span className="text-gray-500">[]</span>
            </div>
            {projectExperiences.map((exp) => (
              <div key={exp.id} className="mb-4 bg-gray-700 p-4 rounded">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="text-sm">
                      <span className="text-yellow-300">project:</span>
                      <span className="text-green-400 ml-2">"{exp.projectName}"</span>
                    </div>
                    <div className="text-sm">
                      <span className="text-yellow-300">role:</span>
                      <span className="text-orange-400 ml-2">"{exp.role}"</span>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400 bg-gray-600 px-2 py-1 rounded">{exp.period}</span>
                </div>
                <div className="mt-3 text-sm text-gray-300 leading-relaxed">
                  {renderRichText(exp.description)}
                </div>
              </div>
            ))}
          </div>
        )}

        {educations.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-gray-500">//</span>
              <h2 className="text-cyan-400 font-bold">教育背景</h2>
            </div>
            {educations.map((edu) => (
              <div key={edu.id} className="mb-3">
                <div className="text-sm">
                  <span className="text-yellow-300">school:</span>
                  <span className="text-green-400 ml-2">"{edu.school}"</span>
                </div>
                <div className="text-sm">
                  <span className="text-yellow-300">degree:</span>
                  <span className="text-orange-400 ml-2">"{edu.degree}"</span>
                </div>
                <div className="text-xs text-gray-400">{edu.period}</div>
                {edu.description && <div className="text-sm text-gray-400 mt-1">{edu.description}</div>}
              </div>
            ))}
          </div>
        )}

        {skills.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-gray-500">//</span>
              <h2 className="text-cyan-400 font-bold">技能栈</h2>
              <span className="text-gray-500">[...]</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill.id}
                  className="px-3 py-1 text-xs rounded border font-mono"
                  style={{ 
                    backgroundColor: `${skill.color}20`,
                    borderColor: skill.color,
                    color: skill.color,
                  }}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {selfEvaluation && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-gray-500">//</span>
              <h2 className="text-cyan-400 font-bold">自我评价</h2>
            </div>
            <div className="bg-gray-700 p-4 rounded">
              <p className="text-sm text-gray-300 leading-relaxed">{selfEvaluation}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
