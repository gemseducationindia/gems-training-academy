# GEMS Training Academy

Learn-on-the-go training for Exotel and the GEMS Admissions CRM. Static site for GitHub Pages, no build step.

- **Lead journey** (`index.html#/journey`, also in `counsellor.html`): the 5-minute film `assets/video/lead-journey.mp4` plus the steps of today's CRM flow (enquiry → call → update the Exotel call log → Contacted by hand → book visit (hands to school) → Visit Done → fees + discount on the enquiry → Start Application → payments → Enrolled). `crm-flowchart.html` is the printable one-pager of the same steps. There is no discount approval step this year: don't add one.
- **Admin handbook** (`assets/js/admin.js`): for the Exotel + CRM owner. Exotel admin, CRM desk (users, roles, campus permission, telephony agent), CRM telephony, sales flow, statuses, quick views, common problems, running a training.
- **Train a counsellor** (`assets/js/content.js`): 12 modules, one step per screen with a real-CRM clip, steps and a question. Arrow keys move; Full screen hides the header.
- **Quizzes**: admin quizzes, one quiz per module and a final mix. Pass mark in `assets/js/config.js`. Best scores are kept on the device only.
- `assets/js/videos.js` maps `v-<module>-<lesson>` and `v-hb-<section>-<topic>` clips to steps that don't name a video.
- `approver.html` and `crm-flowchart/discount-approval.html` only redirect (approver training retired Dec 2026).
- Design: flat and light (white cards, thin borders, no gradients or shadows), phone friendly. All styles in `assets/css/style.css`.

Clips are recorded on the live CRM with the test family (Priya Demo / Aarav Demo), read-only, with every save blocked and names and numbers masked. Screenshots in `assets/img/exo-*.jpg` and `crm-agent-*.jpg` are from the 10 Nov 2026 onboarding call, with names, emails and phone numbers blurred. Keep personal data and logins off this site: it is public.
