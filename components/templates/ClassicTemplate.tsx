'use client';

import { ResumeData } from '@/types';

interface ClassicTemplateProps {
  data: ResumeData;
}

function renderRichText(html: string) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}

export default function ClassicTemplate({ data }: ClassicTemplateProps) {
  const { personalInfo, workExperiences, projectExperiences, educations, skills, selfEvaluation } = data;

  return (
    <div className="w-full h-full bg-white p-8" style={{ fontFamily: 'SimHei, Microsoft YaHei, sans-serif' }}>
      <div className="text-center mb-6 pb-4 border-b-2 border-gray-800">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">{personalInfo.name || '姓名'}</h1>
        <p className="text-lg text-gray-600">{personalInfo.position || '职位'}</p>
      </div>

      <div className="flex flex-wrap justify-center gap-4 mb-6 text-sm text-gray-600">
        {personalInfo.phone && <span>电话: {personalInfo.phone}</span>}
        {personalInfo.email && <span>邮箱: {personalInfo.email}</span>}
        {personalInfo.website && <span>网站: {personalInfo.website}</span>}
      </div>

      {personalInfo.bio && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 border-b border-gray-300 pb-1 mb-3">个人简介</h2>
          <p className="text-sm text-gray-700 leading-relaxed">{personalInfo.bio}</p>
        </div>
      )}

      {workExperiences.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 border-b border-gray-300 pb-1 mb-3">工作经历</h2>
          {workExperiences.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-gray-800">{exp.company}</h3>
                <span className="text-sm text-gray-500">{exp.period}</span>
              </div>
              <p className="text-sm text-gray-600 mb-1">{exp.position}</p>
              <div className="text-sm text-gray-700 leading-relaxed">
                {renderRichText(exp.description)}
              </div>
            </div>
          ))}
        </div>
      )}

      {projectExperiences.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 border-b border-gray-300 pb-1 mb-3">项目经验</h2>
          {projectExperiences.map((exp) => (
            <div key={exp.id} className="mb-4">
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-gray-800">{exp.projectName}</h3>
                <span className="text-sm text-gray-500">{exp.period}</span>
              </div>
              <p className="text-sm text-gray-600 mb-1">{exp.role}</p>
              <div className="text-sm text-gray-700 leading-relaxed">
                {renderRichText(exp.description)}
              </div>
            </div>
          ))}
        </div>
      )}

      {educations.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 border-b border-gray-300 pb-1 mb-3">教育背景</h2>
          {educations.map((edu) => (
            <div key={edu.id} className="mb-3">
              <div className="flex justify-between items-baseline">
                <h3 className="font-bold text-gray-800">{edu.school}</h3>
                <span className="text-sm text-gray-500">{edu.period}</span>
              </div>
              <p className="text-sm text-gray-600">{edu.degree}</p>
              {edu.description && <p className="text-sm text-gray-700 mt-1">{edu.description}</p>}
            </div>
          ))}
        </div>
      )}

      {skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 border-b border-gray-300 pb-1 mb-3">专业技能</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill.id}
                className="px-3 py-1 bg-gray-200 text-gray-800 rounded text-sm"
              >
                {skill.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {selfEvaluation && (
        <div>
          <h2 className="text-lg font-bold text-gray-900 border-b border-gray-300 pb-1 mb-3">自我评价</h2>
          <p className="text-sm text-gray-700 leading-relaxed">{selfEvaluation}</p>
        </div>
      )}
    </div>
  );
}
