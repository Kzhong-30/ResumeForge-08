import { ResumeData, PersonalInfo, WorkExperience, ProjectExperience, Education, Skill, TemplateType } from '@/types';

export function isValidResumeData(data: unknown): data is ResumeData {
  if (!data || typeof data !== 'object') {
    return false;
  }

  const d = data as Record<string, unknown>;

  if (!isValidPersonalInfo(d.personalInfo)) {
    return false;
  }

  if (!isValidArray(d.workExperiences, isValidWorkExperience)) {
    return false;
  }

  if (!isValidArray(d.projectExperiences, isValidProjectExperience)) {
    return false;
  }

  if (!isValidArray(d.educations, isValidEducation)) {
    return false;
  }

  if (!isValidArray(d.skills, isValidSkill)) {
    return false;
  }

  if (typeof d.selfEvaluation !== 'string') {
    return false;
  }

  if (!isValidTemplateType(d.template)) {
    return false;
  }

  return true;
}

function isValidPersonalInfo(data: unknown): data is PersonalInfo {
  if (!data || typeof data !== 'object') return false;
  const d = data as Record<string, unknown>;
  return (
    typeof d.name === 'string' &&
    typeof d.position === 'string' &&
    typeof d.phone === 'string' &&
    typeof d.email === 'string' &&
    typeof d.website === 'string' &&
    typeof d.bio === 'string'
  );
}

function isValidWorkExperience(data: unknown): data is WorkExperience {
  if (!data || typeof data !== 'object') return false;
  const d = data as Record<string, unknown>;
  return (
    typeof d.id === 'string' &&
    typeof d.period === 'string' &&
    typeof d.company === 'string' &&
    typeof d.position === 'string' &&
    typeof d.description === 'string'
  );
}

function isValidProjectExperience(data: unknown): data is ProjectExperience {
  if (!data || typeof data !== 'object') return false;
  const d = data as Record<string, unknown>;
  return (
    typeof d.id === 'string' &&
    typeof d.period === 'string' &&
    typeof d.projectName === 'string' &&
    typeof d.role === 'string' &&
    typeof d.description === 'string'
  );
}

function isValidEducation(data: unknown): data is Education {
  if (!data || typeof data !== 'object') return false;
  const d = data as Record<string, unknown>;
  return (
    typeof d.id === 'string' &&
    typeof d.period === 'string' &&
    typeof d.school === 'string' &&
    typeof d.degree === 'string' &&
    typeof d.description === 'string'
  );
}

function isValidSkill(data: unknown): data is Skill {
  if (!data || typeof data !== 'object') return false;
  const d = data as Record<string, unknown>;
  return (
    typeof d.id === 'string' &&
    typeof d.name === 'string' &&
    typeof d.color === 'string'
  );
}

function isValidTemplateType(data: unknown): data is TemplateType {
  return typeof data === 'string' && ['classic', 'modern', 'tech'].includes(data);
}

function isValidArray<T>(
  data: unknown,
  validator: (item: unknown) => item is T
): data is T[] {
  if (!Array.isArray(data)) return false;
  return data.every((item) => validator(item));
}
