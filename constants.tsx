
import { BlogPost, Project } from './types';

export const SOCIAL_LINKS = {
  whatsapp: "https://wa.me/message/V4DAFXYKVR33E1",
  facebook: "https://www.facebook.com/share/184NFimio9/",
  linkedin: "https://www.linkedin.com/in/mohamed-asarudeen-29a08498",
  github: "https://github.com/asardeen68",
  maps: "https://maps.app.goo.gl/iEfhyC32vCF79h9HA",
  email: "asardeen68@gmail.com",
  phone: "+94 77 882 4235"
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    slug: 'ict-education-importance-sri-lanka',
    title: 'Why ICT Education Is Important in Sri Lankan Schools',
    excerpt: 'ICT education plays a vital role in preparing students for the digital future by improving problem-solving skills and technological awareness.',
    content: `
      <h1>The Vital Role of ICT in Modern Education</h1>
      <p>In the digital age, ICT literacy is as fundamental as reading and writing. In Sri Lanka, the integration of technology into the classroom is transforming how students learn and prepare for the global workforce.</p>
      <h2>1. Preparing for a Digital Future</h2>
      <p>Technology is no longer a separate subject; it's the medium through which modern society operates.</p>
    `,
    date: 'Feb 10, 2026',
    readTime: '6 min read',
    category: 'Education',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop',
    seoDescription: 'Explore the importance of ICT education in the Sri Lankan school system.',
    seoKeywords: ['ICT education Sri Lanka', 'computer education', 'digital literacy']
  },
  {
    id: '2',
    slug: 'balancing-teaching-and-technology',
    title: 'How I Balance Teaching and Technology Work',
    excerpt: 'A look into the daily life of an educator who also manages complex technical infrastructure.',
    content: `
      <h1>A Day in the Life of a Tech-Oriented Educator</h1>
      <p>Managing a classroom while simultaneously maintaining a school's server room is a unique challenge.</p>
    `,
    date: 'Jan 22, 2026',
    readTime: '4 min read',
    category: 'Career',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop',
    seoDescription: 'Insights into balancing a career as an ICT teacher and technician.',
    seoKeywords: ['ICT teacher experience', 'technology career Sri Lanka']
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'ICT Teaching & Digital Learning',
    description: 'Designed and delivered ICT lessons aligned with the national curriculum, covering programming, digital literacy, and internet safety.',
    tags: ['Education', 'Curriculum Design', 'Training'],
    link: '#',
    github: SOCIAL_LINKS.github,
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: '2',
    title: 'School ICT Infrastructure Support',
    description: 'Maintained hardware, software, and network systems for educational institutions to ensure smooth academic operations.',
    tags: ['Networking', 'Troubleshooting', 'Maintenance'],
    link: '#',
    github: SOCIAL_LINKS.github,
    image: 'https://images.unsplash.com/photo-1558494949-ef010958a196?q=80&w=600&auto=format&fit=crop'
  }
];
