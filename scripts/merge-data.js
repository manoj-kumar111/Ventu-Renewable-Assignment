const fs = require('fs');

// Load candidates and evaluations
const candidates = require('./candidates.json');
const evaluations = require('./evaluations.json');

// Merge data
const mergedData = candidates.map(candidate => {
    const evaluation = evaluations.find(e => e.candidate_id === candidate.id);
    
    if (!evaluation) {
        console.warn(`No evaluation found for candidate ${candidate.id}`);
        return null;
    }
    
    // Calculate total score
    const total_score = parseFloat((
        (evaluation.crisis_management_score + 
         evaluation.sustainability_score + 
         evaluation.team_motivation_score) / 3
    ).toFixed(2));
    
    return {
        id: candidate.id,
        name: candidate.name,
        email: candidate.email,
        phone: candidate.phone,
        experience_years: candidate.experienceYears,
        skills: candidate.skills,
        education: candidate.education,
        certifications: candidate.certifications,
        crisis_management_score: evaluation.crisis_management_score,
        sustainability_score: evaluation.sustainability_score,
        team_motivation_score: evaluation.team_motivation_score,
        total_score: total_score,
        ai_feedback: evaluation.ai_feedback
    };
}).filter(Boolean);

// Write merged data to frontend
const path = require('path');
const outputPath = path.join(__dirname, '../frontend/src/data/candidates-data.json');
fs.writeFileSync(outputPath, JSON.stringify(mergedData, null, 2));
console.log(`✅ Merged ${mergedData.length} candidates with evaluations`);
console.log('✅ Created frontend/src/data/candidates-data.json');
