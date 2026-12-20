<?php
// CRM Tables Creation Script
// Creates all CRM-related tables in the xobiya_crm database

$host = '127.0.0.1';
$db   = 'xobiya_crm';
$user = 'root';
$pass = '';

$options = [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
];

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db", $user, $pass, $options);
    
    // Disable foreign key checks during table creation
    $pdo->exec('SET FOREIGN_KEY_CHECKS=0');
    
    echo "Database connected successfully.\n";
    
    // 1. crm_stages
    $pdo->exec("
    CREATE TABLE IF NOT EXISTS crm_stages (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        company_id BIGINT UNSIGNED NOT NULL,
        name VARCHAR(150) NOT NULL,
        sequence INTEGER DEFAULT 1,
        is_won BOOLEAN DEFAULT FALSE,
        active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_company_id (company_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ");
    echo "  crm_stages OK\n";
    
    // 2. crm_teams
    $pdo->exec("
    CREATE TABLE IF NOT EXISTS crm_teams (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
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
        created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_company_id (company_id),
        INDEX idx_use_leads (use_leads),
        INDEX idx_use_opportunities (use_opportunities)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ");
    echo "  crm_teams OK\n";
    
    // 3. crm_team_members
    $pdo->exec("
    CREATE TABLE IF NOT EXISTS crm_team_members (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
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
        created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_team_id (team_id),
        INDEX idx_user_id (user_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ");
    echo "  crm_team_members OK\n";
    
    // 4. crm_leads
    $pdo->exec("
    CREATE TABLE IF NOT EXISTS crm_leads (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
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
        created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_company_id (company_id),
        INDEX idx_user_id (user_id),
        INDEX idx_team_id (team_id),
        INDEX idx_stage_id (stage_id),
        INDEX idx_partner_id (partner_id),
        INDEX idx_type (type),
        INDEX idx_status (status),
        INDEX idx_probability (probability),
        INDEX idx_source (source),
        INDEX idx_active (active)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ");
    echo "  crm_leads OK\n";
    
    // 5. crm_lost_reasons
    $pdo->exec("
    CREATE TABLE IF NOT EXISTS crm_lost_reasons (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        company_id BIGINT UNSIGNED NOT NULL,
        name VARCHAR(150) NOT NULL,
        code VARCHAR(50),
        leads_count INTEGER DEFAULT 0,
        active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_company_id (company_id),
        INDEX idx_active (active)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ");
    echo "  crm_lost_reasons OK\n";
    
    // 6. crm_recurring_plans
    $pdo->exec("
    CREATE TABLE IF NOT EXISTS crm_recurring_plans (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        company_id BIGINT UNSIGNED NOT NULL,
        name VARCHAR(100) NOT NULL,
        number_of_months INTEGER NOT NULL,
        active BOOLEAN DEFAULT TRUE,
        sequence INTEGER DEFAULT 10,
        created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_company_id (company_id),
        INDEX idx_active (active)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ");
    echo "  crm_recurring_plans OK\n";
    
    // 7. crm_tags
    $pdo->exec("
    CREATE TABLE IF NOT EXISTS crm_tags (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        company_id BIGINT UNSIGNED NOT NULL,
        name VARCHAR(100) NOT NULL,
        color VARCHAR(20) DEFAULT '#347',
        active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_company_id (company_id),
        INDEX idx_active (active)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ");
    echo "  crm_tags OK\n";
    
    // 8. crm_lead_tag (pivot)
    $pdo->exec("
    CREATE TABLE IF NOT EXISTS crm_lead_tag (
        lead_id BIGINT UNSIGNED NOT NULL,
        tag_id BIGINT UNSIGNED NOT NULL,
        PRIMARY KEY (lead_id, tag_id),
        INDEX idx_tag_id (tag_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ");
    echo "  crm_lead_tag OK\n";
    
    // 9. crm_activities
    $pdo->exec("
    CREATE TABLE IF NOT EXISTS crm_activities (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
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
        created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_lead_id (lead_id),
        INDEX idx_activity_type (activity_type),
        INDEX idx_status (status),
        INDEX idx_scheduled_start (scheduled_start)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ");
    echo "  crm_activities OK\n";
    
    // 11. crm_scoring_frequencies
    $pdo->exec("
    CREATE TABLE IF NOT EXISTS crm_scoring_frequencies (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        company_id BIGINT UNSIGNED NOT NULL,
        team_id BIGINT UNSIGNED,
        variable VARCHAR(100) NOT NULL,
        value VARCHAR(200) NOT NULL,
        won_count DECIMAL(15,2) DEFAULT 0,
        lost_count DECIMAL(15,2) DEFAULT 0,
        total_count INTEGER DEFAULT 0,
        frequency DECIMAL(10,2) DEFAULT 0.1,
        active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_company_id (company_id),
        INDEX idx_variable (variable),
        INDEX idx_value (value),
        INDEX idx_active (active)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ");
    echo "  crm_scoring_frequencies OK\n";
    
    // 12. crm_scoring_fields
    $pdo->exec("
    CREATE TABLE IF NOT EXISTS crm_scoring_fields (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        company_id BIGINT UNSIGNED NOT NULL,
        field_name VARCHAR(100) NOT NULL,
        field_label VARCHAR(200),
        field_type VARCHAR(50),
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        INDEX idx_company_id (company_id),
        INDEX idx_field_name (field_name),
        INDEX idx_is_active (is_active)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ");
    echo "  crm_scoring_fields OK\n";
    
    // 13. crm_stage_team (pivot)
    $pdo->exec("
    CREATE TABLE IF NOT EXISTS crm_stage_team (
        stage_id BIGINT UNSIGNED NOT NULL,
        team_id BIGINT UNSIGNED NOT NULL,
        PRIMARY KEY (stage_id, team_id),
        INDEX idx_team_id (team_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ");
    echo "  crm_stage_team OK\n";
    
    // 14. crm_settings (using setting_key instead of `key` to avoid backtick issues)
    $pdo->exec("
    CREATE TABLE IF NOT EXISTS crm_settings (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        company_id BIGINT UNSIGNED NOT NULL,
        setting_key VARCHAR(100) NOT NULL,
        `value` LONGTEXT,
        is_config BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY uk_company_key (company_id, setting_key),
        INDEX idx_company_id (company_id)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    ");
    echo "  crm_settings OK\n";
    
    // Re-enable foreign key checks
    $pdo->exec('SET FOREIGN_KEY_CHECKS=1');
    
    echo "\n=== All 14 CRM tables created successfully! ===\n";
    
    // Verify
    $stmt = $pdo->query('SHOW TABLES');
    echo "Tables in database:\n";
    while ($row = $stmt->fetch()) {
        echo "  - " . $row[0] . "\n";
    }
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage() . "\n";
    exit(1);
}
?>