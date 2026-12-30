import type { Content } from './vi';

export const en: Content = {
  meta: {
    home: {
      title: 'D&N Academy – One-to-one tutoring for Vinhomes Central Park and Golden River students',
      description: 'One-to-one tutoring from Grade 1 to Grade 12 for the Vietnamese national, bilingual and Cambridge curricula. Lessons in Vinhomes Central Park, Golden River, District 1, District 2, District 4 and Bình Thạnh.',
    },
    records: { title: 'Tutor records', description: 'Education, scores, scholarships and teaching experience of Nguyễn Tấn Đạt, Huỳnh Lâm Nguyên and Nguyễn Gia Ngân.' },
    // story: { title: 'The story of Đạt and Nguyên', description: 'One from Vinschool, one from VAS and Cambridge: the story of the two founders of D&N Academy.' },
    faq: { title: 'Questions and answers', description: 'Answers about grade levels, curricula, lessons, fees and registration at D&N Academy.' },
    privacy: { title: 'Privacy policy', description: 'How D&N Academy collects, uses and protects registration details.' },
    terms: { title: 'Terms of use', description: 'Terms of use for the D&N Academy website.' },
  },
  nav: { home: 'Home', records: 'Records', /* story: 'Our story', */ faq: 'Q&A' },
  ui: { skip: 'Skip to main content', mainNav: 'Main navigation', otherLang: 'Tiếng Việt', otherLangShort: 'VI', pause: 'Pause motion', play: 'Play motion' },
  slogan: 'Beyond grades. Beyond limits.',

  hero: {
    title: ['Two ways of learning.', 'One journey with you.'],
    cta: 'Book a trial lesson',
  },
  story: {
    intro: {
      title: 'The story of Đạt and Nguyên',
      text: 'Đạt followed the Vietnamese curriculum at Vinschool and trained in programming on the side. Nguyên spent twelve years at VAS, on both the Vietnamese and the Cambridge programs.',
    },
    chapters: {
      dat: {
        title: 'Đạt was teaching while still at school.',
        caption: 'Illustration: a summer class in Bảo Lộc.',
        moments: [
          { title: '2023', text: 'Started at Vinschool Central Park High School. Won Third Prize in a district Literature competition the same year.' },
          { title: '2024', text: 'Volunteered as a teacher for children in an ethnic minority area of Bình Thuận.' },
          { title: '2025', text: 'Went to Bảo Lộc, Lâm Đồng to teach and run summer activities for children.' },
          { title: '2026', text: 'Finished high school with 26.25/30 in Mathematics, Physics and Computer Science.' },
        ],
      },
      nguyen: {
        title: 'Nguyên spent twelve years on two programs.',
        caption: 'Illustration: a stage before the talk begins.',
        moments: [
          { title: '2012', text: 'Started at Vietnam Australia International School (VAS).' },
          { title: 'IGCSE', text: 'Earned 5 A* in Biology, Chemistry, Computer Science, Mathematics and Physics.' },
          { title: 'A-Level', text: 'Earned A* in Chemistry, A in Mathematics and A in Business.' },
          { title: '2024', text: 'Completed school at VAS and entered Ho Chi Minh City University of Technology.' },
          { title: '2026', text: 'Spoke at TEDxUIT HCM.' },
        ],
      },
    },
    meet: {
      title: 'The two paths met at HCMUT.',
      text: 'They share a degree, Computer Science – Artificial Intelligence, and a love of teaching and learning. Đạt knows the test pressure in Vietnamese schools. Nguyên knows how to read, answer and revise for a Cambridge syllabus. They put the two together and founded D&N Academy, agreeing on three things from the start:',
      beliefs: [
        { title: 'Begin where you are stuck', text: 'Learn about the student’s level, goals and difficulties first, then plan the lessons.' },
        { title: 'Understand, then speed up', text: 'Grasp the reasons behind a problem before raising the difficulty and the pace.' },
        { title: 'Need the tutor less and less', text: 'The goal is a student who can study alone, reason alone and trust their own solution.' },
      ],
      records: 'See their full records',
    },
  },
  areas: ['Vinhomes Central Park', 'Vinhomes Golden River', 'District 1', 'District 2', 'District 4', 'Bình Thạnh'],
  subjects: {
    title: 'Which subject do you need?',
    note: 'Press a subject to book a trial lesson. The exact subject and schedule are confirmed when we talk.',
    order: ['math', 'physics', 'chemistry', 'english', 'biology', 'computer-science', 'programming', 'logic', 'business'],
  },
  team: {
    title: 'The two founders of D&N Academy',
    tutors: 'Tutors on the team',
    open: 'See the record',
  },
  places: {
    title: 'Lessons around the Saigon River',
    text: 'The two Vinhomes areas and the districts right beside them. For now we do not teach further away.',
    caption: 'Illustrative map, not to scale.',
  },
  trial: {
    title: 'From sign-up to the trial lesson',
    steps: [
      { title: 'Sign up', text: 'Fill in the grade, subject, area and free times.' },
      { title: 'Talk', text: 'Đạt or Nguyên gets in touch to learn about the curriculum and what feels difficult.' },
      { title: 'Try a lesson', text: 'The student has a trial lesson with the tutor who fits the subject and curriculum.' },
      { title: 'Decide', text: 'If it feels right, we then agree on the plan, the schedule and the fees.' },
    ],
  },

  people: {
    records: { founder: 'Co-founder', tutor: 'Tutor', focus: 'Teaches', highlights: 'Worth knowing', all: 'All records' },
    scores: { ielts: 'IELTS', sat: 'SAT', aptitude: 'VNU-HCM test', gpa: 'School GPA', exam: 'National exam' },
    registerWith: 'with',
    placeholder: 'Portrait to be added',
    headings: {
      cambridge: 'Cambridge',
      gpaYears: 'Average for each year', grade: 'Grade', exam: 'National High School Graduation Exam',
      scholarships: 'University scholarships', education: 'Education', achievements: 'Academic achievements', teaching: 'Teaching experience',
      volunteering: 'Volunteering and community', projects: 'Technology projects', skills: 'Skills', philosophy: 'Teaching philosophy',
      strengths: 'Can teach', strengthsNote: 'Exact subjects and schedule are confirmed when we talk.',
    },
    list: {
      dat: {
        name: 'Nguyễn Tấn Đạt',
        shortName: 'Tấn Đạt',
        role: 'Co-founder | STEM & Academic Mentor',
        born: 'Born in 2008',
        summary: 'A former Vinschool Central Park student, strong in mathematics, physics and programming. Has tutored one-to-one both online and in person.',
        focus: 'Mathematics, Physics, Computer Science, programming and logic, national curriculum',
        highlights: ['Former Vinschool Central Park student', 'Has tutored Grade 7 Maths and Grade 9 Physics', '100% scholarships from VGU and UEF'],
        education: [
          { title: 'Ho Chi Minh City University of Technology (HCMUT), VNU-HCM', text: 'Computer Science – Artificial Intelligence' },
          { title: 'RAISE Lab – Responsible AI & Software Engineering Lab', text: 'Member of Dr. Lê Xuân Bách’s research group' },
          { title: 'Vinschool Central Park High School', text: '2023–2026' },
          { title: 'Advanced Diploma in Software Engineering (ADSE), Aptech', text: 'Completed the international software engineering program and its graduation project' },
        ],
        achievements: [
          'IELTS Academic Overall 7.0',
          'Third Prize, district-level competition for gifted students in Literature, 2023',
          'Member of the Vinschool Central Park competition team in Computer Science',
          'Took part in city-level and cluster-level Computer Science competitions for gifted students',
        ],
        volunteering: [
          { title: 'June 2024, Bình Thuận', text: 'Volunteer teaching for children in an ethnic minority area.' },
          { title: 'August 2025, Bảo Lộc, Lâm Đồng', text: 'Teaching, educational support and summer activities for children.' },
        ],
        projects: [
          { title: 'Automotive Platform', text: 'ADSE graduation project at Aptech: a car distribution and e-commerce system.' },
          { title: 'HanoiWaterWatch', text: 'An IoT system with a mobile app that monitors water pollution through a network of sensors.' },
        ],
        skills: ['Python', 'C/C++', 'Java', 'Algorithms', 'Logical thinking', 'Software engineering', 'Computer science', 'Artificial intelligence'],
        strengths: ['Mathematics', 'Physics', 'Computer Science', 'Programming', 'Logical thinking', 'Academic mentoring', 'Foundation reinforcement', 'Vietnamese national curriculum'],
        philosophy: [
          'I believe students can improve when they meet knowledge through the right method and at a pace that suits them.',
          'Rather than only showing how to memorize formulas or finish exercises, I help students understand what is really going on, think logically, spot the gaps in their knowledge and gradually learn to solve problems on their own.',
        ],
        teaches: {
          math: 'National curriculum, Grades 1 to 12', physics: 'National curriculum, Grades 6 to 12', 'computer-science': 'National curriculum, Grades 6 to 12',
          programming: 'Python, C/C++, Java', logic: 'Grades 1 to 9',
        },
        experience: [],
        cases: [
          { subject: 'Grade 7 Mathematics', format: 'One-to-one, in person', duration: '6 months', before: '6.0+', after: '9.0+', text: 'Rebuilding foundations, planning revision and practising mathematical reasoning level by level.' },
          { subject: 'Grade 9 Physics', format: 'One-to-one, online', duration: '3 months', before: '7.0', after: '9.0+', text: 'Organizing knowledge, understanding what formulas mean and forming a reliable way to solve problems.' },
        ],
      },
      nguyen: {
        name: 'Huỳnh Lâm Nguyên',
        shortName: 'Lâm Nguyên',
        role: 'Co-founder | Cambridge & Academic Mentor',
        born: '',
        summary: 'Twelve years at VAS, combining the Vietnamese and Cambridge programs. Strong in mathematics, chemistry, English and academic communication.',
        focus: 'Maths, Chemistry, English, Biology, Computer Science, Business, bilingual and Cambridge',
        highlights: ['12 years of Vietnamese and Cambridge programs at VAS', '5 A* at IGCSE; 1 A* and 2 A at A-Level', 'TEDxUIT HCM 2026 speaker'],
        education: [
          { title: 'Ho Chi Minh City University of Technology (HCMUT), VNU-HCM', text: 'Computer Science – Artificial Intelligence, 2024–2028. GPA 3.3/4.0' },
          { title: 'Vietnam Australia International School (VAS)', text: '2012–2024. Completed the Vietnamese general education program combined with the Cambridge international program' },
        ],
        achievements: ['IELTS Overall 7.5', 'TEDxUIT HCM 2026 speaker', 'Experience in event organization', 'Experience in charity projects and community activities'],
        volunteering: [],
        projects: [],
        skills: ['Academic communication', 'Public speaking', 'Critical thinking', 'Problem-solving', 'Personalized study planning', 'Educational technology', 'Zoom', 'Google Meet', 'Notion'],
        strengths: ['Cambridge Mathematics', 'Chemistry', 'English', 'Biology', 'Business', 'Computer Science', 'Cambridge IGCSE', 'Cambridge AS & A-Level', 'International academic mentoring'],
        philosophy: [
          'I want to combine what the Vietnamese and Cambridge programs taught me with logical thinking and clear communication, to help students understand deeply, improve their results and learn to study independently.',
          'Students do not only need someone to explain the material. They also need someone who listens, understands and helps them find a way of studying that suits them.',
        ],
        teaches: {
          math: 'Bilingual, Cambridge Primary to A-Level', chemistry: 'National, bilingual, IGCSE, A-Level', english: 'National, bilingual, IGCSE',
          biology: 'IGCSE', 'computer-science': 'IGCSE', business: 'A-Level',
        },
        experience: [],
        cases: [],
      },
      ngan: {
        name: 'Nguyễn Gia Ngân',
        shortName: 'Gia Ngân',
        role: 'Tutor | Mathematics, Physics, English, IELTS and SAT Math',
        born: 'Born in 2008',
        summary: 'Top entrant in Artificial Intelligence, in the joint program of HCMUT and UTS. Teaches Mathematics, Physics and English from Grade 1 to Grade 12, tutors IELTS one-to-one with a focus on Writing, and also takes SAT Math.',
        focus: 'Mathematics, Physics and English from Grade 1 to Grade 12, IELTS with a focus on Writing, SAT Math',
        highlights: ['Top entrant in Artificial Intelligence, HCMUT × UTS', 'Physics major at the High School for the Gifted', 'Tutoring IELTS Writing one-to-one since 09/2025'],
        education: [
          { title: 'Ho Chi Minh City University of Technology (HCMUT), VNU-HCM', text: 'Bachelor of Artificial Intelligence, joint program with the University of Technology Sydney (Australia), from 2026. Top entrant: 99.28/100' },
          { title: 'High School for the Gifted (PTNK), VNU-HCM', text: '2023–2026. Specialized Physics class, Grade 12 GPA: 9.8/10' },
        ],
        achievements: [
          'Top entrant in Artificial Intelligence, HCMUT × UTS, 2026',
          'IELTS Academic 8.0',
          'SAT 1560/1600',
          'VNU-HCM competency assessment 1008/1200',
          'National High School Graduation Exam 27.75/30 in Mathematics, Physics and English',
          'Top 7 in specialized Physics and Top 12 citywide, Ho Chi Minh City Grade 10 entrance exam, 2023',
          'Offers from the National University of Singapore (NUS College) and the University of Technology Sydney',
        ],
        volunteering: [
          { title: 'The Gifted Battlefield, Physics team, 07/2023–09/2025', text: 'Co-organized a free Grade 10 mock entrance exam for more than 200 Grade 9 students. Ran workshops, mentoring and advice for more than 400 students a year.' },
          { title: 'Founder of Tí Hon Project, since 06/2025', text: 'Leads a team of 10 that has raised more than 25 million VND for visually impaired children.' },
          { title: 'Summer volunteering 2025', text: 'Organized tours of historical sites and raised more than 10 million VND for children in need.' },
        ],
        projects: [
          { title: 'PRISE research internship at HCMUT, 06/2024–09/2024', text: 'Led a team of 3 to design and simulate an ALU. Co-organized 8 workshops for more than 300 students.' },
        ],
        skills: ['C1 academic English', 'Marking Writing against the IELTS criteria', 'Writing materials in LaTeX', 'Visual learning materials', 'Classroom teaching and workshops'],
        strengths: ['IELTS, all four skills', 'IELTS Writing', 'SAT Math', 'Mathematics, Grades 1 to 12', 'Physics, Grades 1 to 12', 'English, Grades 1 to 12'],
        philosophy: [
          'Understand the essence: explain why an answer is right or wrong instead of memorizing patterns.',
          'Make it personal: adjust the content to the student’s level, goals and pace.',
          'Study independently for good: an error log and a checklist so students can correct their own work.',
        ],
        teaches: { math: 'SAT Math, Grades 1 to 12', physics: 'Grades 1 to 12', english: 'IELTS, Grades 1 to 12' },
        experience: [
          { title: 'IELTS Writing, one-to-one, since 09/2025', text: 'Marks Task 1 and Task 2 against the four IELTS criteria and shows which mistakes cost points. Teaches outlining and developing arguments, and builds sentence patterns and vocabulary by topic.' },
          { title: 'IELTS, one-to-one', text: 'Plans around the target band, practises with realistic tests and reviews mistakes after every lesson.' },
          { title: 'Grade 8 English, one-to-one', text: 'Strengthens the grammar and vocabulary of the school program and practises for tests and term exams.' },
        ],
        cases: [],
      },
    },
  },

  results: {
    before: 'At the start', after: 'After tutoring', scale: 'Score out of 10',
    tutorLabel: 'Tutor', formatLabel: 'Format', durationLabel: 'Duration', focusLabel: 'Focus',
    disclaimer: 'These are real cases of students taught by our tutor. Each student’s results depend on many factors, and these examples are not a promise of grades for every student.',
  },

  faq: {
    title: 'Questions and answers',
    text: 'What parents and students usually want to know before they begin.',
    groups: [
      {
        title: 'Grades, subjects and curricula',
        items: [
          { title: 'Which grades does D&N Academy accept?', text: 'We take requests from Grade 1 to Grade 12, covering the Vietnamese national, bilingual and Cambridge curricula. The exact grade and subject are confirmed when we talk, so we can be sure the tutor has the right expertise.' },
          { title: 'Which subjects do you teach?', text: 'Mathematics, Physics, Chemistry, Biology, English, Computer Science, programming, Business and logical thinking, for the Vietnamese national, bilingual or Cambridge curriculum. We also prepare students for IELTS and SAT Math. Each tutor only takes subjects within their own expertise, so the exact subject is confirmed when we talk and also depends on the schedule.' },
          { title: 'Do you accept Vinschool students?', text: 'Yes. Vinschool students are a priority for us. Nguyễn Tấn Đạt studied at Vinschool Central Park High School and knows the pace and the test pressure. D&N Academy is an independent team and is not part of Vinschool.' },
          { title: 'Which areas do you teach in?', text: 'Vinhomes Central Park, Vinhomes Golden River and the areas nearby: District 1, District 2, District 4 and Bình Thạnh. For now we do not take students outside these areas. The exact schedule depends on location and the tutor’s time.' },
          { title: 'Do you support Cambridge Primary and Lower Secondary?', text: 'Yes. At these levels we focus on mathematics foundations, academic English terms and study habits, so students are ready for IGCSE. Content is agreed around your child’s school program.' },
          { title: 'Do you support Cambridge IGCSE and A-Level?', text: 'Yes. Huỳnh Lâm Nguyên earned 5 A* at IGCSE, and 1 A* and 2 A at A-Level. Which subjects we can take depends on tutor expertise, the exam board, the syllabus code and the time left before the exam. Please mention these when you register.' },
          { title: 'Can a student who has fallen far behind register?', text: 'Of course. The first conversation helps us find where the gaps begin. The plan goes back to that point before catching up with class, so the first stage may take some patience.' },
        ],
      },
      {
        title: 'Lessons and tutors',
        items: [
          { title: 'What does the learning process look like?', text: 'The tutor finds out about the student’s foundations and study habits, sets a personal plan, then combines explanation with practice. After each stage they look back at the mistakes together and adjust. The goal is a student who can study independently and needs the tutor less and less.' },
          { title: 'Can we choose the tutor?', text: 'Yes. In the form you can choose Nguyễn Tấn Đạt, Huỳnh Lâm Nguyên, Nguyễn Gia Ngân, or ask for advice. If another tutor suits the subject better, we will explain why and let your family decide.' },
          { title: 'Do you teach online?', text: 'Yes. Online lessons suit students within our teaching areas who need a more flexible schedule. One of the cases in Tấn Đạt’s record, Grade 9 Physics, was taught entirely online.' },
          { title: 'Can parents follow the student’s progress?', text: 'Yes. The tutor talks with parents about what has been covered, what is still weak and what comes next. How and how often is agreed at the start, based on what your family prefers.' },
          { title: 'Do you guarantee grades?', text: 'No. Grades depend on foundations, time, the student’s effort and the exam itself, so a guarantee would not be honest. What we can do is teach what your child actually needs, follow the process closely and be truthful about progress.' },
        ],
      },
      {
        title: 'Fees and registration',
        items: [
          { title: 'How do we book a trial lesson?', text: 'A parent or student presses Book a trial lesson and fills in the form. Đạt or Nguyên gets in touch to understand the needs and set a time. After the lesson, if it feels right, we agree on goals, schedule and fees. Sending the form does not commit you to anything.' },
          { title: 'What should we prepare for the trial lesson?', text: 'Grade, school and curriculum, the subjects that need support and recent scores, what the student finds hardest, free time during the week and the preferred lesson format.' },
          { title: 'How are fees calculated?', text: 'Fees are discussed individually once we understand your needs, because they depend on the subject, curriculum, grade, format and number of lessons per week. We state them clearly so your family can decide before starting.' },
        ],
      },
    ],
  },

  final: {
    title: 'Try one lesson, then decide.',
    text: 'Signing up does not commit you to more lessons.',
    direct: 'Contact us directly', phone: 'Phone', email: 'Email',
  },
  footer: {
    intro: 'Personalized tutoring and academic mentoring for the Vietnamese, bilingual and Cambridge curricula.',
    disclosure: 'D&N Academy is an independent tutoring and academic mentoring team. It is not part of, or an official representative of, Vinschool, Vinhomes, Cambridge or Ho Chi Minh City University of Technology.',
  },
  notFound: { title: 'We couldn’t find this page', text: 'The link may have changed or no longer exists.', back: 'Back to home' },

  form: {
    title: 'Book a trial lesson',
    text: 'Tell us the grade and the subjects. Đạt or Nguyên will get back to you to set a time for the trial lesson.',
    close: 'Close',
    requiredNote: 'Fields marked * are required.',
    labels: {
      registrant: 'I am a', name: 'Contact’s full name', phone: 'Phone / Zalo', grade: 'Grade', curriculum: 'Curriculum',
      subjects: 'Subjects that need support', email: 'Email', school: 'School', area: 'Lesson area',
      tutor: 'Preferred tutor', mode: 'Lesson format', schedule: 'Preferred times',
      goals: 'Learning goals', difficulty: 'Current difficulties', note: 'Additional notes', isMinor: 'I am under 18',
      guardianName: 'Parent or guardian’s full name', guardianPhone: 'Parent or guardian’s phone',
      guardianPermission: 'My parent or guardian agreed that I can share this contact.',
    },
    guardianNote: 'For students under 18, we need to be able to reach a parent or guardian.',
    more: 'Add details for a better trial lesson (optional)',
    choose: 'Choose',
    otherArea: 'Near the areas above',
    placeholders: { phone: '09xx xxx xxx', schedule: 'E.g. Tuesday and Thursday after 7 pm', difficulty: 'E.g. understands in class but makes mistakes in tests' },
    options: {
      registrant: { parent: 'Parent', student: 'Student' },
      curriculum: {
        moet: 'Vietnamese national', bilingual: 'Bilingual', 'cambridge-primary': 'Cambridge Primary',
        'cambridge-lower-secondary': 'Cambridge Lower Secondary', igcse: 'Cambridge IGCSE', 'a-level': 'Cambridge AS & A-Level', other: 'Other curriculum',
      },
      subject: {
        math: 'Mathematics', physics: 'Physics', chemistry: 'Chemistry', biology: 'Biology', english: 'English',
        'computer-science': 'Computer Science', programming: 'Programming', business: 'Business Studies', logic: 'Logical Thinking',
        science: 'Science', other: 'Other subject',
      },
      tutor: { dat: 'Nguyễn Tấn Đạt', nguyen: 'Huỳnh Lâm Nguyên', ngan: 'Nguyễn Gia Ngân', advise: 'Please advise' },
      mode: { offline: 'In person', online: 'Online', flexible: 'Flexible' },
      goal: {
        foundation: 'Strengthen foundations', grades: 'Improve grades', 'catch-up': 'Catch up after falling behind', advance: 'Advanced study',
        tests: 'Prepare for tests', 'cambridge-exam': 'Prepare for Cambridge exams', 'study-skills': 'Develop study skills',
        logic: 'Develop logical thinking', other: 'Other goal',
      },
    },
    grade: { prefix: 'Grade', other: 'Other' },
    consent: ['I agree that D&N Academy may use these details to contact and advise me, under the', 'Privacy policy'],
    submit: 'Book a trial lesson',
    sending: 'Sending…',
    honeypot: 'Leave this empty',
    successTitle: 'Thank you for booking a trial lesson!',
    successText: 'Your details have been saved. Đạt or Nguyên will get back to you to set a time for the lesson.',
    fieldErrors: {
      required: 'Please fill this in.', phone: 'This phone number looks wrong. Example: 0901 234 567, or +65 for other countries.',
      email: 'This email address looks wrong.', long: 'This is too long.', invalid: 'This choice is not valid.',
    },
    errors: {
      validation: 'A few fields need to be completed or corrected.',
      rate: 'You have sent several requests in a short time. Please try again in an hour.',
      spam: 'The request was not sent. Please check your details and press send again.',
      server: 'We could not save your registration. Your details are still here; please try again in a few minutes.',
      network: 'Could not connect. Check your network and send again; your details are still here.',
    },
  },

  privacy: [
    { title: 'What we collect', text: 'When you send the registration form we store what you enter: the contact’s name and phone number, grade, curriculum and subjects, plus any optional details you choose to give. For students under 18 we also store a parent or guardian’s contact details. We do not ask for identity documents, health information or payment details.' },
    { title: 'How we use it', text: 'Only to contact you, give advice and arrange lessons. We do not sell your information or use it for third-party advertising.' },
    { title: 'Who can see it', text: 'The two founders of D&N Academy, through a password-protected admin area. Data is stored on the infrastructure of our website and database hosting providers; if we turn on email or spreadsheet notifications, those services also process part of it.' },
    { title: 'Protection and retention', text: 'Access is limited and important changes are logged. We keep information for as long as it is needed for advice and lessons, and delete it when you ask or when it is no longer needed.' },
    { title: 'Browser storage', text: 'A partly completed form is kept temporarily in your browser tab and is cleared when you close the tab or send the form. The website uses no tracking cookies. To prevent spam we temporarily keep a hashed form of the IP address, not the address itself.' },
    { title: 'Your rights', text: 'You can ask to see, correct or delete your or your child’s information, and withdraw consent at any time, by replying when we contact you or by sending a request through the registration form.' },
  ],
  terms: [
    { title: 'About this website', text: 'This website introduces D&N Academy, an independent tutoring and academic mentoring team, and receives trial lesson bookings. Vinschool, Vinhomes, Cambridge, VAS, HCMUT and other organizations are named only to describe educational backgrounds or locations. No partnership or endorsement is implied.' },
    { title: 'Trial lesson bookings', text: 'Sending the form is a request to be contacted. It is not a teaching contract and costs nothing. Student intake, subjects, schedule and fees are agreed separately between the family and D&N Academy.' },
    { title: 'Learning results', text: 'The cases on this website are real examples, not promises. Each student’s results depend on many factors.' },
    { title: 'Information you provide', text: 'Please give accurate information, and share other people’s details only with their agreement. Students under 18 need permission from a parent or guardian.' },
    { title: 'Content', text: 'The content and identity of D&N Academy belong to D&N Academy. Illustrative photos belong to their authors under the licences shown on the page.' },
    { title: 'Changes', text: 'We may update these terms when the service changes. The latest version is always on this page.' },
  ],
};
