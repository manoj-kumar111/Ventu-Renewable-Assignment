-- =====================================================
-- Recycling Production Line Manager Selection System
-- Database Schema
-- =====================================================

-- Drop existing tables if they exist
DROP TABLE IF EXISTS rankings;
DROP TABLE IF EXISTS evaluations;
DROP TABLE IF EXISTS candidates;

-- =====================================================
-- Table: candidates
-- Stores candidate information and profiles
-- =====================================================
CREATE TABLE candidates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    phone VARCHAR(20),
    experience_years INT NOT NULL,
    skills JSON NOT NULL COMMENT 'Array of skill names',
    education VARCHAR(500),
    certifications JSON COMMENT 'Array of certification names',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_experience (experience_years),
    INDEX idx_name (name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- Table: evaluations
-- Stores AI evaluation scores for each candidate
-- =====================================================
CREATE TABLE evaluations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    candidate_id INT NOT NULL,
    crisis_management_score DECIMAL(5,2) NOT NULL CHECK (crisis_management_score >= 0 AND crisis_management_score <= 100),
    sustainability_score DECIMAL(5,2) NOT NULL CHECK (sustainability_score >= 0 AND sustainability_score <= 100),
    team_motivation_score DECIMAL(5,2) NOT NULL CHECK (team_motivation_score >= 0 AND team_motivation_score <= 100),
    total_score DECIMAL(5,2) GENERATED ALWAYS AS (
        (crisis_management_score + sustainability_score + team_motivation_score) / 3
    ) STORED,
    ai_feedback JSON COMMENT 'Detailed AI feedback for each evaluation area',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE,
    INDEX idx_candidate (candidate_id),
    INDEX idx_total_score (total_score DESC),
    UNIQUE KEY unique_candidate_evaluation (candidate_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- Table: rankings
-- Auto-updated rankings based on evaluation scores
-- =====================================================
CREATE TABLE rankings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    candidate_id INT NOT NULL,
    total_score DECIMAL(5,2) NOT NULL,
    rank_position INT NOT NULL,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE,
    INDEX idx_rank (rank_position),
    INDEX idx_score (total_score DESC),
    UNIQUE KEY unique_candidate_ranking (candidate_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- Trigger: Update rankings after evaluation insert
-- =====================================================
DELIMITER $$

CREATE TRIGGER after_evaluation_insert
AFTER INSERT ON evaluations
FOR EACH ROW
BEGIN
    -- Insert or update the ranking for this candidate
    INSERT INTO rankings (candidate_id, total_score, rank_position)
    VALUES (NEW.candidate_id, NEW.total_score, 0)
    ON DUPLICATE KEY UPDATE
        total_score = NEW.total_score,
        last_updated = CURRENT_TIMESTAMP;
    
    -- Recalculate all ranks
    SET @rank = 0;
    UPDATE rankings r
    INNER JOIN (
        SELECT candidate_id, @rank := @rank + 1 AS new_rank
        FROM rankings
        ORDER BY total_score DESC, last_updated ASC
    ) ranked ON r.candidate_id = ranked.candidate_id
    SET r.rank_position = ranked.new_rank;
END$$

DELIMITER ;

-- =====================================================
-- Trigger: Update rankings after evaluation update
-- =====================================================
DELIMITER $$

CREATE TRIGGER after_evaluation_update
AFTER UPDATE ON evaluations
FOR EACH ROW
BEGIN
    -- Update the ranking for this candidate
    UPDATE rankings
    SET total_score = NEW.total_score,
        last_updated = CURRENT_TIMESTAMP
    WHERE candidate_id = NEW.candidate_id;
    
    -- Recalculate all ranks
    SET @rank = 0;
    UPDATE rankings r
    INNER JOIN (
        SELECT candidate_id, @rank := @rank + 1 AS new_rank
        FROM rankings
        ORDER BY total_score DESC, last_updated ASC
    ) ranked ON r.candidate_id = ranked.candidate_id
    SET r.rank_position = ranked.new_rank;
END$$

DELIMITER ;

-- =====================================================
-- View: Candidate Rankings with Details
-- Convenient view for querying ranked candidates
-- =====================================================
CREATE VIEW candidate_rankings_view AS
SELECT 
    r.rank_position,
    c.id,
    c.name,
    c.email,
    c.phone,
    c.experience_years,
    c.skills,
    c.education,
    c.certifications,
    e.crisis_management_score,
    e.sustainability_score,
    e.team_motivation_score,
    r.total_score,
    e.ai_feedback,
    r.last_updated
FROM rankings r
INNER JOIN candidates c ON r.candidate_id = c.id
LEFT JOIN evaluations e ON c.id = e.candidate_id
ORDER BY r.rank_position ASC;
