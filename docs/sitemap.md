# Proposed sitemap

The primary navigation follows the template exactly: **Home · About · Academics · Admissions · Facilities · Student Life · Contact**.
The top bar carries **Student Portal · Alumni · Mandatory Disclosure**, plus phone and email.
The old site's 30+ thin pages are merged into fewer, fuller pages, and every old URL gets a 301 redirect.

```
/                                   Home (template)
├── /about                          About: history and philosophy, emblem meaning, why OFJC
│   ├── /about/vision-mission       Vision and mission
│   ├── /about/leadership           Principal's message, administration, governing body
│   └── /about/recognition          Statutory permissions, tobacco-free and anti-ragging policies
├── /academics                      Streams overview (Arts / Science* / Commerce, IX–X*)
│   ├── /academics/[program]        Program detail: arts, commerce, science*, foundation-ix-x*
│   ├── /academics/departments      11 departments, each linking to its faculty
│   ├── /academics/faculty          Faculty directory
│   ├── /academics/examinations     Continuous assessment, exams, results policy
│   └── /academics/results          Past toppers (AHSEC)
├── /admissions                     Process, eligibility, subject rules, documents, fees, dates, FAQs, downloads
│   ├── /admissions/scholarships    Scholarship schemes and eligibility
│   ├── /admissions/apply           Multi-step application form
│   └── /admissions/apply/success   Confirmation
├── /facilities                     Overview: hostels, canteen, transport (Tom-Tom), library/labs*
│   └── /facilities/hostel          Girls' and boys' hostels, fees, hostel form
├── /student-life                   Overview: sports, tours, magazine, award, wellness
│   ├── /student-life/wellness      Expert guidance, career, personal counselling, life skills
│   ├── /student-life/mentors       Guest lecturers and mentors
│   ├── /student-life/magazine      "The Orient" magazine issues
│   └── /student-life/orient-award  The Orient Award
├── /gallery                        Photo gallery (content collection)
├── /news                           News and notices
│   └── /news/[slug]                News detail
├── /alumni                         Alumni profiles (top-bar link)
├── /mandatory-disclosure*          Top-bar link (content needed)
├── /contact                        Contact form and map
├── /privacy                        Privacy policy (draft)
├── /terms                          Terms of use (draft)
└── /404
```

\* = depends on answers in the "Needs input" list.

`/sitemap-index.xml` and `/robots.txt` are generated at build time.

## Old → new URL map (301 redirects in `vercel.json` / Astro `redirects`)

| Old URL                                     | New location                                                  |
| ------------------------------------------- | ------------------------------------------------------------- |
| `/`, `/index.php`                           | `/`                                                           |
| `/History_and_Philosophy.php`               | `/about`                                                      |
| `/Why_OFJC.php`                             | `/about#why-ofjc`                                             |
| `/Mission_and_Vision.php`                   | `/about/vision-mission`                                       |
| `/College_Administration.php`               | `/about/leadership`                                           |
| `/principals_message.php`                   | `/about/leadership#principal`                                 |
| `/Statutory_Permissions.php`                | `/about/recognition`                                          |
| `/Tobacco_Free_Campus.php`                  | `/about/recognition#tobacco-free`                             |
| `/Anti_Ragging_Campus.php`                  | `/about/recognition#anti-ragging`                             |
| `/Streams_and_Subjects.php`                 | `/academics`                                                  |
| `/Faculty.php`                              | `/academics/faculty`                                          |
| `/examinations.php`                         | `/academics/examinations`                                     |
| `/continuous_assessment_and_evaluation.php` | `/academics/examinations#assessment`                          |
| `/past_results.php`                         | `/academics/results`                                          |
| `/admissions.php`                           | `/admissions`                                                 |
| `/scholarships.php`                         | `/admissions/scholarships`                                    |
| `/hostel_facility.php`                      | `/facilities/hostel`                                          |
| `/canteen_services.php`                     | `/facilities#canteen`                                         |
| `/sports_activities.php`                    | `/student-life#sports`                                        |
| `/educational__tours.php`                   | `/student-life#tours`                                         |
| `/college_magazine.php`                     | `/student-life/magazine`                                      |
| `/the_orient_award.php`                     | `/student-life/orient-award`                                  |
| `/expert_guidance.php`                      | `/student-life/wellness#expert-guidance`                      |
| `/career_counselling.php`                   | `/student-life/wellness#career`                               |
| `/Personal_Counselling.php`                 | `/student-life/wellness#personal`                             |
| `/personality_development.php`              | `/student-life/wellness#life-skills`                          |
| `/active_mentoring.php`                     | `/student-life/mentors`                                       |
| `/Guest_and__Invited_Lectures.php`          | `/student-life/mentors`                                       |
| `/photo_gallery.php`                        | `/gallery`                                                    |
| `/alumni.php`                               | `/alumni`                                                     |
| `/contact_us.php`                           | `/contact`                                                    |
| `/detailedNews.php?newsID=*`                | `/news` (query strings can't map to individual slugs)         |
| `/downloads/*.pdf`                          | `/downloads/*.pdf` (same paths kept)                          |
| Cells (`#` links, no pages)                 | Not migrated unless content is provided (see Needs input #23) |

## How the brief's page list maps

| Brief page                                           | Where                                                              |
| ---------------------------------------------------- | ------------------------------------------------------------------ |
| Home                                                 | `/`                                                                |
| About (history, vision/mission, leadership)          | `/about`, `/about/vision-mission`, `/about/leadership`             |
| Academics index + program detail                     | `/academics`, `/academics/[program]`                               |
| Departments                                          | `/academics/departments`                                           |
| Faculty                                              | `/academics/faculty`                                               |
| Admissions (process, eligibility, fees, dates, FAQs) | `/admissions`                                                      |
| Enroll / Apply                                       | `/admissions/apply`                                                |
| Campus Life / Facilities                             | `/facilities`, `/student-life`                                     |
| Gallery                                              | `/gallery`                                                         |
| News & Events index + detail                         | `/news`, `/news/[slug]` (events are news items with `type: event`) |
| Contact                                              | `/contact`                                                         |
| 404, Privacy, Terms                                  | `/404`, `/privacy`, `/terms`                                       |
