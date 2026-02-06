const fs = require('fs');

// Load candidates from JSON file
let candidates = [];
try {
    const data = fs.readFileSync('scripts/candidates.json', 'utf8');
    candidates = JSON.parse(data);
} catch (error) {
    console.error('❌ Error loading candidates.json. Please run generate-candidates.js first!');
    process.exit(1);
}

// Helper function to escape SQL strings
function escapeSQLString(str) {
    if (!str) return 'NULL';
    return `'${str.replace(/'/g, "''")}'`;
}

// Define keyword scoring for each evaluation area
const scoringCriteria = {
    crisisManagement: {
        keywords: {
            // Safety and Emergency
            'OSHA Safety Certification': 15,
            'Certified Safety Professional (CSP)': 15,
            'Safety Compliance': 12,
            'Problem Solving': 10,
            'Decision Making': 12,
            'Team Leadership': 8,
            'Equipment Maintenance': 8,
            'Quality Control': 7,
            'Process Optimization': 6,
            // Certifications that help
            'Lean Six Sigma Black Belt': 10,
            'Lean Six Sigma Green Belt': 7,
            'Certified Hazardous Materials Manager (CHMM)': 12,
            'ISO 14001 Lead Auditor': 6
        },
        experienceMultiplier: 2.5, // Points per year of experience
        maxScore: 100
    },
    sustainability: {
        keywords: {
            // Direct sustainability skills
            'Circular Economy': 15,
            'Sustainability Reporting': 12,
            'Carbon Footprint Reduction': 12,
            'Life Cycle Assessment': 12,
            'Environmental Impact Assessment': 12,
            'Resource Efficiency': 10,
            'Zero Waste Programs': 10,
            'Climate Action': 10,
            'Green Technology': 10,
            'Renewable Energy': 8,
            // Related skills
            'Environmental Regulations': 10,
            'ISO 14001': 12,
            'Waste Stream Analysis': 8,
            'Recycling Operations': 7,
            'Waste Management': 7,
            // Certifications
            'ISO 14001 Lead Auditor': 15,
            'Certified Recycling Professional (CRP)': 12,
            'Environmental Management Systems (EMS)': 12,
            'SWANA': 8,
            // Education keywords
            'Environmental': 10,
            'Sustainability': 12
        },
        experienceMultiplier: 2,
        maxScore: 100
    },
    teamMotivation: {
        keywords: {
            // Leadership skills
            'Team Leadership': 15,
            'Employee Training': 12,
            'Performance Management': 12,
            'Communication': 10,
            'Conflict Resolution': 10,
            'Stakeholder Engagement': 8,
            'Strategic Planning': 8,
            'Decision Making': 7,
            'Problem Solving': 6,
            // Management skills
            'Budget Management': 7,
            'Production Planning': 6,
            'Quality Control': 5,
            // Certifications
            'Project Management Professional (PMP)': 12,
            'Lean Six Sigma Black Belt': 10,
            'Lean Six Sigma Green Belt': 8,
            // Education
            'MBA': 10,
            'Business Administration': 8,
            'Management': 10
        },
        experienceMultiplier: 3,
        maxScore: 100
    }
};

// Calculate score for a candidate in a specific area
function calculateScore(candidate, area) {
    let score = 0;
    const criteria = scoringCriteria[area];
    
    // Combine all text fields for keyword matching
    const allText = [
        ...JSON.parse(candidate.skills),
        ...JSON.parse(candidate.certifications),
        candidate.education
    ].join(' | ');
    
    // Award points for keyword matches
    for (const [keyword, points] of Object.entries(criteria.keywords)) {
        if (allText.includes(keyword)) {
            score += points;
        }
    }
    
    // Add experience-based score
    score += candidate.experienceYears * criteria.experienceMultiplier;
    
    // Add some randomness for realism (±5%)
    const randomFactor = 0.95 + (Math.random() * 0.1);
    score = score * randomFactor;
    
    // Cap at max score
    score = Math.min(score, criteria.maxScore);
    
    // Ensure minimum score of 25 for any candidate
    score = Math.max(score, 25);
    
    return parseFloat(score.toFixed(2));
}

// Generate detailed feedback
function generateFeedback(candidate, scores) {
    const skills = JSON.parse(candidate.skills);
    const certs = JSON.parse(candidate.certifications);
    
    const strengths = [];
    const concerns = [];
    
    // Analyze strengths
    if (candidate.experienceYears >= 10) {
        strengths.push(`Extensive ${candidate.experienceYears} years of industry experience`);
    } else if (candidate.experienceYears >= 5) {
        strengths.push(`Solid ${candidate.experienceYears} years of relevant experience`);
    }
    
    if (certs.some(c => c.includes('ISO 14001'))) {
        strengths.push('ISO 14001 certification demonstrates environmental management expertise');
    }
    
    if (certs.some(c => c.includes('Six Sigma'))) {
        strengths.push('Lean Six Sigma certification indicates process optimization skills');
    }
    
    if (skills.some(s => s.includes('Team Leadership') || s.includes('Communication'))) {
        strengths.push('Strong leadership and communication capabilities');
    }
    
    if (skills.filter(s => s.includes('Sustainability') || s.includes('Circular') || s.includes('Environmental')).length >= 2) {
        strengths.push('Demonstrates strong sustainability mindset');
    }
    
    // Analyze concerns
    if (candidate.experienceYears < 3) {
        concerns.push('Limited industry experience may require additional mentoring');
    }
    
    if (!certs.some(c => c.includes('Safety') || c.includes('OSHA'))) {
        concerns.push('No formal safety certifications identified');
    }
    
    if (scores.crisis_management_score < 60) {
        concerns.push('Crisis management capabilities could be strengthened');
    }
    
    if (scores.sustainability_score < 60) {
        concerns.push('Limited sustainability-focused experience or certifications');
    }
    
    if (scores.team_motivation_score < 60) {
        concerns.push('Team leadership experience may need development');
    }
    
    return { strengths, concerns };
}

// Evaluate all candidates
function evaluateAllCandidates() {
    console.log('🤖 Starting AI evaluation of candidates...\n');
    
    const evaluations = [];
    
    candidates.forEach((candidate, index) => {
        const crisisScore = calculateScore(candidate, 'crisisManagement');
        const sustainabilityScore = calculateScore(candidate, 'sustainability');
        const teamScore = calculateScore(candidate, 'teamMotivation');
        
        const scores = {
            crisis_management_score: crisisScore,
            sustainability_score: sustainabilityScore,
            team_motivation_score: teamScore
        };
        
        const feedback = generateFeedback(candidate, scores);
        
        const evaluation = {
            candidate_id: candidate.id,
            candidate_name: candidate.name,
            ...scores,
            ai_feedback: {
                crisis_management: feedback,
                overall_assessment: `Based on ${candidate.experienceYears} years of experience and skills profile, this candidate shows ${
                    scores.crisis_management_score >= 75 ? 'strong' : scores.crisis_management_score >= 60 ? 'adequate' : 'developing'
                } crisis management, ${
                    scores.sustainability_score >= 75 ? 'excellent' : scores.sustainability_score >= 60 ? 'good' : 'basic'
                } sustainability knowledge, and ${
                    scores.team_motivation_score >= 75 ? 'exceptional' : scores.team_motivation_score >= 60 ? 'solid' : 'emerging'
                } team motivation capabilities.`
            }
        };
        
        evaluations.push(evaluation);
        
        if ((index + 1) % 10 === 0) {
            console.log(`✅ Evaluated ${index + 1}/${candidates.length} candidates`);
        }
    });
    
    console.log(`\n✅ Completed evaluation of all ${candidates.length} candidates\n`);
    return evaluations;
}

// Generate SQL INSERT statements for evaluations
function generateEvaluationsSQL(evaluations) {
    let sql = `-- =====================================================\n`;
    sql += `-- AI Evaluation Scores for All Candidates\n`;
    sql += `-- Generated by Mock AI Evaluator\n`;
    sql += `-- =====================================================\n\n`;
    
    sql += `-- Insert evaluations\n`;
    
    evaluations.forEach((evaluation, index) => {
        const feedbackJSON = JSON.stringify(evaluation.ai_feedback).replace(/'/g, "''");
        
        sql += `INSERT INTO evaluations (candidate_id, crisis_management_score, sustainability_score, team_motivation_score, ai_feedback) VALUES\n`;
        sql += `(${evaluation.candidate_id}, `;
        sql += `${evaluation.crisis_management_score}, `;
        sql += `${evaluation.sustainability_score}, `;
        sql += `${evaluation.team_motivation_score}, `;
        sql += `'${feedbackJSON}');\n`;
        
        if ((index + 1) % 5 === 0 && index !== evaluations.length - 1) {
            sql += `\n`;
        }
    });
    
    return sql;
}

// Main execution
const evaluations = evaluateAllCandidates();

// Save evaluations to SQL file
const sqlContent = generateEvaluationsSQL(evaluations);
fs.writeFileSync('database/evaluations.sql', sqlContent);
console.log('✅ Generated evaluations.sql');

// Save evaluations to JSON for dashboard use
fs.writeFileSync('scripts/evaluations.json', JSON.stringify(evaluations, null, 2));
console.log('✅ Generated evaluations.json for dashboard');

// Display top 5 candidates
console.log('\n📊 TOP 5 CANDIDATES (Preview):');
console.log('=' .repeat(80));

const sorted = [...evaluations].sort((a, b) => {
    const avgA = (a.crisis_management_score + a.sustainability_score + a.team_motivation_score) / 3;
    const avgB = (b.crisis_management_score + b.sustainability_score + b.team_motivation_score) / 3;
    return avgB - avgA;
});

sorted.slice(0, 5).forEach((evaluation, index) => {
    const avgScore = ((evaluation.crisis_management_score + evaluation.sustainability_score + evaluation.team_motivation_score) / 3).toFixed(2);
    console.log(`${index + 1}. ${evaluation.candidate_name}`);
    console.log(`   Total Score: ${avgScore}/100`);
    console.log(`   Crisis: ${evaluation.crisis_management_score} | Sustainability: ${evaluation.sustainability_score} | Team: ${evaluation.team_motivation_score}`);
    console.log('');
});

console.log('\n✅ Evaluation complete! Rankings will be auto-generated by database triggers.');
