// @ts-check
import { defineConfig, envField } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

// 301s from the old PHP site (see docs/sitemap.md).
const redirects = {
  '/index.php': '/',
  '/History_and_Philosophy.php': '/about',
  '/Why_OFJC.php': '/about#why-ofjc',
  '/Mission_and_Vision.php': '/about/vision-mission',
  '/College_Administration.php': '/about/leadership',
  '/principals_message.php': '/about/leadership#principal',
  '/Statutory_Permissions.php': '/about/recognition',
  '/Tobacco_Free_Campus.php': '/about/recognition#tobacco-free-campus',
  '/Anti_Ragging_Campus.php': '/about/recognition#anti-ragging-campus',
  '/Streams_and_Subjects.php': '/academics',
  '/Faculty.php': '/academics/faculty',
  '/examinations.php': '/academics/examinations',
  '/continuous_assessment_and_evaluation.php': '/academics/examinations#continuous-assessment',
  '/past_results.php': '/academics/results',
  '/admissions.php': '/admissions',
  '/scholarships.php': '/admissions/scholarships',
  '/hostel_facility.php': '/facilities/hostel',
  '/canteen_services.php': '/facilities#canteen',
  '/sports_activities.php': '/student-life#sports-and-activities',
  '/educational__tours.php': '/student-life#educational-tours',
  '/college_magazine.php': '/student-life/magazine',
  '/the_orient_award.php': '/student-life/orient-award',
  '/expert_guidance.php': '/student-life/wellness#expert-guidance',
  '/career_counselling.php': '/student-life/wellness#career',
  '/Personal_Counselling.php': '/student-life/wellness#personal',
  '/personality_development.php': '/student-life/wellness#life-skills',
  '/active_mentoring.php': '/student-life/mentors',
  '/Guest_and__Invited_Lectures.php': '/student-life/mentors',
  '/photo_gallery.php': '/gallery',
  '/alumni.php': '/alumni',
  '/contact_us.php': '/contact',
  '/detailedNews.php': '/news',
};

export default defineConfig({
  site: 'https://www.orientflower.in',
  adapter: vercel(),
  integrations: [sitemap({ filter: (page) => !page.includes('/admissions/apply/success') })],
  redirects: Object.fromEntries(
    Object.entries(redirects).map(([from, to]) => [from, { status: 301, destination: to }]),
  ),
  security: {
    // Application uploads (photo ≤ 0.5 MB + mark sheet ≤ 2 MB) stay under Vercel's 4.5 MB body limit.
    actionBodySizeLimit: 4 * 1024 * 1024,
  },
  env: {
    schema: {
      DATABASE_URL: envField.string({ context: 'server', access: 'secret', optional: true }),
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      MAIL_FROM: envField.string({ context: 'server', access: 'secret', optional: true }),
      NOTIFY_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true }),
      RATE_LIMIT_SALT: envField.string({
        context: 'server',
        access: 'secret',
        default: 'change-me',
      }),
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
