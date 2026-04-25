
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];

function initNav(){
  const b=$('.hamb'),m=$('.menu');
  if(b&&m)b.onclick=()=>m.classList.toggle('open');
}

function initReveal(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.15});
  $$('.reveal,.card').forEach(el=>io.observe(el));
}

function initHero(){
  const slides=$$('.hero-slide'),dots=$$('.slider-dots button'),copies=$$('.hero-copy'),mini=$$('.hero-mini');
  if(!slides.length)return;
  let i=0;
  function setActive(list,n){list.forEach((el,k)=>el&&el.classList.toggle('active',k===n));}
  function show(n){
    i=(n+slides.length)%slides.length;
    setActive(slides,i);setActive(dots,i);setActive(copies,i);setActive(mini,i);
  }
  dots.forEach((d,n)=>d.onclick=()=>show(n));
  mini.forEach((d,n)=>d.onclick=()=>show(n));
  setInterval(()=>show(i+1),6500);
}


const programs=[
{faculty:'Education',dept:'Educational Management',name:'Planning',degrees:'B.Ed, Top-Up, PGDE, M.Ed',img:'images/courses/education.jpg'},
{faculty:'Education',dept:'Guidance and Counseling',name:'Guidance and Counseling',degrees:'B.Ed, Top-Up, PGDE, M.Ed',img:'images/courses/education.jpg'},
{faculty:'Education',dept:'Educational Foundations and Childhood Education',name:'Education',degrees:'B.Ed, Top-Up, PGDE, M.Ed',img:'images/courses/education.jpg'},
{faculty:'Education',dept:'Educational Foundations and Childhood Education',name:'Early Childhood Education',degrees:'B.Ed, Top-Up, PGDE, M.Ed',img:'images/courses/education.jpg'},
{faculty:'Education',dept:'Educational Foundations and Childhood Education',name:'Educational Measurement and Evaluation',degrees:'B.Ed, Top-Up, PGDE, M.Ed',img:'images/courses/education.jpg'},
{faculty:'Education',dept:'Curriculum and Instructional Technology',name:'Science Education',degrees:'B.Ed, Top-Up, PGDE, M.Sc',img:'images/courses/education.jpg'},
{faculty:'Education',dept:'Curriculum and Instructional Technology',name:'Technical Education',degrees:'B.Ed, Top-Up, PGDE, M.Sc',img:'images/courses/education.jpg'},
{faculty:'Education',dept:'Science Education',name:'Education and Biology',degrees:'B.Ed, Top-Up, PGDE, M.Sc',img:'images/courses/education.jpg'},
{faculty:'Education',dept:'Science Education',name:'Education and Chemistry',degrees:'B.Ed, Top-Up, PGDE, M.Sc',img:'images/courses/education.jpg'},
{faculty:'Education',dept:'Science Education',name:'Education and Mathematics',degrees:'B.Ed, Top-Up, PGDE, M.Sc',img:'images/courses/education.jpg'},
{faculty:'Education',dept:'Science Education',name:'Education and Physics',degrees:'B.Ed, Top-Up, PGDE, M.Sc',img:'images/courses/education.jpg'},
{faculty:'Engineering',dept:'Electrical/Electronics Engineering',name:'Power Systems and Machines',degrees:'Top-Up',img:'images/courses/engineering.jpg'},
{faculty:'Engineering',dept:'Mechanical Engineering',name:'Mechanical Engineering',degrees:'Top-Up',img:'images/courses/engineering.jpg'},
{faculty:'Management Sciences',dept:'Accountancy',name:'Accountancy',degrees:'B.Sc, Top-Up, PGD, M.Sc',img:'images/courses/management.jpg'},
{faculty:'Management Sciences',dept:'Business Administration',name:"Master's in Business Administration",degrees:'MBA',img:'images/courses/management.jpg'},
{faculty:'Management Sciences',dept:'Business Administration',name:'Management',degrees:'B.Sc, Top-Up, PGD, M.Sc',img:'images/courses/management.jpg'},
{faculty:'Management Sciences',dept:'Marketing',name:'Marketing',degrees:'B.Sc, Top-Up, PGD, M.Sc',img:'images/courses/management.jpg'},
{faculty:'Management Sciences',dept:'Hospitality and Tourism',name:'Hospitality',degrees:'B.Sc, PGD, M.Sc',img:'images/courses/management.jpg'},
{faculty:'Physical Sciences',dept:'Mathematics',name:'Mathematics',degrees:'B.Sc, Top-Up, PGD, M.Sc',img:'images/courses/computer-science.jpg'},
{faculty:'Physical Sciences',dept:'Statistics',name:'Statistics',degrees:'Top-Up, PGD',img:'images/courses/computer-science.jpg'},
{faculty:'Physical Sciences',dept:'Chemistry',name:'Chemistry',degrees:'Top-Up, PGD',img:'images/courses/computer-science.jpg'},
{faculty:'Physical Sciences',dept:'Computer Science',name:'Computer Science',degrees:'B.Sc, Top-Up, PGD',img:'images/courses/computer-science.jpg'}];

const skillData=[
{name:'Data Analytics',icon:'fa-chart-pie',summary:'Learn to turn raw data into business insight using spreadsheets, SQL, dashboards and reporting workflows.',details:'This skill pathway trains students to collect, clean, analyze and visualize data for decision making. Learners practice Excel/Google Sheets, database concepts, SQL thinking, dashboard design and presentation of insights for business, education, finance and social impact projects.'},
{name:'Digital Marketing',icon:'fa-bullhorn',summary:'Build monetizable skills in social media strategy, content planning, advertising, SEO and online sales funnels.',details:'Students learn how to create campaigns, manage brand pages, run paid adverts, improve online visibility, write converting copy and measure campaign performance. The programme prepares learners to support SMEs, personal brands and corporate organizations.'},
{name:'Artificial Intelligence (AI)',icon:'fa-robot',summary:'Use modern AI tools for productivity, content creation, business automation and smarter learning workflows.',details:'This practical AI programme introduces prompt engineering, AI-assisted research, business automation, image/content generation, productivity tools and responsible AI use. Students learn how to apply AI to real school, business and career tasks.'},
{name:'Web Development',icon:'fa-code',summary:'Build responsive websites with HTML, CSS, JavaScript and modern frontend design practices.',details:'Learners move from web fundamentals to interactive landing pages, institutional websites and portfolio projects. The training covers responsive layouts, UI structure, animations, forms, Git basics and project deployment readiness.'},
{name:'Cybersecurity',icon:'fa-shield-halved',summary:'Understand digital safety, ethical security practices, system protection and cyber awareness.',details:'This course introduces cybersecurity fundamentals, threat awareness, password safety, network basics, secure browsing, social engineering prevention and ethical security practices. It is designed to help students and institutions build safer digital habits.'},
{name:'Graphics',icon:'fa-pen-nib',summary:'Master visual communication for flyers, banners, social media posts, branding and print-ready designs.',details:'Students learn layout, typography, color theory, brand design, social media creatives and print design preparation. The course emphasizes professional design thinking and practical projects for real clients.'},
{name:'Cosmetology',icon:'fa-spa',summary:'Gain beauty-care, skincare, makeup and personal grooming skills that can become a business.',details:'This programme exposes learners to beauty care, makeup basics, skincare routines, hygiene, client handling, product knowledge and service packaging. It is ideal for students who want a practical business they can start quickly.'},
{name:'Catering & Confectionaries',icon:'fa-utensils',summary:'Learn food preparation, small chops, cakes, pastries, hygiene and catering business basics.',details:'Students practice catering fundamentals, confectionery production, event food presentation, costing, packaging and hygiene. The course supports learners who want to serve events or launch a food brand.'},
{name:'Bridal Design',icon:'fa-person-dress',summary:'Develop bridal styling, fashion detailing, accessories and event-ready design skills.',details:'This course introduces bridal styling, fabric appreciation, accessories, fitting concepts, creative presentation and client consultation. Learners gain practical exposure to the wedding and events fashion industry.'},
{name:'Agriculture and Animal Husbandry',icon:'fa-seedling',summary:'Build practical agribusiness skills in crop production, livestock care and farm enterprise management.',details:'Students learn sustainable farming concepts, animal care, basic farm planning, agribusiness opportunities, record keeping and product marketing. The goal is to turn agriculture into a profitable student enterprise.'},
{name:'Painting Production and Application',icon:'fa-paint-roller',summary:'Learn paint production, wall preparation, application techniques, screeding and finishing.',details:'This programme covers paint types, production basics, surface preparation, application methods, safety, costing and client service. Students learn both production and practical application for residential and commercial spaces.'}
];

function slug(s){return s.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'')}

function awardGroups(degrees){
  const groups=[];
  if(/B\.Sc|B\.Ed/i.test(degrees))groups.push({label:'B.Sc / B.Ed',duration:'3–4 academic years depending on entry route and institution calendar.',req:['Minimum of five O’Level credit passes including English Language and Mathematics where required.','Relevant subject combinations for the chosen faculty/department.','Completed application form with passport photograph and supporting credentials.','Departmental screening/verification as may be required.']});
  if(/Top-Up/i.test(degrees))groups.push({label:'Top-Up / Degree Conversion',duration:'12–24 months depending on previous qualification, course mapping and study mode.',req:['OND, NCE, HND or equivalent prior qualification in a relevant discipline.','O’Level credits including English Language and other relevant subjects.','Academic transcript/statement of result from previous institution.','Proof of age, certificate of origin and any additional screening documents.']});
  if(/PGDE/i.test(degrees))groups.push({label:'PGDE',duration:'12–18 months depending on academic calendar and study mode.',req:['Bachelor’s degree or HND in a recognized discipline.','O’Level credits including English Language and relevant subjects.','Academic transcript/statement of result and required supporting documents.','Suitable for graduates seeking professional education/teaching pathway.']});
  if(/PGD(?!E)/i.test(degrees))groups.push({label:'PGD',duration:'12–24 months depending on programme structure.',req:['Bachelor’s degree or HND in a relevant field from a recognized institution.','O’Level credits including English Language and relevant subjects.','Academic transcript and supporting documents.','Departmental screening/verification where applicable.']});
  if(/M\.Sc|M\.Ed|MBA/i.test(degrees))groups.push({label: degrees.includes('MBA')?'MBA / Masters':'M.Sc / M.Ed',duration:'18–24 months for most Master’s programmes, subject to research/project requirements.',req:['Bachelor’s degree in a relevant discipline from a recognized university.','Minimum grade/CGPA as specified by the admitting institution or department.','NYSC certificate/exemption where applicable.','Academic transcript, referee information and other postgraduate documentation.']});
  if(/Ph\.?D/i.test(degrees))groups.push({label:'Ph.D',duration:'3–5 years depending on research progress and university regulation.',req:['Relevant Master’s degree with acceptable research performance/CGPA.','Research proposal aligned with the department’s area of supervision.','Academic transcripts, referees and postgraduate screening documents.','Evidence of research capacity may be required by the department.']});
  return groups.length?groups:[{label:'Programme',duration:'Duration depends on entry qualification and approved programme structure.',req:['Completed application form.','Relevant academic credentials.','Screening and document verification.']}];
}

function detailFor(p){
  const groups=awardGroups(p.degrees);
  const curriculum=['Programme orientation and academic foundations','Core departmental courses and professional concepts','Practical workshops, case studies or laboratory/field exposure','Research methods, seminar presentations and applied assignments','Capstone project, teaching practice, industrial exposure or dissertation where applicable'];
  const overview=`${p.name} is offered under the Department of ${p.dept} in the Faculty of ${p.faculty}. The programme is structured to develop academic confidence, professional competence and practical problem-solving ability. Students receive guided learning that connects theory with real workplace expectations, helping them prepare for career progression, entrepreneurship or further academic growth.`;
  return{groups,curriculum,overview};
}

function renderPrograms(){
  const wrap=$('#programGrid'); if(!wrap)return;
  function draw(list){
    wrap.innerHTML=list.map(p=>`<article class="card program-card reveal"><div class="program-media"><img src="${p.img}" alt="${p.name}"><div class="program-overlay"><span>${p.faculty}</span><h3>${p.name}</h3></div></div><div class="inner"><span class="badge">${p.dept}</span><p><b>${p.degrees}</b></p><a class="btn btn-dark" href="course-details.html?program=${slug(p.name)}">View Program</a></div></article>`).join('');
    initReveal();
  }
  draw(programs);
  const search=$('#courseSearch'),fac=$('#facultyFilter'),deg=$('#degreeFilter');
  function filter(){
    let q=(search?.value||'').toLowerCase(),f=fac?.value||'',d=deg?.value||'';
    draw(programs.filter(p=>(!q||(p.name+p.dept+p.faculty+p.degrees).toLowerCase().includes(q))&&(!f||p.faculty===f)&&(!d||p.degrees.includes(d))));
  }
  [search,fac,deg].forEach(el=>el&&el.addEventListener('input',filter));
}

function renderCourseDetail(){
  const box=$('#courseDetail'); if(!box)return;
  let key=new URLSearchParams(location.search).get('program')||'computer-science';
  let p=programs.find(x=>slug(x.name)===key)||programs[0];
  let d=detailFor(p);
  document.title=p.name+' | Ofiaje International';
  $('#programHeroTitle') && ($('#programHeroTitle').textContent=p.name);
  $('#programHeroText') && ($('#programHeroText').textContent=`${p.name} under ${p.dept} gives students a clear academic pathway with practical knowledge, career relevance and guided admission support.`);
  box.innerHTML=`<div><div class="card"><span class="badge">${p.faculty}</span><h2>${p.name}</h2><p>${d.overview}</p><div class="tabs"><button class="tab-btn active" data-tab="overview">Overview</button><button class="tab-btn" data-tab="requirements">Requirements & Duration</button><button class="tab-btn" data-tab="curriculum">Curriculum</button></div><div id="overview" class="tab-pane"><h3>Programme Overview</h3><p>${d.overview}</p><h3>Available Award(s)</h3><p>${p.degrees}</p></div><div id="requirements" class="tab-pane" style="display:none">${d.groups.map(g=>`<div class="requirement-box"><h3>${g.label}</h3><p><strong>Duration:</strong> ${g.duration}</p><ul>${g.req.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('')}</div><div id="curriculum" class="tab-pane curriculum" style="display:none"><ol>${d.curriculum.map(x=>`<li>${x}</li>`).join('')}</ol></div></div></div><aside class="card side-card"><h3>Apply for ${p.name}</h3><p>Begin your admission journey with Ofiaje International Educational Services.</p><a class="btn btn-primary" href="admissions.html">Apply for Admissions</a><a class="btn btn-gold" href="https://wa.me/2349028868689?text=Hello%20Ofiaje%20International,%20I%20want%20to%20enquire%20about%20${encodeURIComponent(p.name)}" style="margin-top:12px">WhatsApp Enquiry</a></aside>`;
  $$('.tab-btn',box).forEach(btn=>btn.onclick=()=>{$$('.tab-btn',box).forEach(b=>b.classList.remove('active'));btn.classList.add('active');$$('.tab-pane',box).forEach(p=>p.style.display='none');$('#'+btn.dataset.tab,box).style.display='block'});
}

function renderSkills(){
  const grid=$('#skillsGrid'),preview=$('#skillPreviewGrid');
  const html=(list)=>list.map(s=>`<article class="card skill-card reveal"><div class="icon"><i class="fa ${s.icon}"></i></div><h3>${s.name}</h3><p>${s.summary}</p><a class="btn btn-dark" href="skill-details.html?skill=${slug(s.name)}">View Skill Details</a></article>`).join('');
  if(grid){grid.innerHTML=html(skillData); initReveal();}
  if(preview){preview.innerHTML=html(skillData.slice(0,6)); initReveal();}
}

function renderSkillDetail(){
  const box=$('#skillDetail'); if(!box)return;
  const key=new URLSearchParams(location.search).get('skill')||'web-development';
  const s=skillData.find(x=>slug(x.name)===key)||skillData[0];
  document.title=s.name+' | Skill Acquisition | Ofiaje International';
  $('#skillHeroTitle') && ($('#skillHeroTitle').textContent=s.name);
  $('#skillHeroText') && ($('#skillHeroText').textContent=s.summary);
  box.innerHTML=`<div class="card"><div class="icon"><i class="fa ${s.icon}"></i></div><h2>${s.name}</h2><p>${s.details}</p><h3>What Students Will Learn</h3><ul class="curriculum"><li>Core concepts and industry orientation</li><li>Hands-on practical exercises and guided projects</li><li>Business packaging, pricing and client communication</li><li>Portfolio/sample work preparation</li><li>Certification-ready assessment and presentation</li></ul></div><aside class="card side-card"><h3>Join ${s.name}</h3><p>Request details, training schedule and enrolment guidance.</p><a class="btn btn-primary" href="admissions.html">Apply for Admissions</a><a class="btn btn-gold" href="https://wa.me/2349028868689?text=Hello%20Ofiaje%20International,%20I%20want%20to%20enquire%20about%20${encodeURIComponent(s.name)}%20skill%20acquisition" style="margin-top:12px">WhatsApp Enquiry</a></aside>`;
}

function initForm(){
  const steps=$$('.form-step'),dots=$$('.step');let i=0;
  function show(n){steps[i]?.classList.remove('active');dots[i]?.classList.remove('active');i=Math.max(0,Math.min(n,steps.length-1));steps[i]?.classList.add('active');dots[i]?.classList.add('active')}
  $$('[data-next]').forEach(b=>b.onclick=()=>show(i+1));$$('[data-prev]').forEach(b=>b.onclick=()=>show(i-1));show(0);
  const form=$('#admissionForm');
  if(form){form.addEventListener('submit',e=>{e.preventDefault(); location.href='payment.html';});}
}

function initPayment(){
  const btn=$('.payment-success-btn'),success=$('#paymentSuccess');
  if(btn&&success){btn.onclick=()=>{success.classList.add('show'); success.scrollIntoView({behavior:'smooth',block:'center'});};}
}

function initHeroPopup(){const popup=document.querySelector("#heroPopup"),close=document.querySelector("#heroPopupClose");if(!popup||!close)return;close.addEventListener("click",()=>popup.classList.add("hide"));}

initNav();initHero();initHeroPopup();initReveal();renderPrograms();renderCourseDetail();renderSkills();renderSkillDetail();initForm();initPayment();
