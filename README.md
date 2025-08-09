# ICT Buddy – Your Smart Study Partner for HSC ICT

## Overview:
ICT Buddy is a student-first mobile and web application designed to make Higher Secondary Certificate (HSC) ICT learning **simple, fun, and stress-free**. It combines **clear lessons, gamified quizzes, easy progress tracking, and motivational tools** so students can prepare confidently for exams. The interface is built to be **accessible, intuitive, and friendly**, ensuring students can focus on learning instead of figuring out the app.

---

### Key Pages in the Design

1.  **Logo Design**

    *   Friendly, modern style to appeal to students.
    *   Color palette: Energetic and positive (blue for trust, yellow for energy).
    *   Icon concept: Open book with a circuit pattern or graduation cap with a tech-inspired spark.

2.  **Home Page**

    *   Personalized greeting: *"Hey [Name], ready to learn something new today?"*
    *   Large, clear buttons for Courses, Quizzes, Leaderboard, and Daily Goals.
    *   “Continue Learning” section to quickly pick up where they left off.
    *   Daily streak tracker + XP bar for instant motivation.

3.  **Course Page**

    *   Chapters based on the HSC ICT syllabus:

        1.  Information and Communication Technology: World and Bangladesh Perspective (1–42)
        2.  Communication Systems and Networking (43–78)
        3.  Number Systems and Digital Devices (79–113)
        4.  Introduction to Web Design and HTML (114–144)
        5.  Programming Languages (145–189)
        6.  Database Management Systems (190–213)
    *   Each chapter card shows: icon, short description, and a visible progress bar.

4.  **Video List Page**

    *   Clear thumbnails, topic names, and difficulty tags (“Easy,” “Medium,” “Hard”).
    *   Watch progress indicators (✓ Completed, ▶ In Progress).
    *   Search and filter options so students find exactly what they need fast.

5.  **Instructor Page**

    *   Friendly profile of each teacher with their teaching style and expertise.
    *   “Ask a Question” feature to help students clarify doubts instantly.

6.  **Donation Page**

    *   Shows how donations keep the app free for all students.
    *   Simple, quick payment options (mobile banking, card).

---

### Gamification Features for Motivation

*   **XP & Levels:** Gain XP for every completed lesson or quiz.
*   **Daily Streaks:** Encourages consistent study habits.
*   **Leaderboards:** Compete with friends and classmates.
*   **Badges:** Fun achievements like *"Quiz Master"* or *"HTML Hero"*.

---

### Accessibility & Student-Friendliness

*   Large, clear buttons for easy navigation.
*   Color contrast for readability.
*   Works on both mobile and low-end devices.
*   Option for **offline access** to notes and videos.
*   Language toggle (Bangla/English) for easier understanding.

---

### Design Style & Inspiration

*   **Typography:** Friendly and legible (Poppins, Inter).
*   **Colors:** Bright yet not overwhelming, with soft backgrounds.
*   **Icons:** Rounded, fun, and easy to understand.
*   **Layout:** Card-based design with generous spacing so nothing feels cramped.

---

## Deploy with Docker Compose

This project is configured for a standalone Next.js build and containerized deployment.

1) Build and run

```
docker compose up -d --build
```

2) Open `http://localhost:3001` (host) mapped to container port `3000`.

3) Common commands

```
docker compose logs -f
docker compose restart
docker compose down
```

Notes
- You can change the host port in `docker-compose.yml` under `ports`.
- The Dockerfile uses a multi-stage build and `output: 'standalone'` for a slim runtime image.
