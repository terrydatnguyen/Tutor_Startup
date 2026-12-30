import {
  areaLabels, curriculumLabels, goalLabels, modeLabels, registrantLabels, subjectLabels, tutorLabels,
} from '@/lib/labels';
import type { Curriculum, Goal, LeadErrorCode, Mode, Registrant, Subject, Tutor } from '@/lib/lead';
import type { PageKey } from '@/lib/routes';
import type { PersonKey } from './facts';

type TextItem = { title: string; text: string };
type PersonText = {
  name: string; shortName: string; role: string; born: string; summary: string;
  /** The back of the card: what this person takes, and up to three things worth knowing first. */
  focus: string; highlights: string[];
  education: TextItem[]; achievements: string[]; volunteering: TextItem[]; projects: TextItem[];
  skills: string[]; strengths: string[]; philosophy: string[];
  /** Subjects this person takes, and for which curriculum. */
  teaches: Partial<Record<Subject, string>>;
  experience: TextItem[];
  cases: { subject: string; format: string; duration: string; before: string; after: string; text: string }[];
};

export const vi = {
  meta: {
    home: {
      title: 'D&N Academy – Gia sư 1 kèm 1 cho học sinh Vinhomes Central Park, Golden River',
      description: 'Gia sư 1 kèm 1 từ lớp 1 đến lớp 12, chương trình Bộ GD&ĐT, song ngữ và Cambridge. Nhận lớp tại Vinhomes Central Park, Golden River, Quận 1, Quận 2, Quận 4 và Bình Thạnh.',
    },
    records: { title: 'Hồ sơ gia sư', description: 'Học vấn, điểm số, học bổng và kinh nghiệm giảng dạy của Nguyễn Tấn Đạt, Huỳnh Lâm Nguyên và Nguyễn Gia Ngân.' },
    // story: { title: 'Câu chuyện của Đạt và Nguyên', description: 'Một người từ Vinschool, một người từ VAS và Cambridge: câu chuyện của hai nhà sáng lập D&N Academy.' },
    faq: { title: 'Hỏi đáp', description: 'Giải đáp về khối lớp, chương trình, cách học, học phí và quy trình đăng ký tại D&N Academy.' },
    privacy: { title: 'Chính sách bảo mật', description: 'Cách D&N Academy thu thập, sử dụng và bảo vệ thông tin đăng ký.' },
    terms: { title: 'Điều khoản sử dụng', description: 'Điều khoản sử dụng website D&N Academy.' },
  } satisfies Record<PageKey, { title: string; description: string }>,

  nav: { home: 'Trang chủ', records: 'Hồ sơ', /* story: 'Câu chuyện', */ faq: 'Hỏi đáp' },
  ui: { skip: 'Đến nội dung chính', mainNav: 'Điều hướng chính', otherLang: 'English', otherLangShort: 'EN', pause: 'Dừng chuyển động', play: 'Bật chuyển động' },
  slogan: 'Vượt qua điểm số. Vượt qua giới hạn.',

  hero: {
    title: ['Hai con đường học.', 'Một hành trình cùng em.'],
    cta: 'Đăng ký học thử',
  },
  story: {
    intro: {
      title: 'Câu chuyện của Đạt và Nguyên',
      text: 'Đạt theo chương trình Việt Nam ở Vinschool và học thêm lập trình. Nguyên học ở VAS suốt mười hai năm, vừa chương trình Việt Nam vừa Cambridge.',
    },
    chapters: {
      dat: {
        title: 'Đạt đi dạy từ khi còn là học sinh.',
        caption: 'Tranh minh họa: một lớp học hè ở Bảo Lộc.',
        moments: [
          { title: '2023', text: 'Vào THPT Vinschool Central Park. Cùng năm, đoạt giải Ba học sinh giỏi Ngữ văn cấp Quận.' },
          { title: '2024', text: 'Dạy tình nguyện cho trẻ em vùng đồng bào dân tộc thiểu số ở Bình Thuận.' },
          { title: '2025', text: 'Lên Bảo Lộc, Lâm Đồng để dạy học và tổ chức sinh hoạt hè cho trẻ em.' },
          { title: '2026', text: 'Tốt nghiệp THPT với 26.25/30 ba môn Toán, Vật lý, Tin học.' },
        ],
      },
      nguyen: {
        title: 'Nguyên đi mười hai năm với hai chương trình.',
        caption: 'Tranh minh họa: một sân khấu trước giờ diễn thuyết.',
        moments: [
          { title: '2012', text: 'Bắt đầu học tại Vietnam Australia International School (VAS).' },
          { title: 'IGCSE', text: 'Đạt 5 A* ở Biology, Chemistry, Computer Science, Mathematics và Physics.' },
          { title: 'A-Level', text: 'Đạt A* Chemistry, A Mathematics và A Business.' },
          { title: '2024', text: 'Hoàn thành chương trình phổ thông ở VAS và vào Đại học Bách khoa TP.HCM.' },
          { title: '2026', text: 'Là diễn giả tại TEDxUIT HCM.' },
        ],
      },
    },
    meet: {
      title: 'Hai con đường gặp nhau ở Bách khoa.',
      text: 'Cùng ngành Khoa học Máy tính – Trí tuệ Nhân tạo, cùng thích dạy và học. Đạt hiểu áp lực kiểm tra ở trường Việt Nam. Nguyên hiểu cách đọc đề, trình bày và ôn syllabus Cambridge. Ghép hai phần đó lại, hai người lập D&N Academy với ba điều thống nhất từ đầu:',
      beliefs: [
        { title: 'Bắt đầu từ chỗ em vướng', text: 'Tìm hiểu năng lực, mục tiêu và khó khăn của em trước, rồi mới lên kế hoạch học.' },
        { title: 'Hiểu rồi mới luyện nhanh', text: 'Nắm lý do và bản chất của bài, sau đó mới tăng độ khó và tốc độ.' },
        { title: 'Cần gia sư ít dần', text: 'Đích đến là em tự học được, tự lập luận và tin vào cách giải của mình.' },
      ],
      records: 'Xem hồ sơ của hai người',
    },
  },
  areas: areaLabels,
  subjects: {
    title: 'Em cần học môn nào?',
    note: 'Bấm vào một môn để đăng ký học thử. Môn và lịch cụ thể được xác nhận khi trao đổi.',
    order: ['math', 'physics', 'chemistry', 'english', 'biology', 'computer-science', 'programming', 'logic', 'business'] as Subject[],
  },
  team: {
    title: 'Hai người lập ra D&N Academy',
    tutors: 'Gia sư cùng dạy',
    open: 'Xem hồ sơ',
  },
  places: {
    title: 'Nhận lớp quanh sông Sài Gòn',
    text: 'Hai khu Vinhomes và các quận ngay bên cạnh. Hiện chúng tôi chưa nhận lớp ở xa hơn.',
    caption: 'Sơ đồ minh họa, không theo tỉ lệ.',
  },
  trial: {
    title: 'Từ lúc đăng ký đến buổi học thử',
    steps: [
      { title: 'Đăng ký', text: 'Điền lớp, môn học, khu vực và khung giờ em rảnh.' },
      { title: 'Trao đổi', text: 'Đạt hoặc Nguyên liên hệ để hiểu chương trình em đang học và chỗ em còn vướng.' },
      { title: 'Học thử', text: 'Em học thử với gia sư hợp với môn và chương trình của mình.' },
      { title: 'Quyết định', text: 'Thấy hợp thì hai bên mới thống nhất lộ trình, lịch học và học phí.' },
    ],
  },

  people: {
    records: { founder: 'Đồng sáng lập', tutor: 'Gia sư', focus: 'Nhận dạy', highlights: 'Điểm nổi bật', all: 'Tất cả hồ sơ' },
    scores: { ielts: 'IELTS', sat: 'SAT', aptitude: 'ĐGNL ĐHQG', gpa: 'GPA THPT', exam: 'Thi THPT' },
    registerWith: 'cùng',
    placeholder: 'Ảnh chân dung sẽ được cập nhật',
    headings: {
      cambridge: 'Cambridge',
      gpaYears: 'Điểm trung bình từng năm', grade: 'Lớp', exam: 'Thi tốt nghiệp THPT quốc gia',
      scholarships: 'Học bổng đại học', education: 'Học vấn', achievements: 'Thành tích học thuật', teaching: 'Kinh nghiệm giảng dạy',
      volunteering: 'Tình nguyện và cộng đồng', projects: 'Dự án công nghệ', skills: 'Kỹ năng', philosophy: 'Quan điểm giảng dạy',
      strengths: 'Có thể dạy', strengthsNote: 'Môn học và lịch dạy cụ thể được xác nhận khi trao đổi.',
    },
    list: {
      dat: {
        name: 'Nguyễn Tấn Đạt',
        shortName: 'Tấn Đạt',
        role: 'Co-founder | STEM & Academic Mentor',
        born: 'Sinh năm 2008',
        summary: 'Cựu học sinh Vinschool Central Park, mạnh về Toán, Vật lý và lập trình. Đã trực tiếp dạy kèm 1 kèm 1 cả online lẫn trực tiếp.',
        focus: 'Toán, Vật lý, Tin học, lập trình và tư duy logic, chương trình Bộ GD&ĐT',
        highlights: ['Cựu học sinh THPT Vinschool Central Park', 'Đã kèm Toán lớp 7 và Vật lý lớp 9', 'Học bổng 100% VGU và UEF'],
        education: [
          { title: 'Đại học Bách khoa – ĐHQG TP.HCM (HCMUT)', text: 'Khoa học Máy tính – Trí tuệ Nhân tạo' },
          { title: 'RAISE Lab – Responsible AI & Software Engineering Lab', text: 'Thành viên nhóm nghiên cứu của TS. Lê Xuân Bách' },
          { title: 'THPT Vinschool Central Park', text: '2023–2026' },
          { title: 'Advanced Diploma in Software Engineering (ADSE), Aptech', text: 'Hoàn thành chương trình đào tạo lập trình viên quốc tế và đồ án tốt nghiệp' },
        ],
        achievements: [
          'IELTS Academic Overall 7.0',
          'Giải Ba kỳ thi học sinh giỏi Ngữ văn cấp Quận, năm 2023',
          'Thành viên đội tuyển học sinh giỏi Tin học Vinschool Central Park',
          'Tham gia các kỳ thi học sinh giỏi Tin học cấp Thành phố và cấp Cụm',
        ],
        volunteering: [
          { title: 'Tháng 6/2024, Bình Thuận', text: 'Tham gia giảng dạy tình nguyện cho trẻ em vùng đồng bào dân tộc thiểu số.' },
          { title: 'Tháng 8/2025, Bảo Lộc, Lâm Đồng', text: 'Tham gia giảng dạy, hỗ trợ giáo dục và tổ chức sinh hoạt hè cho trẻ em.' },
        ],
        projects: [
          { title: 'Automotive Platform', text: 'Đồ án tốt nghiệp chương trình ADSE tại Aptech, phát triển hệ thống phân phối và thương mại điện tử ô tô.' },
          { title: 'HanoiWaterWatch', text: 'Hệ thống IoT kết hợp ứng dụng di động nhằm giám sát ô nhiễm nguồn nước thông qua mạng lưới cảm biến.' },
        ],
        skills: ['Python', 'C/C++', 'Java', 'Thuật toán', 'Tư duy logic', 'Kỹ thuật phần mềm', 'Khoa học máy tính', 'Trí tuệ nhân tạo'],
        strengths: ['Toán học', 'Vật lý', 'Tin học', 'Lập trình', 'Tư duy logic', 'Cố vấn học tập', 'Củng cố nền tảng', 'Chương trình Bộ GD&ĐT'],
        philosophy: [
          'Tôi tin rằng học sinh có thể tiến bộ khi được tiếp cận kiến thức theo đúng phương pháp và tốc độ phù hợp với bản thân.',
          'Thay vì chỉ hướng dẫn cách ghi nhớ công thức hoặc hoàn thành bài tập, tôi tập trung giúp học sinh hiểu bản chất vấn đề, xây dựng tư duy logic, nhận diện lỗ hổng kiến thức và từng bước phát triển khả năng giải quyết vấn đề độc lập.',
        ],
        teaches: {
          math: 'Bộ GD&ĐT, lớp 1 đến 12', physics: 'Bộ GD&ĐT, THCS và THPT', 'computer-science': 'Bộ GD&ĐT, THCS và THPT',
          programming: 'Python, C/C++, Java', logic: 'Tiểu học và THCS',
        },
        experience: [],
        cases: [
          { subject: 'Toán lớp 7', format: '1 kèm 1, trực tiếp', duration: '6 tháng', before: '6.0+', after: '9.0+', text: 'Tập trung củng cố kiến thức nền, xây dựng lộ trình ôn tập và rèn luyện tư duy giải toán theo từng mức độ.' },
          { subject: 'Vật lý lớp 9', format: '1 kèm 1, online', duration: '3 tháng', before: '7.0', after: '9.0+', text: 'Hệ thống hóa kiến thức, giúp học sinh hiểu bản chất công thức và hình thành phương pháp giải bài phù hợp.' },
        ],
      },
      nguyen: {
        name: 'Huỳnh Lâm Nguyên',
        shortName: 'Lâm Nguyên',
        role: 'Co-founder | Cambridge & Academic Mentor',
        born: '',
        summary: 'Mười hai năm tại VAS với chương trình Việt Nam kết hợp Cambridge. Mạnh về Toán, Hóa học, Tiếng Anh và giao tiếp học thuật.',
        focus: 'Toán, Hóa, Tiếng Anh, Sinh, Tin học, Business, chương trình song ngữ và Cambridge',
        highlights: ['12 năm học chương trình Việt Nam và Cambridge tại VAS', '5 A* IGCSE; A-Level 1 A*, 2 A', 'Diễn giả TEDxUIT HCM 2026'],
        education: [
          { title: 'Đại học Bách khoa – ĐHQG TP.HCM (HCMUT)', text: 'Khoa học Máy tính – Trí tuệ Nhân tạo, 2024–2028. GPA 3.3/4.0' },
          { title: 'Vietnam Australia International School (VAS)', text: '2012–2024. Hoàn thành chương trình giáo dục phổ thông Việt Nam kết hợp chương trình quốc tế Cambridge' },
        ],
        achievements: [
          'IELTS Overall 7.5',
          'Diễn giả TEDxUIT HCM 2026',
          'Kinh nghiệm tổ chức sự kiện',
          'Kinh nghiệm tham gia các dự án từ thiện và hoạt động cộng đồng',
        ],
        volunteering: [],
        projects: [],
        skills: ['Giao tiếp học thuật', 'Nói trước công chúng', 'Tư duy phản biện', 'Giải quyết vấn đề', 'Lập kế hoạch học tập cá nhân', 'Công nghệ giáo dục', 'Zoom', 'Google Meet', 'Notion'],
        strengths: ['Cambridge Mathematics', 'Hóa học', 'Tiếng Anh', 'Sinh học', 'Business', 'Computer Science', 'Cambridge IGCSE', 'Cambridge AS & A-Level', 'Cố vấn học tập quốc tế'],
        philosophy: [
          'Tôi mong muốn kết hợp nền tảng kiến thức từ chương trình giáo dục Việt Nam và Cambridge cùng tư duy logic, khả năng giao tiếp và truyền đạt để giúp học sinh hiểu sâu vấn đề, nâng cao kết quả học tập và phát triển khả năng tự học.',
          'Mỗi học sinh không chỉ cần một người giải thích kiến thức, mà còn cần một người đồng hành có thể lắng nghe, thấu hiểu và giúp các em tìm ra phương pháp học phù hợp.',
        ],
        teaches: {
          math: 'Song ngữ, Cambridge Primary đến A-Level', chemistry: 'Bộ GD&ĐT, song ngữ, IGCSE, A-Level', english: 'Bộ GD&ĐT, song ngữ, IGCSE',
          biology: 'IGCSE', 'computer-science': 'IGCSE', business: 'A-Level',
        },
        experience: [],
        cases: [],
      },
      ngan: {
        name: 'Nguyễn Gia Ngân',
        shortName: 'Gia Ngân',
        role: 'Gia sư | Toán, Vật lý, Tiếng Anh, IELTS và SAT Math',
        born: 'Sinh năm 2008',
        summary: 'Thủ khoa đầu vào ngành Trí tuệ Nhân tạo, chương trình liên kết Bách khoa × UTS. Dạy Toán, Vật lý và Tiếng Anh từ lớp 1 đến lớp 12, kèm 1 kèm 1 IELTS chuyên sâu Writing và nhận dạy thêm SAT Math.',
        focus: 'Toán, Vật lý, Tiếng Anh từ lớp 1 đến lớp 12, IELTS chuyên sâu Writing, SAT Math',
        highlights: ['Thủ khoa đầu vào Trí tuệ Nhân tạo, Bách khoa × UTS', 'Cựu học sinh chuyên Lý, Phổ thông Năng khiếu', 'Đang kèm 1 kèm 1 IELTS Writing từ 09/2025'],
        education: [
          { title: 'Đại học Bách khoa – ĐHQG TP.HCM (HCMUT)', text: 'Cử nhân Trí tuệ Nhân tạo, chương trình liên kết với University of Technology Sydney (Úc), từ 2026. Thủ khoa đầu vào: 99.28/100' },
          { title: 'Trường Phổ thông Năng khiếu – ĐHQG TP.HCM', text: '2023–2026. Lớp chuyên Vật lý, GPA lớp 12: 9.8/10' },
        ],
        achievements: [
          'Thủ khoa đầu vào ngành Trí tuệ Nhân tạo, Đại học Bách khoa × UTS, năm 2026',
          'IELTS Academic 8.0',
          'SAT 1560/1600',
          'Đánh giá năng lực ĐHQG-HCM 1008/1200',
          'Thi tốt nghiệp THPT quốc gia 27.75/30 ba môn Toán, Vật lý, Tiếng Anh',
          'Top 7 chuyên Vật lý, Top 12 toàn thành phố, kỳ thi tuyển sinh lớp 10 TP.HCM năm 2023',
          'Thư mời từ National University of Singapore (NUS College) và University of Technology Sydney',
        ],
        volunteering: [
          { title: 'The Gifted Battlefield, nhóm chuyên Vật lý, 07/2023–09/2025', text: 'Đồng tổ chức kỳ thi thử miễn phí vào lớp 10 cho hơn 200 học sinh lớp 9. Tổ chức workshop, mentoring, tư vấn cho hơn 400 học sinh mỗi năm.' },
          { title: 'Founder Tí Hon Project, từ 06/2025', text: 'Dẫn dắt nhóm 10 người, gây quỹ hơn 25 triệu đồng cho trẻ khiếm thị.' },
          { title: 'Tình nguyện hè 2025', text: 'Tổ chức tour di tích lịch sử, gây quỹ hơn 10 triệu đồng cho trẻ em khó khăn.' },
        ],
        projects: [
          { title: 'PRISE, thực tập nghiên cứu tại Đại học Bách khoa, 06/2024–09/2024', text: 'Trưởng nhóm 3 người thiết kế, mô phỏng bộ ALU. Đồng tổ chức 8 workshop cho hơn 300 học sinh.' },
        ],
        skills: ['Tiếng Anh học thuật C1', 'Chấm chữa Writing theo tiêu chí IELTS', 'Soạn tài liệu bằng LaTeX', 'Thiết kế học liệu trực quan', 'Đứng lớp và dẫn workshop'],
        strengths: ['IELTS 4 kỹ năng', 'IELTS Writing', 'SAT Math', 'Toán lớp 1 đến 12', 'Vật lý lớp 1 đến 12', 'Tiếng Anh lớp 1 đến 12'],
        philosophy: [
          'Hiểu bản chất: giải thích vì sao đúng, vì sao sai thay vì học thuộc mẫu.',
          'Cá nhân hóa: điều chỉnh nội dung theo trình độ, mục tiêu và tốc độ tiếp thu.',
          'Tự học bền vững: sổ lỗi sai và checklist để học sinh tự sửa bài.',
        ],
        teaches: { math: 'SAT Math, lớp 1 đến 12', physics: 'Lớp 1 đến 12', english: 'IELTS, lớp 1 đến 12' },
        experience: [
          { title: 'IELTS Writing, 1 kèm 1, từ 09/2025', text: 'Chấm chữa Task 1 và Task 2 theo 4 tiêu chí chấm IELTS, chỉ rõ lỗi làm mất điểm. Hướng dẫn lập dàn ý, phát triển luận điểm, xây kho cấu trúc câu và từ vựng theo chủ đề.' },
          { title: 'IELTS, 1 kèm 1', text: 'Xây lộ trình theo band mục tiêu, luyện đề sát đề thật và phân tích lỗi sau mỗi buổi.' },
          { title: 'Tiếng Anh lớp 8, 1 kèm 1', text: 'Củng cố ngữ pháp, từ vựng bám sát chương trình, rèn kỹ năng làm bài kiểm tra và thi học kỳ.' },
        ],
        cases: [],
      },
    } as Record<PersonKey, PersonText>,
  },

  results: {
    before: 'Ban đầu', after: 'Sau khi học', scale: 'Thang điểm 10',
    tutorLabel: 'Gia sư', formatLabel: 'Hình thức', durationLabel: 'Thời gian', focusLabel: 'Trọng tâm',
    disclaimer: 'Những kết quả trên là các trường hợp học sinh từng được gia sư hướng dẫn. Kết quả của mỗi học sinh phụ thuộc vào nhiều yếu tố và không phải cam kết điểm số cho tất cả học sinh.',
  },

  faq: {
    title: 'Hỏi đáp',
    text: 'Những điều phụ huynh và học sinh thường muốn biết trước khi bắt đầu.',
    groups: [
      {
        title: 'Lớp, môn và chương trình',
        items: [
          { title: 'D&N Academy nhận học sinh những khối lớp nào?', text: 'Chúng tôi tiếp nhận yêu cầu từ lớp 1 đến lớp 12, gồm chương trình Bộ GD&ĐT, song ngữ và Cambridge. Khối lớp và môn học cụ thể được xác nhận khi trao đổi, để chắc chắn gia sư có chuyên môn phù hợp với nhu cầu của học sinh.' },
          { title: 'Gia sư dạy những môn nào?', text: 'Toán, Vật lý, Hóa học, Sinh học, Tiếng Anh, Tin học, lập trình, Business và tư duy logic, theo chương trình Bộ GD&ĐT, song ngữ hoặc Cambridge. Ngoài ra có luyện IELTS và SAT Math. Mỗi người chỉ nhận những môn đúng chuyên môn của mình, nên môn học cụ thể được xác nhận khi trao đổi, tùy cả vào lịch dạy.' },
          { title: 'D&N Academy có nhận học sinh Vinschool không?', text: 'Có. Học sinh Vinschool là nhóm chúng tôi ưu tiên đồng hành. Nguyễn Tấn Đạt từng học tại THPT Vinschool Central Park nên hiểu nhịp học và áp lực kiểm tra của các em. D&N Academy là đội ngũ độc lập, không trực thuộc Vinschool.' },
          { title: 'Nhận lớp ở những khu vực nào?', text: 'Vinhomes Central Park, Vinhomes Golden River và các khu vực lân cận gồm Quận 1, Quận 2, Quận 4 và Bình Thạnh. Hiện chúng tôi chưa nhận lớp ngoài những khu vực này. Lịch cụ thể tùy vị trí và thời gian của gia sư.' },
          { title: 'Có hỗ trợ chương trình Cambridge Primary và Lower Secondary không?', text: 'Có. Ở hai cấp này, chúng tôi tập trung vào nền tảng Toán, thuật ngữ học thuật tiếng Anh và thói quen học tập, để học sinh sẵn sàng cho IGCSE. Nội dung cụ thể sẽ được trao đổi theo chương trình ở trường của con.' },
          { title: 'Có hỗ trợ Cambridge IGCSE và A-Level không?', text: 'Có. Huỳnh Lâm Nguyên từng đạt 5 A* ở IGCSE, 1 A* và 2 A ở A-Level. Việc nhận môn nào phụ thuộc vào chuyên môn gia sư, hội đồng thi, mã syllabus và thời gian còn lại trước kỳ thi. Phụ huynh hãy cho chúng tôi biết những thông tin này khi đăng ký.' },
          { title: 'Học sinh mất gốc có thể đăng ký không?', text: 'Hoàn toàn có thể. Buổi trao đổi đầu tiên giúp xác định em đang hụt từ phần nào. Lộ trình sẽ quay lại đúng phần đó trước khi theo kịp chương trình trên lớp, nên giai đoạn đầu có thể cần kiên nhẫn hơn.' },
        ],
      },
      {
        title: 'Cách học và gia sư',
        items: [
          { title: 'Một quá trình học diễn ra ra sao?', text: 'Gia sư tìm hiểu nền tảng và thói quen học của em, lập lộ trình riêng, rồi vừa giảng vừa luyện. Sau mỗi giai đoạn, hai bên nhìn lại lỗi sai để điều chỉnh. Mục tiêu là em tự học được và cần gia sư ít dần.' },
          { title: 'Có thể lựa chọn gia sư không?', text: 'Có. Trong biểu mẫu đăng ký, phụ huynh và học sinh có thể chọn Nguyễn Tấn Đạt, Huỳnh Lâm Nguyên, Nguyễn Gia Ngân hoặc nhờ tư vấn. Nếu môn học hợp với người khác hơn, chúng tôi sẽ nói rõ lý do để gia đình quyết định.' },
          { title: 'D&N Academy có nhận dạy online không?', text: 'Có. Học online phù hợp khi học sinh trong khu vực nhận lớp cần lịch linh hoạt hơn. Trong hồ sơ của Tấn Đạt có trường hợp học sinh Vật lý lớp 9 học hoàn toàn online.' },
          { title: 'Phụ huynh có thể theo dõi tiến độ của học sinh không?', text: 'Có. Gia sư trao đổi với phụ huynh về nội dung đã học, phần con còn yếu và hướng tiếp theo. Cách thức và tần suất trao đổi được thống nhất từ đầu theo mong muốn của gia đình.' },
          { title: 'D&N Academy có cam kết điểm số không?', text: 'Không. Điểm số phụ thuộc vào nền tảng, thời gian, sự nỗ lực của học sinh và đề thi, nên một lời cam kết sẽ thiếu trung thực. Điều chúng tôi có thể làm là dạy đúng phần con cần, theo sát quá trình và nói thật về tiến độ.' },
        ],
      },
      {
        title: 'Học phí và đăng ký',
        items: [
          { title: 'Đăng ký học thử như thế nào?', text: 'Phụ huynh hoặc học sinh bấm Đăng ký học thử và điền biểu mẫu. Đạt hoặc Nguyên liên hệ để tìm hiểu nhu cầu và hẹn buổi học thử. Sau buổi đó, gia đình thấy hợp thì hai bên mới thống nhất mục tiêu, lịch học và học phí. Gửi biểu mẫu không có nghĩa là bắt buộc phải học.' },
          { title: 'Nên chuẩn bị gì trước buổi học thử?', text: 'Khối lớp, trường và chương trình đang học, môn cần hỗ trợ cùng điểm gần đây, khó khăn em hay gặp nhất, thời gian rảnh trong tuần và hình thức học mong muốn.' },
          { title: 'Học phí được tính như thế nào?', text: 'Học phí được trao đổi riêng sau khi hiểu nhu cầu, vì còn tùy môn học, chương trình, khối lớp, hình thức và số buổi mỗi tuần. Chúng tôi thông báo rõ ràng để gia đình cân nhắc trước khi bắt đầu.' },
        ],
      },
    ] as { title: string; items: TextItem[] }[],
  },

  final: {
    title: 'Học thử một buổi rồi quyết định.',
    text: 'Đăng ký không có nghĩa là phải học tiếp.',
    direct: 'Liên hệ trực tiếp', phone: 'Điện thoại', email: 'Email',
  },
  footer: {
    intro: 'Đội ngũ gia sư và cố vấn học tập cá nhân hóa cho học sinh chương trình Việt Nam, song ngữ và Cambridge.',
    disclosure: 'D&N Academy là đội ngũ gia sư và cố vấn học tập độc lập, không phải đơn vị trực thuộc hoặc đại diện chính thức của Vinschool, Vinhomes, Cambridge hay Đại học Bách khoa TP.HCM.',
  },
  notFound: { title: 'Không tìm thấy trang này', text: 'Đường dẫn có thể đã thay đổi hoặc không còn tồn tại.', back: 'Về trang chủ' },

  form: {
    title: 'Đăng ký học thử',
    text: 'Cho chúng tôi biết em học lớp mấy và cần môn nào. Đạt hoặc Nguyên sẽ liên hệ lại để hẹn buổi học thử.',
    close: 'Đóng',
    requiredNote: 'Các mục có dấu * là bắt buộc.',
    labels: {
      registrant: 'Người đăng ký', name: 'Họ và tên người liên hệ', phone: 'Số điện thoại / Zalo', grade: 'Khối lớp',
      curriculum: 'Chương trình học', subjects: 'Môn học cần hỗ trợ', email: 'Email', school: 'Trường học',
      area: 'Khu vực học', tutor: 'Gia sư mong muốn', mode: 'Hình thức học',
      schedule: 'Khung giờ mong muốn', goals: 'Mục tiêu học tập', difficulty: 'Khó khăn hiện tại', note: 'Ghi chú bổ sung',
      isMinor: 'Em chưa đủ 18 tuổi', guardianName: 'Họ và tên phụ huynh hoặc người giám hộ',
      guardianPhone: 'Số điện thoại phụ huynh', guardianPermission: 'Phụ huynh đã đồng ý cho em cung cấp thông tin liên hệ này.',
    },
    guardianNote: 'Với học sinh dưới 18 tuổi, chúng tôi cần liên hệ được với phụ huynh hoặc người giám hộ.',
    more: 'Thêm thông tin để buổi học thử sát hơn (không bắt buộc)',
    choose: 'Chọn',
    otherArea: 'Gần các khu vực trên',
    placeholders: { phone: '09xx xxx xxx', schedule: 'Ví dụ: tối thứ 3, thứ 5 sau 19:00', difficulty: 'Ví dụ: hiểu bài trên lớp nhưng làm đề hay sai' },
    options: {
      registrant: registrantLabels as Record<Registrant, string>,
      curriculum: curriculumLabels as Record<Curriculum, string>,
      subject: subjectLabels as Record<Subject, string>,
      tutor: tutorLabels as Record<Tutor, string>,
      mode: modeLabels as Record<Mode, string>,
      goal: goalLabels as Record<Goal, string>,
    },
    grade: { prefix: 'Lớp', other: 'Khác' },
    consent: ['Tôi đồng ý để D&N Academy sử dụng thông tin trên nhằm liên hệ và tư vấn, theo', 'Chính sách bảo mật'],
    submit: 'Đăng ký học thử',
    sending: 'Đang gửi…',
    honeypot: 'Để trống ô này',
    successTitle: 'Cảm ơn bạn đã đăng ký học thử!',
    successText: 'Thông tin của bạn đã được lưu. Đạt hoặc Nguyên sẽ liên hệ lại để hẹn buổi học thử.',
    fieldErrors: {
      required: 'Vui lòng điền mục này.', phone: 'Số điện thoại chưa đúng. Ví dụ: 0901 234 567.', email: 'Email chưa đúng định dạng.',
      long: 'Nội dung quá dài.', invalid: 'Lựa chọn không hợp lệ.',
    } satisfies Record<LeadErrorCode, string>,
    errors: {
      validation: 'Một vài mục cần được bổ sung hoặc sửa lại.',
      rate: 'Bạn đã gửi nhiều yêu cầu trong thời gian ngắn. Vui lòng thử lại sau một giờ.',
      spam: 'Yêu cầu chưa được gửi. Vui lòng kiểm tra lại thông tin rồi bấm gửi lần nữa.',
      server: 'Hệ thống chưa lưu được đăng ký. Thông tin bạn điền vẫn còn đây, vui lòng thử lại sau ít phút.',
      network: 'Không kết nối được. Vui lòng kiểm tra mạng và gửi lại; thông tin bạn điền vẫn còn đây.',
    },
  },

  privacy: [
    { title: 'Thông tin chúng tôi thu thập', text: 'Khi bạn gửi biểu mẫu đăng ký, chúng tôi lưu những thông tin bạn điền: tên và số điện thoại người liên hệ, khối lớp, chương trình, môn học, cùng các mục không bắt buộc nếu bạn chọn cung cấp. Với học sinh dưới 18 tuổi, chúng tôi lưu thêm thông tin liên hệ của phụ huynh hoặc người giám hộ. Chúng tôi không yêu cầu giấy tờ tùy thân, thông tin sức khỏe hay thông tin thanh toán.' },
    { title: 'Mục đích sử dụng', text: 'Thông tin chỉ được dùng để liên hệ, tư vấn và sắp xếp việc học. Chúng tôi không bán thông tin và không dùng thông tin cho quảng cáo của bên khác.' },
    { title: 'Ai có thể xem', text: 'Hai nhà sáng lập D&N Academy, thông qua khu vực quản trị có mật khẩu. Dữ liệu được lưu trên hạ tầng của nhà cung cấp dịch vụ lưu trữ website và cơ sở dữ liệu; nếu chúng tôi bật thông báo qua email hoặc bảng tính, các dịch vụ đó cũng xử lý một phần thông tin.' },
    { title: 'Bảo vệ và lưu giữ', text: 'Quyền truy cập được giới hạn và các thay đổi quan trọng được ghi lại. Chúng tôi giữ thông tin trong thời gian cần thiết cho việc tư vấn và học tập, và xóa khi bạn yêu cầu hoặc khi không còn cần nữa.' },
    { title: 'Bộ nhớ trình duyệt', text: 'Nội dung biểu mẫu đang điền dở được giữ tạm trong tab trình duyệt của bạn và mất khi bạn đóng tab hoặc gửi thành công. Website không dùng cookie theo dõi. Để chống thư rác, chúng tôi lưu tạm một mã băm của địa chỉ IP, không lưu địa chỉ gốc.' },
    { title: 'Quyền của bạn', text: 'Bạn có thể yêu cầu xem, sửa hoặc xóa thông tin của mình hoặc của con, và rút lại sự đồng ý bất kỳ lúc nào, bằng cách trả lời khi chúng tôi liên hệ hoặc gửi yêu cầu qua biểu mẫu đăng ký.' },
  ] as TextItem[],
  terms: [
    { title: 'Về website', text: 'Website giới thiệu D&N Academy, một đội ngũ gia sư và cố vấn học tập độc lập, và tiếp nhận đăng ký học thử. Tên Vinschool, Vinhomes, Cambridge, VAS, Đại học Bách khoa TP.HCM và các tổ chức khác chỉ được nhắc đến để mô tả nền tảng học tập hoặc khu vực, không thể hiện quan hệ hợp tác hay bảo trợ.' },
    { title: 'Đăng ký học thử', text: 'Gửi biểu mẫu là yêu cầu được liên hệ, không phải hợp đồng dạy học và không phát sinh chi phí. Việc nhận học sinh, môn học, lịch học và học phí được thống nhất riêng giữa gia đình và D&N Academy.' },
    { title: 'Kết quả học tập', text: 'Các trường hợp tiến bộ trên website là ví dụ thực tế, không phải cam kết. Kết quả của mỗi học sinh phụ thuộc vào nhiều yếu tố.' },
    { title: 'Thông tin bạn cung cấp', text: 'Vui lòng cung cấp thông tin chính xác và chỉ gửi thông tin của người khác khi họ đã đồng ý. Học sinh dưới 18 tuổi cần được phụ huynh hoặc người giám hộ cho phép.' },
    { title: 'Nội dung', text: 'Nội dung và nhận diện D&N Academy thuộc về D&N Academy. Ảnh minh họa thuộc về các tác giả tương ứng theo giấy phép được ghi trên trang.' },
    { title: 'Thay đổi', text: 'Chúng tôi có thể cập nhật điều khoản khi dịch vụ thay đổi. Phiên bản mới nhất luôn được đăng tại trang này.' },
  ] as TextItem[],
};

export type Content = typeof vi;
