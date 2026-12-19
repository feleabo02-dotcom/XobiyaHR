<?php
require __DIR__.'/vendor/autoload.php';

$pdo = new PDO('mysql:host=127.0.0.1;dbname=xobiya_crm', 'root', '');
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXECUTE);

// Disable foreign key checks temporarily
$pdo->exec('SET FOREIGN_KEY_CHECKS=0');

// Create crm_stages table
$pdo->exec("
CREATE TABLE IF NOT EXISTS crm_stages (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    company_id BIGINT UNSIGNED NOT NULL,
    name VARCHAR(150) NOT NULL,
    sequence INTEGER DEFAULT 1,
    is_won BOOLEAN DEFAULT FALSE,
    rotting_threshold_days INTEGER DEFAULT 0,
    requirements TEXT,
    fold BOOLEAN DEFAULT FALSE,
    color INTEGER DEFAULT 11,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_company_id (company_id),
    INDEX idx_is_won (is_won),
    INDEX idx_sequence (sequence),
    CONSTRAINT fk_stages_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
");

// Create crm_teams table
$pdo->exec("
CREATE TABLE IF NOT EXISTS crm_teams (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    company_id BIGINT UNSIGNED NOT NULL,
    name VARCHAR(150) NOT NULL,
    alias_name VARCHAR(50),
    use_leads BOOLEAN DEFAULT TRUE,
    use_opportunities BOOLEAN DEFAULT TRUE,
    assignment_max INTEGER DEFAULT 30,
    assignment_domain VARCHAR(255),
    assignment_domain_preferred VARCHAR(255),
    assignment_optout BOOLEAN DEFAULT FALSE,
    assignment_enabled BOOLEAN DEFAULT TRUE,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_company_id (company_id),
    INDEX idx_use_leads (use_leads),
    INDEX idx_use_opportunities (use_opportunities),
    CONSTRAINT fk_teams_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
");

// Create crm_team_members table
$pdo->exec("
CREATE TABLE IF NOT EXISTS crm_team_members (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    company_id BIGINT UNSIGNED NOT NULL,
    team_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NOT NULL,
    assignment_domain VARCHAR(255),
    assignment_domain_preferred VARCHAR(255),
    assignment_optout BOOLEAN DEFAULT FALSE,
    assignment_max INTEGER DEFAULT 30,
    lead_day_count INTEGER DEFAULT 0,
    lead_month_count INTEGER DEFAULT 0,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_team_id (team_id),
    INDEX idx_user_id (user_id),
    INDEX idx_assignment_domain (assignment_domain),
    CONSTRAINT fk_team_members_team FOREIGN KEY (team_id) REFERENCES crm_teams(id) ON DELETE CASCADE,
    CONSTRAINT fk_team_members_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
");

// Create crm_leads table
$pdo->exec("
CREATE TABLE IF NOT EXISTS crm_leads (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    company_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED,
    team_id BIGINT UNSIGNED,
    partner_id BIGINT UNSIGNED,
    name VARCHAR(200) NOT NULL,
    type ENUM('lead', 'opportunity') DEFAULT 'lead',
    status ENUM('new', 'qualified', 'converted', 'lost') DEFAULT 'new',
    stage_id BIGINT UNSIGNED,
    expected_revenue DECIMAL(15,2) DEFAULT 0,
    prorated_revenue DECIMAL(15,2) DEFAULT 0,
    recurring_revenue DECIMAL(15,2) DEFAULT 0,
    recurring_plan_id BIGINT UNSIGNED,
    probability INTEGER DEFAULT 0,
    automated_probability INTEGER DEFAULT 0,
    is_automated_probability BOOLEAN DEFAULT FALSE,
    won_status ENUM('pending', 'won', 'lost') DEFAULT 'pending',
    lost_reason_id BIGINT UNSIGNED,
    priority VARCHAR(50) DEFAULT 'normal',
    source VARCHAR(100),
    medium VARCHAR(100),
    campaign VARCHAR(100),
    referrer VARCHAR(255),
    phone VARCHAR(50),
    email VARCHAR(200),
    phone_state ENUM('normal', 'warning', 'invalid') DEFAULT 'normal',
    email_state ENUM('normal', 'warning', 'invalid') DEFAULT 'normal',
    description TEXT,
    contact_name VARCHAR(150),
    function VARCHAR(100),
    website VARCHAR(200),
    lang_id VARCHAR(50),
    address_line1 VARCHAR(300),
    address_line2 VARCHAR(300),
    city VARCHAR(100),
    state_region VARCHAR(100),
    postal_code VARCHAR(20),
    country VARCHAR(100) DEFAULT 'Ethiopia',
    day_open INTEGER DEFAULT 0,
    day_close INTEGER DEFAULT 0,
    date_open DATE,
    date_closed DATE,
    date_conversion DATE,
    date_deadline DATE,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_company_id (company_id),
    INDEX idx_user_id (user_id),
    INDEX idx_team_id (team_id),
    INDEX idx_stage_id (stage_id),
    INDEX idx_partner_id (partner_id),
    INDEX idx_type (type),
    INDEX idx_status (status),
    INDEX idx_probability (probability),
    INDEX idx_source (source),
    INDEX idx_active (active),
    CONSTRAINT fk_leads_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    CONSTRAINT fk_leads_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    CONSTRAINT fk_leads_team FOREIGN KEY (team_id) REFERENCES crm_teams(id) ON DELETE SET NULL,
    CONSTRAINT fk_leads_partner FOREIGN KEY (partner_id) REFERENCES res_partners(id) ON DELETE CASCADE,
    CONSTRAINT fk_leads_stage FOREIGN KEY (stage_id) REFERENCES crm_stages(id) ON DELETE SET NULL,
    CONSTRAINT fk_leads_lost_reason FOREIGN KEY (lost_reason_id) REFERENCES crm_lost_reasons(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
");

// Create crm_lost_reasons table
$pdo->exec("
CREATE TABLE IF NOT EXISTS crm_lost_reasons (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    company_id BIGINT UNSIGNED NOT NULL,
    name VARCHAR(150) NOT NULL,
    code VARCHAR(50),
    leads_count INTEGER DEFAULT 0,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_company_id (company_id),
    INDEX idx_active (active),
    CONSTRAINT fk_lost_reasons_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
");

// Create crm_recurring_plans table
$pdo->exec("
CREATE TABLE IF NOT EXISTS crm_recurring_plans (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    company_id BIGINT UNSIGNED NOT NULL,
    name VARCHAR(100) NOT NULL,
    number_of_months INTEGER NOT NULL,
    active BOOLEAN DEFAULT TRUE,
    sequence INTEGER DEFAULT 10,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_company_id (company_id),
    INDEX idx_active (active),
    CONSTRAINT fk_recurring_plans_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
");

// Create crm_tags table
$pdo->exec("
CREATE TABLE IF NOT EXISTS crm_tags (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    company_id BIGINT UNSIGNED NOT NULL,
    name VARCHAR(100) NOT NULL,
    color VARCHAR(20) DEFAULT '#347',
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_company_id (company_id),
    INDEX idx_active (active),
    CONSTRAINT fk_tags_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
");

// Create crm_lead_tag pivot table
$pdo->exec("
CREATE TABLE IF NOT EXISTS crm_lead_tag (
    lead_id BIGINT UNSIGNED NOT NULL,
    tag_id BIGINT UNSIGNED NOT NULL,
    PRIMARY KEY (lead_id, tag_id),
    INDEX idx_tag_id (tag_id),
    CONSTRAINT fk_lead_tag_lead FOREIGN KEY (lead_id) REFERENCES crm_leads(id) ON DELETE CASCADE,
    CONSTRAINT fk_lead_tag_tag FOREIGN KEY (tag_id) REFERENCES crm_tags(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
");

// Create crm_activities table
$pdo->exec("
CREATE TABLE IF NOT EXISTS crm_activities (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    company_id BIGINT UNSIGNED NOT NULL,
    lead_id BIGINT UNSIGNED NOT NULL,
    activity_type VARCHAR(50),
    summary VARCHAR(255),
    description TEXT,
    status ENUM('planned', 'completed', 'cancelled') DEFAULT 'planned',
    scheduled_start DATETIME,
    scheduled_end DATETIME,
    completed_at DATETIME,
    is_all_day BOOLEAN DEFAULT FALSE,
    location VARCHAR(255),
    attendees VARCHAR(500),
    reminder VARCHAR(50),
    is_private BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_lead_id (lead_id),
    INDEX idx_activity_type (activity_type),
    INDEX idx_status (status),
    INDEX idx_scheduled_start (scheduled_start),
    CONSTRAINT fk_activities_lead FOREIGN KEY (lead_id) REFERENCES crm_leads(id) ON DELETE CASCADE,
    CONSTRAINT fk_activities_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
");

// Create crm_settings table
$pdo->exec("
CREATE TABLE IF NOT EXISTS crm_settings (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    company_id BIGINT UNSIGNED NOT NULL,
    `key` VARCHAR(100) NOT NULL,
    `value` LONGTEXT,
    is_config BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY uk_company_key (company_id, `key`),
    INDEX idx_company_id (company_id),
    CONSTRAINT fk_settings_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
");

// Create crm_scoring_frequencies table
$pdo->exec("
CREATE TABLE IF NOT EXISTS crm_scoring_frequencies (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    company_id BIGINT UNSIGNED NOT NULL,
    team_id BIGINT UNSIGNED,
    variable VARCHAR(100) NOT NULL,
    value VARCHAR(200) NOT NULL,
    won_count DECIMAL(15,2) DEFAULT 0,
    lost_count DECIMAL(15,2) DEFAULT 0,
    total_count INTEGER DEFAULT 0,
    frequency DECIMAL(10,2) DEFAULT 0.1,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_company_id (company_id),
    INDEX idx_variable (variable),
    INDEX idx_value (value),
    INDEX idx_active (active),
    CONSTRAINT fk_scoring_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE,
    CONSTRAINT fk_scoring_team FOREIGN KEY (team_id) REFERENCES crm_teams(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
");

// Create crm_scoring_fields table
$pdo->exec("
CREATE TABLE IF NOT EXISTS crm_scoring_fields (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    company_id BIGINT UNSIGNED NOT NULL,
    field_name VARCHAR(100) NOT NULL,
    field_label VARCHAR(200),
    field_type VARCHAR(50),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_company_id (company_id),
    INDEX idx_field_name (field_name),
    INDEX idx_is_active (is_active),
    CONSTRAINT fk_scoring_fields_company FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
");

// Create crm_stage_team pivot table
$pdo->exec("
CREATE TABLE IF NOT EXISTS crm_stage_team (
    stage_id BIGINT UNSIGNED NOT NULL,
    team_id BIGINT UNSIGNED NOT NULL,
    PRIMARY KEY (stage_id, team_id),
    INDEX idx_team_id (team_id),
    CONSTRAINT fk_stage_team_stage FOREIGN KEY (stage_id) REFERENCES crm_stages(id) ON DELETE CASCADE,
    CONSTRAINT fk_stage_team_team FOREIGN KEY (team_id) REFERENCES crm_teams(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
");

// Create crm_recurring_plan_team pivot (if needed)
$pdo->exec("
CREATE TABLE IF NOT EXISTS crm_recurring_plan (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    company_id BIGINT UNSIGNED NOT NULL,
    name VARCHAR(100) NOT NULL,
    number_of_months INTEGER NOT NULL,
    active BOOLEAN DEFAULT TRUE,
    sequence INTEGER DEFAULT 10,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

// Re-enable foreign key checks
$pdo->exec('SET FOREIGN_KEY_CHECKS=1');

echo "All CRM tables created successfully!\n";

// Verify tables
$stmt = $pdo->query('SHOW TABLES');
echo "\nTables created:\n";
while ($row = $stmt->fetch(PDO::FETCH_NUM)) {
    echo "  - " . $row[0] . "\n";
}
?>