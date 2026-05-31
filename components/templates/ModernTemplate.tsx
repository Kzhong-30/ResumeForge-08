'use client';

import { ResumeData } from '@/types';

interface ModernTemplateProps {
  data: ResumeData;
}

function renderRichText(html: string) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

export default function ModernTemplate({ data }: ModernTemplateProps) {
  const { personalInfo, workExperiences, projectExperiences, educations, skills, selfEvaluation } = data;

  return (
    <div className="w-full h-full bg-gradient-to-br from-slate-50 to-white" style={{ fontFamily: 'SimHei, Microsoft YaHei, sans-serif' }}>
      <div className="bg-gradient-to-r from-blue-600 to-blue-500 text-white p-8">
        <h1 className="text-3xl font-bold mb-2">{personalInfo.name || '姓名'}</h1>
        <p className="text-xl text-blue-100 mb-4">{personalInfo.position || '职位'}</p>
        <div className="flex flex-wrap gap-4 text-sm text-blue-100">
          {personalInfo.phone && <span className="flex items-center gap-1">电话: {personalInfo.phone}</span>}
          {personalInfo.email && <span className="flex items-center gap-1">邮箱: {personalInfo.email}</span>}
          {personalInfo.website && <span className="flex items-center gap-1">网站: {personalInfo.website}</span>}
        </div>
      </div>

      <div className="p-8">
        {personalInfo.bio && (
          <div className="mb-6 bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
            <h2 className="text-base font-semibold text-blue-700 mb-2">关于我</h2>
            <p className="text-sm text-gray-700 leading-relaxed">{personalInfo.bio}</p>
          </div>
        )}

        {workExperiences.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-blue-500 rounded-full"></span>
              工作经历
            </h2>
            {workExperiences.map((exp) => (
              <div key={exp.id} className="mb-5 pl-4 border-l-2 border-gray-200 relative">
                <div className="absolute -left-1.5 top-0 w-3 h-3 bg-blue-500 rounded-full"></div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-800">{exp.company}</h3>
                    <p className="text-sm text-blue-600">{exp.position}</p>
                  </div>
                  <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">{exp.period}</span>
                </div>
                <div className="mt-2 text-sm text-gray-700 leading-relaxed">
                  {renderRichText(exp.description)}
                </div>
              </div>
            ))}
          </div>
        )}

        {projectExperiences.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-green-500 rounded-full"></span>
              项目经验
            </h2>
            {projectExperiences.map((exp) => (
              <div key={exp.id} className="mb-5 pl-4 border-l-2 border-gray-200 relative">
                <div className="absolute -left-1.5 top-0 w-3 h-3 bg-green-500 rounded-full"></div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-800">{exp.projectName}</h3>
                    <p className="text-sm text-green-600">{exp.role}</p>
                  </div>
                  <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">{exp.period}</span>
                </div>
                <div className="mt-2 text-sm text-gray-700 leading-relaxed">
                  {renderRichText(exp.description)}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-2 gap-6">
          {educations.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-purple-500 rounded-full"></span>
                教育背景
              </h2>
              {educations.map((edu) => (
                <div key={edu.id} className="mb-4">
                  <h3 className="font-semibold text-gray-800">{edu.school}</h3>
                  <p className="text-sm text-purple-600">{edu.degree}</p>
                  <p className="text-sm text-gray-500">{edu.period}</p>
                  {edu.description && <p className="text-sm text-gray-600 mt-1">{edu.description}</p>}
                </div>
              ))}
            </div>
          )}

          {skills.length > 0 && (
            <div>
              <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-orange-500 rounded-full"></span>
                专业技能
              </h2>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill.id}
                    className="px-3 py-1 text-sm rounded-full text-white"
                    style={{ backgroundColor: skill.color }}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {selfEvaluation && (
          <div className="mt-6 bg-gray-50 p-4 rounded-lg">
            <h2 className="text-base font-semibold text-gray-700 mb-2">自我评价</h2>
            <p className="text-sm text-gray-600 leading-relaxed">{selfEvaluation}</p>
          </div>
        )}
      </div>
    </div>
  );
}
