/* WhatsApp from the CRM (added 3 Dec 2026). Inserted after "Calling and logging a lead".
   Same format as content.js. Clips: assets/video/v-whatsapp-<lesson id>.mp4, recorded on the live CRM
   with the test family (Priya Demo / Aarav Demo); every send was blocked in the browser, nothing went to WhatsApp. */
(function () {
  const C = window.GCT_CONTENT;

  const WHATSAPP = {
    id: "whatsapp",
    title: "WhatsApp from the CRM",
    summary: "Message parents on WhatsApp from the GEMS admissions number: the 24-hour rule, approved templates, replying, ticks and what to do when a message fails.",
    minutes: 15,
    lessons: [
      {
        id: "why",
        title: "WhatsApp a parent from the CRM",
        intro: "Watch: every enquiry has a WhatsApp tab. Messages go from the official GEMS admissions number, not your phone.",
        steps: [
          "Open the family's enquiry (or application).",
          "Click the <b>WhatsApp</b> tab, next to Attachments.",
          "Your messages are on the <b>right</b>. The parent's replies are on the <b>left</b>.",
          "Every message is <b>saved on the enquiry</b>, so anyone who picks up this family later can see what was said."
        ],
        warn: "Never use your personal WhatsApp for parents. Use the CRM so the chat is on the GEMS number and saved on the enquiry.",
        check: { type: "single", q: "You want to WhatsApp a parent about their enquiry. How?", options: ["From the WhatsApp tab on their enquiry in the CRM", "From my personal WhatsApp", "From a colleague's phone"], answer: 0, explain: "The CRM sends from the GEMS admissions number and saves the chat on the enquiry." }
      },
      {
        id: "rule24",
        title: "The 24-hour rule",
        intro: "Watch: WhatsApp lets you type your own message only for 24 hours after the parent's last message.",
        steps: [
          "The parent wrote to you <b>in the last 24 hours</b>? Type your reply in the box at the bottom.",
          "The parent has <b>not written in the last 24 hours</b>, or <b>never wrote at all</b>? A typed message <b>fails</b>. Send an approved <b>template</b> instead.",
          "The 24 hours start again every time the parent sends a message.",
          "So the <b>first message to a new family is always a template</b>."
        ],
        remember: "Typed message = only inside 24 hours of the parent's last message. Template = any time.",
        check: { type: "single", q: "A new enquiry came in this morning. The parent has never messaged GEMS on WhatsApp. What can you send?", options: ["A template, such as Admissions Enquiry Received", "A typed message in my own words", "Nothing at all"], answer: 0, explain: "The parent has not written in the last 24 hours, so only a template will reach them." }
      },
      {
        id: "template",
        title: "Send a template",
        intro: "Watch: templates are messages already approved by WhatsApp. The CRM fills in the parent's name.",
        steps: [
          "In the WhatsApp tab, click <b>Send Template</b>.",
          "Type <b>Admissions</b> in the search box.",
          "<b>Read the card first.</b>",
          "Click the card. It is <b>sent to the parent at once</b>, with their name filled in.",
          "The message now shows in the chat."
        ],
        warn: "Clicking a template card sends it straight away. There is no preview and no undo. Read the card before you click.",
        check: { type: "single", q: "What happens when you click a template card?", options: ["It is sent to the parent at once", "It opens a preview to edit", "It is saved as a draft"], answer: 0, explain: "One click sends it. Read the card first." }
      },
      {
        id: "which",
        title: "Which template, when",
        intro: "Watch: use the Admissions templates, each at its own step.",
        steps: [
          "<b>Admissions Enquiry Received</b>: after a new enquiry, for example when the parent did not pick up your call.",
          "<b>Admissions Visit Scheduled</b>: right after you <b>Book a visit</b>. Book the visit first: the template takes the visit date and time from the booking.",
          "On an <b>application</b>: <b>Admissions Offer Released</b>, <b>Admissions Offer Expiring</b> and <b>Admissions Enrolled</b>. Check the dates on the application first.",
          "<b>Launch, event (Experience Day) and referral templates</b> are sent by the CRM team to many families at once. Don't send them yourself.",
          "Never click <b>Create New Template</b>. New templates are made by the CRM team and approved by WhatsApp."
        ],
        remember: "Book the visit first, then send Visit Scheduled. Otherwise the date and time in the message are blank.",
        check: { type: "single", q: "You just booked a visit for Saturday 10 am. Which template?", options: ["Admissions Visit Scheduled", "Admissions Enquiry Received", "An Experience Day invite"], answer: 0, explain: "Visit Scheduled, sent after the booking so the date and time fill in." }
      },
      {
        id: "reply",
        title: "Reply to a parent",
        intro: "Watch: when the parent writes to you, answer in your own words.",
        steps: [
          "Click in the box at the bottom: <b>Type your message here</b>.",
          "Type a <b>short, polite</b> reply.",
          "Press <b>Enter</b> to send.",
          "The <b>+</b> button attaches a file (for example a brochure). The smiley adds an emoji.",
          "If the parent asks something you cannot answer on chat, <b>call them</b>."
        ],
        remember: "Typing works only inside the 24 hours after the parent's last message.",
        check: { type: "single", q: "The parent wrote 2 hours ago asking for the visit timings. What do you do?", options: ["Type a short reply in the box and press Enter", "Wait for them to call", "Send the Enrolled template"], answer: 0, explain: "They wrote within 24 hours, so you can reply in your own words." }
      },
      {
        id: "notify",
        title: "When a parent replies",
        intro: "Watch: the CRM tells you when a parent replies on WhatsApp.",
        steps: [
          "A parent's reply shows under <b>Notifications</b> (left side), with the enquiry number.",
          "Click the notification. The family opens <b>straight on the WhatsApp tab</b>.",
          "Reply quickly, <b>while the 24-hour window is open</b>.",
          "Check Notifications several times a day."
        ],
        check: { type: "single", q: "Where do you see that a parent replied on WhatsApp?", options: ["Notifications, on the left of the CRM", "Only on my phone", "In the Calls tab"], answer: 0, explain: "Notifications lists each WhatsApp reply with its enquiry." }
      },
      {
        id: "ticks",
        title: "Ticks and failed messages",
        intro: "Watch: the ticks next to the time tell you what happened to each message.",
        steps: [
          "<b>One grey tick</b>: sent.",
          "<b>Two grey ticks</b>: delivered to the parent's phone.",
          "<b>Two blue ticks</b>: read by the parent.",
          "<b>failed</b> (red): it did not reach the parent. Usually: the 24 hours had passed, the number is not on WhatsApp, or WhatsApp is limiting promotional messages to this parent.",
          "If a message fails, <b>don't keep resending</b>. Call the parent from the CRM. If they then message you on WhatsApp, you can reply for the next 24 hours."
        ],
        warn: "Resending a failed message does not help. Call instead.",
        check: { type: "single", q: "Your typed message shows failed. The parent last wrote 3 days ago. What now?", options: ["Call the parent from the CRM (or send a template)", "Send the same message five more times", "Message them from my own phone"], answer: 0, explain: "The 24 hours had passed. Call, or send an approved template." }
      },
      {
        id: "rules",
        title: "Four simple rules",
        intro: "Watch: a quick recap before you start.",
        steps: [
          "<b>One.</b> Read the card before you click a template. It sends at once.",
          "<b>Two.</b> Send each template only once. No reply? Call. Don't send it again.",
          "<b>Three.</b> After a WhatsApp chat, update the enquiry just like after a call: status, next contact date and a note.",
          "<b>Four.</b> Never use your personal WhatsApp for parents, and never send messages in bulk. Bulk messages go out only from the CRM team."
        ],
        check: { type: "multi", q: "Which of these are right? Select all.", options: ["Read the template card before clicking", "Send each template only once", "Update the enquiry after a WhatsApp chat", "Send the Experience Day invite to all my leads myself"], answer: [0, 1, 2], explain: "Bulk and event messages go out only from the CRM team." }
      }
    ],
    bank: [
      { type: "single", q: "Which number do CRM WhatsApp messages go from?", options: ["The official GEMS admissions number", "My personal number", "The school landline"], answer: 0, explain: "Every message goes from the GEMS admissions WhatsApp number." },
      { type: "single", q: "When can you type your own WhatsApp message to a parent?", options: ["Within 24 hours of the parent's last message", "Any time", "Only on weekends"], answer: 0, explain: "The 24-hour window opens each time the parent writes." },
      { type: "single", q: "The parent has never messaged GEMS on WhatsApp. What is the first message you can send?", options: ["An approved template", "A typed message", "A voice note"], answer: 0, explain: "Without a message from the parent in the last 24 hours, only templates reach them." },
      { type: "single", q: "You click a template card by mistake. What happens?", options: ["It is already sent to the parent", "Nothing until I press Send", "It goes to my manager first"], answer: 0, explain: "Cards send at once. Always read before clicking." },
      { type: "single", q: "Why book the visit BEFORE sending Visit Scheduled?", options: ["The template takes the date and time from the booking", "It is faster", "It does not matter"], answer: 0, explain: "No booking means blank date and time in the message." },
      { type: "single", q: "The family has received the admission letter. Which template reminds them that the seat is held until a date?", options: ["Admissions Offer Expiring", "Admissions Enquiry Received", "Admissions Visit Scheduled"], answer: 0, explain: "Offer Expiring reminds them to pay the blocking fee before the date." },
      { type: "single", q: "Who sends Experience Day and launch invites?", options: ["The CRM team, to many families at once", "Each counsellor, to their own leads", "The parent"], answer: 0, explain: "Event and bulk messages go out only from the CRM team." },
      { type: "single", q: "What does Create New Template do, and should you click it?", options: ["Makes a new template; no, the CRM team does that", "Sends a test; yes", "Nothing; it is safe"], answer: 0, explain: "New templates are made by the CRM team and approved by WhatsApp." },
      { type: "single", q: "Two blue ticks under your message mean…", options: ["The parent has read it", "It failed", "It is still sending"], answer: 0, explain: "Blue = read. Grey = sent or delivered." },
      { type: "single", q: "Two grey ticks mean…", options: ["Delivered, not read yet", "Read", "Failed"], answer: 0, explain: "Delivered to the phone, not yet read." },
      { type: "multi", q: "Why might a WhatsApp message fail? Select all.", options: ["The 24 hours since the parent's last message had passed", "The number is not on WhatsApp", "WhatsApp is limiting promotional messages to this parent", "The parent's name is long"], answer: [0, 1, 2], explain: "These are the three common reasons." },
      { type: "single", q: "A message failed. What is the best next step?", options: ["Call the parent from the CRM", "Resend it again and again", "Use my personal WhatsApp"], answer: 0, explain: "Call. If the parent then messages you, you can reply for 24 hours." },
      { type: "single", q: "How do you know a parent has replied on WhatsApp?", options: ["A notification under Notifications", "An SMS from the parent", "I don't; I check every lead"], answer: 0, explain: "Click the notification to open the family on the WhatsApp tab." },
      { type: "order", q: "Put these in order for a new family.", items: ["Send Admissions Enquiry Received", "Parent replies on WhatsApp", "Type your reply within 24 hours", "Book a visit", "Send Admissions Visit Scheduled"], explain: "Template first, reply in the window, book, then confirm with Visit Scheduled." },
      { type: "single", q: "You had a WhatsApp chat and the parent agreed to visit. What else do you do?", options: ["Update the enquiry: status, next contact and a note", "Nothing, the chat is enough", "Forward the chat to my phone"], answer: 0, explain: "Update the enquiry just like after a call." }
    ]
  };

  const i = C.MODULES.findIndex((m) => m.id === "calling");
  C.MODULES.splice(i >= 0 ? i + 1 : C.MODULES.length, 0, WHATSAPP);
})();
