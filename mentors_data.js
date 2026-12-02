// Shared mentor list: used by mentor_swipe.html and coffee_chat_list.html
// =====================================================================
// MENTORS (placeholder info: fill in real mentors here)
// Use the SAME wording as the options on the coffee chat filter pages so
// they match the student's filters:
//   company     -> where the mentor works (placeholder names are made up)
//   years       -> how many years they've worked there
//   major       -> one of the majors on coffee_filtered_page.html (step 1);
//                  counts as a match when it's the same as the student's
//   careers     -> career names from CAREERS_BY_MAJOR in careers_data.js
//   goals       -> Career Goals this mentor can help with
//   hobbies     -> any of the Hobbies (or your own)
//   frequency   -> Weekly | Every two weeks | Monthly | Once a semester | As needed
//   commitment  -> Low maintenance | High maintenance
// =====================================================================
const MENTORS = [
  {
    id: "ricky", name: "Ricky", role: "Software Engineer", year: "Class of 2020",
    company: "Brightline Software", years: 6,
    major: "Computer Science",
    bio: "Builds web apps for a living and loves helping students get ready for their first tech interviews.",
    careers: ["Software Engineering", "Web Development", "Cloud / DevOps"],
    goals: ["Land an internship", "Prepare for interviews", "Build a portfolio"],
    hobbies: ["Gaming", "Hiking & Outdoors", "Coding side projects"],
    frequency: "Every two weeks", commitment: "High maintenance"
  },
  {
    id: "maya", name: "Maya T.", role: "Marketing Manager", year: "Class of 2019",
    company: "Northstar Brands", years: 7,
    major: "Marketing",
    bio: "Leads brand campaigns and enjoys showing students how to turn class projects into portfolio pieces.",
    careers: ["Digital Marketing", "Brand Management", "Social Media Marketing"],
    goals: ["Build a portfolio", "Grow my network", "Improve my resume"],
    hobbies: ["Photography", "Travel", "Cooking & Baking"],
    frequency: "Monthly", commitment: "Low maintenance"
  },
  {
    id: "jordan", name: "Jordan P.", role: "Data Analyst", year: "Class of 2021",
    company: "Summit Analytics", years: 5,
    major: "Mathematics",
    bio: "Turns messy spreadsheets into clear answers. Happy to talk about breaking into data roles.",
    careers: ["Data Analytics", "Data Science", "Financial Analysis"],
    goals: ["Get my first full-time job", "Prepare for interviews", "Switch career paths"],
    hobbies: ["Sports", "Music", "Gaming"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "priya", name: "Priya S.", role: "UX Designer", year: "Class of 2018",
    company: "Studio Marigold", years: 8,
    major: "Graphic Design",
    bio: "Designs apps people actually enjoy using. Loves giving feedback on design portfolios.",
    careers: ["UX/UI Design", "Branding & Identity", "UX Research"],
    goals: ["Build a portfolio", "Land an internship", "Grow my network"],
    hobbies: ["Art & Drawing", "Reading", "Travel"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "marcus", name: "Marcus L.", role: "Nurse Practitioner", year: "Class of 2016",
    company: "Riverside Health Clinic", years: 10,
    major: "Nursing",
    bio: "Works in a busy clinic and mentors students thinking about healthcare or grad school.",
    careers: ["Nurse Practitioner", "Public Health Nursing", "Nursing Education"],
    goals: ["Explore grad school", "Get my first full-time job"],
    hobbies: ["Fitness", "Volunteering", "Cooking & Baking"],
    frequency: "Monthly", commitment: "Low maintenance"
  },
  {
    id: "elena", name: "Elena R.", role: "Management Consultant", year: "Class of 2017",
    company: "Clearpath Consulting", years: 9,
    major: "Economics",
    bio: "Helps companies solve big problems. Can walk you through case interviews step by step.",
    careers: ["Management Consulting", "Policy Analysis", "Investment Banking"],
    goals: ["Prepare for interviews", "Improve my resume", "Grow my network"],
    hobbies: ["Reading", "Dancing", "Travel"],
    frequency: "Once a semester", commitment: "Low maintenance"
  },
  {
    id: "devon", name: "Devon W.", role: "Startup Founder", year: "Class of 2015",
    company: "Founders Workshop", years: 11,
    major: "Business Administration",
    bio: "Started a small business right after graduating. Loves talking ideas, pitches, and first customers.",
    careers: ["Entrepreneurship", "Sales", "Product Marketing"],
    goals: ["Start a business", "Switch career paths", "Grow my network"],
    hobbies: ["Music", "Sports", "Movies & TV"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "sofia", name: "Sofia M.", role: "High School Teacher", year: "Class of 2019",
    company: "Oak Hill School District", years: 7,
    major: "Education",
    bio: "Teaches history and helps students figure out teaching certificates and grad programs.",
    careers: ["Secondary Teaching", "Curriculum Design", "Teaching"],
    goals: ["Explore grad school", "Get my first full-time job"],
    hobbies: ["Reading", "Volunteering", "Hiking & Outdoors"],
    frequency: "Monthly", commitment: "High maintenance"
  },
  // ----- More placeholder mentors: at least one for every career on step 2 -----
  {
    id: "aaliyahb", name: "Aaliyah B.", role: "CPA", year: "Class of 2010",
    company: "Ledgerly CPAs", years: 16,
    major: "Accounting",
    bio: "Works in Public Accounting (CPA) and enjoys helping students plan their first steps.",
    careers: ["Public Accounting (CPA)", "Tax Accounting", "Auditing"],
    goals: ["Land an internship", "Improve my resume", "Explore grad school"],
    hobbies: ["Sports", "Art & Drawing", "Movies & TV"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "benh", name: "Ben H.", role: "Forensic Accountant", year: "Class of 2013",
    company: "Granite Audit Partners", years: 12,
    major: "Accounting",
    bio: "Has spent years in Forensic Accounting. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Forensic Accounting", "Corporate Finance", "Financial Planning"],
    goals: ["Prepare for interviews", "Grow my network", "Start a business"],
    hobbies: ["Music", "Travel", "Dancing"],
    frequency: "Every two weeks", commitment: "High maintenance"
  },
  {
    id: "camilaf", name: "Camila F.", role: "Physician", year: "Class of 2016",
    company: "GreenLeaf Biotech", years: 10,
    major: "Biology",
    bio: "Started out as a Biology major and now works in Medicine / Pre-Med. Loves giving honest career advice.",
    careers: ["Medicine / Pre-Med", "Biotech Research", "Genetic Counseling"],
    goals: ["Build a portfolio", "Switch career paths", "Get my first full-time job"],
    hobbies: ["Photography", "Volunteering", "Gaming"],
    frequency: "Monthly", commitment: "Low maintenance"
  },
  {
    id: "danielo", name: "Daniel O.", role: "Environmental Scientist", year: "Class of 2019",
    company: "Valley Medical Center", years: 6,
    major: "Biology",
    bio: "Works in Environmental Science and enjoys helping students plan their first steps.",
    careers: ["Environmental Science", "Public Health", "Pharmaceutical Sales", "Lab Research"],
    goals: ["Explore grad school", "Land an internship", "Improve my resume"],
    hobbies: ["Hiking & Outdoors", "Sports", "Art & Drawing"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "esthern", name: "Esther N.", role: "Operations Manager", year: "Class of 2022",
    company: "Pinewood Operations Co.", years: 3,
    major: "Business Administration",
    bio: "Has spent years in Operations Management. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Operations Management", "Human Resources", "Project Management", "Supply Chain"],
    goals: ["Start a business", "Prepare for interviews", "Grow my network"],
    hobbies: ["Coding side projects", "Music", "Travel"],
    frequency: "As needed", commitment: "Low maintenance"
  },
  {
    id: "felixa", name: "Felix A.", role: "Pharmaceutical Scientist", year: "Class of 2012",
    company: "Helix Pharma", years: 14,
    major: "Chemistry",
    bio: "Started out as a Chemistry major and now works in Pharmaceutical Research. Loves giving honest career advice.",
    careers: ["Pharmaceutical Research", "Chemical Engineering", "Forensic Science"],
    goals: ["Get my first full-time job", "Build a portfolio", "Switch career paths"],
    hobbies: ["Fitness", "Photography", "Volunteering"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "gracel", name: "Grace L.", role: "Quality Control Chemist", year: "Class of 2015",
    company: "Crystal Labs", years: 10,
    major: "Chemistry",
    bio: "Works in Quality Control and enjoys helping students plan their first steps.",
    careers: ["Quality Control", "Materials Science", "Environmental Chemistry"],
    goals: ["Improve my resume", "Explore grad school", "Land an internship"],
    hobbies: ["Reading", "Hiking & Outdoors", "Sports"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "hirot", name: "Hiro T.", role: "PR Specialist", year: "Class of 2018",
    company: "Signal PR", years: 8,
    major: "Communications",
    bio: "Has spent years in Public Relations. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Public Relations", "Journalism", "Social Media Management"],
    goals: ["Grow my network", "Start a business", "Prepare for interviews"],
    hobbies: ["Cooking & Baking", "Coding side projects", "Music"],
    frequency: "Monthly", commitment: "High maintenance"
  },
  {
    id: "isabelv", name: "Isabel V.", role: "Communications Director", year: "Class of 2021",
    company: "Metro News Network", years: 4,
    major: "Communications",
    bio: "Started out as a Communications major and now works in Corporate Communications. Loves giving honest career advice.",
    careers: ["Corporate Communications", "Content Strategy", "Broadcasting"],
    goals: ["Switch career paths", "Get my first full-time job", "Build a portfolio"],
    hobbies: ["Movies & TV", "Fitness", "Photography"],
    frequency: "Once a semester", commitment: "Low maintenance"
  },
  {
    id: "jamalk", name: "Jamal K.", role: "Mobile Developer", year: "Class of 2011",
    company: "Pixel Forge Games", years: 14,
    major: "Computer Science",
    bio: "Works in Mobile Development and enjoys helping students plan their first steps.",
    careers: ["Mobile Development", "Machine Learning / AI", "Cybersecurity", "Game Development"],
    goals: ["Land an internship", "Improve my resume", "Explore grad school"],
    hobbies: ["Dancing", "Reading", "Hiking & Outdoors"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "kirad", name: "Kira D.", role: "Police Detective", year: "Class of 2014",
    company: "Lakeside Police Department", years: 12,
    major: "Criminal Justice",
    bio: "Has spent years in Law Enforcement. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Law Enforcement", "Forensic Investigation", "Corrections"],
    goals: ["Prepare for interviews", "Grow my network", "Start a business"],
    hobbies: ["Gaming", "Cooking & Baking", "Coding side projects"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "leos", name: "Leo S.", role: "Paralegal", year: "Class of 2017",
    company: "State Justice Center", years: 8,
    major: "Criminal Justice",
    bio: "Started out as a Criminal Justice major and now works in Law / Paralegal. Loves giving honest career advice.",
    careers: ["Law / Paralegal", "Victim Advocacy", "Federal Agencies"],
    goals: ["Build a portfolio", "Switch career paths", "Get my first full-time job"],
    hobbies: ["Art & Drawing", "Movies & TV", "Fitness"],
    frequency: "Every two weeks", commitment: "High maintenance"
  },
  {
    id: "meiw", name: "Mei W.", role: "Economist", year: "Class of 2020",
    company: "Harbor Economics Group", years: 5,
    major: "Economics",
    bio: "Works in Economic Research and enjoys helping students plan their first steps.",
    careers: ["Economic Research"],
    goals: ["Explore grad school", "Land an internship", "Improve my resume"],
    hobbies: ["Travel", "Dancing", "Reading"],
    frequency: "Monthly", commitment: "Low maintenance"
  },
  {
    id: "nater", name: "Nate R.", role: "Elementary School Teacher", year: "Class of 2010",
    company: "Maple Grove Elementary", years: 15,
    major: "Education",
    bio: "Has spent years in Elementary Teaching. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Elementary Teaching", "Special Education", "School Counseling", "Educational Administration"],
    goals: ["Start a business", "Prepare for interviews", "Grow my network"],
    hobbies: ["Volunteering", "Gaming", "Cooking & Baking"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "oliviaj", name: "Olivia J.", role: "Power Systems Engineer", year: "Class of 2013",
    company: "Voltline Energy", years: 13,
    major: "Electrical Engineering",
    bio: "Started out as a Electrical Engineering major and now works in Power Systems. Loves giving honest career advice.",
    careers: ["Power Systems", "Embedded Systems", "Electronics Design"],
    goals: ["Get my first full-time job", "Build a portfolio", "Switch career paths"],
    hobbies: ["Sports", "Art & Drawing", "Movies & TV"],
    frequency: "As needed", commitment: "Low maintenance"
  },
  {
    id: "pedrog", name: "Pedro G.", role: "Telecom Engineer", year: "Class of 2016",
    company: "Circuitworks", years: 9,
    major: "Electrical Engineering",
    bio: "Works in Telecommunications and enjoys helping students plan their first steps.",
    careers: ["Telecommunications", "Robotics", "Renewable Energy"],
    goals: ["Improve my resume", "Explore grad school", "Land an internship"],
    hobbies: ["Music", "Travel", "Dancing"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "quinne", name: "Quinn E.", role: "Book Editor", year: "Class of 2019",
    company: "Paper Lantern Press", years: 7,
    major: "English",
    bio: "Has spent years in Publishing. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Publishing", "Technical Writing", "Copywriting"],
    goals: ["Grow my network", "Start a business", "Prepare for interviews"],
    hobbies: ["Photography", "Volunteering", "Gaming"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "rosam", name: "Rosa M.", role: "Editor", year: "Class of 2022",
    company: "Wordsmith Agency", years: 3,
    major: "English",
    bio: "Started out as a English major and now works in Editing. Loves giving honest career advice.",
    careers: ["Editing", "Content Marketing"],
    goals: ["Switch career paths", "Get my first full-time job", "Build a portfolio"],
    hobbies: ["Hiking & Outdoors", "Sports", "Art & Drawing"],
    frequency: "Monthly", commitment: "High maintenance"
  },
  {
    id: "samirp", name: "Samir P.", role: "Commercial Banker", year: "Class of 2012",
    company: "Bluewater Bank", years: 14,
    major: "Finance",
    bio: "Works in Commercial Banking and enjoys helping students plan their first steps.",
    careers: ["Commercial Banking", "Risk Management", "Wealth Management"],
    goals: ["Land an internship", "Improve my resume", "Explore grad school"],
    hobbies: ["Coding side projects", "Music", "Travel"],
    frequency: "Once a semester", commitment: "Low maintenance"
  },
  {
    id: "tessac", name: "Tessa C.", role: "Illustrator", year: "Class of 2015",
    company: "Inkwell Creative", years: 10,
    major: "Graphic Design",
    bio: "Has spent years in Illustration. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Illustration", "Motion Graphics", "Web Design", "Art Direction"],
    goals: ["Prepare for interviews", "Grow my network", "Start a business"],
    hobbies: ["Fitness", "Photography", "Volunteering"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "umai", name: "Uma I.", role: "Museum Curator", year: "Class of 2018",
    company: "City History Museum", years: 8,
    major: "History",
    bio: "Started out as a History major and now works in Museums & Archives. Loves giving honest career advice.",
    careers: ["Museums & Archives", "Law", "Public History"],
    goals: ["Build a portfolio", "Switch career paths", "Get my first full-time job"],
    hobbies: ["Reading", "Hiking & Outdoors", "Sports"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "victorz", name: "Victor Z.", role: "Professor", year: "Class of 2021",
    company: "Heritage Law Group", years: 4,
    major: "History",
    bio: "Works in Research & Academia and enjoys helping students plan their first steps.",
    careers: ["Research & Academia", "Government"],
    goals: ["Explore grad school", "Land an internship", "Improve my resume"],
    hobbies: ["Cooking & Baking", "Coding side projects", "Music"],
    frequency: "Every two weeks", commitment: "High maintenance"
  },
  {
    id: "wendyy", name: "Wendy Y.", role: "IT Support Lead", year: "Class of 2011",
    company: "DataBridge IT", years: 15,
    major: "Information Systems",
    bio: "Has spent years in IT Support. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["IT Support", "Systems Analysis", "Database Administration"],
    goals: ["Start a business", "Prepare for interviews", "Grow my network"],
    hobbies: ["Movies & TV", "Fitness", "Photography"],
    frequency: "Monthly", commitment: "Low maintenance"
  },
  {
    id: "xavierq", name: "Xavier Q.", role: "BI Analyst", year: "Class of 2014",
    company: "Netwise Solutions", years: 11,
    major: "Information Systems",
    bio: "Started out as a Information Systems major and now works in Business Intelligence. Loves giving honest career advice.",
    careers: ["Business Intelligence", "IT Project Management"],
    goals: ["Get my first full-time job", "Build a portfolio", "Switch career paths"],
    hobbies: ["Dancing", "Reading", "Hiking & Outdoors"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "yarah", name: "Yara H.", role: "Market Researcher", year: "Class of 2017",
    company: "Bold Echo Media", years: 8,
    major: "Marketing",
    bio: "Works in Market Research and enjoys helping students plan their first steps.",
    careers: ["Market Research", "Advertising"],
    goals: ["Improve my resume", "Explore grad school", "Land an internship"],
    hobbies: ["Gaming", "Cooking & Baking", "Coding side projects"],
    frequency: "As needed", commitment: "Low maintenance"
  },
  {
    id: "zaneb", name: "Zane B.", role: "Actuary", year: "Class of 2020",
    company: "Keystone Actuarial", years: 5,
    major: "Mathematics",
    bio: "Has spent years in Actuarial Science. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Actuarial Science", "Quantitative Finance", "Statistics", "Operations Research"],
    goals: ["Grow my network", "Start a business", "Prepare for interviews"],
    hobbies: ["Art & Drawing", "Movies & TV", "Fitness"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "amarao", name: "Amara O.", role: "Automotive Engineer", year: "Class of 2010",
    company: "Torque Motors", years: 16,
    major: "Mechanical Engineering",
    bio: "Started out as a Mechanical Engineering major and now works in Automotive Engineering. Loves giving honest career advice.",
    careers: ["Automotive Engineering", "Aerospace Engineering", "Manufacturing"],
    goals: ["Switch career paths", "Get my first full-time job", "Build a portfolio"],
    hobbies: ["Travel", "Dancing", "Reading"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "brooket", name: "Brooke T.", role: "Energy Engineer", year: "Class of 2013",
    company: "SkyArc Aerospace", years: 12,
    major: "Mechanical Engineering",
    bio: "Works in HVAC & Energy and enjoys helping students plan their first steps.",
    careers: ["HVAC & Energy", "Product Design"],
    goals: ["Land an internship", "Improve my resume", "Explore grad school"],
    hobbies: ["Volunteering", "Gaming", "Cooking & Baking"],
    frequency: "Monthly", commitment: "High maintenance"
  },
  {
    id: "carlosn", name: "Carlos N.", role: "ER Nurse", year: "Class of 2016",
    company: "Lakeview Children's Hospital", years: 9,
    major: "Nursing",
    bio: "Has spent years in Emergency Nursing. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Emergency Nursing", "Pediatric Nursing", "Travel Nursing"],
    goals: ["Prepare for interviews", "Grow my network", "Start a business"],
    hobbies: ["Sports", "Art & Drawing", "Movies & TV"],
    frequency: "Once a semester", commitment: "Low maintenance"
  },
  {
    id: "danaf", name: "Dana F.", role: "Policy Advisor", year: "Class of 2019",
    company: "Capitol Policy Institute", years: 7,
    major: "Political Science",
    bio: "Started out as a Political Science major and now works in Government & Policy. Loves giving honest career advice.",
    careers: ["Government & Policy", "Political Campaigns", "Nonprofit Advocacy"],
    goals: ["Build a portfolio", "Switch career paths", "Get my first full-time job"],
    hobbies: ["Music", "Travel", "Dancing"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "eliw", name: "Eli W.", role: "Foreign Affairs Analyst", year: "Class of 2022",
    company: "Civic Voice Alliance", years: 3,
    major: "Political Science",
    bio: "Works in International Relations and enjoys helping students plan their first steps.",
    careers: ["International Relations", "Lobbying"],
    goals: ["Explore grad school", "Land an internship", "Improve my resume"],
    hobbies: ["Photography", "Volunteering", "Gaming"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "fatimar", name: "Fatima R.", role: "Clinical Psychologist", year: "Class of 2012",
    company: "Mindful Path Counseling", years: 14,
    major: "Psychology",
    bio: "Has spent years in Clinical Psychology. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Clinical Psychology", "Counseling", "School Psychology", "Social Work"],
    goals: ["Start a business", "Prepare for interviews", "Grow my network"],
    hobbies: ["Hiking & Outdoors", "Sports", "Art & Drawing"],
    frequency: "Every two weeks", commitment: "High maintenance"
  },
  {
    id: "gabel", name: "Gabe L.", role: "Nonprofit Director", year: "Class of 2015",
    company: "Community Bridges Nonprofit", years: 11,
    major: "Sociology",
    bio: "Started out as a Sociology major and now works in Nonprofit Management. Loves giving honest career advice.",
    careers: ["Nonprofit Management", "Community Organizing", "Public Policy"],
    goals: ["Get my first full-time job", "Build a portfolio", "Switch career paths"],
    hobbies: ["Coding side projects", "Music", "Travel"],
    frequency: "Monthly", commitment: "Low maintenance"
  },
  {
    id: "hanas", name: "Hana S.", role: "Product Manager", year: "Class of 2018",
    company: "Meridian Group", years: 6,
    major: "Business Administration",
    bio: "Works in Product Management and enjoys helping students plan their first steps.",
    careers: ["Product Management", "Healthcare"],
    goals: ["Improve my resume", "Explore grad school", "Land an internship"],
    hobbies: ["Fitness", "Photography", "Volunteering"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  // ----- Second mentor for every career (so each career has 2 cards) -----
  {
    id: "adriana", name: "Adrian A.", role: "Tax Accountant", year: "Class of 2009",
    company: "Ledgerly CPAs", years: 17,
    major: "Accounting",
    bio: "Has spent years in Tax Accounting. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Tax Accounting", "Auditing", "Forensic Accounting"],
    goals: ["Get my first full-time job", "Improve my resume", "Grow my network"],
    hobbies: ["Gaming", "Photography", "Movies & TV"],
    frequency: "Monthly", commitment: "High maintenance"
  },
  {
    id: "biancah", name: "Bianca H.", role: "Corporate Finance Manager", year: "Class of 2014",
    company: "Granite Audit Partners", years: 11,
    major: "Accounting",
    bio: "Started out as a Accounting major and now works in Corporate Finance. Loves giving honest career advice.",
    careers: ["Corporate Finance", "Financial Planning", "Management Consulting", "Public Accounting (CPA)"],
    goals: ["Grow my network", "Switch career paths", "Land an internship"],
    hobbies: ["Cooking & Baking", "Volunteering", "Fitness"],
    frequency: "Once a semester", commitment: "Low maintenance"
  },
  {
    id: "calebp", name: "Caleb P.", role: "Biotech Researcher", year: "Class of 2019",
    company: "Evergreen Environmental", years: 5,
    major: "Biology",
    bio: "Works in Biotech Research and enjoys helping students plan their first steps.",
    careers: ["Biotech Research", "Genetic Counseling", "Environmental Science"],
    goals: ["Land an internship", "Prepare for interviews", "Build a portfolio"],
    hobbies: ["Coding side projects", "Gaming", "Photography"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "deliaa", name: "Delia A.", role: "Public Health Specialist", year: "Class of 2010",
    company: "GreenLeaf Biotech", years: 16,
    major: "Biology",
    bio: "Has spent years in Public Health. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Public Health", "Pharmaceutical Sales", "Lab Research", "Medicine / Pre-Med"],
    goals: ["Build a portfolio", "Explore grad school", "Start a business"],
    hobbies: ["Music", "Cooking & Baking", "Volunteering"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "emekah", name: "Emeka H.", role: "HR Manager", year: "Class of 2015",
    company: "Founders Workshop", years: 10,
    major: "Business Administration",
    bio: "Started out as a Business Administration major and now works in Human Resources. Loves giving honest career advice.",
    careers: ["Human Resources", "Sales", "Project Management"],
    goals: ["Start a business", "Get my first full-time job", "Improve my resume"],
    hobbies: ["Travel", "Coding side projects", "Gaming"],
    frequency: "Every two weeks", commitment: "High maintenance"
  },
  {
    id: "fionap", name: "Fiona P.", role: "Supply Chain Analyst", year: "Class of 2020",
    company: "Pinewood Operations Co.", years: 4,
    major: "Business Administration",
    bio: "Works in Supply Chain and enjoys helping students plan their first steps.",
    careers: ["Supply Chain", "Entrepreneurship", "Operations Management"],
    goals: ["Improve my resume", "Grow my network", "Switch career paths"],
    hobbies: ["Dancing", "Music", "Cooking & Baking"],
    frequency: "Monthly", commitment: "Low maintenance"
  },
  {
    id: "gavina", name: "Gavin A.", role: "Chemical Engineer", year: "Class of 2011",
    company: "Helix Pharma", years: 15,
    major: "Chemistry",
    bio: "Has spent years in Chemical Engineering. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Chemical Engineering", "Forensic Science", "Quality Control"],
    goals: ["Switch career paths", "Land an internship", "Prepare for interviews"],
    hobbies: ["Reading", "Travel", "Coding side projects"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "haileyh", name: "Hailey H.", role: "Materials Scientist", year: "Class of 2016",
    company: "Crystal Labs", years: 9,
    major: "Chemistry",
    bio: "Started out as a Chemistry major and now works in Materials Science. Loves giving honest career advice.",
    careers: ["Materials Science", "Environmental Chemistry", "Pharmaceutical Research"],
    goals: ["Prepare for interviews", "Build a portfolio", "Explore grad school"],
    hobbies: ["Hiking & Outdoors", "Dancing", "Music"],
    frequency: "As needed", commitment: "Low maintenance"
  },
  {
    id: "imanip", name: "Imani P.", role: "Journalist", year: "Class of 2021",
    company: "Signal PR", years: 3,
    major: "Communications",
    bio: "Works in Journalism and enjoys helping students plan their first steps.",
    careers: ["Journalism", "Social Media Management", "Corporate Communications"],
    goals: ["Explore grad school", "Start a business", "Get my first full-time job"],
    hobbies: ["Sports", "Reading", "Travel"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "jonaha", name: "Jonah A.", role: "Content Strategist", year: "Class of 2012",
    company: "Metro News Network", years: 14,
    major: "Communications",
    bio: "Has spent years in Content Strategy. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Content Strategy", "Broadcasting", "Public Relations"],
    goals: ["Get my first full-time job", "Improve my resume", "Grow my network"],
    hobbies: ["Art & Drawing", "Hiking & Outdoors", "Dancing"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "keikoh", name: "Keiko H.", role: "Web Developer", year: "Class of 2017",
    company: "CloudNest Labs", years: 8,
    major: "Computer Science",
    bio: "Started out as a Computer Science major and now works in Web Development. Loves giving honest career advice.",
    careers: ["Web Development", "Mobile Development", "Data Science"],
    goals: ["Grow my network", "Switch career paths", "Land an internship"],
    hobbies: ["Movies & TV", "Sports", "Reading"],
    frequency: "Monthly", commitment: "High maintenance"
  },
  {
    id: "luisp", name: "Luis P.", role: "Machine Learning Engineer", year: "Class of 2022",
    company: "Ironclad Security", years: 2,
    major: "Computer Science",
    bio: "Works in Machine Learning / AI and enjoys helping students plan their first steps.",
    careers: ["Machine Learning / AI", "Cybersecurity", "Game Development"],
    goals: ["Land an internship", "Prepare for interviews", "Build a portfolio"],
    hobbies: ["Fitness", "Art & Drawing", "Hiking & Outdoors"],
    frequency: "Once a semester", commitment: "Low maintenance"
  },
  {
    id: "marena", name: "Maren A.", role: "DevOps Engineer", year: "Class of 2013",
    company: "Brightline Software", years: 13,
    major: "Computer Science",
    bio: "Has spent years in Cloud / DevOps. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Cloud / DevOps", "Software Engineering"],
    goals: ["Build a portfolio", "Explore grad school", "Start a business"],
    hobbies: ["Photography", "Movies & TV", "Sports"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "nikhilh", name: "Nikhil H.", role: "Crime Scene Investigator", year: "Class of 2018",
    company: "Lakeside Police Department", years: 7,
    major: "Criminal Justice",
    bio: "Started out as a Criminal Justice major and now works in Forensic Investigation. Loves giving honest career advice.",
    careers: ["Forensic Investigation", "Corrections", "Law / Paralegal"],
    goals: ["Start a business", "Get my first full-time job", "Improve my resume"],
    hobbies: ["Volunteering", "Fitness", "Art & Drawing"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "opalp", name: "Opal P.", role: "Victim Advocate", year: "Class of 2009",
    company: "State Justice Center", years: 15,
    major: "Criminal Justice",
    bio: "Works in Victim Advocacy and enjoys helping students plan their first steps.",
    careers: ["Victim Advocacy", "Federal Agencies", "Law Enforcement"],
    goals: ["Improve my resume", "Grow my network", "Switch career paths"],
    hobbies: ["Gaming", "Photography", "Movies & TV"],
    frequency: "Every two weeks", commitment: "High maintenance"
  },
  {
    id: "pabloa", name: "Pablo A.", role: "Economist", year: "Class of 2014",
    company: "Clearpath Consulting", years: 12,
    major: "Economics",
    bio: "Has spent years in Economic Research. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Economic Research", "Policy Analysis", "Investment Banking"],
    goals: ["Switch career paths", "Land an internship", "Prepare for interviews"],
    hobbies: ["Cooking & Baking", "Volunteering", "Fitness"],
    frequency: "Monthly", commitment: "Low maintenance"
  },
  {
    id: "rainah", name: "Raina H.", role: "Data Analyst", year: "Class of 2019",
    company: "Harbor Economics Group", years: 6,
    major: "Economics",
    bio: "Started out as a Economics major and now works in Data Analytics. Loves giving honest career advice.",
    careers: ["Data Analytics", "Financial Analysis"],
    goals: ["Prepare for interviews", "Build a portfolio", "Explore grad school"],
    hobbies: ["Coding side projects", "Gaming", "Photography"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "simonep", name: "Simone P.", role: "High School Teacher", year: "Class of 2010",
    company: "Oak Hill School District", years: 14,
    major: "Education",
    bio: "Works in Secondary Teaching and enjoys helping students plan their first steps.",
    careers: ["Secondary Teaching", "Special Education", "School Counseling"],
    goals: ["Explore grad school", "Start a business", "Get my first full-time job"],
    hobbies: ["Music", "Cooking & Baking", "Volunteering"],
    frequency: "As needed", commitment: "Low maintenance"
  },
  {
    id: "theoa", name: "Theo A.", role: "School Principal", year: "Class of 2015",
    company: "Maple Grove Elementary", years: 11,
    major: "Education",
    bio: "Has spent years in Educational Administration. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Educational Administration", "Curriculum Design", "Elementary Teaching"],
    goals: ["Get my first full-time job", "Improve my resume", "Grow my network"],
    hobbies: ["Travel", "Coding side projects", "Gaming"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "ursulah", name: "Ursula H.", role: "Embedded Systems Engineer", year: "Class of 2020",
    company: "Voltline Energy", years: 5,
    major: "Electrical Engineering",
    bio: "Started out as a Electrical Engineering major and now works in Embedded Systems. Loves giving honest career advice.",
    careers: ["Embedded Systems", "Electronics Design", "Telecommunications"],
    goals: ["Grow my network", "Switch career paths", "Land an internship"],
    hobbies: ["Dancing", "Music", "Cooking & Baking"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "vikramp", name: "Vikram P.", role: "Robotics Engineer", year: "Class of 2011",
    company: "Circuitworks", years: 13,
    major: "Electrical Engineering",
    bio: "Works in Robotics and enjoys helping students plan their first steps.",
    careers: ["Robotics", "Renewable Energy", "Power Systems"],
    goals: ["Land an internship", "Prepare for interviews", "Build a portfolio"],
    hobbies: ["Reading", "Travel", "Coding side projects"],
    frequency: "Monthly", commitment: "High maintenance"
  },
  {
    id: "willaa", name: "Willa A.", role: "Technical Writer", year: "Class of 2016",
    company: "Paper Lantern Press", years: 10,
    major: "English",
    bio: "Has spent years in Technical Writing. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Technical Writing", "Copywriting", "Editing"],
    goals: ["Build a portfolio", "Explore grad school", "Start a business"],
    hobbies: ["Hiking & Outdoors", "Dancing", "Music"],
    frequency: "Once a semester", commitment: "Low maintenance"
  },
  {
    id: "yusufh", name: "Yusuf H.", role: "Teacher", year: "Class of 2021",
    company: "Wordsmith Agency", years: 4,
    major: "English",
    bio: "Started out as a English major and now works in Teaching. Loves giving honest career advice.",
    careers: ["Teaching", "Content Marketing", "Publishing"],
    goals: ["Start a business", "Get my first full-time job", "Improve my resume"],
    hobbies: ["Sports", "Reading", "Travel"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "zoep", name: "Zoe P.", role: "Risk Analyst", year: "Class of 2012",
    company: "Cedar Wealth Advisors", years: 12,
    major: "Finance",
    bio: "Works in Risk Management and enjoys helping students plan their first steps.",
    careers: ["Risk Management", "Wealth Management", "Commercial Banking"],
    goals: ["Improve my resume", "Grow my network", "Switch career paths"],
    hobbies: ["Art & Drawing", "Hiking & Outdoors", "Dancing"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "andrea", name: "Andre A.", role: "Brand Designer", year: "Class of 2017",
    company: "Studio Marigold", years: 9,
    major: "Graphic Design",
    bio: "Has spent years in Branding & Identity. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Branding & Identity", "Illustration", "Motion Graphics"],
    goals: ["Switch career paths", "Land an internship", "Prepare for interviews"],
    hobbies: ["Movies & TV", "Sports", "Reading"],
    frequency: "Every two weeks", commitment: "High maintenance"
  },
  {
    id: "bellah", name: "Bella H.", role: "Web Designer", year: "Class of 2022",
    company: "Inkwell Creative", years: 3,
    major: "Graphic Design",
    bio: "Started out as a Graphic Design major and now works in Web Design. Loves giving honest career advice.",
    careers: ["Web Design", "Art Direction", "UX/UI Design"],
    goals: ["Prepare for interviews", "Build a portfolio", "Explore grad school"],
    hobbies: ["Fitness", "Art & Drawing", "Hiking & Outdoors"],
    frequency: "Monthly", commitment: "Low maintenance"
  },
  {
    id: "cyrusp", name: "Cyrus P.", role: "Attorney", year: "Class of 2013",
    company: "City History Museum", years: 11,
    major: "History",
    bio: "Works in Law and enjoys helping students plan their first steps.",
    careers: ["Law", "Public History", "Research & Academia"],
    goals: ["Explore grad school", "Start a business", "Get my first full-time job"],
    hobbies: ["Photography", "Movies & TV", "Sports"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "daphnea", name: "Daphne A.", role: "Government Analyst", year: "Class of 2018",
    company: "Heritage Law Group", years: 8,
    major: "History",
    bio: "Has spent years in Government. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Government", "Museums & Archives"],
    goals: ["Get my first full-time job", "Improve my resume", "Grow my network"],
    hobbies: ["Volunteering", "Fitness", "Art & Drawing"],
    frequency: "As needed", commitment: "Low maintenance"
  },
  {
    id: "ezrah", name: "Ezra H.", role: "Systems Analyst", year: "Class of 2009",
    company: "DataBridge IT", years: 16,
    major: "Information Systems",
    bio: "Started out as a Information Systems major and now works in Systems Analysis. Loves giving honest career advice.",
    careers: ["Systems Analysis", "Database Administration", "Business Intelligence"],
    goals: ["Grow my network", "Switch career paths", "Land an internship"],
    hobbies: ["Gaming", "Photography", "Movies & TV"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "freyap", name: "Freya P.", role: "IT Project Manager", year: "Class of 2014",
    company: "Netwise Solutions", years: 10,
    major: "Information Systems",
    bio: "Works in IT Project Management and enjoys helping students plan their first steps.",
    careers: ["IT Project Management", "IT Support"],
    goals: ["Land an internship", "Prepare for interviews", "Build a portfolio"],
    hobbies: ["Cooking & Baking", "Volunteering", "Fitness"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "gideona", name: "Gideon A.", role: "Brand Manager", year: "Class of 2019",
    company: "Northstar Brands", years: 7,
    major: "Marketing",
    bio: "Has spent years in Brand Management. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Brand Management", "Market Research", "Social Media Marketing"],
    goals: ["Build a portfolio", "Explore grad school", "Start a business"],
    hobbies: ["Coding side projects", "Gaming", "Photography"],
    frequency: "Monthly", commitment: "High maintenance"
  },
  {
    id: "harperh", name: "Harper H.", role: "Advertising Manager", year: "Class of 2010",
    company: "Bold Echo Media", years: 15,
    major: "Marketing",
    bio: "Started out as a Marketing major and now works in Advertising. Loves giving honest career advice.",
    careers: ["Advertising", "Product Marketing", "Digital Marketing"],
    goals: ["Start a business", "Get my first full-time job", "Improve my resume"],
    hobbies: ["Music", "Cooking & Baking", "Volunteering"],
    frequency: "Once a semester", commitment: "Low maintenance"
  },
  {
    id: "irisp", name: "Iris P.", role: "Quant Analyst", year: "Class of 2015",
    company: "Summit Analytics", years: 9,
    major: "Mathematics",
    bio: "Works in Quantitative Finance and enjoys helping students plan their first steps.",
    careers: ["Quantitative Finance", "Statistics", "Operations Research", "Actuarial Science"],
    goals: ["Improve my resume", "Grow my network", "Switch career paths"],
    hobbies: ["Travel", "Coding side projects", "Gaming"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "jaspera", name: "Jasper A.", role: "Aerospace Engineer", year: "Class of 2020",
    company: "Torque Motors", years: 6,
    major: "Mechanical Engineering",
    bio: "Has spent years in Aerospace Engineering. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Aerospace Engineering", "Manufacturing", "HVAC & Energy"],
    goals: ["Switch career paths", "Land an internship", "Prepare for interviews"],
    hobbies: ["Dancing", "Music", "Cooking & Baking"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "kalanih", name: "Kalani H.", role: "Product Design Engineer", year: "Class of 2011",
    company: "SkyArc Aerospace", years: 14,
    major: "Mechanical Engineering",
    bio: "Started out as a Mechanical Engineering major and now works in Product Design. Loves giving honest career advice.",
    careers: ["Product Design", "Automotive Engineering"],
    goals: ["Prepare for interviews", "Build a portfolio", "Explore grad school"],
    hobbies: ["Reading", "Travel", "Coding side projects"],
    frequency: "Every two weeks", commitment: "High maintenance"
  },
  {
    id: "luciap", name: "Lucia P.", role: "Pediatric Nurse", year: "Class of 2016",
    company: "Riverside Health Clinic", years: 8,
    major: "Nursing",
    bio: "Works in Pediatric Nursing and enjoys helping students plan their first steps.",
    careers: ["Pediatric Nursing", "Nurse Practitioner", "Travel Nursing"],
    goals: ["Explore grad school", "Start a business", "Get my first full-time job"],
    hobbies: ["Hiking & Outdoors", "Dancing", "Music"],
    frequency: "Monthly", commitment: "Low maintenance"
  },
  {
    id: "mateoa", name: "Mateo A.", role: "Public Health Nurse", year: "Class of 2021",
    company: "Lakeview Children's Hospital", years: 5,
    major: "Nursing",
    bio: "Has spent years in Public Health Nursing. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Public Health Nursing", "Nursing Education", "Emergency Nursing"],
    goals: ["Get my first full-time job", "Improve my resume", "Grow my network"],
    hobbies: ["Sports", "Reading", "Travel"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "naomih", name: "Naomi H.", role: "Campaign Manager", year: "Class of 2012",
    company: "Capitol Policy Institute", years: 13,
    major: "Political Science",
    bio: "Started out as a Political Science major and now works in Political Campaigns. Loves giving honest career advice.",
    careers: ["Political Campaigns", "Nonprofit Advocacy", "International Relations"],
    goals: ["Grow my network", "Switch career paths", "Land an internship"],
    hobbies: ["Art & Drawing", "Hiking & Outdoors", "Dancing"],
    frequency: "As needed", commitment: "Low maintenance"
  },
  {
    id: "oscarp", name: "Oscar P.", role: "Lobbyist", year: "Class of 2017",
    company: "Civic Voice Alliance", years: 7,
    major: "Political Science",
    bio: "Works in Lobbying and enjoys helping students plan their first steps.",
    careers: ["Lobbying", "Government & Policy"],
    goals: ["Land an internship", "Prepare for interviews", "Build a portfolio"],
    hobbies: ["Movies & TV", "Sports", "Reading"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "priyankaa", name: "Priyanka A.", role: "Licensed Counselor", year: "Class of 2022",
    company: "Bayside School District", years: 4,
    major: "Psychology",
    bio: "Has spent years in Counseling. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Counseling", "School Psychology", "UX Research"],
    goals: ["Build a portfolio", "Explore grad school", "Start a business"],
    hobbies: ["Fitness", "Art & Drawing", "Hiking & Outdoors"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "reggieh", name: "Reggie H.", role: "Social Worker", year: "Class of 2013",
    company: "Mindful Path Counseling", years: 12,
    major: "Psychology",
    bio: "Started out as a Psychology major and now works in Social Work. Loves giving honest career advice.",
    careers: ["Social Work", "Clinical Psychology"],
    goals: ["Start a business", "Get my first full-time job", "Improve my resume"],
    hobbies: ["Photography", "Movies & TV", "Sports"],
    frequency: "Monthly", commitment: "High maintenance"
  },
  {
    id: "sanap", name: "Sana P.", role: "Community Organizer", year: "Class of 2018",
    company: "Hope Street Services", years: 6,
    major: "Sociology",
    bio: "Works in Community Organizing and enjoys helping students plan their first steps.",
    careers: ["Community Organizing", "Public Policy", "Nonprofit Management"],
    goals: ["Improve my resume", "Grow my network", "Switch career paths"],
    hobbies: ["Volunteering", "Fitness", "Art & Drawing"],
    frequency: "Once a semester", commitment: "Low maintenance"
  },
  {
    id: "tobiasa", name: "Tobias A.", role: "Healthcare Administrator", year: "Class of 2009",
    company: "Meridian Group", years: 17,
    major: "Business Administration",
    bio: "Has spent years in Healthcare. Happy to answer questions and share what the day-to-day is really like.",
    careers: ["Healthcare", "Product Management"],
    goals: ["Switch career paths", "Land an internship", "Prepare for interviews"],
    hobbies: ["Gaming", "Photography", "Movies & TV"],
    frequency: "As needed", commitment: "High maintenance"
  },
  // ---------------------------------------------------------------------
  // MORE PLACEHOLDER MENTORS: each career on the filter page has a random
  // 3-6 mentors in total (some careers get 3, others up to 6)
  // ---------------------------------------------------------------------
  {
    id: "loganr", name: "Logan R.", role: "Archivist", year: "Class of 2020",
    company: "State Historical Society", years: 6,
    major: "History",
    bio: "Switched into Museums & Archives after college and is glad to talk through career changes.",
    careers: ["Museums & Archives", "Teaching", "Public History"],
    goals: ["Build a portfolio", "Improve my resume", "Grow my network"],
    hobbies: ["Fitness", "Hiking & Outdoors", "Cooking & Baking"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "emmaf", name: "Emma F.", role: "Community Organizer", year: "Class of 2017",
    company: "Hope Street Services", years: 9,
    major: "Sociology",
    bio: "Switched into Community Organizing after college and is glad to talk through career changes.",
    careers: ["Community Organizing", "Human Resources"],
    goals: ["Switch career paths", "Grow my network", "Prepare for interviews"],
    hobbies: ["Hiking & Outdoors", "Music", "Reading"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "cameronl", name: "Cameron L.", role: "Manufacturing Engineer", year: "Class of 2021",
    company: "Orbital Aerospace", years: 5,
    major: "Mechanical Engineering",
    bio: "Got into Manufacturing right after graduating and enjoys giving honest career advice.",
    careers: ["Manufacturing", "Robotics"],
    goals: ["Build a portfolio", "Prepare for interviews", "Land an internship"],
    hobbies: ["Gaming", "Photography", "Cooking & Baking"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "valeriae", name: "Valeria E.", role: "Risk Analyst", year: "Class of 2019",
    company: "Pinnacle Financial", years: 7,
    major: "Finance",
    bio: "Works in Risk Management and loves helping students figure out their first steps.",
    careers: ["Risk Management", "Corporate Finance"],
    goals: ["Grow my network", "Start a business", "Prepare for interviews"],
    hobbies: ["Volunteering", "Art & Drawing", "Cooking & Baking"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "liamr", name: "Liam R.", role: "Public Policy Analyst", year: "Class of 2008",
    company: "Neighborhood Futures", years: 18,
    major: "Sociology",
    bio: "Enjoys helping students break into Public Policy and prepare for interviews.",
    careers: ["Public Policy", "Social Work"],
    goals: ["Build a portfolio", "Prepare for interviews", "Start a business"],
    hobbies: ["Photography", "Art & Drawing", "Fitness"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "sadiel", name: "Sadie L.", role: "BI Analyst", year: "Class of 2006",
    company: "Bluepeak IT", years: 20,
    major: "Information Systems",
    bio: "Got into Business Intelligence right after graduating and enjoys giving honest career advice.",
    careers: ["Business Intelligence", "IT Support", "Systems Analysis"],
    goals: ["Get my first full-time job", "Grow my network", "Switch career paths"],
    hobbies: ["Music", "Movies & TV", "Hiking & Outdoors"],
    frequency: "Once a semester", commitment: "Low maintenance"
  },
  {
    id: "anikar", name: "Anika R.", role: "Statistician", year: "Class of 2019",
    company: "Quantia Partners", years: 7,
    major: "Mathematics",
    bio: "Has spent years in Statistics. Happy to share what the day-to-day is really like.",
    careers: ["Statistics", "Teaching"],
    goals: ["Switch career paths", "Land an internship", "Explore grad school"],
    hobbies: ["Photography", "Reading", "Gaming"],
    frequency: "Monthly", commitment: "High maintenance"
  },
  {
    id: "anikav", name: "Anika V.", role: "Product Marketing Manager", year: "Class of 2006",
    company: "Trendline Research", years: 20,
    major: "Marketing",
    bio: "Switched into Product Marketing after college and is glad to talk through career changes.",
    careers: ["Product Marketing", "Digital Marketing"],
    goals: ["Start a business", "Land an internship", "Switch career paths"],
    hobbies: ["Photography", "Cooking & Baking", "Dancing"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "omarb", name: "Omar B.", role: "Public Health Analyst", year: "Class of 2015",
    company: "Greenleaf Bio", years: 11,
    major: "Biology",
    bio: "Has spent years in Public Health. Happy to share what the day-to-day is really like.",
    careers: ["Public Health", "Environmental Science"],
    goals: ["Start a business", "Prepare for interviews", "Grow my network"],
    hobbies: ["Art & Drawing", "Reading", "Gaming"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "zionm", name: "Zion M.", role: "Technical Writer", year: "Class of 2022",
    company: "Inkwell Press", years: 4,
    major: "English",
    bio: "Has spent years in Technical Writing. Happy to share what the day-to-day is really like.",
    careers: ["Technical Writing", "Copywriting"],
    goals: ["Build a portfolio", "Switch career paths", "Start a business"],
    hobbies: ["Coding side projects", "Cooking & Baking", "Movies & TV"],
    frequency: "As needed", commitment: "Low maintenance"
  },
  {
    id: "tylerd", name: "Tyler D.", role: "Financial Planner", year: "Class of 2014",
    company: "Harborstone Bank", years: 12,
    major: "Finance",
    bio: "Works in Financial Planning and loves helping students figure out their first steps.",
    careers: ["Financial Planning", "Risk Management", "Corporate Finance"],
    goals: ["Land an internship", "Build a portfolio", "Switch career paths"],
    hobbies: ["Art & Drawing", "Hiking & Outdoors", "Volunteering"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "lailae", name: "Laila E.", role: "Advocacy Director", year: "Class of 2018",
    company: "Global Affairs Council", years: 8,
    major: "Political Science",
    bio: "Got into Nonprofit Advocacy right after graduating and enjoys giving honest career advice.",
    careers: ["Nonprofit Advocacy", "Political Campaigns", "International Relations"],
    goals: ["Land an internship", "Explore grad school", "Build a portfolio"],
    hobbies: ["Travel", "Hiking & Outdoors", "Reading"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "boo", name: "Bo O.", role: "IT Project Manager", year: "Class of 2009",
    company: "Datacore Systems", years: 17,
    major: "Information Systems",
    bio: "Mentors students interested in IT Project Management and loves reviewing resumes and portfolios.",
    careers: ["IT Project Management", "Business Intelligence", "Database Administration"],
    goals: ["Prepare for interviews", "Grow my network", "Get my first full-time job"],
    hobbies: ["Reading", "Music", "Hiking & Outdoors"],
    frequency: "As needed", commitment: "Low maintenance"
  },
  {
    id: "rileyg", name: "Riley G.", role: "School Psychologist", year: "Class of 2011",
    company: "Mindful Path Counseling", years: 15,
    major: "Psychology",
    bio: "Works in School Psychology and loves helping students figure out their first steps.",
    careers: ["School Psychology", "Counseling"],
    goals: ["Build a portfolio", "Start a business", "Get my first full-time job"],
    hobbies: ["Movies & TV", "Coding side projects", "Music"],
    frequency: "Monthly", commitment: "High maintenance"
  },
  {
    id: "zione", name: "Zion E.", role: "Nonprofit Director", year: "Class of 2012",
    company: "Neighborhood Futures", years: 14,
    major: "Sociology",
    bio: "Switched into Nonprofit Management after college and is glad to talk through career changes.",
    careers: ["Nonprofit Management", "Social Work"],
    goals: ["Grow my network", "Land an internship", "Switch career paths"],
    hobbies: ["Photography", "Hiking & Outdoors", "Movies & TV"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "veran", name: "Vera N.", role: "Attorney", year: "Class of 2019",
    company: "City Heritage Museum", years: 7,
    major: "History",
    bio: "Got into Law right after graduating and enjoys giving honest career advice.",
    careers: ["Law", "Public History"],
    goals: ["Start a business", "Prepare for interviews", "Build a portfolio"],
    hobbies: ["Cooking & Baking", "Music", "Fitness"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "parkerf", name: "Parker F.", role: "Professor", year: "Class of 2022",
    company: "Westbrook University", years: 4,
    major: "History",
    bio: "Switched into Research & Academia after college and is glad to talk through career changes.",
    careers: ["Research & Academia", "Law", "Government"],
    goals: ["Explore grad school", "Improve my resume", "Build a portfolio"],
    hobbies: ["Sports", "Volunteering", "Movies & TV"],
    frequency: "Monthly", commitment: "Low maintenance"
  },
  {
    id: "blaket", name: "Blake T.", role: "Journalist", year: "Class of 2021",
    company: "Signal Broadcasting", years: 5,
    major: "Communications",
    bio: "Works in Journalism and loves helping students figure out their first steps.",
    careers: ["Journalism", "Social Media Management", "Corporate Communications"],
    goals: ["Get my first full-time job", "Build a portfolio", "Prepare for interviews"],
    hobbies: ["Art & Drawing", "Hiking & Outdoors", "Music"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "zionp", name: "Zion P.", role: "Game Developer", year: "Class of 2020",
    company: "Brightline Software", years: 6,
    major: "Computer Science",
    bio: "Switched into Game Development after college and is glad to talk through career changes.",
    careers: ["Game Development", "Software Engineering"],
    goals: ["Switch career paths", "Improve my resume", "Grow my network"],
    hobbies: ["Dancing", "Photography", "Volunteering"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "taram", name: "Tara M.", role: "Pediatric Nurse", year: "Class of 2021",
    company: "St. Clara Children's Hospital", years: 5,
    major: "Nursing",
    bio: "Mentors students interested in Pediatric Nursing and loves reviewing resumes and portfolios.",
    careers: ["Pediatric Nursing", "Travel Nursing"],
    goals: ["Grow my network", "Switch career paths", "Land an internship"],
    hobbies: ["Art & Drawing", "Coding side projects", "Reading"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "logank", name: "Logan K.", role: "Commercial Banker", year: "Class of 2020",
    company: "Evergreen Wealth", years: 6,
    major: "Finance",
    bio: "Switched into Commercial Banking after college and is glad to talk through career changes.",
    careers: ["Commercial Banking", "Investment Banking"],
    goals: ["Land an internship", "Explore grad school", "Grow my network"],
    hobbies: ["Photography", "Music", "Coding side projects"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "noahw", name: "Noah W.", role: "Data Scientist", year: "Class of 2013",
    company: "Brightline Software", years: 13,
    major: "Computer Science",
    bio: "Switched into Data Science after college and is glad to talk through career changes.",
    careers: ["Data Science", "Cloud / DevOps", "Machine Learning / AI"],
    goals: ["Land an internship", "Start a business", "Grow my network"],
    hobbies: ["Dancing", "Reading", "Art & Drawing"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "alij", name: "Ali J.", role: "Illustrator", year: "Class of 2020",
    company: "Studio Marigold", years: 6,
    major: "Graphic Design",
    bio: "Mentors students interested in Illustration and loves reviewing resumes and portfolios.",
    careers: ["Illustration", "Branding & Identity", "UX/UI Design"],
    goals: ["Grow my network", "Prepare for interviews", "Land an internship"],
    hobbies: ["Hiking & Outdoors", "Volunteering", "Photography"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "aideno", name: "Aiden O.", role: "Actuary", year: "Class of 2019",
    company: "Summit Analytics", years: 7,
    major: "Mathematics",
    bio: "Switched into Actuarial Science after college and is glad to talk through career changes.",
    careers: ["Actuarial Science", "Data Analytics", "Operations Research"],
    goals: ["Start a business", "Get my first full-time job", "Switch career paths"],
    hobbies: ["Movies & TV", "Fitness", "Volunteering"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "abbys", name: "Abby S.", role: "Healthcare Administrator", year: "Class of 2011",
    company: "Meridian Group", years: 15,
    major: "Business Administration",
    bio: "Enjoys helping students break into Healthcare and prepare for interviews.",
    careers: ["Healthcare", "Management Consulting"],
    goals: ["Start a business", "Prepare for interviews", "Switch career paths"],
    hobbies: ["Gaming", "Movies & TV", "Coding side projects"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "reeset", name: "Reese T.", role: "Automotive Engineer", year: "Class of 2010",
    company: "Orbital Aerospace", years: 16,
    major: "Mechanical Engineering",
    bio: "Got into Automotive Engineering right after graduating and enjoys giving honest career advice.",
    careers: ["Automotive Engineering", "Robotics", "Product Design"],
    goals: ["Grow my network", "Improve my resume", "Get my first full-time job"],
    hobbies: ["Dancing", "Volunteering", "Fitness"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "parkerv", name: "Parker V.", role: "Victim Advocate", year: "Class of 2014",
    company: "Harbor Legal Aid", years: 12,
    major: "Criminal Justice",
    bio: "Got into Victim Advocacy right after graduating and enjoys giving honest career advice.",
    careers: ["Victim Advocacy", "Law / Paralegal"],
    goals: ["Start a business", "Build a portfolio", "Grow my network"],
    hobbies: ["Coding side projects", "Art & Drawing", "Hiking & Outdoors"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "joelh", name: "Joel H.", role: "IT Project Manager", year: "Class of 2021",
    company: "Datacore Systems", years: 5,
    major: "Information Systems",
    bio: "Got into IT Project Management right after graduating and enjoys giving honest career advice.",
    careers: ["IT Project Management", "Business Intelligence", "Cybersecurity"],
    goals: ["Improve my resume", "Land an internship", "Get my first full-time job"],
    hobbies: ["Art & Drawing", "Cooking & Baking", "Volunteering"],
    frequency: "Monthly", commitment: "High maintenance"
  },
  {
    id: "dahliar", name: "Dahlia R.", role: "Statistician", year: "Class of 2008",
    company: "Quantia Partners", years: 18,
    major: "Mathematics",
    bio: "Enjoys helping students break into Statistics and prepare for interviews.",
    careers: ["Statistics", "Operations Research", "Data Science"],
    goals: ["Start a business", "Prepare for interviews", "Explore grad school"],
    hobbies: ["Photography", "Fitness", "Reading"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "ryang", name: "Ryan G.", role: "Licensed Counselor", year: "Class of 2009",
    company: "Mindful Path Counseling", years: 17,
    major: "Psychology",
    bio: "Has spent years in Counseling. Happy to share what the day-to-day is really like.",
    careers: ["Counseling", "Clinical Psychology", "School Psychology"],
    goals: ["Improve my resume", "Land an internship", "Grow my network"],
    hobbies: ["Hiking & Outdoors", "Gaming", "Photography"],
    frequency: "Once a semester", commitment: "Low maintenance"
  },
  {
    id: "masonj", name: "Mason J.", role: "Special Education Teacher", year: "Class of 2009",
    company: "Lakeside Academy", years: 17,
    major: "Education",
    bio: "Works in Special Education and loves helping students figure out their first steps.",
    careers: ["Special Education", "Educational Administration", "Elementary Teaching"],
    goals: ["Grow my network", "Get my first full-time job", "Build a portfolio"],
    hobbies: ["Movies & TV", "Dancing", "Gaming"],
    frequency: "As needed", commitment: "Low maintenance"
  },
  {
    id: "avac", name: "Ava C.", role: "Archivist", year: "Class of 2005",
    company: "Westbrook University", years: 21,
    major: "History",
    bio: "Mentors students interested in Museums & Archives and loves reviewing resumes and portfolios.",
    careers: ["Museums & Archives", "Government", "Research & Academia"],
    goals: ["Start a business", "Improve my resume", "Grow my network"],
    hobbies: ["Photography", "Music", "Sports"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "maraw", name: "Mara W.", role: "Electronics Engineer", year: "Class of 2016",
    company: "Voltline Energy", years: 10,
    major: "Electrical Engineering",
    bio: "Switched into Electronics Design after college and is glad to talk through career changes.",
    careers: ["Electronics Design", "Power Systems"],
    goals: ["Switch career paths", "Grow my network", "Start a business"],
    hobbies: ["Sports", "Gaming", "Fitness"],
    frequency: "Every two weeks", commitment: "High maintenance"
  },
  {
    id: "quentinr", name: "Quentin R.", role: "Community Organizer", year: "Class of 2022",
    company: "Neighborhood Futures", years: 4,
    major: "Sociology",
    bio: "Works in Community Organizing and loves helping students figure out their first steps.",
    careers: ["Community Organizing", "Market Research", "Public Policy"],
    goals: ["Grow my network", "Switch career paths", "Land an internship"],
    hobbies: ["Reading", "Cooking & Baking", "Music"],
    frequency: "Monthly", commitment: "Low maintenance"
  },
  {
    id: "gemmav", name: "Gemma V.", role: "Content Strategist", year: "Class of 2018",
    company: "Echo Media", years: 8,
    major: "Communications",
    bio: "Mentors students interested in Content Strategy and loves reviewing resumes and portfolios.",
    careers: ["Content Strategy", "Broadcasting", "Journalism"],
    goals: ["Start a business", "Get my first full-time job", "Land an internship"],
    hobbies: ["Fitness", "Sports", "Coding side projects"],
    frequency: "Once a semester", commitment: "Low maintenance"
  },
  {
    id: "dahliam", name: "Dahlia M.", role: "Product Marketing Manager", year: "Class of 2018",
    company: "Trendline Research", years: 8,
    major: "Marketing",
    bio: "Switched into Product Marketing after college and is glad to talk through career changes.",
    careers: ["Product Marketing", "Market Research"],
    goals: ["Grow my network", "Explore grad school", "Get my first full-time job"],
    hobbies: ["Volunteering", "Photography", "Travel"],
    frequency: "Monthly", commitment: "Low maintenance"
  },
  {
    id: "abbym", name: "Abby M.", role: "Technical Writer", year: "Class of 2005",
    company: "Wordsmith Agency", years: 21,
    major: "English",
    bio: "Works in Technical Writing and loves helping students figure out their first steps.",
    careers: ["Technical Writing", "Publishing", "Editing"],
    goals: ["Prepare for interviews", "Get my first full-time job", "Build a portfolio"],
    hobbies: ["Hiking & Outdoors", "Music", "Volunteering"],
    frequency: "Every two weeks", commitment: "High maintenance"
  },
  {
    id: "tylers", name: "Tyler S.", role: "Chemical Engineer", year: "Class of 2018",
    company: "Elementa Labs", years: 8,
    major: "Chemistry",
    bio: "Has spent years in Chemical Engineering. Happy to share what the day-to-day is really like.",
    careers: ["Chemical Engineering", "Environmental Chemistry", "Forensic Science"],
    goals: ["Switch career paths", "Build a portfolio", "Prepare for interviews"],
    hobbies: ["Dancing", "Music", "Sports"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "verah", name: "Vera H.", role: "Materials Scientist", year: "Class of 2005",
    company: "Elementa Labs", years: 21,
    major: "Chemistry",
    bio: "Got into Materials Science right after graduating and enjoys giving honest career advice.",
    careers: ["Materials Science", "Chemical Engineering"],
    goals: ["Land an internship", "Get my first full-time job", "Grow my network"],
    hobbies: ["Hiking & Outdoors", "Photography", "Movies & TV"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "samd", name: "Sam D.", role: "Public Health Analyst", year: "Class of 2008",
    company: "Helix Labs", years: 18,
    major: "Biology",
    bio: "Switched into Public Health after college and is glad to talk through career changes.",
    careers: ["Public Health", "Medicine / Pre-Med"],
    goals: ["Land an internship", "Prepare for interviews", "Explore grad school"],
    hobbies: ["Reading", "Music", "Photography"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "ineso", name: "Ines O.", role: "HR Manager", year: "Class of 2011",
    company: "Keystone Ventures", years: 15,
    major: "Business Administration",
    bio: "Has spent years in Human Resources. Happy to share what the day-to-day is really like.",
    careers: ["Human Resources", "Project Management"],
    goals: ["Explore grad school", "Improve my resume", "Land an internship"],
    hobbies: ["Travel", "Volunteering", "Movies & TV"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "blakep", name: "Blake P.", role: "Commercial Banker", year: "Class of 2005",
    company: "Pinnacle Financial", years: 21,
    major: "Finance",
    bio: "Got into Commercial Banking right after graduating and enjoys giving honest career advice.",
    careers: ["Commercial Banking", "Risk Management", "Investment Banking"],
    goals: ["Start a business", "Land an internship", "Explore grad school"],
    hobbies: ["Gaming", "Photography", "Reading"],
    frequency: "Once a semester", commitment: "Low maintenance"
  },
  {
    id: "marak", name: "Mara K.", role: "Game Developer", year: "Class of 2015",
    company: "Brightline Software", years: 11,
    major: "Computer Science",
    bio: "Got into Game Development right after graduating and enjoys giving honest career advice.",
    careers: ["Game Development", "Cybersecurity"],
    goals: ["Grow my network", "Build a portfolio", "Switch career paths"],
    hobbies: ["Hiking & Outdoors", "Movies & TV", "Fitness"],
    frequency: "Monthly", commitment: "High maintenance"
  },
  {
    id: "finnk", name: "Finn K.", role: "Actuary", year: "Class of 2022",
    company: "Quantia Partners", years: 4,
    major: "Mathematics",
    bio: "Enjoys helping students break into Actuarial Science and prepare for interviews.",
    careers: ["Actuarial Science", "Statistics", "Quantitative Finance"],
    goals: ["Get my first full-time job", "Build a portfolio", "Start a business"],
    hobbies: ["Cooking & Baking", "Art & Drawing", "Photography"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "alir", name: "Ali R.", role: "Nurse Practitioner", year: "Class of 2008",
    company: "Wayfare Nursing", years: 18,
    major: "Nursing",
    bio: "Works in Nurse Practitioner and loves helping students figure out their first steps.",
    careers: ["Nurse Practitioner", "Nursing Education", "Pediatric Nursing"],
    goals: ["Get my first full-time job", "Start a business", "Build a portfolio"],
    hobbies: ["Gaming", "Photography", "Coding side projects"],
    frequency: "As needed", commitment: "Low maintenance"
  },
  {
    id: "ryana", name: "Ryan A.", role: "Automotive Engineer", year: "Class of 2020",
    company: "Forge Manufacturing", years: 6,
    major: "Mechanical Engineering",
    bio: "Got into Automotive Engineering right after graduating and enjoys giving honest career advice.",
    careers: ["Automotive Engineering", "Aerospace Engineering"],
    goals: ["Prepare for interviews", "Switch career paths", "Land an internship"],
    hobbies: ["Coding side projects", "Art & Drawing", "Hiking & Outdoors"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "zionb", name: "Zion B.", role: "Crime Scene Investigator", year: "Class of 2005",
    company: "Harbor Legal Aid", years: 21,
    major: "Criminal Justice",
    bio: "Got into Forensic Investigation right after graduating and enjoys giving honest career advice.",
    careers: ["Forensic Investigation", "Victim Advocacy", "Federal Agencies"],
    goals: ["Switch career paths", "Build a portfolio", "Explore grad school"],
    hobbies: ["Movies & TV", "Reading", "Hiking & Outdoors"],
    frequency: "As needed", commitment: "Low maintenance"
  },
  {
    id: "julian", name: "Julia N.", role: "Policy Advisor", year: "Class of 2021",
    company: "Global Affairs Council", years: 5,
    major: "Political Science",
    bio: "Mentors students interested in Government & Policy and loves reviewing resumes and portfolios.",
    careers: ["Government & Policy", "Lobbying", "Political Campaigns"],
    goals: ["Start a business", "Explore grad school", "Build a portfolio"],
    hobbies: ["Music", "Art & Drawing", "Photography"],
    frequency: "Monthly", commitment: "Low maintenance"
  },
  {
    id: "alih", name: "Ali H.", role: "School Counselor", year: "Class of 2021",
    company: "Lakeside Academy", years: 5,
    major: "Education",
    bio: "Got into School Counseling right after graduating and enjoys giving honest career advice.",
    careers: ["School Counseling", "Special Education"],
    goals: ["Build a portfolio", "Explore grad school", "Grow my network"],
    hobbies: ["Fitness", "Photography", "Music"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "masony", name: "Mason Y.", role: "Healthcare Administrator", year: "Class of 2017",
    company: "Riverbend Medical Center", years: 9,
    major: "Biology",
    bio: "Switched into Healthcare after college and is glad to talk through career changes.",
    careers: ["Healthcare", "Pharmaceutical Sales"],
    goals: ["Prepare for interviews", "Start a business", "Land an internship"],
    hobbies: ["Dancing", "Sports", "Movies & TV"],
    frequency: "Once a semester", commitment: "Low maintenance"
  },
  {
    id: "niah", name: "Nia H.", role: "Nonprofit Director", year: "Class of 2010",
    company: "Neighborhood Futures", years: 16,
    major: "Sociology",
    bio: "Enjoys helping students break into Nonprofit Management and prepare for interviews.",
    careers: ["Nonprofit Management", "Human Resources", "Community Organizing"],
    goals: ["Get my first full-time job", "Grow my network", "Prepare for interviews"],
    hobbies: ["Reading", "Coding side projects", "Hiking & Outdoors"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "kaia", name: "Kai A.", role: "Illustrator", year: "Class of 2020",
    company: "Motionworks", years: 6,
    major: "Graphic Design",
    bio: "Works in Illustration and loves helping students figure out their first steps.",
    careers: ["Illustration", "Motion Graphics", "Branding & Identity"],
    goals: ["Switch career paths", "Explore grad school", "Land an internship"],
    hobbies: ["Reading", "Music", "Coding side projects"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "omaro", name: "Omar O.", role: "Genetic Counselor", year: "Class of 2018",
    company: "Riverbend Medical Center", years: 8,
    major: "Biology",
    bio: "Has spent years in Genetic Counseling. Happy to share what the day-to-day is really like.",
    careers: ["Genetic Counseling", "Pharmaceutical Sales"],
    goals: ["Land an internship", "Get my first full-time job", "Switch career paths"],
    hobbies: ["Coding side projects", "Travel", "Fitness"],
    frequency: "Every two weeks", commitment: "High maintenance"
  },
  {
    id: "wesf", name: "Wes F.", role: "Research Economist", year: "Class of 2006",
    company: "Policy Insight Institute", years: 20,
    major: "Economics",
    bio: "Switched into Economic Research after college and is glad to talk through career changes.",
    careers: ["Economic Research", "Data Analytics"],
    goals: ["Build a portfolio", "Prepare for interviews", "Switch career paths"],
    hobbies: ["Reading", "Travel", "Hiking & Outdoors"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "gemmad", name: "Gemma D.", role: "Advocacy Director", year: "Class of 2017",
    company: "Civic Voice Alliance", years: 9,
    major: "Political Science",
    bio: "Works in Nonprofit Advocacy and loves helping students figure out their first steps.",
    careers: ["Nonprofit Advocacy", "Law", "Government & Policy"],
    goals: ["Prepare for interviews", "Get my first full-time job", "Start a business"],
    hobbies: ["Movies & TV", "Art & Drawing", "Hiking & Outdoors"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "noahn", name: "Noah N.", role: "Manufacturing Engineer", year: "Class of 2011",
    company: "Torque Motors", years: 15,
    major: "Mechanical Engineering",
    bio: "Mentors students interested in Manufacturing and loves reviewing resumes and portfolios.",
    careers: ["Manufacturing", "Robotics", "Automotive Engineering"],
    goals: ["Get my first full-time job", "Explore grad school", "Build a portfolio"],
    hobbies: ["Photography", "Fitness", "Gaming"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "joell", name: "Joel L.", role: "Financial Planner", year: "Class of 2012",
    company: "Ledgerline Partners", years: 14,
    major: "Accounting",
    bio: "Got into Financial Planning right after graduating and enjoys giving honest career advice.",
    careers: ["Financial Planning", "Tax Accounting"],
    goals: ["Land an internship", "Start a business", "Grow my network"],
    hobbies: ["Fitness", "Music", "Hiking & Outdoors"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "kamalv", name: "Kamal V.", role: "Management Consultant", year: "Class of 2016",
    company: "Brightpath Logistics", years: 10,
    major: "Business Administration",
    bio: "Switched into Management Consulting after college and is glad to talk through career changes.",
    careers: ["Management Consulting", "Operations Management", "Project Management"],
    goals: ["Build a portfolio", "Land an internship", "Grow my network"],
    hobbies: ["Photography", "Gaming", "Movies & TV"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "ethanw", name: "Ethan W.", role: "Foreign Affairs Analyst", year: "Class of 2018",
    company: "Civic Voice Alliance", years: 8,
    major: "Political Science",
    bio: "Got into International Relations right after graduating and enjoys giving honest career advice.",
    careers: ["International Relations", "Political Campaigns"],
    goals: ["Grow my network", "Improve my resume", "Get my first full-time job"],
    hobbies: ["Sports", "Gaming", "Photography"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "selenam", name: "Selena M.", role: "Technical Writer", year: "Class of 2012",
    company: "Wordsmith Agency", years: 14,
    major: "English",
    bio: "Got into Technical Writing right after graduating and enjoys giving honest career advice.",
    careers: ["Technical Writing", "Content Marketing"],
    goals: ["Prepare for interviews", "Build a portfolio", "Grow my network"],
    hobbies: ["Music", "Sports", "Movies & TV"],
    frequency: "Every two weeks", commitment: "High maintenance"
  },
  {
    id: "niag", name: "Nia G.", role: "Public Health Nurse", year: "Class of 2007",
    company: "St. Clara Children's Hospital", years: 19,
    major: "Nursing",
    bio: "Got into Public Health Nursing right after graduating and enjoys giving honest career advice.",
    careers: ["Public Health Nursing", "Nurse Practitioner", "Nursing Education"],
    goals: ["Start a business", "Build a portfolio", "Prepare for interviews"],
    hobbies: ["Hiking & Outdoors", "Gaming", "Coding side projects"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "niap", name: "Nia P.", role: "Pediatric Nurse", year: "Class of 2013",
    company: "St. Clara Children's Hospital", years: 13,
    major: "Nursing",
    bio: "Has spent years in Pediatric Nursing. Happy to share what the day-to-day is really like.",
    careers: ["Pediatric Nursing", "Emergency Nursing"],
    goals: ["Grow my network", "Build a portfolio", "Land an internship"],
    hobbies: ["Hiking & Outdoors", "Music", "Volunteering"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "keiram", name: "Keira M.", role: "Archivist", year: "Class of 2011",
    company: "Westbrook University", years: 15,
    major: "History",
    bio: "Got into Museums & Archives right after graduating and enjoys giving honest career advice.",
    careers: ["Museums & Archives", "Research & Academia", "Law"],
    goals: ["Land an internship", "Start a business", "Grow my network"],
    hobbies: ["Coding side projects", "Photography", "Fitness"],
    frequency: "Once a semester", commitment: "Low maintenance"
  },
  {
    id: "avab", name: "Ava B.", role: "School Psychologist", year: "Class of 2009",
    company: "Mindful Path Counseling", years: 17,
    major: "Psychology",
    bio: "Enjoys helping students break into School Psychology and prepare for interviews.",
    careers: ["School Psychology", "Human Resources"],
    goals: ["Grow my network", "Prepare for interviews", "Switch career paths"],
    hobbies: ["Fitness", "Hiking & Outdoors", "Gaming"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "ivyp", name: "Ivy P.", role: "Product Marketing Manager", year: "Class of 2009",
    company: "Trendline Research", years: 17,
    major: "Marketing",
    bio: "Got into Product Marketing right after graduating and enjoys giving honest career advice.",
    careers: ["Product Marketing", "Digital Marketing"],
    goals: ["Switch career paths", "Build a portfolio", "Start a business"],
    hobbies: ["Cooking & Baking", "Sports", "Music"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "quentinc", name: "Quentin C.", role: "Public Policy Analyst", year: "Class of 2016",
    company: "Common Ground Nonprofit", years: 10,
    major: "Sociology",
    bio: "Mentors students interested in Public Policy and loves reviewing resumes and portfolios.",
    careers: ["Public Policy", "Community Organizing", "Nonprofit Management"],
    goals: ["Land an internship", "Get my first full-time job", "Improve my resume"],
    hobbies: ["Sports", "Photography", "Art & Drawing"],
    frequency: "Every two weeks", commitment: "High maintenance"
  },
  {
    id: "maraf", name: "Mara F.", role: "Embedded Systems Engineer", year: "Class of 2019",
    company: "Skylink Telecom", years: 7,
    major: "Electrical Engineering",
    bio: "Works in Embedded Systems and loves helping students figure out their first steps.",
    careers: ["Embedded Systems", "Renewable Energy"],
    goals: ["Explore grad school", "Land an internship", "Start a business"],
    hobbies: ["Cooking & Baking", "Gaming", "Art & Drawing"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "zaraj", name: "Zara J.", role: "Art Director", year: "Class of 2007",
    company: "Studio Marigold", years: 19,
    major: "Graphic Design",
    bio: "Works in Art Direction and loves helping students figure out their first steps.",
    careers: ["Art Direction", "Illustration"],
    goals: ["Prepare for interviews", "Get my first full-time job", "Switch career paths"],
    hobbies: ["Dancing", "Coding side projects", "Travel"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "inesb", name: "Ines B.", role: "IT Project Manager", year: "Class of 2022",
    company: "Bluepeak IT", years: 4,
    major: "Information Systems",
    bio: "Switched into IT Project Management after college and is glad to talk through career changes.",
    careers: ["IT Project Management", "Business Intelligence"],
    goals: ["Get my first full-time job", "Grow my network", "Build a portfolio"],
    hobbies: ["Cooking & Baking", "Gaming", "Reading"],
    frequency: "Once a semester", commitment: "Low maintenance"
  },
  {
    id: "anikah", name: "Anika H.", role: "Energy Engineer", year: "Class of 2011",
    company: "Torque Motors", years: 15,
    major: "Mechanical Engineering",
    bio: "Has spent years in HVAC & Energy. Happy to share what the day-to-day is really like.",
    careers: ["HVAC & Energy", "Robotics", "Aerospace Engineering"],
    goals: ["Improve my resume", "Grow my network", "Start a business"],
    hobbies: ["Reading", "Photography", "Gaming"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "masonr", name: "Mason R.", role: "Journalist", year: "Class of 2019",
    company: "Lantern PR", years: 7,
    major: "Communications",
    bio: "Enjoys helping students break into Journalism and prepare for interviews.",
    careers: ["Journalism", "Corporate Communications"],
    goals: ["Build a portfolio", "Grow my network", "Switch career paths"],
    hobbies: ["Travel", "Fitness", "Music"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "emmal", name: "Emma L.", role: "CPA", year: "Class of 2011",
    company: "Cobalt & Reed CPAs", years: 15,
    major: "Accounting",
    bio: "Enjoys helping students break into Public Accounting (CPA) and prepare for interviews.",
    careers: ["Public Accounting (CPA)", "Management Consulting"],
    goals: ["Switch career paths", "Get my first full-time job", "Grow my network"],
    hobbies: ["Music", "Hiking & Outdoors", "Photography"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "abbyd", name: "Abby D.", role: "Licensed Counselor", year: "Class of 2015",
    company: "Mindful Path Counseling", years: 11,
    major: "Psychology",
    bio: "Switched into Counseling after college and is glad to talk through career changes.",
    careers: ["Counseling", "UX Research", "School Psychology"],
    goals: ["Grow my network", "Get my first full-time job", "Prepare for interviews"],
    hobbies: ["Music", "Fitness", "Hiking & Outdoors"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "tarap", name: "Tara P.", role: "Data Scientist", year: "Class of 2010",
    company: "Shieldwell Insurance", years: 16,
    major: "Mathematics",
    bio: "Got into Data Science right after graduating and enjoys giving honest career advice.",
    careers: ["Data Science", "Actuarial Science"],
    goals: ["Land an internship", "Switch career paths", "Prepare for interviews"],
    hobbies: ["Cooking & Baking", "Coding side projects", "Hiking & Outdoors"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "dahliag", name: "Dahlia G.", role: "Electronics Engineer", year: "Class of 2015",
    company: "Skylink Telecom", years: 11,
    major: "Electrical Engineering",
    bio: "Got into Electronics Design right after graduating and enjoys giving honest career advice.",
    careers: ["Electronics Design", "Embedded Systems"],
    goals: ["Grow my network", "Prepare for interviews", "Switch career paths"],
    hobbies: ["Movies & TV", "Dancing", "Fitness"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "oweny", name: "Owen Y.", role: "Commercial Banker", year: "Class of 2015",
    company: "Harborstone Bank", years: 11,
    major: "Finance",
    bio: "Mentors students interested in Commercial Banking and loves reviewing resumes and portfolios.",
    careers: ["Commercial Banking", "Financial Planning", "Corporate Finance"],
    goals: ["Start a business", "Build a portfolio", "Explore grad school"],
    hobbies: ["Movies & TV", "Sports", "Gaming"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "rubyd", name: "Ruby D.", role: "Research Economist", year: "Class of 2005",
    company: "Policy Insight Institute", years: 21,
    major: "Economics",
    bio: "Works in Economic Research and loves helping students figure out their first steps.",
    careers: ["Economic Research", "Investment Banking"],
    goals: ["Build a portfolio", "Get my first full-time job", "Explore grad school"],
    hobbies: ["Cooking & Baking", "Reading", "Hiking & Outdoors"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "blakeg", name: "Blake G.", role: "Healthcare Administrator", year: "Class of 2011",
    company: "Brightpath Logistics", years: 15,
    major: "Business Administration",
    bio: "Mentors students interested in Healthcare and loves reviewing resumes and portfolios.",
    careers: ["Healthcare", "Entrepreneurship"],
    goals: ["Start a business", "Explore grad school", "Build a portfolio"],
    hobbies: ["Coding side projects", "Sports", "Reading"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "anikas", name: "Anika S.", role: "Content Strategist", year: "Class of 2007",
    company: "Lantern PR", years: 19,
    major: "Communications",
    bio: "Got into Content Strategy right after graduating and enjoys giving honest career advice.",
    careers: ["Content Strategy", "Corporate Communications"],
    goals: ["Build a portfolio", "Start a business", "Land an internship"],
    hobbies: ["Sports", "Music", "Travel"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "wesa", name: "Wes A.", role: "Web Designer", year: "Class of 2014",
    company: "Motionworks", years: 12,
    major: "Graphic Design",
    bio: "Switched into Web Design after college and is glad to talk through career changes.",
    careers: ["Web Design", "Art Direction", "Motion Graphics"],
    goals: ["Grow my network", "Prepare for interviews", "Explore grad school"],
    hobbies: ["Music", "Travel", "Photography"],
    frequency: "Every two weeks", commitment: "High maintenance"
  },
  {
    id: "lorenzoe", name: "Lorenzo E.", role: "Auditor", year: "Class of 2021",
    company: "Clearview Audit Group", years: 5,
    major: "Accounting",
    bio: "Switched into Auditing after college and is glad to talk through career changes.",
    careers: ["Auditing", "Financial Planning"],
    goals: ["Get my first full-time job", "Switch career paths", "Explore grad school"],
    hobbies: ["Hiking & Outdoors", "Fitness", "Photography"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "cameronw", name: "Cameron W.", role: "Materials Scientist", year: "Class of 2007",
    company: "Elementa Labs", years: 19,
    major: "Chemistry",
    bio: "Mentors students interested in Materials Science and loves reviewing resumes and portfolios.",
    careers: ["Materials Science", "Pharmaceutical Research"],
    goals: ["Build a portfolio", "Land an internship", "Improve my resume"],
    hobbies: ["Travel", "Gaming", "Cooking & Baking"],
    frequency: "Every two weeks", commitment: "High maintenance"
  },
  {
    id: "isaacf", name: "Isaac F.", role: "Product Manager", year: "Class of 2019",
    company: "Pixelforge Studios", years: 7,
    major: "Computer Science",
    bio: "Got into Product Management right after graduating and enjoys giving honest career advice.",
    careers: ["Product Management", "Game Development"],
    goals: ["Prepare for interviews", "Build a portfolio", "Start a business"],
    hobbies: ["Volunteering", "Dancing", "Sports"],
    frequency: "Monthly", commitment: "High maintenance"
  },
  {
    id: "blakem", name: "Blake M.", role: "Quality Control Chemist", year: "Class of 2017",
    company: "Catalyst Chemicals", years: 9,
    major: "Chemistry",
    bio: "Enjoys helping students break into Quality Control and prepare for interviews.",
    careers: ["Quality Control", "Chemical Engineering", "Environmental Chemistry"],
    goals: ["Improve my resume", "Start a business", "Explore grad school"],
    hobbies: ["Travel", "Photography", "Gaming"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "lorenzop", name: "Lorenzo P.", role: "Advocacy Director", year: "Class of 2011",
    company: "Global Affairs Council", years: 15,
    major: "Political Science",
    bio: "Works in Nonprofit Advocacy and loves helping students figure out their first steps.",
    careers: ["Nonprofit Advocacy", "Political Campaigns"],
    goals: ["Grow my network", "Explore grad school", "Land an internship"],
    hobbies: ["Fitness", "Photography", "Travel"],
    frequency: "Monthly", commitment: "Low maintenance"
  },
  {
    id: "maraj", name: "Mara J.", role: "Financial Analyst", year: "Class of 2013",
    company: "Policy Insight Institute", years: 13,
    major: "Economics",
    bio: "Works in Financial Analysis and loves helping students figure out their first steps.",
    careers: ["Financial Analysis", "Economic Research", "Policy Analysis"],
    goals: ["Land an internship", "Prepare for interviews", "Get my first full-time job"],
    hobbies: ["Volunteering", "Music", "Coding side projects"],
    frequency: "Monthly", commitment: "High maintenance"
  },
  {
    id: "verad", name: "Vera D.", role: "Genetic Counselor", year: "Class of 2021",
    company: "Helix Labs", years: 5,
    major: "Biology",
    bio: "Enjoys helping students break into Genetic Counseling and prepare for interviews.",
    careers: ["Genetic Counseling", "Biotech Research"],
    goals: ["Switch career paths", "Explore grad school", "Land an internship"],
    hobbies: ["Fitness", "Cooking & Baking", "Coding side projects"],
    frequency: "Every two weeks", commitment: "High maintenance"
  },
  {
    id: "isaacw", name: "Isaac W.", role: "Manufacturing Engineer", year: "Class of 2007",
    company: "Forge Manufacturing", years: 19,
    major: "Mechanical Engineering",
    bio: "Switched into Manufacturing after college and is glad to talk through career changes.",
    careers: ["Manufacturing", "HVAC & Energy", "Automotive Engineering"],
    goals: ["Explore grad school", "Improve my resume", "Land an internship"],
    hobbies: ["Sports", "Gaming", "Reading"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "avaw", name: "Ava W.", role: "Software Engineer", year: "Class of 2018",
    company: "Brightline Software", years: 8,
    major: "Computer Science",
    bio: "Switched into Software Engineering after college and is glad to talk through career changes.",
    careers: ["Software Engineering", "Game Development", "Web Development"],
    goals: ["Start a business", "Improve my resume", "Get my first full-time job"],
    hobbies: ["Travel", "Cooking & Baking", "Sports"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "masong", name: "Mason G.", role: "Clinical Psychologist", year: "Class of 2010",
    company: "Harmony Wellness Center", years: 16,
    major: "Psychology",
    bio: "Got into Clinical Psychology right after graduating and enjoys giving honest career advice.",
    careers: ["Clinical Psychology", "Counseling"],
    goals: ["Explore grad school", "Prepare for interviews", "Land an internship"],
    hobbies: ["Gaming", "Music", "Fitness"],
    frequency: "Once a semester", commitment: "Low maintenance"
  },
  {
    id: "taran", name: "Tara N.", role: "Public Health Analyst", year: "Class of 2012",
    company: "Helix Labs", years: 14,
    major: "Biology",
    bio: "Mentors students interested in Public Health and loves reviewing resumes and portfolios.",
    careers: ["Public Health", "Genetic Counseling"],
    goals: ["Get my first full-time job", "Explore grad school", "Build a portfolio"],
    hobbies: ["Hiking & Outdoors", "Dancing", "Coding side projects"],
    frequency: "Monthly", commitment: "High maintenance"
  },
  {
    id: "omarf", name: "Omar F.", role: "Wealth Advisor", year: "Class of 2015",
    company: "Harborstone Bank", years: 11,
    major: "Finance",
    bio: "Mentors students interested in Wealth Management and loves reviewing resumes and portfolios.",
    careers: ["Wealth Management", "Commercial Banking"],
    goals: ["Build a portfolio", "Get my first full-time job", "Explore grad school"],
    hobbies: ["Sports", "Fitness", "Art & Drawing"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "logano", name: "Logan O.", role: "School Counselor", year: "Class of 2020",
    company: "Bright Futures Learning", years: 6,
    major: "Education",
    bio: "Enjoys helping students break into School Counseling and prepare for interviews.",
    careers: ["School Counseling", "Secondary Teaching"],
    goals: ["Prepare for interviews", "Explore grad school", "Start a business"],
    hobbies: ["Music", "Photography", "Reading"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "elisen", name: "Elise N.", role: "PR Specialist", year: "Class of 2006",
    company: "Signal Broadcasting", years: 20,
    major: "Communications",
    bio: "Switched into Public Relations after college and is glad to talk through career changes.",
    careers: ["Public Relations", "Journalism"],
    goals: ["Switch career paths", "Prepare for interviews", "Get my first full-time job"],
    hobbies: ["Gaming", "Music", "Movies & TV"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "same", name: "Sam E.", role: "Account Executive", year: "Class of 2018",
    company: "Meridian Group", years: 8,
    major: "Business Administration",
    bio: "Got into Sales right after graduating and enjoys giving honest career advice.",
    careers: ["Sales", "Entrepreneurship"],
    goals: ["Land an internship", "Prepare for interviews", "Explore grad school"],
    hobbies: ["Dancing", "Cooking & Baking", "Art & Drawing"],
    frequency: "Every two weeks", commitment: "High maintenance"
  },
  {
    id: "wesn", name: "Wes N.", role: "Crime Scene Investigator", year: "Class of 2005",
    company: "County Justice Center", years: 21,
    major: "Criminal Justice",
    bio: "Got into Forensic Investigation right after graduating and enjoys giving honest career advice.",
    careers: ["Forensic Investigation", "Corrections"],
    goals: ["Land an internship", "Explore grad school", "Start a business"],
    hobbies: ["Music", "Gaming", "Reading"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "sethp", name: "Seth P.", role: "Machine Learning Engineer", year: "Class of 2008",
    company: "Brightline Software", years: 18,
    major: "Computer Science",
    bio: "Enjoys helping students break into Machine Learning / AI and prepare for interviews.",
    careers: ["Machine Learning / AI", "Mobile Development", "Data Science"],
    goals: ["Start a business", "Improve my resume", "Prepare for interviews"],
    hobbies: ["Sports", "Fitness", "Coding side projects"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "kamalo", name: "Kamal O.", role: "Copywriter", year: "Class of 2014",
    company: "Wordsmith Agency", years: 12,
    major: "English",
    bio: "Mentors students interested in Copywriting and loves reviewing resumes and portfolios.",
    careers: ["Copywriting", "Editing"],
    goals: ["Explore grad school", "Land an internship", "Build a portfolio"],
    hobbies: ["Movies & TV", "Photography", "Reading"],
    frequency: "Monthly", commitment: "High maintenance"
  },
  {
    id: "noahv", name: "Noah V.", role: "Foreign Affairs Analyst", year: "Class of 2009",
    company: "Global Affairs Council", years: 17,
    major: "Political Science",
    bio: "Switched into International Relations after college and is glad to talk through career changes.",
    careers: ["International Relations", "Nonprofit Advocacy"],
    goals: ["Switch career paths", "Improve my resume", "Land an internship"],
    hobbies: ["Coding side projects", "Volunteering", "Dancing"],
    frequency: "Monthly", commitment: "High maintenance"
  },
  {
    id: "niav", name: "Nia V.", role: "Policy Advisor", year: "Class of 2011",
    company: "Civic Voice Alliance", years: 15,
    major: "Political Science",
    bio: "Got into Government & Policy right after graduating and enjoys giving honest career advice.",
    careers: ["Government & Policy", "Lobbying"],
    goals: ["Grow my network", "Land an internship", "Switch career paths"],
    hobbies: ["Travel", "Photography", "Cooking & Baking"],
    frequency: "Monthly", commitment: "High maintenance"
  },
  {
    id: "quentinm", name: "Quentin M.", role: "Pediatric Nurse", year: "Class of 2011",
    company: "St. Clara Children's Hospital", years: 15,
    major: "Nursing",
    bio: "Enjoys helping students break into Pediatric Nursing and prepare for interviews.",
    careers: ["Pediatric Nursing", "Travel Nursing", "Nurse Practitioner"],
    goals: ["Get my first full-time job", "Build a portfolio", "Explore grad school"],
    hobbies: ["Cooking & Baking", "Volunteering", "Sports"],
    frequency: "Every two weeks", commitment: "High maintenance"
  },
  {
    id: "zionr", name: "Zion R.", role: "Statistician", year: "Class of 2011",
    company: "Summit Analytics", years: 15,
    major: "Mathematics",
    bio: "Mentors students interested in Statistics and loves reviewing resumes and portfolios.",
    careers: ["Statistics", "Actuarial Science"],
    goals: ["Grow my network", "Start a business", "Build a portfolio"],
    hobbies: ["Hiking & Outdoors", "Travel", "Music"],
    frequency: "Every two weeks", commitment: "High maintenance"
  },
  {
    id: "ameliab", name: "Amelia B.", role: "Nonprofit Director", year: "Class of 2007",
    company: "Common Ground Nonprofit", years: 19,
    major: "Sociology",
    bio: "Mentors students interested in Nonprofit Management and loves reviewing resumes and portfolios.",
    careers: ["Nonprofit Management", "Public Policy"],
    goals: ["Prepare for interviews", "Improve my resume", "Grow my network"],
    hobbies: ["Art & Drawing", "Fitness", "Sports"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "beatrizr", name: "Beatriz R.", role: "Product Marketing Manager", year: "Class of 2012",
    company: "Northstar Brands", years: 14,
    major: "Marketing",
    bio: "Switched into Product Marketing after college and is glad to talk through career changes.",
    careers: ["Product Marketing", "Advertising", "Brand Management"],
    goals: ["Land an internship", "Start a business", "Get my first full-time job"],
    hobbies: ["Movies & TV", "Travel", "Reading"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "damianj", name: "Damian J.", role: "Electronics Engineer", year: "Class of 2020",
    company: "Skylink Telecom", years: 6,
    major: "Electrical Engineering",
    bio: "Works in Electronics Design and loves helping students figure out their first steps.",
    careers: ["Electronics Design", "Power Systems"],
    goals: ["Build a portfolio", "Explore grad school", "Grow my network"],
    hobbies: ["Cooking & Baking", "Dancing", "Travel"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "tylerv", name: "Tyler V.", role: "Police Officer", year: "Class of 2009",
    company: "Harbor Legal Aid", years: 17,
    major: "Criminal Justice",
    bio: "Switched into Law Enforcement after college and is glad to talk through career changes.",
    careers: ["Law Enforcement", "Forensic Investigation", "Victim Advocacy"],
    goals: ["Get my first full-time job", "Build a portfolio", "Explore grad school"],
    hobbies: ["Dancing", "Movies & TV", "Hiking & Outdoors"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "finna", name: "Finn A.", role: "Technical Writer", year: "Class of 2018",
    company: "Clearpage Docs", years: 8,
    major: "English",
    bio: "Mentors students interested in Technical Writing and loves reviewing resumes and portfolios.",
    careers: ["Technical Writing", "Copywriting"],
    goals: ["Improve my resume", "Land an internship", "Switch career paths"],
    hobbies: ["Coding side projects", "Art & Drawing", "Sports"],
    frequency: "As needed", commitment: "High maintenance"
  },
  {
    id: "quentinb", name: "Quentin B.", role: "Forensic Accountant", year: "Class of 2012",
    company: "Clearview Audit Group", years: 14,
    major: "Accounting",
    bio: "Mentors students interested in Forensic Accounting and loves reviewing resumes and portfolios.",
    careers: ["Forensic Accounting", "Public Accounting (CPA)", "Auditing"],
    goals: ["Explore grad school", "Switch career paths", "Start a business"],
    hobbies: ["Music", "Travel", "Fitness"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "keirak", name: "Keira K.", role: "Clinical Psychologist", year: "Class of 2021",
    company: "Mindful Path Counseling", years: 5,
    major: "Psychology",
    bio: "Has spent years in Clinical Psychology. Happy to share what the day-to-day is really like.",
    careers: ["Clinical Psychology"],
    goals: ["Improve my resume", "Land an internship", "Grow my network"],
    hobbies: ["Volunteering", "Music", "Gaming"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "beatrizl", name: "Beatriz L.", role: "PR Specialist", year: "Class of 2010",
    company: "Echo Media", years: 16,
    major: "Communications",
    bio: "Got into Public Relations right after graduating and enjoys giving honest career advice.",
    careers: ["Public Relations", "Social Media Management"],
    goals: ["Start a business", "Explore grad school", "Build a portfolio"],
    hobbies: ["Fitness", "Cooking & Baking", "Sports"],
    frequency: "Once a semester", commitment: "Low maintenance"
  },
  {
    id: "siennaf", name: "Sienna F.", role: "Public Health Analyst", year: "Class of 2006",
    company: "Greenleaf Bio", years: 20,
    major: "Biology",
    bio: "Got into Public Health right after graduating and enjoys giving honest career advice.",
    careers: ["Public Health", "Lab Research"],
    goals: ["Get my first full-time job", "Switch career paths", "Improve my resume"],
    hobbies: ["Sports", "Travel", "Volunteering"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "tariqw", name: "Tariq W.", role: "Financial Analyst", year: "Class of 2017",
    company: "Summit Analytics", years: 9,
    major: "Economics",
    bio: "Has spent years in Financial Analysis. Happy to share what the day-to-day is really like.",
    careers: ["Financial Analysis", "Policy Analysis"],
    goals: ["Land an internship", "Start a business", "Build a portfolio"],
    hobbies: ["Cooking & Baking", "Volunteering", "Travel"],
    frequency: "As needed", commitment: "Low maintenance"
  },
  {
    id: "sadiee", name: "Sadie E.", role: "Renewable Energy Engineer", year: "Class of 2014",
    company: "Voltline Energy", years: 12,
    major: "Electrical Engineering",
    bio: "Switched into Renewable Energy after college and is glad to talk through career changes.",
    careers: ["Renewable Energy", "Telecommunications"],
    goals: ["Prepare for interviews", "Explore grad school", "Build a portfolio"],
    hobbies: ["Fitness", "Hiking & Outdoors", "Music"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "lilaj", name: "Lila J.", role: "Content Strategist", year: "Class of 2014",
    company: "Signal Broadcasting", years: 12,
    major: "Communications",
    bio: "Switched into Content Strategy after college and is glad to talk through career changes.",
    careers: ["Content Strategy", "Broadcasting"],
    goals: ["Build a portfolio", "Improve my resume", "Switch career paths"],
    hobbies: ["Hiking & Outdoors", "Dancing", "Sports"],
    frequency: "Every two weeks", commitment: "High maintenance"
  },
  {
    id: "elisel", name: "Elise L.", role: "Curriculum Designer", year: "Class of 2019",
    company: "Maple Grove School District", years: 7,
    major: "Education",
    bio: "Got into Curriculum Design right after graduating and enjoys giving honest career advice.",
    careers: ["Curriculum Design", "School Counseling"],
    goals: ["Land an internship", "Get my first full-time job", "Prepare for interviews"],
    hobbies: ["Art & Drawing", "Coding side projects", "Volunteering"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "hassanc", name: "Hassan C.", role: "Materials Scientist", year: "Class of 2013",
    company: "Elementa Labs", years: 13,
    major: "Chemistry",
    bio: "Switched into Materials Science after college and is glad to talk through career changes.",
    careers: ["Materials Science", "Quality Control"],
    goals: ["Build a portfolio", "Explore grad school", "Switch career paths"],
    hobbies: ["Sports", "Dancing", "Photography"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "rileyw", name: "Riley W.", role: "Supply Chain Manager", year: "Class of 2022",
    company: "Brightpath Logistics", years: 4,
    major: "Business Administration",
    bio: "Got into Supply Chain right after graduating and enjoys giving honest career advice.",
    careers: ["Supply Chain", "Operations Management"],
    goals: ["Start a business", "Grow my network", "Explore grad school"],
    hobbies: ["Hiking & Outdoors", "Reading", "Movies & TV"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "joelg", name: "Joel G.", role: "Public Health Nurse", year: "Class of 2015",
    company: "Riverside Health Clinic", years: 11,
    major: "Nursing",
    bio: "Mentors students interested in Public Health Nursing and loves reviewing resumes and portfolios.",
    careers: ["Public Health Nursing"],
    goals: ["Improve my resume", "Prepare for interviews", "Switch career paths"],
    hobbies: ["Volunteering", "Fitness", "Hiking & Outdoors"],
    frequency: "As needed", commitment: "Low maintenance"
  },
  {
    id: "colinr", name: "Colin R.", role: "Software Engineer", year: "Class of 2014",
    company: "Pixelforge Studios", years: 12,
    major: "Computer Science",
    bio: "Has spent years in Software Engineering. Happy to share what the day-to-day is really like.",
    careers: ["Software Engineering", "Web Development", "Machine Learning / AI"],
    goals: ["Grow my network", "Explore grad school", "Start a business"],
    hobbies: ["Music", "Sports", "Photography"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "keiraa", name: "Keira A.", role: "Social Media Strategist", year: "Class of 2009",
    company: "Northstar Brands", years: 17,
    major: "Marketing",
    bio: "Works in Social Media Marketing and loves helping students figure out their first steps.",
    careers: ["Social Media Marketing"],
    goals: ["Grow my network", "Start a business", "Improve my resume"],
    hobbies: ["Volunteering", "Art & Drawing", "Hiking & Outdoors"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "tylerg", name: "Tyler G.", role: "Product Manager", year: "Class of 2007",
    company: "Meridian Group", years: 19,
    major: "Business Administration",
    bio: "Got into Product Management right after graduating and enjoys giving honest career advice.",
    careers: ["Product Management", "Sales"],
    goals: ["Land an internship", "Prepare for interviews", "Grow my network"],
    hobbies: ["Music", "Movies & TV", "Dancing"],
    frequency: "Weekly", commitment: "Low maintenance"
  },
  {
    id: "joele", name: "Joel E.", role: "DevOps Engineer", year: "Class of 2020",
    company: "Pixelforge Studios", years: 6,
    major: "Computer Science",
    bio: "Works in Cloud / DevOps and loves helping students figure out their first steps.",
    careers: ["Cloud / DevOps"],
    goals: ["Build a portfolio", "Grow my network", "Land an internship"],
    hobbies: ["Dancing", "Music", "Photography"],
    frequency: "Monthly", commitment: "High maintenance"
  },
  {
    id: "sethf", name: "Seth F.", role: "Special Education Teacher", year: "Class of 2013",
    company: "Bright Futures Learning", years: 13,
    major: "Education",
    bio: "Enjoys helping students break into Special Education and prepare for interviews.",
    careers: ["Special Education"],
    goals: ["Prepare for interviews", "Explore grad school", "Switch career paths"],
    hobbies: ["Volunteering", "Music", "Hiking & Outdoors"],
    frequency: "Once a semester", commitment: "Low maintenance"
  },
  {
    id: "micahj", name: "Micah J.", role: "Archivist", year: "Class of 2014",
    company: "City Heritage Museum", years: 12,
    major: "History",
    bio: "Switched into Museums & Archives after college and is glad to talk through career changes.",
    careers: ["Museums & Archives", "Research & Academia"],
    goals: ["Explore grad school", "Get my first full-time job", "Land an internship"],
    hobbies: ["Photography", "Reading", "Art & Drawing"],
    frequency: "As needed", commitment: "Low maintenance"
  },
  {
    id: "giao", name: "Gia O.", role: "Physician", year: "Class of 2007",
    company: "Greenleaf Bio", years: 19,
    major: "Biology",
    bio: "Has spent years in Medicine / Pre-Med. Happy to share what the day-to-day is really like.",
    careers: ["Medicine / Pre-Med"],
    goals: ["Land an internship", "Build a portfolio", "Start a business"],
    hobbies: ["Volunteering", "Art & Drawing", "Cooking & Baking"],
    frequency: "As needed", commitment: "Low maintenance"
  },
  {
    id: "camerond", name: "Cameron D.", role: "Illustrator", year: "Class of 2016",
    company: "Motionworks", years: 10,
    major: "Graphic Design",
    bio: "Switched into Illustration after college and is glad to talk through career changes.",
    careers: ["Illustration", "Web Design"],
    goals: ["Build a portfolio", "Switch career paths", "Land an internship"],
    hobbies: ["Cooking & Baking", "Gaming", "Fitness"],
    frequency: "Every two weeks", commitment: "Low maintenance"
  },
  {
    id: "avah", name: "Ava H.", role: "Risk Analyst", year: "Class of 2009",
    company: "Evergreen Wealth", years: 17,
    major: "Finance",
    bio: "Mentors students interested in Risk Management and loves reviewing resumes and portfolios.",
    careers: ["Risk Management", "Wealth Management"],
    goals: ["Land an internship", "Prepare for interviews", "Get my first full-time job"],
    hobbies: ["Hiking & Outdoors", "Photography", "Coding side projects"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "dahliaa", name: "Dahlia A.", role: "Federal Agent", year: "Class of 2005",
    company: "County Justice Center", years: 21,
    major: "Criminal Justice",
    bio: "Enjoys helping students break into Federal Agencies and prepare for interviews.",
    careers: ["Federal Agencies"],
    goals: ["Grow my network", "Prepare for interviews", "Land an internship"],
    hobbies: ["Dancing", "Photography", "Music"],
    frequency: "Once a semester", commitment: "Low maintenance"
  },
  {
    id: "alig", name: "Ali G.", role: "Database Administrator", year: "Class of 2013",
    company: "Insightful BI", years: 13,
    major: "Information Systems",
    bio: "Enjoys helping students break into Database Administration and prepare for interviews.",
    careers: ["Database Administration", "IT Project Management"],
    goals: ["Grow my network", "Improve my resume", "Build a portfolio"],
    hobbies: ["Reading", "Cooking & Baking", "Sports"],
    frequency: "Weekly", commitment: "High maintenance"
  },
  {
    id: "verae", name: "Vera E.", role: "Manufacturing Engineer", year: "Class of 2006",
    company: "Forge Manufacturing", years: 20,
    major: "Mechanical Engineering",
    bio: "Enjoys helping students break into Manufacturing and prepare for interviews.",
    careers: ["Manufacturing"],
    goals: ["Switch career paths", "Explore grad school", "Build a portfolio"],
    hobbies: ["Reading", "Travel", "Coding side projects"],
    frequency: "Once a semester", commitment: "High maintenance"
  },
  {
    id: "marad", name: "Mara D.", role: "Healthcare Administrator", year: "Class of 2020",
    company: "Keystone Ventures", years: 6,
    major: "Business Administration",
    bio: "Enjoys helping students break into Healthcare and prepare for interviews.",
    careers: ["Healthcare"],
    goals: ["Land an internship", "Switch career paths", "Prepare for interviews"],
    hobbies: ["Volunteering", "Cooking & Baking", "Travel"],
    frequency: "Weekly", commitment: "Low maintenance"
  }
];
