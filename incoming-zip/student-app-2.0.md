# VidyaSetu Student 2.0

UI: greeting header with search, hero cards, Student Vault grid, Top Services grid, bottom nav with centre Focus button. VidyaSetu blue palette only.

Study tools (saved on the device): Planner, Exam countdown, Notes, Focus timer.
School data (needs an approved, linked student record): Attendance calendar, Results, Fees, Notices, Student ID.

Backend: read-only Supabase functions student_school_info, student_marks, student_fees, student_notices
(security definer, scoped to auth.uid()). Attendance uses the existing attendance_student_read_self policy.

Go live: commit these files to the main branch. The GitHub Action builds the APK and publishes an OTA web bundle;
installed apps pick up the new UI on next open.
