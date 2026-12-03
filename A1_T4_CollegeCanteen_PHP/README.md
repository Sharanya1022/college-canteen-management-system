# College Canteen Management System (PHP + MySQL backend)

This version preserves the original HTML pages, CSS styles, page layouts and front-end JavaScript behaviour. The original browser `localStorage` API is bridged to a PHP endpoint backed by MySQL, so the existing screens and flows are retained while data is stored through the PHP/MySQL backend.

## Run with XAMPP (Windows)

1. Start **Apache** and **MySQL** in XAMPP Control Panel.
2. Copy the `A1_T4_CollegeCanteen` folder into `C:\xampp\htdocs\`.
3. Open `http://localhost/phpmyadmin`.
4. Select the **Import** tab, choose this project's `schema.sql`, and click **Go**. The script creates the `canteen_db` database and `app_storage` table.
5. Open `http://localhost/A1_T4_CollegeCanteen/setup.php` once.
6. Open `http://localhost/A1_T4_CollegeCanteen/landing/index.html`.

## Demo accounts

- Admin: `admin@canteen.com` / `admin123`
- Student: `rahul@student.com` / `student123`

The original landing JavaScript initializes the sample menu and demo accounts the first time the app is opened.

## Database configuration

Default XAMPP settings are in `config.php` (`localhost`, database `canteen_db`, user `root`, blank password). Update these values if your MySQL configuration is different.

## Important notes

- Keep the `landing`, `admin`, `menu`, and `cart` folders in their original locations; their relative links and assets depend on this structure.
- The frontend uses synchronous requests in the compatibility adapter to preserve its existing synchronous `localStorage` calls. This is a compatibility approach for this project, not the recommended pattern for a new production application.
- This conversion keeps the original UI and front-end flows. It is not a full security rewrite: role checks and several workflows remain implemented in the original client-side JavaScript. Do not deploy publicly with real personal data or payment details without further server-side security work.
- This project does not process real payments.
