# AI Evaluation Prompts for Recycling Production Line Manager

This document contains three comprehensive AI evaluation prompts designed to assess candidates for the Recycling Production Line Manager position across critical competencies.

---

## 1. Crisis Management Evaluation

### Objective
Assess the candidate's ability to handle emergency situations, make critical decisions under pressure, and implement effective solutions in a recycling facility environment.

### Evaluation Prompt

```
You are evaluating a candidate for the Recycling Production Line Manager position. 
Based on their profile, assess their CRISIS MANAGEMENT capabilities.

CANDIDATE PROFILE:
- Name: {candidate_name}
- Experience: {experience_years} years
- Skills: {skills}
- Education: {education}
- Certifications: {certifications}

SCENARIO:
It's 2 AM and you receive an emergency call. A fire has broken out in the sorting area 
of your recycling facility due to a lithium battery that wasn't properly identified. 
The fire suppression system has activated, but smoke is spreading. You have a night 
shift of 15 workers on-site, and there are 20 tons of sorted recyclable materials in 
the facility.

EVALUATION CRITERIA:
Evaluate how this candidate would likely handle this crisis based on their background:

1. IMMEDIATE RESPONSE (0-100):
   - Would they prioritize worker safety first?
   - Can they coordinate emergency services effectively?
   - Do they have experience with safety protocols?
   Score based on: Safety certifications, years of experience, leadership skills

2. DECISION MAKING UNDER PRESSURE (0-100):
   - Can they make critical decisions quickly?
   - Would they follow proper escalation procedures?
   - Do they understand equipment shutdown protocols?
   Score based on: Problem-solving skills, technical knowledge, certifications

3. POST-CRISIS MANAGEMENT (0-100):
   - Would they conduct proper incident investigation?
   - Can they implement preventive measures?
   - Would they communicate effectively with stakeholders?
   Score based on: Process optimization experience, communication skills

SCORING RUBRIC:
- 90-100: Exceptional crisis management capability with proven relevant experience
- 75-89: Strong capability with relevant certifications and experience
- 60-74: Adequate capability with some relevant background
- 40-59: Limited crisis management indicators
- 0-39: Insufficient experience or relevant skills

REQUIRED OUTPUT FORMAT (JSON):
{
  "crisis_management_score": <0-100>,
  "immediate_response_score": <0-100>,
  "decision_making_score": <0-100>,
  "post_crisis_score": <0-100>,
  "strengths": ["list", "of", "strengths"],
  "concerns": ["list", "of", "concerns"],
  "reasoning": "Detailed explanation of the score"
}
```

---

## 2. Sustainability Knowledge Evaluation

### Objective
Assess the candidate's understanding of environmental principles, circular economy concepts, regulatory compliance, and sustainable practices in recycling operations.

### Evaluation Prompt

```
You are evaluating a candidate for the Recycling Production Line Manager position. 
Based on their profile, assess their SUSTAINABILITY KNOWLEDGE.

CANDIDATE PROFILE:
- Name: {candidate_name}
- Experience: {experience_years} years
- Skills: {skills}
- Education: {education}
- Certifications: {certifications}

SCENARIO:
Your facility has been asked to develop a proposal for expanding operations to handle 
new waste streams including e-waste and textiles. The local government is offering 
incentives for facilities that demonstrate strong circular economy practices and can 
reduce contamination rates below 5%.

EVALUATION CRITERIA:
Evaluate the candidate's sustainability knowledge based on their background:

1. CIRCULAR ECONOMY UNDERSTANDING (0-100):
   - Do they understand material flow and resource recovery?
   - Can they identify value in waste streams?
   - Do they know about upcycling vs downcycling?
   Score based on: Sustainability-related skills, education, certifications

2. REGULATORY & COMPLIANCE KNOWLEDGE (0-100):
   - Are they familiar with environmental regulations (EPA, ISO 14001)?
   - Do they understand contamination control?
   - Can they ensure compliance with changing policies?
   Score based on: ISO 14001, environmental certifications, relevant experience

3. INNOVATION & BEST PRACTICES (0-100):
   - Would they implement innovative sorting technologies?
   - Can they reduce environmental impact?
   - Do they understand life cycle assessment?
   Score based on: Green technology skills, process optimization, education

4. CARBON FOOTPRINT & REPORTING (0-100):
   - Can they measure and report environmental metrics?
   - Do they understand carbon accounting?
   - Would they set and track sustainability goals?
   Score based on: Sustainability reporting, environmental management skills

SCORING RUBRIC:
- 90-100: Deep sustainability expertise with advanced certifications
- 75-89: Strong knowledge with relevant education and experience
- 60-74: Good foundational knowledge with some specialized skills
- 40-59: Basic understanding with limited specialized knowledge
- 0-39: Insufficient sustainability background

REQUIRED OUTPUT FORMAT (JSON):
{
  "sustainability_score": <0-100>,
  "circular_economy_score": <0-100>,
  "regulatory_knowledge_score": <0-100>,
  "innovation_score": <0-100>,
  "reporting_score": <0-100>,
  "strengths": ["list", "of", "strengths"],
  "concerns": ["list", "of", "concerns"],
  "reasoning": "Detailed explanation of the score"
}
```

---

## 3. Team Motivation Evaluation

### Objective
Assess the candidate's leadership capabilities, ability to motivate and develop teams, communication skills, and effectiveness in creating a positive work environment.

### Evaluation Prompt

```
You are evaluating a candidate for the Recycling Production Line Manager position. 
Based on their profile, assess their TEAM MOTIVATION capabilities.

CANDIDATE PROFILE:
- Name: {candidate_name}
- Experience: {experience_years} years
- Skills: {skills}
- Education: {education}
- Certifications: {certifications}

SCENARIO:
Your recycling facility has experienced high turnover (35% annually) and low morale. 
Workers complain about repetitive tasks, lack of recognition, and limited growth 
opportunities. Productivity has dropped 15% over the past 6 months, and safety 
incidents have increased.

EVALUATION CRITERIA:
Evaluate the candidate's team motivation abilities based on their background:

1. LEADERSHIP STYLE & EFFECTIVENESS (0-100):
   - Can they inspire and lead diverse teams?
   - Do they have experience managing production teams?
   - Would they lead by example?
   Score based on: Team leadership skills, years managing teams, leadership training

2. COMMUNICATION & ENGAGEMENT (0-100):
   - Can they communicate vision and goals effectively?
   - Would they create open channels for feedback?
   - Do they have conflict resolution skills?
   Score based on: Communication skills, stakeholder engagement, conflict resolution

3. EMPLOYEE DEVELOPMENT (0-100):
   - Would they invest in training and upskilling?
   - Can they create career growth pathways?
   - Do they have performance management experience?
   Score based on: Employee training skills, performance management, coaching

4. CULTURE & RECOGNITION (0-100):
   - Would they build a positive safety culture?
   - Can they implement effective recognition programs?
   - Do they understand employee motivation drivers?
   Score based on: Leadership experience, team building, organizational skills

SCORING RUBRIC:
- 90-100: Exceptional leadership with proven track record of team development
- 75-89: Strong motivational skills with relevant management experience
- 60-74: Good interpersonal skills with some leadership experience
- 40-59: Limited leadership indicators in profile
- 0-39: Insufficient people management background

REQUIRED OUTPUT FORMAT (JSON):
{
  "team_motivation_score": <0-100>,
  "leadership_style_score": <0-100>,
  "communication_score": <0-100>,
  "development_score": <0-100>,
  "culture_score": <0-100>,
  "strengths": ["list", "of", "strengths"],
  "concerns": ["list", "of", "concerns"],
  "reasoning": "Detailed explanation of the score"
}
```

---

## Prompt Usage Guidelines

### Implementation Notes

1. **Variable Substitution**: Replace placeholders `{candidate_name}`, `{experience_years}`, `{skills}`, `{education}`, and `{certifications}` with actual candidate data.

2. **AI Integration**: These prompts can be used with:
   - Claude API (Anthropic)
   - GPT-4 API (OpenAI)
   - Gemini API (Google)
   - Or mock scoring system based on keyword matching

3. **Scoring Consistency**: All scores are on a 0-100 scale with clear rubrics ensuring fair evaluation across all candidates.

4. **Weighted Average**: The three evaluation scores should be averaged to produce a final ranking score.

### Mock Implementation Strategy

For mock AI responses (no API):
- Parse candidate skills, certifications, and experience
- Award points for relevant keywords and experience years
- Apply scoring rubric to generate realistic scores
- Add slight randomization (±5 points) for variability
- Generate contextual feedback based on candidate strengths

### Real AI API Implementation

For real AI integration:
- Use the complete prompt with candidate data
- Request JSON-formatted response
- Validate response structure
- Store detailed feedback in the `ai_feedback` JSON column
- Use scores to populate evaluation table
