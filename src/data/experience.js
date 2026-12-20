/**
 * Education and Experience timeline data.
 * Important: Luminar Technolab internship is ONGOING — never say completed or mention certification.
 */
export const EXPERIENCE_DATA = {
  eyebrow: 'Journey',
  heading: 'Education & Experience',
  subtitle:
    'My academic foundation in computer science alongside ongoing hands-on full-stack training.',
  items: [
    {
      id: 'luminar-internship',
      type: 'Experience',
      title: 'MEARN Full Stack Developer Intern',
      organization: 'Luminar Technolab',
      period: 'Present',
      status: 'Ongoing',
      ongoing: true,
      description:
        'Currently pursuing hands-on internship training focused on full-stack web development using MongoDB, Express.js, Angular, React.js, and Node.js. Building responsive interfaces, working with REST APIs, and practicing real-world CRUD workflows.',
      highlights: [
        'Frontend development with React.js, Angular, JavaScript, and Tailwind CSS',
        'Backend fundamentals with Node.js, Express.js, and MongoDB',
        'API integration and version control workflows using Git and GitHub',
      ],
    },
    {
      id: 'tkm-btech',
      type: 'Education',
      title: 'BTech in Computer Science and Engineering',
      organization: 'TKM Institute of Technology',
      period: 'Undergraduate',
      status: 'Academic Foundation',
      ongoing: false,
      description:
        'Pursuing core computer science studies covering programming, data structures, databases, web technologies, and software engineering fundamentals.',
      highlights: [
        'Core focus on software development and web technologies',
        'Practical project building alongside coursework',
        'Strong interest in modern full-stack JavaScript ecosystems',
      ],
    },
  ],
}
