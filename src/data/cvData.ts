export interface ProfileData {
  name: string;
  role: string;
  location: string;
  phone: string;
  email: string;
  avatarSrc: string;
  avatarAlt: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  location: string;
  focus: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  activities: string[];
}

export interface CVData {
  profile: ProfileData;
  about: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: string[];
}

export const cvData: CVData = {
  profile: {
    name: 'María Guadalupe Velázquez Linares',
    role: 'Estudiante de Ingeniería Industrial',
    location: 'Coacalco, Estado de México',
    phone: '5623906112',
    email: 'guadalupe21.vl@gmail.com',
    avatarSrc: '/avatar.jpg',
    avatarAlt: 'Fotografía de perfil de María Guadalupe Velázquez Linares',
  },
  about:
    'Estudiante de Ingeniería Industrial con orientación a la mejora continua, el análisis y la optimización de procesos. Facilidad para el trabajo en equipo, comunicación efectiva y rápida capacidad de aprendizaje. Enfocada en aportar orden y soluciones prácticas en áreas de operaciones, logística o calidad.',
  experience: [
    {
      role: 'Auxiliar Administrativo de Recursos Humanos',
      company: 'Grupo Industrial del Valle',
      period: '02/2026 - 08/2026',
      location: 'Tultitlán / Coacalco, Edo. Méx.',
      activities: [
        'Apoyo en el control de expedientes del personal',
        'Organización de documentación de empleados',
        'Apoyo en el registro de asistencia',
        'Actualización de bases de datos del personal',
        'Apoyo en actividades administrativas del departamento de Recursos Humanos',
      ],
    },
  ],
  education: [
    {
      degree: 'Ingeniería Industrial',
      institution: 'Universidad Politécnica del Valle de México',
      period: '09/2023 - Actualidad',
      location: 'Tultitlán, Edo. Méx.',
      focus:
        'Enfoque en seguridad e higiene industrial, ergonomía, identificación de riesgos laborales, análisis de puestos de trabajo y promoción de entornos seguros y eficientes.',
    },
  ],
  skills: [
    'Mejora continua de procesos',
    'Seguridad e higiene industrial',
    'Ergonomía',
    'Prevención de riesgos laborales',
    'Trabajo en equipo',
    'Comunicación efectiva',
    'Aprendizaje rápido',
  ],
};
