import { ReactElement } from 'react';
import { FaDribbble, FaGithub, FaLinkedin, FaRegEnvelope } from 'react-icons/fa';

export interface SocialMediaItem {
  id: number;
  label: string;
  icon: ReactElement;
  url: string;
}

export const featuredRepositories = [
  'gplint',
  'myjdownloader-card',
  'telegram-download-daemon-ng',
  'testlink-xmlrpc',
];

export const companies = [
  {
    institution: 'BBVA - Global Software Development',
    logo: '/images/companies/bbva.png',
    degree: 'QE Software Analyst',
    startDate: 'June 2023',
    endDate: 'Present'
  },
  {
    institution: 'BBVA - Client Solutions QE',
    logo: '/images/companies/bbva.png',
    degree: 'Quality Enabler & Software Analyst',
    startDate: 'March 2019',
    endDate: 'June 2023'
  },
  {
    institution: 'BBVA - Client Solutions QA',
    logo: '/images/companies/bbva.png',
    degree: 'QA Analyst (Functional Testing)',
    startDate: 'July 2018',
    endDate: 'March 2019'
  },
  {
    institution: 'Telefónica - 11Paths',
    logo: '/images/companies/telefonica.png',
    degree: 'QA Analyst',
    startDate: 'July 2017',
    endDate: 'July 2018'
  },
  {
    institution: 'BBVA - SQA IT&CIB',
    logo: '/images/companies/bbva.png',
    degree: 'QA Analyst - (Non Functional Testing)',
    startDate: 'Febrary 2013',
    endDate: 'July 2017'
  },
  {
    institution: 'Vass IT UK',
    logo: '/images/companies/vass.png',
    degree: 'Intern',
    startDate: 'March 2012',
    endDate: 'June 2012'
  },
].map((data, i) => ({id: i + 1, ...data}));

export const institutions = [
  {
    institution: 'IES Alonso de Avellaneda',
    logo: '/images/institutions/ies-alonso-avellaneda.png',
    degree: 'CFGS: Desarrollo de Aplicaciones Informáticas',
    startDate: 'September 2010',
    endDate: 'June 2012'
  },
  {
    institution: 'IES Luis Braille',
    logo: '/images/institutions/ies-luis-braille.png',
    degree: 'CFGM: Explotación de Aplicaciones Informáticas',
    startDate: 'September 2007',
    endDate: 'June 2009'
  },
].map((data, i) => ({id: i + 1, ...data}));

export const socialMedia: SocialMediaItem[] = [
  {
    label: 'Github',
    icon: <FaGithub />,
    url: 'https://github.com/Nyaran'
  },
  {
    label: 'Mail to Luis Zurro',
    icon: <FaRegEnvelope />,
    url: 'mailto:luiszurrodecos@gmail.com'
  }
].map((data, i) => ({id: i + 1, ...data}));
