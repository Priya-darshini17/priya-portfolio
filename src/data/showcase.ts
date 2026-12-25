import type {
  AchievementRecord,
  CertificationRecord,
  FreelanceRecord,
  ProjectRecord,
} from '@/types/showcase';

/**
 * Authoritative owner-approved public showcase registries populated strictly
 * from Priyadarshini K.'s verified resume (PRIYADARSHINI_K_FlowCV_Resume_2026-12-21.pdf).
 * Zero fabricated metrics, URLs, or unverified claims.
 */
export const APPROVED_PROJECTS: readonly ProjectRecord[] = [
  {
    id: 'medicloud',
    title: {
      en: 'Medicloud',
      ta: 'Medicloud — மருத்துவ சுகாதார வலைத்தளம்',
    },
    description: {
      en: 'Full-stack web application for online doctor appointments and digital health records using Flask and MongoDB, with role-based logins, separate doctor and patient dashboards, and a responsive interface.',
      ta: 'Flask மற்றும் MongoDB பயன்படுத்தி ஆன்லைன் மருத்துவர் சந்திப்புகள் மற்றும் டிஜிட்டல் சுகாதாரப் பதிவுகளுக்கான முழுமையான வலைத்தள செயலி. மருத்துவர்கள் மற்றும் நோயாளிகளுக்குத் தனித்தனி டாஷ்போர்டுகள் மற்றும் பதிலளிக்கக்கூடிய இடைமுகத்துடன் உருவாக்கப்பட்டது.',
    },
    category: 'frontend-websites',
    status: 'published',
    publicationApproved: true,
    verifiedRole: {
      en: 'Frontend Developer & UI/UX Designer',
      ta: 'Frontend உருவாக்குநர் & UI/UX வடிவமைப்பாளர்',
    },
    verifiedTechnologies: ['HTML', 'CSS', 'JavaScript', 'Flask', 'MongoDB'],
    caseStudy: {
      overview: {
        en: 'Developed a full-stack web application for online doctor appointments and digital health records using Flask and MongoDB. Implemented secure role-based login for doctors and patients with separate dashboards and designed a responsive interface for efficient appointment management and data storage.',
        ta: 'Flask மற்றும் MongoDB மூலம் ஆன்லைன் மருத்துவர் சந்திப்புகள் மற்றும் டிஜிட்டல் சுகாதாரப் பதிவுகளை நிர்வகிக்கும் வலைத்தள செயலி உருவாக்கப்பட்டது. மருத்துவர்கள் மற்றும் நோயாளிகளுக்கான பாதுகாப்பான பங்கு அடிப்படையிலான உள்நுழைவு மற்றும் தனித்தனி டாஷ்போர்டுகள் வடிவமைக்கப்பட்டன.',
      },
      roleAndResponsibilities: {
        en: 'Frontend Developer & UI/UX Designer — designed the responsive interface and built the frontend views for appointment workflows and role-based dashboards.',
        ta: 'Frontend உருவாக்குநர் & UI/UX வடிவமைப்பாளர் — பதிலளிக்கக்கூடிய இடைமுகம் மற்றும் சந்திப்பு மேலாண்மை டாஷ்போர்டுகளை வடிவமைத்து உருவாக்கினார்.',
      },
      technologyStack: ['HTML', 'CSS', 'JavaScript', 'Flask', 'MongoDB'],
    },
  },
  {
    id: 'g-wave-traffic-optimizer',
    title: {
      en: 'G-Wave — Green Wave Traffic Optimizer',
      ta: 'G-Wave — பசுமை அலை போக்குவரத்து மேம்படுத்தி',
    },
    description: {
      en: 'Mobile-first traffic management application that predicts traffic signal timings and optimizes travel routes using real-time traffic data to recommend faster, less congested routes across mobile devices.',
      ta: 'நிகழ்நேரப் போக்குவரத்துத் தரவுகளைப் பயன்படுத்தி சிக்னல் நேரங்களைக் கணித்து, விரைவான மற்றும் நெரிசல் குறைந்த பயணப் பாதைகளைப் பரிந்துரைக்கும் மொபைல்-முதல் போக்குவரத்து மேலாண்மைச் செயலி.',
    },
    category: 'mobile-app-ui-ux',
    status: 'published',
    publicationApproved: true,
    verifiedRole: {
      en: 'UI/UX Designer',
      ta: 'UI/UX வடிவமைப்பாளர்',
    },
    verifiedTechnologies: ['React.JS'],
    caseStudy: {
      overview: {
        en: 'Built a mobile-first traffic management application that predicts traffic signal timings and optimizes travel routes using real-time traffic data. Analyzes live traffic conditions to recommend the fastest and least congested routes, reducing commute delays with a responsive, user-friendly mobile interface.',
        ta: 'நிகழ்நேரப் போக்குவரத்து நிலைமைகளை பகுப்பாய்வு செய்து விரைவான மற்றும் நெரிசல் குறைந்த பாதைகளைப் பரிந்துரைக்கும் மொபைல்-முதல் போக்குவரத்து மேலாண்மைச் செயலியின் பயனர் இடைமுகம் வடிவமைக்கப்பட்டது.',
      },
      roleAndResponsibilities: {
        en: 'UI/UX Designer — crafted the responsive, mobile-first interface and user-friendly route navigation experience.',
        ta: 'UI/UX வடிவமைப்பாளர் — மொபைல் சாதனங்களுக்கு ஏற்ற எளிமையான மற்றும் பதிலளிக்கக்கூடிய பயனர் இடைமுகத்தை வடிவமைத்தார்.',
      },
      technologyStack: ['React.JS'],
    },
  },
  {
    id: 'ecommerce-re-engagement-system',
    title: {
      en: 'E-Commerce Re-Engagement System',
      ta: 'மின்-வணிக மறு-ஈடுபாட்டு அமைப்பு',
    },
    description: {
      en: 'Automated marketing system that analyzes abandoned carts and user browsing history, using Machine Learning to predict the best discount offer, backed by AWS Lambda and Amazon S3.',
      ta: 'கைவிடப்பட்ட கார்ட்கள் மற்றும் பயனர் உலாவல் வரலாற்றைப் பகுப்பாய்வு செய்து, இயந்திரக் கற்றல் மூலம் சிறந்த தள்ளுபடிச் சலுகையைக் கணிக்கும் தானியங்கி சந்தைப்படுத்தல் அமைப்பு.',
    },
    category: 'website-ui-ux',
    status: 'published',
    publicationApproved: true,
    verifiedRole: {
      en: 'Frontend Developer',
      ta: 'Frontend உருவாக்குநர்',
    },
    verifiedTechnologies: ['HTML', 'CSS', 'JavaScript', 'AWS Lambda', 'Amazon S3', 'AWS Cloud'],
    repositoryUrl: 'https://github.com/Priya-darshini17/E-commerce-cart-mail-reminder',
    caseStudy: {
      overview: {
        en: 'Designed an automated marketing system that analyzes abandoned carts and user browsing history, using Machine Learning to predict the best discount offer. Built with a web frontend integrated with AWS Lambda and Amazon S3.',
        ta: 'கைவிடப்பட்ட கார்ட்கள் மற்றும் பயனர் உலாவல் வரலாற்றைப் பகுப்பாய்வு செய்து, இயந்திரக் கற்றல் மூலம் தனிப்பயனாக்கப்பட்ட தள்ளுபடிச் சலுகைகளைக் கணிக்கும் தானியங்கி மின்-வணிக மறு-ஈடுபாட்டு அமைப்பு.',
      },
      roleAndResponsibilities: {
        en: 'Frontend Developer — implemented the web interface using HTML, CSS, and JavaScript alongside AWS cloud workflows.',
        ta: 'Frontend உருவாக்குநர் — HTML, CSS மற்றும் JavaScript பயன்படுத்தி வலை இடைமுகத்தை உருவாக்கினார்.',
      },
      technologyStack: ['HTML', 'CSS', 'JavaScript', 'AWS Lambda', 'Amazon S3', 'AWS Cloud'],
    },
  },
];

export const APPROVED_CERTIFICATIONS: readonly CertificationRecord[] = [
  {
    id: 'cert-nptel-python-ds',
    title: {
      en: 'Python for Data Science',
      ta: 'தரவு அறிவியலுக்கான Python',
    },
    issuer: 'NPTEL',
    publicationApproved: true,
  },
  {
    id: 'cert-infosys-python-ds',
    title: {
      en: 'Python for Data Science',
      ta: 'தரவு அறிவியலுக்கான Python',
    },
    issuer: 'Infosys',
    publicationApproved: true,
  },
  {
    id: 'cert-infosys-core-java',
    title: {
      en: 'Start Programming in Core Java',
      ta: 'Core Java நிரலாக்கத் தொடக்கம்',
    },
    issuer: 'Infosys',
    publicationApproved: true,
  },
  {
    id: 'cert-google-aiml-virtual-internship',
    title: {
      en: 'AI/ML Virtual Internship',
      ta: 'AI/ML மெய்நிகர் பயிற்சி',
    },
    issuer: 'Google Developers',
    publicationApproved: true,
  },
];

export const APPROVED_ACHIEVEMENTS: readonly AchievementRecord[] = [
  {
    id: 'ach-codespark-72hr',
    title: {
      en: 'CodeSpark — 72 Hour Build Challenge',
      ta: 'CodeSpark — 72 மணி நேர உருவாக்கப் போட்டி',
    },
    eventOrOrganization: 'Web Developer Student Community, GEC Siwan',
    recognitionType: 'award',
    awardOrPosition: {
      en: 'Certificate of Excellence',
      ta: 'சிறப்புச் சான்றிதழ்',
    },
    description: {
      en: 'Awarded a Certificate of Excellence for excelling in a 72-hour national-level build challenge organized by the Web Developer Student Community, GEC Siwan.',
      ta: 'GEC Siwan-இன் Web Developer Student Community நடத்திய 72 மணி நேர தேசிய அளவிலான உருவாக்கப் போட்டியில் சிறந்து விளங்கியதற்காக சிறப்புச் சான்றிதழ் பெற்றார்.',
    },
    publicationApproved: true,
  },
  {
    id: 'ach-rablo-uiux-hackathon',
    title: {
      en: '24-Hour UI/UX Design Hackathon',
      ta: '24 மணி நேர UI/UX வடிவமைப்பு ஹேக்கத்தான்',
    },
    eventOrOrganization: 'Rablo.In',
    recognitionType: 'participation',
    description: {
      en: 'Participated in a 24-hour UI/UX Design Hackathon organized by Rablo.In, developing user-focused solutions under tight deadlines and strengthening creativity, adaptability, teamwork, and rapid problem-solving skills.',
      ta: 'Rablo.In நடத்திய 24 மணி நேர UI/UX வடிவமைப்பு ஹேக்கத்தானில் பங்கேற்று, குறுகிய காலக்கெடுவில் பயனர்-மையத் தீர்வுகளை உருவாக்கினார்.',
    },
    publicationApproved: true,
  },
  {
    id: 'ach-script-stars-titanium-2026',
    title: {
      en: 'Script Stars — Web Escape',
      ta: 'Script Stars — Web Escape',
    },
    eventOrOrganization: 'Titanium 2026 Tech Fest, Rajalakshmi Engineering College',
    date: '2026',
    recognitionType: 'recognition',
    awardOrPosition: {
      en: '14th Place of 50',
      ta: '50 போட்டியாளர்களில் 14-வது இடம்',
    },
    description: {
      en: 'Secured 14th place out of 50 participants at Titanium 2026 Tech Fest, Rajalakshmi Engineering College.',
      ta: 'ராஜலட்சுமி பொறியியல் கல்லூரியின் Titanium 2026 தொழில்நுட்ப விழாவில் 50 போட்டியாளர்களில் 14-வது இடத்தைப் பிடித்தார்.',
    },
    publicationApproved: true,
  },
  {
    id: 'pub-ijraset-ecommerce-ml',
    title: {
      en: 'IJRASET Research Publication',
      ta: 'IJRASET ஆராய்ச்சிக் கட்டுரை வெளியீடு',
    },
    eventOrOrganization: 'IJRASET',
    recognitionType: 'recognition',
    awardOrPosition: {
      en: 'Published Paper',
      ta: 'வெளியிடப்பட்ட ஆராய்ச்சிக் கட்டுரை',
    },
    description: {
      en: 'Emotional Resonance Matching for Personalized E-Commerce Re-Engagement System using Machine Learning and Generative AI.',
      ta: 'இயந்திரக் கற்றல் மற்றும் ஜெனரேட்டிவ் AI-ஐப் பயன்படுத்தி தனிப்பயனாக்கப்பட்ட மின்-வணிக மறு-ஈடுபாட்டு அமைப்புக்கான உணர்வுபூர்வ பொருத்தம் (IJRASET).',
    },
    publicationApproved: true,
  },
];

export const APPROVED_FREELANCE_WORK: readonly FreelanceRecord[] = [];
