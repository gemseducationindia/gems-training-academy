/* Counsellor training content (flow as in the live CRM, 7 Dec 2026). Every lesson has a clip recorded on the real CRM. */
window.GCT_CONTENT = {
 "STAGES": {
  "enquiry": [
   "New",
   "Contacted",
   "Visit Scheduled",
   "Visit Done"
  ],
  "application": [
   "Application Submitted",
   "Application Fee Paid",
   "Documents Submitted",
   "Admission Letter Released",
   "Blocking Fee Paid",
   "Enrolled"
  ]
 },
 "REASONS": {
  "junk": [
   "Wrong or invalid number",
   "Job seeker, not admission",
   "Duplicate or invalid enquiry",
   "Already a GEMS student",
   "Test lead"
  ],
  "lost": [
   "Chose another school",
   "Fee too high",
   "Distance / transport not viable",
   "Relocating out of city",
   "Deferred to next academic year",
   "Grade not available",
   "No seat in requested grade",
   "Board / curriculum not offered",
   "Timings / facility not suitable",
   "Continuing in the same previous school",
   "Not looking for admission",
   "Unreachable"
  ]
 },
 "MODULES": [
  {
   "id": "exotel",
   "title": "Calling with Exotel",
   "summary": "Every call goes on a recorded GEMS line. Log in, set up your own number once, and make calls.",
   "minutes": 15,
   "lessons": [
    {
     "id": "why",
     "title": "Every call on a recorded line",
     "intro": "All admission calls must be made on recorded GEMS lines. Exotel gives you that line.",
     "steps": [
      "<b>Lead in the CRM?</b> Use the <b>Call</b> button inside the CRM. It already uses Exotel.",
      "<b>Any other official call</b> (not a CRM lead)? Use the <b>Exotel portal</b> to call.",
      "<b>Never</b> dial a parent from your personal phone's keypad. That call is not recorded."
     ],
     "warn": "No recording means no record. Calls are checked for quality and coaching.",
     "check": {
      "type": "single",
      "q": "A parent's enquiry is already in the CRM. How do you call them?",
      "options": [
       "Click the Call button inside the CRM",
       "Dial the number on my mobile keypad",
       "Send a WhatsApp voice note"
      ],
      "answer": 0,
      "explain": "For CRM leads, always click to call from the CRM. It rings on a recorded Exotel line and is logged on the lead."
     }
    },
    {
     "id": "verify",
     "title": "First time only: verify your phone",
     "intro": "Before you log in for the very first time, Exotel must recognise your phone.",
     "steps": [
      "Take the phone whose number is registered against your name.",
      "From that phone, call <b>{{EXOTEL_VERIFY_NUMBER}}</b>.",
      "This is done only once. After that you never need to do it again."
     ],
     "remember": "Use the same phone number that GEMS corporate office registered for you.",
     "check": {
      "type": "single",
      "q": "Which phone do you use for the first-time verification call?",
      "options": [
       "The phone number registered against my name",
       "Any phone in the office",
       "My colleague's phone"
      ],
      "answer": 0,
      "explain": "Call 080 4863 6969 from the number registered against your name, so Exotel can link it to you."
     }
    },
    {
     "id": "login",
     "title": "Log in to Exotel",
     "intro": "Open the Exotel website and sign in with your GEMS email ID.",
     "image": {
      "src": "assets/img/exotel-login.jpg",
      "alt": "Exotel login page",
      "caption": "The Exotel login page. Your GEMS email goes in the first box."
     },
     "steps": [
      "Open <b>my.in.exotel.com</b> in Chrome.",
      "Type your <b>GEMS email ID</b>.",
      "First time? Click <b>Forgot password</b> and set a new password using your GEMS email.",
      "Go back to the login page and sign in with your GEMS email and new password."
     ],
     "remember": "Your login is your GEMS email ID, not your personal email.",
     "check": {
      "type": "single",
      "q": "It is your first time on Exotel and you don't have a password. What do you do?",
      "options": [
       "Click Forgot password and reset it using my GEMS email",
       "Use a colleague's login",
       "Skip Exotel and call from my phone"
      ],
      "answer": 0,
      "explain": "First-time users reset their password with Forgot password, using their own GEMS email ID. Never share logins."
     }
    },
    {
     "id": "setup",
     "title": "One-time setup: choose YOUR number",
     "intro": "Before your first call, tell Exotel which GEMS line is yours. This is very important.",
     "image": {
      "src": "assets/img/exotel-advanced.jpg",
      "alt": "Exotel Advanced settings showing Through and From",
      "caption": "Click CALL, then Advanced. Fill in Through and From."
     },
     "steps": [
      "Click <b>CALL</b> at the top left.",
      "Click <b>Advanced +</b> on the right of the call box.",
      "In <b>Through</b>, search <b>gems outbound</b> followed by <b>your name</b> and pick it.",
      "In <b>From</b>, select <b>your own Exotel number</b>. This number is given to you by the GEMS corporate office (Dr Jay Vora's team)."
     ],
     "warn": "Never pick another person's name or number. Your calls would be recorded against them. If your name is missing, contact the GEMS corporate office before calling.",
     "check": {
      "type": "hotspot",
      "q": "Tap the place you click to open the Through and From settings.",
      "img": "assets/img/exotel-make-call.jpg",
      "box": [
       80,
       76,
       97,
       94
      ],
      "explain": "Click Advanced + in the call box. Then choose Through (gems outbound + your name) and From (your own number)."
     }
    },
    {
     "id": "call",
     "title": "Make a call",
     "intro": "Calling from the Exotel portal takes four steps.",
     "image": {
      "src": "assets/img/exotel-make-call.jpg",
      "alt": "Exotel Make a call box",
      "caption": "Type or paste the number, then click CALL."
     },
     "steps": [
      "Click <b>CALL</b> at the top left of the dashboard.",
      "Copy the parent's phone number.",
      "Paste or type it in the <b>Type a number</b> box.",
      "Click <b>CALL</b> or press <b>Enter</b>.",
      "<b>Your own phone rings first.</b> Answer it.",
      "Exotel now connects you to the parent. Talk as normal."
     ],
     "remember": "Your phone rings first. The parent is called only after you pick up.",
     "check": {
      "type": "order",
      "q": "Put the calling steps in the right order.",
      "items": [
       "Click CALL at the top left",
       "Type or paste the parent's number",
       "Click CALL or press Enter",
       "Answer when your own phone rings",
       "Talk to the parent"
      ],
      "explain": "Open the call box, enter the number, press CALL, answer your own phone, and Exotel connects you."
     }
    },
    {
     "id": "after",
     "title": "After the call",
     "intro": "Exotel saves every call for you. Nothing to do by hand.",
     "steps": [
      "When the call ends, the time and duration are saved on Exotel.",
      "The call recording is saved. You can listen to it again.",
      "Managers use recordings for quality checks and coaching."
     ],
     "remember": "For a CRM lead, the call shows on the enquiry by itself. Open it, press edit, and set the outcome and Hot / Warm / Cold.",
     "check": {
      "type": "single",
      "q": "What does Exotel save after each call?",
      "options": [
       "Time, duration and the call recording",
       "Nothing, I must write it down",
       "Only the parent's name"
      ],
      "answer": 0,
      "explain": "Exotel automatically saves call details and the recording."
     }
    }
   ],
   "bank": [
    {
     "type": "single",
     "q": "Which calls must go on a recorded GEMS (Exotel) line?",
     "options": [
      "All official admission calls",
      "Only calls longer than 5 minutes",
      "Only calls to new leads"
     ],
     "answer": 0,
     "explain": "Every official call goes on a recorded line."
    },
    {
     "type": "single",
     "q": "You need to call a parent who is NOT in the CRM (for example a vendor or an old parent). Where do you call from?",
     "options": [
      "The Exotel portal",
      "My personal phone keypad",
      "The CRM Call button"
     ],
     "answer": 0,
     "explain": "Non-CRM official calls are made from the Exotel portal so they are still recorded."
    },
    {
     "type": "single",
     "q": "What is the Exotel website?",
     "options": [
      "my.in.exotel.com",
      "exotel.gemsedu.in",
      "gemseducation.m.frappe.cloud"
     ],
     "answer": 0,
     "explain": "Log in at my.in.exotel.com."
    },
    {
     "type": "single",
     "q": "Which email ID do you use to log in to Exotel?",
     "options": [
      "My GEMS email ID",
      "My personal Gmail",
      "The school's general email"
     ],
     "answer": 0,
     "explain": "Always your own GEMS email."
    },
    {
     "type": "single",
     "q": "Before your very first login, which number do you call for verification?",
     "options": [
      "080 4863 6969",
      "The parent's number",
      "The school reception"
     ],
     "answer": 0,
     "explain": "Call 080 4863 6969 from your registered phone, once."
    },
    {
     "type": "single",
     "q": "In the one-time setup, what do you search for in the Through box?",
     "options": [
      "gems outbound + my name",
      "The parent's name",
      "Any name in the list"
     ],
     "answer": 0,
     "explain": "Search gems outbound followed by your own name."
    },
    {
     "type": "single",
     "q": "Who gives you your own Exotel number to select in From?",
     "options": [
      "GEMS corporate office (Dr Jay Vora's team)",
      "Exotel customer care",
      "I choose any free number"
     ],
     "answer": 0,
     "explain": "Your number comes from the GEMS corporate office."
    },
    {
     "type": "single",
     "q": "Your name does not appear when you search gems outbound. What should you do?",
     "options": [
      "Contact the GEMS corporate office before calling",
      "Pick a colleague's name for now",
      "Call from my personal phone"
     ],
     "answer": 0,
     "explain": "Never use someone else's line. Ask the corporate office to set you up."
    },
    {
     "type": "single",
     "q": "You click CALL in Exotel. Whose phone rings first?",
     "options": [
      "My own phone",
      "The parent's phone",
      "The school landline"
     ],
     "answer": 0,
     "explain": "Exotel rings you first, then connects the parent."
    },
    {
     "type": "multi",
     "q": "Select ALL the things Exotel saves after a call.",
     "options": [
      "Call time",
      "Call duration",
      "Call recording",
      "The parent's fee details"
     ],
     "answer": [
      0,
      1,
      2
     ],
     "explain": "Time, duration and recording are saved. Fees live in the CRM."
    },
    {
     "type": "single",
     "q": "How often do you do the Through / From setup?",
     "options": [
      "Once, before the first call",
      "Before every call",
      "Every Monday"
     ],
     "answer": 0,
     "explain": "It is a one-time setup, but it must be done correctly."
    },
    {
     "type": "order",
     "q": "Put the first-day steps in order.",
     "items": [
      "Call 080 4863 6969 from my registered phone",
      "Log in at my.in.exotel.com with my GEMS email",
      "Click CALL, then Advanced",
      "Pick gems outbound + my name, and my own number",
      "Make my first call"
     ],
     "explain": "Verify, log in, set up once, then call."
    },
    {
     "type": "hotspot",
     "q": "Tap the box where you type the parent's number.",
     "img": "assets/img/exotel-make-call.jpg",
     "box": [
      36,
      58,
      65,
      74
     ],
     "explain": "Type or paste the number in the Type a number / name box."
    },
    {
     "type": "single",
     "q": "Why must you never dial a parent from your phone's keypad?",
     "options": [
      "The call is not recorded or logged",
      "It costs more",
      "Parents cannot hear well"
     ],
     "answer": 0,
     "explain": "Keypad calls are not recorded, so there is no record of the conversation."
    }
   ]
  },
  {
   "id": "crm-basics",
   "title": "Your CRM home",
   "minutes": 8,
   "summary": "Where enquiries come from, your enquiry list, and what is inside an enquiry.",
   "lessons": [
    {
     "id": "open",
     "title": "Open the CRM",
     "video": "v-crm-basics-open",
     "intro": "The CRM is where every family's story is kept, from first call to enrolment.",
     "steps": [
      "Open <b>gemseducation.m.frappe.cloud/crm</b> in Chrome.",
      "Log in with your <b>GEMS email ID</b>.",
      "Left side: <b>Enquiries</b> (families not applying yet), <b>Applications</b>, <b>Tasks</b>, <b>Call Logs</b> and the <b>Public Views</b>.",
      "Keep it open all day while you work."
     ],
     "remember": "Golden rule: if it is not in the CRM, it did not happen.",
     "check": {
      "type": "single",
      "q": "A parent tells you something important on the phone. Where must it be written?",
      "options": [
       "In the CRM, on that enquiry",
       "In my notebook",
       "In a WhatsApp group"
      ],
      "answer": 0,
      "explain": "If it is not in the CRM, it did not happen."
     }
    },
    {
     "id": "arrive",
     "title": "How enquiries arrive",
     "video": "v-crm-basics-arrive",
     "extra": "stages",
     "intro": "You do not type in most enquiries. They arrive by themselves.",
     "steps": [
      "Website, <b>Meta and Google ads</b>, QR codes, walk-in and event forms all land in <b>Enquiries</b>, with source, campus and grade.",
      "Each one is <b>shared out automatically</b> to a counsellor: the central team at most campuses, the school counsellors directly at some.",
      "It starts as <b>New</b>, and shows in <b>Fresh leads</b> and <b>Leads not called</b>.",
      "It stays an <b>enquiry</b> until <b>Start Application</b>. Then it becomes an <b>application</b>."
     ],
     "remember": "New in your list = nobody has spoken to the family yet. Call quickly.",
     "check": {
      "type": "single",
      "q": "A Facebook enquiry has just come in. What is its status?",
      "options": [
       "New",
       "Contacted",
       "Visit Done"
      ],
      "answer": 0,
      "explain": "Every enquiry arrives as New."
     }
    },
    {
     "id": "list",
     "title": "Your enquiry list",
     "video": "c-list-views",
     "intro": "Watch: the list of families given to you, and your work lists on the left.",
     "steps": [
      "Click <b>Enquiries</b> to see the families assigned to you, newest first.",
      "The <b>Public Views</b> on the left are your work lists: Fresh leads, Leads not called, Today's followup and more.",
      "Start each day at the top of the Public Views and work down."
     ],
     "check": {
      "type": "single",
      "q": "Which list shows families nobody has called yet?",
      "options": [
       "Leads not called",
       "Visit Completed",
       "Hot & Warm Leads"
      ],
      "answer": 0,
      "explain": "Leads not called is your first list each morning."
     }
    },
    {
     "id": "inside",
     "title": "Inside an enquiry",
     "video": "c-inside-enquiry",
     "image": {
      "src": "assets/img/crm-lead-2026.jpg",
      "caption": "One enquiry in the CRM (test family)"
     },
     "intro": "Watch: what you see when you open one family.",
     "steps": [
      "The record is named after the <b>child</b>. The <b>parent</b> is who you call.",
      "Tabs: <b>Activity, Emails, Comments, Data, Calls, Tasks, Notes, Attachments, WhatsApp</b>.",
      "Top right: <b>Book a visit</b>, the <b>status</b> button and <b>Start Application</b>.",
      "Right side: phone and email buttons, then campus, source, counsellor and the child's details."
     ],
     "check": {
      "type": "hotspot",
      "q": "Tap the button that shows and changes the enquiry's status.",
      "img": "assets/img/crm-lead-2026.jpg",
      "box": [
       82,
       0,
       90,
       5
      ],
      "explain": "The status button (here: New) is at the top right, next to Start Application."
     }
    }
   ],
   "bank": [
    {
     "type": "single",
     "q": "What is the CRM web address?",
     "options": [
      "gemseducation.m.frappe.cloud/crm",
      "my.in.exotel.com",
      "gemsedu.in/crm"
     ],
     "answer": 0,
     "explain": "The CRM is at gemseducation.m.frappe.cloud/crm."
    },
    {
     "type": "single",
     "q": "What is the golden rule of the CRM?",
     "options": [
      "If it is not in the CRM, it did not happen",
      "Only enter hot leads",
      "Update the CRM once a week"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "Enquiries from Google, Meta and the website come into the CRM...",
     "options": [
      "By themselves, as New, already given to a counsellor",
      "Only when I type them in",
      "As Contacted"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "When does an enquiry become an application?",
     "options": [
      "When I press Start Application",
      "When I call the parent",
      "When the parent opens my email"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "The enquiry record is named after...",
     "options": [
      "The child",
      "The parent",
      "The counsellor"
     ],
     "answer": 0,
     "explain": "It is named after the child. You call the parent."
    },
    {
     "type": "hotspot",
     "q": "Tap the Data tab.",
     "img": "assets/img/crm-lead-2026.jpg",
     "box": [
      40.5,
      5,
      45.5,
      9.5
     ],
     "explain": "Data is one of the tabs across the top."
    },
    {
     "type": "hotspot",
     "q": "Tap the button you press to call the parent.",
     "img": "assets/img/crm-lead-2026.jpg",
     "box": [
      81,
      15,
      84.3,
      20
     ],
     "explain": "The phone button under the child's name calls through Exotel."
    },
    {
     "type": "hotspot",
     "q": "Tap the button that turns this enquiry into an application.",
     "img": "assets/img/crm-lead-2026.jpg",
     "box": [
      89.5,
      0,
      99.5,
      5
     ],
     "explain": "Start Application is the dark button at the top right."
    },
    {
     "type": "order",
     "q": "Put the enquiry stages in order.",
     "items": [
      "New",
      "Contacted",
      "Visit Scheduled",
      "Visit Done"
     ],
     "explain": "New → Contacted → Visit Scheduled → Visit Done."
    }
   ]
  },
  {
   "id": "find",
   "title": "Finding your leads: views and filters",
   "summary": "Quick views, quick filters, the Filter button, sorting and search.",
   "minutes": 10,
   "lessons": [
    {
     "id": "views",
     "title": "Public Views: your work lists",
     "video": "v-views",
     "intro": "Watch: on the left, under Public Views, are lists made for your day.",
     "steps": [
      "<b>Fresh leads</b> and <b>Leads not called</b>: new families waiting for a first call.",
      "<b>DNP Leads</b>: last call was not picked up. Try again at another time.",
      "<b>Today's followup</b>: tasks due today. <b>Missed Follow-up</b>: tasks whose time has passed.",
      "<b>Visits today</b>, <b>Visit Scheduled</b>, <b>Visit Completed</b>, <b>Visit No show</b>: keep visits on track.",
      "<b>Hot &amp; Warm Leads</b>, <b>Application Submitted</b>, <b>Calls done today</b>."
     ],
     "remember": "Morning order: Fresh leads → Leads not called → Today's followup → Missed Follow-up → DNP Leads.",
     "check": {
      "type": "single",
      "q": "Your last call to a parent was not picked up. Which list shows this family?",
      "options": [
       "DNP Leads",
       "Visit Completed",
       "Fresh leads"
      ],
      "answer": 0,
      "explain": "DNP = Did Not Pick up."
     }
    },
    {
     "id": "quick-filters",
     "title": "Quick filters at the top",
     "intro": "Above the list are small boxes. Pick a value to narrow the list at once.",
     "steps": [
      "<b>Status:</b> for example only <b>New</b>, or only <b>Visit Scheduled</b>.",
      "<b>Intent:</b> Hot, Warm or Cold.",
      "<b>Campus</b> and <b>Grade applied</b>.",
      "<b>Calls made:</b> how many calls are already logged.",
      "Clear a box to remove that filter."
     ],
     "check": {
      "type": "single",
      "q": "You want only your Hot leads. What do you do?",
      "options": [
       "Pick Hot in the Intent quick filter",
       "Scroll and look for them",
       "Ask your manager"
      ],
      "answer": 0,
      "explain": "The Intent box at the top filters the list."
     }
    },
    {
     "id": "filter-button",
     "title": "The Filter button, Sort and Columns",
     "intro": "For anything the quick boxes can't do.",
     "steps": [
      "Click <b>Filter</b> → <b>+ Add filter</b> → choose a field (for example Source = Meta) → choose the value.",
      "Click <b>Sort</b> (or Created On) to change the order, for example newest first.",
      "Click <b>Columns</b> to show or hide columns.",
      "Click the <b>✕</b> next to Filter to clear all filters.",
      "Use <b>Search</b> (top left) to find a family by name or phone number."
     ],
     "warn": "If the list looks empty or short, a filter is probably still on. Clear it first.",
     "check": {
      "type": "single",
      "q": "Your list suddenly shows only 3 leads. What is the most likely reason?",
      "options": [
       "A filter is still switched on",
       "Leads were deleted",
       "The CRM is broken"
      ],
      "answer": 0,
      "explain": "Check and clear filters first."
     }
    }
   ],
   "bank": [
    {
     "type": "single",
     "q": "Which view shows your New leads with no call yet?",
     "options": [
      "Leads not called",
      "Visit Completed",
      "Hot & Warm Leads"
     ],
     "answer": 0,
     "explain": "Leads not called."
    },
    {
     "type": "single",
     "q": "Which view shows your tasks due today?",
     "options": [
      "Today's followup",
      "Fresh leads",
      "Visit Scheduled"
     ],
     "answer": 0,
     "explain": "Today's followup lists tasks due today."
    },
    {
     "type": "single",
     "q": "A family booked a visit for yesterday and did not come. Which view?",
     "options": [
      "Visit No show",
      "Visit Completed",
      "Fresh leads"
     ],
     "answer": 0,
     "explain": "Visit No show: the visit date passed, still Visit Scheduled."
    },
    {
     "type": "single",
     "q": "How do you find a family when the parent calls you and gives their number?",
     "options": [
      "Search box, type the number",
      "Scroll the whole list",
      "Create a new lead"
     ],
     "answer": 0,
     "explain": "Search by number or name. Never create a duplicate."
    },
    {
     "type": "single",
     "q": "Where do you pick Hot, Warm or Cold to filter the list?",
     "options": [
      "The Intent quick filter",
      "The Columns button",
      "The status button"
     ],
     "answer": 0,
     "explain": "Intent quick filter at the top."
    },
    {
     "type": "single",
     "q": "How do you remove all filters?",
     "options": [
      "Click the ✕ next to Filter",
      "Log out",
      "Refresh the page 5 times"
     ],
     "answer": 0,
     "explain": "The ✕ clears the filters."
    },
    {
     "type": "single",
     "q": "You want to see only leads from Meta. What do you use?",
     "options": [
      "Filter → Add filter → Source = Meta",
      "Sort",
      "Columns"
     ],
     "answer": 0,
     "explain": "The Filter button can filter any field."
    },
    {
     "type": "single",
     "q": "A follow-up task was due yesterday and is still open. Which list shows it?",
     "options": [
      "Missed Follow-up",
      "Today's followup",
      "Fresh leads"
     ],
     "answer": 0,
     "explain": "Missed Follow-up lists tasks whose time has passed."
    },
    {
     "type": "order",
     "q": "Put the morning routine in order.",
     "items": [
      "Fresh leads",
      "Leads not called",
      "Today's followup",
      "Missed Follow-up",
      "DNP Leads"
     ],
     "explain": "New families first, then follow-ups, then retries."
    },
    {
     "type": "single",
     "q": "Which list shows every call made today?",
     "options": [
      "Calls done today",
      "DNP Leads",
      "Visits today"
     ],
     "answer": 0,
     "explain": ""
    }
   ]
  },
  {
   "id": "lead-info",
   "title": "Lead details and what each status means",
   "minutes": 10,
   "summary": "Fill the family's details, pick the true call outcome, and know every status.",
   "lessons": [
    {
     "id": "details",
     "title": "Fill the lead information",
     "video": "c-inside-enquiry",
     "intro": "Watch: the details on the right. Fill them during or right after the first call.",
     "steps": [
      "<b>Grade applied for</b> and the child's <b>date of birth</b> (it decides the right grade).",
      "<b>Curriculum</b> and <b>academic year</b> (2027-28 or 2028-29).",
      "Fix the parent's name, email or number if the parent corrects you.",
      "Siblings: <b>one enquiry per child</b>. Tick <b>Sibling already</b> on each one."
     ],
     "remember": "Grade, curriculum and year decide which fees load later. Get them right now.",
     "check": {
      "type": "multi",
      "q": "Which details should you fill after the first call? Select all.",
      "options": [
       "Grade applied for",
       "Child's date of birth",
       "Academic year",
       "Curriculum",
       "The parent's salary"
      ],
      "answer": [
       0,
       1,
       2,
       3
      ],
      "explain": "Grade, date of birth, year and curriculum. Never ask for things we don't need."
     }
    },
    {
     "id": "outcomes",
     "title": "Call outcomes: pick the true one",
     "video": "c-outcome-intent",
     "image": {
      "src": "assets/img/crm-call-edit-2026.jpg",
      "caption": "Edit Call Log: Outcome and Intent"
     },
     "intro": "After every call, open the call log on the enquiry, press edit, and pick what really happened.",
     "steps": [
      "<b>Spoke to parent</b>: a real conversation.",
      "<b>Asked for follow-up</b> or <b>Call back later</b>: add a task for the time they gave.",
      "<b>Did not pick up</b>: no answer. The family shows in <b>DNP Leads</b>.",
      "<b>Wrong number</b>: the number is not this family. Usually ends as Junk.",
      "The outcome does <b>not</b> change the status. You move New → Contacted yourself."
     ],
     "warn": "Never pick \"Spoke to parent\" if you didn't. Reports and follow-up lists depend on it.",
     "check": {
      "type": "single",
      "q": "The phone rang and nobody answered. Which outcome?",
      "options": [
       "Did not pick up",
       "Spoke to parent",
       "Asked for follow-up"
      ],
      "answer": 0,
      "explain": "No answer = Did not pick up."
     }
    },
    {
     "id": "enquiry-status",
     "title": "Enquiry statuses",
     "video": "v-lead-info-enquiry-status",
     "extra": "stages",
     "intro": "An enquiry is always in one of these.",
     "steps": [
      "<b>New</b>: nobody has spoken to the family yet.",
      "<b>Contacted</b>: you had a real conversation (you set it by hand).",
      "<b>Visit Scheduled</b>: a visit is booked. Booking it hands the family to the school.",
      "<b>Visit Done</b>: the family came.",
      "<b>Junk</b>: not a real enquiry. <b>Lost</b>: a real family who will not join (reason needed)."
     ],
     "check": {
      "type": "single",
      "q": "You spoke to the parent and booked a visit for Saturday. Status?",
      "options": [
       "Visit Scheduled",
       "Visit Done",
       "New"
      ],
      "answer": 0,
      "explain": "Booked = Visit Scheduled. It becomes Visit Done after they come."
     }
    },
    {
     "id": "application-status",
     "title": "Application statuses",
     "video": "v-lead-info-application-status",
     "extra": "appstages",
     "intro": "After Start Application, the family moves through these, one at a time.",
     "steps": [
      "<b>Application Submitted</b>: application started.",
      "<b>Application Fee Paid</b>: record amount, date, receipt number.",
      "<b>Documents Submitted</b>: the family's documents are in.",
      "<b>Admission Letter Released</b>: the letter is saved with the application.",
      "<b>Blocking Fee Paid</b>: seat held. <b>Enrolled</b>: seat confirmed.",
      "Other ends: <b>Waitlisted</b>, <b>Rejected</b>, <b>Withdrawn</b>."
     ],
     "check": {
      "type": "single",
      "q": "The family paid to hold the seat after getting the admission letter. Status?",
      "options": [
       "Blocking Fee Paid",
       "Application Fee Paid",
       "Enrolled"
      ],
      "answer": 0,
      "explain": "Holding the seat = Blocking Fee Paid."
     }
    }
   ],
   "bank": [
    {
     "type": "single",
     "q": "You spoke to the parent for 5 minutes. Which outcome?",
     "options": [
      "Spoke to parent",
      "Call back later",
      "Did not pick up"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "You set the outcome Spoke to parent on a New enquiry. What happens to the status?",
     "options": [
      "Nothing. I change New → Contacted myself",
      "It becomes Contacted by itself",
      "It becomes Lost"
     ],
     "answer": 0,
     "explain": "The outcome is saved on the call. The status is yours to change."
    },
    {
     "type": "single",
     "q": "The parent says \"call me after 6 pm\". Which outcome?",
     "options": [
      "Call back later (and add a task)",
      "Spoke to parent",
      "Wrong number"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "Which academic years can you pick?",
     "options": [
      "2027-28 or 2028-29",
      "Any year",
      "Only 2026-27"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "Why fill the child's date of birth?",
     "options": [
      "It decides the right grade",
      "It is not needed",
      "For birthday wishes only"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "Two brothers are applying. How many enquiries?",
     "options": [
      "Two, one per child, with Sibling ticked on both",
      "One for the family",
      "One, with both names"
     ],
     "answer": 0,
     "explain": "One enquiry per child. Tick the sibling box on each."
    },
    {
     "type": "order",
     "q": "Put the enquiry statuses in order.",
     "items": [
      "New",
      "Contacted",
      "Visit Scheduled",
      "Visit Done"
     ],
     "explain": ""
    },
    {
     "type": "order",
     "q": "Put the application statuses in order.",
     "items": [
      "Application Submitted",
      "Application Fee Paid",
      "Documents Submitted",
      "Admission Letter Released",
      "Blocking Fee Paid",
      "Enrolled"
     ],
     "explain": "This is the order every application follows."
    },
    {
     "type": "single",
     "q": "The caller wanted a teaching job. Status?",
     "options": [
      "Junk",
      "Lost",
      "Contacted"
     ],
     "answer": 0,
     "explain": "Not an admission enquiry = Junk."
    },
    {
     "type": "single",
     "q": "A real family chose another school. Status?",
     "options": [
      "Lost",
      "Junk",
      "Visit Done"
     ],
     "answer": 0,
     "explain": "A real family who won't join = Lost."
    },
    {
     "type": "hotspot",
     "q": "Tap where you pick the call outcome.",
     "img": "assets/img/crm-call-edit-2026.jpg",
     "box": [
      51,
      20,
      96,
      38
     ],
     "explain": "Outcome is on the Edit Call Log box."
    }
   ]
  },
  {
   "id": "walk-in",
   "title": "Walk-in leads",
   "summary": "A parent walks into the school. Create the lead with your campus walk-in form.",
   "minutes": 8,
   "lessons": [
    {
     "id": "when",
     "title": "When a parent walks in",
     "intro": "Every family who walks in must be in the CRM. Use your campus walk-in form.",
     "extra": "walkins",
     "steps": [
      "Each campus has its <b>own</b> walk-in form link. Find yours below.",
      "Keep it bookmarked on the reception tablet or your computer.",
      "Never use paper or Excel for walk-ins. Use the form, then it is in the CRM at once."
     ],
     "warn": "Always use the form for YOUR campus. A wrong campus sends the family to the wrong school team.",
     "check": {
      "type": "single",
      "q": "A parent walks in at GMS Vikhroli. Which form do you use?",
      "options": [
       "The GMS Vikhroli walk-in form",
       "Any campus's walk-in form",
       "A paper register"
      ],
      "answer": 0,
      "explain": "Use your own campus's walk-in form so the lead lands with the right team."
     }
    },
    {
     "id": "fill",
     "title": "Fill the walk-in form",
     "intro": "The form has three short parts. Fields with a red * must be filled.",
     "image": {
      "src": "assets/img/walkin-form.jpg",
      "alt": "Walk-in form",
      "caption": "The walk-in form for GMA Kochi. Every campus form looks the same."
     },
     "steps": [
      "<b>The child:</b> child's name*, grade applying for*, academic year, present school.",
      "<b>Parent or guardian:</b> parent's first name*, mobile number*, last name, email.",
      "<b>How you heard about us:</b> write what the parent says.",
      "<b>Attended by:</b> choose <b>your name</b>.",
      "Click <b>Submit enquiry</b>. The lead is now in the CRM."
     ],
     "remember": "Check the mobile number twice with the parent. A wrong number makes the lead useless.",
     "check": {
      "type": "multi",
      "q": "Which fields MUST be filled (red *)? Select all.",
      "options": [
       "Child's name",
       "Grade applying for",
       "Parent's first name",
       "Mobile number",
       "Present school"
      ],
      "answer": [
       0,
       1,
       2,
       3
      ],
      "explain": "Child's name, grade, parent's first name and mobile are required."
     }
    },
    {
     "id": "next",
     "title": "After you submit",
     "intro": "The walk-in is now a normal lead. Work it like any other.",
     "steps": [
      "Open the new enquiry in the CRM.",
      "Add a <b>note</b> of what you discussed (Notes tab) and set the <b>intent</b> (Hot, Warm or Cold).",
      "If you showed the school, set the status to <b>Visit Done</b>. If not, <b>Book a visit</b>."
     ],
     "check": {
      "type": "single",
      "q": "After submitting the walk-in form, what should you add on the lead?",
      "options": [
       "A note and the intent",
       "Nothing more",
       "A new walk-in form again"
      ],
      "answer": 0,
      "explain": "Add a note and the intent so the next person knows the family."
     }
    }
   ],
   "bank": [
    {
     "type": "single",
     "q": "A parent walks in without any earlier enquiry. What do you do first?",
     "options": [
      "Fill my campus walk-in form",
      "Write it in a register",
      "Ask them to fill the website form at home"
     ],
     "answer": 0,
     "explain": "Use the campus walk-in form at once."
    },
    {
     "type": "single",
     "q": "Why does each campus have its own walk-in form?",
     "options": [
      "So the lead goes to the right school and team",
      "To make it look nice",
      "There is no reason"
     ],
     "answer": 0,
     "explain": "The form decides the campus on the lead."
    },
    {
     "type": "multi",
     "q": "Select ALL required fields on the walk-in form.",
     "options": [
      "Child's name",
      "Mobile number",
      "Parent's first name",
      "Grade applying for",
      "Email"
     ],
     "answer": [
      0,
      1,
      2,
      3
     ],
     "explain": "Email is helpful but not required."
    },
    {
     "type": "single",
     "q": "In 'Attended by', whose name do you choose?",
     "options": [
      "My own name",
      "The principal",
      "Leave it empty"
     ],
     "answer": 0,
     "explain": "Pick yourself so the CRM knows who met the family."
    },
    {
     "type": "single",
     "q": "Which button sends the walk-in into the CRM?",
     "options": [
      "Submit enquiry",
      "Save draft",
      "Print"
     ],
     "answer": 0,
     "explain": "Submit enquiry creates the lead."
    },
    {
     "type": "single",
     "q": "Where should the walk-in form be kept?",
     "options": [
      "Bookmarked on the reception tablet or computer",
      "Printed on paper",
      "On a sticky note"
     ],
     "answer": 0,
     "explain": "Keep the link ready so every walk-in goes in straight away."
    },
    {
     "type": "single",
     "q": "After a walk-in is created, which two things do you add on the lead?",
     "options": [
      "A note and the intent",
      "A discount and a reason",
      "An admission letter"
     ],
     "answer": 0,
     "explain": "Note the conversation and set Hot, Warm or Cold."
    },
    {
     "type": "single",
     "q": "Why check the mobile number twice?",
     "options": [
      "A wrong number makes the lead useless",
      "It is a legal rule",
      "To fill time"
     ],
     "answer": 0,
     "explain": "We cannot follow up without the right number."
    }
   ]
  },
  {
   "id": "calling",
   "title": "Calling and updating the call log",
   "minutes": 14,
   "summary": "Call from the CRM, update the call log Exotel adds by itself (outcome + Hot / Warm / Cold), move New → Contacted only after a real talk, set a task, send an email.",
   "lessons": [
    {
     "id": "call",
     "title": "Call from the enquiry",
     "video": "c-call",
     "intro": "Watch: one click calls the parent through Exotel. It is timed and recorded.",
     "steps": [
      "Open the enquiry. Press the <b>phone</b> button on the right.",
      "Your own phone rings first. <b>Pick up</b>. Exotel then calls the parent.",
      "When the call ends, the call log <b>appears on the enquiry by itself</b>, as an Outbound Call. You don't create it."
     ],
     "remember": "Never dial the number yourself. Only calls from the CRM are recorded and logged on the enquiry.",
     "check": {
      "type": "hotspot",
      "q": "Tap the button to call this parent.",
      "img": "assets/img/crm-lead-2026.jpg",
      "box": [
       81,
       15,
       84.3,
       20
      ],
      "explain": "The phone button under the child's name."
     }
    },
    {
     "id": "log",
     "title": "Update the call log: outcome",
     "video": "c-call-log",
     "image": {
      "src": "assets/img/crm-call-edit-2026.jpg",
      "caption": "Edit Call Log"
     },
     "intro": "Watch: after every call, open the Exotel call log and say what happened.",
     "steps": [
      "Click the <b>Outbound Call</b> on the enquiry's timeline.",
      "Press the <b>edit</b> (pencil) button.",
      "<b>Outcome</b>: what the call achieved, for example Spoke to parent or Did not pick up.",
      "Then set the intent (next step) and press <b>Update</b>."
     ],
     "warn": "Don't use New → Log a Call. Exotel already logged the call: just edit it.",
     "check": {
      "type": "order",
      "q": "Put the after-call steps in order.",
      "items": [
       "Click the Outbound Call on the enquiry",
       "Press edit",
       "Pick the Outcome",
       "Pick Hot, Warm or Cold",
       "Press Update"
      ],
      "explain": "Open the call, edit, outcome, intent, update."
     }
    },
    {
     "id": "intent",
     "title": "Set the intent: Hot, Warm or Cold",
     "video": "c-outcome-intent",
     "image": {
      "src": "assets/img/crm-call-edit-2026.jpg",
      "caption": "Intent is on the same Edit Call Log box"
     },
     "intro": "On the same Edit Call Log box, set how keen the family is. This is very important.",
     "steps": [
      "<b>Hot</b>: keen and ready. Wants to visit or apply soon.",
      "<b>Warm</b>: interested but still deciding. Needs a follow-up.",
      "<b>Cold</b>: low interest, or looking for a much later date.",
      "Press <b>Update</b>. Hot and Warm families show in <b>Hot &amp; Warm Leads</b>."
     ],
     "warn": "Every conversation ends with an intent. Reports and follow-up lists depend on it.",
     "check": {
      "type": "hotspot",
      "q": "Tap where you set Hot, Warm or Cold.",
      "img": "assets/img/crm-call-edit-2026.jpg",
      "box": [
       51,
       54,
       96,
       72
      ],
      "explain": "Intent is on the Edit Call Log box, under Outcome."
     }
    },
    {
     "id": "status",
     "title": "New → Contacted (only after a real talk)",
     "video": "c-contacted",
     "image": {
      "src": "assets/img/crm-status-menu-2026.jpg",
      "caption": "The status menu"
     },
     "intro": "The call log does not change the status. You change it by hand, only when you really spoke to the parent.",
     "steps": [
      "<b>You spoke to the parent</b> → status button → <b>Contacted</b>.",
      "<b>No answer, busy, switched off</b> → status <b>stays New</b>. Set a follow-up task.",
      "The status button is at the top right of the enquiry."
     ],
     "warn": "Never mark Contacted just because you dialled. Contacted means you actually talked.",
     "check": {
      "type": "single",
      "q": "You called twice. The parent did not pick up. What is the status?",
      "options": [
       "It stays New",
       "Contacted",
       "Lost"
      ],
      "answer": 0,
      "explain": "No conversation, no change. It stays New, and you set a follow-up."
     }
    },
    {
     "id": "task",
     "title": "Set a follow-up task",
     "video": "c-task",
     "intro": "Watch: if the parent asks for a call back, set a task so it reaches you on time.",
     "steps": [
      "On the enquiry, press <b>New</b> → <b>Task</b>.",
      "Give it a clear <b>title</b>, a short <b>note</b>, a <b>priority</b> and the <b>due date and time</b>.",
      "It sits on the <b>Tasks</b> tab and shows in <b>Today's followup</b> on the day.",
      "Missed it? It moves to <b>Missed Follow-up</b>. Clear that list every day."
     ],
     "check": {
      "type": "single",
      "q": "The parent asks you to call back on the 15th at 6 pm. What do you create?",
      "options": [
       "A task due on the 15th at 6 pm",
       "A comment",
       "A new enquiry"
      ],
      "answer": 0,
      "explain": "A task with a date and time reminds you on the day."
     }
    },
    {
     "id": "email",
     "title": "Send an email from the CRM",
     "video": "v-email",
     "intro": "Watch: write to the family from inside the CRM, with a school template.",
     "steps": [
      "Open the <b>Emails</b> tab and press <b>Reply</b> (or the email button on the right).",
      "The parent's address is already filled in. Check it.",
      "Press the <b>template</b> button and pick a school template (T01 to T06). The campus and names fill in by themselves.",
      "Read it once, then press <b>Send</b>. A copy stays on the enquiry."
     ],
     "remember": "Use templates, not your own wording. Words like \"Hurry!! Limited seats!!\" send emails to spam.",
     "check": {
      "type": "single",
      "q": "Why use the school email templates?",
      "options": [
       "Correct wording, and names fill in by themselves",
       "They are longer",
       "They are not saved"
      ],
      "answer": 0,
      "explain": "Templates keep wording right and stay out of spam."
     }
    }
   ],
   "bank": [
    {
     "type": "single",
     "q": "A call ended. How does it get onto the enquiry?",
     "options": [
      "Exotel logs it there by itself",
      "I press New → Log a Call",
      "I email Dr Jay"
     ],
     "answer": 0,
     "explain": "The call log appears by itself. You edit it."
    },
    {
     "type": "single",
     "q": "Where do you set the outcome and the intent after a call?",
     "options": [
      "Edit the Exotel call log on the enquiry",
      "In the Exotel portal",
      "In a comment"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "You spoke to the mother for 5 minutes about Grade 3. What is the status now?",
     "options": [
      "Contacted, after I change it by hand",
      "Contacted by itself",
      "Still New, always"
     ],
     "answer": 0,
     "explain": "A real conversation: you change New → Contacted."
    },
    {
     "type": "single",
     "q": "The phone was switched off. What is the status?",
     "options": [
      "Stays New",
      "Contacted",
      "Junk"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "The parent answered but said \"I'm driving, call me tomorrow\" and hung up. What now?",
     "options": [
      "Keep New and set a task for tomorrow",
      "Mark Contacted",
      "Mark Lost"
     ],
     "answer": 0,
     "explain": "No real conversation about admission yet."
    },
    {
     "type": "single",
     "q": "Parent: \"We are interested, but we are also checking two other schools.\" Intent?",
     "options": [
      "Warm",
      "Hot",
      "Cold"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "Parent: \"Maybe in two years. Not now.\" Intent?",
     "options": [
      "Cold",
      "Hot",
      "Warm"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "Parent: \"Please send the fee and book a visit this week.\" Intent?",
     "options": [
      "Hot",
      "Warm",
      "Cold"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "hotspot",
     "q": "Tap where you set the Intent.",
     "img": "assets/img/crm-call-edit-2026.jpg",
     "box": [
      51,
      54,
      96,
      72
     ],
     "explain": "Intent is on the Edit Call Log box."
    },
    {
     "type": "single",
     "q": "Where do you create a follow-up task?",
     "options": [
      "On the enquiry: New → Task",
      "In Exotel",
      "In my phone's calendar"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "A task's due time has passed and it is still open. Where does it show?",
     "options": [
      "Missed Follow-up",
      "Fresh leads",
      "Nowhere"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "Where does an email go when you send it from the CRM?",
     "options": [
      "To the parent, and a copy stays on the enquiry",
      "Only to my inbox",
      "Nowhere, it is a draft"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "Which wording is SAFE for parent emails?",
     "options": [
      "Thank you for speaking with us today.",
      "HURRY!!! LAST SEATS!!!",
      "Limited offer, act now!!"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "multi",
     "q": "Which of these mean the status stays New? Select all.",
     "options": [
      "No answer",
      "Number busy",
      "Phone switched off",
      "Spoke about fees for 3 minutes"
     ],
     "answer": [
      0,
      1,
      2
     ],
     "explain": "Only a real conversation moves it to Contacted."
    }
   ]
  },
  {
   "id": "whatsapp",
   "title": "WhatsApp from the CRM",
   "summary": "Message parents on WhatsApp from the GEMS admissions number: the 24-hour rule, approved templates, replying, ticks and what to do when a message fails.",
   "minutes": 15,
   "lessons": [
    {
     "id": "why",
     "title": "WhatsApp a parent from the CRM",
     "intro": "Watch: every enquiry has a WhatsApp tab. Messages go from the official GEMS admissions number, not your phone.",
     "steps": [
      "Open the family's enquiry (or application).",
      "Click the <b>WhatsApp</b> tab, next to Attachments.",
      "Your messages are on the <b>right</b>. The parent's replies are on the <b>left</b>.",
      "Every message is <b>saved on the enquiry</b>, so anyone who picks up this family later can see what was said."
     ],
     "warn": "Never use your personal WhatsApp for parents. Use the CRM so the chat is on the GEMS number and saved on the enquiry.",
     "check": {
      "type": "single",
      "q": "You want to WhatsApp a parent about their enquiry. How?",
      "options": [
       "From the WhatsApp tab on their enquiry in the CRM",
       "From my personal WhatsApp",
       "From a colleague's phone"
      ],
      "answer": 0,
      "explain": "The CRM sends from the GEMS admissions number and saves the chat on the enquiry."
     }
    },
    {
     "id": "rule24",
     "title": "The 24-hour rule",
     "intro": "Watch: WhatsApp lets you type your own message only for 24 hours after the parent's last message.",
     "steps": [
      "The parent wrote to you <b>in the last 24 hours</b>? Type your reply in the box at the bottom.",
      "The parent has <b>not written in the last 24 hours</b>, or <b>never wrote at all</b>? A typed message <b>fails</b>. Send an approved <b>template</b> instead.",
      "The 24 hours start again every time the parent sends a message.",
      "So the <b>first message to a new family is always a template</b>."
     ],
     "remember": "Typed message = only inside 24 hours of the parent's last message. Template = any time.",
     "check": {
      "type": "single",
      "q": "A new enquiry came in this morning. The parent has never messaged GEMS on WhatsApp. What can you send?",
      "options": [
       "A template, such as Admissions Enquiry Received",
       "A typed message in my own words",
       "Nothing at all"
      ],
      "answer": 0,
      "explain": "The parent has not written in the last 24 hours, so only a template will reach them."
     }
    },
    {
     "id": "template",
     "title": "Send a template",
     "intro": "Watch: templates are messages already approved by WhatsApp. The CRM fills in the parent's name.",
     "steps": [
      "In the WhatsApp tab, click <b>Send Template</b>.",
      "Type <b>Admissions</b> in the search box.",
      "<b>Read the card first.</b>",
      "Click the card. It is <b>sent to the parent at once</b>, with their name filled in.",
      "The message now shows in the chat."
     ],
     "warn": "Clicking a template card sends it straight away. There is no preview and no undo. Read the card before you click.",
     "check": {
      "type": "single",
      "q": "What happens when you click a template card?",
      "options": [
       "It is sent to the parent at once",
       "It opens a preview to edit",
       "It is saved as a draft"
      ],
      "answer": 0,
      "explain": "One click sends it. Read the card first."
     }
    },
    {
     "id": "which",
     "title": "Which template, when",
     "intro": "Watch: use the Admissions templates, each at its own step.",
     "steps": [
      "<b>Admissions Enquiry Received</b>: after a new enquiry, for example when the parent did not pick up your call.",
      "<b>Admissions Visit Scheduled</b>: right after you <b>Book a visit</b>. Book the visit first: the template takes the visit date and time from the booking.",
      "On an <b>application</b>: <b>Admissions Offer Released</b>, <b>Admissions Offer Expiring</b> and <b>Admissions Enrolled</b>. Check the dates on the application first.",
      "<b>Launch, event (Experience Day) and referral templates</b> are sent by the CRM team to many families at once. Don't send them yourself.",
      "Never click <b>Create New Template</b>. New templates are made by the CRM team and approved by WhatsApp."
     ],
     "remember": "Book the visit first, then send Visit Scheduled. Otherwise the date and time in the message are blank.",
     "check": {
      "type": "single",
      "q": "You just booked a visit for Saturday 10 am. Which template?",
      "options": [
       "Admissions Visit Scheduled",
       "Admissions Enquiry Received",
       "An Experience Day invite"
      ],
      "answer": 0,
      "explain": "Visit Scheduled, sent after the booking so the date and time fill in."
     }
    },
    {
     "id": "reply",
     "title": "Reply to a parent",
     "intro": "Watch: when the parent writes to you, answer in your own words.",
     "steps": [
      "Click in the box at the bottom: <b>Type your message here</b>.",
      "Type a <b>short, polite</b> reply.",
      "Press <b>Enter</b> to send.",
      "The <b>+</b> button attaches a file (for example a brochure). The smiley adds an emoji.",
      "If the parent asks something you cannot answer on chat, <b>call them</b>."
     ],
     "remember": "Typing works only inside the 24 hours after the parent's last message.",
     "check": {
      "type": "single",
      "q": "The parent wrote 2 hours ago asking for the visit timings. What do you do?",
      "options": [
       "Type a short reply in the box and press Enter",
       "Wait for them to call",
       "Send the Enrolled template"
      ],
      "answer": 0,
      "explain": "They wrote within 24 hours, so you can reply in your own words."
     }
    },
    {
     "id": "notify",
     "title": "When a parent replies",
     "intro": "Watch: the CRM tells you when a parent replies on WhatsApp.",
     "steps": [
      "A parent's reply shows under <b>Notifications</b> (left side), with the enquiry number.",
      "Click the notification. The family opens <b>straight on the WhatsApp tab</b>.",
      "Reply quickly, <b>while the 24-hour window is open</b>.",
      "Check Notifications several times a day."
     ],
     "check": {
      "type": "single",
      "q": "Where do you see that a parent replied on WhatsApp?",
      "options": [
       "Notifications, on the left of the CRM",
       "Only on my phone",
       "In the Calls tab"
      ],
      "answer": 0,
      "explain": "Notifications lists each WhatsApp reply with its enquiry."
     }
    },
    {
     "id": "ticks",
     "title": "Ticks and failed messages",
     "intro": "Watch: the ticks next to the time tell you what happened to each message.",
     "steps": [
      "<b>One grey tick</b>: sent.",
      "<b>Two grey ticks</b>: delivered to the parent's phone.",
      "<b>Two blue ticks</b>: read by the parent.",
      "<b>failed</b> (red): it did not reach the parent. Usually: the 24 hours had passed, the number is not on WhatsApp, or WhatsApp is limiting promotional messages to this parent.",
      "If a message fails, <b>don't keep resending</b>. Call the parent from the CRM. If they then message you on WhatsApp, you can reply for the next 24 hours."
     ],
     "warn": "Resending a failed message does not help. Call instead.",
     "check": {
      "type": "single",
      "q": "Your typed message shows failed. The parent last wrote 3 days ago. What now?",
      "options": [
       "Call the parent from the CRM (or send a template)",
       "Send the same message five more times",
       "Message them from my own phone"
      ],
      "answer": 0,
      "explain": "The 24 hours had passed. Call, or send an approved template."
     }
    },
    {
     "id": "rules",
     "title": "Four simple rules",
     "intro": "Watch: a quick recap before you start.",
     "steps": [
      "<b>One.</b> Read the card before you click a template. It sends at once.",
      "<b>Two.</b> Send each template only once. No reply? Call. Don't send it again.",
      "<b>Three.</b> After a WhatsApp chat, update the enquiry just like after a call: status, next contact date and a note.",
      "<b>Four.</b> Never use your personal WhatsApp for parents, and never send messages in bulk. Bulk messages go out only from the CRM team."
     ],
     "check": {
      "type": "multi",
      "q": "Which of these are right? Select all.",
      "options": [
       "Read the template card before clicking",
       "Send each template only once",
       "Update the enquiry after a WhatsApp chat",
       "Send the Experience Day invite to all my leads myself"
      ],
      "answer": [
       0,
       1,
       2
      ],
      "explain": "Bulk and event messages go out only from the CRM team."
     }
    }
   ],
   "bank": [
    {
     "type": "single",
     "q": "Which number do CRM WhatsApp messages go from?",
     "options": [
      "The official GEMS admissions number",
      "My personal number",
      "The school landline"
     ],
     "answer": 0,
     "explain": "Every message goes from the GEMS admissions WhatsApp number."
    },
    {
     "type": "single",
     "q": "When can you type your own WhatsApp message to a parent?",
     "options": [
      "Within 24 hours of the parent's last message",
      "Any time",
      "Only on weekends"
     ],
     "answer": 0,
     "explain": "The 24-hour window opens each time the parent writes."
    },
    {
     "type": "single",
     "q": "The parent has never messaged GEMS on WhatsApp. What is the first message you can send?",
     "options": [
      "An approved template",
      "A typed message",
      "A voice note"
     ],
     "answer": 0,
     "explain": "Without a message from the parent in the last 24 hours, only templates reach them."
    },
    {
     "type": "single",
     "q": "You click a template card by mistake. What happens?",
     "options": [
      "It is already sent to the parent",
      "Nothing until I press Send",
      "It goes to my manager first"
     ],
     "answer": 0,
     "explain": "Cards send at once. Always read before clicking."
    },
    {
     "type": "single",
     "q": "Why book the visit BEFORE sending Visit Scheduled?",
     "options": [
      "The template takes the date and time from the booking",
      "It is faster",
      "It does not matter"
     ],
     "answer": 0,
     "explain": "No booking means blank date and time in the message."
    },
    {
     "type": "single",
     "q": "The family has received the admission letter. Which template reminds them that the seat is held until a date?",
     "options": [
      "Admissions Offer Expiring",
      "Admissions Enquiry Received",
      "Admissions Visit Scheduled"
     ],
     "answer": 0,
     "explain": "Offer Expiring reminds them to pay the blocking fee before the date."
    },
    {
     "type": "single",
     "q": "Who sends Experience Day and launch invites?",
     "options": [
      "The CRM team, to many families at once",
      "Each counsellor, to their own leads",
      "The parent"
     ],
     "answer": 0,
     "explain": "Event and bulk messages go out only from the CRM team."
    },
    {
     "type": "single",
     "q": "What does Create New Template do, and should you click it?",
     "options": [
      "Makes a new template; no, the CRM team does that",
      "Sends a test; yes",
      "Nothing; it is safe"
     ],
     "answer": 0,
     "explain": "New templates are made by the CRM team and approved by WhatsApp."
    },
    {
     "type": "single",
     "q": "Two blue ticks under your message mean…",
     "options": [
      "The parent has read it",
      "It failed",
      "It is still sending"
     ],
     "answer": 0,
     "explain": "Blue = read. Grey = sent or delivered."
    },
    {
     "type": "single",
     "q": "Two grey ticks mean…",
     "options": [
      "Delivered, not read yet",
      "Read",
      "Failed"
     ],
     "answer": 0,
     "explain": "Delivered to the phone, not yet read."
    },
    {
     "type": "multi",
     "q": "Why might a WhatsApp message fail? Select all.",
     "options": [
      "The 24 hours since the parent's last message had passed",
      "The number is not on WhatsApp",
      "WhatsApp is limiting promotional messages to this parent",
      "The parent's name is long"
     ],
     "answer": [
      0,
      1,
      2
     ],
     "explain": "These are the three common reasons."
    },
    {
     "type": "single",
     "q": "A message failed. What is the best next step?",
     "options": [
      "Call the parent from the CRM",
      "Resend it again and again",
      "Use my personal WhatsApp"
     ],
     "answer": 0,
     "explain": "Call. If the parent then messages you, you can reply for 24 hours."
    },
    {
     "type": "single",
     "q": "How do you know a parent has replied on WhatsApp?",
     "options": [
      "A notification under Notifications",
      "An SMS from the parent",
      "I don't; I check every lead"
     ],
     "answer": 0,
     "explain": "Click the notification to open the family on the WhatsApp tab."
    },
    {
     "type": "order",
     "q": "Put these in order for a new family.",
     "items": [
      "Send Admissions Enquiry Received",
      "Parent replies on WhatsApp",
      "Type your reply within 24 hours",
      "Book a visit",
      "Send Admissions Visit Scheduled"
     ],
     "explain": "Template first, reply in the window, book, then confirm with Visit Scheduled."
    },
    {
     "type": "single",
     "q": "You had a WhatsApp chat and the parent agreed to visit. What else do you do?",
     "options": [
      "Update the enquiry: status, next contact and a note",
      "Nothing, the chat is enough",
      "Forward the chat to my phone"
     ],
     "answer": 0,
     "explain": "Update the enquiry just like after a call."
    }
   ]
  },
  {
   "id": "dialler",
   "title": "Auto dialler (central team)",
   "minutes": 10,
   "summary": "Central counsellors only: let the dialler call your not-answered and never-connected families, log each call on the dialler page, and work the lead in its own tab.",
   "lessons": [
    {
     "id": "open",
     "title": "Open your dialler",
     "video": "d-open",
     "intro": "Watch: the dialler calls your missed parents for you, one after another.",
     "steps": [
      "Open the <b>GEMS Reports Hub</b> and sign in with your own username and password.",
      "Click <b>My auto dialler</b>.",
      "It only has families <b>you own</b>."
     ],
     "check": {
      "type": "single",
      "q": "Whose families does your dialler call?",
      "options": [
       "Only families I own",
       "Every family in the CRM",
       "The school's families"
      ],
      "answer": 0,
      "explain": ""
     }
    },
    {
     "id": "lists",
     "title": "Pick a list",
     "video": "d-lists",
     "intro": "Two lists, rebuilt from Exotel every 20 minutes.",
     "steps": [
      "<b>Last call not answered</b>: your last call went unanswered and the parent has not called back.",
      "<b>Never connected</b>: no answered call either way on Exotel.",
      "The big number is how many parents are ready to call now."
     ],
     "check": {
      "type": "single",
      "q": "The parent never answered any call and never called back. Which list?",
      "options": [
       "Never connected",
       "Last call not answered",
       "Hot & Warm Leads"
      ],
      "answer": 0,
      "explain": ""
     }
    },
    {
     "id": "start",
     "title": "Start, answer, and the lead tab",
     "video": "d-start",
     "intro": "Watch: press Start, answer your phone, and the dialler calls the parent.",
     "steps": [
      "Press <b>Start</b>. <b>Your phone rings first</b>. Answer it.",
      "As the parent's phone rings, their card shows: student, campus, grade, curriculum, last call, last note.",
      "Each parent's enquiry opens in a <b>new tab</b>, so earlier ones stay open.",
      "First time only: allow pop-ups for the site in Chrome."
     ],
     "check": {
      "type": "single",
      "q": "You press Start. Whose phone rings first?",
      "options": [
       "Mine",
       "The parent's",
       "The school's"
      ],
      "answer": 0,
      "explain": ""
     }
    },
    {
     "id": "log",
     "title": "Log the call on the dialler",
     "video": "d-log",
     "intro": "Watch: when the call ends, log it right on the dialler page.",
     "steps": [
      "Pick the <b>outcome</b>, tap <b>Hot, Warm or Cold</b>, set the <b>next contact date</b>, write your notes.",
      "Add a <b>task</b> with a due date if you need one.",
      "Press <b>Save to CRM</b>. In about half a minute it is on the enquiry. No email goes to the parent.",
      "The dialler moves every dialled lead from Open to <b>Replied</b>, and a New lead to <b>Contacted</b> only when you spoke to the parent.",
      "The next call waits until you save, for up to two minutes."
     ],
     "check": {
      "type": "single",
      "q": "The dialler called a New family but nobody answered. What happens to the status?",
      "options": [
       "It stays New",
       "It becomes Contacted",
       "It becomes Lost"
      ],
      "answer": 0,
      "explain": "Contacted only when you really spoke to the parent."
     }
    },
    {
     "id": "lead-tab",
     "title": "Visit or hand to school",
     "video": "d-lead-tab",
     "intro": "Watch: switch to the lead tab to move the family on.",
     "steps": [
      "Switch to the enquiry's tab. Move the status on if you need to.",
      "Parent agrees to visit: <b>Book a visit</b>. Booking hands the family to the school by itself.",
      "Going ahead without a visit: <b>Hand to school</b> and pick the campus."
     ],
     "check": {
      "type": "single",
      "q": "The parent agreed to visit on Saturday. What do you do?",
      "options": [
       "Book a visit on the enquiry. It hands the family to the school",
       "Only write a note",
       "Mark Enrolled"
      ],
      "answer": 0,
      "explain": ""
     }
    },
    {
     "id": "pause",
     "title": "Pause, misses and hours",
     "video": "d-pause",
     "intro": "Watch: your numbers, and how the dialler stops.",
     "steps": [
      "Your calls today, parents answered and talk time are on the page.",
      "Miss <b>two</b> calls on your phone and it <b>pauses</b>. Press Start when you are back.",
      "Break? Press <b>Pause</b>. Nothing is dialled until you press Start.",
      "It calls Monday to Saturday, <b>9 am to 7 pm</b>."
     ],
     "check": {
      "type": "single",
      "q": "You missed two calls on your phone. What does the dialler do?",
      "options": [
       "It pauses until I press Start",
       "It keeps dialling",
       "It deletes the list"
      ],
      "answer": 0,
      "explain": ""
     }
    }
   ],
   "bank": [
    {
     "type": "single",
     "q": "Where do you open the auto dialler?",
     "options": [
      "GEMS Reports Hub → My auto dialler",
      "Exotel portal",
      "CRM → Enquiries"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "What are the two dialler lists?",
     "options": [
      "Last call not answered, and Never connected",
      "Hot and Cold",
      "New and Lost"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "Where do you log a dialler call?",
     "options": [
      "On the dialler page, then Save to CRM",
      "Nowhere",
      "In WhatsApp"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "Does Save to CRM email the parent?",
     "options": [
      "No",
      "Yes, always",
      "Only for Hot families"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "What does the dialler do to the status after a connected call on a New lead?",
     "options": [
      "Moves it to Contacted",
      "Leaves it New",
      "Moves it to Visit Done"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "How do you book the visit from a dialler call?",
     "options": [
      "In the enquiry's tab: Book a visit",
      "On the dialler page",
      "By email"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "When does the dialler call?",
     "options": [
      "Monday to Saturday, 9 am to 7 pm",
      "Any time",
      "Only Sundays"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "You need a break. What do you press?",
     "options": [
      "Pause",
      "Close the browser",
      "Nothing"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "order",
     "q": "Put a dialler call in order.",
     "items": [
      "Press Start",
      "Answer my phone",
      "Talk to the parent",
      "Log the call and Save to CRM",
      "Book a visit in the lead tab if agreed"
     ],
     "explain": ""
    }
   ]
  },
  {
   "id": "visits",
   "title": "Visits and handover to school",
   "minutes": 10,
   "summary": "Book the visit (this hands the family to the school), then the school counsellor marks Visit Done.",
   "lessons": [
    {
     "id": "book",
     "title": "Book the visit",
     "video": "c-book-visit",
     "intro": "Watch: the aim of the first calls is a school visit.",
     "steps": [
      "Press <b>Book a visit</b> at the top of the enquiry.",
      "Pick the <b>date and time</b>, who will meet the family (<b>Conducted by</b>), and add a <b>note for the school</b>.",
      "Press <b>Save visit</b>. The status becomes <b>Visit Scheduled</b>.",
      "Saving the visit <b>hands the family to the school</b>: the school counsellor now owns the enquiry."
     ],
     "remember": "Closing the box without saving books nothing. Always press Save visit.",
     "check": {
      "type": "single",
      "q": "You pressed Book a visit and the box opened. What must you do?",
      "options": [
       "Enter date and time, then Save visit",
       "Close the box",
       "Refresh the page"
      ],
      "answer": 0,
      "explain": ""
     }
    },
    {
     "id": "handover",
     "title": "Central team: handing to the school",
     "video": "v-visits-handover",
     "intro": "Only for the central team. Booking the visit already hands the family over.",
     "steps": [
      "Booking the visit passes the family to that campus's school counsellor by itself.",
      "Family going ahead <b>without a visit</b>? Press <b>Hand to school</b> and pick the campus.",
      "Write a clear note for the school: what was discussed and the visit time."
     ],
     "warn": "Check the campus first. The wrong campus sends the family to the wrong school.",
     "check": {
      "type": "single",
      "q": "A central counsellor books a visit. Who owns the enquiry now?",
      "options": [
       "The school counsellor",
       "Still the central counsellor",
       "Nobody"
      ],
      "answer": 0,
      "explain": "Booking the visit hands the family to the school."
     }
    },
    {
     "id": "done",
     "title": "School: confirm and mark Visit Done",
     "video": "c-visit-done",
     "intro": "Watch: after the visit, the school counsellor records it.",
     "steps": [
      "Check <b>Visits today</b> each morning. Call the family to confirm.",
      "After the visit: status button → <b>Visit Done</b>.",
      "Say <b>how it went</b> (for example Very interested) and add a short note. <b>Save</b>.",
      "Did not come? It shows in <b>Visit No show</b>: call and book again."
     ],
     "check": {
      "type": "single",
      "q": "The family came and loved the school. What do you record?",
      "options": [
       "Visit Done, how it went: Very interested, plus a note",
       "No show",
       "Lost"
      ],
      "answer": 0,
      "explain": ""
     }
    }
   ],
   "bank": [
    {
     "type": "single",
     "q": "What status does an enquiry get when you save a visit?",
     "options": [
      "Visit Scheduled",
      "Visit Done",
      "Contacted"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "What does saving a visit do to ownership?",
     "options": [
      "Hands the family to the school counsellor",
      "Nothing",
      "Sends it to finance"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "When does a central counsellor use Hand to school?",
     "options": [
      "When the family goes ahead without a visit",
      "For every family",
      "Never"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "What should the visit note include?",
     "options": [
      "What was discussed and anything the school should know",
      "Nothing",
      "The parent's bank details"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "School counsellor: a visit is booked for today. What first?",
     "options": [
      "Call the parent to confirm",
      "Mark Visit Done",
      "Mark Lost"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "The family did not turn up. Where do they show?",
     "options": [
      "Visit No show",
      "Visit Completed",
      "Fresh leads"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "How do you mark that the family came?",
     "options": [
      "Status → Visit Done, how it went, note, Save",
      "Book a visit again",
      "Start Application at once"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "order",
     "q": "Put the visit journey in order.",
     "items": [
      "Book the visit and save",
      "Family handed to the school",
      "School confirms the visit",
      "Family visits",
      "School marks Visit Done with how it went"
     ],
     "explain": ""
    }
   ]
  },
  {
   "id": "junk-lost",
   "title": "Junk and Lost",
   "summary": "Two different endings. Always pick the right one and the right reason in the pop-up.",
   "minutes": 8,
   "lessons": [
    {
     "id": "difference",
     "title": "Junk or Lost?",
     "intro": "Watch: two different endings for an enquiry.",
     "video": "c-endings",
     "image": {
      "src": "assets/img/crm-status-menu-2026.jpg",
      "caption": "Lost and Junk are at the bottom of the status menu"
     },
     "steps": [
      "<b>Junk</b> = never a real admission enquiry: wrong number, job seeker, duplicate, test, already a GEMS student.",
      "<b>Lost</b> = a real family who decided not to go ahead: another school, fees, distance, moving city.",
      "Junk does not count against your campus. Lost does, and its reason is studied by marketing and the campus."
     ],
     "check": {
      "type": "single",
      "q": "The number belongs to someone looking for a teaching job. Junk or Lost?",
      "options": [
       "Junk",
       "Lost"
      ],
      "answer": 0,
      "explain": "Never a real admission enquiry: Junk."
     }
    },
    {
     "id": "popup",
     "title": "The reason pop-up",
     "intro": "When you choose Lost or Junk, a pop-up asks why. Choose carefully.",
     "steps": [
      "Click the <b>status button</b> → choose <b>Lost</b> or <b>Junk</b>.",
      "A box opens. Pick the <b>reason</b> that is really true. The list only offers reasons that fit Junk or Lost.",
      "Add a short <b>note</b> in your own words (for example: \"chose a school 2 km from home\").",
      "Click <b>Save</b>."
     ],
     "warn": "Never guess a reason. If you don't know why, call the parent and ask before closing the lead.",
     "extra": "reasons",
     "check": {
      "type": "single",
      "q": "The family visited and then joined another school near their home. What do you choose?",
      "options": [
       "Lost, reason: Chose another school",
       "Junk, reason: Wrong number",
       "Leave it as Visit Done"
      ],
      "answer": 0,
      "explain": "A real family who chose elsewhere: Lost, with the true reason."
     }
    }
   ],
   "bank": [
    {
     "type": "single",
     "q": "The phone number is wrong and belongs to someone else. Junk or Lost?",
     "options": [
      "Junk",
      "Lost"
     ],
     "answer": 0,
     "explain": "Not a real enquiry: Junk."
    },
    {
     "type": "single",
     "q": "Parent says the fee is too high and they will not join. Junk or Lost?",
     "options": [
      "Lost",
      "Junk"
     ],
     "answer": 0,
     "explain": "A real family who said no: Lost, reason Fee too high."
    },
    {
     "type": "single",
     "q": "A test lead someone made by mistake. Junk or Lost?",
     "options": [
      "Junk",
      "Lost"
     ],
     "answer": 0,
     "explain": "Test or duplicate data is Junk."
    },
    {
     "type": "single",
     "q": "The family is moving to another city. Junk or Lost?",
     "options": [
      "Lost",
      "Junk"
     ],
     "answer": 0,
     "explain": "Real family, not going ahead: Lost, reason Relocating out of city."
    },
    {
     "type": "single",
     "q": "What appears when you choose Lost or Junk?",
     "options": [
      "A pop-up asking for the reason",
      "Nothing",
      "The lead is deleted"
     ],
     "answer": 0,
     "explain": "You must pick a reason in the pop-up."
    },
    {
     "type": "single",
     "q": "You don't know why the family dropped out. What do you do?",
     "options": [
      "Call the parent and ask before closing",
      "Pick any reason",
      "Pick 'Not recorded'"
     ],
     "answer": 0,
     "explain": "Never guess. Reasons drive marketing and campus decisions."
    },
    {
     "type": "single",
     "q": "Which one counts against your campus?",
     "options": [
      "Lost",
      "Junk"
     ],
     "answer": 0,
     "explain": "Junk stops counting. Lost is a real family we did not convert."
    },
    {
     "type": "multi",
     "q": "Which of these are JUNK? Select all.",
     "options": [
      "Wrong number",
      "Spam message",
      "Duplicate of an existing lead",
      "Chose another school"
     ],
     "answer": [
      0,
      1,
      2
     ],
     "explain": "Chose another school is Lost."
    },
    {
     "type": "multi",
     "q": "Which of these are LOST? Select all.",
     "options": [
      "Fee too high",
      "Distance / transport not viable",
      "Deferred to next academic year",
      "Testing lead"
     ],
     "answer": [
      0,
      1,
      2
     ],
     "explain": "A testing lead is Junk."
    },
    {
     "type": "hotspot",
     "q": "Tap the status you choose for a spam enquiry.",
     "img": "assets/img/crm-status-menu-2026.jpg",
     "box": [
      78.5,
      20.4,
      89,
      23.8
     ],
     "explain": "Spam is Junk, the last item in the menu."
    }
   ]
  },
  {
   "id": "financials",
   "title": "After the visit: fees and discount",
   "minutes": 10,
   "summary": "After Visit Done, while it is still an enquiry: check the fee grid, enter any discount accurately with its reason, then Start Application.",
   "lessons": [
    {
     "id": "overview",
     "title": "What happens after the visit",
     "video": "c-after-visit",
     "extra": "journey",
     "intro": "Watch: Visit Done, then fees and discount on the enquiry, then Start Application.",
     "steps": [
      "Status is <b>Visit Done</b>. It is still an <b>enquiry</b>. This is when the money is agreed.",
      "Check <b>grade, curriculum and academic year</b>. They decide which fees load.",
      "Data tab → <b>Fees</b>: enter any agreed discount on its row, with a reason.",
      "Then <b>Start Application</b>. The net fees carry into the application."
     ],
     "warn": "Never add or change a discount after Start Application.",
     "check": {
      "type": "order",
      "q": "Put these in order.",
      "items": [
       "Visit Done",
       "Check grade, curriculum and year",
       "Enter any discount with its reason (Data tab)",
       "Start Application"
      ],
      "explain": "Fees and discount go on the enquiry, before Start Application."
     }
    },
    {
     "id": "why",
     "title": "Why this must be 100% right",
     "video": "v-financials-why",
     "intro": "Visits can carry a small error. Money cannot: these are the amounts GEMS commits to the parent.",
     "steps": [
      "The discount and its reason go in the <b>Data</b> tab <b>at enquiry stage</b>.",
      "Nobody checks it after you. What you enter is what the family pays.",
      "Later, each payment box asks for the <b>exact amount received</b>. It must match the <b>Net</b>."
     ],
     "warn": "Wrong numbers here mean wrong revenue reports for the whole of GEMS, and a wrong promise to a parent.",
     "check": {
      "type": "single",
      "q": "When do you enter the discount?",
      "options": [
       "At enquiry stage, after Visit Done, before Start Application",
       "After the blocking fee is paid",
       "At enrolment"
      ],
      "answer": 0,
      "explain": ""
     }
    },
    {
     "id": "grid",
     "title": "Enter the discount on the fee grid",
     "video": "c-fees",
     "image": {
      "src": "assets/img/crm-fee-grid-2026.jpg",
      "caption": "Fee grid on the Data tab (test family)"
     },
     "intro": "Watch: one row per fee. Enter the discount on its row, with a reason.",
     "steps": [
      "Open the enquiry → <b>Data</b> tab → <b>Fees</b>. The grid shows the published fees for this grade and year.",
      "Check <b>Published</b> is this year's fee. Looks wrong? Stop and tell the CRM team.",
      "On the row that gets a discount, type the rupees off in <b>Discount</b>, then pick the <b>Reason</b>.",
      "Check the <b>Net</b>. That is what the family pays.",
      "<b>Take</b>: untick a charge the family is not taking (for example Transport). Check the <b>Total</b>."
     ],
     "remember": "Every discount needs its reason. Siblings: the sibling discount goes on the child who gets it, in that child's own enquiry.",
     "check": {
      "type": "hotspot",
      "q": "Tap where you choose the discount Reason for the Tuition row.",
      "img": "assets/img/crm-fee-grid-2026.jpg",
      "box": [
       61,
       71,
       74,
       83
      ],
      "explain": "The Reason column, on the same row as the discount."
     }
    },
    {
     "id": "practice",
     "title": "Practice: work out the numbers",
     "video": "v-financials-practice",
     "intro": "Try it yourself. Use a calculator if you like.",
     "steps": [
      "Published: application <b>₹2,000</b>, blocking <b>₹30,000</b>, tuition <b>₹93,000</b>.",
      "Application fee: no discount → Net <b>₹2,000</b>.",
      "Tuition: 10% sibling → 93,000 × 10 ÷ 100 = <b>₹9,300</b> off → Net <b>₹83,700</b>.",
      "Total = 2,000 + 30,000 + 83,700 = <b>₹1,15,700</b>."
     ],
     "remember": "Discount = fee × percent ÷ 100. Net = fee − discount.",
     "check": {
      "type": "number",
      "q": "Tuition is ₹1,50,000 with a 10% sibling discount. What discount (₹) do you enter?",
      "answer": 15000,
      "explain": "1,50,000 × 10 ÷ 100 = ₹15,000, with reason Sibling.",
      "prefix": "₹"
     }
    },
    {
     "id": "start",
     "title": "Start Application",
     "video": "c-start-application",
     "intro": "Watch: once the fees are right, the enquiry becomes an application.",
     "steps": [
      "Press <b>Start Application</b>.",
      "Keep the status <b>Application Submitted</b> and press <b>Convert</b>.",
      "The application keeps the whole history. The agreed fees show on the right and on its Data tab."
     ],
     "check": {
      "type": "single",
      "q": "What status do you keep when you convert?",
      "options": [
       "Application Submitted",
       "Enrolled",
       "Visit Done"
      ],
      "answer": 0,
      "explain": ""
     }
    }
   ],
   "bank": [
    {
     "type": "single",
     "q": "Where do you enter the discount and its reason?",
     "options": [
      "Enquiry → Data tab → Fees",
      "Comments tab",
      "Exotel portal"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "When do fees and discount go in?",
     "options": [
      "After Visit Done, before Start Application",
      "After enrolment",
      "Before the first call"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "Who checks the discount after you enter it?",
     "options": [
      "Nobody. Enter it accurately, with its reason",
      "Finance fixes it later",
      "The parent"
     ],
     "answer": 0,
     "explain": "What you enter is what the family pays."
    },
    {
     "type": "single",
     "q": "Can you add a discount after Start Application?",
     "options": [
      "No",
      "Yes, any time",
      "Only on Fridays"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "What must every discount have?",
     "options": [
      "A reason, on the same row",
      "A screenshot",
      "An email to finance"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "number",
     "q": "Tuition is ₹1,80,000. Merit scholarship is 10%. What is the discount in ₹?",
     "answer": 18000,
     "explain": "1,80,000 × 10 ÷ 100 = ₹18,000.",
     "prefix": "₹"
    },
    {
     "type": "number",
     "q": "Tuition is ₹2,00,000 and the discount is ₹30,000. What is the net tuition in ₹?",
     "answer": 170000,
     "explain": "2,00,000 − 30,000 = ₹1,70,000.",
     "prefix": "₹"
    },
    {
     "type": "single",
     "q": "A parent's other child already studies at GEMS. Which discount reason?",
     "options": [
      "Sibling",
      "Staff ward",
      "Merit scholarship"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "The parent is a GEMS employee. Which reason?",
     "options": [
      "Staff ward",
      "Corporate",
      "Alumni family"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "The family does not want the school bus. What do you do with the Transport row?",
     "options": [
      "Untick Take",
      "Tick Take",
      "Give a 100% discount"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "Who uses these fee numbers?",
     "options": [
      "All GEMS revenue reports",
      "Only me",
      "Nobody"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "Published looks like last year's fee. What do you do?",
     "options": [
      "Don't save a discount; tell the CRM team with campus and grade",
      "Change it myself",
      "Ignore it"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "A family wants to enrol. Do you use a Microsoft Form?",
     "options": [
      "No, everything goes in the CRM",
      "Yes, then the CRM",
      "Only for siblings"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "hotspot",
     "q": "Tap the Discount box of the Tuition row.",
     "img": "assets/img/crm-fee-grid-2026.jpg",
     "box": [
      49,
      71,
      61.2,
      83
     ],
     "explain": "Discount is just left of Reason."
    },
    {
     "type": "multi",
     "q": "Which are true? Select all.",
     "options": [
      "Fees go in on the enquiry after Visit Done",
      "Every discount needs a reason",
      "The Net carries into the application",
      "Discounts can be added after Start Application"
     ],
     "answer": [
      0,
      1,
      2
     ],
     "explain": "Discounts go in before Start Application, never after."
    }
   ]
  },
  {
   "id": "application",
   "title": "Application to enrolment",
   "minutes": 8,
   "summary": "The school counsellor moves the application one stage at a time: application fee, documents, admission letter, blocking fee, Enrolled.",
   "lessons": [
    {
     "id": "move",
     "title": "Move the application forward",
     "video": "c-app-overview",
     "extra": "appstages",
     "intro": "Watch: the status button moves the application one stage at a time.",
     "steps": [
      "Open the application (Applications menu).",
      "Press the <b>status</b> button and choose the next stage.",
      "Stages: Application Fee Paid → Documents Submitted → Admission Letter Released → Blocking Fee Paid → Enrolled."
     ],
     "check": {
      "type": "order",
      "q": "Put the application stages in order.",
      "items": [
       "Application Submitted",
       "Application Fee Paid",
       "Documents Submitted",
       "Admission Letter Released",
       "Blocking Fee Paid",
       "Enrolled"
      ],
      "explain": ""
     }
    },
    {
     "id": "app-fee",
     "title": "Record the application fee",
     "video": "c-app-fee",
     "intro": "Watch: a payment stage opens a box for the payment.",
     "steps": [
      "Status → <b>Application Fee Paid</b>.",
      "Enter the <b>amount</b> received, the <b>date</b>, and the <b>receipt / transaction number</b>.",
      "Press <b>Save payment</b>. Check the amount matches the Net on the Data tab."
     ],
     "check": {
      "type": "multi",
      "q": "What does the payment box ask for? Select all.",
      "options": [
       "Amount",
       "Date paid",
       "Receipt / transaction number",
       "Parent's bank password"
      ],
      "answer": [
       0,
       1,
       2
      ],
      "explain": ""
     }
    },
    {
     "id": "docs-letter",
     "title": "Documents and admission letter",
     "video": "c-docs-letter",
     "intro": "Watch: two stages that need no payment.",
     "steps": [
      "When the family's documents are in: <b>Documents Submitted</b>.",
      "Then <b>Admission Letter Released</b>. The letter is saved with the application (Attachments)."
     ],
     "check": {
      "type": "single",
      "q": "Where is the admission letter kept?",
      "options": [
       "With the application, under Attachments",
       "In my email only",
       "On paper"
      ],
      "answer": 0,
      "explain": ""
     }
    },
    {
     "id": "enrol",
     "title": "Blocking fee and Enrolled",
     "video": "c-blocking-enrolled",
     "intro": "Watch: hold the seat, then confirm it.",
     "steps": [
      "Parent pays to hold the seat: <b>Blocking Fee Paid</b>, recorded the same way (amount, date, receipt).",
      "Then mark <b>Enrolled</b>. The seat is confirmed.",
      "Every payment is listed on the <b>Data</b> tab, with its receipt."
     ],
     "warn": "Enrolled is the number every school is judged on. Check the payments before you set it.",
     "check": {
      "type": "single",
      "q": "The parent has paid to hold the seat. Status?",
      "options": [
       "Blocking Fee Paid",
       "Enrolled",
       "Application Fee Paid"
      ],
      "answer": 0,
      "explain": ""
     }
    },
    {
     "id": "ends",
     "title": "When an application ends early",
     "video": "c-endings",
     "intro": "Not every family goes all the way.",
     "steps": [
      "<b>Waitlisted</b>: no seat yet.",
      "<b>Rejected</b>: the school says no.",
      "<b>Withdrawn</b>: the family pulls out. Pick the true reason."
     ],
     "check": {
      "type": "single",
      "q": "The family decided to join another school after applying. Status?",
      "options": [
       "Withdrawn, with the reason",
       "Rejected",
       "Junk"
      ],
      "answer": 0,
      "explain": ""
     }
    }
   ],
   "bank": [
    {
     "type": "order",
     "q": "Put the application stages in order.",
     "items": [
      "Application Submitted",
      "Application Fee Paid",
      "Documents Submitted",
      "Admission Letter Released",
      "Blocking Fee Paid",
      "Enrolled"
     ],
     "explain": ""
    },
    {
     "type": "single",
     "q": "Which stages open a payment box?",
     "options": [
      "Application Fee Paid and Blocking Fee Paid",
      "Documents Submitted",
      "Waitlisted"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "The payment box asks for the amount. Which amount?",
     "options": [
      "The exact amount received",
      "The published fee",
      "Any round number"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "Where do you see all payments with receipts?",
     "options": [
      "The application's Data tab",
      "Exotel",
      "WhatsApp"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "The school has no seat for now. Status?",
     "options": [
      "Waitlisted",
      "Rejected",
      "Withdrawn"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "The school says no. Status?",
     "options": [
      "Rejected",
      "Withdrawn",
      "Lost"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "Do the agreed fees carry from the enquiry to the application?",
     "options": [
      "Yes, the same fee grid carries over",
      "No, type them again",
      "Only tuition"
     ],
     "answer": 0,
     "explain": ""
    }
   ]
  }
 ]
};
