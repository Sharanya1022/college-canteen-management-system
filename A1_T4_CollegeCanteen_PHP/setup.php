<?php
// Run once after importing schema.sql. It prepares the MySQL table used by the original app.
require_once __DIR__ . '/config.php';
$pdo->exec("CREATE TABLE IF NOT EXISTS app_storage (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    scope_id VARCHAR(100) NOT NULL,
    key_name VARCHAR(80) NOT NULL,
    value_text LONGTEXT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id), UNIQUE KEY uq_scope_key (scope_id, key_name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
header('Content-Type: text/html; charset=utf-8');
?>
<!doctype html><html lang="en"><head><meta charset="utf-8"><title>College Canteen Setup</title><style>body{font:16px Arial,sans-serif;max-width:720px;margin:60px auto;padding:24px;line-height:1.6}a{color:#2563eb}</style></head><body>
<h2>College Canteen PHP backend is ready!</h2>
<p>The MySQL storage table has been created. Your original frontend and JavaScript are preserved; the existing localStorage calls now use PHP and MySQL.</p>
<p><strong>Next:</strong> open <a href="landing/index.html">the original College Canteen homepage</a>.</p>
<p>Demo accounts are created by the original frontend on first visit:</p>
<ul><li>Admin: admin@canteen.com / admin123</li><li>Student: rahul@student.com / student123</li></ul>
<p>Delete or rename setup.php after setup.</p>
</body></html>
