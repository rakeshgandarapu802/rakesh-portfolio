// All portfolio content lives here — edit this file to update the site
// without touching any component code.

export const profile = {
  name: 'Rakesh Gandarapu',
  role: 'Full Stack Developer · Trainee',
  email: 'rakeshgandarapu802@gmail.com',
  phone: '+91 7013102224',
  phoneDisplay: '+91 70131 02224',
  linkedin: 'https://linkedin.com/in/rakesh-gandarapu',
  linkedinDisplay: 'linkedin.com/in/rakesh-gandarapu',
  location: 'Hyderabad, Telangana, India',
  quickFacts: ['MCA Graduate, 2025', 'Hyderabad, India', 'Open to full-time roles'],
}

export const pipeline = [
   
]

export const layers = [
  {
    id: 'client',
    tag: 'Client Layer',
    title: 'What people see',
    description: 'Responsive interfaces that stay clear on any screen size.',
    pills: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'React.js', 'Bootstrap'],
  },
  {
    id: 'server',
    tag: 'Server Layer',
    title: 'How requests get handled',
    description: 'APIs that connect the interface to the data behind it.',
    pills: ['Node.js', 'Express.js', 'REST APIs', 'Java'],
  },
  {
    id: 'data',
    tag: 'Data Layer',
    title: 'Where information lives',
    description: 'Schemas and queries that keep data consistent and fast to retrieve.',
    pills: ['MongoDB', 'MySQL', 'Python (basics)'],
  },
]

export const projects = [
  {
    id: 'blood-bank',
    kicker: 'CASE STUDY 01',
    title: 'Blood Bank Management System',
    github: 'https://github.com/Rakeshgandarapu/LiFA-Blood-Bank',
    badges: [
      { label: 'React.js', layer: 'client' },
      { label: 'Node.js', layer: 'server' },
      { label: 'Express.js', layer: 'server' },
      { label: 'REST APIs', layer: 'server' },
      { label: 'MongoDB', layer: 'data' },
    ],
    points: [
      'Built a full-stack web app for managing blood donation and requests end to end.',
      'Designed the donor, recipient, and inventory schema in MongoDB to keep blood availability accurate.',
      'Built REST APIs so the React frontend and Node backend communicate cleanly.',
      'Gave staff a clear way to track blood stock levels and request status in real time.',
      'Used Git and GitHub to manage the codebase through development.',
    ],
  },

  {
    id: 'crop-yield',
    kicker: 'CASE STUDY 02',
    title: 'Crop Yield Prediction System',
    github: 'https://github.com/Rakeshgandarapu/Project-CYP',
    badges: [
      { label: 'React.js', layer: 'client' },
      { label: 'Python', layer: 'data' },
      { label: 'FNN', layer: 'data' },
      { label: 'RNN', layer: 'data' },
      { label: 'LSTM', layer: 'data' },
    ],
    points: [
      'Built a web app that predicts crop yield using FNN, RNN, and LSTM models.',
      'Processed agricultural datasets and fed the results into the prediction models.',
      'Connected the machine learning models to a React frontend so results are easy to read.',
      'Added interactive dashboards so users can explore predictions visually rather than reading raw numbers.',
    ],
  },

  {
    id: 'plant-disease-detector',
    kicker: 'CASE STUDY 03',
    title: 'Plant Disease Detector — Hybrid CNN + Random Forest',
    github: 'https://github.com/rakeshgandarapu802/plant-disease-detection-26',
    badges: [
      { label: 'Python', layer: 'data' },
      { label: 'CNN', layer: 'data' },
      { label: 'Random Forest', layer: 'data' },
      { label: 'Machine Learning', layer: 'data' },
      { label: 'Deep Learning', layer: 'data' },
    ],
    points: [
      'Developed an intelligent plant disease detection system using a hybrid CNN and Random Forest approach.',
      'Trained a Convolutional Neural Network (CNN) to extract visual features from plant leaf images.',
      'Integrated a Random Forest classifier to improve disease classification accuracy and robustness.',
      'Processed and analyzed agricultural image datasets for disease prediction and crop health monitoring.',
      'Built a user-friendly interface that allows users to upload plant images and receive disease predictions in real time.',
      'Improved early disease detection, helping farmers take preventive measures and reduce crop losses.',
    ],
  },
];

export const skillGroups = [
  { title: 'Languages', pills: ['Java', 'JavaScript', 'C', 'Python (basics)'] },
  { title: 'Frontend', pills: ['HTML5', 'CSS3', 'React.js', 'Bootstrap'] },
  { title: 'Backend & Data', pills: ['Node.js', 'Express.js', 'MySQL', 'MongoDB'] },
  {
    title: 'Tools & Concepts',
    pills: ['Git', 'GitHub', 'Postman', 'VS Code', 'OOP', 'CRUD', 'SDLC'],
  },
]

export const education = [
  {
    date: '2023 — 2025',
    title: 'Master of Computer Applications (MCA)',
    detail: 'Kakatiya University School of Learning, Telangana · CGPA: 6.7',
  },
  {
    date: '2020 — 2023',
    title: 'Bachelor of Science (MPCs)',
    detail: 'Priyadarshini Degree College, Telangana · CGPA: 7.05',
  },
  {
    date: '2018 — 2020',
    title: 'Intermediate (MPC)',
    detail: 'Board of Intermediate Education, Telangana · Marks: 92.4%',
  },
  {
    date: '2017 — 2018',
    title: 'Secondary School Certificate (SSC)',
    detail: 'Board of Secondary Education, Telangana · CGPA: 8.5',
  },
]

export const softSkills = [
  'Problem Solving',
  'Communication',
  'Team Collaboration',
  'Time Management',
  'Adaptability',
  'Analytical Thinking',
]

export const languagesSpoken = ['Telugu', 'English']

export const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]
