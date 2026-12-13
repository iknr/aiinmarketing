#!/usr/bin/env node
/* Generates the course pages and the city pages from tools/seo-pages-data.js.
 *   node tools/build-seo-pages.js        writes the HTML files; then run scripts/inject-gtm.js
 * Output files (committed): digital-marketing-course/index.html, digital-marketing-course/<city>.html,
 * ai-digital-marketing-course.html, vibe-marketing-course.html, digital-marketing-course-online.html.
 * Edit the data or this template, never the generated HTML by hand (the next run would overwrite it). */
'use strict';
const fs = require('fs');
const path = require('path');
const { CITIES } = require('./seo-pages-data.js');
const ROOT = path.resolve(__dirname, '..');
const SITE = 'https://aiinmarketing.in';
const DATE = '2026-11-18';
const OG = SITE + '/wp-content/uploads/2026/11/best-digital-marketing-courses-india-2026-how-to-choose-banner.png';
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rs = (s) => s.replace(/₹/g, '&#8377;').replace(/’/g, '&rsquo;');
const GTM = fs.readFileSync(path.join(ROOT, 'about.html'), 'utf8').split('<meta charset')[0].replace(/^<!DOCTYPE html>\s*<html[^>]*>\s*<head>\s*/i, '');

const FEE_TABLE = `<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Type of program</th><th>Length</th><th>Listed fee</th></tr></thead><tbody>
<tr><td>Placement-led bootcamps</td><td>4 to 7 months</td><td>&#8377;1.05 lakh to &#8377;1.64 lakh</td></tr>
<tr><td>Institute certification courses</td><td>3 to 6 months</td><td>&#8377;48,000 to &#8377;75,000</td></tr>
<tr><td>Short bootcamps</td><td>3 months</td><td>&#8377;25,000</td></tr>
<tr class="aimb-hot"><td><strong>AIM by Adsmentor</strong></td><td>12 weeks, live projects, agency internship included, EMI options</td><td><strong>&#8377;5,999</strong>, or <strong>&#8377;9,999</strong> with full tool access</td></tr>
</tbody></table></div>
<p class="aimb-small">Ranges come from public fee listings for 10 programs, checked October 2026. Fees change, so check each provider before you decide. The two AIM plans differ only in tool access and live ad experience (Claude, Semrush, Gemini Pro, Google AI Pro, Ahrefs, SpyFu, Ubersuggest and Canva).</p>`;


const COMPARE = `<h2 id="aim-vs-academies">AIM compared with other academies: fees</h2>
<p>This table uses public fee listings collected by our team on 3 November 2026. Fees and programs change, so confirm each number with the provider before you decide. We run AIM, so we are not neutral. The full table and notes are in the <a href="/blogs/best-digital-marketing-courses-india-2026-how-to-choose">guide to choosing a course</a>.</p>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Provider</th><th>Program in the listing</th><th>Listed fee</th><th>Compared with AIM&rsquo;s fee</th></tr></thead><tbody><tr class="aimb-hot"><td><strong>AIM (us)</strong></td><td>AI in all 9 modules, live projects, 1-on-1 doubt sessions in 4 languages, EMI options, 1-month agency internship, tool access in the ₹9,999 plan</td><td>₹5,999, or ₹9,999 with tools</td><td>Baseline</td></tr><tr><td><strong>Digital Academy 360</strong></td><td>Bangalore programs</td><td>₹1,35,000 to ₹3,30,000</td><td>about 22× to 55×</td></tr><tr><td><strong>Kraftshala</strong></td><td>Online, placement-linked</td><td>₹1,93,520 incl. GST</td><td>about 32×</td></tr><tr><td><strong>Bluetick Academy</strong></td><td>PCP ₹50,150, PGCP ₹89,680, ELEVATE ₹1,35,000</td><td>₹50,150 to ₹1,35,000 incl. GST</td><td>about 8× to 22×</td></tr><tr><td><strong>Web Marketing Academy</strong></td><td>Indiranagar</td><td>₹49,000 to ₹65,000 + GST</td><td>about 8× to 11×</td></tr><tr><td><strong>Digital Monk</strong></td><td>Bangalore</td><td>₹44,999 to ₹64,999 incl. taxes</td><td>about 7.5× to 11×</td></tr><tr><td><strong>NIDM</strong></td><td>BTM Layout, Bangalore</td><td>₹25,000 to ₹75,000</td><td>about 4× to 12.5×</td></tr><tr><td><strong>Indras Academy</strong></td><td>AI-Powered Digital Marketing Master Program (4 months); masterclasses ₹8,000 to ₹15,000</td><td>₹28,000 for the master program</td><td>about 4.7×</td></tr><tr><td><strong>Digital Kora</strong></td><td>BTM Layout and other locations</td><td>₹18,000 to ₹35,000</td><td>about 3× to 6×</td></tr><tr><td><strong>StraTechGy</strong></td><td>Vibe marketing AI powered, 3 months, online and Tamil Nadu centres. Tools not included in the fee</td><td>Check their page</td><td>Check with provider</td></tr><tr><td><strong>UpskillRocket</strong></td><td>Digital marketing programs. Tools not included in the fee</td><td>Check their page</td><td>Check with provider</td></tr><tr><td><strong>Digital Vidya</strong></td><td>Certified AI Digital Marketing Master</td><td>Varies by online cohort tier</td><td>Check with provider</td></tr><tr><td><strong>Learn Digital Academy</strong></td><td>Indiranagar</td><td>Varies by batch; contact the institute</td><td>Check with provider</td></tr></tbody></table></div>`;
const COMPARE_AI = `<h2 id="aim-vs-ai-vibe">AIM compared with other AI and vibe marketing courses: fees and benefits</h2>
<p>Details were checked on 1 December 2026 from each provider&rsquo;s public page and can change, so confirm them before you pay. See the <a href="/best-vibe-marketing-courses-india">full vibe marketing comparison</a>.</p>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Course</th><th>Length and format</th><th>Fee</th><th>Tools included in the fee</th><th>Ends with</th></tr></thead><tbody><tr><td><a href="/ai-digital-marketing-course">AIM AI and vibe marketing course</a></td><td>12 weeks, 100 to 120 hours of training, live online, Monday to Friday 8 to 10 pm IST</td><td>Published: &#8377;5,999 or &#8377;9,999</td><td>Yes, on your own email ID, listed by name (limited in the &#8377;5,999 plan, full in the &#8377;9,999 plan)</td><td>Live projects, 1-month agency internship, agency certificate. 1-on-1 doubt sessions in English, Hindi, Malayalam and Tamil. EMI options</td></tr><tr><td>Digital Academy 360, AI and vibe marketing</td><td>2 months, evening classes, 80+ hours, online or Bangalore centres</td><td>Courses starts from &#8377;15,000/-</td><td>Not included</td><td>Course certificate</td></tr><tr><td>StraTechGy, vibe marketing AI powered</td><td>3 months, online and Tamil Nadu centres</td><td>Check their page</td><td>Not included</td><td>Capstone project</td></tr><tr><td>UpskillRocket, digital marketing and AI courses</td><td>Check their page</td><td>Check their page</td><td>Not included</td><td>Check their page</td></tr><tr><td>Udemy, vibe coding for digital marketing</td><td>Self-paced, about 5 hours, 45 lectures</td><td>Set on Udemy</td><td>Not included</td><td>Check the Udemy listing</td></tr><tr><td>Lapaas, vibe marketing workshop</td><td>Recorded workshop in Hindi, built around one day of work</td><td>Check their page</td><td>Not included</td><td>A client-ready system you build during the workshop</td></tr></tbody></table></div>`;

const NAMED_HEAD = '<thead><tr><th>Course</th><th>Fee shown</th><th>Length and format</th><th>Tools, projects and support shown</th><th>Ends with</th></tr></thead>';
const namedRow = (r, hot) => '<tr' + (hot ? ' class="aimb-hot"' : '') + '>' + r.map((c, i) => i === 0 ? '<td><strong>' + c + '</strong></td>' : '<td>' + c + '</td>').join('') + '</tr>';
const NAMED_AIM = ['<a href="/digital-marketing-course-under-10000">AIM, AI digital marketing course (us)</a>', '₹5,999 (limited tool access) or ₹9,999 (full tool access). EMI instalments available', '12 weeks, 100 to 120 hours, live online, Monday to Friday 8 to 10 pm IST', 'Paid pro tools on your own student email ID, included in the ₹9,999 fee and named on the fee page. Live client projects. 1-on-1 doubt sessions in English, Hindi, Malayalam and Tamil. Trainers with industry experience', '1-month agency internship, agency certificate, 7-day money-back guarantee'];
const NAMED_LOW = [
  ['Internshala Trainings, Digital Marketing Course with AI', 'Offer price that changes: ₹554 to ₹799 seen on 3 December 2026; regular ₹999 to ₹1,999', '8 weeks of access, mostly recorded and self-paced, 180+ videos', 'AI tools taught in the lessons; 5 assignments and 1 capstone project', 'Internshala and NSDC / Skill India certificates, placement application assistance'],
  ['Skill India Digital Hub, Certificate Course in Digital Marketing (Reliance Foundation Skilling Academy)', 'Free, as listed on the portal', '140 hours, online', 'Not listed', 'Reliance Foundation and NSDC certificate after an assessment'],
  ['HubSpot Academy, Digital Marketing Certification', 'Free', 'About 4 hours, self-paced', 'Not listed', 'Free HubSpot certification'],
  ['Great Learning Academy, Introduction to Digital Marketing', 'Free', '3.75 hours, self-paced', 'Not listed', 'Certificate of completion'],
  ['Google Digital Marketing and E-commerce Certificate (Coursera)', 'Coursera subscription; the page shows a US$ price', '7 courses, 240 hours, about 6 months at 10 hours a week, self-paced', 'Hands-on projects using tools such as Canva, Mailchimp and Shopify', 'Google certificate'],
  ['Udemy, The Complete Digital Marketing Course, 12 Courses in 1', 'Set and often discounted by Udemy', '20+ hours of video, self-paced', 'Not listed', 'Certificate of completion'],
  ['AISECT Learn, digital marketing courses', '₹2,499 (Bootcamp), ₹9,999 (Advance Certificate with AI Tools), ₹14,999 (Expert Program)', 'Self-paced; the Expert Program is blended', 'Advance Certificate lists an internship module and AI tools webinars', 'Shareable certificate'],
  ['Direction One, Free Digital Marketing Course', 'Free', 'Self-paced, Hindi and English', 'Not listed', 'Certificate step on its page']
];
const NAMED_INST = [
  ['NIIT, Digital Marketing with GenAI Advanced Program', '₹65,000 + 18% GST', 'About 24 weeks, online, mentor-led', 'Practice on tools used in live work settings', 'NIIT certificate, placement assistance'],
  ['IIDE, Advanced and Professional Certification with Gen AI', '₹2,25,000 and ₹2,75,000 on its page; EMI from ₹15,575 and ₹19,469 a month', '4 and 6 months, online', 'Hands-on use of 25+ and 35+ tools in class, 1-on-1 mentoring, 3 and 4 projects, 5-day campus immersion. Personal pro-tool licences not stated as included', '5 and 6 certificates, career growth assistance'],
  ['Bluetick Academy, PCP, PGCP and ELEVATE', '₹50,150, ₹89,680 and ₹1,35,000 including GST (checked 3 November 2026); no-cost EMI shown', '3, 5 and 7 months, up to 268 hours', '3 live client projects in 90 days on the longer tracks', 'Placement support wording on its page'],
  ['NIDM, AI Digital Marketing course', '₹25,000 to ₹75,000 in listings (checked 3 November 2026); no fee on the page we read', '4 months, 100 hours of practical training, live instructor-led', '100+ tools covered in class, 55+ modules, 2 years of student support. Personal pro-tool licences not stated as included', 'Course certificate'],
  ['Henry Harvin, Digital Marketing Masterclass and Advanced courses', 'Check with provider', '126 hours and 144 hours of live online sessions', '42 and 48 hours of live doubt-solving, project facility, 1-year membership', 'Henry Harvin and NSDC certificates'],
  ['Digital Vidya, Certified AI Digital Marketing Master', '₹45,000 on its blog; check with provider', '6 months, live online, evenings', 'Two assignments need your own ad budget (₹1,000 Google Ads, ₹500 Meta)', 'NSDC-approved certificate'],
  ['WsCube Tech, AI-Powered Digital Marketing', 'Check with provider', '20 weeks, 112+ live hours', '20+ projects, mentorship', 'Certificate'],
  ['Win In Life Academy, Advanced Diploma in Digital Marketing + AI Essentials', 'Check with provider', '6 months', 'IBM guided labs', 'Diploma and placement support wording'],
  ['PW Skills, Digital Marketing with AI', '₹35,000', '3 months, 125+ hours', 'Tools listed on the page', 'Course certificate'],
  ['Masai School, Digital Marketing', 'Pay-after-placement model on its page; the IIM Trichy programme shows ₹85,000 + GST upfront', '6 months, online', 'Not listed in what we read', 'IIM certificate on those programmes'],
  ['IIM Tiruchirappalli, Digital Marketing with Applied AI', '₹85,000 + GST (2025 batch page)', '6 months, online, Saturdays', 'Not listed', 'IIM Tiruchirappalli certificate'],
  ['IIM Calcutta, Digital and AI-Driven Marketing (DigiAIM)', '₹2,90,000 + GST (checked 13 December 2026); needs a graduate with at least 2 years of work experience', '6 months, online, Saturdays', 'Simulations and a capstone project', 'IIM Calcutta programme certificate'],
  ['Great Learning, PG Program in Strategic Digital Marketing (with Great Lakes Executive Learning)', '₹1,25,000 + GST on its fees page (checked 13 December 2026)', '6 months, online', 'Not listed in what we read', 'Advanced Certificate from Great Lakes Executive Learning'],
  ['ASAP Kerala (Government of Kerala), Digital Marketing Programme', '₹18,000', '120 hours over 3 months, online', 'Not listed', 'Certificate, placement grooming'],
  ['Other low-fee names that appear in search answers: Pantech, Skillgenic, Smart Marketing Zone, GRN Digital Academy, MXSII, V-Leads', 'No fee page we could read; check with each provider', 'Check with provider', 'Check with provider', 'Check with provider']
];
const COMPARE_NAMED = `<h2 id="aim-vs-named-courses">Digital marketing courses in India compared: fees, length and what is included</h2>
<p>Checked on 3 December 2026 from each provider&rsquo;s public pages. Fees and offers change, so confirm them before you pay. We run AIM, so we are not neutral. &ldquo;Not listed&rdquo; means we did not find it on the page we read, and does not mean the provider leaves it out.</p>
<h3>Free and low-cost courses</h3>
<div class="aimb-tablewrap"><table class="aimb-table">${NAMED_HEAD}<tbody>${namedRow(NAMED_AIM, true)}${NAMED_LOW.map((r) => namedRow(r)).join('')}</tbody></table></div>
<h3>Institute and university programs</h3>
<div class="aimb-tablewrap"><table class="aimb-table">${NAMED_HEAD}<tbody>${namedRow(NAMED_AIM, true)}${NAMED_INST.map((r) => namedRow(r)).join('')}</tbody></table></div>
<p>Of the live, instructor-led programs in these tables that show a fee on their own pages, AIM&rsquo;s fee is the lowest. Other programs teach on tools in class; we did not find personal pro-tool licences stated as included in any other fee we read. AIM&rsquo;s fee page names each tool and the plan that includes it. AIM also gives a 7-day money-back guarantee, a 1-month agency internship, live client projects, 1-on-1 doubt sessions in four languages and EMI instalments. Compare each of these points with any course you are considering.</p>`;

const TR_HEAD = '<thead><tr><th>Provider and track</th><th>What the track covers</th><th>What you build or get</th><th>In the fee?</th></tr></thead>';
const trRow = (r, hot) => '<tr' + (hot ? ' class="aimb-hot"' : '') + '>' + r.map((c, i) => i === 0 ? '<td><strong>' + c + '</strong></td>' : '<td>' + c + '</td>').join('') + '</tr>';
const TR_AIM = [
  ['AIM, AI Generalist track (us)', 'Claude, Claude Code and MCP servers, so one person can do the work of a small team', 'Your own AI marketing assistant', 'Yes, both plans'],
  ['AIM, Marktech track (us)', 'GA4, Google Tag Manager, CRM stacks, n8n, Zapier and Make workflows, website and WhatsApp chatbots, CRO automations', 'A lead-to-CRM workflow with a working chatbot', 'Yes, both plans'],
  ['AIM, Branding and Content track (us)', 'Content engines that stay on brand', 'A brand kit and a 30-day AI-assisted content engine', 'Yes, both plans'],
  ['AIM, Performance and Growth track (us)', 'Ads, CRO and ecommerce growth', 'An ad-account audit and a CRO test plan', 'Yes, both plans']
];
const TR_OTHERS = [
  ['IIDE, Performance Marketing and Creative Strategy', 'Two specialisations on IIDE&rsquo;s own blog; the online courses are branded with a Generative AI specialisation', 'Check the programme page for outputs', 'Part of the programme fee (₹2,25,000 and ₹2,75,000 on its page)'],
  ['MICA with upGrad, Advanced Certificate in Digital Marketing and Communication', '5 specialisations across 2 tracks (beginner and advanced) on the MICA brochure; a core programme plus about 6 weeks per specialisation', 'Different projects in each track', 'Check with provider'],
  ['Simplilearn, Post Graduate Program in Digital Marketing', 'Electives such as blogging, affiliate marketing and B2B marketing', '5 capstone projects, 35+ tools', 'Check with provider'],
  ['NIDM, Bluetick Academy, Henry Harvin, NIIT, Digital Vidya, PW Skills, WsCube Tech', 'We did not find separate specialisation tracks on the pages we read; they list modules in one programme', 'Not listed as tracks', 'Check with provider']
];
const COMPARE_TRACKS = `<h2 id="aim-specialisation-tracks">Specialisation tracks compared</h2>
<p>AIM gives you four specialisation tracks in weeks 5 to 8, after the core modules, and all four are in the fee. The nine portfolio projects and the agency internship stay the same. The rows below were checked on 3 December 2026 from public pages. &ldquo;Not listed&rdquo; means we did not find it on the page we read.</p>
<div class="aimb-tablewrap"><table class="aimb-table">${TR_HEAD}<tbody>${TR_AIM.map((r) => trRow(r, true)).join('')}${TR_OTHERS.map((r) => trRow(r)).join('')}</tbody></table></div>
<p>Most programs either teach one path to everyone or sell advanced tracks as a separate step. When you compare, ask whether you can pick a track, what you build in it, and whether it costs extra.</p>`;
const COMPARE_ALL = COMPARE + '\n' + COMPARE_NAMED + '\n' + COMPARE_TRACKS;

const DIFF = (N) => `<h2 id="what-sets-aim-apart">What AIM does that most digital marketing courses${N ? ' in ' + N : ''} do not</h2>
<ul>
<li><strong>AI in every module, not one chapter.</strong> From week 1 you work with Claude, WordPress MCP, MCPs for ad accounts, CRO automations and chatbots.</li>
<li><strong>You work inside the real platforms.</strong> You log in and do the work yourself instead of watching a trainer&rsquo;s screen.</li>
<li><strong>A real agency month.</strong> Weeks 9 to 12 are client tasks at a partner agency with a weekly mentor check-in, and the certificate comes from the agency.</li>
<li><strong>Four specialisations, all included.</strong> AI Generalist, Marktech, Branding and Content, and Performance and Growth, with no add-on fee.</li>
<li><strong>Two openly listed fees, one training.</strong> &#8377;5,999 with limited tool access or &#8377;9,999 with full tool access. Only tool access and live ad experience differ.</li>
<li><strong>Doubts cleared 1-on-1, in your language.</strong> Live online classes come with 1-on-1 doubt clearance sessions in English, Hindi, Malayalam and Tamil, and EMI instalment options are available.</li>
<li><strong>Trainers you can check.</strong> Both trainers are practitioners with public profiles on the <a href="/about">about page</a>, so you can verify them before you pay.</li>
</ul>
<h2 id="compare-institutes">Choosing a digital marketing institute${N ? ' in ' + N : ''}: what to ask, and AIM&rsquo;s answers</h2>
<p>Put these seven questions to any institute or academy, including us, and get the answers in writing before you pay.</p>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>What to check</th><th>Ask any institute</th><th>AIM&rsquo;s answer</th></tr></thead><tbody>
<tr><td>Tools</td><td>Are the tools in the fee, or do you buy them yourself?</td><td>Listed by name. Limited access in the &#8377;5,999 plan, full access in the &#8377;9,999 plan, set up on your own email ID.</td></tr>
<tr><td>AI</td><td>Is AI in every module, or one chapter near the end? Ask for the week-by-week plan.</td><td>AI in all 12 weeks: Claude, WordPress MCP, MCPs for ad accounts, CRO automations and chatbots.</td></tr>
<tr><td>Trainers</td><td>Who teaches, which brands have they worked with, and what budgets have they run?</td><td>Four trainers with public LinkedIn profiles and &#8377;19 Cr+ combined media spend managed. Brands are named on the <a href="/about">about page</a>.</td></tr>
<tr><td>Cost of attending</td><td>What is the fee plus daily travel, rent and the working hours you lose${N ? ' crossing ' + N : ''}?</td><td>&#8377;5,999 or &#8377;9,999, live from home 8 to 10 pm IST. No commute, no relocation.</td></tr>
<tr><td>Fee in writing</td><td>Is the fee on the website, or only after a sales call?</td><td>Public on this site, paid only after the onboarding call, with EMI instalment options and a 7-day money-back guarantee.</td></tr>
<tr><td>Proof of work</td><td>Do you leave with a certificate only, or with work you can show?</td><td>Live projects, a 1-month agency internship, a live portfolio of 9 projects and an agency certificate.</td></tr>
<tr><td>Placement</td><td>Can they name placed students with public profiles?</td><td>Placed students are listed with public profiles on the <a href="/">home page</a>.</td></tr>
</tbody></table></div>`;

const PLAN = `<ul>
<li><strong>Weeks 1 to 4, core skills with AI in every module:</strong> websites with WordPress and WordPress MCP, SEO and AI search, social media and automations, ads on five platforms, media planning.</li>
<li><strong>Weeks 5 to 8, four specialisations, all included:</strong> AI Generalist, Marktech, Branding and Content, Performance and Growth.</li>
<li><strong>Weeks 9 to 12, a 1-month agency internship</strong> on real client tasks, with a certificate issued by the agency.</li>
<li><strong>Also included:</strong> a live portfolio site on your own domain and hosting, a CV rewrite, 3 mock interviews, placement assistance with interview prep, 1-on-1 doubt clearance sessions in English, Hindi, Malayalam and Tamil, and six months of dedicated mentor support after the course. EMI instalment options are available.</li>
</ul>`;

const NAV = '<nav class="aimb-links" aria-label="Main"><a href="/">Home</a><details class="aimb-dd" name="aimnav"><summary>Courses</summary><div class="aimb-ddp aimb-ddp2"><div><strong>Courses</strong><a href="/digital-marketing-course">Digital marketing course</a><a href="/ai-digital-marketing-course">AI digital marketing course</a><a href="/vibe-marketing-course">Vibe marketing course</a><a href="/digital-marketing-course-online">Online digital marketing course</a></div><div><strong>By city</strong><a href="/digital-marketing-course/delhi">Delhi NCR</a><a href="/digital-marketing-course/mumbai">Mumbai</a><a href="/digital-marketing-course/bangalore">Bangalore</a><a href="/digital-marketing-course/hyderabad">Hyderabad</a><a href="/digital-marketing-course/pune">Pune</a><a href="/digital-marketing-course/chennai">Chennai</a><a href="/digital-marketing-course/kerala">Kerala</a><a href="/all-pages">All city pages</a></div></div></details><details class="aimb-dd" name="aimnav"><summary>Guides</summary><div class="aimb-ddp"><a href="/blogs/digital-marketing-course-for-beginners-india">Course for beginners</a><a href="/blogs/digital-marketing-certificate-india-which-one-counts">Which certificate counts</a><a href="/blogs/digital-marketing-internship-india-how-to-get-one">How to get an internship</a><a href="/blogs/digital-marketing-course-with-placement-india">Course with placement: what to check</a><a href="/blogs/best-digital-marketing-courses-india-2026-how-to-choose">Best courses and how to choose</a><a href="/blogs/digital-marketing-course-fees-india-2026">Course fees in India</a><a href="/blogs/online-vs-classroom-digital-marketing-course">Online vs classroom</a><a href="/blogs/vibe-marketing-course-india-what-you-learn">Vibe marketing: what you learn</a><a href="/blogs/digital-marketing-course-kerala-what-to-look-for">Course in Kerala: what to look for</a><a href="/blogs">All blog posts</a></div></details><a href="/about">About</a><a class="aimb-apply" href="/#bonus">See the fee</a></nav>';

const THEMES = ['sunrise', 'forest', 'plum', 'ember', 'ocean', 'rose', 'slate'];
const LAYOUTS = ['left', 'center', 'card'];
const PLACED_PEOPLE = [
  ['Ankita Kumari', 'Subject Matter Expert at Lokal', '&#8377;15 LPA', 'https://www.linkedin.com/in/ankita-kumari-b17128168/', ''],
  ['Vasavi R V', 'Asst. Manager, Marketing at KloudMate', '&#8377;12 LPA', 'https://www.linkedin.com/in/vasavi-rv-0b2582231/', ''],
  ['Praneet K', 'Digital Production Specialist at Loblaw Digital', '&#8377;15 LPA', 'https://www.linkedin.com/in/praneet-k-b6043b126/', ''],
  ['Vivek Jain', 'Creative Head', '34% salary hike', 'https://www.linkedin.com/in/vivek-jain-7472842b7/', ''],
  ['Tamanna Jain', 'Social Media Manager at Amulya Kala', '30% salary hike', 'https://www.linkedin.com/in/tamanna-jain-dm/', ''],
];
// Sourced pay figures (owner approved 16 Nov 2026). Source: AmbitionBox, "Digital Marketing Executive" salaries, self-reported, read 16 Nov 2026
// (page "Updated: 14 Nov 2026", 49.1k salaries in India, typical range Rs 3.3 to 3.7 lakh a year for 0 to 5 years). Chennai shows an average only (no range).
// Refresh every quarter and change the date below when you do.
const PAY_URL = 'https://www.ambitionbox.com/profile/digital-marketing-executive-salary';
const PAY_READ = '16 November 2026';
const PAY = {
  delhi: { loc: 'New Delhi', lo: '3.3', hi: '3.7', n: '6.9k' },
  mumbai: { loc: 'Mumbai', lo: '3.6', hi: '4', n: '3.6k' },
  bangalore: { loc: 'Bengaluru', lo: '3.7', hi: '4', n: '5.4k' },
  hyderabad: { loc: 'Hyderabad', lo: '3.3', hi: '3.6', n: '4.6k' },
  pune: { loc: 'Pune', lo: '3.2', hi: '3.6', n: '4.5k' },
  chennai: { loc: 'Chennai', avg: '3.6' },
};
function payHtml(c) {
  const d = PAY[c.slug];
  if (!d) return '';
  const city = d.avg
    ? `AmbitionBox lists an average of about &#8377;${d.avg} lakh a year for people in ${d.loc} with the job title Digital Marketing Executive.`
    : `On AmbitionBox, people in ${d.loc} with the job title Digital Marketing Executive report a typical salary of &#8377;${d.lo} to &#8377;${d.hi} lakh a year, based on ${d.n} self-reported salaries.`;
  return `<h3 id="pay-in-${c.slug}">What an entry-level digital marketing job pays in ${esc(c.name)}</h3>
<p>${city} Across India the same title shows &#8377;3.3 to &#8377;3.7 lakh a year for 0 to 5 years of experience, based on 49.1k salaries (read on ${PAY_READ}).</p>
<p class="aimb-small">These are self-reported figures for one job title across all employers, from <a href="${PAY_URL}" rel="noopener nofollow">AmbitionBox</a>. They are a market benchmark and they change, so check the live page before you decide.</p>`;
}

const PLACED = `<h2 id="placements">Where our students landed: placed at &#8377;5 to &#8377;15 LPA</h2>
<p>Recent placements and salary growth of students from the Adsmentor program behind AIM. Every profile is public, so you can verify each one yourself. No course can promise you a job, and we do not.</p>
<div class="aimb-placed">${PLACED_PEOPLE.map(([n, r, pk, u, img]) => `<a class="aimb-pcard" href="${u}" target="_blank" rel="noopener"><span class="aimb-pav">${img ? `<img src="${img}" width="200" height="200" alt="${n}" loading="lazy" decoding="async">` : n.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span><b>${n}</b><span>${r}</span><strong>${pk}</strong><em>View profile on LinkedIn</em></a>`).join('')}</div>`;
const PLACED_CSS = `<style>.aimb-placed{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:14px;margin:14px 0 22px}.aimb-pcard{display:flex;flex-direction:column;gap:4px;padding:16px;border:1px solid #dbe3f5;border-radius:14px;background:#fff;text-decoration:none;color:inherit}.aimb-pcard b{font-size:16px}.aimb-pcard span{font-size:14px;color:#44506b}.aimb-pcard strong{margin-top:6px;font-size:18px;color:#0256ec}.aimb-pcard em{font-style:normal;font-size:13px;color:#0256ec}.aimb-pav{width:48px;height:48px;border-radius:50%;background:#e8efff;color:#0256ec;display:flex;align-items:center;justify-content:center;font-weight:800;overflow:hidden;margin-bottom:6px}.aimb-pav img{width:100%;height:100%;object-fit:cover}</style>`;

const { upgrade } = require('./course-shell.js');
const { syncHeader } = require('./sync-header.js');
const { bundlePage } = require('./css-bundle.js');
const { ORG_SCRIPT } = require('./org-schema.js');

const answerHtml = (t) => `<div class="aimb-takeaways"><strong>Short answer</strong><p>${rs(esc(t))}</p></div>
<p class="aimb-small">Free download: <a href="#free-guide-box">The 12-week syllabus</a>, sent to your phone and email.</p>`;
const bridgeHtml = (k) => `<section class="aimb-bridge"><div class="aimb-bridge-copy"><span class="aimb-bridge-eye">Free download</span><h2 id="free-guide">See the whole 12-week path before you decide</h2><p>The syllabus shows every module, what you build in each and how the agency internship fits in, so you can compare it with any other option.</p><p class="aimb-bridge-link">The full path is &#8377;5,999, or &#8377;9,999 with full tool access, paid only after your onboarding call. <a href="/#bonus">See what is included</a>.</p></div><div id="free-guide-box" class="aimp-mag"><h3>The 12-week syllabus</h3><p>Every module, what you build in each, and how the agency internship fits in. See the whole path before you spend a rupee.</p><form class="aim-magnet-form" method="post" action="/wp-admin/admin-ajax.php" data-file="/wp-content/uploads/2026/11/guides/aim-12-week-syllabus.pdf" novalidate><input type="hidden" name="form_name" value="magnet_syllabus"><input type="hidden" name="form_fields[source]" value="magnet-syllabus"><label for="${k}-syllabus-n">Name</label><input id="${k}-syllabus-n" name="form_fields[name]" type="text" autocomplete="name" placeholder="Your name" required><label for="${k}-syllabus-p">WhatsApp number</label><input id="${k}-syllabus-p" name="form_fields[phone]" type="tel" inputmode="tel" autocomplete="tel" placeholder="10-digit mobile number" required><label for="${k}-syllabus-e">Email</label><input id="${k}-syllabus-e" name="form_fields[email]" type="email" autocomplete="email" placeholder="you@email.com" required><button type="submit">Send me the syllabus</button><p class="aimp-msg" role="status" hidden></p></form></div></section>`;


// ---------- proof: what you finish with + real reviews (Google Business Profile of Adsmentor, LinkedIn recommendations) ----------
const RV = require('./reviews-data.js');
const GBP_URL = 'https://share.google/klspcrG4NiSVKVm7u';
const LI_RECS_URL = 'https://www.linkedin.com/in/kautilyaroshan/details/recommendations/';
const GBP_REVIEWS = [
  ['Vivek Jain', 'The classes are well-structured, interactive, and focused on real-world applications.'],
  ['Anirudh Praveen', 'I got hands-on exposure to DV360, CM360, Marketplace Ads, and much more.'],
  ['Aditya Shekhar', 'One of the best mentors a student can have. Highly Recommend.'],
  ['Rupsha Ray', 'He taught us amazing tools of digital marketing which is actually helpful for our upcoming time.'],
  ['Hardayal Saw', 'Best training session 6 days for useful information of the digital marketing'],
  ['Basistha Sahu', 'Sir was so humble, nice and supportive.'],
  ['Narsipuram Prasant', 'One of the best trainers of digital marketing.'],
  ['Joyshree Goswami', 'Kautilya Roshan sir was our trainer! He was very helpful and we have enjoyed his class!!'],
];
const REVIEWS_LD = GBP_REVIEWS.map(([n, t]) => ({ '@type': 'Review', author: { '@type': 'Person', name: n }, reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' }, reviewBody: t, publisher: { '@type': 'Organization', name: 'Google' } }));
const PROOF = `<h2 id="what-you-finish-with">What you finish with</h2>
<ul>
<li><strong>Real live projects:</strong> a project from each of the nine modules, plus a 1-month agency internship on real client tasks.</li>
<li><strong>Agency certificate:</strong> the internship ends with a certificate issued by the agency you worked at.</li>
<li><strong>A live portfolio of 9 projects</strong> on your own domain and hosting, ready to show in interviews or to first clients.</li>
<li><strong>Placement assistance:</strong> interview prep sessions, job application support and guidance, a CV rewrite and 3 mock interviews.</li>
<li><strong>Six months of dedicated mentor support</strong> after the course ends.</li>
</ul>
${RV.articleBlock()}`;
const RATING_LINE = `<p class="aimb-rating"><a href="${GBP_URL}" target="_blank" rel="noopener"><span aria-hidden="true">&#9733;&#9733;&#9733;&#9733;&#9733;</span> <strong>4.9 out of 5</strong> from 59 Google reviews of the Adsmentor program &#8599;</a></p>`;
const PROOF_CSS = `<style>${RV.CSS}.aimb-rating{margin:6px 0 14px}.aimb-rating a{display:inline-block;padding:8px 14px;border:1px solid #f1c232;border-radius:999px;background:#fff8e1;color:#1f2a44;text-decoration:none;font-size:15px}.aimb-rating span{color:#e0a800;letter-spacing:2px}</style>`;

function page(o) {
  const url = SITE + o.path;
  const ld = [o.course, o.breadcrumb, o.faq && faqLd(o.faq), ...(o.extraLd || [])].filter(Boolean).map((j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`).join('\n');
  return bundlePage(syncHeader(upgrade(`<!DOCTYPE html>
<html lang="en-IN">
<head>
${GTM}<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(o.title)}</title>
<meta name="description" content="${esc(o.desc)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
<meta property="og:locale" content="en_IN">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(o.title)}">
<meta property="og:description" content="${esc(o.desc)}">
<meta property="og:site_name" content="AIM - AI in Marketing by Adsmentor">
<meta property="og:image" content="${OG}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(o.title)}">
<meta name="twitter:description" content="${esc(o.desc)}">
<meta name="twitter:image" content="${OG}">
<meta name="theme-color" content="#0256ec">
<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&amp;display=swap" media="print" onload="this.media='all'"><noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&amp;display=swap"></noscript>
<link rel="stylesheet" id="hello-elementor-css" href="/wp-content/themes/hello-elementor/style.css?ver=3.1.1">
<link rel="stylesheet" id="aim-blog-css" href="/wp-content/uploads/elementor/css/aim-blog.css?ver=2.9.0"><link rel="stylesheet" id="aim-programs-css" href="/wp-content/uploads/elementor/css/aim-programs.css?ver=1.1.0" media="all">
<link rel="stylesheet" id="aim-themes-css" href="/wp-content/uploads/elementor/css/aim-themes.css?ver=1.0.0"><link rel="stylesheet" id="aim-course-css" href="/wp-content/uploads/elementor/css/aim-course.css?ver=1.0.2">
${ld}
${ORG_SCRIPT}
${PLACED_CSS}
${o.course ? PROOF_CSS : ''}
</head>
<body class="page page-template-default elementor-default" data-aimtheme="${o.theme || 'sunrise'}" data-aimlayout="${o.layout || 'left'}">
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-NPKP66BD" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>

<header class="aimb-header"><div class="aimb-nav">
<a class="aimb-brand" href="/" aria-label="AIM, AI in Marketing"><span class="aimb-mark">AIM</span></a>
<span class="aimb-brandtext"><small>AI in Marketing</small><a href="https://adsmentor.in" target="_blank" rel="noopener">by Adsmentor</a></span>
${NAV}
</div></header>
<main class="aimb-main"><article class="aimb-article aimb-fw">
<header class="aimb-band"><div class="aimb-bandin aimb-bandin-1"><div class="aimb-bandcopy"><p class="aimb-kicker">${esc(o.kicker)}</p>
<h1>${esc(o.h1)}</h1></div></div></header>
<nav class="aimb-small" aria-label="Breadcrumb">${o.crumbs.map(([n, u]) => (u ? `<a href="${u}">${esc(n)}</a>` : esc(n))).join(' &rsaquo; ')}</nav>
<p class="aimb-lead">${rs(o.lead)}</p>
${o.course && !/resume|freelancing|projects/.test(o.path) ? RATING_LINE : ''}
${o.answer ? answerHtml(o.answer) : ''}
${rs(o.body)}
${PLACED}
${o.course ? (/resume|freelancing|projects/.test(o.path) ? RV.articleBlock() : PROOF) : ''}
${o.answer ? bridgeHtml(o.path.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').slice(0, 30)) : ''}
<aside class="aimb-cta"><h2>See the fee and apply</h2><p>AI in every module, hands-on inside the platforms, and a 1-month agency internship. &#8377;5,999 with limited tool access, or &#8377;9,999 with full tool access. Same training and agency internship in both. 7-day money-back guarantee.</p><a class="aimb-btn" href="/#bonus">See the fee</a></aside>
</article></main>
<footer class="aimb-footer"><div class="aimb-foot aimb-foot5"><div class="aimb-fcol aimb-fbrand"><span class="aimb-mark">AIM</span><p>AI in Marketing by <a href="https://adsmentor.in" target="_blank" rel="noopener">Adsmentor</a>. A live online, AI-first digital marketing course. &copy; 2026</p><a href="mailto:contact@adsmentor.in">contact@adsmentor.in</a><a class="aimb-gbp" href="https://share.google/3I2iXEhTI1lQ2Bw6f" target="_blank" rel="noopener">&#9733; 4.9 on Google, 59 reviews of Adsmentor</a></div><div class="aimb-fcol"><strong>Courses</strong><a href="/digital-marketing-course">Digital marketing course</a><a href="/ai-digital-marketing-course">AI digital marketing course</a><a href="/best-digital-marketing-course">Best digital marketing course</a><a href="/vibe-marketing-course">Vibe marketing course in India</a><a href="/digital-marketing-course-online">Online digital marketing course</a><a href="/digital-marketing-course-with-internship">Course with internship</a><a href="/digital-marketing-course/kerala">Kerala course</a></div><div class="aimb-fcol"><strong>Top cities</strong><a href="/digital-marketing-course/delhi">Delhi NCR</a><a href="/digital-marketing-course/mumbai">Mumbai</a><a href="/digital-marketing-course/bangalore">Bangalore</a><a href="/digital-marketing-course/hyderabad">Hyderabad</a><a href="/digital-marketing-course/pune">Pune</a><a href="/digital-marketing-course/chennai">Chennai</a><a href="/digital-marketing-course/kerala">Kerala</a><a href="/all-pages">All city pages</a></div><div class="aimb-fcol"><strong>Guides</strong><a href="/blogs/digital-marketing-course-for-beginners-india">Course for beginners</a><a href="/blogs/digital-marketing-certificate-india-which-one-counts">Which certificate counts</a><a href="/blogs/digital-marketing-internship-india-how-to-get-one">How to get an internship</a><a href="/blogs/digital-marketing-course-with-placement-india">Course with placement: what to check</a><a href="/blogs/best-digital-marketing-courses-india-2026-how-to-choose">Best courses and how to choose</a><a href="/blogs/digital-marketing-course-fees-india-2026">Course fees in India</a><a href="/blogs">All blog posts</a></div><div class="aimb-fcol"><strong>Company</strong><a href="/about">About</a><a href="/author/kailasnathr">Kailas Nath R</a><a href="/author/kautilyaroshan">Kautilya Roshan</a><a href="/terms">Terms</a><a href="/privacy-policy">Privacy policy</a><a href="/all-pages">All pages</a></div></div></footer>
<script id="aim-magnet-js" src="/wp-content/plugins/elementor/assets/js/aim-magnet.js?ver=1.0.0" defer></script>${o.path === '/vibe-marketing-course' ? '<script id="aim-course-fx-js" src="/wp-content/plugins/elementor/assets/js/aim-course-fx.js?ver=1.0.0" defer></script>' : ''}<script id="aim-track-js" src="/wp-content/plugins/elementor/assets/js/aim-track.js?ver=1.1.0" defer></script>
</body>
</html>
`)));
}

function faqLd(faq) {
  return { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/₹/g, 'Rs ') } })) };
}
function faqHtml(faq) {
  return '<h2 id="faq">Frequently asked questions</h2>\n' + faq.map(([q, a]) => `<h3>${esc(q)}</h3>\n<p>${rs(esc(a))}</p>`).join('\n');
}
function crumbLd(items) {
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + (u || '') })) };
}
function courseLd(o) {
  const c = {
    '@context': 'https://schema.org', '@type': 'Course', name: o.name, description: o.desc, url: SITE + o.path, inLanguage: 'en-IN',
    educationalLevel: 'Beginner', courseMode: 'online',
    provider: { '@type': 'Organization', name: 'Adsmentor', sameAs: ['https://adsmentor.in', 'https://share.google/3I2iXEhTI1lQ2Bw6f'] },
    offers: [
      { '@type': 'Offer', name: 'AIM program, with limited tool access', price: '5999', priceCurrency: 'INR', category: 'Paid', url: SITE + '/#bonus' },
      { '@type': 'Offer', name: 'AIM program, with full tool access', price: '9999', priceCurrency: 'INR', category: 'Paid', url: SITE + '/#bonus' },
    ],
    hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: 'PT100H', courseSchedule: { '@type': 'Schedule', duration: 'PT2H', repeatFrequency: 'Daily', repeatCount: 50 } },
  };
  c.review = o.reviews || REVIEWS_LD;
  c.timeRequired = 'P12W';
  c.aggregateRating = { '@type': 'AggregateRating', ratingValue: '4.9', bestRating: '5', reviewCount: '59' };
  c.educationalCredentialAwarded = 'Agency internship certificate';
  if (o.rating) c.provider.aggregateRating = { '@type': 'AggregateRating', ratingValue: '4.9', bestRating: '5', reviewCount: '59' };
  if (o.city) c.areaServed = { '@type': 'City', name: o.city };
  else c.areaServed = { '@type': 'Country', name: 'India' };
  return c;
}
const COMMON_FAQ = [
  ['How much does the course cost?', 'It costs ₹5,999 with limited tool access, or ₹9,999 with full tool access. The training, all four specialisations and the 1-month agency internship are the same in both. The ₹9,999 plan adds access to Claude, Semrush, Gemini Pro, Google AI Pro, Ahrefs, SpyFu, Ubersuggest and Canva, set up on your own email ID. Only this plan includes live ad experience on an agency or brand account with a real ad budget. The ₹5,999 plan has no ad budget, and there is no other add-on. EMI instalment options are available; the team confirms the terms on the onboarding call.'],
  ['Can I get my doubts cleared in Hindi, Malayalam or Tamil?', 'Yes. Live classes are online, and you also get 1-on-1 doubt clearance sessions in English, Hindi, Malayalam and Tamil. Weekends are kept for doubt clearing, project reviews and interview prep.'],
  ['Do I need marketing experience to join?', 'No. The program starts from building a website and goes step by step to AI-run workflows, so beginners can join.'],
  ['Is there a refund if it is not right for me?', 'Yes. There is a 7-day money-back guarantee. Tell us within 7 days of your first live class, with at least 70% attendance in those days, and the program fee is refunded. You pay only after an onboarding call, once your questions are answered.'],
  ['Do you offer placement support?', 'Yes. Placement assistance is included: interview prep sessions, job application support and guidance, a CV rewrite and 3 mock interviews. After the course you also get six months of dedicated mentor support. Recent students have been placed at ₹5 to 15 LPA, with public profiles you can check. No course can promise a job, and we do not.'],
];

const out = [];
function write(rel, html) { out.push(rel); const f = path.join(ROOT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); }

// ---------- city pages ----------
const CITY_INTRO = require('./city-intros');
const bySlug = Object.fromEntries(CITIES.map((c) => [c.slug, c]));
for (const c of CITIES) {
  const p = `/digital-marketing-course/${c.slug}`;
  let title = `Digital Marketing Course in ${c.name} (Live Online, AI) | AIM`;
  if (title.length > 60) title = `Digital Marketing Course in ${c.name} | AIM`;
  if (c.title) title = c.title;
  // focus keyword: best digital marketing course in <city> (Bangalore keeps its own dedicated comparison page)
  const BEST = c.slug !== 'bangalore';
  if (BEST) { title = `Best Digital Marketing Course in ${c.name} | AIM`; if (title.length > 60) title = `Best Digital Marketing Course in ${c.name}`; }
  if (c.bestTitle) title = c.bestTitle; // per-city title that matches how people search (e.g. "courses in kollam", "trivandrum")
  let desc = `Live online AI digital marketing course for learners in ${c.name}. Agency internship certificate, placement help, 6 months of mentor support. From Rs 5,999.`;
  if (desc.length > 160) desc = `Live online AI digital marketing course for ${c.name}. Internship certificate, placement help, 6 months of mentor support. From Rs 5,999.`;
  if (c.desc) desc = c.desc.replace('agency internship, Rs 5,999 or Rs 9,999 with full tool access.', 'internship certificate, 6-month mentor support, from Rs 5,999.');
  if (BEST) { desc = `Best digital marketing course in ${c.name}? Five checks to run, and how AIM compares: live online, 12 weeks, agency internship, from Rs 5,999.`; if (desc.length > 160) desc = `Best digital marketing course in ${c.name}? Five checks to run. AIM is live online, 12 weeks, agency internship, from Rs 5,999.`; }
  const faq = [
    [`Is there a physical centre in ${c.name}?`, `No. AIM is a live online program, so there is no classroom in ${c.name} to travel to. You join the live classes from home and get the same training and internship as every other learner.`],
    ...(BEST ? [[`Which is the best digital marketing course in ${c.name}?`, `The best course is the one that fits what you need and shows its terms in writing. Check whether classes are live, which tools are included and on whose login, whether you work on real campaigns, who runs the internship and what the full fee and refund rule are. AIM is live online for learners in ${c.name}: 12 weeks, a 1-month agency internship, ₹5,999 or ₹9,999 with full tool access, and a 7-day money-back guarantee. We do not rank ourselves first; compare us with the institutes you are considering.`]] : []),
    c.faq,
    ...(c.faq2 ? [c.faq2] : []),
    ...(c.faq3 ? [c.faq3] : []),
    [`How much does a digital marketing course in ${c.name} cost?`, `AIM costs ₹5,999 with limited tool access, or ₹9,999 with full tool access. Because the course is live online, the fee is the same for ${c.name} as for every other city. You pay only after an onboarding call, and there is a 7-day money-back guarantee.`],
    [`How long is the digital marketing course for learners in ${c.name}?`, `The program runs 12 weeks, with 100 to 120 hours of training. Weeks 1 to 4 cover the core skills, weeks 5 to 8 are four specialisations, and weeks 9 to 12 are a 1-month agency internship. Live classes are Monday to Friday, 8 to 10 pm IST.`],
    ...COMMON_FAQ.slice(0, 3),
    COMMON_FAQ[3],
  ];
  const near = c.nearby.map((s) => bySlug[s]).filter(Boolean);
  const idx = CITIES.indexOf(c);
  const v = idx % 3;           // layout variant: section order and heading wording
  const theme = THEMES[idx % THEMES.length];
  const layout = LAYOUTS[Math.floor(idx / THEMES.length + idx) % LAYOUTS.length];
  const N = esc(c.name);
  const kerala = c.region === 'kerala' || c.hub;
  const learnH = [`Learn digital marketing from ${N}, without a centre`, `How the live online course works for learners in ${N}`, `Study from ${N} in the evening, keep your day free`][v];
  const workH = [`What marketing work looks like in ${N}`, `Why ${N} businesses need people who can use AI at work`, `The marketing jobs and clients around ${N}`][v];
  const projH = [`Briefs you can practise with a ${N} angle`, `Portfolio projects shaped around ${N}`, `Three real-style projects for ${N}`][v];
  const planH = [`What you do in the 12 weeks`, `Your 12 weeks, week by week`, `The 12-week path in short`][v];
  const feeH = [`Digital marketing course fees in ${N}, and how they compare`, `What a digital marketing course costs for learners in ${N}`, `Course fees for ${N} learners: AIM and other live programs`][v];
  const sec = {
    learn: `<h2 id="learn-from-${c.slug}">${learnH}</h2>
<p>${[
      `AIM runs live online, Monday to Friday, 8 to 10 pm IST, with weekends kept for one-on-one doubt clearing, project reviews and interview prep. You can join from ${N} while you study or work, with no commute and no relocation. The program is <a href="/digital-marketing-course">the same for every city</a>, which means the ${N} learner gets the full nine modules, four specialisations and the agency internship.`,
      `There is no classroom in ${N} to travel to. You log in for two hours each weekday evening (8 to 10 pm IST), and weekends are for doubt clearing, project reviews and interview prep. Everything in the <a href="/digital-marketing-course">12-week program</a> is the same wherever you sit: nine modules, four specialisations and a 1-month agency internship.`,
      `If your days are taken by college, a job or a family business in ${N}, the timing is the point: live classes from 8 to 10 pm IST, Monday to Friday. You get the same <a href="/digital-marketing-course">nine modules, four specialisations and agency internship</a> as every other learner, and your weekends stay open for reviews and doubts.`][v]}</p>
<p>${[
      `AI now does most routine marketing tasks. People who do not learn how companies use AI at work give employers less reason to hire them. That is why AI sits inside every module here, and why you work inside the real platforms from week 1.`,
      `Routine marketing work is moving to AI tools. What stays with people is directing those tools and checking the output. So AI is part of every module, and you work inside the real platforms from the first week.`,
      `Employers now expect AI to handle the routine parts of marketing, so the person they hire needs to know how to direct it and check it. That is why AI is in every module, with hands-on practice in the real tools from week 1.`][v]}</p>`,
    work: `<h2 id="work-in-${c.slug}">${workH}</h2>
<p>${esc(c.industries)}</p>${c.local ? '\n<p>' + esc(c.local) + '</p>' : ''}
<p class="aimb-small">This is general context about ${kerala ? 'the place' : 'the city'}&rsquo;s economy, not a hiring statistic.${PAY[c.slug] ? '' : ' For salary expectations, check current listings for the roles you want.'}</p>${payHtml(c) ? '\n' + payHtml(c) : ''}`,
    projects: `<h2 id="projects">${projH}</h2>
<p>Each module ends with a project that goes into your live portfolio. ${['In', 'You could shape yours around businesses in', 'Examples from'][v]} ${N}${['you could shape yours around local businesses, for example:', ', for example:', ':'][v]}</p>
<ul>
${c.projects.map((x) => `<li>${esc(x)}</li>`).join('\n')}
</ul>
<p>For the SEO module, one useful exercise is ${esc(c.seo)}. The same method works for any city, and you keep the result as portfolio proof.</p>`,
    plan: `<h2 id="plan">${planH}</h2>
${PLAN}
<p>Pick a path that suits you: <strong>freelancer</strong> (land your first clients), <strong>agency</strong> (join an agency team or run your own) or <strong>job</strong> (interview-ready for in-house roles). All three use the same nine modules and the same two fees.</p>`,
    diff: DIFF(N),
    fee: `<h2 id="fee">${feeH}</h2>
<p>AIM costs &#8377;5,999 with limited tool access, or &#8377;9,999 with full tool access, and the fee is the same for ${N} as for any other city because the course is live online. Both plans have the same training, the same 1-month agency internship and a 7-day money-back guarantee.</p>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Plan</th><th>Fee</th><th>Tool access</th></tr></thead><tbody><tr><td>AIM, limited tool access</td><td>&#8377;5,999</td><td>Spectra Pro, Elementor Pro, Canva and Semrush, plus domain and hosting. No ad budget.</td></tr><tr><td>AIM, full tool access</td><td>&#8377;9,999</td><td>Claude, Semrush, Gemini Pro, Google AI Pro, Ahrefs, SpyFu, Ubersuggest and Canva, plus live ad experience with a real ad budget.</td></tr></tbody></table></div>
<p>Course fees vary widely, and a place name on a listing does not change what you learn. Here is what live programs in India list, so you can compare before you pay anyone.</p>
${FEE_TABLE}`,
    faq: faqHtml(faq),
    more: `<h2 id="more">More digital marketing course pages</h2>
<ul>
<li><a href="/digital-marketing-course">Digital marketing course in India: the full program</a></li>
<li><a href="/ai-digital-marketing-course">${['AI integrated digital marketing course', 'Digital marketing course with AI', 'AI digital marketing course online'][v]}</a> and <a href="/vibe-marketing-course">vibe marketing course</a></li>
<li><a href="/digital-marketing-course-with-internship">${['Digital marketing course with internship', 'Course with real projects and an agency internship', 'Digital marketing course with internship certificate'][v]}</a> and <a href="/digital-marketing-course-online">${['best online digital marketing course under &#8377;10,000', 'online digital marketing course under 10,000', 'digital marketing course online with tool access'][v]}</a></li>
<li><a href="/best-digital-marketing-course">${['Best digital marketing course in India', 'Best digital marketing course online', 'Best digital marketing academy in India'][v]}</a>, <a href="/digital-marketing-course-with-real-projects">digital marketing course with real projects</a>, <a href="/digital-marketing-course-with-tool-access">digital marketing course with tool access</a>, <a href="/digital-marketing-course-under-10000">digital marketing course under 10k</a>, <a href="/digital-marketing-projects">digital marketing projects</a>, <a href="/digital-marketing-freelancing">freelancing with digital marketing</a> and <a href="/digital-marketing-resume">digital marketing resume</a></li>
<li><a href="/about">About AIM and its trainers</a></li>
${near.map((n) => `<li><a href="/digital-marketing-course/${n.slug}">${n.hub ? 'Digital marketing course in Kerala: all cities' : 'Digital marketing course in ' + esc(n.name) + (n.alias ? ' (' + esc(n.alias) + ')' : '')}</a></li>`).join('\n')}
<li><a href="/blogs/best-digital-marketing-courses-india-2026-how-to-choose">How to choose the best digital marketing course in India</a></li>
<li><a href="/blogs/digital-marketing-course-fees-india-2026">Digital marketing course fees in India</a></li>
<li><a href="/blogs/vibe-marketing-course-india-what-you-learn">Vibe marketing buyer checklist</a></li>${kerala ? '\n<li><a href="/blogs/digital-marketing-course-kerala-what-to-look-for">Digital marketing course in Kerala: what to look for</a></li>' : ''}
</ul>`,
  };
  sec.inst = `<h2 id="institute-${c.slug}">Best digital marketing institute in ${N}, or live online?</h2>
<p>Searching for the best digital marketing institute or academy in ${N} mostly returns ranking lists and centres. A centre means travelling across ${N} on a fixed timetable, and the fee is only part of the cost. AIM is live online, so you compare on what you learn: tools included, AI in every module, trainers who run client campaigns, and the fee in writing.</p>
<p>Use the questions in the table above with any institute in ${N}. For a wider comparison, read <a href="/best-digital-marketing-course">what the best digital marketing course should include</a> and the <a href="/best-vibe-marketing-courses-india">side by side comparison of vibe marketing courses</a>.</p>`;
  sec.best = `<h2 id="best-in-${c.slug}">How to choose the best digital marketing course in ${N}</h2>
<p>The best digital marketing course in ${N} is the one that gives you live practice, tools you can use, and a fee in writing before you pay. Ask every institute these five questions, and expect clear answers.</p>
<ul>
<li>Are the classes live, or recorded videos?</li>
<li>Which tools are included in the fee, and are they on your own login?</li>
<li>Will you work on real campaigns, or only mock briefs?</li>
<li>Is the internship with a real agency, and what do you get at the end?</li>
<li>What is the full fee, and what is the refund rule?</li>
</ul>
<p>AIM answers all five for learners in ${N}: live classes Monday to Friday, 8 to 10 pm IST; two plans (&#8377;5,999 with limited tool access, &#8377;9,999 with full tool access); live projects; a 1-month agency internship; and a 7-day money-back guarantee. No course can promise a job, and we do not. For a wider comparison, read the <a href="/best-digital-marketing-course">top 10 digital marketing courses in India, compared</a>.</p>`;
  if (c.extra) sec.learn += '\n' + c.extra;
  if (c.slug === 'bangalore') sec.inst += '\n<p>We compared the institutes and academies Bangalore learners search for most, NIDM, Digital Academy 360, Indras Academy, ExcelR and Web Marketing Academy, on format, length and fee shown. Read the <a href="/best-digital-marketing-courses-bangalore">best digital marketing courses in Bangalore, compared</a>.</p>';
  const INST = ['delhi', 'pune', 'bangalore', 'chennai', 'hyderabad', 'mumbai'].includes(c.slug);
  const orders = [['learn', 'work', 'projects', 'plan', 'diff', 'fee', 'faq', 'more'], ['work', 'learn', 'plan', 'diff', 'projects', 'faq', 'fee', 'more'], ['projects', 'work', 'learn', 'diff', 'fee', 'plan', 'faq', 'more']].map((o) => (BEST ? ['best', ...o] : o));
  const keralaBlock = c.hub ? `<h2 id="kerala-cities">Digital marketing course by city in Kerala</h2>
<p>One live online program serves every Kerala city. Pick the page closest to where you live to see projects and context for your area.</p>
<ul>
${CITIES.filter((x) => x.region === 'kerala').map((x) => `<li><a href="/digital-marketing-course/${x.slug}">Digital marketing course in ${esc(x.name)}${x.alias ? ' (' + esc(x.alias) + ')' : ''}</a></li>`).join('\n')}
</ul>` : (c.region === 'kerala' ? `<p class="aimb-small">Also in Kerala: <a href="/digital-marketing-course/kerala">digital marketing course in Kerala, all cities</a>.</p>` : '');
  const intro = CITY_INTRO[c.slug] ? '<p>' + esc(CITY_INTRO[c.slug]) + '</p>\n\n' : '';
  const body = '\n' + intro + orders[v].flatMap((k) => (k === 'diff' && INST ? ['diff', 'inst'] : [k])).map((k) => sec[k] + (k === 'work' ? '\n' + keralaBlock : '')).join('\n\n');
  write(`digital-marketing-course/${c.slug}.html`, page({
    path: p, title, desc, kicker: 'Live online, for learners in ' + c.name,
    h1: BEST ? `Best digital marketing course in ${c.name}: how AIM compares` : (c.h1 || `Digital marketing course in ${c.name}: live online, with AI`),
    answer: `Yes, you can take a good digital marketing course from ${c.name} without moving anywhere. AIM by Adsmentor is a live online AI digital marketing course: 12 weeks, nine modules, a 1-month agency internship, and live classes 8 to 10 pm IST on weekdays. It costs ₹5,999, or ₹9,999 with full tool access, with a 7-day money-back guarantee.`,
    lead: c.lead || `A live online AI digital marketing course for learners in ${c.name}. Twelve weeks, nine modules, a 1-month agency internship, from ₹5,999.`,
    crumbs: [['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], [c.name, null]],
    body, faq, theme, layout,
    course: courseLd({ name: `AI Digital Marketing Course for learners in ${c.name}`, desc, path: p, city: c.name.replace(' NCR', '') }),
    breadcrumb: crumbLd([['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], [c.name, p]]),
  }));
}

// ---------- pillar ----------
{
  const p = '/digital-marketing-course';
  const title = 'Digital Marketing Course in India: Certificate, Internship';
  const desc = 'Live online digital marketing course in India with AI in every module. Agency internship certificate, placement help, 6 months of mentor support. From Rs 5,999.';
  const faq = COMMON_FAQ.concat([['Can I join from any city?', 'Yes. Classes are live online from 8 to 10 pm IST on weekdays, so learners in any city in India can join. See the city pages below for local context.'],
    ['What should a good digital marketing course in India include in 2027?', 'Look for five things: AI used inside every module, hands-on work in the real platforms, a portfolio you can show, real client work through an internship, and a fee listed openly. AIM covers all five in 12 weeks.'],
    ['How long does it take to learn digital marketing?', 'The AIM program takes 12 weeks and 100 to 120 hours of training: four weeks of core skills, four weeks of specialisation and a 1-month agency internship. Skill grows with practice after that, so the portfolio and internship matter as much as the classes.'],
    ['Is a digital marketing course worth it in India?', 'It is worth it when the course gives you work you can show and teaches how companies use AI today. A certificate alone rarely decides a hire. Compare fees, check what you build, and use the 7-day refund window if it is not right.']]);
  const body = `
<h2 id="what-you-learn">What the course covers</h2>
<p>AIM is a 12-week program with nine modules, taught to every learner: five core modules and four specialisations. AI is built into each one, so you learn the way companies now work, not from a single AI chapter at the end.</p>
<ul>
<li><strong>Module 1, web development:</strong> WordPress, WordPress MCP and vibe coding. You build a live portfolio site.</li>
<li><strong>Module 2, SEO and AI search:</strong> keyword research, technical audits, local SEO and showing up in AI answers.</li>
<li><strong>Module 3, social media, content and automations:</strong> content calendars, AI content workflows, DM and WhatsApp automations.</li>
<li><strong>Module 4, ads:</strong> Facebook, Instagram, LinkedIn, Snapchat and X, with creative testing and budgets.</li>
<li><strong>Module 5, media planning:</strong> budget splits, channel mix and forecasting.</li>
<li><strong>Specialisations 6 to 9:</strong> AI Generalist, Marktech, Branding and Content, Performance and Growth. All four are included.</li>
</ul>
<h2 id="plan">How the 12 weeks run</h2>
${PLAN}
<h2 id="why-ai">Why the course is built around AI</h2>
<p>AI now does most routine marketing tasks. If you do not learn how companies use AI at work, employers have less reason to hire you. So you practise with Claude, WordPress MCP, ads MCPs, CRO automations and chatbots inside the platforms, on briefs shaped like real company work. Read more on the <a href="/ai-digital-marketing-course">AI digital marketing course</a> and <a href="/vibe-marketing-course">vibe marketing course</a> pages, or see how <a href="/digital-marketing-course-online">the online format</a> works.</p>
${DIFF('')}
<h2 id="diploma">Digital marketing diploma or course: which one to pick</h2>
<p>A diploma usually runs six to twelve months and covers the main channels in a set order. A short course is faster and more focused. The AIM program is a 12-week course, not a diploma, so it takes less time and still includes four specialisations and a 1-month agency internship. Ask any provider if classes are live, whether you work on real tools and who issues the certificate.</p>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Option</th><th>Usual length</th><th>Good fit if</th></tr></thead><tbody>
<tr><td>Diploma</td><td>6 to 12 months</td><td>You want a longer structured path and have the time</td></tr>
<tr><td>Short certificate</td><td>3 to 6 months</td><td>You want one skill area and a certificate</td></tr>
<tr><td>AIM program</td><td>12 weeks, live online</td><td>You want AI in every module, projects and an agency internship in one fee</td></tr>
</tbody></table></div>
<p>See the <a href="/digital-marketing-course-syllabus">syllabus and duration</a> page and the <a href="/digital-marketing-course-after-12th">after 12th</a> page for more.</p>
<h2 id="fee">Fee and how it compares</h2>
<p>There are two plans. &#8377;5,999 with limited tool access, or &#8377;9,999 with full tool access. The training, the four specialisations and the agency internship are the same in both.</p>
${FEE_TABLE}
<h2 id="cities">Digital marketing course by city</h2>
<p>The classes are live online, so one program serves every city. Each city page covers what marketing work looks like there and which local briefs you can practise on.</p>
<ul>
${CITIES.map((c) => `<li><a href="/digital-marketing-course/${c.slug}">Digital marketing course in ${esc(c.name)}</a></li>`).join('\n')}
</ul>
${faqHtml(faq)}
<h2 id="read">Read before you decide</h2>
<ul>
<li><a href="/blogs/best-digital-marketing-courses-india-2026-how-to-choose">How to choose the best digital marketing course in India</a></li>
<li><a href="/blogs/ai-in-marketing-course-what-to-look-for">Seven questions to ask before paying for an AI marketing course</a></li>
<li><a href="/blogs/what-is-vibe-marketing">What vibe marketing is and how to start</a></li>
<li><a href="/blogs/digital-marketing-course-fees-india-2026">Digital marketing course fees in India, and what to ask</a></li>
<li><a href="/blogs/vibe-marketing-course-india-what-you-learn">Vibe marketing buyer checklist: what to learn</a></li>
</ul>`;
  write('digital-marketing-course/index.html', page({ theme: 'sunrise', layout: 'center',
    path: p, title, desc, kicker: 'Digital marketing course in India', h1: 'Digital marketing course in India: live online, AI in every module',
    answer: 'A good digital marketing course in India in 2027 teaches AI inside every module, gives you real work to show, and lists its fee openly. AIM by Adsmentor is built that way: live online, 12 weeks, nine modules, a 1-month agency internship, from ₹5,999, or ₹9,999 with full tool access, with a 7-day money-back guarantee.',
    lead: 'Learn digital marketing the way companies now do it, with AI in all nine modules, then spend a month inside an agency. From ₹5,999.',
    crumbs: [['Home', '/'], ['Digital marketing course', null]], body, faq,
    course: courseLd({ name: 'AI Digital Marketing Course in India (AIM)', desc, path: p }),
    breadcrumb: crumbLd([['Home', '/'], ['Digital marketing course', p]]),
  }));
}

// ---------- AI digital marketing course ----------
{
  const p = '/ai-digital-marketing-course';
  const title = 'AI Digital Marketing Course in India (AI Integrated) | AIM';
  const desc = 'AI digital marketing course in India: learn digital marketing with AI inside every module, live online, with a 1-month agency internship. Rs 5,999 or Rs 9,999.';
  const faq = [
    ['What is an AI integrated digital marketing course?', 'It is a digital marketing course where AI is built into every module instead of added as one chapter. At AIM you use Claude, WordPress MCP and MCPs for ad accounts inside SEO, ads, content and analytics from week 1, and finish with a 1-month agency internship.'],
    ['Which is the best AI integrated digital marketing course online?', 'Judge it on four checks: AI in every module, live classes, real client work and a fee listed openly. AIM is a live online course that meets all four, at ₹5,999 with limited tool access or ₹9,999 with full tool access. Compare us with others on the <a href="/best-digital-marketing-course">best course page</a>.'],
    ['What makes this an AI digital marketing course and not a normal one?', 'AI is part of all nine modules and all four specialisations, not one chapter. You work with Claude, Claude Code and the command line, WordPress MCP, MCPs for ads, CRO automations and chatbots, on real-style briefs.'],
    ['Which AI tools do I get access to?', 'The ₹9,999 plan includes tool access: Claude, Semrush, Gemini Pro, Google AI Pro, Ahrefs, SpyFu, Ubersuggest and Canva. The ₹5,999 plan has limited tool access, and the training is the same. Many tools in the course also have free plans or trials.'],
    ['Is this a digital marketing with AI course or an AI course?', 'It is a digital marketing course with AI built into every module. You learn SEO, ads, content and analytics, and in each one you direct AI tools to do the routine work and check the output yourself.'],
    ['What is a digital marketing with AI course?', 'It teaches the usual digital marketing skills, which are SEO, ads, social media, content and analytics, with AI tools used inside each one. At AIM the tools include Claude, WordPress MCP and MCPs for ad accounts, used on real-style briefs.'],
    ['Is an AI digital marketing course worth it in 2027?', 'It is worth it if AI is in every module, you do real work with it and you leave with proof. Check three things before paying: AI inside every module, an internship or real client work, and a fee listed openly. AIM lists both fees and has a 7-day money-back guarantee.'],
    ['How long is the AI digital marketing course?', 'Twelve weeks. Weeks 1 to 4 are core skills, weeks 5 to 8 are four specialisations, and weeks 9 to 12 are a 1-month agency internship. Live classes run Monday to Friday, 8 to 10 pm IST.'],
    ['Is there an AI digital marketing course in India I can take online?', 'Yes. AIM by Adsmentor is a live online AI digital marketing course for learners across India. Classes run Monday to Friday, 8 to 10 pm IST, for 12 weeks, with a 1-month agency internship. The fee is Rs 5,999, or Rs 9,999 with full tool access.'],
    ['Why does a course need to be AI-native and not just have an AI module?', 'AI changes how every marketing task is done, so it has to be practised inside every task. An AI module at the end teaches you about tools. An AI-native course has you build sites, audit SEO, review ad accounts and write reports with AI in the loop, and check the result yourself.'],
    ['Why do companies need marketers trained to work with AI?', 'AI now drafts much of the routine work, so employers look for people who can direct the tools, check the output and explain the result. Surveys by the World Economic Forum, Microsoft and LinkedIn all list AI skills among the fastest-growing requirements. The sources are in our guide on AI-native marketing.'],
    ['Will AI replace marketers?', 'AI now does most routine marketing tasks, so the routine part of the job is shrinking. People who know how to direct AI, check its output and own the result are the ones companies keep. That is what the course trains.'],
  ].concat(COMMON_FAQ.slice(1, 3));
  const body = `
<h2 id="ai-in-every-module">AI integrated digital marketing course: AI in every module, not one chapter</h2>
<p>Many courses add one AI chapter near the end. Here AI runs through all nine modules, so you never learn a habit you will have to unlearn. In week 1 you are already working inside the tools. To test any course the same way, use our guide to the <a href="/blogs/best-ai-integrated-digital-marketing-course-india-2027">best AI integrated digital marketing course in India</a>.</p>
<ul>
<li><strong>WordPress MCP:</strong> connect Claude to a live WordPress site and direct it to build pages and fix issues. You stay the editor.</li>
<li><strong>Claude and Claude Code:</strong> audits, reports and content batches in the command line that used to take whole days.</li>
<li><strong>MCPs for ads:</strong> ask your ad accounts what is wasting spend, and review the fixes before anything goes live.</li>
<li><strong>CRO automations:</strong> find where visitors drop off and keep tests running.</li>
<li><strong>Chatbots:</strong> website and WhatsApp bots that answer, qualify and book leads.</li>
<li><strong>Agents:</strong> research competitors and draft reports for your review.</li>
</ul>
<h2 id="ai-by-module">Where AI is used in each module</h2>
<p>This is what &ldquo;AI integrated&rdquo; means here, module by module. In each one you direct the AI tools and check what they produce before it goes live.</p>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Module</th><th>Weeks</th><th>How AI is used</th><th>You build</th></tr></thead><tbody>
<tr><td>1. Web development</td><td>1 to 4</td><td>Describe pages to AI coding tools; Claude builds and fixes the site through WordPress MCP</td><td>Live portfolio site and a landing page</td></tr>
<tr><td>2. SEO and AI search</td><td>1 to 4</td><td>AI helps at each audit step; you also check how AI search answers name the brand</td><td>SEO audit and 3-month roadmap</td></tr>
<tr><td>3. Social media, content and automations</td><td>1 to 4</td><td>AI plans the content; an automation posts and replies</td><td>30-day calendar and a DM or WhatsApp automation</td></tr>
<tr><td>4. Ads on five platforms</td><td>1 to 4</td><td>MCPs connect AI to the ad accounts for setup and checks</td><td>Campaigns on Facebook, Instagram, LinkedIn, Snapchat and X</td></tr>
<tr><td>5. Media planning</td><td>1 to 4</td><td>AI drafts the channel and budget split; you defend it</td><td>A launch media plan</td></tr>
<tr><td>6. AI Generalist</td><td>5 to 8</td><td>Claude, Claude Code and MCP servers, so one person does a small team&rsquo;s work</td><td>Your own AI marketing assistant</td></tr>
<tr><td>7. Marktech</td><td>5 to 8</td><td>n8n, Zapier and Make workflows, chatbots and CRO automations</td><td>A lead-to-CRM workflow with a chatbot</td></tr>
<tr><td>8. Branding and Content</td><td>5 to 8</td><td>An AI content engine held to a brand voice</td><td>Brand kit and a 30-day content engine</td></tr>
<tr><td>9. Performance and Growth</td><td>5 to 8</td><td>AI-assisted account audits and CRO test ideas</td><td>Ad-account audit and CRO test plan</td></tr>
</tbody></table></div>
${DIFF('')}
<h2 id="ai-native-vs-module">Digital marketing course with AI: AI-native, not an AI module</h2>
<p>An AI module teaches you what the tools are. An AI-native course teaches you to work with them on real tasks, every week. The difference shows in what you can do on day 30: a learner from an AI-native course has already built a site, audited SEO and reviewed ad accounts with AI, and checked each result.</p>
<ul>
<li><strong>Week by week, not chapter by chapter.</strong> A task like a content calendar or an SEO audit is taught with AI from the first attempt, so you never learn the slow way first.</li>
<li><strong>You own the result.</strong> Every output from Claude or an agent is reviewed by you before it goes live, because the account and the client are yours.</li>
<li><strong>Whole workflows.</strong> WordPress MCP builds, ad account reviews through MCPs, CRO test plans and chatbots are practised end to end, not as isolated prompts.</li>
</ul>
<h2 id="why-companies-need-it">Why companies need AI-trained marketers</h2>
<p>Companies are moving routine marketing work to AI and keeping people for judgement: setting goals, reading results honestly and fixing what the tools get wrong. The World Economic Forum&rsquo;s Future of Jobs Report 2025 found that 86% of surveyed employers expect AI and information processing technologies to transform their business by 2030. Microsoft&rsquo;s 2025 Work Trend Index found 78% of leaders considering hiring for AI-specific roles. A marketer who already works this way is useful sooner. See the full argument and sources in <a href="/blogs/ai-native-digital-marketing-course-why-companies-need-it">AI-native marketing: why companies hire marketers trained AI-first</a>, and how we compare in <a href="/best-digital-marketing-course">the best digital marketing course in India</a>.</p>
<h2 id="what-you-build">What you build</h2>
<p>Each module ends with a project in your portfolio: a live website, an SEO audit and roadmap, a 30-day content calendar with one working automation, campaign setups on five platforms, a media plan, your own AI marketing assistant, a lead-to-CRM workflow with a chatbot, a brand kit, and an ad-account audit with a CRO test plan.</p>
<h2 id="ai-head-to-head">AI digital marketing course in India: AIM, IIM Calcutta, NIIT, Great Learning and Skill India</h2>
<p>Details were checked on 13 December 2026 from each provider&rsquo;s public page. Fees and batches change, so confirm them before you pay. We run AIM, so we are not neutral. &ldquo;Not listed&rdquo; means we did not find it on the page we read.</p>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Course</th><th>Length and format</th><th>Fee shown</th><th>Who it is for</th></tr></thead><tbody>
<tr class="aimb-hot"><td><strong>AIM, AI digital marketing course (us)</strong></td><td>12 weeks, 100 to 120 hours, live online, 8 to 10 pm IST, AI in all nine modules, 1-month agency internship</td><td>₹5,999 (limited tool access) or ₹9,999 (full tool access)</td><td>Students, freshers, career switchers and owners; no marketing experience needed</td></tr>
<tr><td><a href="https://www.iimcal.ac.in/ldp/digital-and-ai-driven-marketing-digiaim" rel="nofollow noopener">IIM Calcutta, Digital and AI-Driven Marketing (DigiAIM)</a></td><td>6 months, online</td><td>₹2,90,000 + GST</td><td>Graduates with at least 2 years of work experience</td></tr>
<tr><td><a href="https://www.niit.com/india/blog/best-digital-marketing-training-with-certification-guide" rel="nofollow noopener">NIIT, Digital Marketing program</a></td><td>20 to 24 weeks, online, mentor-led</td><td>₹65,000 to ₹75,000 + GST on its guide; the amount depends on the batch</td><td>Students and early-career learners</td></tr>
<tr><td><a href="https://greatlearning.in/digital-marketing/courses/fees" rel="nofollow noopener">Great Learning, PG Program in Strategic Digital Marketing</a></td><td>6 months, online</td><td>₹1,25,000 + GST</td><td>Working professionals who want a university-style certificate</td></tr>
<tr><td>Skill India Digital Hub, Certificate Course in Digital Marketing</td><td>140 hours, online, self-paced</td><td>Free, as listed on the portal</td><td>Beginners who want a free first step</td></tr>
</tbody></table></div>
<p>The fee gap is large, but the programs are different. IIM Calcutta and Great Learning are executive programs with an entry bar. The Skill India course is free and a good first step. If you want AI inside every module, live evening classes and an agency internship at one fee, that is what AIM is built for. Whatever you pick, ask what you build and whether the fee lists the tools.</p>
<h2 id="plan">The 12-week path</h2>
${PLAN}
${COMPARE_ALL}
${COMPARE_AI}
<h2 id="fee">Fee</h2>
<p>&#8377;5,999 with limited tool access, or &#8377;9,999 with full tool access. The tiers differ only in tool access and live ad experience.</p>
${FEE_TABLE}
${faqHtml(faq)}
<h2 id="ai-cities">AI digital marketing course by city</h2>
<p>The same live online AI course serves every city. Pick the page closest to you: ${['delhi', 'mumbai', 'bangalore', 'hyderabad', 'pune', 'chennai', 'kochi', 'kollam', 'coimbatore'].map((k) => bySlug[k]).filter(Boolean).map((x) => `<a href="/digital-marketing-course/${x.slug}">AI digital marketing course in ${esc(x.name)}</a>`).join(', ')}.</p>
<h2 id="more">More</h2>
<ul>
<li><a href="/digital-marketing-course">Digital marketing course in India: the full program</a></li>
<li><a href="/best-digital-marketing-course">Best digital marketing course in India: seven checks</a></li>
<li><a href="/vibe-marketing-course">Vibe marketing course</a></li>
<li><a href="/digital-marketing-course-online">Best online digital marketing course under &#8377;10,000</a></li>
<li><a href="/digital-marketing-course-with-internship">Digital marketing course with internship</a></li>
<li><a href="/digital-marketing-course-with-real-projects">Digital marketing course with real projects</a></li>
<li><a href="/digital-marketing-course-with-tool-access">Digital marketing course with tool access</a></li>
<li><a href="/digital-marketing-course-under-10000">Digital marketing course under &#8377;10,000</a></li>
<li><a href="/digital-marketing-course-syllabus">Digital marketing course syllabus</a></li><li><a href="/digital-marketing-course-after-12th">Digital marketing course after 12th</a></li><li><a href="/digital-marketing-projects">Digital marketing projects</a></li><li><a href="/digital-marketing-resume">Digital marketing resume</a></li><li><a href="/digital-marketing-freelancing">Digital marketing freelancing</a></li><li><a href="/digital-marketing-course-for-business-owners">Digital marketing course for business owners</a></li><li><a href="/digital-marketing-course-for-working-professionals">Digital marketing course for working professionals</a></li><li><a href="/performance-marketing-course">Performance marketing course</a></li>
<li><a href="/blogs/agentic-ai-marketing-work-competitors-hand-to-agents">The marketing work competitors are handing to AI agents</a></li>
<li><a href="/blogs/ai-in-marketing-course-what-to-look-for">Seven questions to ask before paying for an AI marketing course</a></li>
</ul>`;
  write('ai-digital-marketing-course.html', page({ theme: 'ocean', layout: 'left',
    path: p, title, desc, kicker: 'AI digital marketing course in India', h1: 'AI digital marketing course: an AI integrated digital marketing course with AI in every module',
    answer: 'An AI digital marketing course in India should teach you to do marketing work with AI tools, not only to read about them. AIM is a live online digital marketing with AI course: AI runs through all nine modules, with Claude, WordPress MCP and MCPs for ad accounts, 12 weeks, a 1-month agency internship, ₹5,999, or ₹9,999 with full tool access.',
    lead: 'AI now does most routine marketing tasks. This AI marketing course teaches you to direct it, check it and own the result, inside the real platforms.',
    crumbs: [['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['AI digital marketing course', null]], body, faq,
    course: courseLd({ name: 'AI Digital Marketing Course (AIM)', desc, path: p }),
    breadcrumb: crumbLd([['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['AI digital marketing course', p]]),
  }));
}

// ---------- Best digital marketing course (ranking page: why AI-native, why companies need it, why AIM) ----------
{
  const p = '/best-digital-marketing-course';
  const title = 'Best Digital Marketing Course in India 2027: Top 10 Compared';
  const desc = 'Best digital marketing course and institute in India for 2027: AIM, Digital Vidya, Kraftshala, IIDE, IIM Calcutta and more, compared on fee, length and format.';
  const faq = [
    ['Which is the best digital marketing course in India?', 'There is no single answer for everyone, so judge by seven checks: AI used inside every module, work inside the real platforms, real client work, a certificate from the agency, placement help, openly listed fees and trainers you can verify. AIM by Adsmentor is built to pass all seven, at Rs 5,999, or Rs 9,999 with full tool access.'],
    ['Which is the best digital marketing academy or institute in India?', 'Lists of the best institutes differ by who wrote them, so check the same things at each one: tools in the fee, AI in every module, trainers with public profiles and client budgets, the fee in writing, and what you can show at the end. AIM by Adsmentor is a live online academy that answers each of those openly, and the table on this page lets you put the same questions to any other institute.'],
    ['What makes a digital marketing course AI-native?', 'AI-native means the course is designed around working with AI from day one. Every module, from websites and SEO to ads and reporting, is taught with AI tools in the loop, and you check and own the output. An AI module bolted on at the end teaches you about AI instead of how to work with it.'],
    ['Why do companies need marketers trained AI-first?', 'AI now drafts a large share of routine marketing work, so companies pay for people who can direct the tools, check the output and explain the result. Surveys by the World Economic Forum, Microsoft and LinkedIn all point to AI skills as a fast-growing requirement. Our guide on AI-native marketing lists the sources.'],
    ['Is AIM better than a university or institute course?', 'It depends on what you need. University and large institute programs give a brand name and a longer syllabus at a much higher fee. AIM is shorter and cheaper, and built for people who want to work inside real platforms, finish a real agency month and leave with a portfolio. If you need a degree, choose a university.'],
    ['How much does the best digital marketing course cost in India?', 'Public fee listings for similar programs run from about Rs 25,000 to Rs 1.64 lakh. AIM lists two fees openly: Rs 5,999 with limited tool access and Rs 9,999 with full tool access. The training, internship and placement help are the same in both.'],
    ['Do I get a certificate and an internship?', 'Yes. Weeks 9 to 12 are a 1-month agency internship on real client tasks, and the agency issues the certificate. You also build a live portfolio of 9 projects on your own domain and hosting.'],
    ['Does the course guarantee a job?', 'No course can promise a job, and we do not. You get placement assistance with interview prep, a CV rewrite, 3 mock interviews and six months of dedicated mentor support after the course ends.'],
    ['Can I try it before paying in full?', 'There is a 7-day money-back guarantee, and the syllabus, brochure and fee are public on this site. Read the reviews on the Adsmentor Google Business Profile and the trainers LinkedIn recommendations before you pay.'],
    ['Which is the best digital marketing course online?', 'The best online course has live classes, real work inside the platforms, tool access and a fee you can see before you apply. AIM is a live online course with evening classes, a 1-month agency internship and two listed fees, ₹5,999 and ₹9,999. See the online course under Rs 10,000 page for the details.'],
    ['Is a 3 month digital marketing course worth it?', 'It can be, if the three months are mostly practice. AIM runs 12 weeks: 8 weeks of live training and a 1-month agency internship, so a good part of the time is real work. Judge any short course by the projects you can show at the end, not by the length.'],
    ['What are the 7 types of digital marketing?', 'The usual list is SEO, paid search ads, social media marketing, content marketing, email marketing, affiliate marketing and influencer marketing. AIM covers them inside its modules and four specialisations, with AI tools used in each.'],
    ['How do I earn 1 lakh per month in digital marketing?', 'No course can promise a salary, and we do not quote figures. Pay grows with skills you can prove: results from real campaigns, a live portfolio and a track record with clients or an agency. Choose a course that gives you real work to show.'],
    ['Is digital marketing a stressful job?', 'It can be busy, because campaigns, reports and client deadlines run on a schedule. Clear processes, good tools and AI help with the routine work, and that is why AIM trains you to work with AI from day one.'],
  ].concat(COMMON_FAQ.slice(0, 2));
  const TOP10 = [
    ['AIM by Adsmentor', '/digital-marketing-course', '&#8377;5,999 or &#8377;9,999', '12 weeks, live online, Monday to Friday 8 to 10 pm IST', '1-month agency internship, 9 portfolio projects', 'People who work or study and want live evening classes, tools in the fee and real agency work. Check us with the same questions as everyone else.'],
    ['Google Digital Marketing and E-commerce Certificate (Coursera)', 'https://grow.google/certificates/digital-marketing-ecommerce/', 'Monthly subscription; India price on Coursera', 'About 6 months at 10 hours a week, self-paced', 'Google certificate', 'A low-cost, self-paced first look. Ask yourself whether you will finish without live classes or a reviewer.'],
    ['NIDM, Bangalore', 'https://nidmindia.com/', '&#8377;25,000 to &#8377;75,000 (listing)', 'Classroom (BTM, Jayanagar, Koramangala) and online', 'Institute certificate', 'Bangalore learners who want a classroom. Ask what the lower and higher fee each include.'],
    ['Indras Academy, Bangalore', 'https://indrasacademy.com/digital-marketing-courses-in-bangalore/', '&#8377;28,000 (listing)', '4 months, classroom and online', 'Certificate and placement assistance', 'A Bangalore classroom with AI topics. Ask which AI tools you use on your own login.'],
    ['Digital Vidya, Certified AI Digital Marketing Master', 'https://www.digitalvidya.com/digital-marketing-course/', '&#8377;45,000 (scholarship fee; regular &#8377;65,000)', '6 months, live online, recordings for 5 years', 'Work-from-home internship for eligible learners', 'Learners who want a longer live online program. Ask about the internship entry criteria.'],
    ['Digital Academy 360, Bangalore', 'https://www.digitalacademy360.com/digital-marketing-courses-bangalore', '&#8377;1,35,000 to &#8377;3,30,000 (listing)', '3 to 12 months, classroom and online', 'Internship on the longer programs', 'People who want a long classroom program. Ask what the top tier adds, in writing.'],
    ['Kraftshala, Marketing Launchpad', 'https://www.kraftshala.com/marketing-launchpad/', '&#8377;1,64,000 + 18% GST', '6 months, 920+ hours, live', 'Placement; 60% fee refund if the job pays under &#8377;4.5 lakh', 'Full-time learners who want a placement-linked program. Read the placement terms before you pay.'],
    ['IIDE, Advanced Certification in Digital Marketing', 'https://iide.co/online-digital-marketing-course/', '&#8377;2,25,000', '4 months, online', 'Placement assistance', 'People who want an established brand online. Ask whether classes are live or recorded.'],
    ['IIM Calcutta, Digital and AI-Driven Marketing', 'https://www.iimcal.ac.in/ldp/digital-and-ai-driven-marketing-digiaim', '&#8377;2,90,000 + taxes', '6 months, Saturday online classes and 2 campus visits', 'IIM Calcutta executive certificate', 'Working managers who want an IIM name. Ask how much hands-on tool work is included.'],
    ['Simplilearn with SP Jain Global, AI-Powered Digital Marketing', 'https://www.simplilearn.com/pgp-digital-marketing-specialist-program', 'Not shown on the page', '5 months, live online', 'SP Jain certificate', 'People who want a university partner online. Ask for the fee and the project list in writing.'],
  ];
  const top10Ld = { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Best digital marketing courses in India, compared', itemListOrder: 'https://schema.org/ItemListOrderAscending', numberOfItems: TOP10.length,
    itemListElement: TOP10.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, url: u.startsWith('/') ? SITE + u : u })) };
  const TOP10_HTML = `<h2 id="top-10">Top 10 digital marketing courses in India (2027)</h2>
<p><strong>How we ranked them:</strong> AIM first, because we run it and know what it includes. The other nine by lowest fee shown, checked on each provider&rsquo;s own page on 5 December 2026 (Bangalore institutes from public listings collected on 3 November 2026). We did not score their teaching, since we have not attended it. Confirm every fee with the provider.</p>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>#</th><th>Course</th><th>Fee shown</th><th>Length and format</th><th>Ends with</th></tr></thead><tbody>
${TOP10.map(([n, u, fee, len, end], i) => `<tr${i === 0 ? ' class="aimb-hot"' : ''}><td>${i + 1}</td><td>${u.startsWith('/') ? `<a href="${u}">${n}</a>` : n}</td><td>${fee}</td><td>${len}</td><td>${end}</td></tr>`).join('\n')}
</tbody></table></div>
${TOP10.map(([n, u, fee, len, end, who], i) => `<h3>${i + 1}. ${n}</h3>\n<p>${who}</p>`).join('\n')}
<p>Looking for Bangalore only? See the <a href="/best-digital-marketing-courses-bangalore">best digital marketing courses in Bangalore, compared</a>. Want the questions to ask any course? Read <a href="/blogs/best-digital-marketing-courses-india-2026-how-to-choose">how to choose a digital marketing course in India</a>.</p>`;
  const body = `
${TOP10_HTML}
<h2 id="best-online">Best digital marketing course online: what to look for</h2>
<p>An online course only works if it is live and you do the work yourself. Look for evening or weekend live classes, tools you can use without buying them, a real internship and a fee shown openly. AIM offers all four online for &#8377;5,999 or &#8377;9,999, and the <a href="/digital-marketing-course-online">online course page</a> shows the plans side by side.</p>
<h2 id="seven-checks">How to pick the best digital marketing course: seven checks</h2>
<p>Most lists of the best digital marketing courses rank providers by brand name or fee. A better method is to check what you will actually do, then compare. Use these seven checks on any course, including ours.</p>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Check</th><th>Why it matters</th><th>What AIM does</th></tr></thead><tbody>
<tr><td>AI inside every module</td><td>AI is how the work is done now, so it should not be a single chapter.</td><td>AI runs through all nine modules, from week 1.</td></tr>
<tr><td>Work in real platforms</td><td>Watching a screen share does not build skill.</td><td>You log in and do the work yourself, with Claude, WordPress MCP and MCPs for ad accounts.</td></tr>
<tr><td>Real client work</td><td>Employers and clients trust work that was reviewed.</td><td>A 1-month agency internship on real client tasks, with a weekly mentor check-in.</td></tr>
<tr><td>A certificate that means something</td><td>A certificate from a place you worked beats one for watching videos.</td><td>The agency you interned at issues it.</td></tr>
<tr><td>Placement help</td><td>Good courses help you apply well, without promising what nobody can.</td><td>Interview prep, a CV rewrite, 3 mock interviews and six months of mentor support after the course.</td></tr>
<tr><td>Fees listed openly</td><td>Hidden fees and calls to sales make comparison hard.</td><td>&#8377;5,999 or &#8377;9,999, both on this page, with a 7-day money-back guarantee.</td></tr>
<tr><td>Trainers you can check</td><td>You should be able to verify who teaches you.</td><td>Public LinkedIn profiles for every trainer on the <a href="/about">about page</a>.</td></tr>
</tbody></table></div>
<h2 id="ai-native">AI-native or AI as a module: why it matters</h2>
<p>Many courses now advertise AI. Look at where it sits in the syllabus. When AI is one module near the end, you learn the old way of doing each task first and a separate way of using AI afterwards, and you never practise the two together. In an AI-native course the order is reversed: you learn each marketing skill while directing AI to do the routine part, then check what it produced.</p>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th></th><th>AI as one module</th><th>AI-native (AIM)</th></tr></thead><tbody>
<tr><td>Where AI appears</td><td>One chapter, often near the end</td><td>All nine modules, from week 1</td></tr>
<tr><td>How you learn a task</td><td>By hand first, AI as an extra</td><td>With AI in the loop, with you checking the result</td></tr>
<tr><td>What you practise</td><td>Prompts</td><td>Whole workflows: audits, reports, site builds, ad reviews, bots</td></tr>
<tr><td>What you leave with</td><td>Knowledge about AI tools</td><td>A portfolio built with AI and a month of agency work</td></tr>
</tbody></table></div>
<p>For the deeper argument with sources, read <a href="/blogs/ai-native-digital-marketing-course-why-companies-need-it">AI-native marketing: why companies hire marketers trained AI-first</a>.</p>
<h2 id="why-companies">Why companies need AI-native marketers</h2>
<ul>
<li><strong>The work itself has changed.</strong> First drafts, keyword grouping, report summaries and ad variations now take minutes with AI. Companies still need people to set the goal, steer the tools, catch errors and explain the result to a client.</li>
<li><strong>Employers say so.</strong> The World Economic Forum&rsquo;s Future of Jobs Report 2025 found that 86% of surveyed employers expect AI and information processing technologies to transform their business by 2030. Microsoft&rsquo;s 2025 Work Trend Index found 78% of leaders considering hiring for AI-specific roles. LinkedIn expects 70% of the skills used in most jobs to change by 2030, with AI as the catalyst. Sources are listed in the <a href="/blogs/ai-native-digital-marketing-course-why-companies-need-it#sources">guide</a>.</li>
<li><strong>Speed without checking is a risk.</strong> AI can be confidently wrong, and an ad account or a client site is real money. People trained to check are worth more than people trained only to prompt.</li>
<li><strong>Teams want people who are useful in week 1.</strong> A marketer who has already built a site, audited SEO and reviewed an ad account with AI tools needs less hand-holding.</li>
</ul>
<h2 id="why-aim">Why we think AIM is the best choice, and who it is not for</h2>
<ul>
<li><strong>It passes the seven checks above</strong>, and you can verify each one on this site instead of taking our word for it.</li>
<li><strong>Public proof.</strong> 4.9 out of 5 from 59 Google reviews of the Adsmentor program, and LinkedIn recommendations that link to each person&rsquo;s profile. Students from the program behind AIM have moved into roles at &#8377;5 to 15 LPA, see <a href="/#salary">where they landed</a>.</li>
<li><strong>A price anyone can compare.</strong> Two listed fees, one training.</li>
</ul>
<p><strong>It is not the right fit if</strong> you need a university degree, a classroom with campus life, or a promise of a job. It is live online only, and no course can promise a job.</p>
<h2 id="fee">What the best digital marketing course costs in India</h2>
${FEE_TABLE}
<h2 id="plan">What you do, week by week</h2>
${PLAN}
${COMPARE_ALL}
${COMPARE_AI}
${faqHtml(faq)}
<h2 id="more">More</h2>
<ul>
<li><a href="/digital-marketing-course">Digital marketing course in India: the full program</a></li>
<li><a href="/ai-digital-marketing-course">AI digital marketing course in India</a></li>
<li><a href="/digital-marketing-course-syllabus">Digital marketing course syllabus</a></li>
<li><a href="/digital-marketing-course-with-internship">Digital marketing course with internship</a></li>
<li><a href="/blogs/best-digital-marketing-courses-india-2026-how-to-choose">How to choose the best digital marketing course in India</a></li>
<li><a href="/blogs/ai-in-marketing-course-what-to-look-for">Seven questions to ask before paying for an AI marketing course</a></li>
</ul>
<h2 id="sources">Sources</h2>
<ul>
${TOP10.filter(([n, u]) => !u.startsWith('/')).map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${n}</a>, provider page checked 5 Dec 2026</li>`).join('\n')}
<li>Bangalore institute fees: public listings collected 3 Nov 2026</li>
</ul>`;
  write('best-digital-marketing-course.html', page({ theme: 'forest', layout: 'left',
    path: p, title, desc, kicker: 'Best digital marketing course', h1: 'Best digital marketing course in India: the top 10 compared (2027)',
    answer: 'The best digital marketing course in India is the one where you work inside real tools, finish work you can show, and can check the trainers. Fees run from a monthly subscription for self-paced certificates to ₹2.9 lakh for IIM Calcutta. AIM is a live online option at ₹5,999 or ₹9,999, with AI in every module and a 1-month agency internship.',
    lead: 'Ten digital marketing courses and institutes in India compared on fee, length, format and what you finish with, plus seven checks to judge any of them.',
    crumbs: [['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Best digital marketing course', null]], body, faq,
    course: courseLd({ name: 'Best Digital Marketing Course in India (AIM)', desc, path: p }),
    breadcrumb: crumbLd([['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Best digital marketing course', p]]),
    extraLd: [top10Ld],
  }));
}

// ---------- vibe marketing course ----------
{
  const p = '/vibe-marketing-course';
  const title = 'Vibe Marketing Course in India (Live Online, 12 Weeks) | AIM';
  const desc = 'Vibe marketing course in India, live online: 12 weeks, real client projects, agency internship certificate, 9-project portfolio, placement help. Rs 5,999.';
  const faq = [
    ['Is there a vibe marketing course in India?', 'Yes. AIM by Adsmentor teaches vibe marketing live online to students across India, Monday to Friday, 8 to 10 pm IST. It runs 12 weeks with a 1-month agency internship, and costs Rs 5,999, or Rs 9,999 with full tool access.'],
    ['What is vibe marketing?', 'Vibe marketing means describing the marketing outcome you want in plain language and directing AI tools to build and run it, then checking and improving the result yourself. Our guide on what vibe marketing is explains it in full.'],
    ['Do I need to code for a vibe marketing course?', 'No. Module 1 teaches vibe coding, where you describe a landing page to AI coding tools instead of writing it by hand, and you start from zero.'],
    ['Is this vibe marketing course online or in a classroom?', 'It is live online only, so you can join from any city in India. Classes run Monday to Friday, 8 to 10 pm IST, and weekends are for doubt clearing, project reviews and interview prep. There is no campus and no travel.'],
    ['What certificate do I get?', 'The 1-month agency internship ends with a certificate issued by the agency you worked at. You also keep the projects you did there for your portfolio, as far as the agency allows.'],
    ['Which tools will I use in the vibe marketing course?', 'You work inside real platforms, including Claude, WordPress with WordPress MCP, Elementor, Canva, Semrush, Ahrefs, Gemini, Google Ads, Meta Ads, GA4 and Google Tag Manager. The full tool access plan covers Claude, Semrush, Gemini Pro, Google AI Pro, Ahrefs, SpyFu, Ubersuggest and Canva.'],
    ['How many hours a day do I need?', 'Plan for about 2 hours a day on live class days, plus time for projects. If you can use a laptop and give the program 2 hours a day, you can keep up.'],
    ['Who teaches the course?', 'Four trainers, each owning an area: Kautilya Roshan (advertising), Sumit Chaudhari (performance and growth), Kailas Nath R (agentic AI and digital marketing) and Ankita Kumari (CRM and retention). Each has a public LinkedIn profile you can check before you pay.'],
    ['Is the course suitable for beginners, freelancers and job seekers?', 'Yes, all three take the same nine modules at the same fee. Freelancers use the portfolio and SOPs to find first clients, the agency track adds the internship, and job seekers get a CV rewrite, 3 mock interviews and placement support. No course can promise a job, and we do not.'],
    ['Is there a vibe marketing course in Bangalore?', 'Yes. Learners in Bangalore join the AIM vibe marketing course live online, Monday to Friday, 8 to 10 pm IST, so it fits around a day job and there is no commute to a centre. It is the same 12-week course with a 1-month agency internship, for Rs 5,999 or Rs 9,999 with full tool access.'],
    ['Is there a vibe marketing course in Chennai?', 'Yes. Learners in Chennai take the same live online AIM vibe marketing course: 12 weeks, evening classes from 8 to 10 pm IST, a 1-month agency internship and a 7-day money-back guarantee. Fees are Rs 5,999, or Rs 9,999 with full tool access.'],
    ['Is a 2-month vibe marketing program enough?', 'It can teach the tools, but two months rarely leaves time for real client work. Check whether the program ends with an internship or live projects you can show, whether the fee is published, and whether you will build with AI yourself or watch demos. AIM runs 12 weeks so the last month can be an agency internship.'],
  ].concat(COMMON_FAQ.slice(0, 3));
  const body = `
<h2 id="what-it-is">What a vibe marketing course should teach</h2>
<p>Vibe marketing is the habit of telling AI what you want and steering the output, instead of doing each step by hand. It is only useful if you also know what good looks like, so a course has to teach both the tools and the marketing. Read the full explanation in <a href="/blogs/what-is-vibe-marketing">what vibe marketing is and how to start</a>.</p>
<h2 id="how-we-teach">How AIM teaches it</h2>
<ul>
<li><strong>Build:</strong> a WordPress site and a landing page created by describing them, with WordPress MCP and AI coding tools.</li>
<li><strong>Research and plan:</strong> Claude and Claude Code for audits, keyword clusters and content plans.</li>
<li><strong>Run:</strong> ads on five platforms, DM and WhatsApp automations, chatbots and CRO tests.</li>
<li><strong>Check:</strong> you review every output, because AI can be confidently wrong and the account is yours.</li>
</ul>
<h3>Vibe marketing course at a glance</h3>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Item</th><th>Detail</th></tr></thead><tbody>
<tr><td>Format</td><td>Live online, Monday to Friday, 8 to 10 pm IST</td></tr>
<tr><td>Length</td><td>12 weeks (100 to 120 hours of training), nine modules, ending with a 1-month agency internship</td></tr>
<tr><td>Coding</td><td>Not needed. You start from zero and describe what you want to AI coding tools.</td></tr>
<tr><td>Fee</td><td>&#8377;5,999 with limited tool access, or &#8377;9,999 with full tool access. Same training in both.</td></tr>
<tr><td>Refund</td><td>7-day money-back guarantee</td></tr>
</tbody></table></div>
<p><strong>Student rating:</strong> <a href="https://share.google/klspcrG4NiSVKVm7u" target="_blank" rel="noopener">4.9 out of 5 from 59 Google reviews &#8599;</a>. Students from the Adsmentor program behind AIM have been placed at &#8377;5 to 15 LPA, and every profile is public: <a href="/#salary">see where they landed</a>. No course can promise a job, and we do not.</p>
<h2 id="syllabus">Vibe marketing course syllabus</h2>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Weeks</th><th>What you learn</th><th>What you finish with</th></tr></thead><tbody>
<tr><td>1 to 4</td><td>Five core modules, with AI in each: websites with WordPress, WordPress MCP and vibe coding; SEO and AI search; social media, content and automations; ads on five platforms; media planning</td><td>A live portfolio site, an SEO roadmap, a content calendar and campaign setups</td></tr>
<tr><td>5 to 8</td><td>Four specialisations, all included: AI Generalist, Marktech, Branding and Content, Performance and Growth</td><td>Your own AI marketing assistant, a lead-to-CRM workflow with a chatbot, a brand kit and an ad-account audit</td></tr>
<tr><td>9 to 12</td><td>A 1-month agency internship on real client tasks</td><td>An internship certificate from the agency, plus a CV rewrite and 3 mock interviews</td></tr>
</tbody></table></div>
<p class="aimb-small">Syllabus last updated <time datetime="2026-12-02">2 December 2026</time>. Classes are live online, Monday to Friday, 8 to 10 pm IST. Weeks 9 to 12 are a 1-month agency internship.</p>
<h3 id="syllabus-modules">The nine modules, one by one</h3>
<details class="cv-q" open><summary>Module 1. Web development: WordPress, WordPress MCP and vibe coding <span class="aimb-small">(Weeks 1 to 4)</span></summary><p>Build a site in WordPress and a landing page by describing it to AI coding tools. Connect Claude to WordPress through MCP and direct it to build pages and fix issues. Forms, speed basics, tracking setup and publishing on your own domain.</p><p><strong>You build:</strong> Your live portfolio website and one landing page.</p></details>
<details class="cv-q"><summary>Module 2. SEO and AI search <span class="aimb-small">(Weeks 1 to 4)</span></summary><p>Audit a real brand for Google and for AI search answers, with AI helping at each step.</p><p><strong>You build:</strong> An SEO audit and a 3-month roadmap.</p></details>
<details class="cv-q"><summary>Module 3. Social media, content and automations <span class="aimb-small">(Weeks 1 to 4)</span></summary><p>Plan content with AI, then set up an automation that runs.</p><p><strong>You build:</strong> A 30-day content calendar and one working DM or WhatsApp automation.</p></details>
<details class="cv-q"><summary>Module 4. Ads on Facebook, Instagram, LinkedIn, Snapchat and X <span class="aimb-small">(Weeks 1 to 4)</span></summary><p>Set up campaigns on five platforms, working with MCPs for ad accounts.</p><p><strong>You build:</strong> Campaign setups on all 5 platforms with a test plan.</p></details>
<details class="cv-q"><summary>Module 5. Media planning <span class="aimb-small">(Weeks 1 to 4)</span></summary><p>Plan channels, budget and timing for a brand launch.</p><p><strong>You build:</strong> A full media plan for a brand launch.</p></details>
<details class="cv-q"><summary>Module 6. AI Generalist specialisation <span class="aimb-small">(Weeks 5 to 8)</span></summary><p>Tie the skills together so one person can do the work of a small team, using Claude, Claude Code and MCP servers. You also learn to earn from AI: content automations, AI services and more, with the process to follow for each.</p><p><strong>You build:</strong> Your own AI marketing assistant, set up for real tasks, and a first AI service offer.</p></details>
<details class="cv-q"><summary>Module 7. Marktech specialisation <span class="aimb-small">(Weeks 5 to 8)</span></summary><p>GA4, Google Tag Manager and CRM stacks, workflows in n8n, Zapier and Make, website and WhatsApp chatbots, and CRO automations.</p><p><strong>You build:</strong> A lead-to-CRM workflow with a working chatbot.</p></details>
<details class="cv-q"><summary>Module 8. Branding and Content specialisation <span class="aimb-small">(Weeks 5 to 8)</span></summary><p>Content engines that stay on brand.</p><p><strong>You build:</strong> A brand kit and a 30-day AI-assisted content engine.</p></details>
<details class="cv-q"><summary>Module 9. Performance and Growth specialisation <span class="aimb-small">(Weeks 5 to 8)</span></summary><p>Ads, CRO and ecommerce growth.</p><p><strong>You build:</strong> An ad-account audit and a CRO test plan.</p></details>
<h2 id="two-meanings">Two meanings of vibe marketing: which one this course is</h2>
<p>You will see the term used two ways. Some brands use it for building a feeling around the brand, through style, culture and tone, instead of listing product features. In AI circles it means directing AI tools to build and run marketing work from plain-language instructions. This course teaches the second meaning, the hands-on one, and the brand side comes in through the Branding and Content specialisation.</p>
<h2 id="what-you-build">What you build with it</h2>
<ul>
<li>A live website on your own domain, built by describing it and directing WordPress MCP and AI coding tools.</li>
<li>An SEO audit and roadmap, and a 30-day content calendar with one working automation.</li>
<li>Campaign setups on five platforms, and a media plan.</li>
<li>Your own AI marketing assistant, and a lead-to-CRM workflow with a chatbot.</li>
<li>A brand kit, and an ad-account audit with a CRO test plan.</li>
</ul>
<h2 id="who-for">Who it suits</h2>
<p>Freelancers who want to deliver more client work alone, people who want to work in or start an agency, and job seekers who need proof of real work. You do not need to code, and you start from zero. Learners join live from any city, including <a href="/digital-marketing-course/delhi">Delhi NCR</a>, <a href="/digital-marketing-course/mumbai">Mumbai</a>, <a href="/digital-marketing-course/bangalore">Bangalore</a>, <a href="/digital-marketing-course/hyderabad">Hyderabad</a>, <a href="/digital-marketing-course/pune">Pune</a>, <a href="/digital-marketing-course/chennai">Chennai</a>, <a href="/digital-marketing-course/jaipur">Jaipur</a> and <a href="/digital-marketing-course/kochi">Kochi</a>.</p>
${DIFF('')}
<h2 id="plan">The 12-week path</h2>
${PLAN}
<h2 id="tools">Tools you work in</h2>
<p>You log in and use the real platforms, from week 1. The list includes Claude and Claude Code, WordPress with WordPress MCP, Elementor, Wix, Canva, Semrush, Ahrefs, SpyFu, Ubersuggest, Gemini, Perplexity, Zapier, n8n, Make, HubSpot, Shopify, Google Ads, Meta Ads, Snapchat Ads, GA4, Google Tag Manager, Looker Studio and WhatsApp automations. That is part of the 40+ tools in the program. The &#8377;5,999 plan gives limited access, and the &#8377;9,999 plan gives full access to the paid tools.</p>
<h2 id="trainers">Who teaches it</h2>
<ul>
<li><a href="https://www.linkedin.com/in/kautilyaroshan/" target="_blank" rel="noopener">Kautilya Roshan</a>: advertising consultant, IIT Delhi certified, has trained 9,000+ marketers.</li>
<li><a href="https://www.linkedin.com/in/sumitchaudhari2405/" target="_blank" rel="noopener">Sumit Chaudhari</a>: performance marketing and growth strategist for consumer apps.</li>
<li><a href="https://www.linkedin.com/in/iamknr" target="_blank" rel="noopener">Kailas Nath R</a>: digital marketing and agentic AI consultant who delivers and audits GTM and CRM automation builds.</li>
<li><a href="https://www.linkedin.com/in/ankita-kumari-0510/" target="_blank" rel="noopener">Ankita Kumari</a>: retention and lifecycle specialist.</li>
</ul>
<p>Together they have managed &#8377;19 Cr+ in media spend. Check every profile yourself before you pay.</p>
<h2 id="cities">Vibe marketing course in Bangalore, Chennai, Hyderabad and other cities</h2>
<p>Many people look for a vibe marketing course in their own city, so here is how it works where you live. AIM has no centre to travel to. Every class is live online from 8 to 10 pm IST, which suits people who already work a day job in a tech city and students in smaller towns alike. The fee, syllabus, internship and trainers are the same in every city. Bangalore learners often compare it with centre-based programs; our <a href="/best-digital-marketing-courses-bangalore">comparison of the best digital marketing courses in Bangalore</a> lists them side by side, including vibe marketing options.</p>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>City</th><th>How you join</th><th>Local page</th></tr></thead><tbody>
<tr><td>Bangalore</td><td>Live online after work, no commute across the city</td><td><a href="/digital-marketing-course/bangalore">Course in Bangalore</a></td></tr>
<tr><td>Chennai</td><td>Live online in the evening, weekend project reviews</td><td><a href="/digital-marketing-course/chennai">Course in Chennai</a></td></tr>
<tr><td>Hyderabad</td><td>Live online, same batch as every other city</td><td><a href="/digital-marketing-course/hyderabad">Course in Hyderabad</a></td></tr>
<tr><td>Mumbai and Pune</td><td>Live online, internship done remotely with the agency</td><td><a href="/digital-marketing-course/mumbai">Mumbai</a>, <a href="/digital-marketing-course/pune">Pune</a></td></tr>
<tr><td>Delhi NCR</td><td>Live online, 8 to 10 pm IST</td><td><a href="/digital-marketing-course/delhi">Course in Delhi NCR</a></td></tr>
<tr><td>Kerala</td><td>Live online from Kochi, Thiruvananthapuram, Kozhikode or anywhere in the state</td><td><a href="/digital-marketing-course/kerala">Course in Kerala</a></td></tr>
</tbody></table></div>
<h2 id="vs-short-programs">12-week vibe marketing course vs a 2-month AI marketing program</h2>
<p>Several institutes now sell short AI and vibe marketing programs of about two months. They can be a good taste of the tools. Before you choose, compare them on the points that decide whether you can get work afterwards.</p>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>What to check</th><th>Typical 2-month program</th><th>AIM vibe marketing course</th></tr></thead><tbody>
<tr><td>Length</td><td>About 8 weeks</td><td>12 weeks (100 to 120 hours of training): 8 weeks of modules, then a 4-week agency internship</td></tr>
<tr><td>Fee on the page</td><td>Often hidden behind a call</td><td>Published: &#8377;5,999 or &#8377;9,999</td></tr>
<tr><td>Who builds</td><td>Often tool demos and brand case studies</td><td>You build: a live site, ads on five platforms, automations and your own AI assistant</td></tr>
<tr><td>Proof at the end</td><td>Course certificate</td><td>Agency internship certificate plus a 9-project portfolio</td></tr>
<tr><td>Refund</td><td>Varies, check the policy</td><td>7-day money-back guarantee</td></tr>
</tbody></table></div>
<p>Ask for each of these in writing, whichever course you pick.</p>
<h2 id="online-vs-campus">Online vibe marketing course or a city campus course?</h2>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>What to check</th><th>AIM (live online)</th></tr></thead><tbody>
<tr><td>Where you attend</td><td>From home, any city in India</td></tr>
<tr><td>Fee shown upfront</td><td>Yes: &#8377;5,999 or &#8377;9,999, no other add-ons</td></tr>
<tr><td>Refund</td><td>7-day money-back guarantee, and you pay only after the onboarding call</td></tr>
<tr><td>Real work</td><td>1-month agency internship with an agency certificate</td></tr>
<tr><td>Trainer proof</td><td>Public LinkedIn profile for every trainer</td></tr>
<tr><td>Student proof</td><td>4.9 out of 5 from 59 Google reviews, and placements at &#8377;5 to 15 LPA with public profiles</td></tr>
</tbody></table></div>
<p>Ask any institute, ours included, to show the same six things in writing before you pay.</p>
<h2 id="hindi" lang="hi">हिंदी में सारांश: भारत में वाइब मार्केटिंग कोर्स</h2>
<p lang="hi">AIM (AI in Marketing, Adsmentor की ओर से) भारत का एक लाइव ऑनलाइन वाइब मार्केटिंग कोर्स है। इसमें आप AI टूल्स को सही निर्देश देकर वेबसाइट, कंटेंट, विज्ञापन और ऑटोमेशन बनाना सीखते हैं, और नतीजे को खुद जाँचते हैं।</p>
<ul lang="hi">
<li><strong>अवधि:</strong> 12 हफ्ते, 9 मॉड्यूल, और आखिर में 1 महीने की एजेंसी इंटर्नशिप, जिसका सर्टिफिकेट एजेंसी देती है।</li>
<li><strong>क्लास:</strong> लाइव ऑनलाइन, सोमवार से शुक्रवार, रात 9 से 11 बजे (IST)। वीकेंड पर डाउट क्लियरिंग और प्रोजेक्ट रिव्यू।</li>
<li><strong>कोडिंग:</strong> ज़रूरी नहीं। आप ज़ीरो से शुरू करते हैं।</li>
<li><strong>फीस:</strong> &#8377;5,999 (सीमित टूल एक्सेस) या &#8377;9,999 (पूरा टूल एक्सेस)। ट्रेनिंग और इंटर्नशिप दोनों में एक जैसी है।</li>
<li><strong>गारंटी:</strong> 7 दिन की मनी-बैक गारंटी, और भुगतान ऑनबोर्डिंग कॉल के बाद ही।</li>
<li><strong>रेटिंग:</strong> Google पर 59 रिव्यू के साथ 4.9/5।</li>
</ul>
<p lang="hi">कोई भी कोर्स नौकरी की गारंटी नहीं दे सकता, और हम भी नहीं देते। शुरू करने के लिए ऊपर दी गई फीस और सिलेबस देखें।</p>
${COMPARE_ALL}
<h2 id="fee">Fee</h2>
<p>&#8377;5,999 with limited tool access, or &#8377;9,999 with full tool access (Claude, Semrush, Gemini Pro, Google AI Pro, Ahrefs, SpyFu, Ubersuggest and Canva). The training is the same in both.</p>
${faqHtml(faq)}
<h2 id="more">More</h2>
<ul>
<li><a href="/digital-marketing-course">Digital marketing course in India: the full program</a></li>
<li><a href="/ai-digital-marketing-course">AI digital marketing course</a></li>
<li><a href="/best-digital-marketing-course">Best digital marketing course in India</a></li>
<li><a href="/digital-marketing-course-with-internship">Digital marketing course with internship</a></li>
<li><a href="/digital-marketing-course-syllabus">Digital marketing course syllabus</a></li><li><a href="/digital-marketing-course-after-12th">Digital marketing course after 12th</a></li>
<li><a href="/best-vibe-marketing-courses-india">Best vibe marketing courses in India, compared</a></li>
<li><a href="/blogs/what-is-vibe-marketing">What vibe marketing is</a></li>
<li><a href="/blogs/vibe-marketing-course-india-what-you-learn">Vibe marketing buyer checklist: what to learn</a></li>
<li><a href="/case-studies/seo-case-study-rank-1-google-15-days">Case study: how this page reached first place on Google in 15 days</a></li>
</ul>`;
  write('vibe-marketing-course.html', page({ theme: 'plum', layout: 'card',
    path: p, title, desc, kicker: 'Vibe marketing course', h1: 'Vibe marketing course in India: direct AI to do the work, then own the result',
    answer: 'A vibe marketing course in India teaches AI-driven campaigns, vibe coding (building landing pages and tools from AI prompts) and automated marketing workflows. AIM runs one live online for students in any city, including Bangalore and Chennai: you direct AI to build websites, content, ads and automations, then check the result and own it. AIM teaches it hands-on in 12 weeks, with an agency internship, for ₹5,999, or ₹9,999 with full tool access, and a 7-day money-back guarantee.',
    lead: 'Learn vibe marketing inside the real tools, on briefs shaped like company work, then prove it in a 1-month agency internship.',
    crumbs: [['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Vibe marketing course', null]], body, faq,
    course: courseLd({ name: 'Vibe Marketing Course (AIM)', desc, path: p, rating: true, reviews: [{ '@type': 'Review', reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5' }, author: { '@type': 'Person', name: 'Joyshree Goswami' }, reviewBody: 'Kautilya Roshan sir was our trainer! He was very helpful and we have enjoyed his class!!', publisher: { '@type': 'Organization', name: 'Google' } }] }),
    breadcrumb: crumbLd([['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Vibe marketing course', p]]),
  }));
}

// ---------- Best vibe marketing courses (comparison page for the head term; checked 1 Dec 2026) ----------
{
  const p = '/best-vibe-marketing-courses-india';
  const title = 'Best Vibe Marketing Courses in India 2026, Compared | AIM';
  const desc = 'Vibe marketing courses in India compared: length, format, fee shown, internship and who each suits. AIM, Digital Academy 360, StraTechGy, Udemy, Lapaas.';
  const faq = [
    ['Which is the best vibe marketing course in India?', 'It depends on what you need. A self-paced Udemy course or a one-day recorded workshop suits a cheap first look. A classroom program in Bangalore or Chennai suits people who want a centre. AIM suits people who want live online classes, a published fee and a 1-month agency internship at the end. Compare on length, fee shown, who builds, proof at the end and refund rules.'],
    ['What is a vibe marketing course?', 'A vibe marketing course teaches you to describe the marketing result you want in plain language, direct AI tools to build it, and check the output yourself. Typical topics are AI-driven campaigns, vibe coding for landing pages and tools, and automated marketing workflows.'],
    ['How long is a vibe marketing course?', 'It ranges from a few hours (self-paced video courses) to one day (workshops), two to three months (institute programs) and 12 weeks (AIM: 8 weeks of training and a 4-week agency internship).'],
    ['How much does a vibe marketing course cost in India?', 'Prices vary a lot, and several institutes do not show the fee on the page. AIM lists Rs 5,999 with limited tool access and Rs 9,999 with full tool access. For the others, check the current fee on their own pages before you decide.'],
    ['Do I need to know coding to join?', 'No, for the programs compared here the point is to describe what you want to AI tools. Ask whichever course you pick whether you will build things yourself or watch demos.'],
    ['Is a 2-month vibe marketing program enough?', 'It can teach the tools. Two months rarely leaves room for real client work, so check whether the program ends with an internship or live projects you can show.'],
    ['Online or in a city centre?', 'Online suits people with a job or college and anyone outside a big city. A centre suits people who learn better in a room. AIM is live online only, so you can join from Bangalore, Chennai, Hyderabad or any other city.'],
    ['Where can I read the fee, syllabus and trainers for AIM?', 'On the AIM vibe marketing course page: fee, 12-week syllabus, tools and the four trainers with public LinkedIn profiles.'],
  ];
  const body = `
<h2 id="compared">Vibe marketing courses in India, compared</h2>
<p>Looking for the AIM course itself? Go straight to the <a href="/vibe-marketing-course">vibe marketing course in India</a> page for the syllabus, fee and internship.</p>
<p>This table uses what each provider shows publicly, plus fee and tool details that AIM confirmed directly with the providers. Details were checked on 1 December 2026 and can change, so confirm them on the provider&rsquo;s own page before you pay. We run AIM, so read our row with that in mind.</p>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Course</th><th>Length and format</th><th>Fee</th><th>Tools included in the fee</th><th>Ends with</th></tr></thead><tbody>
<tr><td><a href="/vibe-marketing-course">AIM vibe marketing course</a></td><td>12 weeks, 100 to 120 hours of training, live online, Monday to Friday 8 to 10 pm IST</td><td>Published: &#8377;5,999 or &#8377;9,999</td><td>Yes, on your own email ID, listed by name (limited in the &#8377;5,999 plan, full in the &#8377;9,999 plan)</td><td>Live projects, 1-month agency internship, agency certificate. 1-on-1 doubt sessions in English, Hindi, Malayalam and Tamil. EMI options</td></tr>
<tr><td>Digital Academy 360, AI and vibe marketing</td><td>2 months, evening classes, 80+ hours, online or Bangalore centres</td><td>Courses starts from &#8377;15,000/-</td><td>Not included</td><td>Course certificate</td></tr>
<tr><td>StraTechGy, vibe marketing AI powered</td><td>3 months, online and Tamil Nadu centres</td><td>Check their page</td><td>Not included</td><td>Capstone project</td></tr><tr><td>UpskillRocket, digital marketing and AI courses</td><td>Check their page</td><td>Check their page</td><td>Not included</td><td>Check their page</td></tr>
<tr><td>Udemy, vibe coding for digital marketing</td><td>Self-paced, about 5 hours, 45 lectures</td><td>Set on Udemy</td><td>Not included</td><td>Check the Udemy listing</td></tr>
<tr><td>Lapaas, vibe marketing workshop</td><td>Recorded workshop in Hindi, built around one day of work</td><td>Check their page</td><td>Not included</td><td>A client-ready system you build during the workshop</td></tr>
</tbody></table></div>
<h2 id="who-suits">Who each option suits</h2>
<ul>
<li><strong>Self-paced video course:</strong> you want a low-cost first look at the tools and can stay disciplined without a teacher.</li>
<li><strong>One-day recorded workshop:</strong> you already work in marketing and want a fast, practical start in Hindi.</li>
<li><strong>Institute program in Bangalore or Chennai:</strong> you want a set timetable, a centre to attend, or a short structured program.</li>
<li><strong>AIM:</strong> you want live online classes from any city, a published fee, and a real agency month so you leave with proof of work. It is not for you if you need a classroom or a university degree. No course can promise a job, and we do not.</li>
</ul>
<h2 id="why-aim">Why people choose AIM: tools in the fee, real agency work, four specialisations</h2>
<p>Our aim is to make this kind of training affordable and still taught by working trainers. These are the points we think set AIM apart. Where we compare, we compare only with what other providers show on their public pages.</p>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>What you get</th><th>How it works at AIM</th></tr></thead><tbody>
<tr><td>Tools included in the fee</td><td>&#8377;5,999 gives limited tool access. &#8377;9,999 gives full tool access: Claude, Semrush, Gemini Pro, Google AI Pro, Ahrefs, SpyFu, Ubersuggest and Canva. The full tool list is published on this page, and access is set up on each student's own email ID. You do not buy subscriptions on top to do the course work.</td></tr>
<tr><td>Real agency projects for your portfolio</td><td>A 1-month internship on real client tasks, plus a 9-project portfolio on your own domain. The program ends with a real-projects portfolio you can show to clients and employers, and the agency issues the certificate.</td></tr>
<tr><td>Trainers who work in the field</td><td>Four trainers across advertising, performance and growth, agentic AI and CRM. Each has a public LinkedIn profile you can check before you pay.</td></tr>
<tr><td>Four specialisations, all included</td><td>AI Generalist, Marktech, Branding and Content, and Performance and Growth. You go deep in the domain you want after the core modules.</td></tr>
<tr><td>Three tracks, same fee</td><td>Freelancer (find and serve your own clients), Agency (join or run an agency team) and Job (CV, mock interviews, placement help). Pick the one that matches your goal.</td></tr>
<tr><td>A fee you can see</td><td>Two published fees and a 7-day money-back guarantee. No call needed to learn the price.</td></tr>
</tbody></table></div>
<p>Whichever course you pick, ask in writing: which paid tools can I use, for how long, and what do I pay for them on top of the fee? Some providers list a grid of tools without saying what the fee covers.</p>
<p>See how the three tracks work on the <a href="/digital-marketing-course">full program page</a>.</p>
<h2 id="checks">Five checks before you pay for any vibe marketing course</h2>
<ol>
<li><strong>Is the fee on the page?</strong> If you need a call to learn the price, ask why.</li>
<li><strong>Do you build or watch?</strong> Ask for the list of things you will make in week 1.</li>
<li><strong>Is there real work at the end?</strong> An internship or client brief beats a certificate for watching videos.</li>
<li><strong>Can you check the trainers?</strong> Look for public profiles and real accounts they have managed.</li>
<li><strong>What is the refund rule?</strong> Get it in writing. AIM gives a 7-day money-back guarantee.</li>
</ol>
<p>The full version, with examples, is in our <a href="/blogs/vibe-marketing-course-india-what-you-learn">vibe marketing buyer checklist</a>. New to the term? Start with <a href="/blogs/what-is-vibe-marketing">what vibe marketing is</a>.</p>
<h2 id="aim">What the AIM vibe marketing course includes</h2>
<ul>
<li><strong>Build:</strong> a WordPress site and landing page created by describing them, with WordPress MCP and AI coding tools.</li>
<li><strong>Run:</strong> ads on five platforms, DM and WhatsApp automations, chatbots and CRO tests.</li>
<li><strong>Check:</strong> you review every output, because AI can be confidently wrong and the account is yours.</li>
<li><strong>Prove:</strong> a 9-project portfolio and a 1-month agency internship with an agency certificate.</li>
</ul>
<p>Rating: 4.9 out of 5 from 59 Google reviews of the Adsmentor program behind AIM. Full syllabus, tools and trainers are on the <a href="/vibe-marketing-course">vibe marketing course page</a>.</p>
${COMPARE_ALL}
<h2 id="fee">Fee</h2>
${FEE_TABLE}
${faqHtml(faq)}
<h2 id="more">More</h2>
<ul>
<li><a href="/vibe-marketing-course">Vibe marketing course in India: AIM syllabus, fee and internship</a></li>
<li><a href="/blogs/vibe-marketing-course-india-what-you-learn">Vibe marketing buyer checklist: what to learn</a></li>
<li><a href="/blogs/what-is-vibe-marketing">What vibe marketing is</a></li>
<li><a href="/best-digital-marketing-course">Best digital marketing course in India</a></li>
<li><a href="/ai-digital-marketing-course">AI digital marketing course in India</a></li>
</ul>
<h2 id="sources">Sources</h2>
<ul>
<li><a href="https://www.digitalacademy360.com/ai-automation-vibe-marketing-courses" target="_blank" rel="noopener">Digital Academy 360: AI vibe marketing certification course page</a>, checked 1 Dec 2026</li>
<li><a href="https://www.stratechgy.in/courses/vibe-marketing" target="_blank" rel="noopener">StraTechGy: vibe marketing course page</a>, checked 1 Dec 2026</li>
<li>Udemy: Vibe Coding for Digital Marketing course listing (search results summary), checked 1 Dec 2026</li>
<li><a href="https://lapaas.com/vibe-marketing-workshop" target="_blank" rel="noopener">Lapaas: vibe marketing workshop page</a>, checked 1 Dec 2026</li>
</ul>`;
  write('best-vibe-marketing-courses-india.html', page({ theme: 'plum', layout: 'left',
    path: p, title, desc, kicker: 'Best vibe marketing courses', h1: 'Best vibe marketing courses in India, compared',
    answer: 'A vibe marketing course teaches you to direct AI tools to build campaigns, landing pages and automations, then check the result yourself. In India the options run from self-paced video courses and one-day workshops to 2 and 3 month institute programs and AIM, a 12-week live online course with a 1-month agency internship, from ₹5,999 (₹9,999 with full tool access).',
    lead: 'Length, format, fee shown and what each course ends with, so you can compare before you pay.',
    crumbs: [['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Best vibe marketing courses', null]], body, faq,
    course: courseLd({ name: 'Vibe Marketing Course (AIM)', desc, path: p }),
    breadcrumb: crumbLd([['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Best vibe marketing courses', p]]),
  }));
}


// ---------- Best digital marketing courses in Bangalore (comparison page for the head term; checked 5 Dec 2026) ----------
{
  const p = '/best-digital-marketing-courses-bangalore';
  const title = 'Best Digital Marketing Course in Bangalore (2027), Compared';
  const desc = 'Best digital marketing courses in Bangalore compared: NIDM, Digital Academy 360, Indras, ExcelR, Web Marketing Academy and AIM. Format, length and fee.';
  const LIST = [
    ['AIM (AI in Marketing) by Adsmentor', '/digital-marketing-course/bangalore', 'Live online, join from anywhere in Bangalore', '12 weeks: 8 weeks of training and a 1-month agency internship, 100 to 120 hours, Monday to Friday 8 to 10 pm IST', 'Published: &#8377;5,999 (limited tool access) or &#8377;9,999 (full tool access)', 'Agency internship certificate and a 9-project portfolio on your own domain', '&#8377;5,999 or &#8377;9,999'],
    ['National Institute of Digital Marketing (NIDM)', 'https://nidmindia.com/', 'Classroom (BTM, Jayanagar, Koramangala) and online', '55+ modules and 100 hours of practical training, as listed on its site', 'Not shown on the page; ask for a written quote', 'Institute certificate; the site mentions placement support', '&#8377;25,000 to &#8377;75,000'],
    ['Digital Academy 360', 'https://www.digitalacademy360.com/digital-marketing-courses-bangalore', 'Classroom at Bangalore centres, and online', '12-month leadership program with a 6-month internship (240+ hours), plus 6-month and 3-month courses; AI and vibe marketing course of 2 months (80+ hours)', 'Vibe marketing course listed from &#8377;15,000; other fees on request', 'Course certificate; internship on the longer programs', '&#8377;1,35,000 to &#8377;3,30,000 (long programs); vibe course from &#8377;15,000'],
    ['Indras Academy', 'https://indrasacademy.com/digital-marketing-courses-in-bangalore/', 'Classroom (Varthur Main Road) and online', '30 modules, as listed on its course page', 'Not shown on the page; EMI mentioned', 'Course certificate and placement assistance', '&#8377;28,000 (4-month master program)'],
    ['ExcelR', 'https://excelr.com/digital-marketing-course-training-in-bangalore', 'Online, with Bangalore listing', '120+ hours over 6 months', 'Not shown on the course page we checked', 'ExcelR course completion certificate', 'Not collected'],
    ['Web Marketing Academy', 'https://www.webmarketingacademy.in/', 'Classroom in Indiranagar, instructor-led', 'Modern Digital Marketing Certificate Course; length on request', 'Not shown on the page', 'Certificate and a live portfolio project, as its page describes', '&#8377;49,000 to &#8377;65,000 + GST'],
  ];
  const faq = [
    ['Which is the best digital marketing course in Bangalore?', 'There is no single best one for everyone. A classroom institute suits you if you want to travel to a centre on a fixed timetable. A live online course suits you if you work or study and want evening classes. AIM is the live online option on this list: ₹5,999 or ₹9,999, 12 weeks, a 1-month agency internship and a 7-day money-back guarantee. Compare the table above before you pay anyone.'],
    ['Which is the best digital marketing institute in Bangalore?', 'Compare institutes on four things you can check: whether the fee is published, whether you work inside real ad accounts and tools, whether there is an internship or real client work at the end, and whether you can look up the trainers. Ranking lists are often written by one of the institutes on the list, including this one, so check the facts yourself.'],
    ['Is there a good digital marketing academy in Bangalore with AI?', 'Several Bangalore institutes now list AI modules. Ask whether AI is used inside every module or taught as one chapter at the end. At AIM, AI is part of every module, and you work in tools such as Claude, Gemini, WordPress MCP and Semrush.'],
    ['What is the fee for a digital marketing course in Bangalore?', 'Most Bangalore institutes we checked on 5 December 2026 do not show the fee on the page, so ask for a written quote that includes taxes and tools. AIM lists ₹5,999 with limited tool access and ₹9,999 with full tool access.'],
    ['Is there a vibe marketing course in Bangalore?', 'Yes. Digital Academy 360 runs an AI and vibe marketing course at its Bangalore centres. AIM runs a live online vibe marketing course that you can join from Bangalore, with a 1-month agency internship.'],
    ['Classroom or online: which is better in Bangalore?', 'Classroom suits people who learn better in a room and live near the centre. Online suits people who would lose an hour or more to Bangalore traffic, or who study after work. The skill you leave with depends on the practice, not the room.'],
    ['Which 6 month digital marketing course is best in Bangalore?', 'Length alone does not make a course better. Ask how many hours you spend working inside real tools and ad accounts, and whether there is real client work at the end. AIM is 12 weeks, about 3 months: 8 weeks of live training and a 1-month agency internship, so you finish sooner and can start applying.'],
    ['What are the 7 types of digital marketing?', 'The usual list is SEO, paid search ads, social media marketing, content marketing, email marketing, affiliate marketing and influencer marketing. A good course lets you practise the ones you need most. AIM covers them inside its modules and four specialisations, with AI tools used in each.'],
    ['Can I earn 1 lakh per month from digital marketing in Bangalore?', 'Nobody can promise a figure, and we do not quote salaries. Pay depends on your skills, the proof of work you can show, the role and the company. A portfolio of real projects and an internship help you in interviews more than a certificate alone.'],
    ['Does any course guarantee a job?', 'No course can promise a job, and we do not. Read the written placement terms of any institute that advertises a guarantee.'],
  ];
  const itemList = { '@context': 'https://schema.org', '@type': 'ItemList', name: 'Digital marketing courses in Bangalore, compared', itemListOrder: 'https://schema.org/ItemListUnordered', numberOfItems: LIST.length,
    itemListElement: LIST.map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n.replace(/&#8377;/g, 'Rs '), url: u.startsWith('/') ? SITE + u : u })) };
  const body = `
<h2 id="compared">Best digital marketing courses in Bangalore, compared</h2>
<p>This table uses what each institute shows on its own public page, checked on 5 December 2026. Fees and formats change, so confirm them with the institute before you pay. We run AIM, so read our row with that in mind and check the others yourself.</p>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Course or institute</th><th>Format in Bangalore</th><th>Length</th><th>Listed fee</th><th>Fee on own page (5 Dec)</th><th>Ends with</th></tr></thead><tbody>
${LIST.map(([n, u, f, l, fee, end, listed]) => `<tr><td>${u.startsWith('/') ? `<a href="${u}">${n}</a>` : n}</td><td>${f}</td><td>${l}</td><td>${listed}</td><td>${fee}</td><td>${end}</td></tr>`).join('\n')}
</tbody></table></div>
<p class="aimb-small">Several institutes do not publish fees on their own pages. Listed fees come from public listings we collected on 3 November 2026; ask each institute for a written quote.</p>
<h2 id="institutes">The institutes and academies, one by one</h2>
<h3>1. AIM (AI in Marketing) by Adsmentor: live online, AI in every module</h3>
<p>AIM is a live online program, so you join from Koramangala, Whitefield, Electronic City or anywhere else without a commute. Classes run Monday to Friday, 8 to 10 pm IST. Weeks 1 to 4 are core skills, weeks 5 to 8 are four specialisations, and weeks 9 to 12 are a 1-month internship at a partner agency on real client tasks. The fee is on the page: &#8377;5,999 with limited tool access or &#8377;9,999 with full tool access, with a 7-day money-back guarantee. Read the <a href="/digital-marketing-course/bangalore">digital marketing course in Bangalore</a> page for the syllabus and projects.</p>
<h3>2. National Institute of Digital Marketing (NIDM)</h3>
<p>NIDM runs classroom branches in BTM, Jayanagar and Koramangala, plus online classes. Its site lists 55+ modules, 100 hours of practical training and two years of student support. The fee is not on the page, so ask for it in writing.</p>
<h3>3. Digital Academy 360</h3>
<p>Digital Academy 360 has centres across Bangalore and online batches. It lists a 12-month leadership program with a 6-month internship, shorter 6 and 3 month courses, and a 2-month AI and vibe marketing course of 80+ hours, listed from &#8377;15,000. Tools are not part of that fee, so ask which paid tools you can use.</p>
<h3>4. Indras Academy</h3>
<p>Indras Academy offers classroom and online training from Varthur Main Road, with a 30-module syllabus that now includes AI tools for marketers. The page mentions EMI but not the fee.</p>
<h3>5. ExcelR</h3>
<p>ExcelR lists a digital marketing course of 120+ hours over 6 months for Bangalore learners, with a course completion certificate. Check the current fee and whether classes are live or recorded.</p>
<h3>6. Web Marketing Academy</h3>
<p>Web Marketing Academy is a classroom institute in Indiranagar with instructor-led training and a live portfolio project. Ask for the length, fee and batch size.</p>
<h2 id="vibe-bangalore">Vibe marketing and AI courses in Bangalore</h2>
<p>If you are searching for a vibe marketing course in Bangalore, the two options we found are Digital Academy 360&rsquo;s AI and vibe marketing course at its centres, and the live online <a href="/vibe-marketing-course">vibe marketing course in India</a> from AIM, which you can join from Bangalore. The full side by side is on our <a href="/best-vibe-marketing-courses-india">vibe marketing courses comparison</a>.</p>
<h2 id="checks">Five checks before you join any institute in Bangalore</h2>
<ol>
<li><strong>Is the fee written down?</strong> Ask for a written quote with taxes, tools and exam fees.</li>
<li><strong>Do you work in real accounts?</strong> Ask what you will build in the first two weeks.</li>
<li><strong>Is AI inside every module?</strong> One AI chapter at the end is not the same thing.</li>
<li><strong>What is at the end?</strong> An internship or client work you can show beats a certificate for attendance.</li>
<li><strong>Can you check the trainers?</strong> Look for public profiles and real work.</li>
</ol>
${COMPARE_ALL}
<h2 id="fee">Fee</h2>
${FEE_TABLE}
${faqHtml(faq)}
<h2 id="more">More</h2>
<ul>
<li><a href="/digital-marketing-course/bangalore">Digital marketing course in Bangalore: live online, AI in every module</a></li>
<li><a href="/best-digital-marketing-course">Best digital marketing course in India</a></li>
<li><a href="/ai-digital-marketing-course">AI integrated digital marketing course in India</a></li>
<li><a href="/vibe-marketing-course">Vibe marketing course in India</a></li>
<li><a href="/blogs/digital-marketing-course-fees-india-2026">Digital marketing course fees in India</a></li>
</ul>
<h2 id="sources">Sources</h2>
<ul>
<li><a href="https://nidmindia.com/" target="_blank" rel="noopener">NIDM: home page</a>, checked 5 Dec 2026</li>
<li><a href="https://www.digitalacademy360.com/digital-marketing-courses-bangalore" target="_blank" rel="noopener">Digital Academy 360: digital marketing courses in Bangalore</a> and <a href="https://www.digitalacademy360.com/ai-automation-vibe-marketing-courses-bangalore" target="_blank" rel="noopener">AI and vibe marketing course</a>, checked 5 Dec 2026</li>
<li><a href="https://indrasacademy.com/digital-marketing-courses-in-bangalore/" target="_blank" rel="noopener">Indras Academy: digital marketing courses in Bangalore</a>, checked 5 Dec 2026</li>
<li><a href="https://excelr.com/digital-marketing-course-training-in-bangalore" target="_blank" rel="noopener">ExcelR: digital marketing course training in Bangalore</a>, checked 5 Dec 2026</li>
<li><a href="https://www.webmarketingacademy.in/" target="_blank" rel="noopener">Web Marketing Academy: home page</a>, checked 5 Dec 2026</li>
</ul>`;
  write('best-digital-marketing-courses-bangalore.html', page({ theme: 'ocean', layout: 'left',
    path: p, title, desc, kicker: 'Best digital marketing course in Bangalore', h1: 'Best digital marketing course in Bangalore: institutes compared (2027)',
    answer: 'The best digital marketing course in Bangalore depends on how you want to learn. Classroom institutes such as NIDM, Digital Academy 360, Indras Academy and Web Marketing Academy suit people who can reach a centre. AIM by Adsmentor is a live online option for Bangalore learners: 12 weeks, AI in every module, a 1-month agency internship, ₹5,999 or ₹9,999 with the fee published.',
    lead: 'Format, length, fee shown and what each course ends with, for the institutes and academies Bangalore learners search for most.',
    crumbs: [['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Best course in Bangalore', null]], body, faq,
    course: courseLd({ name: 'Digital Marketing Course for Bangalore (AIM)', desc, path: p, city: 'Bangalore' }),
    breadcrumb: crumbLd([['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Best course in Bangalore', p]]),
    extraLd: [itemList],
  }));
}

// ---------- online course ----------
{
  const p = '/digital-marketing-course-online';
  const title = 'Best Online Digital Marketing Course in India (2027)';
  const desc = 'Best online digital marketing course in India: live evening classes, tool access, 1-month agency internship, 6 months of mentor support. Rs 5,999 or Rs 9,999.';
  const faq = [
    ['Are the classes live or pre-recorded?', 'They are live, Monday to Friday, 8 to 10 pm IST. Weekends are used for one-on-one doubt clearing, project reviews and interview prep.'],
    ['Is an online digital marketing course as good as a classroom one?', 'It can be, if the classes are live and you do real work. AIM is live, with weekly assignments for your portfolio, one-on-one doubt clearing on weekends and a 1-month online agency internship.'],
    ['Can I do it while working or studying?', 'Yes. The evening schedule was set so learners can join alongside a job or college.'],
    ['What do I need to take part?', 'A laptop and a stable internet connection. The portfolio website, domain and hosting are included, and the ₹9,999 plan adds tool access.'],
    ['Is there an online digital marketing course under ₹10,000?', 'Yes. AIM costs ₹5,999 with limited tool access or ₹9,999 with full tool access. Both plans include the same live training and the 1-month agency internship, and the listed fee is what you pay for the course.'],
    ['Which tools do I get access to?', 'The ₹5,999 plan gives limited tool access and the ₹9,999 plan gives full tool access, set up on your own email ID. The fee note under the fee table names the tools.'],
    ['Is there a 2027 batch of the online digital marketing course?', 'Classes run live in the evening and a new batch opens regularly. Apply on the site and the team shares the next start date, so you do not have to wait for a new year.'],
  ].concat(COMMON_FAQ.slice(2, 4));
  const body = `
<h2 id="how-it-works">How the online course works</h2>
<p>Classes run live, Monday to Friday, 8 to 10 pm IST. You work inside the platforms yourself, not on a trainer&rsquo;s screen. Each week has one assignment that goes into your portfolio, and weekends are for one-on-one doubt clearing, project reviews and interview prep.</p>
${DIFF('')}
<h2 id="under-10000">Online digital marketing course under &#8377;10,000</h2>
<p>You do not need a lakh to learn digital marketing online (see the <a href="/digital-marketing-course-under-10000">digital marketing course under &#8377;10,000</a> page). AIM has two openly listed plans: <strong>&#8377;5,999</strong> with limited tool access, and <strong>&#8377;9,999</strong> with full tool access. The training is the same in both. Only tool access and live ad experience differ, so you can start with the lower plan and still do the 12 weeks and the internship.</p>
<h2 id="tool-access">Tool access: what you can work in</h2>
<p>Tools are part of the plan, not an extra bill. The &#8377;5,999 plan gives limited tool access, the &#8377;9,999 plan gives full tool access, and both are set up on your own email ID. The fee note below the fee table names the tools, so you can compare them with what other courses ask you to buy.</p>
<h2 id="internship">The internship is online too</h2>
<p>Weeks 9 to 12 are a 1-month internship at a partner agency on real client tasks, with a mentor check-in every week. The certificate comes from the agency, so it shows real work and not only that you finished classes.</p>
<h2 id="plan">The 12-week path</h2>
${PLAN}
${COMPARE_ALL}
<h2 id="fee">Online course fee compared with other programs</h2>
${FEE_TABLE}
${faqHtml(faq)}
<h2 id="cities">Join from your city</h2>
<p>${CITIES.map((c) => `<a href="/digital-marketing-course/${c.slug}">${esc(c.name)}</a>`).join(', ')}.</p>
<p>See also the <a href="/digital-marketing-course">full program page</a> and the <a href="/best-digital-marketing-course">best digital marketing course comparison</a>, the <a href="/ai-digital-marketing-course">AI integrated digital marketing course</a>, the <a href="/digital-marketing-course-with-internship">course with internship</a> and the <a href="/blogs/best-digital-marketing-courses-india-2026-how-to-choose">guide to choosing a course</a>.</p>`;
  write('digital-marketing-course-online.html', page({ theme: 'forest', layout: 'center',
    path: p, title, desc, kicker: 'Online digital marketing course', h1: 'Best online digital marketing course in India, with live evening classes',
    answer: 'The best online digital marketing course under ₹10,000 has live classes, tool access and real work you can show. AIM runs live classes Monday to Friday, 8 to 10 pm IST, with a 1-month online agency internship, for ₹5,999 with limited tool access or ₹9,999 with full tool access.',
    lead: 'Learn online, live, in the evening, with tools and an agency internship included. ₹5,999 or ₹9,999.',
    crumbs: [['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Online course', null]], body, faq,
    course: courseLd({ name: 'Online Digital Marketing Course (AIM)', desc, path: p }),
    breadcrumb: crumbLd([['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Online course', p]]),
  }));
}

// ---------- digital marketing course with real projects ----------
{
  const p = '/digital-marketing-course-with-real-projects';
  const title = 'AI Integrated Digital Marketing Course With Live Projects';
  const desc = 'Digital marketing course with real projects: 9 portfolio projects, a live site on your own domain and a 1-month agency internship. Rs 5,999 or Rs 9,999.';
  const faq = [
    ['Which digital marketing course has real projects?', 'Look for work that could go in front of a client, done in the real platforms, and reviewed by someone. AIM has nine portfolio projects, one per module, and weeks 9 to 12 are real client tasks at a partner agency with a weekly mentor check-in.'],
    ['Is this a digital marketing course with live projects?', 'Yes. Every project runs live: your own website on your own domain and hosting, campaign setups in the real ad platforms, a working automation and a chatbot. Weeks 9 to 12 are live client tasks at a partner agency, reviewed by a mentor every week.'],
    ['What is the difference between a real project and a mock project?', 'A mock project is a made-up brief, often marked once or not at all. A real project uses a live site or account, or a real client task, and someone reviews it. Ask any course which one it means and ask to see sample work.'],
    ['What projects do I build at AIM?', 'A live website on your own domain, an SEO audit and roadmap, a 30-day content calendar with one working automation, campaign setups on five platforms, a media plan, your own AI marketing assistant, a lead-to-CRM workflow with a chatbot, a brand kit, and an ad-account audit with a CRO test plan.'],
    ['Are the client tasks in the internship real?', 'Yes. Weeks 9 to 12 are a 1-month internship at a partner agency on real client tasks in the areas you trained in. A mentor checks in every week and the agency issues the certificate.'],
    ['Do I need to pay for tools to do the projects?', 'No separate purchase is needed to do the course work. The ₹5,999 plan has limited tool access and the ₹9,999 plan has full tool access, set up on your own email ID.'],
    ['Can I show these projects to employers or clients?', 'Yes. The work goes into a portfolio site on your own domain and hosting. The internship work is written up for the portfolio, with the client details handled as the agency allows.'],
  ].concat(COMMON_FAQ.slice(0, 2));
  const body = `
<h2 id="what-real-means">What counts as a real project</h2>
<p>A real project is work you could hand to a client. It runs in a live platform, it has a result you can point to, and someone reviews it. A mock project is a made-up brief that nobody checks. Many courses use the word project for both, so ask which one you are buying.</p>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Question</th><th>Mock project</th><th>Real project at AIM</th></tr></thead><tbody>
<tr><td>Brief</td><td>Made up for the class</td><td>A live site, live platforms or a real client task</td></tr>
<tr><td>Where you work</td><td>A slide or a document</td><td>The real tools, on your own login</td></tr>
<tr><td>Review</td><td>Often none</td><td>Trainer review per module, weekly mentor check-in in the internship</td></tr>
<tr><td>What you keep</td><td>A report</td><td>A portfolio site on your own domain</td></tr>
</tbody></table></div>
<h2 id="nine-projects">The nine projects you build</h2>
<p>Each of the nine modules ends with a project that goes into your portfolio.</p>
<ul>
<li>A live website on your own domain and hosting</li>
<li>An SEO audit and roadmap</li>
<li>A 30-day content calendar with one working automation</li>
<li>Campaign setups on five platforms</li>
<li>A media plan</li>
<li>Your own AI marketing assistant, set up for real tasks</li>
<li>A lead-to-CRM workflow with a chatbot</li>
<li>A brand kit</li>
<li>An ad-account audit with a CRO test plan</li>
</ul>
<p>See also the longer <a href="/digital-marketing-projects">list of digital marketing project ideas</a>, and how to put them in a <a href="/digital-marketing-resume">digital marketing resume</a>.</p>
<h2 id="client-work">Then a month of real client work</h2>
<p>Weeks 9 to 12 are a 1-month internship at a partner agency. You take client tasks in your strongest area, such as SEO, content, ad setups or automations, and a mentor checks in every week. The agency issues the certificate, so it shows work you did and not only classes you attended. The <a href="/digital-marketing-course-with-internship">internship page</a> shows the four weeks.</p>
${DIFF('')}
<h2 id="tools-for-projects">Tools for the projects</h2>
<p>You work in the real platforms from week 1, and the <a href="/digital-marketing-course-with-tool-access">tool access page</a> lists the tools per plan. The &#8377;5,999 plan gives limited tool access and the &#8377;9,999 plan gives full tool access: Claude, Semrush, Gemini Pro, Google AI Pro, Ahrefs, SpyFu, Ubersuggest and Canva. The training and internship are the same in both plans.</p>
<h2 id="plan">The 12-week path</h2>
${PLAN}
${COMPARE_ALL}
<h2 id="fee">Fee</h2>
<p>&#8377;5,999 with limited tool access, or &#8377;9,999 with full tool access, with a 7-day money-back guarantee.</p>
${FEE_TABLE}
${faqHtml(faq)}
<h2 id="more">More</h2>
<ul>
<li><a href="/digital-marketing-course">Digital marketing course in India: the full program</a></li>
<li><a href="/digital-marketing-course-online">Best online digital marketing course under &#8377;10,000</a></li>
<li><a href="/ai-digital-marketing-course">AI integrated digital marketing course</a></li>
<li><a href="/best-digital-marketing-course">Best digital marketing course in India</a></li>
<li><a href="/blogs/digital-marketing-course-with-real-projects-what-counts">Digital marketing course with real projects: seven checks</a></li>
<li><a href="/blogs/best-online-digital-marketing-course-under-10000-india">Best online digital marketing course under &#8377;10,000: seven checks</a></li>
</ul>`;
  write('digital-marketing-course-with-real-projects.html', page({ theme: 'ember', layout: 'left',
    path: p, title, desc, kicker: 'Digital marketing course with real projects', h1: 'Digital marketing course with real, live projects, not mock briefs',
    answer: 'A digital marketing course with real projects gives you work you could hand to a client: a live site, real platforms and a reviewer. AIM has nine portfolio projects and a 1-month agency internship on real client tasks, for ₹5,999, or ₹9,999 with full tool access.',
    lead: 'Build nine portfolio projects, then spend a month on real client tasks at an agency. Online, from ₹5,999.',
    crumbs: [['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Course with real projects', null]], body, faq,
    course: courseLd({ name: 'Digital Marketing Course With Real Projects (AIM)', desc, path: p }),
    breadcrumb: crumbLd([['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Course with real projects', p]]),
  }));
}

// ---------- digital marketing course with tool access ----------
{
  const p = '/digital-marketing-course-with-tool-access';
  const title = 'Digital Marketing Course With Tool Access Included | AIM';
  const desc = 'Digital marketing course with tool access in the fee: Spectra Pro, Elementor Pro, Canva and Semrush at Rs 5,999, or Claude, Ahrefs and more at Rs 9,999.';
  const faq = [
    ['Which digital marketing course includes tool access?', 'AIM includes tool access in the fee. The ₹5,999 plan has limited tool access (Spectra Pro, Elementor Pro, Canva and Semrush, plus domain and hosting). The ₹9,999 plan has full tool access: Claude, Semrush, Gemini Pro, Google AI Pro, Ahrefs, SpyFu, Ubersuggest and Canva.'],
    ['What does tool access mean in a course?', 'It means you get a working login to the paid tools you need for the assignments, for a stated period, without buying subscriptions yourself. Ask which tools, how long, and whether the login is on your own email ID.'],
    ['Do I have to buy any tools on top of the fee?', 'No subscriptions are needed to do the course work. Access is set up on your own email ID in both plans.'],
    ['What is the difference between limited and full tool access?', 'Limited tool access gives you the website, design and SEO tools you need for the portfolio projects. Full tool access adds the AI assistants and more SEO tools. The training and the agency internship are the same in both plans.'],
    ['Do other courses include tools in the fee?', 'Most of the programs we looked at do not list tools as included. Check each provider and ask for the tool list in writing before you pay.'],
    ['Is domain and hosting included?', 'Yes. Domain and hosting for your portfolio site are part of the plan, so the live website project does not cost extra.'],
  ].concat(COMMON_FAQ.slice(0, 2));
  const body = `
<h2 id="what-access-means">What tool access should mean</h2>
<p>Many courses teach tools and then leave you to pay for them. Tool access in the fee means you get a login to the paid tools you need for the work, without buying subscriptions yourself. Before you pay any course, ask four things: which tools, for how long, on whose login, and whether anything else is billed.</p>
<h2 id="what-you-get">What you get in each AIM plan</h2>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Plan</th><th>Fee</th><th>Tools</th></tr></thead><tbody>
<tr><td>Limited tool access</td><td>&#8377;5,999</td><td>Spectra Pro, Elementor Pro, Canva and Semrush, plus domain and hosting</td></tr>
<tr class="aimb-hot"><td><strong>Full tool access</strong></td><td><strong>&#8377;9,999</strong></td><td>Claude, Semrush, Gemini Pro, Google AI Pro, Ahrefs, SpyFu, Ubersuggest and Canva</td></tr>
</tbody></table></div>
<p>Access is set up on your own email ID, so the tools are yours to work in. The training, the nine portfolio projects and the 1-month agency internship are the same in both plans, and there is a 7-day money-back guarantee.</p>
<h2 id="where-used">Where each tool is used</h2>
<ul>
<li><strong>Website and design tools:</strong> the live portfolio site on your own domain, landing pages and brand kit.</li>
<li><strong>SEO tools:</strong> keyword research, audits and the SEO roadmap project.</li>
<li><strong>AI assistants:</strong> research, drafts, reports, your own AI marketing assistant and the lead workflow.</li>
<li><strong>Design tools:</strong> ad creatives and content calendars.</li>
</ul>
<p>See the <a href="/digital-marketing-course-with-real-projects">real projects page</a> for what you build with them and the <a href="/digital-marketing-course-online">online course under &#8377;10,000</a> for the plans side by side.</p>
${DIFF('')}
<h2 id="plan">The 12-week path</h2>
${PLAN}
${COMPARE_ALL}
<h2 id="fee">Fee</h2>
<p>&#8377;5,999 with limited tool access, or &#8377;9,999 with full tool access.</p>
${FEE_TABLE}
${faqHtml(faq)}
<h2 id="more">More</h2>
<ul>
<li><a href="/digital-marketing-course">Digital marketing course in India: the full program</a></li>
<li><a href="/digital-marketing-course-online">Best online digital marketing course under &#8377;10,000</a></li>
<li><a href="/digital-marketing-course-with-real-projects">Digital marketing course with real projects</a></li>
<li><a href="/ai-digital-marketing-course">AI integrated digital marketing course</a></li>
<li><a href="/best-digital-marketing-course">Best digital marketing course in India</a></li>
</ul>`;
  write('digital-marketing-course-with-tool-access.html', page({ theme: 'ocean', layout: 'center',
    path: p, title, desc, kicker: 'Digital marketing course with tool access', h1: 'Digital marketing course with tool access included in the fee',
    answer: 'A digital marketing course with tool access gives you a login to the paid tools you need, without buying subscriptions yourself. AIM includes limited tool access at ₹5,999 and full tool access at ₹9,999, set up on your own email ID.',
    lead: 'Paid tools are part of the fee, not an extra bill. ₹5,999 or ₹9,999.',
    crumbs: [['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Course with tool access', null]], body, faq,
    course: courseLd({ name: 'Digital Marketing Course With Tool Access (AIM)', desc, path: p }),
    breadcrumb: crumbLd([['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Course with tool access', p]]),
  }));
}

// ---------- digital marketing course under 10,000 ----------
{
  const p = '/digital-marketing-course-under-10000';
  const title = 'Digital Marketing Course Under 10,000: Fees and Plans | AIM';
  const desc = 'Digital marketing course under Rs 10,000 (under 10k): two plans at Rs 5,999 and Rs 9,999, live classes, tool access, 9 projects and a 1-month agency internship.';
  const faq = [
    ['Is there a digital marketing course under ₹10,000?', 'Yes. AIM costs ₹5,999 with limited tool access or ₹9,999 with full tool access. Both are under ₹10,000 and include the 12 weeks of live classes, nine projects and the 1-month agency internship.'],
    ['What is the best digital marketing course under 10k?', 'Judge it by what the fee includes: live classes, tool access, real project work and an internship, all shown openly. AIM lists two fees, ₹5,999 and ₹9,999, and says what each includes. Compare any course on the same checks.'],
    ['What do I get for ₹5,999?', 'The 12-week live program, nine portfolio projects, the 1-month agency internship, limited tool access (Spectra Pro, Elementor Pro, Canva and Semrush, plus domain and hosting), placement help and a 7-day money-back guarantee.'],
    ['What do I get for ₹9,999?', 'Everything in the ₹5,999 plan plus full tool access: Claude, Semrush, Gemini Pro, Google AI Pro, Ahrefs, SpyFu, Ubersuggest and Canva.'],
    ['Are there extra costs on top of ₹5,999 or ₹9,999?', 'No subscriptions are needed to do the course work, and domain and hosting for your portfolio are part of the plan. Ask any other course for the full cost in writing.'],
    ['Is a course under ₹10,000 worth it compared with a ₹1 lakh bootcamp?', 'Fee alone does not decide it. The public listings we collected in October 2026 for other programs ran from ₹25,000 to ₹1.64 lakh. What matters is live classes, real work and proof you can show. No course, cheap or costly, can promise a job.'],
  ].concat(COMMON_FAQ.slice(0, 2));
  const body = `
<h2 id="what-10000-buys">What a digital marketing course under &#8377;10,000 can include</h2>
<p>A low fee does not have to mean a thin course. It does mean you should check what the fee covers. AIM keeps both plans under &#8377;10,000 and lists exactly what each one includes.</p>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>What is included</th><th>&#8377;5,999</th><th>&#8377;9,999</th></tr></thead><tbody>
<tr><td>12 weeks, 100 to 120 hours of training, live online</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Nine portfolio projects and a 1-month agency internship</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Domain and hosting for your portfolio</td><td>Yes</td><td>Yes</td></tr>
<tr><td>Tool access</td><td>Limited: Spectra Pro, Elementor Pro, Canva and Semrush</td><td>Full: Claude, Semrush, Gemini Pro, Google AI Pro, Ahrefs, SpyFu, Ubersuggest and Canva</td></tr>
<tr><td>7-day money-back guarantee</td><td>Yes</td><td>Yes</td></tr>
</tbody></table></div>
<p>Placement help covers a CV rewrite, 3 mock interviews and 6 months of mentor support after the course. We do not promise a job. See the <a href="/digital-marketing-course-with-tool-access">tool access page</a> for the tools and the <a href="/digital-marketing-course-with-real-projects">real projects page</a> for the nine projects.</p>
<h2 id="which-plan">Which plan to pick</h2>
<ul>
<li>Pick &#8377;5,999 if you mainly want to build the website, SEO and design projects and finish the internship.</li>
<li>Pick &#8377;9,999 if you also want the AI assistants and the full set of SEO tools for your own work.</li>
</ul>
<p>The training does not change between the plans, so you can start with the lower one.</p>
<h2 id="checks">Checks for any course under 10k</h2>
<ol>
<li>Are the classes live, and when?</li>
<li>Which tools are included, and on whose login?</li>
<li>Is there real project or client work?</li>
<li>Who issues the certificate?</li>
<li>Is the fee shown without a sales call?</li>
<li>What is the refund rule?</li>
</ol>
<p>The longer version is in the blog on the <a href="/blogs/best-online-digital-marketing-course-under-10000-india">seven checks before you pay</a>. Classes run online, so see the <a href="/digital-marketing-course-online">online digital marketing course</a> page for the schedule.</p>
${DIFF('')}
<h2 id="plan">The 12-week path</h2>
${PLAN}
${COMPARE_ALL}
<h2 id="fee">Fee</h2>
<p>&#8377;5,999 with limited tool access, or &#8377;9,999 with full tool access.</p>
${FEE_TABLE}
${faqHtml(faq)}
<h2 id="more">More</h2>
<ul>
<li><a href="/digital-marketing-course">Digital marketing course in India: the full program</a></li>
<li><a href="/digital-marketing-course-online">Online digital marketing course</a></li>
<li><a href="/digital-marketing-course-with-tool-access">Digital marketing course with tool access</a></li>
<li><a href="/digital-marketing-course-with-real-projects">Digital marketing course with real projects</a></li>
<li><a href="/best-digital-marketing-course">Best digital marketing course in India</a></li>
</ul>`;
  write('digital-marketing-course-under-10000.html', page({ theme: 'rose', layout: 'card',
    path: p, title, desc, kicker: 'Digital marketing course under 10,000', h1: 'Digital marketing course under ₹10,000: two plans, what each includes',
    answer: 'A digital marketing course under ₹10,000 should still give you live classes, tool access, real projects and an internship. AIM has two plans, ₹5,999 with limited tool access and ₹9,999 with full tool access, and lists what each includes.',
    lead: 'Two plans under 10k, with live classes, tools, projects and an agency internship.',
    crumbs: [['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Course under 10,000', null]], body, faq,
    course: courseLd({ name: 'Digital Marketing Course Under 10,000 (AIM)', desc, path: p }),
    breadcrumb: crumbLd([['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Course under 10,000', p]]),
  }));
}

// ---------- digital marketing course with internship ----------
{
  const p = '/digital-marketing-course-with-internship';
  const title = 'AI Integrated Digital Marketing Course With Internship | AIM';
  const desc = 'Digital marketing course with AI and a 1-month agency internship on real client tasks, tool access and an agency certificate. Rs 5,999 or Rs 9,999.';
  const faq = [
    ['Is the internship really included in the fee?', 'Yes. The 1-month agency internship is weeks 9 to 12 of the program and is in both plans, ₹5,999 and ₹9,999. There is no separate internship fee.'],
    ['Is the internship paid?', 'No. It is a training internship. You get real client tasks, a weekly mentor check-in and an agency certificate, not a stipend.'],
    ['Where is the internship done?', 'Online, like the rest of the program. You do not need to move to a city or travel to an office.'],
    ['What work do I do in the internship?', 'Real client tasks at a partner agency, in the areas you trained in, such as SEO, content, ads and automation. A mentor checks in every week and the work goes into your portfolio.'],
    ['Do you help with jobs after the internship?', 'Yes. Placement support covers interview prep sessions, job application support and guidance, along with a CV rewrite, 3 mock interviews, a portfolio site and real work to show from the internship.'],
    ['Is there a digital marketing internship near me?', 'You do not need one near you. The AIM internship is online, so you can do it from any city in India while the agency works with you remotely. That is useful if there is no good agency near you, or you cannot travel.'],
    ['Can I do the internship while in college?', 'Yes. Classes are in the evening, 8 to 10 pm IST, so they fit around college hours. Plan your internship month around your timetable and talk to your mentor about it.'],
    ['Do I get an internship certificate?', 'Yes. The certificate is issued by the agency where you worked, along with the course completion.'],
    ['Which agency will I be placed with?', 'The agency is matched to your projects and your strongest area, so the work fits what you trained in.'],
    ['What is the difference between a course project and an agency internship?', 'A course project is an exercise in a class. An agency internship is real client work, reviewed by a mentor every week, with a certificate from the agency. Ask any course which one it means.'],
    ['Which digital marketing course has real projects?', 'Look for work done for real clients or on live accounts, not made-up briefs. At AIM you build nine portfolio projects, including a live website on your own domain, and weeks 9 to 12 are real client tasks at a partner agency.'],
    ['Does the course include tool access?', 'Yes. The ₹5,999 plan has limited tool access and the ₹9,999 plan has full tool access, both set up on your own email ID. The internship is in both plans.'],
  ].concat(COMMON_FAQ.slice(0, 3));
  const body = `
<h2 id="what-internship-is">What the internship is</h2>
<p>The internship is weeks 9 to 12 of the 12-week program. You spend a month at a partner agency on real client tasks, with a mentor check-in every week. At the end you get a certificate issued by the agency, so it shows real work and not only that you finished classes.</p>
<h2 id="before-internship">What you do before it starts</h2>
<p>Weeks 1 to 8 are live classes, Monday to Friday, 8 to 10 pm IST. Weeks 1 to 4 cover the core skills with AI in every module. Weeks 5 to 8 are four specialisations: AI Generalist, Marktech, Branding and Content, and Performance and Growth. By the time the internship starts you have a live portfolio site and a project from each module.</p>
<h2 id="what-you-get">What you take away</h2>
<ul>
<li>A month of real client work to show in interviews or to freelance clients.</li>
<li>An agency certificate, not only a course certificate.</li>
<li>A live portfolio site on your own domain and hosting.</li>
<li>A CV rewrite and 3 mock interviews.</li>
</ul>
<p>Placement support is part of the program: interview prep sessions, job application support and guidance.</p>
${DIFF('')}
<h2 id="week-by-week">The four internship weeks</h2>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Week</th><th>What happens</th></tr></thead><tbody>
<tr><td>Week 9</td><td>You meet your mentor, get matched to an agency and take your first client tasks in your strongest area.</td></tr>
<tr><td>Week 10</td><td>You keep working on live tasks, such as SEO work, content, ad setups or automations, with the weekly check-in.</td></tr>
<tr><td>Week 11</td><td>You take on a bigger piece of work and start writing it up for your portfolio.</td></tr>
<tr><td>Week 12</td><td>You finish, get feedback and receive the agency certificate. Interview prep and applications continue.</td></tr>
</tbody></table></div>
<h2 id="real-projects">Digital marketing course with real projects</h2>
<p>Real projects are work that could go in front of a client: a live website on your own domain, an SEO audit and roadmap, a content calendar with one working automation, campaign setups and an ad-account audit. You build nine of them across the modules, then spend weeks 9 to 12 on real client tasks at a partner agency. See <a href="/digital-marketing-course-with-real-projects">the real projects course page</a> and <a href="/digital-marketing-projects">the project list</a> for what each one is.</p>
<h2 id="tool-access">Tool access during the internship</h2>
<p>You work in the real platforms from week 1, so the internship does not start with a tools lesson. The &#8377;5,999 plan gives limited tool access and the &#8377;9,999 plan gives full tool access. The internship is the same in both. See the <a href="/digital-marketing-course-online">online course under &#8377;10,000</a> for the plans side by side.</p>
<h2 id="internship-vs-no-internship">Course with internship or course without: what to check</h2>
<p>Many courses say internship and mean a project inside the class. Ask four things before you pay: Is it at a real agency? Is it on client work? Does someone review it each week? Does the certificate come from the agency? If any answer is no, it is a class project.</p>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Question</th><th>Class project</th><th>Agency internship at AIM</th></tr></thead><tbody>
<tr><td>Who is it for?</td><td>A made-up brief</td><td>Real client tasks at a partner agency</td></tr>
<tr><td>Who reviews it?</td><td>Often nobody, or the trainer once</td><td>A mentor, every week</td></tr>
<tr><td>What certificate?</td><td>The course certificate</td><td>A certificate issued by the agency</td></tr>
<tr><td>What can you show?</td><td>A report</td><td>Work you did, written up for your portfolio</td></tr>
</tbody></table></div>
<h2 id="near-me">Internship near me: why location does not matter here</h2>
<p>Many students search for a digital marketing internship near them and find only a few agencies, often unpaid and without training. The AIM internship is online, so your city does not limit you. If you are looking for more routes, read <a href="/blogs/digital-marketing-internship-india-how-to-get-one">how to get a digital marketing internship in India</a>, or the <a href="/blogs/digital-marketing-course-with-internship-what-to-check">seven checks for a course with an internship</a>.</p>
<h2 id="paid">Is it paid?</h2>
<p>No. It is a training internship, which is why the fee covers the training and the internship together. You get real client work, a mentor and a certificate from the agency instead of a stipend. Be careful with any course that promises a paid internship or a guaranteed job.</p>
<h2 id="make-the-most">How to make the most of it</h2>
<ol>
<li>Finish your portfolio site before week 9, so you have a place to publish the work.</li>
<li>Keep a short log of tasks and what you decided.</li>
<li>Ask your mentor for feedback each week and use it.</li>
<li>Write up your best task as a one-page case, without client secrets.</li>
</ol>
<p>See <a href="/blogs/digital-marketing-portfolio-for-freshers-india">what a fresher portfolio needs</a> and the full <a href="/digital-marketing-course-syllabus">12-week syllabus</a>.</p>
${COMPARE_ALL}
<h2 id="fee">Fee compared with other programs</h2>
<p>The internship is in both plans. The plans differ only in tool access and live ad experience.</p>
${FEE_TABLE}
${faqHtml(faq)}
<h2 id="more">More</h2>
<ul>
<li><a href="/digital-marketing-course">Digital marketing course in India: the full program</a></li>
<li><a href="/digital-marketing-course-online">Online digital marketing course</a></li>
<li><a href="/ai-digital-marketing-course">AI digital marketing course</a></li>
<li><a href="/best-digital-marketing-course">Best digital marketing course in India</a></li>
<li><a href="/blogs/best-digital-marketing-courses-india-2026-how-to-choose">How to choose the best digital marketing course in India</a></li>
</ul>`;
  write('digital-marketing-course-with-internship.html', page({ theme: 'plum', layout: 'card',
    path: p, title, desc, kicker: 'Digital marketing course with internship', h1: 'Digital marketing course with AI and a 1-month agency internship',
    answer: 'A digital marketing course with internship should give you a month of real client work, reviewed by a mentor, with a certificate from the agency. AIM includes a 1-month agency internship in both plans, in weeks 9 to 12 of a 12-week live online course, from ₹5,999, or ₹9,999 with full tool access. Placement support is included.',
    lead: 'Learn live, then spend a month on real client tasks at an agency. Online, from ₹5,999.',
    crumbs: [['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Course with internship', null]], body, faq,
    course: courseLd({ name: 'Digital Marketing Course With Internship (AIM)', desc, path: p }),
    breadcrumb: crumbLd([['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Course with internship', p]]),
  }));
}

// ---------- Syllabus pillar page ----------
{
  const p = '/digital-marketing-course-syllabus';
  const title = 'Digital Marketing Course: Duration, Fees, Syllabus | AIM';
  const desc = 'Digital marketing course 2027 fees and syllabus: 12 weeks, 100 to 120 hours, 9 modules with AI in each, live online, agency internship. Rs 5,999 or Rs 9,999.';
  const faq = [
    ['How long is a digital marketing course?', 'It depends on the type. A degree takes three years, a diploma six to twelve months and a short certificate three to six months. The AIM course takes 12 weeks and 100 to 120 hours, with live classes two hours a day on weekdays and a 1-month agency internship.'],
    ['What are the digital marketing course duration and fees at AIM?', '12 weeks and 100 to 120 hours of training. The fee is ₹5,999 with limited tool access or ₹9,999 with full tool access. The training, the four specialisations and the internship are the same in both plans.'],
    ['What is in the AIM digital marketing course syllabus?', 'Nine modules over 12 weeks, 100 to 120 hours of training. Weeks 1 to 4 are five core modules: web development with WordPress, WordPress MCP and vibe coding; SEO and AI search; social media, content and automations; ads on Facebook, Instagram, LinkedIn, Snapchat and X; and media planning. Weeks 5 to 8 are four specialisations: AI Generalist, Marktech, Branding and Content, and Performance and Growth. Weeks 9 to 12 are a 1-month agency internship.'],
    ['What does an AI integrated digital marketing course mean?', 'AI is used inside every module, not taught as one separate chapter. You use Claude, WordPress MCP, MCPs for ad accounts, CRO automations and chatbots on the same tasks a marketer does at work, such as building a site, auditing SEO, running ads and planning media.'],
    ['Is the course fully online, and can I join from anywhere in India?', 'Yes. Classes are live online, Monday to Friday, 8 to 10 pm IST, so you can join from any city in India without moving. Class recordings are available in the LMS.'],
    ['How many hours a day are the classes?', 'Two hours a day, Monday to Friday, 8 to 10 pm IST, which suits students and working people.'],
    ['Do I get to choose a specialisation?', 'All four specialisations are included in the fee: AI Generalist, Marktech, Branding and Content, and Performance and Growth. There is no add-on fee for any of them.'],
    ['Is the syllabus the same in both plans?', 'The training is the same in both plans. The ₹5,999 plan has limited tool access (Spectra Pro, Elementor Pro, Canva and Semrush, plus domain and hosting). The ₹9,999 plan adds full tool access and live ad experience on an agency or brand account with a real ad budget.'],
    ['Can I get the syllabus as a PDF?', 'Yes. The 12-week syllabus is a free download on this page. Enter your name, WhatsApp number and email and it is sent to you.'],
  ].concat(COMMON_FAQ.slice(1, 3));
  const mods = [
    ['Weeks 1 to 4', 'Module 1. Web development: WordPress, WordPress MCP and vibe coding', 'Your live portfolio website and one landing page'],
    ['Weeks 1 to 4', 'Module 2. SEO and AI search', 'An SEO audit and a 3-month roadmap for a real brand'],
    ['Weeks 1 to 4', 'Module 3. Social media, content and automations', 'A 30-day content calendar and one working DM or WhatsApp automation'],
    ['Weeks 1 to 4', 'Module 4. Ads on Facebook, Instagram, LinkedIn, Snapchat and X', 'Campaign setups on all 5 platforms with a test plan'],
    ['Weeks 1 to 4', 'Module 5. Media planning', 'A full media plan for a brand launch'],
    ['Weeks 5 to 8', 'Four specialisations: AI Generalist, Marktech, Branding and Content, Performance and Growth', 'Deeper project work in each track, all included'],
    ['Weeks 9 to 12', 'Agency internship', 'Real client tasks, a weekly mentor check-in and an agency certificate'],
  ];
  const body = `
<h2 id="week-by-week">The 12-week digital marketing course syllabus</h2>
<p>This is the whole path, module by module, with what you build in each one. Classes are live online, Monday to Friday, 8 to 10 pm IST, and recordings stay in the LMS.</p>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>When</th><th>Module</th><th>What you build</th></tr></thead><tbody>
${mods.map(([w, m, b]) => `<tr><td>${w}</td><td>${esc(m)}</td><td>${esc(b)}</td></tr>`).join('\n')}
</tbody></table></div>
<h2 id="ai-integrated">Why an AI integrated digital marketing course matters</h2>
<p>AI now does much of the routine work in marketing: first drafts, audits, reports, setup and reporting. A syllabus that treats AI as one extra chapter leaves you able to talk about it but not to work with it. In an AI integrated digital marketing course, AI sits inside every module. You use Claude, WordPress MCP, MCPs for ad accounts, CRO automations and chatbots on the tasks you are learning, so you finish with the habit of working with AI, not a list of tools you have seen.</p>
<p>That is the difference employers and clients notice. Someone who can show a site, an SEO audit, a content calendar with a working automation and campaign setups, all built with AI inside real platforms, is easier to hire than someone with a certificate and a list of topics.</p>
<h2 id="how-ai-fits">Where AI shows up in each module</h2>
<ul>
<li><strong>Web development:</strong> you build your portfolio site with WordPress, WordPress MCP and vibe coding, instead of dragging blocks for weeks.</li>
<li><strong>SEO and AI search:</strong> you audit a real brand for Google and for AI search answers, and write a 3-month roadmap.</li>
<li><strong>Social media, content and automations:</strong> a content calendar plus one DM or WhatsApp automation that actually runs.</li>
<li><strong>Ads:</strong> campaigns on five platforms, with a test plan, working with MCPs for ad accounts.</li>
<li><strong>Specialisations:</strong> Marktech goes deep on Claude, MCP, automations, tracking and chatbots. AI Generalist ties every skill together so one person can do the work of a small team.</li>
</ul>
${COMPARE_TRACKS}
<h2 id="online">A digital marketing course online, live, from any city in India</h2>
<p>You do not need to live near a training centre. The course is a live digital marketing course online, for students and working people anywhere in India, with classes in the evening. See the <a href="/digital-marketing-course-online">online digital marketing course</a> page for how the format works, or browse the <a href="/digital-marketing-course">digital marketing course in India</a> page and the <a href="/all-pages">city pages</a>.</p>
${DIFF('India')}
<h2 id="duration">How long is the digital marketing course?</h2>
<p>The AIM digital marketing course takes 12 weeks and 100 to 120 hours of training. Classes run for two hours a day, Monday to Friday, 8 to 10 pm IST. Weeks 1 to 4 are five core modules, weeks 5 to 8 are four specialisations, and weeks 9 to 12 are a 1-month agency internship. Other routes run longer, as the table shows.</p>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Route</th><th>Usual length</th><th>Fee</th></tr></thead><tbody>
<tr><td>Degree (BBA or B.Sc in digital marketing)</td><td>3 years</td><td>Several lakh rupees</td></tr>
<tr><td>Diploma</td><td>6 to 12 months</td><td>Varies by institute</td></tr>
<tr><td>Short certificate</td><td>3 to 6 months</td><td>Varies by institute</td></tr>
<tr><td>AIM program</td><td>12 weeks, live online</td><td>&#8377;5,999 or &#8377;9,999</td></tr>
</tbody></table></div>
<h2 id="plans">Digital marketing course fees 2027: what is included</h2>
${PLAN}
<p>The training is the same in both plans. The ₹5,999 plan has limited tool access (Spectra Pro, Elementor Pro, Canva and Semrush, plus domain and hosting). The ₹9,999 plan adds full tool access and live ad experience on an agency or brand account with a real ad budget.</p>
${FEE_TABLE}
${faqHtml(faq)}
<h2 id="more">More</h2>
<ul>
<li><a href="/digital-marketing-course">Digital marketing course in India: the full program</a></li>
<li><a href="/ai-digital-marketing-course">AI digital marketing course</a></li>
<li><a href="/best-digital-marketing-course">Best digital marketing course in India</a></li>
<li><a href="/digital-marketing-course-online">Online digital marketing course</a></li>
<li><a href="/digital-marketing-course-with-internship">Digital marketing course with internship</a></li>
<li><a href="/digital-marketing-course-syllabus">Digital marketing course syllabus</a></li><li><a href="/digital-marketing-course-after-12th">Digital marketing course after 12th</a></li>
<li><a href="/blogs/best-digital-marketing-courses-india-2026-how-to-choose">How to choose the best digital marketing course in India</a></li>
</ul>`;
  write('digital-marketing-course-syllabus.html', page({ theme: 'ocean', layout: 'card',
    path: p, title, desc, kicker: 'Digital marketing course syllabus', h1: 'Digital marketing course 2027: syllabus, fees and the 12-week plan',
    answer: 'The AIM digital marketing course syllabus is 12 weeks, 100 to 120 hours of training and nine modules, taught live online. Weeks 1 to 4 cover five core modules, weeks 5 to 8 are four specialisations, and weeks 9 to 12 are a 1-month agency internship. AI is built into every module, so you learn to work with it, not just hear about it. From ₹5,999, or ₹9,999 with full tool access.',
    lead: 'Every module, what you build in each, and why AI sits inside all of them. Online, from ₹5,999.',
    crumbs: [['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Syllabus', null]], body, faq,
    course: courseLd({ name: 'Digital Marketing Course 2027: Fees and Syllabus, AI Integrated, Live Online (AIM)', desc, path: p }),
    breadcrumb: crumbLd([['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Syllabus', p]]),
  }));
}

// ---------- After 12th pillar page ----------
{
  const p = '/digital-marketing-course-after-12th';
  const title = 'Digital Marketing Course After 12th: Fees, Syllabus | AIM';
  const desc = 'Digital marketing course after 12th: who can join from any stream, what you learn, fees and careers. Live online, AI in every module, internship included.';
  const faq = [
    ['What is the eligibility for a digital marketing course after 12th?', 'You need to have passed 12th. Any stream is fine, and you do not need coding or marketing experience. AIM starts from building a website and goes step by step.'],
    ['Can I do a digital marketing course after 12th?', 'Yes. You can start right after 12th, from any stream. AIM starts from building a website and goes step by step, so you do not need marketing experience.'],
    ['Which stream is best for digital marketing after 12th: commerce, science or arts?', 'None is required. Commerce students find the business side familiar, science students often like the analytics, and arts students often like content and branding. The course teaches all of it from the start, so your stream does not decide whether you can join.'],
    ['Do I need maths or coding for digital marketing?', 'No coding is needed. You use everyday numbers for budgets and reports, and you build your site with WordPress and AI tools instead of writing code from scratch.'],
    ['Can I do the course along with college?', 'Yes. Classes are live online, Monday to Friday, 8 to 10 pm IST, so they fit around college hours. Recordings stay in the LMS if you miss a class.'],
    ['Is a digital marketing degree better than a course?', 'A degree such as a BBA or B.Sc takes three years and costs much more, and it gives you a degree certificate. A short course teaches the working skills in weeks and gives you projects and an internship to show. Many students do both: a degree for the certificate and a course for the skills employers ask about in interviews.'],
    ['What jobs can I get with digital marketing after 12th?', 'Common entry roles are SEO executive, social media executive, performance marketing or ads executive, content executive and e-commerce marketer. You can also freelance. Placement support is included: interview prep sessions, job application support and guidance.'],
    ['How long does a digital marketing course after 12th take?', 'Courses run from about three months to three years depending on the type. AIM is 12 weeks: eight weeks of live classes and a 4-week agency internship.'],
    ['Are online digital marketing courses valid?', 'Employers care about what you can show: a live website, campaign setups, an SEO audit and real client work. AIM gives you those, plus an internship certificate issued by the agency.'],
    ['How much does it cost?', 'The AIM program costs ₹5,999 with limited tool access, or ₹9,999 with full tool access. A three-year degree costs several lakh rupees. See the fee comparison on this page.'],
  ];
  const body = `
<h2 id="can-you">Can you do digital marketing after 12th?</h2>
<p>Yes, and 12th pass is enough to start. Digital marketing is a skill you can learn in months and use to get an entry-level job, an internship or your first freelance client, while you are still in college. You do not need a particular stream. You do not need to know coding. You do need to practise on real tools, because that is what employers test.</p>
<h2 id="after-12th-facts">Digital marketing course after 12th at a glance</h2>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Question</th><th>Answer for the AIM program</th></tr></thead><tbody>
<tr><td>Who can join</td><td>Anyone who has passed 12th, from any stream</td></tr>
<tr><td>Coding needed</td><td>No</td></tr>
<tr><td>How long</td><td>12 weeks, 100 to 120 hours of live training</td></tr>
<tr><td>Class timing</td><td>Live online, Monday to Friday, 8 to 10 pm IST, so college hours stay free</td></tr>
<tr><td>Internship</td><td>1 month at an agency, with a certificate from the agency</td></tr>
<tr><td>Fee</td><td>&#8377;5,999 with limited tool access, or &#8377;9,999 with full tool access</td></tr>
<tr><td>Refund</td><td>7-day money-back guarantee, and you pay only after an onboarding call</td></tr>
</tbody></table></div>
<h2 id="streams">Digital marketing after 12th: commerce, science or arts</h2>
<ul>
<li><strong>Commerce:</strong> Budgets, pricing and customer behaviour will feel familiar. Ads and media planning are a natural fit.</li>
<li><strong>Science:</strong> You are used to data and logic, so analytics, tracking, SEO and automations tend to click quickly.</li>
<li><strong>Arts and humanities:</strong> Writing, design and storytelling matter a lot in content, social media and branding.</li>
</ul>
<p>The course starts from zero for everyone, so the stream you studied does not decide whether you can join. It only decides which module feels easiest at first.</p>
<h2 id="routes">Your options after 12th: degree, diploma, short course or a mix</h2>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Route</th><th>Usual length</th><th>What you get</th><th>What to check</th></tr></thead><tbody>
<tr><td>Degree (BBA or B.Sc in digital marketing)</td><td>3 years</td><td>A degree certificate and broad business subjects</td><td>How much of it is hands-on, and whether the syllabus is current</td></tr>
<tr><td>Diploma</td><td>6 to 12 months</td><td>Structured training in the main channels</td><td>Live classes or recorded, and real projects</td></tr>
<tr><td>Short certificate</td><td>3 to 6 months</td><td>A skill set and a certificate</td><td>Who the certificate is from and whether you work on real tools</td></tr>
<tr><td>AIM program</td><td>12 weeks, live online</td><td>9 modules with AI in every one, 4 specialisations, a 1-month agency internship</td><td>You choose between limited and full tool access</td></tr>
</tbody></table></div>
<p>A common plan for students is to take a degree for the certificate and a live course alongside it for the skills. Evening classes make that possible without missing college.</p>
<h2 id="learn">What you learn in a digital marketing course after 12th</h2>
${PLAN}
<p>The full week-by-week path, with what you build in each module, is on the <a href="/digital-marketing-course-syllabus">digital marketing course syllabus</a> page.</p>
<h2 id="ai">Why AI inside every module matters when you are just starting</h2>
<p>When you start your career, you compete with people who already use AI to do routine work faster. If you learn AI as one chapter at the end, you can describe it but not use it. If it is part of every module, you build a site, run an SEO audit, plan content and set up ads with AI from day one, and you finish with the habit employers now look for. That is why AIM builds it into every module instead of selling it as an add-on.</p>
<h2 id="ninety">A simple 90-day plan after 12th</h2>
<ol>
<li><strong>Days 1 to 30:</strong> Learn the core skills and build your portfolio website. Weeks 1 to 4 of the program cover this.</li>
<li><strong>Days 31 to 60:</strong> Pick a specialisation and build deeper projects. All four are included.</li>
<li><strong>Days 61 to 90:</strong> Work on real client tasks in the 1-month agency internship and collect proof of work for your portfolio and CV.</li>
</ol>
<p>You can keep studying your degree the whole time. Read <a href="/blogs/digital-marketing-portfolio-for-freshers-india">what a fresher portfolio needs</a> and <a href="/blogs/digital-marketing-internship-india-how-to-get-one">how to get an internship</a> as you go.</p>
<h2 id="careers">Careers and first jobs</h2>
<p>Typical first roles are SEO executive, social media executive, ads or performance marketing executive, content executive and e-commerce marketer. Many students also start with freelance clients, then move into a role. Read the honest view in <a href="/blogs/will-ai-replace-digital-marketers-india">will AI replace digital marketers</a> and <a href="/blogs/is-digital-marketing-a-good-career-india-2026">is digital marketing a good career in India</a>. AIM includes placement support: interview prep sessions, job application support and guidance, a CV rewrite and 3 mock interviews.</p>
<h2 id="parents">For parents: what to ask before you pay for any course</h2>
<ul>
<li>Is the fee listed openly, with everything that is and is not included?</li>
<li>Is there a refund window, and what are its conditions? AIM has a 7-day money-back guarantee, and you pay only after an onboarding call.</li>
<li>Is the internship at a real agency, on client work, with a certificate from the agency?</li>
<li>Can you check the trainers? AIM trainers have public profiles on the <a href="/about">about page</a>.</li>
<li>Do they promise a job? Be careful if they do. AIM offers placement support, not a guarantee.</li>
</ul>
${DIFF('India')}
${COMPARE_ALL}
<h2 id="fee">Fee compared with other options</h2>
<p>The ₹5,999 plan has limited tool access (Spectra Pro, Elementor Pro, Canva and Semrush, plus domain and hosting). The ₹9,999 plan adds full tool access and live ad experience on an agency or brand account with a real ad budget. The training and the internship are the same.</p>
${FEE_TABLE}
<p>See the <a href="/blogs/digital-marketing-course-fees-india-2026">digital marketing course fees in India</a> guide for the full breakdown, and the <a href="/digital-marketing-course-online">online digital marketing course</a> page for how live online classes work.</p>
<h2 id="cities">Learn from any city</h2>
<p>The course is live online, so you can join from any city in India. See the pages for <a href="/digital-marketing-course/delhi">Delhi NCR</a>, <a href="/digital-marketing-course/mumbai">Mumbai</a>, <a href="/digital-marketing-course/bangalore">Bangalore</a>, <a href="/digital-marketing-course/hyderabad">Hyderabad</a>, <a href="/digital-marketing-course/pune">Pune</a>, <a href="/digital-marketing-course/chennai">Chennai</a> and <a href="/digital-marketing-course/kerala">Kerala</a>, or <a href="/all-pages">all city pages</a>.</p>
${faqHtml(faq)}
<h2 id="more">More</h2>
<ul>
<li><a href="/blogs/best-digital-marketing-courses-india-2026-how-to-choose">Best AI digital marketing course for students in India (2027)</a></li>
<li><a href="/digital-marketing-course">Digital marketing course in India: the full program</a></li>
<li><a href="/digital-marketing-course-syllabus">Digital marketing course syllabus</a></li><li><a href="/digital-marketing-course-after-12th">Digital marketing course after 12th</a></li>
<li><a href="/ai-digital-marketing-course">AI digital marketing course</a></li>
<li><a href="/best-digital-marketing-course">Best digital marketing course in India</a></li>
<li><a href="/digital-marketing-course-with-internship">Digital marketing course with internship</a></li>
<li><a href="/blogs/digital-marketing-course-for-beginners-india">Digital marketing course for beginners</a></li>
</ul>`;
  write('digital-marketing-course-after-12th.html', page({ theme: 'sunrise', layout: 'left',
    path: p, title, desc, kicker: 'Digital marketing course after 12th', h1: 'Digital marketing course after 12th: who can join, what you learn and what it costs',
    answer: 'You can do a digital marketing course right after 12th, from any stream, with no coding and no marketing background. AIM is a 12-week live online program with AI in every module, four specialisations and a 1-month agency internship, with evening classes that fit around college. From ₹5,999, or ₹9,999 with full tool access.',
    lead: 'Eligibility, what to learn, how it compares with a degree, and what to ask before you pay. Live online, from ₹5,999.',
    crumbs: [['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['After 12th', null]], body, faq,
    course: courseLd({ name: 'Digital Marketing Course After 12th (AIM)', desc, path: p }),
    breadcrumb: crumbLd([['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['After 12th', p]]),
  }));
}

// ---------- Projects pillar page ----------
{
  const p = '/digital-marketing-projects';
  const title = 'Digital Marketing Projects for Students and Freshers | AIM';
  const desc = 'Digital marketing project ideas for students and freshers: 12 projects with what to build, tools and what to show. Includes the 5 built in the AIM course.';
  const faq = [
    ['What are good digital marketing projects for students?', 'Pick projects that end in something a person can open or check: a live website, an SEO audit with a roadmap, a 30-day content calendar, a campaign setup with a test plan and a media plan for a launch. Reports with only screenshots are weak proof.'],
    ['Can I do digital marketing projects with no clients?', 'Yes. Use a real local business, a brand you already know or your own site. Say it is a practice brief. Employers care more about how you think and what you built than about whether money changed hands.'],
    ['How many projects do I need in my portfolio?', 'Three to five solid ones beat fifteen thin ones. Cover a site, search, content and ads at least once each.'],
    ['Is there a digital marketing projects PDF I can download?', 'Yes. The free Digital Marketing Portfolio Kit is a 7-page PDF that shows how to present your projects. Get it from the portfolio guide linked on this page.'],
    ['What projects do you build in the AIM course?', 'A live portfolio website and landing page, an SEO audit with a 3-month roadmap, a 30-day content calendar with one working DM or WhatsApp automation, campaign setups on five ad platforms with a test plan, and a full media plan for a brand launch. Specialisations and the agency internship add more.'],
    ['Do I need to spend money on ads for a project?', 'No. A campaign setup with targeting, creative, budget logic and a test plan shows the skill without spend. On the ₹9,999 plan you also get live ad experience on an agency or brand account with a real ad budget.'],
    ['Can I use AI tools in my projects?', 'Yes, and you should. Say clearly what AI did and what you decided. Employers want to see that you can direct the tools, check the output and fix it.'],
    ['Where do I show my projects?', 'On your own portfolio website, with one page per project, plus your LinkedIn featured section and your CV.'],
  ];
  const ideas = [
    ['Portfolio website', 'WordPress, AI site builder', 'A live site with an about page, project pages and a contact form'],
    ['Landing page for a local business', 'WordPress, Canva', 'One page with a clear offer, form and tracking'],
    ['SEO audit and 3-month roadmap', 'Semrush or free tools, Search Console', 'Findings, priorities and a month-by-month plan'],
    ['Keyword and content plan', 'Semrush or free tools', '20 keywords grouped by intent with page ideas'],
    ['30-day content calendar', 'Canva, an AI writing tool', 'A calendar with posts, formats and goals'],
    ['DM or WhatsApp automation', 'An automation tool', 'A working flow that replies and captures a lead'],
    ['Meta or Instagram campaign setup', 'Ads Manager', 'Audience, creative, budget logic and a test plan'],
    ['Google search campaign setup', 'Google Ads', 'Keyword themes, ad copy and negatives'],
    ['LinkedIn ads setup', 'Campaign Manager', 'Targeting for a B2B offer with a test plan'],
    ['Email welcome sequence', 'Any email tool', 'Four emails with timing and goal'],
    ['Media plan for a brand launch', 'A spreadsheet', 'Channels, budget split, timeline and measures'],
    ['Analytics dashboard', 'GA4, a spreadsheet', 'A one-page view of what to track and why'],
  ];
  const body = `
<h2 id="what">What a good digital marketing project looks like</h2>
<p>A good project ends in something a person can open or check. A live page. A plan with reasons. A campaign setup with a test plan. A report with screenshots and no thinking behind it does not convince anyone. If you are a student or a fresher, three to five strong projects usually matter more than a long list.</p>
<h2 id="ideas">12 digital marketing project ideas for students and freshers</h2>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Project</th><th>Tools</th><th>What you show</th></tr></thead><tbody>
${ideas.map(([a, b, c]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td><td>${esc(c)}</td></tr>`).join('\n')}
</tbody></table></div>
<p>Use a real local business, a brand you know or your own site, and say it is a practice brief. Do not invent results. Show your reasoning instead.</p>
<h2 id="how">How to run each project</h2>
<ol>
<li><strong>Write a one-paragraph brief:</strong> who the business is, what it sells, the goal.</li>
<li><strong>Research before you build:</strong> competitors, audience, search terms.</li>
<li><strong>Build the thing:</strong> the page, plan or setup, with AI tools where they save time.</li>
<li><strong>Explain your choices:</strong> why this audience, this budget split, this headline.</li>
<li><strong>Publish it:</strong> one page per project on your site, linked from LinkedIn.</li>
</ol>
<h2 id="aim">The projects you build in the AIM course</h2>
<p>Every module ends with something you make, and AI is part of each one.</p>
<ul>
<li><strong>Module 1:</strong> your live portfolio website and one landing page.</li>
<li><strong>Module 2:</strong> an SEO audit and a 3-month roadmap for a real brand.</li>
<li><strong>Module 3:</strong> a 30-day content calendar and one working DM or WhatsApp automation.</li>
<li><strong>Module 4:</strong> campaign setups on Facebook, Instagram, LinkedIn, Snapchat and X with a test plan.</li>
<li><strong>Module 5:</strong> a full media plan for a brand launch.</li>
<li><strong>Specialisations and internship:</strong> deeper work in your track, then real client tasks in the 1-month agency internship.</li>
</ul>
<p>See the full path on the <a href="/digital-marketing-course-syllabus">syllabus page</a>, and read <a href="/blogs/digital-marketing-portfolio-for-freshers-india">how to build a fresher portfolio</a>, which includes the free 7-page Portfolio Kit PDF.</p>
<h2 id="present">How to present projects so they get noticed</h2>
<ul>
<li>One page per project: brief, process, result or plan, what you learned.</li>
<li>Lead with the outcome, not the tool list.</li>
<li>Be honest about what was practice and what was real client work.</li>
<li>Add your best two projects to your CV and your LinkedIn featured section.</li>
</ul>
<p>Looking for real work next? Read <a href="/blogs/digital-marketing-internship-india-how-to-get-one">how to get a digital marketing internship</a>.</p>
${DIFF('India')}
${COMPARE_ALL}
<h2 id="fee">Fee compared with other options</h2>
<p>The ₹5,999 plan has limited tool access (Spectra Pro, Elementor Pro, Canva and Semrush, plus domain and hosting). The ₹9,999 plan adds full tool access and live ad experience on an agency or brand account with a real ad budget. The training and the internship are the same.</p>
${FEE_TABLE}
${faqHtml(faq)}
<h2 id="more">More</h2>
<ul>
<li><a href="/blogs/best-digital-marketing-courses-india-2026-how-to-choose">Best AI digital marketing course for students in India (2027)</a></li>
<li><a href="/digital-marketing-course">Digital marketing course in India: the full program</a></li>
<li><a href="/digital-marketing-course-after-12th">Digital marketing course after 12th</a></li>
<li><a href="/digital-marketing-course-syllabus">Digital marketing course syllabus</a></li>
<li><a href="/digital-marketing-course-with-internship">Digital marketing course with internship</a></li>
</ul>`;
  write('digital-marketing-projects.html', page({ theme: 'ocean', layout: 'card',
    path: p, title, desc, kicker: 'Digital marketing projects', h1: 'Digital marketing projects for students and freshers: 12 ideas and how to present them',
    answer: 'The best digital marketing projects for students end in something people can open: a live site, an SEO audit with a roadmap, a content calendar with an automation, a campaign setup with a test plan and a media plan. Build three to five, explain your choices and publish one page for each. The AIM course has you build five of these, with AI in every module.',
    lead: 'Twelve project ideas, how to run each one, and how to show them. Plus the projects built in the AIM course.',
    crumbs: [['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Projects', null]], body, faq,
    course: courseLd({ name: 'Digital Marketing Projects (AIM)', desc, path: p }),
    breadcrumb: crumbLd([['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Projects', p]]),
  }));
}

// ---------- Resume pillar page ----------
{
  const p = '/digital-marketing-resume';
  const title = 'Digital Marketing Resume for Freshers: Format and Tips | AIM';
  const desc = 'Digital marketing resume for freshers: what to put in, a clean format, bullet examples without fake numbers and mistakes to avoid. Free checklist and tips.';
  const faq = [
    ['What should a digital marketing resume for a fresher include?', 'A short summary, a skills and tools section, projects with links, any internship or client work, education and a portfolio link. Put projects above education if you have no job history.'],
    ['How long should a fresher resume be?', 'One page. A recruiter scans it in seconds, so every line has to earn its place.'],
    ['What if I have no experience?', 'Use projects. A live site, an SEO audit, a content calendar and campaign setups show what you can do. Say they are practice projects and link to each.'],
    ['Should I put numbers on my resume?', 'Only real ones. If you ran a real account, give the real result. If a project was practice, describe what you built and decided instead of inventing a result.'],
    ['Which skills should I list?', 'Group them: SEO, content and social, paid ads, analytics, web and AI tools. List only tools you can use in an interview, and name them: for example WordPress, Search Console, GA4, Meta Ads Manager, Canva and Claude.'],
    ['Do I need a portfolio link on the resume?', 'Yes. It is the most useful line on the page. Put it at the top beside your contact details.'],
    ['Should I mention AI tools?', 'Yes, with a clear line on what you used them for and what you checked yourself. Employers want people who can direct AI tools, not just name them.'],
    ['Can AIM help with my resume?', 'Yes. Placement support includes a CV rewrite, 3 mock interviews, interview prep sessions and job application support and guidance. There is no guarantee of a job.'],
  ];
  const body = `
<h2 id="what">What a digital marketing resume has to do</h2>
<p>A recruiter will give your resume a few seconds. It has to show three things fast: what you can do, proof that you did it and a link they can click. For a fresher, that means projects, tools and a portfolio link, in that order of importance. A long career summary does not help when there is no career yet.</p>
<h2 id="layout">A clean one-page layout</h2>
<ol>
<li><strong>Header:</strong> name, phone, email, city, LinkedIn and portfolio link.</li>
<li><strong>Summary:</strong> two lines, your focus and your best proof.</li>
<li><strong>Skills and tools:</strong> grouped by area.</li>
<li><strong>Projects:</strong> three to four, each with a link.</li>
<li><strong>Internship or client work:</strong> if you have any.</li>
<li><strong>Education and certificates.</strong></li>
</ol>
<p>Use one simple font, plain headings and no photo, tables or graphics. Many hiring tools read plain text better than designed layouts.</p>
<h2 id="summary">Writing the summary</h2>
<p>Two lines, in plain words. Example: <em>Digital marketing fresher focused on SEO and content, with a live portfolio site, an SEO audit and a 3-month roadmap for a real brand. Completed a 1-month agency internship.</em> Replace each part with what is true for you.</p>
<h2 id="bullets">Project and internship bullets that read well</h2>
<p>Start with what you did, name the tool, then say why or what came of it. Do not invent numbers.</p>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Weak</th><th>Better</th></tr></thead><tbody>
<tr><td>Worked on SEO</td><td>Audited a local business site in Semrush and Search Console and wrote a 3-month roadmap with priorities</td></tr>
<tr><td>Managed social media</td><td>Planned a 30-day content calendar in Canva and set up one DM automation to capture leads</td></tr>
<tr><td>Knowledge of ads</td><td>Set up Meta and Google campaigns with audience, creative and a test plan for a launch brief</td></tr>
<tr><td>Built a website</td><td>Built and published a portfolio site on WordPress with project pages and a contact form</td></tr>
</tbody></table></div>
<h2 id="skills">Skills and tools: how to list them</h2>
<ul>
<li><strong>Search:</strong> keyword research, on-page SEO, Search Console, Semrush</li>
<li><strong>Content and social:</strong> content calendars, Canva, scheduling, DM automation</li>
<li><strong>Paid ads:</strong> Meta Ads Manager, Google Ads, LinkedIn Campaign Manager</li>
<li><strong>Analytics:</strong> GA4, Tag Manager basics, simple reports</li>
<li><strong>Web and AI:</strong> WordPress, Claude and other AI tools, landing pages</li>
</ul>
<p>Keep only what you can talk about in an interview.</p>
<h2 id="mistakes">Mistakes that cost interviews</h2>
<ul>
<li>Two or more pages with little proof.</li>
<li>A skills bar or star ratings. They tell the reader nothing.</li>
<li>Invented results or inflated job titles.</li>
<li>Projects with no links.</li>
<li>One resume for every job. Change the summary and the order of skills for each role.</li>
</ul>
<h2 id="after">What to build before you write the resume</h2>
<p>If your resume feels thin, the fix is work, not wording. Build a portfolio site and three to five projects, and get real client experience. See the guides on <a href="/digital-marketing-projects">digital marketing projects</a>, <a href="/blogs/digital-marketing-portfolio-for-freshers-india">building a fresher portfolio</a> and <a href="/blogs/digital-marketing-internship-india-how-to-get-one">getting an internship</a>. In the AIM program you finish with a live portfolio site and a 1-month <a href="/digital-marketing-course-with-internship">agency internship</a>, and placement support includes a CV rewrite and 3 mock interviews.</p>
${DIFF('India')}
${faqHtml(faq)}
<h2 id="more">More</h2>
<ul>
<li><a href="/blogs/best-digital-marketing-courses-india-2026-how-to-choose">Best AI digital marketing course for students in India (2027)</a></li>
<li><a href="/digital-marketing-course">Digital marketing course in India: the full program</a></li>
<li><a href="/digital-marketing-course-after-12th">Digital marketing course after 12th</a></li>
<li><a href="/digital-marketing-course-syllabus">Digital marketing course syllabus</a></li>
<li><a href="/blogs/digital-marketing-portfolio-for-freshers-india">Digital marketing portfolio for freshers</a></li>
</ul>`;
  write('digital-marketing-resume.html', page({ theme: 'sunrise', layout: 'card',
    path: p, title, desc, kicker: 'Digital marketing resume', h1: 'Digital marketing resume for freshers: what to include, a clean format and examples',
    answer: 'A digital marketing resume for a fresher should fit one page and lead with proof: a portfolio link, three to four projects, grouped skills and tools, and any internship. Write bullets as what you did, the tool and the reason, and never invent numbers. In the AIM program you finish with a live portfolio and a 1-month agency internship, with a CV rewrite and 3 mock interviews.',
    lead: 'A one-page layout, bullet examples without fake numbers, and the mistakes that cost interviews.',
    crumbs: [['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Resume', null]], body, faq,
    course: courseLd({ name: 'Digital Marketing Resume Guide for Freshers (AIM)', desc, path: p }),
    breadcrumb: crumbLd([['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Resume', p]]),
  }));
}

// ---------- Freelance pillar page ----------
{
  const p = '/digital-marketing-freelancing';
  const title = 'Digital Marketing Freelancer in India: How to Start | AIM';
  const desc = 'How to become a digital marketing freelancer in India: skills, services to offer, finding your first clients, pricing models and mistakes. Practical guide.';
  const faq = [
    ['Can a fresher become a digital marketing freelancer?', 'Yes, but start narrow. Pick one service you can do well, build proof with practice projects and one or two real small clients, then add more services.'],
    ['What services can a digital marketing freelancer offer?', 'Common ones are SEO audits, content and social media management, Meta and Google ads setup and management, landing pages and email or WhatsApp automations.'],
    ['How do I find my first freelance client?', 'Start with people who already know you and local businesses with weak websites or no ads. Show a short, specific audit of their page, then offer one clear fix. A portfolio link and a short call do more than a long pitch.'],
    ['How should I price freelance work?', 'There are three common models: a fixed price per project, a monthly retainer and an hourly rate. Fixed or retainer prices work better for beginners, because you are paid for the outcome and not the time you spend.'],
    ['Do I need a portfolio to freelance?', 'Yes. A live site with three to five projects, each with the brief, process and what you decided, is the strongest proof you can have.'],
    ['Freelancing or a job first?', 'Both work. A job or internship gives you training and real accounts. Many people freelance on the side first, then decide. The AIM internship gives four weeks of real client work before you choose.'],
    ['Can AI replace a freelancer?', 'AI does a lot of routine work, so freelancers who use it well finish faster and take on more. The skill that stays valuable is judgement: what to do for this client and why.'],
    ['What does AIM teach that helps freelancers?', 'Live portfolio site, SEO, content and automation, ads on five platforms, media planning, four specialisations and a 1-month agency internship. One path in the program is built for freelancers.'],
  ];
  const body = `
<h2 id="what">What a digital marketing freelancer does</h2>
<p>A freelancer sells marketing work to businesses without being their employee: setting up and running ads, fixing search visibility, planning content, building landing pages or automating follow-ups. You decide your services, your clients and your price. You also carry the work of finding clients, which is why proof and a clear offer matter so much.</p>
<h2 id="skills">Skills you need before the first client</h2>
<ul>
<li>One strong service, such as SEO, ads or content.</li>
<li>A simple website that you built and can explain.</li>
<li>Basic analytics, so you can show what changed.</li>
<li>Clear writing, for proposals and reports.</li>
<li>AI tools to work faster, with checks on what they produce.</li>
</ul>
<h2 id="services">Services to start with</h2>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Service</th><th>Good first client</th><th>Proof to build</th></tr></thead><tbody>
<tr><td>SEO audit and fixes</td><td>A local business with a weak site</td><td>An audit with a 3-month roadmap</td></tr>
<tr><td>Social media and content</td><td>A small brand posting at random</td><td>A 30-day content calendar</td></tr>
<tr><td>Meta or Google ads setup</td><td>A business with a clear offer</td><td>A campaign setup with a test plan</td></tr>
<tr><td>Landing pages</td><td>A service business sending traffic to a home page</td><td>A live landing page with tracking</td></tr>
<tr><td>WhatsApp or DM automation</td><td>A business that loses leads on slow replies</td><td>A working flow that captures a lead</td></tr>
</tbody></table></div>
<h2 id="first-client">How to find your first client</h2>
<ol>
<li><strong>Pick one service and one type of client.</strong> Narrow is easier to explain and to find.</li>
<li><strong>Build proof.</strong> Practice projects and a portfolio site. See <a href="/digital-marketing-projects">digital marketing projects</a>.</li>
<li><strong>Start with people near you:</strong> friends, family businesses, local shops and clinics.</li>
<li><strong>Send a short audit.</strong> Three specific findings and one fix beat a generic pitch.</li>
<li><strong>Offer a small first project</strong> with a clear scope and price.</li>
<li><strong>Ask for a testimonial</strong> and a link when it goes well.</li>
</ol>
<h2 id="pricing">Pricing models</h2>
<ul>
<li><strong>Fixed price per project:</strong> clear for the client. Define the scope in writing.</li>
<li><strong>Monthly retainer:</strong> steady income for ongoing work such as content or ads management.</li>
<li><strong>Hourly:</strong> simple, but it punishes you for getting faster with AI.</li>
</ul>
<p>Beginners usually do better with a fixed price or a retainer. Price on the outcome and the work, not only the hours.</p>
<h2 id="mistakes">Mistakes beginners make</h2>
<ul>
<li>Offering everything to everyone.</li>
<li>Working with no written scope, so it grows without extra pay.</li>
<li>Promising results nobody can guarantee.</li>
<li>Having no portfolio link in messages.</li>
<li>Not tracking results, so there is nothing to show next time.</li>
</ul>
<h2 id="aim">How the AIM program helps</h2>
<p>AIM has a path for people who want to freelance. You build a live portfolio site, practise each service on real-style briefs, choose a specialisation and spend a month in an agency doing real client tasks, which gives you work to show. Read the honest views in <a href="/blogs/will-ai-replace-digital-marketers-india">will AI replace digital marketers</a> and <a href="/blogs/is-digital-marketing-a-good-career-india-2026">is digital marketing a good career in India</a>, and see how to <a href="/blogs/digital-marketing-internship-india-how-to-get-one">get an internship</a>. Placement support, if you choose a job instead, includes interview prep sessions, job application support and guidance.</p>
${DIFF('India')}
${faqHtml(faq)}
<h2 id="more">More</h2>
<ul>
<li><a href="/blogs/best-digital-marketing-courses-india-2026-how-to-choose">Best AI digital marketing course for students in India (2027)</a></li>
<li><a href="/digital-marketing-course">Digital marketing course in India: the full program</a></li>
<li><a href="/digital-marketing-course-syllabus">Digital marketing course syllabus</a></li>
<li><a href="/digital-marketing-resume">Digital marketing resume</a></li>
<li><a href="/digital-marketing-course-with-internship">Digital marketing course with internship</a></li>
</ul>`;
  write('digital-marketing-freelancing.html', page({ theme: 'ocean', layout: 'card',
    path: p, title, desc, kicker: 'Digital marketing freelancing', h1: 'Digital marketing freelancer in India: how to start and find your first client',
    answer: 'To become a digital marketing freelancer in India, pick one service, build a portfolio with three to five projects, approach local businesses with a short specific audit and offer a small first project at a fixed price. Add services as you get proof. The AIM program includes a freelancer path, a live portfolio site and a 1-month agency internship.',
    lead: 'Skills, services, first clients, pricing and mistakes. A practical guide for freshers.',
    crumbs: [['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Freelancing', null]], body, faq,
    course: courseLd({ name: 'Digital Marketing Freelancer Guide (AIM)', desc, path: p }),
    breadcrumb: crumbLd([['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Freelancing', p]]),
  }));
}

// ---------- Business owner page ----------
{
  const p = '/digital-marketing-course-for-business-owners';
  const title = 'Digital Marketing Course for Business Owners | AIM';
  const desc = 'Digital marketing course for business owners in India: run your own site, SEO, ads and lead follow-up with AI. 12 weeks, evening classes, from Rs 5,999.';
  const faq = [
    ['Is the AIM course meant for business owners?', 'AIM is built mainly for learners who want a marketing career or income, but the same nine modules teach the work a business owner needs: a website, SEO, content, ads on five platforms and automated follow-up. Owners can join the same live evening batch.'],
    ['Will I learn to run ads myself?', 'Yes. Module 4 covers ads on Facebook, Instagram, LinkedIn, Snapchat and X, and the Rs 9,999 plan adds live ad experience on an agency or brand account with a real ad budget.'],
    ['Do I need to be technical?', 'No. You build a WordPress site step by step, and AI tools such as Claude do much of the routine work. You check the output and decide.'],
    ['How much time does it take?', '12 weeks and 100 to 120 hours of live online training, with classes from 8 to 10 pm. Ask the team on your onboarding call how the last four weeks, the agency internship, would work for you as an owner.'],
    ['Can this replace my marketing agency?', 'It can help you brief, check and question an agency with confidence, and you can take over simple work such as content, a landing page or lead follow-up. A larger ad budget or a complex funnel still benefits from specialists.'],
    ['What does it cost?', 'Rs 5,999 with limited tool access, or Rs 9,999 with full tool access. The training is the same. You pay on your onboarding call, after your questions are answered, and a 7-day money-back guarantee applies.'],
    ['I run an agency. Is this useful for me?', 'Partly. The modules on AI search, WordPress MCP, ad account MCPs, CRO automations and chatbots show how work gets done faster, and the specialisations let you go deeper in one area. It is a learning program for one person, not a team management course.'],
    ['Do I get certificates?', 'Yes. The agency that hosts the internship issues the certificate for the internship period.'],
  ];
  const body = `
<h2 id="why">Why business owners learn marketing now</h2>
<p>Most owners pay for marketing they cannot judge. A report arrives, the numbers go up or down, and it is hard to know whether the money worked. AI has also lowered the cost of the routine work: first drafts, landing pages, reports and follow-up messages. An owner who understands the basics can do more in house and ask better questions of an agency.</p>
<h2 id="learn">What you can do after the course</h2>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Business need</th><th>AIM module</th><th>What you build</th></tr></thead><tbody>
<tr><td>A site that brings enquiries</td><td>Module 1: WordPress, WordPress MCP and vibe coding</td><td>A live site on your own domain and hosting</td></tr>
<tr><td>Be found on Google and in AI answers</td><td>Module 2: SEO and AI search</td><td>An SEO plan and fixes for your pages</td></tr>
<tr><td>Steady content without a big team</td><td>Module 3: social media, content and automations</td><td>A content system and automated follow-up</td></tr>
<tr><td>Paid leads</td><td>Module 4: ads on Facebook, Instagram, LinkedIn, Snapchat and X</td><td>Campaign setups and a test plan</td></tr>
<tr><td>Know where the budget goes</td><td>Module 5: media planning</td><td>A media plan for a launch</td></tr>
</tbody></table></div>
<h2 id="fit">Is it right for you</h2>
<ul>
<li><strong>Good fit:</strong> you run a small or growing business, you are ready to spend evenings on it for 12 weeks and you want to understand the work, not only hire for it.</li>
<li><strong>Weaker fit:</strong> you want someone else to run everything, you cannot spare evenings, or you need ads managed at a large monthly budget from day one. A specialist agency suits that better.</li>
</ul>
<h2 id="agency-owners">If you run an agency</h2>
<p>AIM is a single learner program, not team training. It may still help if you want to learn the AI workflows your team keeps asking about: AI search, WordPress MCP, ad account MCPs, CRO automations and chatbots. Pick one of the four specialisations to go deeper: AI Generalist, Marktech, Branding and Content, or Performance and Growth. The agency track also covers how to join an agency team or run your own.</p>
<h2 id="format">Format, fee and guarantee</h2>
<ul>
<li>12 weeks, 100 to 120 hours, live online, evening classes from 8 to 10 pm.</li>
<li>Rs 5,999 (limited tool access) or Rs 9,999 (full tool access). The training is the same.</li>
<li>Payment on your onboarding call, after your questions are answered.</li>
<li>7-day money-back guarantee.</li>
<li>1-on-1 doubt sessions in English, Hindi, Malayalam and Tamil, and six months of mentor support after the course.</li>
</ul>
<p>See the <a href="/digital-marketing-course-syllabus">full syllabus</a> and the <a href="/digital-marketing-course">program page</a>.</p>
${DIFF('India')}
${faqHtml(faq)}
<h2 id="more">More</h2>
<ul>
<li><a href="/digital-marketing-course-for-working-professionals">Digital marketing course for working professionals</a></li>
<li><a href="/digital-marketing-course-with-tool-access">Digital marketing course with tool access</a></li>
<li><a href="/digital-marketing-course-under-10000">Digital marketing course under 10,000</a></li>
<li><a href="/digital-marketing-freelancing">Digital marketing freelancing</a></li><li><a href="/digital-marketing-course-for-business-owners">Digital marketing course for business owners</a></li><li><a href="/digital-marketing-course-for-working-professionals">Digital marketing course for working professionals</a></li>
<li><a href="/digital-marketing-course-with-internship">Course with internship</a></li>
</ul>`;
  write('digital-marketing-course-for-business-owners.html', page({ theme: 'ocean', layout: 'card',
    path: p, title, desc, kicker: 'For business owners', h1: 'Digital marketing course for business owners: run your own marketing with AI',
    answer: 'The AIM digital marketing course is a 12-week live online program with evening classes from 8 to 10 pm. Business owners learn to build a site, handle SEO and content, run ads on five platforms and automate lead follow-up with AI. It costs Rs 5,999 or Rs 9,999 with full tool access, paid after your onboarding call, with a 7-day money-back guarantee.',
    lead: 'What an owner can learn and run in house, who it fits, and what it costs.',
    crumbs: [['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['For business owners', null]], body, faq,
    course: courseLd({ name: 'Digital Marketing Course for Business Owners (AIM)', desc, path: p }),
    breadcrumb: crumbLd([['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['For business owners', p]]),
  }));
}

// ---------- Working professionals page ----------
{
  const p = '/digital-marketing-course-for-working-professionals';
  const title = 'Digital Marketing Course for Working Professionals | AIM';
  const desc = 'Digital marketing course for working professionals in India: evening classes 8 to 10 pm, 12 weeks, AI in every module, from Rs 5,999.';
  const faq = [
    ['Can I do the AIM course while working a full-time job?', 'Classes are live online in the evening, 8 to 10 pm, for 12 weeks. Many people with jobs can attend. Ask on your onboarding call how the 1-month agency internship in weeks 9 to 12 would fit around your hours.'],
    ['I am from a non marketing background. Can I switch?', 'Yes. You start from the basics with a WordPress site, SEO, content, ads and media planning, with AI in every module, and you finish with a live portfolio, a CV rewrite and 3 mock interviews.'],
    ['What do I show an employer after the course?', 'A live portfolio site on your own domain, the projects you built in each module and an internship certificate from the agency that hosts it.'],
    ['Is it worth it if I already do some marketing?', 'It can be if your gap is AI workflows, ads on several platforms or analytics. If you already run ads and SEO at depth, the four specialisations in weeks 5 to 8 are the part to look at.'],
    ['Will I be able to catch up if I miss a class?', 'Ask the team on your onboarding call how missed sessions are handled for your batch, and get the answer before you pay. Payment is taken on that call, after your questions are answered.'],
    ['What does it cost?', 'Rs 5,999 with limited tool access, or Rs 9,999 with full tool access and live ad experience on an agency or brand account. EMI instalment options are available and a 7-day money-back guarantee applies.'],
    ['Can I get a better job after this?', 'The course gives you skills, a portfolio, a CV rewrite, 3 mock interviews and interview prep. No course can promise a job or a salary, so read how to judge claims in the guide on courses with placement.'],
  ];
  const body = `
<h2 id="who">Who this course suits</h2>
<ul>
<li><strong>Career switchers</strong> moving into marketing from sales, operations, design, IT or teaching.</li>
<li><strong>Marketers who want AI skills</strong> to work faster and show a new skill set.</li>
<li><strong>Professionals with a side business</strong> or a plan to freelance after hours.</li>
</ul>
<h2 id="schedule">How it fits around a job</h2>
<p>Classes run live online from 8 to 10 pm, so the day stays free for work. The program is 12 weeks with 100 to 120 hours of training. Weeks 1 to 4 cover five core modules, weeks 5 to 8 cover your chosen specialisation, and weeks 9 to 12 are a 1-month agency internship on real client tasks. The internship is the part to plan around your job, so ask about it on your onboarding call before you pay.</p>
<h2 id="what-you-get">What you take away</h2>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Outcome</th><th>How AIM delivers it</th></tr></thead><tbody>
<tr><td>Proof of skill</td><td>A live portfolio site on your own domain and hosting, and projects from each module</td></tr>
<tr><td>A recognised record</td><td>A certificate issued by the agency that hosts your internship</td></tr>
<tr><td>Interview readiness</td><td>CV rewrite, 3 mock interviews and interview prep from week 1</td></tr>
<tr><td>Current skills</td><td>AI in all nine modules: Claude, WordPress MCP, ad account MCPs, CRO automations, chatbots</td></tr>
<tr><td>Support after the course</td><td>Six months of mentor support and 1-on-1 doubt sessions in English, Hindi, Malayalam and Tamil</td></tr>
</tbody></table></div>
<h2 id="honest">What to weigh before you join</h2>
<ul>
<li>Live evening classes for 12 weeks are a real load next to a job. Think about your busiest work months.</li>
<li>A certificate and a portfolio open doors but do not promise a role or a salary.</li>
<li>If your goal is a leadership marketing role, experience still counts more than any course.</li>
</ul>
<h2 id="fee">Fee</h2>
<p>Rs 5,999 with limited tool access, or Rs 9,999 with full tool access and live ad experience on an agency or brand account with a real ad budget. The training and internship are the same. You pay on your onboarding call, after your questions are answered, and a 7-day money-back guarantee applies. Compare it with other options in the <a href="/best-digital-marketing-course">best digital marketing course comparison</a>.</p>
${DIFF('India')}
${faqHtml(faq)}
<h2 id="more">More</h2>
<ul>
<li><a href="/digital-marketing-course-for-business-owners">Digital marketing course for business owners</a></li>
<li><a href="/digital-marketing-course-syllabus">Digital marketing course syllabus</a></li>
<li><a href="/digital-marketing-resume">Digital marketing resume</a></li>
<li><a href="/digital-marketing-course-with-internship">Digital marketing course with internship</a></li>
<li><a href="/blogs/digital-marketing-course-with-placement-india">Course with placement: what to check</a></li>
</ul>`;
  write('digital-marketing-course-for-working-professionals.html', page({ theme: 'ocean', layout: 'card',
    path: p, title, desc, kicker: 'For working professionals', h1: 'Digital marketing course for working professionals: evening classes, 12 weeks',
    answer: 'The AIM digital marketing course runs live online from 8 to 10 pm for 12 weeks, so it can fit around a job. It covers a WordPress site, SEO, content, ads on five platforms and media planning with AI in every module, and ends with a 1-month agency internship and a portfolio. It costs Rs 5,999 or Rs 9,999 with full tool access.',
    lead: 'Evening classes, what you take away and what to weigh before you join.',
    crumbs: [['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['For working professionals', null]], body, faq,
    course: courseLd({ name: 'Digital Marketing Course for Working Professionals (AIM)', desc, path: p }),
    breadcrumb: crumbLd([['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['For working professionals', p]]),
  }));
}

// ---------- Performance marketing course page ----------
{
  const p = '/performance-marketing-course';
  const title = 'Performance Marketing Course in India, Live Online | AIM';
  const desc = 'Performance marketing course in India: paid ads on five platforms, tracking and CRO with AI. Live online evenings, 12 weeks, agency internship. From Rs 5,999.';
  const faq = [
    ['What is a performance marketing course?', 'It teaches you to run paid campaigns that are judged on results such as leads and sales. You learn audiences, creative, budgets, tracking and testing, and how to read the numbers and fix a campaign that is not working.'],
    ['Can a beginner learn performance marketing?', 'Yes. AIM starts from the basics and builds step by step, so you do not need marketing experience. You learn the core modules first, then go deeper in the Performance and Growth track.'],
    ['Which ad platforms does the course cover?', 'Module 4 covers ads on Facebook, Instagram, LinkedIn, Snapchat and X. You also work in tools such as Google Ads, Meta Ads and GA4, and you use MCPs to review ad accounts with AI.'],
    ['Do I have to spend my own money on ads?', 'No. On both plans you build campaign setups with targeting, creative, budget logic and a test plan. The ₹9,999 plan also gives you live ad experience on an agency or brand account with a real ad budget.'],
    ['What do I build in the Performance and Growth track?', 'An ad-account audit and a CRO test plan. The track covers ads, CRO and ecommerce growth, with AI doing the routine review and you deciding what to change.'],
    ['How long is the performance marketing course and what does it cost?', '12 weeks and 100 to 120 hours of live online training, Monday to Friday, 8 to 10 pm IST. The fee is ₹5,999 with limited tool access or ₹9,999 with full tool access. The training and the 1-month agency internship are the same.'],
    ['What jobs can I get after a performance marketing course?', 'Common entry roles are performance marketing executive, ads executive and growth marketer, and you can also freelance. AIM offers placement support, not a job guarantee.'],
    ['Is performance marketing the same as digital marketing?', 'Performance marketing is one part of digital marketing, the part where paid channels are measured against a goal. AIM teaches the whole of digital marketing in nine modules, so you can pick performance as your track.'],
  ];
  const body = `
<h2 id="what">What performance marketing is</h2>
<p>Performance marketing is paid marketing where you pay for a result and check the result. You set a goal such as leads, sign-ups or sales, run ads on one or more platforms, track what happens and change the campaign based on the numbers. It rewards people who can read data, test ideas quickly and explain what they did.</p>
<h2 id="learn">What you learn and build</h2>
<div class="aimb-tablewrap"><table class="aimb-table"><thead><tr><th>Skill</th><th>Where you learn it</th><th>What you build</th></tr></thead><tbody>
<tr><td>Paid ads on Facebook, Instagram, LinkedIn, Snapchat and X</td><td>Module 4</td><td>Campaign setups with targeting, creative, budget logic and a test plan</td></tr>
<tr><td>Landing pages that convert</td><td>Module 1: WordPress, WordPress MCP and vibe coding</td><td>A live landing page on your own site</td></tr>
<tr><td>Budget and channel planning</td><td>Module 5: media planning</td><td>A media plan for a brand launch</td></tr>
<tr><td>Tracking and measurement</td><td>Marktech track: GA4, Google Tag Manager and CRM workflows</td><td>A lead-to-CRM workflow with a working chatbot</td></tr>
<tr><td>Account audits and CRO</td><td>Performance and Growth track</td><td>An ad-account audit and a CRO test plan</td></tr>
</tbody></table></div>
<p>AI is used inside each of these, not taught as a separate chapter. You direct the tools, check what they produce and own the result. See the full path on the <a href="/digital-marketing-course-syllabus">syllabus page</a>.</p>
<h2 id="tools">Tools you use</h2>
<p>You work in real platforms: Meta Ads, Google Ads, GA4, Google Tag Manager, Semrush, Claude and MCPs for ad accounts, among others. The ₹5,999 plan has limited tool access and the ₹9,999 plan has full tool access. The fee page lists each tool and the plan that includes it.</p>
<h2 id="plan">The 12-week path</h2>
${PLAN}
<h2 id="internship">Real work in the agency internship</h2>
<p>Weeks 9 to 12 are a 1-month internship at an agency, on client tasks, with a certificate from the agency. That gives you proof of work to show: your campaign setups, your audit and your test plan. Read <a href="/digital-marketing-course-with-internship">how the internship works</a>.</p>
${COMPARE_TRACKS}
<h2 id="fee">Fee compared with other options</h2>
<p>The ₹5,999 plan has limited tool access (Spectra Pro, Elementor Pro, Canva and Semrush, plus domain and hosting). The ₹9,999 plan adds full tool access and live ad experience on an agency or brand account with a real ad budget. The training and the internship are the same.</p>
${FEE_TABLE}
${DIFF('India')}
${faqHtml(faq)}
<h2 id="more">More</h2>
<ul>
<li><a href="/digital-marketing-course">Digital marketing course in India: the full program</a></li>
<li><a href="/ai-digital-marketing-course">AI digital marketing course</a></li>
<li><a href="/digital-marketing-course-with-real-projects">Digital marketing course with real projects</a></li>
<li><a href="/digital-marketing-course-with-tool-access">Digital marketing course with tool access</a></li>
<li><a href="/digital-marketing-course-syllabus">Digital marketing course syllabus</a></li>
</ul>`;
  write('performance-marketing-course.html', page({ theme: 'sunrise', layout: 'left',
    path: p, title, desc, kicker: 'Performance marketing course', h1: 'Performance marketing course in India: ads, tracking and CRO with AI',
    answer: 'The AIM performance marketing course is a 12-week live online program where you run paid campaign setups on five ad platforms, learn tracking and CRO, and spend a month on client tasks in an agency. AI is used in every module. Evening classes, from ₹5,999, or ₹9,999 with full tool access.',
    lead: 'Paid ads, tracking, CRO and an ad-account audit, with AI in every module. Live online, from ₹5,999.',
    crumbs: [['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Performance marketing course', null]], body, faq,
    course: courseLd({ name: 'Performance Marketing Course (AIM)', desc, path: p }),
    breadcrumb: crumbLd([['Home', '/'], ['Digital marketing course', '/digital-marketing-course'], ['Performance marketing course', p]]),
  }));
}

// ---------- HTML sitemap (not in seo-pages.json: it has no Course schema) ----------
{
  const blogDir = path.join(ROOT, 'blogs');
  const posts = fs.readdirSync(blogDir).filter((f) => f.endsWith('.html') && f !== 'index.html').map((f) => {
    const h = fs.readFileSync(path.join(blogDir, f), 'utf8');
    const t = (/<h1[^>]*>([\s\S]*?)<\/h1>/.exec(h) || [])[1] || f;
    return [f.replace(/\.html$/, ''), t.replace(/<[^>]+>/g, '').trim()];
  });
  const csDir = path.join(ROOT, 'case-studies');
  const cases = fs.existsSync(csDir) ? fs.readdirSync(csDir).filter((f) => f.endsWith('.html') && f !== 'index.html').map((f) => {
    const h = fs.readFileSync(path.join(csDir, f), 'utf8');
    const t = (/<h1[^>]*>([\s\S]*?)<\/h1>/.exec(h) || [])[1] || f;
    return [f.replace(/\.html$/, ''), t.replace(/<[^>]+>/g, '').trim()];
  }) : [];
  const body = `
<h2 id="main-pages">Main pages</h2>
<ul><li><a href="/">Home: the AIM program, fee and how to apply</a></li><li><a href="/about">About AIM</a></li><li><a href="/blogs">Blog</a></li><li><a href="/terms">Terms and refund policy</a></li><li><a href="/all-pages">All pages</a></li><li><a href="/privacy-policy">Privacy policy</a></li></ul>
<h2 id="courses">Courses</h2>
<ul><li><a href="/digital-marketing-course">Digital marketing course in India</a></li><li><a href="/ai-digital-marketing-course">AI digital marketing course</a></li>
<li><a href="/best-digital-marketing-course">Best digital marketing course in India</a></li><li><a href="/best-digital-marketing-courses-bangalore">Best digital marketing courses in Bangalore, compared</a></li><li><a href="/vibe-marketing-course">Vibe marketing course</a></li><li><a href="/digital-marketing-course-online">Online digital marketing course</a></li><li><a href="/digital-marketing-course-with-internship">Digital marketing course with internship</a></li><li><a href="/digital-marketing-course-syllabus">Digital marketing course syllabus</a></li><li><a href="/digital-marketing-course-after-12th">Digital marketing course after 12th</a></li><li><a href="/digital-marketing-course-for-business-owners">Digital marketing course for business owners</a></li><li><a href="/digital-marketing-course-for-working-professionals">Digital marketing course for working professionals</a></li><li><a href="/performance-marketing-course">Performance marketing course</a></li></ul>
<h2 id="cities">Digital marketing course by city</h2>
<ul>${CITIES.map((c) => `<li><a href="/digital-marketing-course/${c.slug}">Digital marketing course in ${esc(c.name)}</a></li>`).join('')}</ul>
<h2 id="blog-posts">Blog posts</h2>
<ul>${posts.map(([s, t]) => `<li><a href="/blogs/${s}">${t}</a></li>`).join('')}</ul>
<h2 id="case-studies">Case studies</h2>
<ul><li><a href="/case-studies">All case studies</a></li>${cases.map(([s, t]) => `<li><a href="/case-studies/${s}">${t}</a></li>`).join('')}</ul>
<h2 id="authors">Authors</h2>
<ul><li><a href="/author/kailasnathr">Kailas Nath R</a></li><li><a href="/author/kautilyaroshan">Kautilya Roshan</a></li></ul>`;
  write('all-pages.html', page({
    path: '/all-pages', title: 'All Pages: AIM Site Map | AI in Marketing', desc: 'Every page on aiinmarketing.in in one list: course pages, city pages, blog posts, authors and policies.',
    kicker: 'Site map', h1: 'All pages on AIM', lead: 'Every public page on aiinmarketing.in, grouped by type.',
    crumbs: [['Home', '/'], ['All pages', null]], body,
    breadcrumb: crumbLd([['Home', '/'], ['All pages', '/all-pages']]),
  }));
  out.pop();
}
console.log('wrote', out.length, 'pages');
fs.writeFileSync(path.join(ROOT, 'tools', 'seo-pages.json'), JSON.stringify(out, null, 1) + '\n');
