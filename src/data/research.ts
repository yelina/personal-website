// ─────────────────────────────────────────────────────────────────────────
// RESEARCH — publications, patents, talks, awards, experience.
// Add a new paper by adding an object to the right group's `items` array.
// `highlight: true` adds a badge. `senior` / `first` mark author position.
// ─────────────────────────────────────────────────────────────────────────

export type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: number;
  link?: string; // arXiv / DOI / project page
  highlight?: boolean; // shows a "Highlight" / award badge
  badge?: string; // custom badge text (e.g. "Best Paper")
};

export type PubGroup = {
  heading: string;
  blurb: string;
  items: Publication[];
};

export const publicationGroups: PubGroup[] = [
  {
    heading: 'Egocentric Vision Understanding',
    blurb:
      'Understanding human behavior and social interaction from first-person video, with applications in augmented reality and robotics.',
    items: [
      {
        title: 'AsymLoc: Towards Asymmetric Feature Matching for Efficient Visual Localization',
        authors: 'M. Omama, G. Berton, E. Foxlin, Yelin Kim (senior author)',
        venue: 'CVPR',
        year: 2026,
        highlight: true,
        badge: 'CVPR Highlight',
      },
      {
        title: 'studentSplat: Your Student Model Learns Single-view 3D Gaussian Splatting',
        authors: 'Y. Pan, H. Mao, Q. Chen, Yelin Kim',
        venue: 'arXiv:2601.11772',
        year: 2026,
        link: 'https://arxiv.org/abs/2601.11772',
      },
      {
        title:
          'Robust Egocentric Visual Attention Prediction Through Language-guided Scene Context-aware Learning',
        authors: 'S. Park, H. Mao, Q. Chen, Y. M. Ro, Yelin Kim',
        venue: 'arXiv:2601.01818',
        year: 2026,
        link: 'https://arxiv.org/abs/2601.01818',
      },
      {
        title: 'Head2body: Body Pose Generation From Multi-Sensory Head-Mounted Inputs',
        authors: 'M. Tran, H. Mao, Q. Chen, Yelin Kim (senior author)',
        venue: 'ICCV',
        year: 2025,
      },
      {
        title: 'Efficient Visual Place Recognition Through Multimodal Semantic Knowledge Integration',
        authors: 'S. Zhang, H. Mao, Q. Chen, Yelin Kim (senior author)',
        venue: 'ICCV',
        year: 2025,
      },
      {
        title:
          'Ex2Eg-MAE: Adaptation of Exocentric Video Masked Autoencoders for Egocentric Social Role Understanding',
        authors: 'M. Tran, Yelin Kim, C.-C. Su, C.-H. Kuo, M. Soleymani',
        venue: 'ECCV',
        year: 2024,
      },
      {
        title:
          'Modeling Transitional Patterns between Events for Temporal Human Action Segmentation and Classification',
        authors: 'Yelin Kim, J. Chen, M.-C. Chang, E. Mower Provost, X. Wang, S. Lyu',
        venue: 'IEEE FG (12% acceptance)',
        year: 2015,
      },
    ],
  },
  {
    heading: 'Audio-Visual Multimodal Learning',
    blurb:
      'Integrating vision, speech, and audio for robust perception, with a focus on cross-modal feature learning and adaptation.',
    items: [
      {
        title: 'SAAML: A Framework for Semi-supervised Affective Adaptation via Metric Learning',
        authors: 'M. Tran, Yelin Kim, C.-C. Su, C.-H. Kuo, M. Soleymani',
        venue: 'ACM Multimedia',
        year: 2023,
      },
      {
        title: 'Emotion Spotting: Discovering Regions of Evidence in Audio-Visual Emotion Expressions',
        authors: 'Yelin Kim, E. Mower Provost',
        venue: 'ACM ICMI',
        year: 2016,
      },
      {
        title: 'Wild Wild Emotion: A Multimodal Ensemble Approach',
        authors: 'J. Gideon, B. Zhang, Z. Aldeneh, Yelin Kim, S. Khorram, D. Le, E. Mower Provost',
        venue: 'ACM ICMI',
        year: 2016,
      },
      {
        title: 'Deep Learning for Robust Feature Generation in Audio-visual Emotion Recognition',
        authors: 'Yelin Kim, H. Lee, E. Mower Provost',
        venue: 'IEEE ICASSP',
        year: 2013,
      },
    ],
  },
  {
    heading: 'Human Behavior & Emotion Understanding',
    blurb:
      'Computational models that quantify human emotional expression and behavioral patterns, emphasizing temporal dynamics and context.',
    items: [
      {
        title: 'Acted vs. Improvised: Domain Adaptation for Elicitation Approaches in Emotion Recognition',
        authors: 'H. Li, Yelin Kim, C.-H. Kuo, S. Narayanan',
        venue: 'Interspeech',
        year: 2021,
      },
      {
        title: 'Face Tells Detailed Expression: Generating Facial Expression Sentences through Action Units',
        authors: 'J. Hong, H. J. Lee, Yelin Kim, Y. M. Ro',
        venue: 'MMM',
        year: 2020,
      },
      {
        title: 'Audio-Visual Emotion Forecasting: Characterizing and Predicting Future Emotion',
        authors: 'S. Shahriar, Yelin Kim',
        venue: 'IEEE FG',
        year: 2019,
      },
      {
        title: 'ISLA: Temporal Segmentation and Labeling for Audio-Visual Emotion Recognition',
        authors: 'Yelin Kim (first author), E. Mower Provost',
        venue: 'IEEE Transactions on Affective Computing (IF 4.585)',
        year: 2017,
      },
      {
        title: 'Emotion Recognition During Speech Using Dynamics of Multiple Regions of the Face',
        authors: 'Yelin Kim, E. Mower Provost',
        venue: 'ACM TOMM (IF 2.250)',
        year: 2015,
      },
      {
        title: 'Say Cheese vs. Smile: Reducing Speech-Related Variability for Facial Emotion Recognition',
        authors: 'Yelin Kim (first author), E. Mower Provost',
        venue: 'ACM Multimedia',
        year: 2014,
        highlight: true,
        badge: 'Best Student Paper',
      },
      {
        title: 'Emotion Classification via Utterance-level Dynamics: A Pattern-based Approach',
        authors: 'Yelin Kim, E. Mower Provost',
        venue: 'IEEE ICASSP',
        year: 2013,
      },
    ],
  },
  {
    heading: 'Applications in Human-Robot Interaction',
    blurb:
      'Translating advances in emotion and behavior understanding into practical human-robot interaction and intelligent systems.',
    items: [
      {
        title: 'Speech Sentiment and Customer Satisfaction Estimation in Socialbot Conversations',
        authors: 'Yelin Kim, J. Levy, Y. Liu',
        venue: 'Interspeech',
        year: 2020,
      },
      {
        title: 'Towards Emotionally-Aware AI Smart Classroom: Current Issues and Directions',
        authors: 'Yelin Kim, T. Soyata, R. Feyzi Behnagh',
        venue: 'IEEE Access (IF 4.098)',
        year: 2018,
      },
      {
        title: 'Towards Emotion Recognition with Automatic Social and Relational Context Discovery',
        authors: 'J. Parent, Yelin Kim',
        venue: 'AAAI Fall Symposium (AI-HRI)',
        year: 2017,
      },
    ],
  },
];

export type Patent = { title: string; number: string; year: number };

export const patents: Patent[] = [
  { title: 'False Positive Suppression Using Keypoints', number: 'US 11,783,612', year: 2023 },
  { title: 'Multimodal Sentiment Detection', number: 'US 11,501,794', year: 2022 },
  {
    title: 'Systems and Methods For Simulating Emotion of Multimodal Interactive Devices',
    number: 'US 11,260,536',
    year: 2022,
  },
  {
    title: 'Systems and Methods For Analyzing Time Series Data Based on Event Transitions',
    number: 'US 10,839,009',
    year: 2020,
  },
];

export type Talk = { title: string; venue: string; year: string };

export const talks: Talk[] = [
  { title: 'Embodied AI and Multimodal Perception Systems', venue: 'Samsung Research, Seoul', year: '2022' },
  {
    title: 'Affective Computing For Robotics (Keynote)',
    venue: 'Amazon Botapalooza Symposium, Seattle',
    year: '2019',
  },
  {
    title: 'Multimodal Emotion Recognition: Quantifying Dynamics and Structure',
    venue: 'Google NY · USC · KAIST · U-Rochester · SNU · Amazon Lab126 · Ford',
    year: '2017–2018',
  },
];

export type Award = { title: string; detail: string; year: string };

export const awards: Award[] = [
  {
    title: 'Google Faculty Research Award',
    detail: 'Machine Perception · 14.7% acceptance (1,033 proposals, 46 countries)',
    year: '2018',
  },
  { title: 'Faculty Research Award, University at Albany, SUNY', detail: 'Excellence in AI/ML research', year: '2017' },
  {
    title: 'Best Student Paper Award, ACM Multimedia',
    detail: 'Top paper of 679 submissions',
    year: '2014',
  },
  {
    title: 'Korean Government KETEP Fellowship',
    detail: 'Full PhD scholarship at University of Michigan',
    year: '2011–2013',
  },
];

export type Role = {
  org: string;
  team: string;
  title: string;
  period: string;
  location: string;
  points: string[];
};

export const experience: Role[] = [
  {
    org: 'Amazon',
    team: 'Last Mile — New Initiatives',
    title: 'Cross-Org Science Tech Lead',
    period: 'Nov 2023 – Present',
    location: 'Santa Cruz & Sunnyvale, CA',
    points: [
      'Lead AI technical strategy for last-hundred-yard delivery (AR smart glasses); direct a cross-org science team of 12+ across computer vision, SLAM/VIO, and mapping.',
      'Delivered on-device package scanning for AR delivery glasses under strict real-time, low-power budgets; introduced the failure-attribution and model-selection methodology the program now uses.',
      'Delivered end-to-end automatic proof-of-delivery (AutoPOD): on-device segmentation + IMU sensor fusion, deployed across U.S. pilot stations.',
      'Publications at CVPR 2026 (Highlight), ICCV 2025 (×2), ECCV 2024, ACM MM 2023.',
    ],
  },
  {
    org: 'Amazon',
    team: 'Consumer Robotics — Perception',
    title: 'Human-Centered Robotics & Edge AI Tech Lead',
    period: 'May 2020 – Nov 2023',
    location: 'Sunnyvale, CA',
    points: [
      "Led Edge AI for Amazon's first consumer home robot (Astro): wakeword-less dialog and multimodal sentiment recognition.",
      '92% facial expression accuracy at 3.2ms on-device latency; reduced system latency 300ms → 5ms via quantization and pipeline optimization.',
      'Invented/patented keypoint-based false-positive suppression for real-time human detection (US 11,783,612).',
    ],
  },
  {
    org: 'Amazon',
    team: 'Consumer Robotics — Social Robotics',
    title: 'Affective Computing Lead Scientist',
    period: 'Jan 2019 – May 2020',
    location: 'Sunnyvale, CA',
    points: [
      "Founded Astro's affective computing charter (approval from Amazon Lab126 President).",
      'Delivered first multimodal sentiment analysis engine (US 11,501,794) and emotion simulation systems (US 11,260,536).',
    ],
  },
  {
    org: 'University at Albany, SUNY',
    team: 'Electrical & Computer Engineering',
    title: 'Assistant Professor · Director, INSPIRE Lab',
    period: 'Sep 2016 – Jan 2019',
    location: 'Albany, NY',
    points: [
      'Founded and directed the INSPIRE Lab for human-centered computing (5+ graduate researchers).',
      'Google Faculty Research Award (2018), SUNY Faculty Research Award (2017); 25+ peer-reviewed papers.',
      'Taught Probability & Stochastic Processes, Signal Processing, ML, and Affective Computing.',
    ],
  },
];

export const education = [
  {
    school: 'University of Michigan, Ann Arbor',
    degree: 'Ph.D., Electrical Engineering–Systems',
    year: '2016',
    note: 'Dissertation: Automatic Emotion Recognition — Quantifying Dynamics and Structure in Human Behavior',
  },
  {
    school: 'University of Michigan, Ann Arbor',
    degree: 'M.S., Electrical Engineering–Systems',
    year: '2013',
    note: '',
  },
  {
    school: 'Seoul National University',
    degree: 'B.S., Electrical and Computer Engineering',
    year: '2011',
    note: 'Exchange: Singapore Management University (Temasek Foundation Scholar)',
  },
];
