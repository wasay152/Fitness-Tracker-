// ============================================================
//  EDIT THIS FILE to change Pricing, Trainers and Progress data
//  After editing, run:   npm run reseed
//  then refresh the browser.
// ============================================================

// ---------- PRICING PAGE (pricing.html) ----------
export const plans=[
  {name:'Basic',tagline:'Perfect to get started',price:2500,features:[
    'Workout & nutrition tracker','Access to 3 programs','Water & reminder alerts','Email support']},
  {name:'Pro',tagline:'Best value for serious training',price:4500,popular:true,features:[
    'Everything in Basic','Access to all programs','Progress charts & CSV reports','Monthly trainer check-in','Priority support']},
  {name:'Elite',tagline:'The full coaching experience',price:8000,features:[
    'Everything in Pro','1-on-1 personal coaching','Custom meal plan','Weekly progress review','24/7 chat support']}
];

// ---------- TRAINERS PAGE (trainers.html) ----------
export const trainers=[
  {name:'Ali Raza',speciality:'Strength & Conditioning',experience:9,certification:'NASM Certified Personal Trainer',rating:4.9,
   bio:'Certified strength coach who has trained powerlifters and beginners alike. Focus: safe technique and steady progress.'},
  {name:'Sana Malik',speciality:'Yoga & Mobility',experience:7,certification:'RYT-500 Yoga Alliance',rating:4.8,
   bio:'Yoga instructor specialising in flexibility, posture correction and injury recovery.'},
  {name:'Hamza Sheikh',speciality:'Nutrition & Fat Loss',experience:6,certification:'Precision Nutrition Level 1',rating:4.9,
   bio:'Sports nutritionist who builds practical meal plans that fit real daily life.'},
  {name:'Ayesha Khan',speciality:'HIIT & Cardio',experience:8,certification:'ACE Group Fitness Instructor',rating:4.7,
   bio:'Group-fitness coach known for high-energy HIIT classes and running programs.'},
  {name:'Usman Tariq',speciality:'Powerlifting & Muscle Gain',experience:10,certification:'IPF Certified Coach',rating:4.9,
   bio:'Competitive powerlifter who coaches squat, bench and deadlift technique and hypertrophy programs.'},
  {name:'Maria Qureshi',speciality:'Rehab & Injury Prevention',experience:5,certification:'Doctor of Physical Therapy (DPT)',rating:4.8,
   bio:'Physiotherapist who helps members return to training safely after injuries.'}
];

// ---------- PROGRESS PAGE (progress.html) — demo user's records ----------
// [days ago, weight kg, chest cm, waist cm, hips cm, 5K run time (min), best bench press (kg)]
export const progress=[
  [84,84.0,99,94,103,35,45],[77,83.2,99,93,102.5,34.2,47.5],[70,82.5,99.5,92,102,33.5,50],
  [63,81.8,100,91.2,101.5,32.8,52.5],[56,81.0,100.5,90.5,101,32,55],[49,80.4,101,89.8,100.5,31.3,57.5],
  [42,79.8,101.5,89,100,30.7,57.5],[35,79.2,102,88.2,99.5,30,60],[28,78.7,102,87.6,99,29.4,62.5],
  [21,78.3,102.5,87,98.8,28.8,62.5],[14,78.0,103,86.5,98.5,28.3,65],[7,77.7,103,86.2,98.2,27.8,65],
  [0,77.5,103.5,86,98,27.5,67.5]
];
