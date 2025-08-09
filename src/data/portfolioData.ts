import { PortfolioData } from '../types';

export const initialPortfolioData: PortfolioData = {
  profileImage: '',
  personalInfo: {
    name: 'Pavan Kumar R',
    title: 'AI/ML Engineer & Quantum Computing Enthusiast',
    summary: 'Passionate and driven AI/ML Engineer dedicated to building scalable, data-driven solutions that address real-world challenges. With a strong foundation in artificial intelligence, machine learning, and software development, I specialize in designing intelligent systems that are not only technically robust but also impactful in practical applications. My work reflects a deep commitment to innovation, performance optimization, and user-centric design — whether it\'s automating decision-making, enhancing customer experiences, or streamlining business operations through AI. I thrive in collaborative environments, continually learning and applying cutting-edge technologies to create solutions that scale and deliver measurable value.',
    phone: '+91 9380365439',
    emails: {
      gmail: 'pavan1ga22ai032@gmail.com',
      microsoft: '1ga22ai032@gat.ac.in',
      unofficial: 'pavan2060kumar@gmail.com'
    },
    social: {
      github: 'github.com/Pavan94661222',
      linkedin: 'linkedin.com/in/pavan-kumar-r-6a4785254'
    },
    address: '#21 26 Main Road, Near Bharath Gas, Kurubarahalli, MahaLakshmi, Bengaluru - 560086'
  },
  education: [
    {
      id: '1',
      institution: 'Global Academy of Technology',
      degree: 'Bachelor of Engineering, Artificial Intelligence and Machine Learning',
      location: 'Rajarajeshwarinagar, (off Mysore Road), Ideal Homes Township, Bengaluru, Karnataka 560098',
      cgpa: '9.7 CGPA (Upto 5th Semester)',
      duration: '2022-2026'
    },
    {
      id: '2',
      institution: 'A.M.S Pre-University Composite Aided College',
      degree: '1st and 2nd PUC (PCMB)',
      location: 'Karnataka',
      percentage: '95%',
      duration: '2020-2022'
    },
    {
      id: '3',
      institution: 'JnanaVardhaka English School',
      degree: 'KSEEB - SSLC',
      location: 'Karnataka',
      percentage: '91%',
      duration: '2019-2020'
    }
  ],
  projects: [
    {
      id: '1',
      title: 'Audio-Spectrogram Based Depression Detection using Quantum and Nature-Inspired Algorithms',
      link: 'https://colab.research.google.com/drive/1MkysLR6Vcvk18BKDL4itZuVQS6G7niFi?usp=sharing',
      techStack: ['Python', 'OpenCV', 'NumPy', 'scikit-learn', 'PyTorch', 'Qiskit', 'PCA', 'QSVM', 'Gradio/HTML'],
      description: 'Developed a quantum-classical hybrid pipeline combining CNN-based feature extraction, PCA for dimensionality reduction, and QSVM classification optimized using a custom Leaf-in-Wind nature-inspired algorithm.',
      achievements: [
        'Achieved 90%+ accuracy on the DIAC-WOZ clinical dataset',
        'Leveraged EfficientNet-B0 for robust spectrogram analysis',
        'Pioneered one of the first integrations of Quantum ML with nature-inspired optimization'
      ]
    },
    {
      id: '2',
      title: 'Enigma – AI-Powered Stock Insight Engine',
      link: 'https://github.com/johnanishg28/18InnvoCoders',
      techStack: ['Python', 'TypeScript', 'Finhub API', 'SERP API', 'LLMs', 'LSTM', 'GRU'],
      description: 'Built a full-stack AI solution integrating LSTM, GRU, and Boosting models for stock price prediction with sentiment analysis.',
      achievements: [
        'Won 1st place at ENIGMA Hackathon (Jyoti Institute of Technology, Dec 2024)',
        'Applied time series forecasting with consistent time intervals',
        'Created interactive dashboard with chatbot for financial queries'
      ]
    },
    {
      id: '3',
      title: 'QuantumX-25 – NewsSense: "Why Is My Nifty Down?"',
      link: 'https://stupendous-bombolone-3c2e03.netlify.app',
      techStack: ['Python', 'React', 'SQLite', 'Alpha Vantage API', 'SERP API', 'LLMs', 'JavaScript'],
      description: 'Extended ENIGMA-winning architecture to build a real-time explainable dashboard for stocks, ETFs, and mutual funds.',
      achievements: [
        'Real-time price movement prediction using ML and DL',
        'LLM-powered sentiment analysis on market movement',
        'Integrated finance-focused chatbot for investment queries'
      ]
    },
    {
      id: '4',
      title: 'DrowsyAIGuard',
      link: 'https://bespoke-basbousa-a77b89.netlify.app/',
      techStack: ['Python', 'React', 'TensorFlow Lite', 'MediaPipe', 'CNN'],
      description: 'Developed a mobile-optimized driver drowsiness detection system using advanced computer vision techniques.',
      achievements: [
        'Real-time drowsiness detection with high accuracy',
        'Mobile-optimized for practical deployment',
        'Uses advanced mesh detection algorithms'
      ]
    },
    {
      id: '5',
      title: 'StudFeed – Student Feedback Analysis Portal',
      link: 'https://github.com/Pavan94661222/Student-Feedback-Analysis-Portal',
      techStack: ['Python', 'Streamlit', 'NLP', 'TextBlob', 'VADER', 'WordCloud', 'LLMs'],
      description: 'NLP-powered feedback analysis system with personalized teacher recommendations.',
      achievements: [
        'Advanced sentiment analysis using multiple NLP techniques',
        'Interactive visualization with WordCloud',
        'LLM-powered chatbot for personalized recommendations'
      ]
    },
    {
      id: '6',
      title: 'IPL Data Analysis',
      link: 'https://github.com/Pavan94661222/Tableau_DashBoard',
      techStack: ['Tableau', 'Data Analysis', 'Python', 'Data Visualization'],
      description: 'Designed interactive Tableau dashboards for IPL data analysis, highlighting player performance, team strategies, and key insights.',
      achievements: [
        'Interactive dashboard design for cricket analytics',
        'Player performance visualization and insights',
        'Team strategy analysis and data-driven recommendations'
      ]
    },
    {
      id: '7',
      title: 'MediScan-X – Pneumonia Detection from Chest X-rays',
      link: 'https://github.com/Pavan94661222/Pneumonia-Classification',
      techStack: ['Python', 'EfficientNetB0', 'Gradient Boosting', 'Streamlit', 'AI', 'Medical Imaging'],
      description: 'Built an AI-driven diagnostic tool using EfficientNetB0 + Gradient Boosting. Developed a Streamlit dashboard for X-ray upload, prediction visualization, and an AI chatbot for medical insights.',
      achievements: [
        'AI-powered medical diagnosis with high accuracy',
        'Interactive Streamlit dashboard for healthcare professionals',
        'Integrated AI chatbot for medical consultation'
      ]
    },
    {
      id: '8',
      title: 'Bhuvan AquaGrow - AI',
      techStack: ['IoT', 'AI/ML', 'Predictive Analytics', 'Agriculture Tech', 'Real-time Monitoring'],
      description: 'An IoT and AI/ML-driven smart irrigation solution – participated in Manthan, SAP, and Yukthi innovation challenges. Focused on real-time soil monitoring, predictive analytics, and automated farm management for Indian agriculture.',
      achievements: [
        'Smart irrigation system for Indian agriculture',
        'Real-time soil monitoring and analytics',
        'Participated in multiple innovation challenges'
      ]
    },
    {
      id: '9',
      title: 'Savera - Fin-A-Thon',
      link: 'https://github.com/Sohankalburgi/Savera',
      techStack: ['FinTech', 'AI/ML', 'Financial Analytics', 'Web Development'],
      description: 'Financial technology solution developed for hackathon competition focusing on innovative financial services.',
      achievements: [
        'Innovative FinTech solution development',
        'Hackathon competition participation',
        'Financial analytics and insights'
      ]
    },
    {
      id: '10',
      title: 'Global News',
      link: 'https://pavannews.netlify.app/',
      techStack: ['React', 'News API', 'Web Development', 'JavaScript'],
      description: 'A comprehensive news aggregation platform providing global news updates with modern UI/UX.',
      achievements: [
        'Real-time news aggregation',
        'Modern responsive design',
        'Global news coverage'
      ]
    },
    {
      id: '11',
      title: 'StoryTeller-AI',
      link: 'https://idyllic-moonbeam-b3813d.netlify.app/',
      techStack: ['AI', 'NLP', 'Story Generation', 'Machine Learning'],
      description: 'AI-powered story generation platform using advanced NLP techniques for creative writing.',
      achievements: [
        'AI-driven creative writing assistance',
        'Advanced NLP implementation',
        'Interactive story generation'
      ]
    },
    {
      id: '12',
      title: 'VisionLynx',
      link: 'https://comfy-sunshine-99c7d0.netlify.app/',
      techStack: ['Computer Vision', 'AI', 'Image Processing', 'Machine Learning'],
      description: 'Computer vision application for advanced image processing and analysis.',
      achievements: [
        'Advanced computer vision algorithms',
        'Real-time image processing',
        'Machine learning integration'
      ]
    },
    {
      id: '13',
      title: 'Resume Screener',
      link: 'https://colab.research.google.com/drive/12ASKDOudCL9Qz8Mxh2xMjyBMuc2nZkhY?usp=sharing',
      techStack: ['NLP', 'Machine Learning', 'Python', 'Text Analysis'],
      description: 'AI-powered resume screening system for automated candidate evaluation and ranking.',
      achievements: [
        'Automated resume analysis',
        'Candidate ranking algorithms',
        'NLP-based skill extraction'
      ]
    },
    {
      id: '14',
      title: 'OSINT with Social Media Focus',
      link: 'https://github.com/Pavan94661222/OSINT-with-Social-Media-Focus',
      techStack: ['OSINT', 'Data Mining', 'Social Media Analytics', 'Python'],
      description: 'Open Source Intelligence tool focused on social media data collection and analysis.',
      achievements: [
        'Social media intelligence gathering',
        'Data mining and analysis',
        'OSINT methodology implementation'
      ]
    }
  ],
  certificates: [
    {
      id: '1',
      title: 'Python Full Stack Development using React.js',
      organization: 'Workshop Certification',
      date: '2024',
      description: 'Comprehensive training in full-stack development with Python and React.js'
    },
    {
      id: '2',
      title: 'Virtual Internship on Python & ML',
      organization: 'YBI Foundation',
      date: 'June 2024',
      description: 'Intensive internship covering Python programming and machine learning fundamentals'
    },
    {
      id: '3',
      title: 'Machine Learning and Data Visualization',
      organization: 'Infosys Springboard',
      date: '2024',
      description: 'Achievement certificates in ML and data visualization (4+ certifications)'
    },
    {
      id: '4',
      title: 'AI, Python, and ML Certifications',
      organization: 'Great Learning',
      date: '2024',
      description: 'Multiple certifications across AI, Python, and ML topics (5+ certifications)'
    }
  ],
  achievements: [
    {
      id: '1',
      title: 'Winner of ENIGMA 2.0 Hackathon',
      description: '1st place among 93 teams at Jyoti Institute of Technology',
      category: 'hackathon'
    },
    {
      id: '2',
      title: '1st Place in Mock Competition – AI Engineer Vertical',
      description: 'Secured first position in AI engineering competition',
      category: 'competition'
    },
    {
      id: '3',
      title: '3rd Prize Winner in Open Day Project Showcase',
      description: 'Recognition for innovative project presentation',
      category: 'academic'
    },
    {
      id: '4',
      title: 'Outstanding Performer in Placement Training',
      description: 'Received certificate for exceptional performance in placement training program',
      category: 'academic'
    },
    {
      id: '5',
      title: 'Ranked 5th in GeeksforGeeks Problem Solving',
      description: 'College-level ranking in competitive programming',
      category: 'academic'
    },
    {
      id: '6',
      title: '1st Prize in Cultural Events',
      description: 'Won first prize in 3 cultural events including Mime and Theatre',
      category: 'cultural'
    }
  ],
  skills: {
    programming: ['C', 'Java', 'Python', 'JavaScript'],
    technologies: ['Machine Learning', 'Deep Learning', 'Image Analytics', 'NLP', 'Gen-AI', 'LLM', 'Web Development'],
    frameworks: ['React', 'Express', 'Node.js', 'MySQL', 'Flask', 'Django', 'Keras', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn', 'TensorFlow', 'Seaborn', 'Plotly', 'CV2', 'PyTorch', 'Langchain', 'FastAPI', 'Streamlit', 'Gradio'],
    tools: ['Git', 'GitHub', 'Docker', 'Google Colab', 'Netlify', 'Jupyter Notebook', 'VSCode', 'Tableau']
  },
  hobbies: ['Acting', 'Mime', 'Anchoring', 'Debate', 'Creative Writing', 'Cooking', 'Teaching', 'Current Affairs', 'History', 'Politics', 'Geopolitics'],
  languages: [
    { name: 'English', proficiency: 'Professional' },
    { name: 'Kannada', proficiency: 'Native' },
    { name: 'Telugu', proficiency: 'Mother Tongue' },
    { name: 'Hindi', proficiency: 'Limited' }
  ]
};