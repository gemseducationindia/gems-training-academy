/* Admin handbook (Senthil): Exotel admin, CRM admin, CRM desk, running a training. Flow as in the live CRM, 7 Dec 2026. */
window.GTA_ADMIN = {
 "ROLES_TABLE": [
  [
   "School counsellor",
   "Sales User + GEMS Campus Head",
   "Untick",
   "Their campus"
  ],
  [
   "School manager / campus head",
   "Sales Manager + GEMS Campus Head (+ Insights User for dashboards)",
   "Untick",
   "Their campus"
  ],
  [
   "Central team counsellor",
   "Sales User + GEMS Central Counsellor",
   "Only if Dr Jay says",
   "None"
  ]
 ],
 "SECTIONS": [
  {
   "id": "role",
   "title": "Start here",
   "summary": "What you own, who comes to you, and how Exotel and the CRM fit together.",
   "topics": [
    {
     "id": "your-role",
     "title": "Your role",
     "intro": "You are the single point of contact for Exotel and the CRM for every school counsellor.",
     "steps": [
      "<b>Exotel:</b> you manage all counsellor accounts, groups, flows and numbers.",
      "<b>CRM:</b> you train counsellors, answer their questions, create new CRM users and set up their CRM telephony (see <b>CRM desk: users and telephony</b>). Other CRM settings and data: only with Dr Jay's OK.",
      "<b>Escalation:</b> counsellor → you → Dr Jay. Try to solve it first, then escalate with details (counsellor, lead ID, screenshot, time).",
      "<b>First 10-15 days:</b> every request is done together with Dr Jay on a live call with screen sharing.",
      "<b>Goal:</b> fully on your own within 1-2 months."
     ],
     "tip": "Keep a simple log of every request you handle (date, counsellor, issue, fix). It becomes your own FAQ."
    },
    {
     "id": "how-it-fits",
     "title": "How a call works (the big picture)",
     "intro": "One picture to remember. Every counsellor has their own Exotel number, flow and group.",
     "extra": "callmap",
     "steps": [
      "The counsellor clicks <b>Call</b> on a lead in the CRM.",
      "Exotel first rings the counsellor's <b>personal SIM</b> (the bridge). They pick up.",
      "Exotel then dials the parent from the counsellor's <b>official Exotel number</b>.",
      "The parent only ever sees the <b>official Exotel number</b>. The personal number is never shown.",
      "The call is recorded and logged in Exotel and in the CRM."
     ],
     "tip": "Official number = what the parent sees. Personal SIM = where the counsellor picks up."
    },
    {
     "id": "inbound",
     "title": "When a parent calls back (inbound)",
     "intro": "If a parent calls an official Exotel number, the call goes to the central counsellor team.",
     "steps": [
      "Inbound calls ring the <b>Inbound</b> group: the central counsellor team in the Mumbai office.",
      "If everyone is busy, the parent hears the <b>voicemail</b>.",
      "Counsellors on leave are taken out of the Inbound group (see <b>Leave and return</b>)."
     ]
    },
    {
     "id": "crm-vs-erp",
     "title": "What goes in the CRM, and what does not",
     "intro": "The CRM is for admissions only: from the first enquiry to the fee payment.",
     "steps": [
      "<b>In the CRM:</b> leads, calls, notes, visits, application, fees, discounts, enrolment.",
      "<b>Not in the CRM:</b> anything after admission (coordinator reports, academic records). That goes to the ERP, <b>MyClassboard</b>.",
      "Counsellors can edit lead details in the CRM (grade, date of birth, curriculum, academic year)."
     ],
     "warn": "If a coordinator sends feedback about a joined student, it belongs in MyClassboard, not the CRM."
    }
   ]
  },
  {
   "id": "exotel",
   "title": "Exotel admin",
   "summary": "Add a counsellor, give them a group, a flow and a number, and handle spam numbers and leave.",
   "topics": [
    {
     "id": "portal",
     "title": "Find your way around Exotel",
     "intro": "Log in at my.in.exotel.com with the admin login Dr Jay shares with you. Everything you need is in the left menu.",
     "img": {
      "src": "assets/img/exo-appbazaar.jpg",
      "caption": "The left menu. You will mostly use Inbox, Co-workers and Groups, App Bazaar and ExoPhones."
     },
     "steps": [
      "<b>Inbox:</b> every call, with time, outcome and recording.",
      "<b>Co-workers and Groups:</b> the people (counsellors) and their groups.",
      "<b>App Bazaar:</b> the call flows, one per counsellor (\"Gems Outbound &lt;name&gt;\").",
      "<b>ExoPhones:</b> the official numbers and which flow each one uses.",
      "<b>Co-worker Activity Log:</b> who changed what."
     ],
     "warn": "Never share the admin login. Counsellors use their own Exotel logins."
    },
    {
     "id": "checklist",
     "title": "New counsellor: the 6-step checklist",
     "intro": "Every new counsellor goes through the same six steps. Do them in this order.",
     "extra": "newuser",
     "steps": [
      "<b>1. Add the person</b> in Co-workers and Groups.",
      "<b>2. Verify their number:</b> they give a missed call from their personal SIM.",
      "<b>3. Create their group</b> (one person, named after them).",
      "<b>4. Duplicate a flow</b> in App Bazaar, rename it, point it to their group.",
      "<b>5. Give the flow an official number</b> in ExoPhones.",
      "<b>6. CRM telephony setup</b>, so Call works in the CRM."
     ],
     "tip": "Keep this checklist open on a second screen the first few times."
    },
    {
     "id": "add-user",
     "title": "Step 1: Add the counsellor",
     "intro": "Manage → Co-workers and Groups → INVITE.",
     "img": {
      "src": "assets/img/exo-invite.jpg",
      "caption": "1 INVITE, 2 the counsellor's personal SIM number, 3 the note about verification."
     },
     "steps": [
      "Click <b>Co-workers and Groups</b> in the left menu.",
      "Click <b>INVITE</b> (top, next to My co-workers).",
      "Type <b>First name</b>, <b>Last name</b> and their <b>GEMS email</b>.",
      "In <b>Mobile or Land-line Number</b>, type their <b>personal SIM number</b>. This is the phone that rings when they make or get a call.",
      "Leave Role as <b>User</b>. Click <b>ADD</b>."
     ],
     "warn": "Each extra user costs credits every month. Only add real counsellors, and remove people who leave."
    },
    {
     "id": "verify",
     "title": "Step 2: Verify the number",
     "intro": "Exotel will not ring a number until it is verified.",
     "steps": [
      "Ask the counsellor to give a <b>missed call</b> from their personal SIM to <b>080 4863 6969</b>.",
      "Or choose <b>Get a verification call</b> from Exotel.",
      "Refresh Co-workers. Their number should show <b>ON</b> (green). <b>UNVERIFIED</b> (red) means not done yet."
     ],
     "tip": "Do this while you are on the call with them, so you can check it at once."
    },
    {
     "id": "group",
     "title": "Step 3: Create their group",
     "intro": "Each counsellor has a one-person group named after them. The flow rings this group.",
     "img": {
      "src": "assets/img/exo-groups.jpg",
      "caption": "1 ADD a group, 2 a group card (click it to see who is in it)."
     },
     "steps": [
      "In Co-workers and Groups, click <b>ADD</b> next to Groups.",
      "Name the group after the counsellor (for example their first name).",
      "Drag the counsellor's card into the group, or click the people icon on their card and pick the group.",
      "Click the group to check: <b>Total Users: 1</b>, and it is the right person."
     ]
    },
    {
     "id": "flow",
     "title": "Step 4: Make their call flow",
     "intro": "Don't build a flow from zero. Copy an existing one and change two things: the name and the group.",
     "img": {
      "src": "assets/img/exo-appbazaar.jpg",
      "caption": "1 App Bazaar, 2 the Duplicate icon on any working \"Gems Outbound\" flow."
     },
     "steps": [
      "Click <b>App Bazaar</b>. You see the list of <b>Gems Outbound &lt;name&gt;</b> flows.",
      "On any working flow, click the <b>Duplicate</b> icon (the middle icon under Action).",
      "Name it <b>Gems Outbound &lt;counsellor name&gt;</b>. Click <b>OK</b>.",
      "Open the new flow (pencil icon) to edit it (next topic)."
     ]
    },
    {
     "id": "flow-name",
     "title": "Name the copied flow",
     "intro": "The Duplicate Flow box asks only for a name.",
     "img": {
      "src": "assets/img/exo-duplicate.jpg",
      "caption": "Type Gems Outbound followed by the counsellor's name, then OK."
     },
     "steps": [
      "Always start with <b>Gems Outbound</b>, then the counsellor's full name.",
      "Counsellors find their flow in Exotel by searching <b>gems outbound + their name</b>, so the name must be exact."
     ]
    },
    {
     "id": "dial-whom",
     "title": "Point the flow to their group",
     "intro": "Inside the flow, the Connect box decides who gets the call.",
     "img": {
      "src": "assets/img/exo-dialwhom.jpg",
      "caption": "Connect → Dial Whom → Dial a user or group. Pick the counsellor's own group."
     },
     "steps": [
      "In the flow, click the <b>Connect</b> box.",
      "Scroll to <b>Dial Whom</b> → <b>Dial a user or group</b>.",
      "Search and pick the <b>counsellor's own group</b> (from Step 3).",
      "Leave everything else as it was copied (recording, music on hold, CRM pop-up URL).",
      "Click <b>SAVE</b> at the top right."
     ],
     "warn": "Do not change the Create popup URL. It is what links Exotel calls to the CRM."
    },
    {
     "id": "number",
     "title": "Step 5: Give the flow an official number",
     "intro": "ExoPhones lists all official numbers. Each counsellor gets one.",
     "img": {
      "src": "assets/img/exo-numbers.jpg",
      "caption": "1 ExoPhones, 2 the Installed App box on a free number: pick the counsellor's flow."
     },
     "steps": [
      "Click <b>ExoPhones</b>.",
      "Find a <b>free</b> number (no flow attached, or one you are re-using).",
      "Click its <b>Installed App</b> box and pick <b>Gems Outbound &lt;counsellor name&gt;</b>.",
      "Note the number down. This is the counsellor's <b>official Exotel number</b>."
     ],
     "tip": "27 numbers are provisioned and about 25 are in use. If you run out, email Exotel to request more."
    },
    {
     "id": "send-to-jay",
     "title": "Step 6: Create the CRM login",
     "intro": "You now create the CRM user yourself, from the CRM desk. Then set up their telephony agent.",
     "video": "crm-desk-setup",
     "steps": [
      "Follow the <b>CRM desk: users and telephony</b> section, steps 1 to 6.",
      "Then email Dr Jay with the details below, so he knows a new user is live and can add them to the Sales Hierarchy."
     ],
     "extra": "emailtemplate"
    },
    {
     "id": "counsellor-setup",
     "title": "Counsellor's own one-time Exotel setup",
     "intro": "On their first day, each counsellor sets their own flow and number in Exotel once. Check it with your own eyes.",
     "img": {
      "src": "assets/img/exotel-advanced.jpg",
      "caption": "CALL → Advanced → Through (their flow) and From (their number)."
     },
     "steps": [
      "Counsellor logs in to Exotel with their GEMS email (Forgot password the first time).",
      "Click <b>CALL</b> → <b>Advanced +</b>.",
      "<b>Through:</b> search <b>gems outbound + their name</b>.",
      "<b>From:</b> their own official Exotel number.",
      "Make a <b>test call</b> to your own phone. Check the number you see is their official number."
     ],
     "warn": "Wrong Through or From = their calls are recorded against someone else. Always verify on screen share."
    },
    {
     "id": "spam",
     "title": "Number marked as spam: swap it",
     "intro": "If parents see a counsellor's number as spam, give them a new one. It takes one step.",
     "steps": [
      "Go to <b>ExoPhones</b>.",
      "On the old number, remove the counsellor's flow from <b>Installed App</b>.",
      "On a free number, pick the counsellor's flow in <b>Installed App</b>.",
      "Tell the counsellor their new number and ask them to re-select <b>From</b> in CALL → Advanced.",
      "Tell Dr Jay the new number so the CRM telephony record is updated."
     ],
     "tip": "Need more numbers? Email Exotel support to request them."
    },
    {
     "id": "leave",
     "title": "Leave and return",
     "intro": "A counsellor on leave should not get inbound calls.",
     "steps": [
      "Open <b>Co-workers and Groups</b> and click the <b>Inbound</b> group.",
      "Remove the counsellor (the ✕ next to their name).",
      "Put a reminder for their return date. Add them back to Inbound that day.",
      "Tip: set a phone reminder for the return date so nobody stays out of Inbound by mistake."
     ]
    },
    {
     "id": "inbox",
     "title": "Check calls in the Inbox",
     "intro": "When a counsellor says \"my call didn't work\", look in the Inbox first.",
     "steps": [
      "Click <b>Inbox</b>. Search by number or name.",
      "<b>Call was successful:</b> both sides spoke. Play the recording if needed.",
      "<b>Client unanswered / Client hung-up before connecting:</b> the counsellor did not pick up their own phone.",
      "<b>No user answered:</b> an inbound call nobody picked up.",
      "Check the <b>ExoPhone</b> column shows the counsellor's own number."
     ]
    },
    {
     "id": "leaver",
     "title": "Someone leaves GEMS",
     "intro": "Close their access the same day.",
     "steps": [
      "Remove them from every group, including Inbound.",
      "Free their ExoPhone (remove the flow) so it can be re-used.",
      "Delete the co-worker (trash icon on their card).",
      "Email Dr Jay so the CRM user is disabled and their leads are moved."
     ],
     "warn": "Their leads must be reassigned in the CRM. Never leave leads on a person who has gone."
    }
   ]
  },
  {
   "id": "crm",
   "title": "CRM admin",
   "summary": "Telephony setup, checking a counsellor is ready, the sales flow and common problems.",
   "topics": [
    {
     "id": "crm-login",
     "title": "The CRM in one minute",
     "intro": "gemseducation.m.frappe.cloud/crm. Log in with your GEMS email.",
     "img": {
      "src": "assets/img/crm-lead-2026.jpg",
      "caption": "An enquiry in the CRM (test family)"
     },
     "steps": [
      "<b>Enquiries</b> = leads (families not yet applying).",
      "<b>Applications</b> = families who started the application.",
      "<b>Public views</b> on the left are shared lists every counsellor uses.",
      "Each counsellor sees only their own campus leads."
     ],
     "warn": "Apart from telephony setup, do not change leads, settings or views without Dr Jay's OK."
    },
    {
     "id": "telephony",
     "title": "CRM telephony setup (per counsellor)",
     "intro": "This links the counsellor's CRM user to Exotel, so the Call button rings their phone. Done after the Exotel steps.",
     "img": {
      "src": "assets/img/crm-agent-list.jpg",
      "caption": "Search → CRM Telephony Agent → Add CRM Telephony Agent."
     },
     "steps": [
      "In the CRM desk, search <b>CRM Telephony Agent</b>.",
      "Click <b>+ Add CRM Telephony Agent</b>.",
      "Pick the counsellor's <b>user</b>.",
      "Fill the fields shown in the next topic, then <b>Save</b>."
     ],
     "tip": "The full click-by-click guide, with a film, is in <b>CRM desk: users and telephony</b> (Step 5)."
    },
    {
     "id": "telephony-fields",
     "title": "Telephony agent: the fields",
     "intro": "Four things must be right.",
     "img": {
      "src": "assets/img/crm-agent-form.jpg",
      "caption": "1 Default Medium Exotel, 2 Device Phone, 3 Exotel Number, 4 personal number marked Primary."
     },
     "steps": [
      "<b>Default Medium:</b> Exotel.",
      "<b>Device:</b> Phone (always Phone).",
      "<b>Exotel Number:</b> the counsellor's official Exotel number (from ExoPhones).",
      "<b>Phone Numbers:</b> add their personal SIM and tick <b>Is Primary</b>.",
      "Save. Ask the counsellor to click Call on a test lead to confirm."
     ]
    },
    {
     "id": "ready-check",
     "title": "Is this counsellor ready? (5 checks)",
     "intro": "Before training, check these five things.",
     "steps": [
      "Exotel co-worker exists and number shows <b>ON</b>.",
      "Their one-person group exists with only them in it.",
      "Their <b>Gems Outbound</b> flow dials their group and has an ExoPhone.",
      "CRM login works and they see their campus leads.",
      "CRM telephony agent: Exotel, Phone, right Exotel number, personal number Primary."
     ],
     "tip": "Your first task: cross-check Dr Jay's counsellor list (name, school, Exotel number) against what is live in Exotel."
    },
    {
     "id": "journey",
     "title": "The sales flow: from enquiry to enrolment",
     "intro": "Every family moves through the same stages. Learn the order; teach the order. Watch the film once (about 5 minutes).",
     "steps": [
      "<b>Enquiry comes in</b> and is shared out to a counsellor: New.",
      "<b>Call</b> from the enquiry. The Exotel call log appears by itself. Edit it: outcome + Hot / Warm / Cold. Then New → <b>Contacted</b> by hand, only if the call connected.",
      "<b>Book a visit</b>: Visit Scheduled. This hands the family to the school counsellor.",
      "<b>Visit Done</b>: how it went + a note.",
      "<b>Fees + discount</b> on the enquiry's Data tab, each discount entered accurately with its reason.",
      "<b>Start Application</b> → Application Submitted. Fees carry over.",
      "Application Fee Paid → Documents Submitted → Admission Letter Released → Blocking Fee Paid → <b>Enrolled</b>. Payments: amount, date, receipt.",
      "Ends: <b>Junk</b> or <b>Lost</b> (enquiry); <b>Waitlisted, Rejected, Withdrawn</b> (application)."
     ],
     "video": "lead-journey",
     "extra": "journey"
    },
    {
     "id": "statuses",
     "title": "What each status means",
     "intro": "Use this table when a counsellor asks \"which status do I pick?\"",
     "extra": "statustable",
     "steps": [],
     "video": "v-lead-info-enquiry-status"
    },
    {
     "id": "views",
     "title": "Quick views counsellors use",
     "intro": "Public views on the left of Enquiries. Each one is a ready-made list.",
     "extra": "viewstable",
     "steps": [],
     "video": "v-views"
    },
    {
     "id": "problems",
     "title": "Common problems and what to do",
     "intro": "Most questions are one of these.",
     "extra": "faq",
     "steps": [],
     "video": "v-hb-problems"
    }
   ]
  },
  {
   "id": "crmdesk",
   "title": "CRM desk: users and telephony",
   "summary": "Create a CRM login yourself from the desk, give the right roles and campus, then set up the telephony agent.",
   "topics": [
    {
     "id": "watch",
     "title": "Watch first: the whole setup (3 min)",
     "intro": "One short film of the full job on the real CRM desk, with a test user. Watch it once, then use the steps that follow when you do it for real.",
     "video": "crm-desk-setup",
     "steps": [
      "<b>Before you start:</b> finish the Exotel steps, so you have the counsellor's <b>official Exotel number</b>.",
      "<b>Have ready:</b> first and last name, GEMS email, personal mobile, Exotel number, campus, and whether they are a <b>school counsellor</b>, a <b>school manager</b> or <b>central team</b>.",
      "<b>The order:</b> 1 create the user, 2 roles and modules, 3 default app and first password, 4 campus access, 5 telephony agent, 6 test call."
     ],
     "tip": "The desk is the back office of the CRM: gemseducation.m.frappe.cloud/desk. Your login has System Manager, so you can do all of this yourself."
    },
    {
     "id": "create-user",
     "title": "Step 1: Create the user",
     "intro": "Desk → search <b>User</b> → <b>Add User</b> → <b>Edit Full Form</b>.",
     "steps": [
      "Open the desk, type <b>User</b> in the search bar and open the <b>User</b> list.",
      "Click <b>+ Add User</b>. In the small box, click <b>Edit Full Form</b> (the small box hides the ticks below).",
      "Type their <b>GEMS email</b>, <b>First Name</b> and <b>Last Name</b>.",
      "<b>Untick Takes new enquiries.</b> Only the central admissions team has this ticked.",
      "<b>Untick Send Welcome Email.</b> You share the login yourself.",
      "Click <b>Save</b>. A box says the user has no roles yet: click <b>Add Roles</b>."
     ],
     "warn": "If Takes new enquiries stays ticked, enquiries from every campus start going to this person. Untick it for every school user and manager. Central team: only when Dr Jay says so."
    },
    {
     "id": "roles",
     "title": "Step 2: Roles and modules",
     "intro": "Roles decide what the person can do. Pick by who they are.",
     "extra": "rolestable",
     "steps": [
      "On the <b>Roles & Permissions</b> tab, tick the roles from the table above. Leave every other role unticked.",
      "Click <b>Save</b>.",
      "Reload the page (the module list only shows after the roles are saved). Scroll down to <b>Allow Modules</b>.",
      "Click <b>Unselect All</b>, then tick only <b>FCRM</b> and <b>Frappe Whatsapp</b>.",
      "Click <b>Save</b>."
     ],
     "warn": "Never give System Manager, Sales Manager or Insights Admin to a counsellor. If someone asks for a role that is not in the table, check with Dr Jay first."
    },
    {
     "id": "login-settings",
     "title": "Step 3: Default app and first password",
     "intro": "So they land in the CRM after login, and can log in on day one.",
     "steps": [
      "Open the <b>Settings</b> tab → <b>App</b> → set <b>Default App</b> to <b>crm</b>. Click <b>Save</b>.",
      "Top right, click <b>Password</b> → <b>Change Password</b>.",
      "Type a temporary password (for example: their first name + @ + 4 digits + !) and click <b>Change Password</b>.",
      "Send the counsellor their GEMS email and the temporary password on Teams or WhatsApp. Ask them to change it after the first login (avatar → My Settings → Change Password)."
     ],
     "tip": "The CRM emails the counsellor a short \"your password has been changed\" alert. That is normal. Security Settings → Simultaneous Sessions is 2 by default: leave it."
    },
    {
     "id": "campus",
     "title": "Step 4: Campus access (User Permission)",
     "intro": "This decides which campus's families they see. Without it, a school user sees nothing.",
     "steps": [
      "Search <b>User Permission</b> → <b>+ Add User Permission</b>.",
      "<b>User:</b> the new user.",
      "<b>Allow:</b> CRM Territory.",
      "<b>For Value:</b> their campus, for example GEMS Millennium School - Vikhroli.",
      "Keep <b>Apply To All Document Types</b> ticked. Click <b>Save</b>.",
      "School managers get the same permission for their campus. Central team counsellors get <b>no</b> campus permission."
     ],
     "warn": "School hand-offs go to the users who have the campus permission. When someone leaves, delete their permission the same day, or new families keep going to them."
    },
    {
     "id": "telephony",
     "title": "Step 5: CRM telephony agent",
     "intro": "This links the CRM user to Exotel, so the Call button rings their own phone.",
     "steps": [
      "Search <b>CRM Telephony Agent</b> → <b>+ Add CRM Telephony Agent</b>.",
      "<b>User:</b> the new user. <b>Default Medium:</b> Exotel.",
      "<b>Exotel Number:</b> their official Exotel number with the leading 0, written with no dashes or spaces (092-288-31897 → <b>09228831897</b>).",
      "<b>Phone Numbers</b> → <b>Add row</b> → their personal mobile (10 digits) → tick <b>Is Primary</b>.",
      "Click <b>Save</b>. The <b>Device</b> field now shows and starts as <b>Computer</b>: change it to <b>Phone</b> and <b>Save</b> again."
     ],
     "warn": "Device must be Phone. Only a counsellor who has been moved to VOIP gets Computer (see the topic Switch a counsellor to VOIP)."
    },
    {
     "id": "check",
     "title": "Step 6: Test call, hand over, and leavers",
     "intro": "Finish with a real test, then tell Dr Jay it is done.",
     "steps": [
      "Ask the counsellor to log in at gemseducation.m.frappe.cloud/crm, open a test lead and click <b>Call</b>.",
      "Their own phone rings first. The parent side shows only the official Exotel number.",
      "Tell Dr Jay the user is live, so he can place them under their manager in the <b>Sales Hierarchy</b>.",
      "<b>Someone leaves:</b> open their User → untick <b>Enabled</b> → Save. Delete their CRM Territory <b>User Permission</b>. Ask Dr Jay to move their open leads. Free their Exotel number (Exotel admin → Someone leaves).",
      "<b>Exotel number changes</b> (spam swap): open their CRM Telephony Agent and update <b>Exotel Number</b>. Save."
     ],
     "tip": "Never delete a user who has worked on leads. Untick Enabled instead, so their history stays."
    },
    {
     "id": "voip",
     "title": "Switch a counsellor to VOIP (2 min)",
     "intro": "With VOIP, calls ring on the counsellor's computer, in the browser, instead of their mobile. Two changes: one in Exotel, one in the CRM desk.",
     "video": "exotel-voip",
     "steps": [
      "<b>Exotel (admin):</b> my.in.exotel.com → <b>Co-workers and Groups</b> → gear icon on the counsellor's card → <b>Device Type: SIP</b> → <b>OK</b>. Their availability switch stays ON.",
      "<b>CRM desk:</b> search <b>CRM Telephony Agent</b> → open the counsellor → <b>Device: Computer</b> → <b>Save</b>. Leave the mobile and Exotel numbers as they are.",
      "<b>Counsellor, own Exotel login:</b> Call Settings → <b>VOIP</b>. Check VOIP Calling is Active and Browser Calling is ON.",
      "<b>First time only:</b> <b>Set Password</b> → type a VOIP password twice → <b>Change</b>.",
      "Turn the <b>switch at the top</b> of the Exotel page ON and click <b>Allow</b> when the browser asks for the microphone.",
      "Call from the CRM as usual. Use a headset. Keep the Exotel tab open and never refresh it during a call.",
      "<b>Back to mobile:</b> Exotel gear icon → <b>Number</b> → OK, and CRM Telephony Agent → <b>Device: Phone</b> → Save."
     ],
     "warn": "Make one test call from the CRM after switching. If the call still rings the mobile, or nothing rings, switch both settings back and tell Dr Jay."
    }
   ]
  },
  {
   "id": "training",
   "title": "Running a training",
   "summary": "How to run a one-to-one counsellor session on Teams.",
   "topics": [
    {
     "id": "session",
     "title": "A one-to-one session, step by step",
     "intro": "One counsellor at a time, one school at a time. About 15 counsellors in total.",
     "steps": [
      "<b>Before:</b> run the 5 readiness checks. Have a test lead ready.",
      "<b>Start:</b> Teams call, share your screen, open the <b>Train a counsellor</b> tab.",
      "<b>Exotel:</b> they share their screen and do the one-time setup. You check Through and From.",
      "<b>Test calls:</b> they call a test lead from the CRM; your phone or Dr Jay's rings.",
      "<b>CRM flow:</b> go module by module. Ask the question on each step.",
      "<b>Quiz:</b> end with the module quizzes, on their screen.",
      "<b>After:</b> email a short summary (what was covered, test call result, what to fix). Then move to the next counsellor."
     ],
     "tip": "First session: Thursday, Soumya (Kochi). Dr Jay joins the first few sessions; then you lead alone."
    },
    {
     "id": "screen-share",
     "title": "Using the training tab on screen share",
     "intro": "The Train a counsellor tab is made for screen sharing.",
     "steps": [
      "Click <b>Full screen</b> so only the lesson shows.",
      "Use the <b>→</b> and <b>←</b> keys (or Next / Back) to move.",
      "Each step: play the clip, read the steps aloud, then ask the question at the bottom.",
      "Let the counsellor answer first. Click <b>Show answer</b> after."
     ]
    },
    {
     "id": "email-summary",
     "title": "Training summary email (template)",
     "intro": "Send this after every session.",
     "extra": "trainingemail",
     "steps": []
    }
   ]
  }
 ],
 "STATUS_TABLE": [
  [
   "New",
   "Enquiry",
   "Nobody has spoken to the family yet. Call quickly."
  ],
  [
   "Contacted",
   "Enquiry",
   "A real conversation happened. The counsellor sets it by hand after a connected call (the dialler sets it for connected dialler calls)."
  ],
  [
   "Visit Scheduled",
   "Enquiry",
   "A visit is booked. Booking hands the family to the school counsellor."
  ],
  [
   "Visit Done",
   "Enquiry",
   "The family came for the visit."
  ],
  [
   "Junk",
   "Enquiry (end)",
   "Not a real enquiry: wrong number, job seeker, test, duplicate. Reason needed."
  ],
  [
   "Lost",
   "Enquiry (end)",
   "A real family who will not join (other school, fees, distance). Reason needed."
  ],
  [
   "Application Submitted",
   "Application",
   "Start Application was clicked. Family is applying."
  ],
  [
   "Application Fee Paid",
   "Application",
   "Application fee received. Amount entered in the pop-up."
  ],
  [
   "Documents Submitted",
   "Application",
   "All documents checked."
  ],
  [
   "Admission Letter Released",
   "Application",
   "Offer / admission letter given."
  ],
  [
   "Blocking Fee Paid",
   "Application",
   "Seat blocked with the blocking fee."
  ],
  [
   "Enrolled",
   "Application (won)",
   "Admission done."
  ],
  [
   "Waitlisted",
   "Application",
   "No seat now; on the waiting list."
  ],
  [
   "Rejected",
   "Application (end)",
   "School could not offer a seat."
  ],
  [
   "Withdrawn",
   "Application (end)",
   "Family pulled out. Lost reason needed."
  ]
 ],
 "VIEWS_TABLE": [
  [
   "Fresh leads",
   "My New leads still waiting for a first response.",
   "First thing every morning"
  ],
  [
   "Leads not called",
   "My New leads with no call attempt yet.",
   "Clear it every day"
  ],
  [
   "DNP Leads",
   "My leads whose last call was \"Did not pick up\".",
   "Call again at a different time"
  ],
  [
   "Today's followup",
   "My tasks due today.",
   "Work through all of them"
  ],
  [
   "Missed Follow-up",
   "My tasks whose due time has passed.",
   "Clear it every day"
  ],
  [
   "Hot & Warm Leads",
   "Leads marked Hot or Warm.",
   "Push to visit / application"
  ],
  [
   "Visits today",
   "Visits booked for today.",
   "Confirm in the morning"
  ],
  [
   "Visit Scheduled",
   "Leads with a visit booked.",
   "Remind the day before"
  ],
  [
   "Visit Completed",
   "Leads who visited.",
   "Push to application"
  ],
  [
   "Visit No show",
   "Booked visit date passed, family did not come.",
   "Rebook the visit"
  ],
  [
   "Application Submitted",
   "Applications at the first stage.",
   "Chase the application fee"
  ],
  [
   "Calls done today",
   "Every call made today.",
   "Check the day's work"
  ]
 ],
 "FAQ": [
  [
   "\"My call is not connecting.\"",
   "Check Exotel Inbox. \"Client unanswered\" = they did not pick up their own phone. Check their number shows ON and the CRM telephony agent has the right numbers."
  ],
  [
   "\"Parent sees a different number.\"",
   "Their From in CALL → Advanced is wrong, or the flow is on another ExoPhone. Fix From; check ExoPhones."
  ],
  [
   "\"Parents say my number shows spam.\"",
   "Swap the ExoPhone (Exotel admin → Number marked as spam)."
  ],
  [
   "\"My call does not show on the enquiry.\"",
   "Exotel logs every CRM call on the enquiry by itself within a minute or two. If it never shows, check the Exotel Inbox, then send Dr Jay the enquiry ID and the call time."
  ],
  [
   "\"My note went on the wrong lead.\"",
   "Happens when two calls overlap. Send Dr Jay the lead ID and time; do not delete anything."
  ],
  [
   "\"I can't see a lead.\"",
   "Counsellors see only their campus. Check the campus on the lead with Dr Jay."
  ],
  [
   "\"I can't log in to the CRM.\"",
   "Check they use their GEMS email. If still stuck, email Dr Jay to reset."
  ],
  [
   "\"Coordinator feedback / marks / reports?\"",
   "Not CRM. That goes to MyClassboard (ERP)."
  ],
  [
   "\"I added the discount after starting the application.\"",
   "Discounts belong on the enquiry, before Start Application. Note the ID and amounts and tell Dr Jay; don't change past payments yourself."
  ],
  [
   "\"The fee grid shows an old tuition figure.\"",
   "Don't save a discount on it. Note the campus, grade and the figure shown, and escalate: the fee structure needs updating by the developers."
  ],
  [
   "\"Parents aren't picking up my calls.\"",
   "The Exotel number may be marked as spam. Check the Exotel Inbox, then swap the number (Exotel admin → Number marked as spam)."
  ],
  [
   "\"The family enrolled through a Microsoft Form.\"",
   "Forms are no longer used. Create or update the family in the CRM with fees, discounts and payments."
  ],
  [
   "\"Should I use New → Log a Call?\"",
   "No. The Exotel call is already logged. Open it on the enquiry, press edit, set outcome and intent, Update."
  ]
 ],
 "EMAIL_TEMPLATE": "To: Dr Jay Vora\nSubject: New CRM user live: <First name> <Last name>\n\nFirst name:\nLast name:\nGEMS email:\nPersonal mobile number:\nExotel official number:\nSchool / campus:",
 "TRAINING_EMAIL": "Subject: CRM + Exotel training done: <Counsellor>, <School>\n\nDate and time:\nCovered: Exotel setup, CRM home and views, calling and logging, lead details, visits, application and fees\nExotel check: Through = Gems Outbound <name>, From = <number>  (verified on screen)\nTest call from CRM: worked / did not work (what happened)\nQuiz scores:\nTo fix / follow up:\nNext session:",
 "ADMIN_QUIZZES": [
  {
   "id": "admin-exotel",
   "title": "Exotel admin quiz",
   "summary": "Adding counsellors, groups, flows, numbers, spam and leave.",
   "questions": [
    {
     "type": "order",
     "q": "Put the new-counsellor steps in order.",
     "items": [
      "Add the co-worker (INVITE)",
      "Counsellor gives a missed call to verify",
      "Create their one-person group",
      "Duplicate a Gems Outbound flow and point it to the group",
      "Attach an ExoPhone to the flow",
      "CRM telephony setup"
     ],
     "explain": "Person, verify, group, flow, number, CRM."
    },
    {
     "type": "single",
     "q": "In INVITE, which number goes in \"Mobile or Land-line Number\"?",
     "options": [
      "The counsellor's personal SIM",
      "Their official Exotel number",
      "The school landline"
     ],
     "answer": 0,
     "explain": "The personal SIM is where Exotel rings the counsellor."
    },
    {
     "type": "single",
     "q": "Which number does the parent see?",
     "options": [
      "The official Exotel number",
      "The counsellor's personal SIM",
      "080 4863 6969"
     ],
     "answer": 0,
     "explain": "Parents only ever see the official Exotel number."
    },
    {
     "type": "single",
     "q": "How does a new counsellor verify their number?",
     "options": [
      "Missed call from their personal SIM to 080 4863 6969",
      "Email Exotel",
      "Nothing is needed"
     ],
     "answer": 0,
     "explain": "A missed call (or a verification call) verifies the number."
    },
    {
     "type": "single",
     "q": "How many people are in a counsellor's own group?",
     "options": [
      "One: only that counsellor",
      "The whole school team",
      "Everyone in the Inbound team"
     ],
     "answer": 0,
     "explain": "One person, named after them."
    },
    {
     "type": "single",
     "q": "Best way to make a new counsellor's flow?",
     "options": [
      "Duplicate a working Gems Outbound flow and change name + group",
      "Build a new flow from zero",
      "Edit someone else's flow"
     ],
     "answer": 0,
     "explain": "Duplicate, rename, point to the new group, save."
    },
    {
     "type": "single",
     "q": "Inside the flow, where do you choose who gets the call?",
     "options": [
      "Connect → Dial Whom → Dial a user or group",
      "Greeting",
      "Create popup URL"
     ],
     "answer": 0,
     "explain": "Dial Whom decides which group rings."
    },
    {
     "type": "single",
     "q": "Where do you attach an official number to a flow?",
     "options": [
      "ExoPhones → Installed App",
      "Co-workers → INVITE",
      "Inbox"
     ],
     "answer": 0,
     "explain": "ExoPhones lists the numbers; pick the flow in Installed App."
    },
    {
     "type": "single",
     "q": "A counsellor's number is showing as spam to parents. What do you do?",
     "options": [
      "Move their flow to a free ExoPhone, tell them and Dr Jay the new number",
      "Delete the counsellor",
      "Ask them to use their personal phone"
     ],
     "answer": 0,
     "explain": "Swap the number in ExoPhones, then update From and the CRM."
    },
    {
     "type": "single",
     "q": "A counsellor goes on leave for a week. What do you change?",
     "options": [
      "Remove them from the Inbound group, add back on return",
      "Delete their flow",
      "Nothing"
     ],
     "answer": 0,
     "explain": "Out of Inbound while away; back in when they return."
    },
    {
     "type": "single",
     "q": "Where do inbound calls (parents calling back) go?",
     "options": [
      "The Inbound group: central team in Mumbai, voicemail if busy",
      "The counsellor's personal SIM always",
      "Nowhere"
     ],
     "answer": 0,
     "explain": "Inbound goes to the central counsellor team."
    },
    {
     "type": "single",
     "q": "Inbox shows \"Client unanswered\". What does it mean?",
     "options": [
      "The counsellor did not pick up their own phone",
      "The parent did not pick up",
      "The number is spam"
     ],
     "answer": 0,
     "explain": "Exotel rings the counsellor first; client = the counsellor's leg."
    },
    {
     "type": "multi",
     "q": "In the counsellor's own Exotel setup (CALL → Advanced), which two must be right? Select both.",
     "options": [
      "Through = Gems Outbound + their name",
      "From = their own official number",
      "Role = Admin",
      "Group = Inbound"
     ],
     "answer": [
      0,
      1
     ],
     "explain": "Through and From. Always check them on screen share."
    },
    {
     "type": "single",
     "q": "Running out of official numbers?",
     "options": [
      "Email Exotel to request more",
      "Re-use a working counsellor's number",
      "Use personal numbers"
     ],
     "answer": 0,
     "explain": "27 are provisioned; ask Exotel for more."
    }
   ]
  },
  {
   "id": "admin-crmdesk",
   "title": "CRM desk: users and telephony quiz",
   "summary": "Creating a user, roles, campus access, telephony agent and leavers.",
   "questions": [
    {
     "type": "order",
     "q": "Put the new CRM user steps in order.",
     "items": [
      "Create the user (Edit Full Form)",
      "Roles and modules",
      "Default app and first password",
      "Campus access (User Permission)",
      "CRM telephony agent",
      "Test call"
     ],
     "explain": "User, roles, login, campus, telephony, test."
    },
    {
     "type": "single",
     "q": "You click Add User and a small box opens. What next?",
     "options": [
      "Click Edit Full Form",
      "Save the small box",
      "Close it and use the CRM settings"
     ],
     "answer": 0,
     "explain": "The full form shows the ticks you must change."
    },
    {
     "type": "multi",
     "q": "For a new school counsellor, which two boxes do you untick on the first screen? Select both.",
     "options": [
      "Takes new enquiries",
      "Send Welcome Email",
      "Enabled",
      "Time Zone"
     ],
     "answer": [
      0,
      1
     ],
     "explain": "Untick both. Leave Enabled ticked."
    },
    {
     "type": "single",
     "q": "Why must Takes new enquiries be unticked for school users?",
     "options": [
      "Otherwise enquiries from every campus start going to them",
      "Otherwise they cannot log in",
      "It turns off their phone"
     ],
     "answer": 0,
     "explain": "That box puts them in the central round robin."
    },
    {
     "type": "multi",
     "q": "Which roles does a school counsellor get? Select all.",
     "options": [
      "Sales User",
      "GEMS Campus Head",
      "System Manager",
      "GEMS Central Counsellor"
     ],
     "answer": [
      0,
      1
     ],
     "explain": "Sales User + GEMS Campus Head."
    },
    {
     "type": "single",
     "q": "A school counsellor cannot mark a family Enrolled or release the admission letter. Most likely?",
     "options": [
      "GEMS Campus Head role is missing",
      "Their Exotel number is wrong",
      "Send Welcome Email was unticked"
     ],
     "answer": 0,
     "explain": "GEMS Campus Head unlocks letters and Enrolled."
    },
    {
     "type": "single",
     "q": "Which roles does a central team counsellor get?",
     "options": [
      "Sales User + GEMS Central Counsellor",
      "Sales Manager + GEMS Campus Head",
      "System Manager"
     ],
     "answer": 0,
     "explain": "Central team: Sales User + GEMS Central Counsellor, no campus permission."
    },
    {
     "type": "single",
     "q": "In Allow Modules, what do you leave ticked?",
     "options": [
      "Only FCRM and Frappe Whatsapp",
      "Everything",
      "Nothing at all"
     ],
     "answer": 0,
     "explain": "Unselect All, then tick those two."
    },
    {
     "type": "single",
     "q": "What is the Default App for every counsellor?",
     "options": [
      "crm",
      "insights",
      "Blank"
     ],
     "answer": 0,
     "explain": "crm, so they land in the CRM after login."
    },
    {
     "type": "single",
     "q": "How does a school user get to see their campus's families?",
     "options": [
      "User Permission: Allow CRM Territory, For Value = their campus",
      "A role called Campus",
      "Tick Takes new enquiries"
     ],
     "answer": 0,
     "explain": "Campus access is a User Permission on CRM Territory."
    },
    {
     "type": "single",
     "q": "After you save the telephony agent, Device shows Computer. What do you do?",
     "options": [
      "Change it to Phone and save again",
      "Leave it",
      "Delete the agent"
     ],
     "answer": 0,
     "explain": "Always Phone."
    },
    {
     "type": "single",
     "q": "The sheet says the Exotel number is 092-288-31897. What do you type?",
     "options": [
      "09228831897",
      "9228831897",
      "092-288-31897"
     ],
     "answer": 0,
     "explain": "Keep the leading 0, drop the dashes."
    },
    {
     "type": "single",
     "q": "A counsellor leaves GEMS. What do you do in the CRM?",
     "options": [
      "Untick Enabled, delete their campus permission, ask Dr Jay to move their leads",
      "Delete the user",
      "Nothing"
     ],
     "answer": 0,
     "explain": "Disable, remove campus access, move leads. Never delete a user who worked on leads."
    }
   ]
  },
  {
   "id": "admin-crm",
   "title": "CRM admin and sales flow quiz",
   "summary": "Telephony setup, statuses, views and who does what.",
   "questions": [
    {
     "type": "single",
     "q": "Who creates a new CRM user?",
     "options": [
      "You, from the CRM desk (User, Add User, Edit Full Form)",
      "The counsellor themselves",
      "Exotel, automatically"
     ],
     "answer": 0,
     "explain": "You create it from the desk, then email Dr Jay that the user is live."
    },
    {
     "type": "multi",
     "q": "Which details go in the new-user email to Dr Jay? Select all.",
     "options": [
      "First and last name",
      "GEMS email",
      "Personal mobile",
      "Exotel number",
      "School / campus",
      "Date of birth"
     ],
     "answer": [
      0,
      1,
      2,
      3,
      4
     ],
     "explain": "Name, email, personal number, Exotel number, campus."
    },
    {
     "type": "single",
     "q": "In the CRM telephony agent, what is Device?",
     "options": [
      "Phone",
      "Computer",
      "Browser"
     ],
     "answer": 0,
     "explain": "Always Phone."
    },
    {
     "type": "single",
     "q": "Which phone number is marked Primary in the telephony agent?",
     "options": [
      "The counsellor's personal SIM",
      "The school landline",
      "Dr Jay's number"
     ],
     "answer": 0,
     "explain": "Personal SIM, Is Primary ticked; Exotel Number holds the official number."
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
    },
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
     "explain": "This is the order every application follows."
    },
    {
     "type": "single",
     "q": "A family is a real enquiry but chose another school. Status?",
     "options": [
      "Lost",
      "Junk",
      "Contacted"
     ],
     "answer": 0,
     "explain": "Real family who won't join = Lost, with a reason."
    },
    {
     "type": "single",
     "q": "The number belongs to someone looking for a job. Status?",
     "options": [
      "Junk",
      "Lost",
      "New"
     ],
     "answer": 0,
     "explain": "Not a real enquiry = Junk."
    },
    {
     "type": "single",
     "q": "What moves an enquiry from New to Contacted?",
     "options": [
      "The counsellor, by hand, after a real conversation",
      "Opening the enquiry",
      "Any call attempt"
     ],
     "answer": 0,
     "explain": "The call log outcome does not change the status."
    },
    {
     "type": "single",
     "q": "Which view shows a counsellor's New leads not yet called?",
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
     "q": "Which view shows leads whose last call was not picked up?",
     "options": [
      "DNP Leads",
      "Fresh leads",
      "Visits today"
     ],
     "answer": 0,
     "explain": "DNP = Did Not Pick up."
    },
    {
     "type": "single",
     "q": "A coordinator wants to log a joined student's term feedback. Where?",
     "options": [
      "MyClassboard (ERP)",
      "The CRM lead notes",
      "Exotel"
     ],
     "answer": 0,
     "explain": "The CRM is for admissions only."
    },
    {
     "type": "single",
     "q": "Which CRM change do you own as admin?",
     "options": [
      "New users, their roles, campus access and telephony agent",
      "Editing any lead's fees",
      "Changing public views"
     ],
     "answer": 0,
     "explain": "Users and telephony are yours. Anything else only with Dr Jay's OK."
    },
    {
     "type": "order",
     "q": "Put the journey in order.",
     "items": [
      "Call and update the call log",
      "New → Contacted",
      "Book a visit",
      "Visit Done",
      "Fees + discount on the enquiry",
      "Start Application",
      "Enrolled"
     ],
     "explain": "Fees go in after Visit Done, before Start Application."
    },
    {
     "type": "single",
     "q": "A counsellor's Exotel call is not on the enquiry after 10 minutes. What do you do?",
     "options": [
      "Check the Exotel Inbox, then send Dr Jay the enquiry ID and time",
      "Ask them to Log a Call by hand",
      "Create a new enquiry"
     ],
     "answer": 0,
     "explain": ""
    },
    {
     "type": "single",
     "q": "When does the counsellor enter fees and discount?",
     "options": [
      "On the enquiry, after Visit Done, before Start Application",
      "After enrolment",
      "On the application"
     ],
     "answer": 0,
     "explain": ""
    }
   ]
  }
 ]
};
