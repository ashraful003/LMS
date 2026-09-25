import '../../../../domain/entities/course.dart';
import '../../../../domain/entities/lesson.dart';

/// Raw, human-editable description of the seeded course catalogue.
/// `DummyData` turns these into Hive models.
class CourseSeed {
  const CourseSeed({
    required this.id,
    required this.title,
    required this.subtitle,
    required this.description,
    required this.instructor,
    required this.instructorTitle,
    required this.categoryId,
    required this.image,
    required this.difficulty,
    required this.rating,
    required this.ratingCount,
    required this.learners,
    required this.daysAgo,
    required this.outcomes,
    required this.audience,
    required this.tags,
    required this.sections,
    required this.quiz,
    this.featured = false,
    this.popular = false,
  });

  final String id;
  final String title;
  final String subtitle;
  final String description;
  final String instructor;
  final String instructorTitle;
  final String categoryId;
  final String image;
  final Difficulty difficulty;
  final double rating;
  final int ratingCount;
  final int learners;
  final int daysAgo;
  final List<String> outcomes;
  final List<String> audience;
  final List<String> tags;
  final List<SectionSeed> sections;
  final List<QuestionSeed> quiz;
  final bool featured;
  final bool popular;
}

class SectionSeed {
  const SectionSeed(this.title, this.lessons);
  final String title;
  final List<LessonSeed> lessons;
}

class LessonSeed {
  const LessonSeed(
    this.title,
    this.summary,
    this.seconds, {
    this.type = LessonType.video,
  });
  final String title;
  final String summary;
  final int seconds;
  final LessonType type;
}

class QuestionSeed {
  const QuestionSeed(this.question, this.options, this.answer, this.why);
  final String question;
  final List<String> options;
  final int answer;
  final String why;
}

const _r = LessonType.reading;

const List<CourseSeed> catalogSeed = [
  CourseSeed(
    id: 'flutter-masterclass',
    title: 'Flutter App Development Masterclass',
    subtitle: 'Build · Ship · Scale',
    description:
        'Go from zero to a production-ready cross-platform app. Learn Dart, '
        'widgets, layouts, state management with Riverpod, local storage and '
        'publishing to the Play Store — with projects inspired by real '
        'Bangladeshi startups.',
    instructor: 'Tanvir Hasan',
    instructorTitle: 'Senior Mobile Engineer, Dhaka',
    categoryId: 'mobile_dev',
    image: 'flutter',
    difficulty: Difficulty.intermediate,
    rating: 4.9,
    ratingCount: 2140,
    learners: 18450,
    daysAgo: 20,
    featured: true,
    popular: true,
    outcomes: [
      'Write clean, null-safe Dart code',
      'Compose responsive layouts with Flutter widgets',
      'Manage app state with Riverpod',
      'Persist data locally with Hive',
      'Prepare and publish a release build',
    ],
    audience: ['Aspiring app developers', 'Web developers', 'CSE students'],
    tags: ['flutter', 'dart', 'mobile', 'riverpod'],
    sections: [
      SectionSeed('Module 1 · Dart & Flutter Basics', [
        LessonSeed(
          'Welcome & Setting Up Flutter',
          'Install the Flutter SDK, configure Android Studio and run your first app on an emulator.',
          545,
        ),
        LessonSeed(
          'Dart Essentials for Flutter',
          'Variables, null safety, functions, classes and async/await — the Dart you need every day.',
          760,
        ),
      ]),
      SectionSeed('Module 2 · Building Interfaces', [
        LessonSeed(
          'Widgets, Layouts & Constraints',
          'Understand the widget tree and how Row, Column, Stack and Expanded share space.',
          820,
        ),
        LessonSeed(
          'Responsive Design for Every Screen',
          'Use MediaQuery, LayoutBuilder and flexible layouts to support phones and tablets.',
          690,
        ),
      ]),
      SectionSeed('Module 3 · State & Data', [
        LessonSeed(
          'State Management with Riverpod',
          'Providers, Notifiers and AsyncValue — keeping business logic out of your widgets.',
          905,
        ),
        LessonSeed(
          'Local Storage with Hive',
          'Model your data, write type adapters and build an offline-first repository.',
          780,
          type: _r,
        ),
      ]),
    ],
    quiz: [
      QuestionSeed(
        'Which widget lets a child take the remaining space inside a Row?',
        ['Container', 'Expanded', 'Padding', 'SizedBox'],
        1,
        'Expanded tells a Row/Column child to fill the remaining space along the main axis.',
      ),
      QuestionSeed(
        'What does Riverpod primarily help you with?',
        [
          'Drawing animations',
          'Managing and sharing app state',
          'Building APKs',
          'Styling text',
        ],
        1,
        'Riverpod is a state-management and dependency-injection solution.',
      ),
      QuestionSeed(
        'Which keyword makes a Dart variable nullable?',
        ['late', 'final', 'Adding ? after the type', 'const'],
        2,
        'A trailing ? (e.g. String?) marks a type as nullable.',
      ),
      QuestionSeed(
        'Hive stores custom Dart objects using…',
        ['SQL tables', 'TypeAdapters', 'JSON files only', 'SharedPreferences'],
        1,
        'TypeAdapters teach Hive how to serialise your objects to binary.',
      ),
    ],
  ),
  CourseSeed(
    id: 'android-kotlin',
    title: 'Android Development with Kotlin',
    subtitle: 'Native · Modern · Fast',
    description:
        'Build native Android apps using Kotlin and Jetpack Compose. Cover '
        'activities, navigation, ViewModel, Room database and Material 3 '
        'design through a complete expense-tracker project.',
    instructor: 'Nusrat Jahan',
    instructorTitle: 'Android Lead, bKash-scale fintech',
    categoryId: 'mobile_dev',
    image: 'android',
    difficulty: Difficulty.beginner,
    rating: 4.7,
    ratingCount: 1320,
    learners: 11200,
    daysAgo: 45,
    popular: true,
    outcomes: [
      'Write idiomatic Kotlin',
      'Build UIs with Jetpack Compose',
      'Structure apps with MVVM',
      'Store data using Room',
    ],
    audience: ['Beginner programmers', 'Java developers moving to Kotlin'],
    tags: ['android', 'kotlin', 'compose', 'mobile'],
    sections: [
      SectionSeed('Module 1 · Kotlin Foundations', [
        LessonSeed(
          'Kotlin Syntax Crash Course',
          'Values, variables, data classes, null safety and extension functions.',
          710,
        ),
        LessonSeed(
          'Your First Compose Screen',
          'Composable functions, previews, modifiers and Material 3 components.',
          650,
        ),
      ]),
      SectionSeed('Module 2 · App Architecture', [
        LessonSeed(
          'ViewModel & State Hoisting',
          'Survive configuration changes and keep UI state predictable.',
          740,
        ),
        LessonSeed(
          'Navigation Between Screens',
          'Set up Navigation Compose with arguments and a back stack.',
          560,
        ),
        LessonSeed(
          'Persisting Data with Room',
          'Entities, DAOs and Flows for a reactive local database.',
          830,
          type: _r,
        ),
      ]),
    ],
    quiz: [
      QuestionSeed(
        'Which annotation marks a function as a UI element in Jetpack Compose?',
        ['@Composable', '@Widget', '@View', '@UI'],
        0,
        '@Composable functions describe UI in Compose.',
      ),
      QuestionSeed(
        'What is the main job of a ViewModel?',
        [
          'Render pixels',
          'Hold and manage UI-related state',
          'Send push notifications',
          'Compile Kotlin',
        ],
        1,
        'ViewModels hold UI state and survive configuration changes.',
      ),
      QuestionSeed(
        'Room is an abstraction over…',
        ['Firebase', 'SQLite', 'SharedPreferences', 'REST APIs'],
        1,
        'Room is a type-safe layer over SQLite.',
      ),
    ],
  ),
  CourseSeed(
    id: 'react-web',
    title: 'Modern Web Development with React',
    subtitle: 'Components · Hooks · Deploy',
    description:
        'Create fast, interactive web applications with React. Master '
        'components, hooks, routing and data fetching, then deploy a '
        'responsive e-commerce storefront.',
    instructor: 'Rafiul Islam',
    instructorTitle: 'Frontend Architect',
    categoryId: 'web_dev',
    image: 'react',
    difficulty: Difficulty.intermediate,
    rating: 4.8,
    ratingCount: 1875,
    learners: 15320,
    daysAgo: 12,
    featured: true,
    popular: true,
    outcomes: [
      'Think in React components',
      'Use hooks like useState and useEffect',
      'Add client-side routing',
      'Deploy a production build',
    ],
    audience: ['Web developers', 'JavaScript learners', 'Freelancers'],
    tags: ['react', 'javascript', 'frontend', 'web'],
    sections: [
      SectionSeed('Module 1 · React Fundamentals', [
        LessonSeed(
          'Why React? The Component Model',
          'How declarative UI and the virtual DOM make complex apps manageable.',
          600,
        ),
        LessonSeed(
          'JSX, Props & Composition',
          'Build reusable components and pass data with props.',
          720,
        ),
      ]),
      SectionSeed('Module 2 · Hooks & Data', [
        LessonSeed(
          'State with useState',
          'Handle user input, toggles and lists with component state.',
          680,
        ),
        LessonSeed(
          'Side Effects with useEffect',
          'Fetch data, subscribe to events and clean up correctly.',
          760,
        ),
        LessonSeed(
          'Routing & Deployment',
          'React Router basics and deploying your app to a static host.',
          640,
          type: _r,
        ),
      ]),
    ],
    quiz: [
      QuestionSeed(
        'Which hook stores local component state?',
        ['useEffect', 'useState', 'useMemo', 'useRef'],
        1,
        'useState returns a value and a setter to update it.',
      ),
      QuestionSeed(
        'Props in React are…',
        [
          'Mutable by the child',
          'Read-only inputs passed from a parent',
          'Global variables',
          'CSS classes',
        ],
        1,
        'Props flow down from parent to child and should not be mutated.',
      ),
      QuestionSeed(
        'When does an effect with an empty dependency array run?',
        [
          'On every render',
          'Only after the first render',
          'Never',
          'Only on unmount',
        ],
        1,
        'An empty dependency array runs the effect once after mounting.',
      ),
    ],
  ),
  CourseSeed(
    id: 'html-css-fundamentals',
    title: 'HTML, CSS & Responsive Design',
    subtitle: 'Structure · Style · Adapt',
    description:
        'Learn the building blocks of every website. Write semantic HTML, '
        'style with modern CSS, master Flexbox and Grid, and make pages look '
        'great on every device.',
    instructor: 'Farzana Akter',
    instructorTitle: 'Web Design Instructor',
    categoryId: 'web_dev',
    image: 'html',
    difficulty: Difficulty.beginner,
    rating: 4.6,
    ratingCount: 980,
    learners: 9870,
    daysAgo: 90,
    outcomes: [
      'Write semantic, accessible HTML',
      'Style pages with modern CSS',
      'Build layouts with Flexbox & Grid',
      'Create responsive designs with media queries',
    ],
    audience: ['Complete beginners', 'Designers learning to code'],
    tags: ['html', 'css', 'responsive', 'web'],
    sections: [
      SectionSeed('Module 1 · HTML', [
        LessonSeed(
          'Semantic HTML Structure',
          'Headings, sections, lists, links and forms that screen readers understand.',
          540,
        ),
        LessonSeed(
          'Forms & Accessibility',
          'Labels, inputs and ARIA basics for inclusive web pages.',
          480,
          type: _r,
        ),
      ]),
      SectionSeed('Module 2 · CSS Layout', [
        LessonSeed(
          'The Box Model & Selectors',
          'Margin, border, padding and how specificity decides which rule wins.',
          600,
        ),
        LessonSeed(
          'Flexbox & Grid in Practice',
          'Build navigation bars, card grids and page layouts.',
          780,
        ),
        LessonSeed(
          'Media Queries & Mobile First',
          'Adapt your layout for phones, tablets and desktops.',
          560,
        ),
      ]),
    ],
    quiz: [
      QuestionSeed(
        'Which CSS layout is best for two-dimensional grids?',
        ['Float', 'Flexbox', 'CSS Grid', 'Inline-block'],
        2,
        'CSS Grid controls rows and columns at the same time.',
      ),
      QuestionSeed(
        'In the box model, which property is inside the border?',
        ['Margin', 'Padding', 'Outline', 'Position'],
        1,
        'Padding sits between the content and the border.',
      ),
      QuestionSeed(
        '"Mobile first" means you…',
        [
          'Only support phones',
          'Write base styles for small screens, then add larger breakpoints',
          'Use native apps',
          'Disable desktop',
        ],
        1,
        'Start with small-screen styles and enhance with min-width queries.',
      ),
    ],
  ),
  CourseSeed(
    id: 'python-beginners',
    title: 'Python Programming for Beginners',
    subtitle: 'Think · Code · Automate',
    description:
        'The friendliest introduction to programming. Learn Python syntax, '
        'data types, control flow, functions and files, then automate '
        'everyday office tasks.',
    instructor: 'Mahmudul Hasan',
    instructorTitle: 'Lecturer, CSE Department',
    categoryId: 'programming',
    image: 'python',
    difficulty: Difficulty.beginner,
    rating: 4.8,
    ratingCount: 3050,
    learners: 24600,
    daysAgo: 150,
    popular: true,
    outcomes: [
      'Understand core programming concepts',
      'Write Python scripts confidently',
      'Work with lists, dictionaries and files',
      'Automate repetitive tasks',
    ],
    audience: ['Absolute beginners', 'Office professionals', 'Students'],
    tags: ['python', 'programming', 'automation'],
    sections: [
      SectionSeed('Module 1 · Getting Started', [
        LessonSeed(
          'Installing Python & Your First Script',
          'Set up Python, VS Code and run "Hello, Bangladesh!".',
          420,
        ),
        LessonSeed(
          'Variables, Types & Operators',
          'Numbers, strings, booleans and how Python evaluates expressions.',
          610,
        ),
      ]),
      SectionSeed('Module 2 · Control Flow & Functions', [
        LessonSeed(
          'Conditions & Loops',
          'if/elif/else, for and while loops with practical examples.',
          700,
        ),
        LessonSeed(
          'Writing Reusable Functions',
          'Parameters, return values and keeping code DRY.',
          650,
        ),
        LessonSeed(
          'Automating Excel & Files',
          'Read and write files and rename hundreds of documents in seconds.',
          720,
          type: _r,
        ),
      ]),
    ],
    quiz: [
      QuestionSeed(
        'Which data type stores key–value pairs in Python?',
        ['list', 'tuple', 'dict', 'set'],
        2,
        'A dict maps unique keys to values.',
      ),
      QuestionSeed(
        'What does len("Dhaka") return?',
        ['4', '5', '6', 'An error'],
        1,
        '"Dhaka" has five characters.',
      ),
      QuestionSeed(
        'Which keyword defines a function?',
        ['func', 'def', 'function', 'lambda only'],
        1,
        'Functions are declared with def.',
      ),
    ],
  ),
  CourseSeed(
    id: 'dsa-java',
    title: 'Data Structures & Algorithms in Java',
    subtitle: 'Analyse · Optimise · Crack Interviews',
    description:
        'Build strong problem-solving foundations. Study arrays, linked '
        'lists, stacks, trees, graphs, sorting and Big-O analysis, and '
        'practise interview-style questions used by top tech companies.',
    instructor: 'Dr. Kamrul Ahsan',
    instructorTitle: 'Professor of Computer Science',
    categoryId: 'programming',
    image: 'dsa',
    difficulty: Difficulty.advanced,
    rating: 4.7,
    ratingCount: 860,
    learners: 7340,
    daysAgo: 60,
    outcomes: [
      'Analyse time and space complexity',
      'Implement core data structures',
      'Apply sorting and searching algorithms',
      'Approach coding interviews systematically',
    ],
    audience: ['CSE students', 'Job seekers', 'Competitive programmers'],
    tags: ['java', 'algorithms', 'interview'],
    sections: [
      SectionSeed('Module 1 · Complexity & Linear Structures', [
        LessonSeed(
          'Big-O Notation Explained',
          'Measure how algorithms scale and compare solutions objectively.',
          780,
        ),
        LessonSeed(
          'Arrays, Linked Lists & Stacks',
          'Trade-offs between contiguous and linked memory.',
          860,
        ),
      ]),
      SectionSeed('Module 2 · Trees, Graphs & Sorting', [
        LessonSeed(
          'Binary Trees & BSTs',
          'Traversals, insertion and search in logarithmic time.',
          900,
        ),
        LessonSeed(
          'Graph Traversal: BFS & DFS',
          'Model networks and find paths efficiently.',
          840,
        ),
        LessonSeed(
          'Sorting Algorithms Compared',
          'Merge sort, quick sort and when to use each.',
          760,
          type: _r,
        ),
      ]),
    ],
    quiz: [
      QuestionSeed(
        'What is the average time complexity of binary search?',
        ['O(n)', 'O(log n)', 'O(n log n)', 'O(1)'],
        1,
        'Binary search halves the search space each step.',
      ),
      QuestionSeed(
        'Which structure follows Last-In-First-Out?',
        ['Queue', 'Stack', 'Heap', 'Graph'],
        1,
        'A stack removes the most recently added element first.',
      ),
      QuestionSeed(
        'BFS typically uses which helper structure?',
        ['Stack', 'Queue', 'Hash map only', 'Tree'],
        1,
        'Breadth-first search explores level by level using a queue.',
      ),
    ],
  ),
  CourseSeed(
    id: 'sql-database',
    title: 'SQL & Database Design Essentials',
    subtitle: 'Model · Query · Optimise',
    description:
        'Design reliable relational databases and write powerful SQL. Learn '
        'normalisation, joins, aggregation and indexing with a hospital '
        'management case study.',
    instructor: 'Shahriar Kabir',
    instructorTitle: 'Database Administrator',
    categoryId: 'database',
    image: 'sql',
    difficulty: Difficulty.beginner,
    rating: 4.6,
    ratingCount: 1105,
    learners: 10250,
    daysAgo: 75,
    popular: true,
    outcomes: [
      'Design normalised schemas',
      'Write SELECT queries with joins',
      'Summarise data with GROUP BY',
      'Speed up queries with indexes',
    ],
    audience: ['Developers', 'Data analysts', 'Students'],
    tags: ['sql', 'database', 'mysql', 'postgresql'],
    sections: [
      SectionSeed('Module 1 · Relational Thinking', [
        LessonSeed(
          'Tables, Keys & Relationships',
          'Primary keys, foreign keys and one-to-many relationships.',
          620,
        ),
        LessonSeed(
          'Normalisation Made Simple',
          'Remove duplication with 1NF, 2NF and 3NF.',
          680,
          type: _r,
        ),
      ]),
      SectionSeed('Module 2 · Querying Data', [
        LessonSeed(
          'SELECT, WHERE & ORDER BY',
          'Filter and sort records precisely.',
          560,
        ),
        LessonSeed(
          'JOINs in Depth',
          'Inner, left and right joins with visual examples.',
          740,
        ),
        LessonSeed(
          'Aggregation & Indexing',
          'GROUP BY, HAVING and making slow queries fast.',
          690,
        ),
      ]),
    ],
    quiz: [
      QuestionSeed(
        'Which clause filters rows after grouping?',
        ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'],
        1,
        'HAVING filters groups produced by GROUP BY.',
      ),
      QuestionSeed(
        'A foreign key…',
        [
          'Encrypts a column',
          'References a key in another table',
          'Is always unique',
          'Speeds up every query',
        ],
        1,
        'Foreign keys enforce relationships between tables.',
      ),
      QuestionSeed(
        'Which JOIN returns all rows from the left table?',
        ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN', 'SELF JOIN'],
        1,
        'LEFT JOIN keeps every left row, matching right rows when possible.',
      ),
    ],
  ),
  CourseSeed(
    id: 'uiux-figma',
    title: 'UI/UX Design Principles with Figma',
    subtitle: 'Research · Design · Prototype',
    description:
        'Design products people love. Learn user research, information '
        'architecture, visual hierarchy and prototyping in Figma while '
        'redesigning a local food-delivery app.',
    instructor: 'Sadia Rahman',
    instructorTitle: 'Product Designer',
    categoryId: 'uiux',
    image: 'figma',
    difficulty: Difficulty.beginner,
    rating: 4.9,
    ratingCount: 1460,
    learners: 12780,
    daysAgo: 8,
    featured: true,
    outcomes: [
      'Run lightweight user research',
      'Apply visual hierarchy and spacing',
      'Build components and auto-layout in Figma',
      'Prototype and test user flows',
    ],
    audience: ['Aspiring designers', 'Developers', 'Product managers'],
    tags: ['ui', 'ux', 'figma', 'design'],
    sections: [
      SectionSeed('Module 1 · Understanding Users', [
        LessonSeed(
          'What Is UX Design?',
          'The design process from problem discovery to delivery.',
          480,
        ),
        LessonSeed(
          'User Research & Personas',
          'Interview users and turn insights into personas.',
          620,
          type: _r,
        ),
      ]),
      SectionSeed('Module 2 · Designing Interfaces', [
        LessonSeed(
          'Visual Hierarchy, Colour & Type',
          'Guide attention with size, contrast and spacing.',
          700,
        ),
        LessonSeed(
          'Figma Components & Auto Layout',
          'Build a scalable design system for your app.',
          810,
        ),
        LessonSeed(
          'Prototyping & Usability Testing',
          'Link screens and validate designs with real users.',
          660,
        ),
      ]),
    ],
    quiz: [
      QuestionSeed(
        'A persona is…',
        [
          'A real customer’s account',
          'A research-based archetype of a target user',
          'A colour palette',
          'A Figma plugin',
        ],
        1,
        'Personas summarise research into a representative user.',
      ),
      QuestionSeed(
        'Auto Layout in Figma helps you…',
        [
          'Export code',
          'Create frames that resize with their content',
          'Write user stories',
          'Record videos',
        ],
        1,
        'Auto Layout makes components adapt to content changes.',
      ),
      QuestionSeed(
        'Which principle guides the user’s eye to the most important element?',
        ['Visual hierarchy', 'Skeuomorphism', 'Minification', 'Caching'],
        0,
        'Visual hierarchy uses size, contrast and placement to set priority.',
      ),
    ],
  ),
  CourseSeed(
    id: 'digital-marketing-bd',
    title: 'Digital Marketing Strategy for Bangladesh',
    subtitle: 'Reach · Engage · Convert',
    description:
        'Grow brands online in the Bangladeshi market. Cover Facebook and '
        'YouTube marketing, SEO, content strategy, influencer campaigns and '
        'measuring ROI for F-commerce and SMEs.',
    instructor: 'Ayesha Siddiqua',
    instructorTitle: 'Head of Growth Marketing',
    categoryId: 'marketing',
    image: 'marketing',
    difficulty: Difficulty.beginner,
    rating: 4.5,
    ratingCount: 1720,
    learners: 16900,
    daysAgo: 30,
    popular: true,
    outcomes: [
      'Plan a digital marketing strategy',
      'Run effective Facebook ad campaigns',
      'Improve search rankings with SEO',
      'Measure performance with analytics',
    ],
    audience: ['Entrepreneurs', 'F-commerce sellers', 'Marketing executives'],
    tags: ['marketing', 'seo', 'facebook ads', 'social media'],
    sections: [
      SectionSeed('Module 1 · Strategy', [
        LessonSeed(
          'The Digital Landscape in Bangladesh',
          'Audience behaviour, platforms and mobile-first consumers.',
          540,
        ),
        LessonSeed(
          'Defining Goals & Audiences',
          'SMART goals, customer segments and buyer journeys.',
          600,
          type: _r,
        ),
      ]),
      SectionSeed('Module 2 · Channels & Analytics', [
        LessonSeed(
          'Facebook & Instagram Ads',
          'Targeting, creatives and budgets that convert.',
          760,
        ),
        LessonSeed(
          'SEO & Content Marketing',
          'Keywords, on-page SEO and content that ranks.',
          700,
        ),
        LessonSeed(
          'Measuring ROI with Analytics',
          'Track conversions and report results to stakeholders.',
          620,
        ),
      ]),
    ],
    quiz: [
      QuestionSeed(
        'SEO primarily improves…',
        [
          'Paid ad reach',
          'Organic search visibility',
          'Email deliverability',
          'App size',
        ],
        1,
        'Search Engine Optimisation increases unpaid search traffic.',
      ),
      QuestionSeed(
        'A SMART goal must be…',
        ['Secret', 'Specific and measurable', 'Social only', 'Short'],
        1,
        'SMART = Specific, Measurable, Achievable, Relevant, Time-bound.',
      ),
      QuestionSeed(
        'ROI compares…',
        [
          'Likes vs. followers',
          'Return vs. investment',
          'Reach vs. impressions',
          'CTR vs. CPC',
        ],
        1,
        'Return on Investment measures gain relative to cost.',
      ),
    ],
  ),
  CourseSeed(
    id: 'cyber-security-awareness',
    title: 'Cyber Security Awareness for Professionals',
    subtitle: 'Think Secure · Work Secure',
    description:
        'Protect yourself and your organisation. Recognise phishing, create '
        'strong passwords, secure devices and respond to incidents — '
        'essential training for every employee.',
    instructor: 'Imran Chowdhury',
    instructorTitle: 'Information Security Consultant',
    categoryId: 'security',
    image: 'security',
    difficulty: Difficulty.intermediate,
    rating: 4.8,
    ratingCount: 940,
    learners: 8650,
    daysAgo: 18,
    featured: true,
    outcomes: [
      'Identify phishing and social engineering',
      'Use strong passwords and MFA',
      'Secure devices and networks',
      'Report incidents correctly',
    ],
    audience: ['All employees', 'IT staff', 'Managers'],
    tags: ['security', 'phishing', 'passwords', 'awareness'],
    sections: [
      SectionSeed('Module 1 · The Threat Landscape', [
        LessonSeed(
          'Why Security Matters',
          'Real incidents and the cost of a data breach.',
          480,
        ),
        LessonSeed(
          'Spotting Phishing Attacks',
          'Red flags in emails, SMS and social media messages.',
          620,
        ),
      ]),
      SectionSeed('Module 2 · Staying Safe', [
        LessonSeed(
          'Passwords & Multi-Factor Authentication',
          'Password managers and why MFA stops most attacks.',
          560,
        ),
        LessonSeed(
          'Securing Devices & Wi-Fi',
          'Updates, encryption and safe public Wi-Fi habits.',
          540,
          type: _r,
        ),
        LessonSeed(
          'Incident Response Basics',
          'What to do — and who to call — when something goes wrong.',
          500,
        ),
      ]),
    ],
    quiz: [
      QuestionSeed(
        'What is the best first action when you receive a suspicious email?',
        [
          'Click the link to check',
          'Reply asking if it is real',
          'Report it to IT without clicking',
          'Forward it to colleagues',
        ],
        2,
        'Report suspected phishing without interacting with it.',
      ),
      QuestionSeed(
        'Multi-factor authentication adds…',
        [
          'A longer password',
          'An extra verification step',
          'Faster login',
          'Free storage',
        ],
        1,
        'MFA requires a second factor such as an OTP or authenticator app.',
      ),
      QuestionSeed(
        'Which password is strongest?',
        ['password123', 'Dhaka2024', 'b!ue-River-73-Mango', 'qwerty'],
        2,
        'Long passphrases mixing characters are hardest to guess.',
      ),
    ],
  ),
  CourseSeed(
    id: 'aws-cloud-essentials',
    title: 'AWS Cloud Practitioner Essentials',
    subtitle: 'Compute · Store · Scale',
    description:
        'Understand cloud computing with Amazon Web Services. Learn core '
        'services — EC2, S3, RDS, IAM — pricing models and the shared '
        'responsibility model, and prepare for the Cloud Practitioner exam.',
    instructor: 'Rezaul Karim',
    instructorTitle: 'AWS Certified Solutions Architect',
    categoryId: 'cloud',
    image: 'aws',
    difficulty: Difficulty.intermediate,
    rating: 4.7,
    ratingCount: 780,
    learners: 6980,
    daysAgo: 25,
    outcomes: [
      'Explain cloud concepts and benefits',
      'Choose the right AWS core services',
      'Apply IAM security best practices',
      'Estimate and optimise cloud costs',
    ],
    audience: ['IT professionals', 'Developers', 'Tech managers'],
    tags: ['aws', 'cloud', 'devops'],
    sections: [
      SectionSeed('Module 1 · Cloud Concepts', [
        LessonSeed(
          'What Is Cloud Computing?',
          'IaaS, PaaS, SaaS and the benefits of elasticity.',
          560,
        ),
        LessonSeed(
          'AWS Global Infrastructure',
          'Regions, availability zones and edge locations.',
          500,
          type: _r,
        ),
      ]),
      SectionSeed('Module 2 · Core Services', [
        LessonSeed(
          'Compute with EC2 & Lambda',
          'Virtual servers vs. serverless functions.',
          720,
        ),
        LessonSeed(
          'Storage with S3 & Databases with RDS',
          'Object storage classes and managed relational databases.',
          680,
        ),
        LessonSeed(
          'IAM & the Shared Responsibility Model',
          'Users, roles, policies and who secures what.',
          640,
        ),
      ]),
    ],
    quiz: [
      QuestionSeed(
        'Which AWS service provides object storage?',
        ['EC2', 'S3', 'RDS', 'IAM'],
        1,
        'Amazon S3 is scalable object storage.',
      ),
      QuestionSeed(
        'Under the shared responsibility model, AWS is responsible for…',
        [
          'Your IAM passwords',
          'Security OF the cloud',
          'Your application code',
          'Your data classification',
        ],
        1,
        'AWS secures the infrastructure; customers secure what they put in it.',
      ),
      QuestionSeed(
        'Lambda is an example of…',
        ['Serverless compute', 'A database', 'A CDN', 'A VPN'],
        0,
        'AWS Lambda runs code without managing servers.',
      ),
    ],
  ),
  CourseSeed(
    id: 'workplace-communication',
    title: 'Effective Workplace Communication',
    subtitle: 'Communicate · Collaborate · Succeed',
    description:
        'Communicate with clarity and confidence. Improve active listening, '
        'professional email writing, presentations and feedback '
        'conversations in multicultural teams.',
    instructor: 'Nabila Haque',
    instructorTitle: 'Corporate Trainer & Coach',
    categoryId: 'career',
    image: 'communication',
    difficulty: Difficulty.beginner,
    rating: 4.8,
    ratingCount: 2260,
    learners: 19800,
    daysAgo: 100,
    popular: true,
    outcomes: [
      'Listen actively and ask better questions',
      'Write clear professional emails',
      'Deliver confident presentations',
      'Give and receive constructive feedback',
    ],
    audience: ['All employees', 'Team leads', 'Fresh graduates'],
    tags: ['communication', 'soft skills', 'career'],
    sections: [
      SectionSeed('Module 1 · Foundations', [
        LessonSeed(
          'The Communication Process',
          'Sender, message, channel, receiver — and where it breaks down.',
          450,
        ),
        LessonSeed(
          'Active Listening',
          'Techniques to understand before being understood.',
          520,
        ),
      ]),
      SectionSeed('Module 2 · Professional Skills', [
        LessonSeed(
          'Writing Professional Emails',
          'Structure, tone and etiquette for workplace email.',
          480,
          type: _r,
        ),
        LessonSeed(
          'Presenting with Confidence',
          'Plan, design and deliver presentations that land.',
          600,
        ),
      ]),
    ],
    quiz: [
      QuestionSeed(
        'Active listening includes…',
        [
          'Interrupting to share ideas',
          'Paraphrasing to confirm understanding',
          'Checking your phone',
          'Planning your reply while they talk',
        ],
        1,
        'Paraphrasing shows attention and checks understanding.',
      ),
      QuestionSeed(
        'A professional email should start with…',
        [
          'A clear subject line and greeting',
          'Emojis',
          'All caps for urgency',
          'No greeting',
        ],
        0,
        'Clear subjects and greetings set the right tone.',
      ),
      QuestionSeed(
        'Constructive feedback focuses on…',
        [
          'Personality',
          'Specific behaviour and impact',
          'Past mistakes only',
          'Rumours',
        ],
        1,
        'Effective feedback is specific, behavioural and actionable.',
      ),
    ],
  ),
  CourseSeed(
    id: 'fire-safety-training',
    title: 'Workplace Fire Safety Training',
    subtitle: 'Be Aware · Be Prepared · Be Safe',
    description:
        'Learn the essentials of fire safety, including risk awareness, '
        'prevention measures and emergency response procedures to keep '
        'yourself and others safe at work.',
    instructor: 'Raihan Ahmed',
    instructorTitle: 'Fire Safety Officer',
    categoryId: 'career',
    image: 'fire_safety',
    difficulty: Difficulty.beginner,
    rating: 4.9,
    ratingCount: 3410,
    learners: 27500,
    daysAgo: 200,
    featured: true,
    popular: true,
    outcomes: [
      'Identify common fire hazards in the workplace',
      'Understand fire prevention and safety measures',
      'Use a fire extinguisher properly (PASS)',
      'Follow correct emergency procedures',
    ],
    audience: ['All employees', 'Workplace staff', 'Safety champions'],
    tags: ['safety', 'fire', 'compliance', 'workplace'],
    sections: [
      SectionSeed('Module 1 · Introduction to Fire Safety', [
        LessonSeed(
          'Introduction to Fire Safety',
          'The basics of fire safety and why it matters in the workplace.',
          765,
        ),
        LessonSeed(
          'Common Fire Hazards',
          'Flammable materials, electrical faults and poor housekeeping.',
          620,
        ),
      ]),
      SectionSeed('Module 2 · Prevention & Response', [
        LessonSeed(
          'Fire Prevention Measures',
          'Storage, housekeeping and electrical safety habits.',
          495,
          type: _r,
        ),
        LessonSeed(
          'Using a Fire Extinguisher',
          'The PASS technique and choosing the right extinguisher class.',
          690,
        ),
        LessonSeed(
          'Emergency Response Procedures',
          'Raise the alarm, evacuate and assemble safely.',
          580,
        ),
      ]),
    ],
    quiz: [
      QuestionSeed(
        'What is the correct first step if you discover a fire at work?',
        [
          'Attempt to extinguish it immediately',
          'Raise the alarm and inform others',
          'Collect your belongings',
          'Ignore it if it seems small',
        ],
        1,
        'Alerting others and following the emergency procedure comes first.',
      ),
      QuestionSeed(
        'Which of these is NOT a fire hazard?',
        [
          'Flammable liquids',
          'Properly installed fire extinguishers',
          'Electrical faults',
          'Overloaded sockets',
        ],
        1,
        'Extinguishers are a safety measure, not a hazard.',
      ),
      QuestionSeed(
        'In the PASS technique, the first "P" stands for…',
        ['Push', 'Pull the pin', 'Point', 'Pause'],
        1,
        'Pull the pin, Aim, Squeeze, Sweep.',
      ),
      QuestionSeed(
        'The best way to help prevent workplace fires is to…',
        [
          'Keep overheating equipment running',
          'Store flammable materials safely',
          'Block fire exits with boxes',
          'Use open flames to clean',
        ],
        1,
        'Safe storage and procedures remove fuel sources.',
      ),
    ],
  ),
  CourseSeed(
    id: 'it-support-networking',
    title: 'IT Support & Networking Fundamentals',
    subtitle: 'Troubleshoot · Connect · Support',
    description:
        'Start a career in IT support. Learn hardware, operating systems, '
        'networking basics, TCP/IP, troubleshooting methodology and '
        'customer-service skills for help-desk roles.',
    instructor: 'Arif Hossain',
    instructorTitle: 'IT Infrastructure Manager',
    categoryId: 'it_software',
    image: 'networking',
    difficulty: Difficulty.beginner,
    rating: 4.6,
    ratingCount: 690,
    learners: 7420,
    daysAgo: 55,
    outcomes: [
      'Troubleshoot hardware and software issues',
      'Understand IP addressing and DNS',
      'Configure small office networks',
      'Deliver excellent help-desk support',
    ],
    audience: ['Aspiring IT support staff', 'Office administrators'],
    tags: ['it support', 'networking', 'tcp/ip', 'helpdesk'],
    sections: [
      SectionSeed('Module 1 · Computers & Operating Systems', [
        LessonSeed(
          'Inside a Computer',
          'CPU, memory, storage and how they work together.',
          520,
        ),
        LessonSeed(
          'Windows & Linux Essentials',
          'User accounts, file systems and the command line.',
          640,
        ),
      ]),
      SectionSeed('Module 2 · Networking', [
        LessonSeed(
          'IP Addresses, Subnets & DNS',
          'How devices find each other on a network and the internet.',
          720,
        ),
        LessonSeed(
          'Setting Up an Office Network',
          'Routers, switches, Wi-Fi and basic security.',
          600,
          type: _r,
        ),
        LessonSeed(
          'The Troubleshooting Method',
          'A repeatable process to solve any IT problem.',
          560,
        ),
      ]),
    ],
    quiz: [
      QuestionSeed(
        'DNS translates…',
        [
          'IP to MAC addresses',
          'Domain names to IP addresses',
          'Files to folders',
          'Passwords to hashes',
        ],
        1,
        'DNS resolves human-friendly names to IP addresses.',
      ),
      QuestionSeed(
        'Which device forwards traffic between different networks?',
        ['Switch', 'Router', 'Hub', 'Repeater'],
        1,
        'Routers connect separate networks, such as your LAN and the internet.',
      ),
      QuestionSeed(
        'The first step of troubleshooting is to…',
        [
          'Replace the hardware',
          'Identify the problem',
          'Reinstall the OS',
          'Escalate immediately',
        ],
        1,
        'Always gather information and identify the problem first.',
      ),
    ],
  ),
];
