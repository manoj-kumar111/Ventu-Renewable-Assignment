# Recycling Production Line Manager - Candidate Selection System

![Project Banner](https://img.shields.io/badge/Status-Complete-success?style=for-the-badge)
![Database](https://img.shields.io/badge/Database-MySQL-blue?style=for-the-badge&logo=mysql)
![Frontend](https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react)
![AI](https://img.shields.io/badge/AI-Evaluation-purple?style=for-the-badge)

A comprehensive candidate ranking system for selecting the ideal Recycling Production Line Manager. This project features MySQL database design, AI-powered candidate evaluation, and an interactive React dashboard built with Mantine UI.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup Instructions](#setup-instructions)
- [Usage](#usage)
- [Database Schema](#database-schema)
- [AI Evaluation System](#ai-evaluation-system)
- [Dashboard Features](#dashboard-features)
- [Evaluation Criteria Compliance](#evaluation-criteria-compliance)

## ✨ Features

- **MySQL Database** with auto-updating rankings via triggers
- **40 AI-Generated Candidates** using Faker.js with realistic profiles
- **AI Evaluation System** scoring candidates across 3 key competencies:
  - Crisis Management
  - Sustainability Knowledge
  - Team Motivation
- **Interactive React Dashboard** featuring:
  - Top 10 leaderboard with sortable columns
  - Skill heatmap visualization
  - Detailed candidate profile cards
  - "Share Candidate" functionality

## 🛠 Tech Stack

### Backend & Data
- **MySQL** - Database management
- **Node.js** - Script execution
- **Faker.js** - Realistic candidate data generation

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Mantine UI v7** - Component library
- **Recharts** - Data visualization

## 📁 Project Structure

```
VENTU RENEWABLE ASSIGNMENT/
├── database/
│   ├── schema.sql              # MySQL database schema with triggers
│   ├── sample-data.sql         # 40 candidate records (generated)
│   └── evaluations.sql         # AI evaluation scores (generated)
├── scripts/
│   ├── generate-candidates.js  # Faker.js candidate generator
│   ├── mock-ai-evaluator.js    # AI evaluation scoring system
│   ├── candidates.json         # Generated candidate data
│   └── evaluations.json        # Generated evaluation data
├── docs/
│   └── ai-prompts.md          # Comprehensive AI evaluation prompts
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Leaderboard.jsx
│   │   │   ├── SkillHeatmap.jsx
│   │   │   └── CandidateCards.jsx
│   │   ├── data/
│   │   │   └── candidates-data.json
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
└── package.json
```

## 🚀 Setup Instructions

### Prerequisites

- **Node.js** (v16 or higher)
- **MySQL** (v8.0 or higher)
- **npm** or **yarn**

### Step 1: Clone the Repository

```bash
git clone <your-repo-url>
cd "VENTU RENEWABLE ASSIGNMENT"
```

### Step 2: Install Dependencies

```bash
# Install root dependencies (Faker.js)
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### Step 3: Set Up MySQL Database

1. Start your MySQL server
2. Create a new database:

```sql
CREATE DATABASE recycling_manager_selection;
USE recycling_manager_selection;
```

3. Execute the schema file:

```bash
mysql -u your_username -p recycling_manager_selection < database/schema.sql
```

### Step 4: Generate Candidate Data

```bash
# Generate 40 candidates
npm run generate-candidates

# This creates:
# - database/sample-data.sql
# - scripts/candidates.json
```

### Step 5: Generate AI Evaluations

```bash
# Run AI evaluation on all candidates
npm run evaluate-candidates

# This creates:
# - database/evaluations.sql
# - scripts/evaluations.json
```

**Or run both commands at once:**

```bash
npm run generate-all
```

### Step 6: Import Data to MySQL

```bash
# Import candidates
mysql -u your_username -p recycling_manager_selection < database/sample-data.sql

# Import evaluations (triggers will auto-update rankings)
mysql -u your_username -p recycling_manager_selection < database/evaluations.sql
```

### Step 7: Prepare Dashboard Data

The dashboard uses JSON data. After running the scripts, copy the merged data:

```bash
# On Windows PowerShell:
node -e "const candidates = require('./scripts/candidates.json'); const evaluations = require('./scripts/evaluations.json'); const merged = candidates.map(c => { const e = evaluations.find(ev => ev.candidate_id === c.id); return {...c, ...e}; }); require('fs').writeFileSync('frontend/src/data/candidates-data.json', JSON.stringify(merged, null, 2));"
```

### Step 8: Run the Dashboard

```bash
cd frontend
npm run dev
```

The dashboard will be available at `http://localhost:3000`

## 📖 Usage

### Generate New Candidates

```bash
npm run generate-candidates
```

### Evaluate Candidates

```bash
npm run evaluate-candidates
```

### View Rankings in MySQL

```sql
SELECT * FROM candidate_rankings_view ORDER BY rank_position LIMIT 10;
```

### Build Dashboard for Production

```bash
cd frontend
npm run build
```

## 🗄 Database Schema

### Tables

#### `candidates`
Stores candidate profiles including experience, skills, education, and certifications.

| Column | Type | Description |
|--------|------|-------------|
| id | INT | Primary key |
| name | VARCHAR(255) | Full name |
| email | VARCHAR(255) | Email (unique) |
| phone | VARCHAR(20) | Contact number |
| experience_years | INT | Years of experience |
| skills | JSON | Array of skills |
| education | VARCHAR(500) | Educational background |
| certifications | JSON | Array of certifications |

#### `evaluations`
Stores AI evaluation scores for three key competencies.

| Column | Type | Description |
|--------|------|-------------|
| id | INT | Primary key |
| candidate_id | INT | Foreign key to candidates |
| crisis_management_score | DECIMAL(5,2) | Crisis management score (0-100) |
| sustainability_score | DECIMAL(5,2) | Sustainability knowledge score (0-100) |
| team_motivation_score | DECIMAL(5,2) | Team motivation score (0-100) |
| total_score | DECIMAL(5,2) | Auto-calculated average |
| ai_feedback | JSON | Detailed AI feedback |

#### `rankings`
Auto-updated rankings based on evaluation scores.

| Column | Type | Description |
|--------|------|-------------|
| id | INT | Primary key |
| candidate_id | INT | Foreign key to candidates |
| total_score | DECIMAL(5,2) | Total evaluation score |
| rank_position | INT | Current rank |
| last_updated | TIMESTAMP | Last update timestamp |

### Key Features

- **Triggers**: Automatically update rankings when evaluations are inserted or updated
- **Indexes**: Optimized queries on frequently searched columns
- **JSON Fields**: Flexible storage for skills, certifications, and AI feedback
- **View**: `candidate_rankings_view` for easy querying of ranked candidates

## 🤖 AI Evaluation System

### Evaluation Prompts

Three comprehensive prompts assess candidates on:

1. **Crisis Management** (0-100)
   - Emergency response capabilities
   - Decision-making under pressure
   - Post-crisis management

2. **Sustainability Knowledge** (0-100)
   - Circular economy understanding
   - Regulatory compliance
   - Innovation and best practices
   - Carbon footprint awareness

3. **Team Motivation** (0-100)
   - Leadership style and effectiveness
   - Communication and engagement
   - Employee development
   - Culture building

### Mock AI Implementation

The mock evaluator:
- Parses candidate skills, certifications, and experience
- Awards points based on keyword matching
- Applies experience multipliers
- Generates realistic scores with slight randomization
- Provides detailed feedback with strengths and concerns

### Real AI Integration

To use a real AI API (Claude, GPT-4, etc.):
1. Modify `scripts/mock-ai-evaluator.js`
2. Add API key configuration
3. Use prompts from `docs/ai-prompts.md`
4. Parse JSON responses to populate database

## 📊 Dashboard Features

### 1. Leaderboard
- Top 10 candidates ranked by total score
- Sortable by any column
- Color-coded score badges
- Trophy icons for top 3
- Share candidate functionality

### 2. Skill Heatmap
- Scatter chart visualization
- Bubble size represents total score
- Color intensity shows crisis management capability
- Axes show sustainability and team motivation scores
- Interactive tooltips

### 3. Candidate Cards
- Grid layout with all 40 candidates
- Score ring progress indicators
- Expandable sections for:
  - Skills
  - Certifications
  - AI feedback (strengths & concerns)
- Share button for HR workflows

## ✅ Evaluation Criteria Compliance

| Criteria | Weight | Implementation | Status |
|----------|--------|----------------|--------|
| **Database Design** | 30% | MySQL schema with indexes, triggers, and efficient structure | ✅ Complete |
| **AI Prompting** | 30% | 3 comprehensive prompts with rubrics and mock evaluation | ✅ Complete |
| **Dashboard** | 20% | React + Vite + Mantine UI with leaderboard, heatmap, and cards | ✅ Complete |
| **Random Data** | 20% | Faker.js generating 40 realistic candidates | ✅ Complete |

### Highlights

- **Database Efficiency**: Triggers for auto-ranking, indexes on foreign keys and scores
- **AI Creativity**: Detailed scenarios, multi-dimensional scoring, contextual feedback
- **Dashboard Usability**: Sortable tables, interactive visualizations, responsive design
- **Data Realism**: Industry-specific skills, certifications, and experience ranges

## 🎯 Bonus Features

- ✅ "Share Candidate" button with clipboard/native share API
- ✅ Real-time sorting and filtering
- ✅ Visual score indicators with color coding
- ✅ Comprehensive AI feedback display
- ✅ Responsive grid layout for all screen sizes

## 📝 License

MIT License - Feel free to use this project as a reference or template.

## 👤 Author

Created as part of the GCP assignment for Recycling Production Line Manager Selection System.

---

**Note**: This is a demo system. For production use, integrate a real AI API and implement proper authentication, authorization, and data security measures.
