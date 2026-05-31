'use client';

import { ResumeData, WorkExperience, ProjectExperience, Education } from '@/types';
import CollapsibleSection from './CollapsibleSection';
import SkillTags from './SkillTags';
import RichTextEditor from './RichTextEditor';

interface EditorPanelProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

export default function EditorPanel({ data, onChange }: EditorPanelProps) {
  const updatePersonalInfo = (field: string, value: string) => {
    onChange({
      ...data,
      personalInfo: { ...data.personalInfo, [field]: value },
    });
  };

  const addWorkExperience = () => {
    const newExp: WorkExperience = {
      id: Date.now().toString(),
      period: '',
      company: '',
      position: '',
      description: '',
    };
    onChange({
      ...data,
      workExperiences: [...data.workExperiences, newExp],
    });
  };

  const updateWorkExperience = (id: string, updates: Partial<WorkExperience>) => {
    onChange({
      ...data,
      workExperiences: data.workExperiences.map((exp) =>
        exp.id === id ? { ...exp, ...updates } : exp
      ),
    });
  };

  const removeWorkExperience = (id: string) => {
    onChange({
      ...data,
      workExperiences: data.workExperiences.filter((exp) => exp.id !== id),
    });
  };

  const addProjectExperience = () => {
    const newExp: ProjectExperience = {
      id: Date.now().toString(),
      period: '',
      projectName: '',
      role: '',
      description: '',
    };
    onChange({
      ...data,
      projectExperiences: [...data.projectExperiences, newExp],
    });
  };

  const updateProjectExperience = (id: string, updates: Partial<ProjectExperience>) => {
    onChange({
      ...data,
      projectExperiences: data.projectExperiences.map((exp) =>
        exp.id === id ? { ...exp, ...updates } : exp
      ),
    });
  };

  const removeProjectExperience = (id: string) => {
    onChange({
      ...data,
      projectExperiences: data.projectExperiences.filter((exp) => exp.id !== id),
    });
  };

  const addEducation = () => {
    const newEdu: Education = {
      id: Date.now().toString(),
      period: '',
      school: '',
      degree: '',
      description: '',
    };
    onChange({
      ...data,
      educations: [...data.educations, newEdu],
    });
  };

  const updateEducation = (id: string, updates: Partial<Education>) => {
    onChange({
      ...data,
      educations: data.educations.map((edu) =>
        edu.id === id ? { ...edu, ...updates } : edu
      ),
    });
  };

  const removeEducation = (id: string) => {
    onChange({
      ...data,
      educations: data.educations.filter((edu) => edu.id !== id),
    });
  };

  const updateSkills = (skills: typeof data.skills) => {
    onChange({ ...data, skills });
  };

  const updateSelfEvaluation = (value: string) => {
    onChange({ ...data, selfEvaluation: value });
  };

  const inputClass = "w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm transition-all duration-200";
  const textareaClass = "w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm min-h-[100px] transition-all duration-200";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <div className="h-full overflow-y-auto p-4 space-y-2 scroll-smooth">
      <CollapsibleSection title="个人信息">
        <div className="space-y-3">
          <div>
            <label className={labelClass}>姓名</label>
            <input
              type="text"
              value={data.personalInfo.name}
              onChange={(e) => updatePersonalInfo('name', e.target.value)}
              className={inputClass}
              placeholder="请输入姓名"
            />
          </div>
          <div>
            <label className={labelClass}>职位</label>
            <input
              type="text"
              value={data.personalInfo.position}
              onChange={(e) => updatePersonalInfo('position', e.target.value)}
              className={inputClass}
              placeholder="请输入职位"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>电话</label>
              <input
                type="text"
                value={data.personalInfo.phone}
                onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                className={inputClass}
                placeholder="请输入电话"
              />
            </div>
            <div>
              <label className={labelClass}>邮箱</label>
              <input
                type="text"
                value={data.personalInfo.email}
                onChange={(e) => updatePersonalInfo('email', e.target.value)}
                className={inputClass}
                placeholder="请输入邮箱"
              />
            </div>
          </div>
          <div>
            <label className={labelClass}>个人网站</label>
            <input
              type="text"
              value={data.personalInfo.website}
              onChange={(e) => updatePersonalInfo('website', e.target.value)}
              className={inputClass}
              placeholder="请输入个人网站"
            />
          </div>
          <div>
            <label className={labelClass}>个人简介</label>
            <textarea
              value={data.personalInfo.bio}
              onChange={(e) => updatePersonalInfo('bio', e.target.value)}
              className={textareaClass}
              placeholder="请输入个人简介"
            />
          </div>
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="工作经历">
        <div className="space-y-4">
          {data.workExperiences.map((exp, index) => (
            <div key={exp.id} className="relative p-4 border border-gray-200 rounded-lg bg-gray-50 transition-all duration-200 hover:shadow-md">
              <button
                onClick={() => removeWorkExperience(exp.id)}
                className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition-colors duration-200"
                title="删除"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="text-xs text-gray-400 mb-2">第 {index + 1} 条</div>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>时间段</label>
                    <input
                      type="text"
                      value={exp.period}
                      onChange={(e) => updateWorkExperience(exp.id, { period: e.target.value })}
                      className={inputClass}
                      placeholder="如：2020.01 - 至今"
                    />
                  </div>
                  <div>
                    <label className={labelClass}>公司名称</label>
                    <input
                      type="text"
                      value={exp.company}
                      onChange={(e) => updateWorkExperience(exp.id, { company: e.target.value })}
                      className={inputClass}
                      placeholder="请输入公司名称"
                    />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>职位</label>
                  <input
                    type="text"
                    value={exp.position}
                    onChange={(e) => updateWorkExperience(exp.id, { position: e.target.value })}
                    className={inputClass}
                    placeholder="请输入职位"
                  />
                </div>
                <div>
                  <label className={labelClass}>详细描述</label>
                  <RichTextEditor
                    value={exp.description}
                    onChange={(value) => updateWorkExperience(exp.id, { description: value })}
                    placeholder="输入工作职责和成就..."
                  />
                </div>
              </div>
            </div>
          ))}
          <button
            onClick={addWorkExperience}
            className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-all duration-200"
          >
            + 添加工作经历
          </button>
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="项目经验">
        <div className="space-y-4">
          {data.projectExperiences.map((exp, index) => (
            <div key={exp.id} className="relative p-4 border border-gray-200 rounded-lg bg-gray-50 transition-all duration-200 hover:shadow-md">
              <button
                onClick={() => removeProjectExperience(exp.id)}
                className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition-colors duration-200"
                title="删除"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="text-xs text-gray-400 mb-2">第 {index + 1} 条</div>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>时间段</label>
                    <input
                      type="text"
                      value={exp.period}
                      onChange={(e) => updateProjectExperience(exp.id, { period: e.target.value })}
                      className={inputClass}
                      placeholder="如：2020.01 - 2021.06"
                    />
                  </div>
                  <div>
                    <label className={labelClass}>项目名称</label>
                    <input
                      type="text"
                      value={exp.projectName}
                      onChange={(e) => updateProjectExperience(exp.id, { projectName: e.target.value })}
                      className={inputClass}
                      placeholder="请输入项目名称"
                    />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>角色</label>
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) => updateProjectExperience(exp.id, { role: e.target.value })}
                    className={inputClass}
                    placeholder="请输入角色"
                  />
                </div>
                <div>
                  <label className={labelClass}>详细描述</label>
                  <RichTextEditor
                    value={exp.description}
                    onChange={(value) => updateProjectExperience(exp.id, { description: value })}
                    placeholder="输入项目内容和职责..."
                  />
                </div>
              </div>
            </div>
          ))}
          <button
            onClick={addProjectExperience}
            className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-all duration-200"
          >
            + 添加项目经验
          </button>
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="教育背景">
        <div className="space-y-4">
          {data.educations.map((edu, index) => (
            <div key={edu.id} className="relative p-4 border border-gray-200 rounded-lg bg-gray-50 transition-all duration-200 hover:shadow-md">
              <button
                onClick={() => removeEducation(edu.id)}
                className="absolute top-2 right-2 text-gray-400 hover:text-red-500 transition-colors duration-200"
                title="删除"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="text-xs text-gray-400 mb-2">第 {index + 1} 条</div>
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={labelClass}>时间段</label>
                    <input
                      type="text"
                      value={edu.period}
                      onChange={(e) => updateEducation(edu.id, { period: e.target.value })}
                      className={inputClass}
                      placeholder="如：2016.09 - 2020.06"
                    />
                  </div>
                  <div>
                    <label className={labelClass}>学校</label>
                    <input
                      type="text"
                      value={edu.school}
                      onChange={(e) => updateEducation(edu.id, { school: e.target.value })}
                      className={inputClass}
                      placeholder="请输入学校名称"
                    />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>学位/专业</label>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                    className={inputClass}
                    placeholder="如：计算机科学与技术 本科"
                  />
                </div>
                <div>
                  <label className={labelClass}>描述</label>
                  <textarea
                    value={edu.description}
                    onChange={(e) => updateEducation(edu.id, { description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm min-h-[60px] transition-all duration-200"
                    placeholder="可选：GPA、获奖经历等"
                  />
                </div>
              </div>
            </div>
          ))}
          <button
            onClick={addEducation}
            className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-500 hover:text-blue-500 transition-all duration-200"
          >
            + 添加教育背景
          </button>
        </div>
      </CollapsibleSection>

      <CollapsibleSection title="技能标签">
        <SkillTags skills={data.skills} onChange={updateSkills} />
      </CollapsibleSection>

      <CollapsibleSection title="自我评价">
        <textarea
          value={data.selfEvaluation}
          onChange={(e) => updateSelfEvaluation(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm min-h-[120px] transition-all duration-200"
          placeholder="请输入自我评价"
        />
      </CollapsibleSection>
    </div>
  );
}
