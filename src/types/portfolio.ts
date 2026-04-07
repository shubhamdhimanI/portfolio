export type ExperienceJob = {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: readonly string[];
};

export type SkillGroup = {
  title: string;
  items: readonly string[];
};

export type EducationEntry = {
  school: string;
  degree: string;
  location: string;
};

export type ContactInfo = {
  email: string;
  phone: string;
  phoneHref: string;
  linkedInUrl: string;
};
