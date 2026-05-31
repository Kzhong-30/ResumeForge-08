export interface PersonalInfo {
  name: string;
  position: string;
  phone: string;
  email: string;
  website: string;
  bio: string;
}

export interface WorkExperience {
  id: string;
  period: string;
  company: string;
  position: string;
  description: string;
}

export interface ProjectExperience {
  id: string;
  period: string;
  projectName: string;
  role: string;
  description: string;
}

export interface Education {
  id: string;
  period: string;
  school: string;
  degree: string;
  description: string;
}

export interface Skill {
  id: string;
  name: string;
  color: string;
}

export type TemplateType = 'classic' | 'modern' | 'tech';
export type ZoomLevel = 0.75 | 1 | 1.25;

export interface ResumeData {
  personalInfo: PersonalInfo;
  workExperiences: WorkExperience[];
  projectExperiences: ProjectExperience[];
  educations: Education[];
  skills: Skill[];
  selfEvaluation: string;
  template: TemplateType;
}

export const defaultResumeData: ResumeData = {
  personalInfo: {
    name: '张三',
    position: '高级前端工程师',
    phone: '138-0000-0000',
    email: 'zhangsan@example.com',
    website: 'https://zhangsan.dev',
    bio: '具有5年前端开发经验，精通React、Vue等主流框架，对前端性能优化和用户体验有深入研究。',
  },
  workExperiences: [
    {
      id: '1',
      period: '2022.03 - 至今',
      company: '某科技有限公司',
      position: '高级前端工程师',
      description: '<ul><li>负责公司核心产品的前端架构设计与开发</li><li>主导前端性能优化，页面加载速度提升40%</li><li>带领团队完成多个重要项目的交付</li></ul>',
    },
  ],
  projectExperiences: [
    {
      id: '1',
      period: '2023.06 - 2024.01',
      projectName: '企业管理平台',
      role: '前端负责人',
      description: '<ul><li>设计并实现了基于React的企业管理平台</li><li>集成了数据可视化、报表生成等核心功能</li><li>优化了复杂表单的用户交互体验</li></ul>',
    },
  ],
  educations: [
    {
      id: '1',
      period: '2016.09 - 2020.06',
      school: '某某大学',
      degree: '计算机科学与技术 本科',
      description: 'GPA: 3.8/4.0，获得优秀毕业生称号',
    },
  ],
  skills: [
    { id: '1', name: 'React', color: '#61DAFB' },
    { id: '2', name: 'TypeScript', color: '#3178C6' },
    { id: '3', name: 'Node.js', color: '#339933' },
    { id: '4', name: 'Vue.js', color: '#4FC08D' },
    { id: '5', name: 'Tailwind CSS', color: '#06B6D4' },
    { id: '6', name: 'Webpack', color: '#8DD6F9' },
  ],
  selfEvaluation: '热爱技术，善于学习新技术，具有良好的团队协作能力和沟通能力。工作认真负责，能够承受一定的工作压力。',
  template: 'classic',
};

export const skillColors = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7',
  '#DDA0DD', '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E9',
  '#F8B500', '#00CED1', '#FF69B4', '#32CD32', '#FFD700',
];
