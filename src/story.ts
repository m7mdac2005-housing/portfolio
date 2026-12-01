import home from './photos/home.jpg';
import explore from './photos/explore.jpg';
import listing from './photos/listing.jpg';
import map from './photos/map.jpg';
import prices from './photos/prices.jpg';
import admin from './photos/admin.jpg';
import admintools from './photos/admintools.jpg';
import owner from './photos/owner.jpg';
import ownerprops from './photos/ownerprops.jpg';
import mhome from './photos/mhome.jpg';
import mlisting from './photos/mlisting.jpg';

export const shots = [
    { k: 'Home', img: home, role: 'Student', cap: 'Search by university, housing type, city and budget. Live availability down to the single bed.' },
    { k: 'Explore', img: explore, role: 'Student', cap: 'Filters for price, distance, furnishing, room kind, semester dates and 11 amenities.' },
    { k: 'Listing', img: listing, role: 'Student', cap: 'Photo gallery, price, request-based booking, add to compare and favorites.' },
    { k: 'Map', img: map, role: 'Student', cap: 'Radius search around a university, with pins for every listing.' },
    { k: 'Price analytics', img: prices, role: 'Student', cap: 'Local averages per city and per university, shown only when the sample is big enough (minimum 3).' },
    { k: 'Owner dashboard', img: owner, role: 'Owner', cap: 'Booking requests, tenants, viewings, maintenance, occupancy, rent dues, performance and revenue in one place.' },
    { k: 'Owner properties', img: ownerprops, role: 'Owner', cap: 'Each property shows a listing-completeness score so owners know what to improve.' },
    { k: 'Admin overview', img: admin, role: 'Admin', cap: 'Bookings, signups, revenue, occupancy and users over 7, 30 or 90 days.' },
    { k: 'Admin tools', img: admintools, role: 'Admin', cap: 'Analytics with CSV export, data consistency check, database backup, error log, owner verification, disputes, coupons.' },
];

export const features = [
    ['01', 'Bed-level booking', 'Property, apartment, room and bed hierarchy with double-booking prevention.'],
    ['02', 'Arabic and English', 'Full right-to-left layout, language switch on every page.'],
    ['03', 'Roles and permissions', 'Student, owner and admin dashboards, plus a super-admin panel only the owner account can open.'],
    ['04', 'Map and compare', 'Radius search on a map, and side-by-side comparison of up to 4 properties.'],
    ['05', 'Budget finder', 'Enter a monthly budget and see units that fit after the extras the owner declared.'],
    ['06', 'Price analytics', 'Averages per city and university, calculated from real unit prices on the site.'],
    ['07', 'AI housing assistant', 'Chat assistant for stats and admin questions, built on Gemini.'],
    ['08', 'Trust tools', 'Owner verification, trust score per property, reviews with owner replies, complaints and disputes.'],
    ['09', 'Owner operations', 'Rent dues, expenses, maintenance, viewings, offers with admin approval.'],
    ['10', 'Parent share link', 'Read-only, revocable link so parents can follow a booking.'],
    ['11', 'Google sign-in and email', 'Sign in with Google, and email notifications through Brevo.'],
    ['12', 'CSV exports', 'Admin analytics and reports export to CSV.'],
];

export const archNodes = [
    { t: 'Users', d: 'Student · Owner · Admin · Super admin' },
    { t: 'Web app', d: 'Python back end, Arabic / English front end' },
    { t: 'Database', d: '58 tables, bookings down to the bed' },
    { t: 'Services', d: 'Google sign-in · Brevo email · Gemini assistant · Cloudflare Turnstile' },
];

export const security = ['Secrets kept in environment files, never in code', 'HTTPS forced everywhere', 'Input sanitizing', 'Parameterized queries', 'Rate limiting', 'Strong password rules', 'Captcha on login, register and contact (Cloudflare Turnstile)', 'No auto-login: remember-me removed on purpose'];

export const story = [
    ['The goal', 'Students in Egypt find housing through scattered Facebook groups. I wanted one place where a student can pick a university, see what fits the budget, and book a single bed.'],
    ['My role', 'Product owner and tester. I wrote the full requirements as two long product specs, checked every part against them, and drove dozens of releases in the first three days. The system was built with AI-assisted development.'],
    ['How I test', 'I use the live site myself and report bugs: contact form, compare page, map without coordinates, hidden buttons, a cluttered mobile menu. Each was fixed the same day.'],
    ['What is next', 'Real listings for three universities, then Google indexing. The site shows a demo banner until then.'],
];
