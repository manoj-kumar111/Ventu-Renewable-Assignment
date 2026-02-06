const { faker } = require('@faker-js/faker');
const fs = require('fs');

// Configuration
const NUM_CANDIDATES = 40;

// Skill pools for recycling production line manager
const technicalSkills = [
    'Waste Management',
    'Recycling Operations',
    'Production Planning',
    'Quality Control',
    'Equipment Maintenance',
    'Material Sorting',
    'Process Optimization',
    'Safety Compliance',
    'Environmental Regulations',
    'Lean Manufacturing',
    'Six Sigma',
    'ISO 14001',
    'Waste Stream Analysis',
    'Contamination Control',
    'MRF Operations'
];

const leadershipSkills = [
    'Team Leadership',
    'Conflict Resolution',
    'Employee Training',
    'Performance Management',
    'Communication',
    'Decision Making',
    'Problem Solving',
    'Strategic Planning',
    'Budget Management',
    'Stakeholder Engagement'
];

const sustainabilitySkills = [
    'Circular Economy',
    'Carbon Footprint Reduction',
    'Sustainability Reporting',
    'Life Cycle Assessment',
    'Green Technology',
    'Environmental Impact Assessment',
    'Resource Efficiency',
    'Climate Action',
    'Zero Waste Programs',
    'Renewable Energy'
];

const educationLevels = [
    'Bachelor of Science in Environmental Engineering',
    'Bachelor of Science in Mechanical Engineering',
    'Bachelor of Science in Industrial Engineering',
    'Bachelor of Business Administration',
    'Master of Science in Environmental Management',
    'Master of Science in Sustainability',
    'Master of Business Administration',
    'Bachelor of Science in Chemical Engineering',
    'Diploma in Waste Management',
    'Bachelor of Science in Environmental Science'
];

const certifications = [
    'ISO 14001 Lead Auditor',
    'Lean Six Sigma Green Belt',
    'Lean Six Sigma Black Belt',
    'OSHA Safety Certification',
    'Project Management Professional (PMP)',
    'Certified Hazardous Materials Manager (CHMM)',
    'Solid Waste Association of North America (SWANA)',
    'Certified Recycling Professional (CRP)',
    'Environmental Management Systems (EMS)',
    'Certified Safety Professional (CSP)'
];

// Helper function to get random items from array
function getRandomItems(array, min, max) {
    const count = faker.number.int({ min, max });
    const shuffled = [...array].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

// Helper function to escape SQL strings
function escapeSQLString(str) {
    if (!str) return 'NULL';
    return `'${str.replace(/'/g, "''")}'`;
}

// Generate a single candidate
function generateCandidate(id) {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const name = `${firstName} ${lastName}`;
    const email = faker.internet.email({ firstName, lastName }).toLowerCase();
    const phone = faker.phone.number('+1-###-###-####');
    const experienceYears = faker.number.int({ min: 1, max: 20 });
    
    // Select skills based on experience
    const minSkills = experienceYears < 3 ? 3 : experienceYears < 8 ? 5 : 7;
    const maxSkills = experienceYears < 3 ? 5 : experienceYears < 8 ? 8 : 12;
    
    const selectedTechnical = getRandomItems(technicalSkills, Math.min(2, minSkills), Math.min(6, maxSkills));
    const selectedLeadership = getRandomItems(leadershipSkills, Math.min(2, minSkills), Math.min(5, maxSkills));
    const selectedSustainability = getRandomItems(sustainabilitySkills, Math.min(1, minSkills), Math.min(4, maxSkills));
    
    const allSkills = [...selectedTechnical, ...selectedLeadership, ...selectedSustainability];
    const skillsJSON = JSON.stringify(allSkills);
    
    const education = educationLevels[faker.number.int({ min: 0, max: educationLevels.length - 1 })];
    
    // More experienced candidates tend to have more certifications
    const certCount = experienceYears < 3 ? faker.number.int({ min: 0, max: 2 }) : 
                      experienceYears < 8 ? faker.number.int({ min: 1, max: 4 }) : 
                      faker.number.int({ min: 2, max: 6 });
    const selectedCerts = getRandomItems(certifications, certCount, certCount);
    const certsJSON = JSON.stringify(selectedCerts);
    
    return {
        id,
        name,
        email,
        phone,
        experienceYears,
        skills: skillsJSON,
        education,
        certifications: certsJSON
    };
}

// Generate all candidates
function generateAllCandidates() {
    const candidates = [];
    for (let i = 1; i <= NUM_CANDIDATES; i++) {
        candidates.push(generateCandidate(i));
    }
    return candidates;
}

// Generate SQL INSERT statements
function generateSQL(candidates) {
    let sql = `-- =====================================================\n`;
    sql += `-- Sample Data for Recycling Production Line Manager Selection System\n`;
    sql += `-- Generated with Faker.js - ${NUM_CANDIDATES} Candidates\n`;
    sql += `-- =====================================================\n\n`;
    
    sql += `-- Insert candidates\n`;
    
    candidates.forEach((candidate, index) => {
        sql += `INSERT INTO candidates (name, email, phone, experience_years, skills, education, certifications) VALUES\n`;
        sql += `(${escapeSQLString(candidate.name)}, `;
        sql += `${escapeSQLString(candidate.email)}, `;
        sql += `${escapeSQLString(candidate.phone)}, `;
        sql += `${candidate.experienceYears}, `;
        sql += `'${candidate.skills.replace(/'/g, "''")}', `;
        sql += `${escapeSQLString(candidate.education)}, `;
        sql += `'${candidate.certifications.replace(/'/g, "''")}');\n`;
        
        if ((index + 1) % 5 === 0 && index !== candidates.length - 1) {
            sql += `\n`;
        }
    });
    
    return sql;
}

// Main execution
console.log('Generating 40 candidate profiles...\n');
const candidates = generateAllCandidates();

// Save to SQL file
const sqlContent = generateSQL(candidates);
fs.writeFileSync('database/sample-data.sql', sqlContent);
console.log('✅ Generated sample-data.sql with 40 candidates');

// Save to JSON for dashboard use
fs.writeFileSync('scripts/candidates.json', JSON.stringify(candidates, null, 2));
console.log('✅ Generated candidates.json for reference');

console.log('\nSample Candidate:');
console.log(JSON.stringify(candidates[0], null, 2));
console.log(`\nTotal candidates generated: ${candidates.length}`);
