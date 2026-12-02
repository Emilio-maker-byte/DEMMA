// =====================================================================
// CAREERS BY MAJOR: shared by coffee_filtered_page_2.html (step 2) and the
// filter panel on mentor_swipe.html. Mentors in mentors_data.js should use
// these same career names.
// =====================================================================
const GENERAL_CAREERS = [
  "Software Engineering", "Data Science", "Cybersecurity", "Product Management",
  "UX/UI Design", "Digital Marketing", "Financial Analysis", "Management Consulting",
  "Healthcare", "Research & Academia", "Teaching", "Law", "Nonprofit Management", "Entrepreneurship"
];

const CAREERS_BY_MAJOR = {
  "Accounting": ["Public Accounting (CPA)", "Tax Accounting", "Auditing", "Forensic Accounting", "Corporate Finance", "Financial Planning", "Management Consulting"],
  "Biology": ["Medicine / Pre-Med", "Biotech Research", "Genetic Counseling", "Environmental Science", "Public Health", "Pharmaceutical Sales", "Lab Research"],
  "Business Administration": ["Management Consulting", "Operations Management", "Human Resources", "Sales", "Project Management", "Supply Chain", "Entrepreneurship"],
  "Chemistry": ["Pharmaceutical Research", "Chemical Engineering", "Forensic Science", "Quality Control", "Materials Science", "Environmental Chemistry"],
  "Communications": ["Public Relations", "Journalism", "Social Media Management", "Corporate Communications", "Content Strategy", "Broadcasting"],
  "Computer Science": ["Software Engineering", "Web Development", "Mobile Development", "Data Science", "Machine Learning / AI", "Cybersecurity", "Game Development", "Cloud / DevOps"],
  "Criminal Justice": ["Law Enforcement", "Forensic Investigation", "Corrections", "Law / Paralegal", "Victim Advocacy", "Federal Agencies"],
  "Economics": ["Financial Analysis", "Economic Research", "Policy Analysis", "Management Consulting", "Investment Banking", "Data Analytics"],
  "Education": ["Elementary Teaching", "Secondary Teaching", "Special Education", "School Counseling", "Educational Administration", "Curriculum Design"],
  "Electrical Engineering": ["Power Systems", "Embedded Systems", "Electronics Design", "Telecommunications", "Robotics", "Renewable Energy"],
  "English": ["Publishing", "Technical Writing", "Copywriting", "Editing", "Teaching", "Content Marketing"],
  "Finance": ["Investment Banking", "Financial Planning", "Corporate Finance", "Commercial Banking", "Risk Management", "Wealth Management"],
  "Graphic Design": ["UX/UI Design", "Branding & Identity", "Illustration", "Motion Graphics", "Web Design", "Art Direction"],
  "History": ["Museums & Archives", "Teaching", "Law", "Public History", "Research & Academia", "Government"],
  "Information Systems": ["IT Support", "Systems Analysis", "Database Administration", "Cybersecurity", "Business Intelligence", "IT Project Management"],
  "Marketing": ["Digital Marketing", "Brand Management", "Market Research", "Social Media Marketing", "Advertising", "Product Marketing"],
  "Mathematics": ["Actuarial Science", "Data Science", "Data Analytics", "Quantitative Finance", "Statistics", "Teaching", "Operations Research"],
  "Mechanical Engineering": ["Automotive Engineering", "Aerospace Engineering", "Manufacturing", "Robotics", "HVAC & Energy", "Product Design"],
  "Nursing": ["Emergency Nursing", "Pediatric Nursing", "Nurse Practitioner", "Travel Nursing", "Public Health Nursing", "Nursing Education"],
  "Political Science": ["Law", "Government & Policy", "Political Campaigns", "Nonprofit Advocacy", "International Relations", "Lobbying"],
  "Psychology": ["Clinical Psychology", "Counseling", "School Psychology", "UX Research", "Human Resources", "Social Work"],
  "Sociology": ["Social Work", "Nonprofit Management", "Community Organizing", "Public Policy", "Market Research", "Human Resources"]
  // Undeclared / Other -> GENERAL_CAREERS
};

// Majors in the same order as the dropdown on coffee_filtered_page.html (step 1)
const MAJORS = ["Accounting", "Biology", "Business Administration", "Chemistry", "Communications", "Computer Science", "Criminal Justice", "Economics", "Education", "Electrical Engineering", "English", "Finance", "Graphic Design", "History", "Information Systems", "Marketing", "Mathematics", "Mechanical Engineering", "Nursing", "Political Science", "Psychology", "Sociology", "Undeclared", "Other"];

// The career choices for a major (Undeclared / Other get the general list)
function careersForMajor(major) {
  return CAREERS_BY_MAJOR[major] || GENERAL_CAREERS;
}

// Every career on any list. A student career NOT in here was typed in by them.
const ALL_CAREERS = [...new Set([...GENERAL_CAREERS, ...Object.values(CAREERS_BY_MAJOR).flat()])];
