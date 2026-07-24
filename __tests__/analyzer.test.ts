import { analyzeResume } from './src/lib/analyzer';

const multilineResume = `
Jane Smith
janesmith@email.com
(123) 456-7890
https://linkedin.com/in/janesmith

Professional Summary
A highly motivated software engineer with experience in cloud technologies and web development.

Work Experience
Cloud Engineer Amazon Web Services
2020-Present
- Managed scalable infrastructure using AWS.
- Developed internal tools in Python.

Technical Skills
AWS, Python, Docker, Kubernetes, Linux

Education
Bachelor of Science in Computer Science MIT
2016-2020

Key Projects
E-commerce Platform Built a full-stack e-commerce app.

Certifications
AWS Certified Solutions Architect
`;

const result = analyzeResume(multilineResume);
console.log(JSON.stringify(result, null, 2));
