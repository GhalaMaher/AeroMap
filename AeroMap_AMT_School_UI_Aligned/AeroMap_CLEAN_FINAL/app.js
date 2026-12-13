const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const roleConfigs = {
  coop: {
    label: "COOP Trainee",
    short: "COOP",
    description: "University cooperative training at Saudi Academy.",
    benefits: ["Personal training plan", "Supervisor & task tracking", "Attendance and evaluation", "Campus navigation"],
    fields: [
      ["fullName", "Full name", "text", "e.g. Joud Abdullah Aljohani", true],
      ["email", "University email", "email", "name@university.edu.sa", true],
      ["phone", "Mobile number", "tel", "05xxxxxxxx", true],
      ["university", "University", "text", "University of Jeddah", true],
      ["major", "Major", "text", "Computer Science", true],
      ["universityId", "University ID", "text", "Student ID", true],
      ["trainingDepartment", "Training department", "select", ["AI & Digital Transformation","Information Technology","Data Analytics","Cybersecurity","Operations"], true],
      ["supervisor", "Academy supervisor", "text", "Supervisor name", true],
      ["startDate", "Training start date", "date", "", true],
      ["endDate", "Training end date", "date", "", true]
    ],
    stats: [["📅","Training day","18 / 40"],["✓","Tasks completed","12"],["⏱","Attendance","96%"],["⭐","Evaluation","Excellent"]],
    quick: [["🗺️","Find a room","Open indoor navigation","navigation"],["✓","My tasks","Review assigned work","tasks"],["▣","Book meeting","Schedule with supervisor","appointments"],["🤖","Ask AeroBot","Training and campus help","chat"]],
    schedule: [["09:00","Daily team meeting","Room 35"],["11:30","Data analysis workshop","Room 28"],["14:00","Supervisor review","Room 40"]],
    journeyTitle: "Training progress",
    progress: 62,
    milestones: [["✓","Onboarding completed","All documents approved","Done"],["📚","Technical training","8 of 12 modules","In progress"],["💼","Department project","Prototype phase","Active"],["★","Final evaluation","Scheduled for final week","Upcoming"]],
    tasks: {
      todo: [["TRAINING","Complete AI ethics module","Review the academy’s AI governance material.","Tomorrow"],["PROJECT","Prepare navigation prototype","Update the indoor map user flow.","3 days"]],
      doing: [["DATA","Clean attendance dataset","Prepare the dataset for analysis.","Today"],["MEETING","Weekly progress presentation","Summarize this week’s achievements.","Thursday"]],
      done: [["ONBOARDING","Upload university letter","Training letter has been approved.","Completed"],["SECURITY","Activate digital access","Campus access badge is active.","Completed"]]
    }
  },
  tamheer: {
    label: "Tamheer Trainee",
    short: "TAMHEER",
    description: "Professional development and workplace experience program.",
    benefits: ["Program milestones", "Mentor communication", "Skills development", "Attendance & reports"],
    fields: [
      ["fullName","Full name","text","Your full name",true],
      ["email","Email","email","name@email.com",true],
      ["phone","Mobile number","tel","05xxxxxxxx",true],
      ["nationalId","National ID / Iqama","text","Identification number",true],
      ["programId","Tamheer program ID","text","Program reference",true],
      ["qualification","Highest qualification","text","Bachelor's degree",true],
      ["specialization","Specialization","text","Your specialization",true],
      ["trainingDepartment","Assigned department","select",["Customer Experience","Information Technology","Human Resources","Operations","Business Development"],true],
      ["mentor","Academy mentor","text","Mentor name",true],
      ["startDate","Program start date","date","",true]
    ],
    stats: [["🚀","Program week","6 / 24"],["✓","Milestones","9"],["⏱","Attendance","94%"],["📈","Skill growth","+18%"]],
    quick: [["🗺️","Find a room","Navigate academy buildings","navigation"],["🎯","Milestones","Review program goals","tasks"],["▣","Mentor meeting","Book a coaching session","appointments"],["🤖","Ask AeroBot","Program and campus help","chat"]],
    schedule: [["08:30","Workplace skills session","Room 17"],["12:00","Mentor checkpoint","Room 44"],["15:00","Department shadowing","Operations"]],
    journeyTitle: "Tamheer development journey",
    progress: 48,
    milestones: [["✓","Program orientation","Completed successfully","Done"],["🧠","Core skills pathway","6 of 10 skills","In progress"],["🏢","Department rotation","Second rotation","Active"],["📄","Final employer report","Due at program end","Upcoming"]],
    tasks: {
      todo: [["SKILLS","Finish communication assessment","Complete the online assessment.","2 days"],["REPORT","Prepare monthly report","Document achievements and learning.","Sunday"]],
      doing: [["PROJECT","Customer journey analysis","Map the visitor experience.","Today"],["MENTOR","Development plan","Update goals with your mentor.","This week"]],
      done: [["PROFILE","Complete Tamheer profile","All details have been verified.","Completed"],["ORIENTATION","Attend academy orientation","Orientation attendance recorded.","Completed"]]
    }
  },
  employee: {
    label: "Employee",
    short: "STAFF",
    description: "Academy staff workspace, services and access.",
    benefits: ["Meetings and room booking", "Employee services", "Access permissions", "Smart notifications"],
    fields: [
      ["fullName","Full name","text","Employee name",true],
      ["workEmail","Work email","email","name@academy.sa",true],
      ["phone","Mobile number","tel","05xxxxxxxx",true],
      ["employeeId","Employee ID","text","EMP-0000",true],
      ["jobTitle","Job title","text","Your role",true],
      ["department","Department","select",["Administration","Training","Information Technology","Security","Human Resources","Operations"],true],
      ["officeRoom","Office room","text","e.g. Room 37",true],
      ["extension","Extension number","text","Internal extension",false],
      ["manager","Direct manager","text","Manager name",true]
    ],
    stats: [["▣","Meetings today","4"],["✓","Open tasks","7"],["🏢","Room bookings","2"],["🔔","Notifications","3"]],
    quick: [["🗺️","Indoor map","Find offices and rooms","navigation"],["▣","Book a room","Create a meeting booking","appointments"],["✓","Team tasks","Review current work","tasks"],["🤖","Ask AeroBot","Employee services help","chat"]],
    schedule: [["08:30","Operations briefing","Room 44"],["11:00","Project review","Room 35"],["13:30","Candidate interview","Room 28"]],
    journeyTitle: "Work overview",
    progress: 76,
    milestones: [["✓","Weekly priorities","5 of 6 completed","On track"],["▣","Meeting preparation","Documents ready","Ready"],["📊","Monthly report","Draft review","In progress"],["🔐","Access review","Permissions valid","Active"]],
    tasks: {
      todo: [["ADMIN","Approve trainee request","Review the new COOP application.","Today"],["MEETING","Prepare leadership deck","Finalize the monthly highlights.","Tomorrow"]],
      doing: [["PROJECT","AeroMap pilot review","Review the latest prototype.","Today"],["REPORT","Department KPI report","Validate the monthly numbers.","Thursday"]],
      done: [["SECURITY","Access permission audit","All access roles were reviewed.","Completed"],["HR","Team attendance approval","Attendance approved for the week.","Completed"]]
    }
  },
  visitor: {
    label: "Visitor",
    short: "VISITOR",
    description: "Fast and secure academy visit experience.",
    benefits: ["Digital visitor pass", "Host and appointment details", "Indoor directions", "Security assistance"],
    fields: [
      ["fullName","Full name","text","Visitor name",true],
      ["email","Email","email","name@email.com",true],
      ["phone","Mobile number","tel","05xxxxxxxx",true],
      ["idType","ID type","select",["National ID","Iqama","Passport"],true],
      ["idNumber","ID number","text","Identification number",true],
      ["hostName","Host employee","text","Who are you visiting?",true],
      ["purpose","Visit purpose","select",["Meeting","Interview","Training","Partnership","Delivery","Other"],true],
      ["visitDate","Visit date","date","",true],
      ["visitTime","Preferred time","time","",true],
      ["destinationRoom","Destination room","text","e.g. Room 35",false]
    ],
    stats: [["🪪","Pass status","Active"],["⏰","Visit time","11:30"],["📍","Destination","Room 35"],["🛡️","Security","Approved"]],
    quick: [["🗺️","Navigate to host","Open indoor directions","navigation"],["🪪","Digital pass","Show security QR","security"],["▣","Visit details","Review appointment","appointments"],["🤖","Ask AeroBot","Visitor assistance","chat"]],
    schedule: [["11:15","Arrive at Gate A","Security check"],["11:30","Meeting with host","Room 35"],["12:30","Expected checkout","Gate A"]],
    journeyTitle: "Your visit journey",
    progress: 70,
    milestones: [["✓","Visit approved","Host confirmed your visit","Done"],["🪪","Digital pass issued","Show QR at Gate A","Ready"],["🗺️","Indoor route","Route to Room 35 available","Ready"],["↩","Checkout","Complete at the exit gate","Later"]],
    tasks: {
      todo: [["VISIT","Bring identification","Have your ID ready at Gate A.","Before arrival"],["SECURITY","Show digital QR pass","Scan the pass at security.","At arrival"]],
      doing: [["NAVIGATION","Follow route to your host","Use Indoor Navigation after entry.","During visit"]],
      done: [["APPROVAL","Visit request approved","Your host confirmed the appointment.","Completed"],["PASS","Digital pass generated","Your pass is active for today.","Completed"]]
    }
  }
};

const appState = {
  role: null,
  profile: {},
  selectedRoom: null,
  currentPage: "dashboard",
  mapScale: 1,
  mapX: 0,
  mapY: 0,
  currentFloor: "g",
  currentBuilding: "b1"
};

const floorData = {
  "1": {
    label: "Floor 1", you: [50,89],
    exits: [[51,10],[27,57],[74,57],[51,68]],
    rooms: [
      ["EM106","Simulators Computer Room",36,7],["EM102","Simulation Maintenance Workshop",62,8],["EM104","Oral Examination Room #1",70,14],["EM105","A320#2 Briefing/Debriefing Room",79,14],
      ["EM107","A320#1 Briefing/Debriefing Room",22,15],["EM108","A320#5 Briefing/Debriefing Room",33,15],["EM109","A320#3 Briefing/Debriefing Room",22,25],["EM110","A320#4 Briefing/Debriefing Room",33,25],["EM111","Flight Training",22,34],
      ["NM112","B787 Briefing/Debriefing Room",33,34],["NN127","B747-400 Briefing/Debriefing Room",22,42],["NM126","FLYNAS Office",33,42],["M131","Simulators Computer Room",27,50],
      ["NM133","IT Helpdesk",42,48],["NM132","flyadeal Office",42,57],["NM130","IT Consultant",29,56],["M125","Management Representative",50,31],
      ["EM115","Simulator Maintenance Supervisors Office",50,25],["EM116","A330/340 Briefing Room",68,28],["EM117","A330/340 Briefing Room",78,28],["EM118","Oral Examination Room #2",68,38],["EM119","B777-300 Debriefing Room",78,38],
      ["NM120","B777-200/300 Debriefing Room",68,44],["NM121","B777-200 Debriefing Room",78,44],["M126","Simulator Room",73,53],["M29-A","Oral Examination Room #3,#4",73,62],["M129","Crew Lounge",73,62],
      ["M115","Simulators Computer Room",73,76],["M144A","Simulators Computer Room",27,73],["M144B","Simulators Computer Room",27,83],
      ["M145","Director, Maintenance and Support Services",18,88],["M146","Manager, Technical Services",18,96],["M148","Office",34,96],["M149","Section Manager, Maintenance Simulator",43,96],
      ["M150","Material Management Office",35,88],["M106","TSV Meeting Room",50,88],["M107","TSV Class Room",50,96],["M110","CRM Training Workshop",61,87],["M108","Room",43,96],["M109","Room",43,96],
      ["GATE-A320-1","A320-1 Simulator Gate · Left 1",13.5,17],["GATE-B747","B747 Simulator Gate · Left 2",13.5,34],["GATE-A320-5","A320-5 Simulator Gate · Left 3",13.5,50],["GATE-A320-4","A320-4 Simulator Gate · Left 4",13.5,67],["GATE-A320-3","A320-3 Simulator Gate · Left 5",13.5,83],
      ["GATE-A320-2","A320-2 Simulator Gate · Right 1",87.5,17],["GATE-A330","A330 Simulator Gate · Right 2",87.5,34],["GATE-A330-340","A330/340 Simulator Gate · Right 3",87.5,50],["GATE-B77-300","B777-300 Simulator Gate · Right 4",87.5,67],["GATE-B77-200","B777-200 Simulator Gate · Right 5",87.5,83]
    ]
  },
  "2": {
    label: "Floor 2", you: [52,91],
    exits: [[51,10],[30,60],[71,60],[52,63]],
    rooms: [
      ["EM219","A330 FTD",31,9],["EM220","A320 FTD",42,9],["EM205","FMST B777",55,9],["EM202","English Language Testing Center",68,9],["EM207","Abbas Ibn Fernas",86,10],
      ["EM218","A320/A330 Flat Panel Trainer (FPT#2)",31,20],["EM217","A320/A330 Flat Panel Trainer (FPT#1)",43,20],["EM214","Classroom",54,20],["EM215A","Airbus Briefing Room",67,20],
      ["EM209","Airbus Briefing Room",77,20],["EM210","Airbus Briefing Room",77,29],["EM211","Airbus Briefing Room",77,38],["EM212","Section Manager, Ground Trainings",77,47],
      ["M224","FTD/IPT",88,31],["M226","Classroom-M3",60,39],["M227","Classroom-M4",48,39],["M230","B787-9 FTD/IPT",32,39],["M229","A320neo Enhanced Flat Panel Trainer (EFPT#2)",44,39],
["M232","B777 Briefing Room",39,52],["M233","B777 Briefing Room",47,52],["M234","B787 Briefing Room",55,52],["M218","Section Manager, Ground Training",58,52],
      ["M219","B777-300 FTD/IPT",65,52],["M220","B777-300 FTD/IPT",74,52],["M221","ALSIM Briefing Room",84,52],["M222","ALSIM Briefing Room",91,52],["M220A","Section Manager, Ground Trainings",96,52],
      ["M235","Classroom-M5",32,60],["M217","Section Manager, Ground Training",52,60],["M216","Classroom-M2",62,60],["M215","Classroom-M1",80,60],["M208","FIT. Crew Ground Training",72,76],["M242","Flight Deck Training C.B.T",52,91]
    ]
  },
  "3": {
    label: "Floor 3", you: [50,91],
    exits: [[29,52],[50,49],[68,52]],
    rooms: [
      ["RM160","F6 Classroom",26,9],["RM159","F5 Classroom",38,9],["RM157","F4 Classroom",50,9],["RM156","F3 Classroom",61,9],["RM155","F2 Classroom",72,9],["RM154","F1 Classroom",83,9],["RM153","Manager, Flight Training",94,10],
      ["RM161","FLT. Safety TRNG. CBT",9,34],["RM162","SIM. FLT. Instructors",24,34],["RM163","Crew Lounge",36,34],["RM126","F8 Classroom",68,36],["RM127","F7 Classroom",82,45],
      ["RM170","Audit & Quality Assurance Department",8,57],["RM176-B","Director, Technical Training",8,72],["RM177","Section Manager, Technical Assessment",7,89],["177","Manager Safety Training",16,89],["RM178","Manager, Business Administrations Training",24,89],
      ["RM179","Manager Leadership Training",32,89],["RM180","Manager, Sales and Marketing",40,89],["RM181","Office",47,89],["RM185","Manager CEO Office",55,89],["RM116","Chief Executive Officer",63,89],["RM117-A","Support Office CEO",70,89],
      ["RM119","Director, Marketing N Ground Operations Training",76,89],["RM120","Manager, Flight Safety Training",82,89],["RM122","Project Manager, for Special Project",89,89],["RM124","Manager, Finance N Procurement",94,89],["RM131","Manager Human Resources N Administration",98,89],["RM133","Manager Audit N Quality Assurance",99,79],
      ["RM129","Main Conference Room",74,65],["RM121","Conference Room #2",61,76],["RM115","Filing Room",54,76],["RM113","Administration Support",42,76],["RM174","FST Instructors (Females)",34,65],
      ["RM148","Chief Specialist, Payroll",95,34],["RM149","Airbus Section Manager",95,43],["RM147","Virtual Class #8",95,52],["RM145","Special Project N Transaction Office",95,61],["RM146","Section Manager, Flight Safety Training Development",95,68],["RM144","Section Manager, Flight Safety Training",95,75],
      ["RM142","Specialist, Training Development",95,82],["RM140","Manager, Skills Development Training",95,88],["RM143","Virtual Class #7",85,58],["RM141","Virtual Class #6",85,64],["RM139","Virtual Class #5",85,70],["RM137","Virtual Class #4",85,76],["RM138","Manager, Training Development",91,82],
      ["RM136","Manager, Marketing N Sales Training",91,76],["RM134","Director Flight N Operations Training",99,71],["RM135","DFO Office Secretary",92,72],["RM132","Training Dev. Technical Files",84,82],["RM128","Prayer Room",66,65],["RM108","Room",52,30]
    ]
  }
};
function currentFloorData(){
  if(typeof campusMaps !== "undefined" && campusMaps[appState.currentBuilding]){
    const f=campusMaps[appState.currentBuilding].floors[appState.currentFloor];
    if(f) return {label:f.label,you:f.you || [50,50],exits:f.exits||[],rooms:[]};
  }
  return floorData[appState.currentFloor] || floorData["1"];
}
function allCampusRooms(){
  const out=[];
  for(const [buildingId,building] of Object.entries(campusMaps || {})){
    for(const [floorId,floor] of Object.entries(building.floors || {})){
      for(const r of (floor.rooms || [])) out.push({buildingId,floorId,building,floor,r});
    }
  }
  return out;
}
function findRoom(room, preferredBuilding=null, preferredFloor=null){
  const raw=String(room||"").trim();
  const q=raw.toLowerCase();
  // Emergency-exit destinations use the real exit coordinates from the selected floor plan.
  const exitMatch=raw.match(/^EXIT:([^:]+):([^:]+):(\d+)$/i);
  if(exitMatch){
    const [,buildingId,floorId,indexText]=exitMatch;
    const floor=campusMaps?.[buildingId]?.floors?.[floorId];
    const pos=floor?.exits?.[Number(indexText)-1];
    if(pos)return {buildingId,floor:floorId,room:[raw,`Emergency Exit ${indexText}`,pos[0],pos[1]]};
  }
  // When a Nearby Place is clicked, resolve it only inside its own building and floor.
  // This prevents duplicate labels such as "Cafeteria" from jumping to another building.
  if(preferredBuilding && preferredFloor){
    if(preferredBuilding==="b1" && preferredFloor!=="g"){
      const local=floorData[preferredFloor]?.rooms?.find(r=>String(r[0]).toLowerCase()===q || `${r[0]} ${r[1]}`.toLowerCase()===q);
      if(local)return {buildingId:"b1",floor:preferredFloor,room:local};
    }
    const floor=campusMaps?.[preferredBuilding]?.floors?.[preferredFloor];
    const local=floor?.rooms?.find(r=>String(r[0]).toLowerCase()===q || `${r[0]} ${r[1]}`.toLowerCase()===q);
    if(local)return {buildingId:preferredBuilding,floor:preferredFloor,room:local};
  }
  // Building 1 keeps the original detailed room index for compatibility.
  for(const [floor,data] of Object.entries(floorData)){
    const found=data.rooms.find(r=>String(r[0]).toLowerCase()===q || `${r[0]} ${r[1]}`.toLowerCase()===q);
    if(found)return {buildingId:"b1",floor,room:found};
  }
  for(const item of allCampusRooms()){
    const [code,name]=item.r;
    if(String(code).toLowerCase()===q || `${code} ${name}`.toLowerCase()===q)
      return {buildingId:item.buildingId,floor:item.floorId,room:item.r};
  }
  return null;
}
function normalizeSearchText(value){
  return String(value||"").toLowerCase().trim()
    .replace(/[٠-٩]/g, d => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه")
    .replace(/\s+/g," ");
}
function searchCampus(query){
  const raw=String(query||"").trim();
  const q=normalizeSearchText(raw);
  const results=[];
  const buildingAliases={
    b1:["building 1","building one","مبنى 1","مبنى واحد","مبنى الاول","مبنى الاول"],
    b2:["building 2","building two","مبنى 2","مبنى اثنين","مبنى الثاني"],
    b3:["building 3","building three","مبنى 3","مبنى ثلاثة","مبنى ثلاثه","مبنى الثالث"]
  };
  for(const [buildingId,building] of Object.entries(campusMaps || {})){
    const bText=normalizeSearchText(building.label);
    const aliases=(buildingAliases[buildingId]||[]).map(normalizeSearchText);
    const buildingMatch=!q || bText.includes(q) || aliases.some(a=>a.includes(q) || q.includes(a)) || q===buildingId;
    if(buildingMatch){
      results.push({type:"building",buildingId,building});
    }
    for(const [floorId,floor] of Object.entries(building.floors || {})){
      const fText=normalizeSearchText(floor.label);
      const floorAliases=[`floor ${floorId}`, `الدور ${floorId}`, `الدور ${floor.label.replace(/floor /i,"")}`].map(normalizeSearchText);
      if(q && (fText.includes(q) || `${normalizeSearchText(building.label)} ${fText}`.includes(q) || floorAliases.some(a=>a.includes(q) || q.includes(a))))
        results.push({type:"floor",buildingId,floorId,building,floor});
      for(const r of (floor.rooms || [])){
        if(!q || normalizeSearchText(`${r[0]} ${r[1]}`).includes(q))
          results.push({type:"room",buildingId,floorId,building,floor,r});
      }
    }
  }
  // Original Building 1 room index (includes the detailed names/coordinates).
  for(const [floorId,data] of Object.entries(floorData)){
    for(const r of data.rooms){
      if(!q || `${r[0]} ${r[1]}`.toLowerCase().includes(q))
        results.push({type:"room",buildingId:"b1",floorId,building:campusMaps.b1,floor:campusMaps.b1.floors[floorId],r});
    }
  }
  const seen=new Set();
  return results.filter(x=>{const key=`${x.type}|${x.buildingId}|${x.floorId||""}|${x.r?.[0]||""}`;if(seen.has(key))return false;seen.add(key);return true;}).slice(0,30);
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function showView(id) {
  $$(".view").forEach(v => v.classList.remove("active"));
  $("#" + id).classList.add("active");
  window.scrollTo(0,0);
  $("#floatingChatBtn").style.display = id === "appView" ? "flex" : "none";
}

function selectRole(role) {
  if (!roleConfigs[role]) {
    showToast("This user category is not available.");
    return;
  }

  appState.role = role;
  sessionStorage.setItem("aeromapPendingRole", role);

  const loggedInEmail = currentEmail();
  if (!loggedInEmail) {
    switchAuth("register");
    showView("authView");
    authMessage(
      "registerPane",
      `You selected ${roleConfigs[role].label}. Create an account to continue.`,
      true
    );
    return;
  }

  prepareRoleProfile(role);
}

function prepareRoleProfile(role) {
  appState.role = role;
  const config = roleConfigs[role];
  $("#profileRoleTitle").textContent = config.label;
  $("#profileRoleDescription").textContent = config.description;
  $("#benefitList").innerHTML = config.benefits.map((b,i) => `<div><span>${["✦","✓","◎","➤"][i]}</span>${b}</div>`).join("");
  renderProfileFields(config.fields);
  const activeEmail = currentEmail();
  if (activeEmail) {
    const account = accounts()[activeEmail];
    setTimeout(() => {
      const nameField = $("#fullName");
      const emailField = $("#email") || $("#workEmail");
      if (nameField && !nameField.value) nameField.value = account?.fullName || "";
      if (emailField && !emailField.value) emailField.value = account?.email || "";
      updateProfileProgress();
    }, 0);
  }
  showView("profileView");
}

function renderProfileFields(fields) {
  $("#dynamicFields").innerHTML = fields.map(([name,label,type,placeholder,required]) => {
    const full = ["purpose"].includes(name) ? " full" : "";
    let control = "";
    if (type === "select") {
      control = `<select id="${name}" name="${name}" ${required ? "required":""}>
        <option value="">Choose ${label.toLowerCase()}</option>
        ${placeholder.map(v => `<option value="${v}">${v}</option>`).join("")}
      </select>`;
    } else {
      control = `<input id="${name}" name="${name}" type="${type}" placeholder="${placeholder}" ${required ? "required":""} />`;
    }
    return `<div class="field${full}"><label for="${name}">${label}${required ? " *":""}</label>${control}</div>`;
  }).join("");

  const fieldsEls = $$("#dynamicFields input, #dynamicFields select");
  fieldsEls.forEach(el => el.addEventListener("input", updateProfileProgress));
  updateProfileProgress();
}

function updateProfileProgress() {
  const fields = $$("#dynamicFields input, #dynamicFields select");
  const filled = fields.filter(f => String(f.value).trim()).length;
  const percent = Math.max(25, Math.round((filled / Math.max(fields.length,1)) * 100));
  $("#profileProgress").textContent = percent + "%";
  $("#profileProgressBar").style.width = percent + "%";
}

function createDemoProfile(role) {
  const common = {fullName:"Joud Aljohani", phone:"055 123 4567"};
  if (role === "coop") return {...common,email:"joud@uj.edu.sa",university:"University of Jeddah",major:"Computer Science",universityId:"UJ-2026-1842",trainingDepartment:"AI & Digital Transformation",supervisor:"Adel Alharbi",startDate:"2026-06-28",endDate:"2026-08-20"};
  if (role === "tamheer") return {...common,email:"joud@email.com",nationalId:"10••••••42",programId:"TAM-2026-392",qualification:"Bachelor's Degree",specialization:"Computer Science",trainingDepartment:"Information Technology",mentor:"Sara Alqahtani",startDate:"2026-06-01"};
  if (role === "employee") return {...common,workEmail:"j.aljohani@academy.sa",employeeId:"EMP-2841",jobTitle:"Digital Solutions Specialist",department:"Information Technology",officeRoom:"Room 37",extension:"214",manager:"Fahad Almutairi"};
  return {...common,email:"joud@email.com",idType:"National ID",idNumber:"10••••••42",hostName:"Adel Alharbi",purpose:"Meeting",visitDate:"2026-07-27",visitTime:"11:30",destinationRoom:"Room 35"};
}

function enterApp(profile) {
  appState.profile = profile;
  localStorage.setItem("aeromapRole", appState.role);
  localStorage.setItem("aeromapProfile", JSON.stringify(profile));
  renderApp();
  showView("appView");
}

function initials(name="User") {
  return name.split(/\s+/).slice(0,2).map(x => x[0]).join("").toUpperCase();
}

function renderApp() {
  const config = roleConfigs[appState.role];
  const name = appState.profile.fullName || "AeroMap User";
  const first = name.split(" ")[0];
  const init = initials(name);
  $("#sidebarUserName").textContent = name;
  $("#sidebarUserRole").textContent = config.label;
  $("#avatarInitials").textContent = init;
  $("#welcomeUser").textContent = `Good morning, ${first}`;
  $("#roleSummary").textContent = config.description;
  $("#passRole").textContent = config.short;
  $("#passName").textContent = name;
  $("#passInitials").textContent = init;
  $("#passId").textContent = "ID: " + getUserId();
  $("#passDate").textContent = new Date().toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"});
  $("#chatContext").textContent = `Personalized for ${config.label}: ${name}`;

  renderStats(config);
  renderQuick(config);
  renderSchedule(config);
  renderJourney(config);
  renderAppointments();
  renderTasks(config);
  renderProfileDisplay();
  renderQRCode();
  setupChat();
  goToPage("dashboard");
}

function getUserId() {
  const p = appState.profile;
  return p.employeeId || p.universityId || p.programId || p.idNumber || `${roleConfigs[appState.role].short}-2026-001`;
}

function renderStats(config) {
  $("#statsGrid").innerHTML = config.stats.map(([icon,label,value]) => `
    <div class="stat-card"><span class="stat-icon">${icon}</span><div><small>${label}</small><b>${value}</b></div></div>
  `).join("");
}

function renderQuick(config) {
  $("#quickGrid").innerHTML = config.quick.map(([icon,title,sub,target]) => `
    <button class="quick-action" type="button" data-quick="${target}">
      <span>${icon}</span><div><b>${title}</b><small>${sub}</small></div>
    </button>
  `).join("");
  $$("[data-quick]").forEach(btn => btn.addEventListener("click", () => btn.dataset.quick === "chat" ? openChat() : goToPage(btn.dataset.quick)));
}

function renderSchedule(config) {
  $("#scheduleList").innerHTML = config.schedule.map(([time,title,location]) => `
    <div class="schedule-item"><div class="schedule-time">${time}</div><div><b>${title}</b><small>📍 ${location}</small></div></div>
  `).join("");
}

function renderJourney(config) {
  $("#journeyTitle").textContent = config.journeyTitle;
  $("#journeyContent").innerHTML = `
    <div class="journey-wrap">
      <div class="progress-ring" style="--progress:${config.progress}%"><div><b>${config.progress}%</b><small>overall progress</small></div></div>
      <div class="milestones">
        ${config.milestones.map(([icon,title,sub,status]) => `<div class="milestone"><span>${icon}</span><div><b>${title}</b><small>${sub}</small></div><i>${status}</i></div>`).join("")}
      </div>
    </div>`;
}

function renderAppointments() {
  const config = roleConfigs[appState.role];
  const items = config.schedule.concat([
    ["Tomorrow","AeroMap support session","Room 42"],
    ["Next week","Progress checkpoint","Room 40"],
    ["Upcoming","Academy orientation","Main Hall"]
  ]);
  $("#appointmentsGrid").innerHTML = items.map(([time,title,place],i) => `
    <article class="appointment-card">
      <div class="appointment-date"><span>${["▣","✦","◎","✈","✓","☕"][i%6]}</span><small>${time}</small></div>
      <h3>${title}</h3><p>Scheduled for ${place}. You will receive a reminder before the appointment.</p>
      <footer><small>📍 ${place}</small><button type="button" data-map-room="${extractRoom(place)}">Directions</button></footer>
    </article>
  `).join("");
  $$("[data-map-room]").forEach(btn => btn.addEventListener("click", () => {
    const room = btn.dataset.mapRoom;
    goToPage("navigation");
    if (room) chooseRoom(room);
  }));
}

function extractRoom(text) {
  const m = String(text).match(/Room\s+\d+/i);
  return m ? m[0].replace(/room/i,"Room") : "";
}

function renderTasks(config) {
  $("#tasksTitle").textContent = appState.role === "visitor" ? "Visit Checklist" : "My Tasks";
  $("#tasksSubtitle").textContent = appState.role === "visitor" ? "Everything you need for a smooth visit." : "Track your assigned work and milestones.";
  const titles = [["todo","To do"],["doing","In progress"],["done","Completed"]];
  $("#taskBoard").innerHTML = titles.map(([key,title]) => `
    <section class="task-column">
      <div class="task-column-head"><h3>${title}</h3><span>${config.tasks[key].length}</span></div>
      <div class="task-list">
        ${config.tasks[key].map(([tag,name,desc,date]) => `<article class="task-card"><span class="task-tag">${tag}</span><h4>${name}</h4><p>${desc}</p><footer><span>◷ ${date}</span><span>${key==="done"?"✓":"•••"}</span></footer></article>`).join("")}
      </div>
    </section>
  `).join("");
}

function renderProfileDisplay() {
  const name = appState.profile.fullName || "User";
  const config = roleConfigs[appState.role];
  const labels = Object.fromEntries(config.fields.map(f => [f[0],f[1]]));
  $("#profileDisplay").innerHTML = `
    <section class="profile-id-card"><div class="avatar">${initials(name)}</div><h2>${name}</h2><p>${config.label}</p><div class="secure-chip">● Verified AeroMap profile</div></section>
    <section class="profile-data-card"><div class="card-heading"><div><p class="eyebrow">PROFILE DATA</p><h3>Personal information</h3></div></div>
      <div class="profile-data-grid">
        ${Object.entries(appState.profile).filter(([,v]) => v).map(([k,v]) => `<div class="profile-data-item"><small>${labels[k] || k.replace(/([A-Z])/g," $1")}</small><b>${v}</b></div>`).join("")}
      </div>
    </section>`;
}

function renderQRCode() {
  const qr = $("#qrPattern");
  qr.innerHTML = "";
  const seed = getUserId().split("").reduce((a,c)=>a+c.charCodeAt(0),0);
  for(let i=0;i<225;i++){
    const cell=document.createElement("i");
    const r=Math.floor(i/15), c=i%15;
    const finder=(r<5&&c<5)||(r<5&&c>9)||(r>9&&c<5);
    const on = finder ? (r===0||c===0||r===4||c===4||((r===2||r===12)&&(c===2||c===12))) : ((i*17+seed*7+i%9)%11<5);
    if(!on) cell.style.background="transparent";
    qr.appendChild(cell);
  }
}

function goToPage(page) {
  appState.currentPage = page;
  $$(".app-page").forEach(p => p.classList.remove("active"));
  $("#" + page + "Page").classList.add("active");
  $$(".nav-item").forEach(n => n.classList.toggle("active", n.dataset.page === page));
  const titles={dashboard:"Dashboard",navigation:"Indoor Navigation",appointments:"Appointments",security:"Security & Access",tasks:"My Tasks",profile:"My Profile"};
  $("#pageTitle").textContent=titles[page];
  $("#sidebar").classList.remove("open");
  window.scrollTo(0,0);
}

let routeAnimationId=null;
function animateYouAlongRoute(route){
  cancelAnimationFrame(routeAnimationId);
  if(!route || route.length<2) return;
  const marker=$("#youMarker");
  const span=marker.querySelector("span");
  const start=performance.now();
  const duration=Math.min(9000,Math.max(3500,route.length*38));
  function frame(now){
    const t=Math.min(1,(now-start)/duration);
    const pos=t*(route.length-1);
    const i=Math.min(route.length-2,Math.floor(pos));
    const local=pos-i;
    const a=route[i], b=route[i+1];
    const x=a[0]+(b[0]-a[0])*local, y=a[1]+(b[1]-a[1])*local;
    marker.style.left=x+"%"; marker.style.top=y+"%";
    const dot=$("#routeDot");
    if(dot){ dot.setAttribute("cx",x); dot.setAttribute("cy",y); }
    const angle=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI+90;
    span.style.transform=`rotate(${angle}deg)`;
    if(t<1) routeAnimationId=requestAnimationFrame(frame);
  }
  routeAnimationId=requestAnimationFrame(frame);
}

let planeMoveAnimationId=null;
function animatePlaneTo(targetX,targetY){
  const marker=$("#youMarker");
  if(!marker) return;
  cancelAnimationFrame(planeMoveAnimationId);
  const startX=Number.parseFloat(marker.style.left) || Number(currentFloorData().you?.[0] ?? 50);
  const startY=Number.parseFloat(marker.style.top) || Number(currentFloorData().you?.[1] ?? 50);
  const endX=Number(targetX), endY=Number(targetY);
  const plane=marker.querySelector("span");
  if(plane){
    const angle=Math.atan2(endY-startY,endX-startX)*180/Math.PI+90;
    plane.style.transform=`rotate(${angle}deg)`;
  }
  const started=performance.now();
  const duration=1350;
  function step(now){
    const raw=Math.min(1,(now-started)/duration);
    const t=raw<.5 ? 4*raw*raw*raw : 1-Math.pow(-2*raw+2,3)/2;
    const x=startX+(endX-startX)*t;
    const y=startY+(endY-startY)*t;
    marker.style.left=`${x}%`;
    marker.style.top=`${y}%`;
    if(raw<1) planeMoveAnimationId=requestAnimationFrame(step);
    else if(plane) plane.style.transform="rotate(0deg)";
  }
  planeMoveAnimationId=requestAnimationFrame(step);
}

function alignMapOverlays(){
  // One coordinate system only: all overlays are children of mapStage and use
  // the floor image's 0..100% coordinates. No viewport-pixel conversion.
  const stage=$("#mapStage"), you=$("#youMarker"), svg=$("#routeOverlay"), exits=$("#emergencyExitLayer");
  if(!stage)return;
  if(svg){ svg.style.left="0"; svg.style.top="0"; svg.style.width="100%"; svg.style.height="100%"; }
  if(exits){ exits.style.left="0"; exits.style.top="0"; exits.style.width="100%"; exits.style.height="100%"; }
  const data=currentFloorData();
  if(you){ you.style.left=`${Number(data.you[0])}%`; you.style.top=`${Number(data.you[1])}%`; }
}


async function chooseRoom(room, preferredBuilding=null, preferredFloor=null){
  const found=findRoom(room, preferredBuilding, preferredFloor);
  if(!found)return showToast("Room not found on the floor plans.");
  const [code,name,x,y]=found.room;
  if(window.openFloor && found.buildingId) window.openFloor(found.buildingId, found.floor);
  else if(appState.currentFloor!==found.floor && window.setFloor)window.setFloor(found.floor,false);
  appState.selectedRoom=code;
  $("#roomSearch").value=`${code} · ${name}`;
  $("#roomSuggestions").classList.remove("show");
  $("#routeDestination").textContent=`${code} · ${name}`;
  // Pin-only navigation: keep the selected destination marker, but do not
  // calculate, draw, or animate a route line.
  await waitForFloorImage();
  alignMapOverlays();
  // Pin-only navigation: move the airplane itself to the selected room.
  // The route line stays disabled; the destination is represented by the plane.
  const planeMarker=$("#youMarker");
  if(planeMarker){
    animatePlaneTo(x,y);
    const label=planeMarker.querySelector("b");
    if(label) label.textContent=`Destination · ${code}`;
  }
  ["routeUnderlay","routeLine","routeDot"].forEach(id=>{
    const el=$("#"+id); if(el){el.setAttribute("points","");el.style.opacity="0";el.style.visibility="hidden";}
  });
  const arrows=$("#routeArrows"); if(arrows) arrows.innerHTML="";
  cancelAnimationFrame(routeAnimationId);
  $("#startRouteBtn").disabled=true;
  $("#mapStatus").textContent=`${currentFloorData().label} · Airplane pin moved to ${code}`;

  showToast(`Pin moved to ${code}`);
}
function waitForFloorImage(){
  const img=document.querySelector("#floorMapImage");
  if(!img) return Promise.resolve();
  if(img.complete && img.naturalWidth) return Promise.resolve();
  return new Promise(resolve=>{
    const done=()=>{img.removeEventListener("load",done);img.removeEventListener("error",done);resolve();};
    img.addEventListener("load",done,{once:true});
    img.addEventListener("error",done,{once:true});
  });
}

// Manual corridor networks: each floor is traced from the evacuation-plan
// corridor centerlines. The visitor route is constrained to these walkable
// segments, then makes only the final short approach into the destination room.
const manualCorridors = {
  b1:{
    "g":[
      [[39,4],[39,96]],[[60,4],[60,96]],[[39,48],[60,48]],[[39,68],[60,68]],[[39,88],[60,88]],
      [[29,36],[29,82]],[[29,52],[39,52]],[[71,35],[71,83]],[[60,52],[71,52]],[[39,24],[60,24]],[[39,80],[60,80]]
    ],
    "1":[
      [[20,8],[80,8]],[[20,8],[20,96]],[[80,8],[80,96]],
      [[20,68],[80,68]],[[40,24],[40,68]],[[55,24],[55,68]],
      [[40,88],[80,88]],[[20,96],[55,96]],[[55,68],[55,96]],
      [[40,8],[40,24]],[[55,8],[55,24]]
    ],
    "2":[
      [[25,8],[75,8]],[[25,8],[25,92]],[[75,8],[75,92]],
      [[25,45],[75,45]],[[40,45],[40,78]],[[60,45],[60,78]],
      [[40,78],[60,78]],[[25,78],[40,78]],[[60,78],[75,78]],
      [[45,8],[45,45]],[[55,8],[55,45]]
    ],
    "3":[
      [[20,12],[85,12]],[[20,12],[20,88]],[[85,12],[85,88]],
      [[20,48],[85,48]],[[48,12],[48,88]],[[70,12],[70,48]],
      [[20,70],[48,70]],[[48,70],[85,70]],[[48,70],[48,88]]
    ],
    "4":[
      // Building 1 Floor 4: centerlines follow the highlighted yellow corridor
      // and red-marked circulation around the elevator lobby; roof-deck areas
      // remain non-walkable and are deliberately excluded.
      [[36,52],[36,61],[64,61],[64,52]],
      [[50,70],[50,61]],
      [[36,52],[36,48]],[[64,52],[64,48]]
    ]
  },
  b2:{
    "g":[
      // Ground-floor centerlines traced from the user's red markup.
      [[29,99],[73,99]], [[73,99],[73,52]],
      [[9,82],[9,60]], [[9,60],[10,48]], [[10,48],[10,33]],
      [[10,33],[15,29]], [[15,29],[27,29]],
      [[9,60],[21,61]], [[21,61],[21,69]], [[21,69],[29,69]],
      [[29,69],[29,99]],
      [[29,52],[29,69]], [[29,52],[34,52]], [[34,52],[34,63]],
      [[34,63],[34,88]], [[34,88],[39,99]],
      [[15,29],[15,13]], [[15,13],[15,9]],
      [[15,29],[15,39]], [[15,39],[18,43]],
      [[73,52],[75,48]], [[75,48],[75,43]], [[75,43],[75,25]],
      [[73,52],[69,52]], [[69,52],[69,69]], [[69,69],[58,69]]
    ],
    "1":[
      [[12,20],[12,70]],[[12,70],[35,70]],[[35,20],[35,70]],
      [[12,35],[35,35]],[[35,35],[90,35]],[[90,20],[90,65]],
      [[35,20],[90,20]],[[35,65],[90,65]]
    ]
  },
  b3:{
    "g":[
      [[39,8],[82,8]],[[39,8],[39,33]],[[82,8],[82,33]],
      [[39,33],[82,33]],[[18,33],[82,33]],[[18,33],[18,63]],
      [[18,63],[82,63]],[[82,33],[82,63]],[[39,33],[39,86]],
      [[39,86],[82,86]],[[82,63],[82,86]],[[18,63],[31,72]],[[31,72],[39,86]]
    ],
    "1":[],
    "2":[
      [[33,8],[93,8]],[[33,8],[33,63]],[[93,8],[93,78]],
      [[33,35],[93,35]],[[33,63],[93,63]],[[45,35],[45,78]],
      [[45,78],[93,78]],[[9,58],[33,58]],[[9,58],[33,35]]
    ],
    "3":[
      [[34,8],[92,8]],[[34,8],[34,65]],[[92,8],[92,65]],
      [[34,35],[92,35]],[[34,65],[92,65]],[[48,35],[48,88]],
      [[48,88],[92,88]],[[9,61],[34,61]],[[9,61],[34,35]],
      [[65,35],[65,65]],[[80,65],[80,88]]
    ],
    "4":[
      [[23,8],[83,8]],[[23,8],[23,67]],[[83,8],[83,67]],
      [[23,67],[83,67]],[[42,8],[42,67]],[[83,67],[83,94]],
      [[42,67],[42,94]],[[23,67],[42,67]],[[42,94],[23,94]],
      [[9,56],[23,67]],[[42,67],[68,67]],[[68,67],[68,94]]
    ],
    "5":[
      // Corridor spine beside food-presentation rooms and outer access aisle.
      [[32,8],[32,94]],[[32,8],[88,8]],[[88,8],[88,94]],
      [[32,94],[88,94]],[[9,58],[32,58]],[[32,42],[32,68]],
      [[50,8],[50,94]]
    ],
    "6":[
      // Corridor network around cafeteria/lounge and left-side rooms; avoid
      // shortcuts through the large open-to-below area.
      [[32,8],[88,8]],[[32,8],[32,78]],[[88,8],[88,82]],
      [[32,35],[55,35]],[[55,35],[88,35]],[[32,78],[88,78]],
      [[55,8],[55,35]],[[55,78],[55,94]],[[32,94],[88,94]],
      [[9,55],[32,55]]
    ]
  }
};

function projectPointToSegment(px,py,ax,ay,bx,by){
  const dx=bx-ax,dy=by-ay,den=dx*dx+dy*dy||1;
  const t=Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/den));
  return [ax+t*dx,ay+t*dy,t];
}

function manualRoute(startPct,endPct){
  const building=manualCorridors[appState.currentBuilding];
  const segments=building?.[appState.currentFloor];
  if(!segments?.length) return [];
  const pts=[]; const edges=[]; const keyMap=new Map();
  const addNode=(x,y)=>{const k=`${x.toFixed(2)},${y.toFixed(2)}`;if(!keyMap.has(k)){keyMap.set(k,pts.length);pts.push([x,y]);}return keyMap.get(k)};
  const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  // Sample each centerline so turns and long corridors remain explicit.
  for(const seg of segments){
    let prev=null;
    for(let j=0;j<seg.length-1;j++){
      const a=seg[j],b=seg[j+1]; const d=dist(a,b); const n=Math.max(1,Math.ceil(d/1.2));
      for(let k=0;k<=n;k++){
        const t=k/n,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t;
        const ni=addNode(x,y); if(prev!==null) edges.push([prev,ni,d/n]); prev=ni;
      }
    }
  }
  // Connect corridor centerlines where they cross or meet at a junction.
  // Sampling means two crossing lines may not share an identical coordinate,
  // so inspect neighboring 1%-grid cells and join points within 0.9 map units.
  const grid=new Map(), linked=new Set(), cell=1.0, joinRadius=0.9;
  pts.forEach((p,i)=>{
    const gx=Math.floor(p[0]/cell),gy=Math.floor(p[1]/cell),k=gx+','+gy;
    if(!grid.has(k))grid.set(k,[]);grid.get(k).push(i);
  });
  pts.forEach((p,i)=>{
    const gx=Math.floor(p[0]/cell),gy=Math.floor(p[1]/cell);
    for(let ox=-1;ox<=1;ox++)for(let oy=-1;oy<=1;oy++){
      for(const j of (grid.get((gx+ox)+','+(gy+oy))||[])){
        if(j<=i)continue;
        const d=dist(p,pts[j]); if(d>0.01 && d<=joinRadius){
          const key=i+','+j;if(!linked.has(key)){linked.add(key);edges.push([i,j,d]);}
        }
      }
    }
  });
  const adj=Array.from({length:pts.length},()=>[]); for(const [a,b,w] of edges){adj[a].push([b,w]);adj[b].push([a,w]);}
  function attach(p){
    let idx=-1,bd=Infinity;
    for(let i=0;i<pts.length;i++){const d=dist(p,pts[i]);if(d<bd){bd=d;idx=i;}}
    return idx>=0?idx:null;
  }
  const s=attach(startPct),g=attach(endPct); if(s===null||g===null)return [];
  const N=pts.length,dd=new Array(N).fill(Infinity),prev=new Int32Array(N);prev.fill(-1);dd[s]=0;
  const heap=[[0,s]]; const pop=()=>{heap.sort((a,b)=>a[0]-b[0]);return heap.shift()};
  while(heap.length){const [du,u]=pop();if(du!==dd[u])continue;if(u===g)break;for(const [v,w] of adj[u]){const nd=du+w;if(nd<dd[v]){dd[v]=nd;prev[v]=u;heap.push([nd,v]);}}}
  if(!isFinite(dd[g]))return [];
  const path=[];for(let u=g;u!==-1;u=prev[u]){path.push(pts[u]);if(u===s)break}path.reverse();
  // If both endpoints snap to the same corridor node, keep a short corridor
  // segment visible instead of returning a one-point route.
  if(path.length===1 && adj[s]?.length){
    const neighbor=adj[s].slice().sort((a,b)=>dist(pts[a[0]],endPct)-dist(pts[b[0]],endPct))[0][0];
    path.push(pts[neighbor]);path.reverse();
  }
  // Keep the navigation polyline on the corridor. The room itself is shown
  // by the destination marker, not by drawing a line through the room.
  const out=[];for(const p of path){const last=out[out.length-1];if(!last||dist(last,p)>0.35)out.push(p)}
  return out;
}

function sameRoutePoint(a,b){
  return !!a && !!b && Math.hypot(a[0]-b[0],a[1]-b[1]) < 0.12;
}

function appendRoutePoint(out,p){
  if(!p || !Number.isFinite(Number(p[0])) || !Number.isFinite(Number(p[1]))) return;
  const point=[Math.max(0,Math.min(100,Number(p[0])),),Math.max(0,Math.min(100,Number(p[1])))];
  if(!out.length || !sameRoutePoint(out[out.length-1],point)) out.push(point);
}

function connectRouteToExactEndpoints(route,startPct,endPct){
  if(!Array.isArray(route) || route.length<2) return [];
  const out=[];
  const first=route[0], second=route[1];
  const last=route[route.length-1], beforeLast=route[route.length-2];
  appendRoutePoint(out,startPct);
  // Connect to the nearest walkable corridor with one tidy right-angle elbow,
  // aligned with the corridor's initial direction instead of leaving a gap.
  if(Math.abs(second[0]-first[0]) <= Math.abs(second[1]-first[1]))
    appendRoutePoint(out,[first[0],startPct[1]]);
  else
    appendRoutePoint(out,[startPct[0],first[1]]);
  for(const p of route) appendRoutePoint(out,p);
  // Finish with a short orthogonal approach to the room pin. This makes the
  // blue line visibly reach the selected destination while keeping the main
  // section of the route on the corridor network.
  if(Math.abs(last[0]-beforeLast[0]) <= Math.abs(last[1]-beforeLast[1]))
    appendRoutePoint(out,[last[0],endPct[1]]);
  else
    appendRoutePoint(out,[endPct[0],last[1]]);
  appendRoutePoint(out,endPct);
  return out;
}

async function buildYellowRoute(startPct,endPct){
  // Building 2 Floor 2 has no user-drawn red corridor route in the supplied
  // floor-plan. Keep the destination pin, but do not infer a path from the
  // yellow-filled room area.
  if(appState.currentBuilding === "b2" && appState.currentFloor === "2") return [];

  // Building 1 Floor 4 uses the explicit centerline traced from the red-marked
  // corridor. Prefer that graph over image color detection to avoid roof-deck
  // areas being interpreted as walkable space.
  if(appState.currentBuilding === "b1" && appState.currentFloor === "4"){
    try {
      const traced = manualRoute(startPct,endPct);
      if(Array.isArray(traced) && traced.length >= 2) return traced;
    } catch(err) { console.warn("Building 1 Floor 4 corridor graph unavailable",err); }
    return [];
  }

  // Restore the original cafeteria routing behaviour for Building 1 ground.
  // The previous release changed raster resolution and could choose a different
  // branch of the highlighted corridor. Do not use a manual shortcut here.
  const isOriginalCafeteria = appState.currentBuilding === "b1"
    && appState.currentFloor === "g"
    && Math.abs(endPct[0]-50)<0.6 && Math.abs(endPct[1]-28)<0.6;
  if(isOriginalCafeteria){
    try { return await yellowImageRoute(startPct,endPct,true); }
    catch(err){ console.warn("Original cafeteria corridor unavailable",err); return []; }
  }

  // Building 2 ground-floor routes follow centerlines traced from the user's
  // red markup. Prefer this connected graph, then use image detection as fallback.
  if(appState.currentBuilding === "b2" && appState.currentFloor === "g"){
    try {
      const traced=manualRoute(startPct,endPct);
      if(Array.isArray(traced) && traced.length>=2) return traced;
    } catch(err){ console.warn("Building 2 ground-floor route graph unavailable",err); }
    try { return await yellowImageRoute(startPct,endPct); }
    catch(err){ console.warn("Building 2 yellow corridor unavailable",err); return []; }
  }
  if(appState.currentBuilding === "b2"){
    try { return await yellowImageRoute(startPct,endPct); }
    catch(err){ console.warn("Building 2 yellow corridor unavailable",err); return []; }
  }

  // Building 3 uses dashed evacuation arrows, not a continuous corridor fill.
  // Prefer its floor-specific traced corridor centerlines to avoid snapping to
  // isolated yellow arrowheads inside rooms.
  if(appState.currentBuilding === "b3"){
    // The revised Building 3 plans use floor-specific marked aisle paths.
    // Trace the visible walkable marking first so the route follows the latest image geometry.
    try {
      const tracedImage=await yellowImageRoute(startPct,endPct);
      if(Array.isArray(tracedImage) && tracedImage.length>=2) return tracedImage;
    } catch(err) { console.warn("Building 3 marked path unavailable.",err); }
    try {
      const traced=manualRoute(startPct,endPct);
      if(Array.isArray(traced) && traced.length>=2) return traced;
    } catch(err) { console.warn("Building 3 corridor graph unavailable.",err); }
  }

  // Prefer connected yellow corridor pixels on maps with continuous highlights.
  // The route ends at the corridor; the room pin is shown separately.
  try {
    const imageRoute=await yellowImageRoute(startPct,endPct);
    if(Array.isArray(imageRoute) && imageRoute.length>=2) return imageRoute;
  } catch (err) {
    console.warn("Yellow-corridor routing unavailable; checking traced corridor graph.", err);
  }

  // Floor-specific traced graph fallback; never connect the route to a room pin.
  try {
    const manual=manualRoute(startPct,endPct);
    if(Array.isArray(manual) && manual.length>=2) return manual;
  } catch (err) {
    console.warn("Traced corridor graph unavailable on this floor.", err);
  }
  return [];
}

async function yellowImageRoute(startPct,endPct,legacyResolution=false){
  const img=document.querySelector('#floorMapImage');
  if(!img || !img.complete || !img.naturalWidth) return [];
  const W=legacyResolution ? 180 : 360, H=Math.max(legacyResolution ? 100 : 200,Math.round(W*img.naturalHeight/img.naturalWidth));
  const canvas=document.createElement('canvas'); canvas.width=W; canvas.height=H;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});
  if(!ctx) return [];
  ctx.drawImage(img,0,0,W,H);
  const data=ctx.getImageData(0,0,W,H).data;
  const walk=new Uint8Array(W*H);
  function isYellow(i){
    const r=data[i],g=data[i+1],b=data[i+2];
    const mx=Math.max(r,g,b), mn=Math.min(r,g,b);
    if(mx<150 || mx-mn<55) return false;
    // Yellow corridor ink: high red+green, clearly lower blue.
    return r>=175 && g>=145 && b<=125 && r>=g-8 && g>b*1.28;
  }
  for(let y=0;y<H;y++) for(let x=0;x<W;x++){
    const i=(y*W+x)*4; if(isYellow(i)) walk[y*W+x]=1;
  }

  // Close tiny anti-aliased gaps without filling large walls.
  for(let pass=0;pass<2;pass++){
    const next=walk.slice();
    for(let y=1;y<H-1;y++) for(let x=1;x<W-1;x++){
      const k=y*W+x; if(walk[k]) continue;
      let n=0; for(let yy=-1;yy<=1;yy++) for(let xx=-1;xx<=1;xx++) if(xx||yy)n+=walk[(y+yy)*W+x+xx];
      if(n>=5) next[k]=1;
    }
    walk.set(next);
  }

  const toGrid=p=>[Math.max(0,Math.min(W-1,Math.round(p[0]/100*(W-1)))),Math.max(0,Math.min(H-1,Math.round(p[1]/100*(H-1))))];
  const S=toGrid(startPct), G=toGrid(endPct);
  function nearestYellow(P, allowDistant=false){
    let best=null,bd=Infinity;
    const radius=allowDistant ? Infinity : Math.min(34, W*0.19);
    for(let y=0;y<H;y++) for(let x=0;x<W;x++) if(walk[y*W+x]){
      const d=Math.hypot(x-P[0],y-P[1]); if(d<bd && d<=radius){bd=d;best=[x,y];}
    }
    return best;
  }
  // Building 2 has several rooms whose pins are far inside the room area,
  // while the highlighted corridor is the only valid walking surface. For
  // this building, snap the start and destination to the yellow corridor even
  // when the room pin is farther away, and route only along that corridor.
  const allowDistantSnap = appState.currentBuilding === "b2";
  const s=nearestYellow(S,allowDistantSnap);
  let g=nearestYellow(G,allowDistantSnap);
  if(!s||!g) return [];

  // If the closest yellow pixels to a room belong to a disconnected yellow
  // mark, choose the closest point in the same connected corridor component
  // as the start. This keeps Building 2's route visible and on yellow pixels
  // instead of hiding it or jumping across rooms to another yellow segment.
  if(allowDistantSnap){
    const seen=new Uint8Array(W*H), queue=new Int32Array(W*H);
    const startIndex=s[1]*W+s[0]; let head=0,tail=0;
    queue[tail++]=startIndex; seen[startIndex]=1;
    const dirs=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]];
    while(head<tail){
      const u=queue[head++],ux=u%W,uy=Math.floor(u/W);
      for(const [dx,dy] of dirs){
        const x=ux+dx,y=uy+dy;
        if(x<0||x>=W||y<0||y>=H)continue;
        const v=y*W+x;if(!walk[v]||seen[v])continue;
        if(dx!==0&&dy!==0&&(!walk[uy*W+x]||!walk[y*W+ux]))continue;
        seen[v]=1;queue[tail++]=v;
      }
    }
    let best=null,bd=Infinity;
    for(let i=0;i<tail;i++){
      const k=queue[i],x=k%W,y=Math.floor(k/W),d=Math.hypot(x-G[0],y-G[1]);
      if(d<bd){bd=d;best=[x,y];}
    }
    if(best)g=best;
  }

  // A* on the yellow pixels. Diagonal movement is allowed but slightly
  // penalized so the path stays visually close to the painted corridor.
  const N=W*H, start=s[1]*W+s[0], goal=g[1]*W+g[0];
  const dist=new Float32Array(N); dist.fill(Infinity);
  const prev=new Int32Array(N); prev.fill(-1);
  const open=[]; dist[start]=0;
  const heuristic=k=>{const x=k%W,y=Math.floor(k/W);return Math.hypot(x-g[0],y-g[1]);};
  const push=(item)=>{open.push(item);let i=open.length-1;while(i>0){const p=(i-1)>>1;if(open[p][0]<=item[0])break;open[i]=open[p];i=p;}open[i]=item;};
  const pop=()=>{const root=open[0],last=open.pop();if(open.length){let i=0;while(true){let l=i*2+1,r=l+1;if(l>=open.length)break;let c=r<open.length&&open[r][0]<open[l][0]?r:l;if(open[c][0]>=last[0])break;open[i]=open[c];i=c;}open[i]=last;}return root;};
  push([heuristic(start),start]);
  const closed=new Uint8Array(N);
  let guard=0, found=false;
  while(open.length && guard++<N*2){
    const [f,u]=pop();
    if(closed[u]) continue;
    closed[u]=1;
    const ux=u%W, uy=Math.floor(u/W);
    if(u===goal){found=true;break;}
    const dirs=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]];
    for(const [dx,dy] of dirs){
      const x=ux+dx,y=uy+dy; if(x<0||x>=W||y<0||y>=H)continue;
      const v=y*W+x; if(!walk[v] || closed[v])continue;
      // A diagonal step is allowed only when both adjacent side pixels are
      // walkable too; this prevents cutting across wall/room corners.
      if(dx!==0 && dy!==0){
        const sideA=uy*W+x, sideB=y*W+ux;
        if(!walk[sideA] || !walk[sideB]) continue;
      }
      const step=(dx&&dy)?1.414:1; const nd=dist[u]+step;
      if(nd<dist[v]){dist[v]=nd;prev[v]=u;push([nd+heuristic(v),v]);}
    }
  }
  if(!found) return [];
  const raw=[]; for(let k=goal;k!==-1;k=prev[k]){raw.push([k%W,Math.floor(k/W)]);if(k===start)break;}
  raw.reverse();
  if(raw.length<2 || raw[0][0]!==s[0] || raw[0][1]!==s[1]) return [];

  // Downsample only consecutive points on the same direction. Every retained
  // point still came from a yellow pixel, so the rendered line stays on the
  // painted corridor instead of cutting across corners.
  const pts=[]; let lastDir=null;
  for(let i=0;i<raw.length;i++){
    const a=raw[Math.max(0,i-1)], b=raw[i], dir=[Math.sign(b[0]-a[0]),Math.sign(b[1]-a[1])];
    if(i===0 || i===raw.length-1 || !lastDir || dir[0]!==lastDir[0] || dir[1]!==lastDir[1]) pts.push(b);
    lastDir=dir;
  }
  // IMPORTANT: the rendered navigation line must stay on the detected
  // yellow corridor. Do not append the raw room coordinate here; the
  // destination marker is rendered separately at the room coordinate.
  return pts.map(([x,y])=>[x/(W-1)*100,y/(H-1)*100]);
}


async function model2YellowRoute(startPct,endPct,imageOverride=null){
  const img=imageOverride || document.querySelector('#floorMapImage');
  if(!img || !img.complete || !img.naturalWidth) return [];
  // Keep enough source pixels to preserve the thin red corridor-tracking lines
  // when the floor-plan image is rasterized for pathfinding.
  const W=600,H=Math.max(300,Math.round(W*img.naturalHeight/img.naturalWidth));
  const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});if(!ctx)return [];
  ctx.drawImage(img,0,0,W,H);
  const data=ctx.getImageData(0,0,W,H).data,N=W*H,walk=new Uint8Array(N);
  // Model 2's red arrows/lines are the authoritative tracking route.
  // Do NOT treat pale-yellow room/corridor fill as walkable: doing so lets A*
  // cut across rooms and walls instead of following the red route drawn on plan.
  for(let k=0;k<N;k++){
    const i=k*4,r=data[i],g=data[i+1],b=data[i+2];
    const redRoute = r>145 && (r-g)>35 && (r-b)>25 && g<215 && b<215;
    if(redRoute)walk[k]=1;
  }
  // Repair only tiny anti-aliasing breaks in the thin red route stroke.
  // A single conservative pass preserves the hand-drawn route geometry.
  const closedRoute=walk.slice();
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){
    const k=y*W+x;if(walk[k])continue;let n=0;
    for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(dx||dy)n+=walk[(y+dy)*W+x+dx];
    if(n>=5)closedRoute[k]=1;
  }
  walk.set(closedRoute);
  const dirs=[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]];
  // Ignore isolated red symbols/door icons: only use the largest connected
  // red tracking-route network, not the pale-yellow floor fill.
  const component=new Int32Array(N),componentQueue=new Int32Array(N);
  const toGrid=p=>[Math.max(0,Math.min(W-1,Math.round(p[0]/100*(W-1)))),Math.max(0,Math.min(H-1,Math.round(p[1]/100*(H-1))))];
  const S=toGrid(startPct),G=toGrid(endPct);
  let componentId=0,largestId=0,largestSize=0,nearStartId=0,nearStartSize=0,nearStartDistance=Infinity;
  for(let seed=0;seed<N;seed++){
    if(!walk[seed]||component[seed])continue;
    componentId++;let qh=0,qt=0;
    componentQueue[qt++]=seed;component[seed]=componentId;
    while(qh<qt){
      const u=componentQueue[qh++],ux=u%W,uy=Math.floor(u/W);
      for(const [dx,dy] of dirs){
        const x=ux+dx,y=uy+dy;if(x<0||x>=W||y<0||y>=H)continue;
        const v=y*W+x;if(!walk[v]||component[v])continue;
        if(dx&&dy&&(!walk[uy*W+x]||!walk[y*W+ux]))continue;
        component[v]=componentId;componentQueue[qt++]=v;
      }
    }
    if(qt>largestSize){largestSize=qt;largestId=componentId;}
    // Prefer the substantial red-route component nearest the chosen origin.
    // This matters for AMT's entrance, where the plan contains several separate red route branches.
    let minStart=Infinity;
    for(let j=0;j<qt;j++){const v=componentQueue[j],d=(v%W-S[0])**2+(Math.floor(v/W)-S[1])**2;if(d<minStart)minStart=d;}
    // Ignore tiny red symbols/arrowheads beside the origin. Prefer a real corridor
    // segment close to the start; otherwise fall back to the dominant route network.
    if(qt>=260 && minStart<nearStartDistance){nearStartDistance=minStart;nearStartSize=qt;nearStartId=componentId;}
  }
  const selectedComponent=nearStartId||largestId;
  if(!selectedComponent)return [];
  const walkable=new Uint8Array(N);
  for(let k=0;k<N;k++)if(component[k]===selectedComponent)walkable[k]=1;
  function nearest(P){
    let best=-1,bd=Infinity;
    for(let k=0;k<N;k++)if(walkable[k]){
      const x=k%W,y=Math.floor(k/W),d=(x-P[0])**2+(y-P[1])**2;
      if(d<bd){bd=d;best=k;}
    }return best;
  }
  const s=nearest(S),goal=nearest(G);
  if(s<0||goal<0)return [];
  // The start and destination are both snapped to the same connected red-route network.
  const seen=walkable;
  const dist=new Float32Array(N);dist.fill(Infinity);
  const prev=new Int32Array(N);prev.fill(-1);const open=[];dist[s]=0;
  const h=k=>Math.hypot(k%W-goal%W,Math.floor(k/W)-Math.floor(goal/W));
  const push=item=>{open.push(item);let i=open.length-1;while(i>0){const p=(i-1)>>1;if(open[p][0]<=item[0])break;open[i]=open[p];i=p;}open[i]=item;};
  const pop=()=>{const root=open[0],last=open.pop();if(open.length){let i=0;while(true){let l=i*2+1,r=l+1;if(l>=open.length)break;let c=r<open.length&&open[r][0]<open[l][0]?r:l;if(open[c][0]>=last[0])break;open[i]=open[c];i=c;}open[i]=last;}return root;};
  push([h(s),s]);const closed=new Uint8Array(N);let found=false,guard=0;
  while(open.length&&guard++<N*2){
    const [f,u]=pop();if(closed[u])continue;closed[u]=1;if(u===goal){found=true;break;}
    const ux=u%W,uy=Math.floor(u/W);
    for(const [dx,dy] of dirs){
      const x=ux+dx,y=uy+dy;if(x<0||x>=W||y<0||y>=H)continue;
      const v=y*W+x;if(!seen[v]||closed[v])continue;
      if(dx&&dy&&(!seen[uy*W+x]||!seen[y*W+ux]))continue;
      const nd=dist[u]+(dx&&dy?1.414:1);
      if(nd<dist[v]){dist[v]=nd;prev[v]=u;push([nd+h(v),v]);}
    }
  }
  if(!found)return [];
  const raw=[];for(let k=goal;k!==-1;k=prev[k]){raw.push([k%W,Math.floor(k/W)]);if(k===s)break;}
  raw.reverse();if(raw.length<2)return [];
  const pts=[];let lastDir=null;
  for(let i=0;i<raw.length;i++){
    const a=raw[Math.max(0,i-1)],b=raw[i],dir=[Math.sign(b[0]-a[0]),Math.sign(b[1]-a[1])];
    if(i===0||i===raw.length-1||!lastDir||dir[0]!==lastDir[0]||dir[1]!==lastDir[1])pts.push(b);
    lastDir=dir;
  }
  return pts.map(([x,y])=>[x/(W-1)*100,y/(H-1)*100]);
}

function setupRoomSearch(){
  const input=$("#roomSearch"),suggestions=$("#roomSuggestions");
  function update(){
    if(window.__aeromapActiveModel==="new") return;
    const q=input.value.toLowerCase().trim();
    const matches=searchCampus(q).slice(0,16);
    suggestions.innerHTML=matches.map((item,i)=>{
      if(item.type==="building") return `<button type="button" data-campus-index="${i}"><span>🏢 ${item.building.label}</span><small>All floors</small></button>`;
      if(item.type==="floor") return `<button type="button" data-campus-index="${i}"><span>▣ ${item.building.label} · ${item.floor.label}</span><small>Open floor</small></button>`;
      const [code,name]=item.r;
      return `<button type="button" data-campus-index="${i}"><span>${code} · ${name}</span><small>${item.building.label} · ${item.floor.label}</small></button>`;
    }).join("");
    suggestions.classList.toggle("show",document.activeElement===input&&matches.length>0);
    $$('[data-campus-index]',suggestions).forEach((b,i)=>b.addEventListener('click',()=>{
      const item=matches[Number(b.dataset.campusIndex)];
      if(item.type==="building"){
        if(window.openBuilding) window.openBuilding(item.buildingId);
        input.value=item.building.label;
        suggestions.classList.remove("show");
      }else if(item.type==="floor"){
        if(window.openFloor) window.openFloor(item.buildingId,item.floorId);
        input.value=`${item.building.label} · ${item.floor.label}`;
        suggestions.classList.remove("show");
      }else{
        chooseRoom(item.r[0],item.buildingId,item.floorId);
      }
    }));
  }
  input.addEventListener('input',update); input.addEventListener('focus',update);
  input.addEventListener('keydown',e=>{
    if(window.__aeromapActiveModel==="new") return;
    if(e.key==='Enter'){
      e.preventDefault();
      const matches=searchCampus(input.value).slice(0,16);
      const first=matches[0];
      if(!first){showToast('No building, floor or room found.');return;}
      if(first.type==='room') chooseRoom(first.r[0],first.buildingId,first.floorId);
      else if(first.type==='floor' && window.openFloor) window.openFloor(first.buildingId,first.floorId);
      else if(first.type==='building' && window.openBuilding) window.openBuilding(first.buildingId);
    }
  });
  document.addEventListener('click',e=>{if(!e.target.closest('.map-search-box'))suggestions.classList.remove('show');});
  $("#nearbyPlacesList")?.addEventListener("click",async e=>{
    const button=e.target.closest("[data-nearby-room]");
    if(!button)return;
    const code=button.dataset.nearbyRoom;
    const buildingId=button.dataset.nearbyBuilding;
    const floorId=button.dataset.nearbyFloor;
    if(buildingId && floorId && window.openFloor) window.openFloor(buildingId,floorId);
    // chooseRoom opens the requested floor, places a visible destination pin,
    // and calculates a corridor route where one is available. Avoid a second
    // route attempt that could overwrite the selection or show a false error.
    await chooseRoom(code, buildingId, floorId);
  });
}

const campusMaps = {
  b1: {
    label: "Building 1",
    floors: {
      "g": { label: "Ground Floor", image: "assets/campus/b1_ground.jpg", you: [50.0,51.5], exits: [[10.8,6.8],[39.8,1.8],[59.7,2.0],[89.8,6.8],[10.8,67.0],[89.7,67.0],[50.0,91.5]], rooms: [
        ["E013","Machine Movement System",37,10],["E018","Publications",34,30],["E019","HPU-3",34,42],["E020","HPU-2",34,48],["E021","Sims Hall Way",34,53],["E023","Stair-2",36,62],["E024","ELEC-1",33,69],["E026","HPU-1",36,76],["E029","Publication",35,86],["E008","Store CRM",65,25],["E009","Machine Movement System",65,17],["E010","Electric Room",67,8],["E011","Mechanical Utility Room",67,6],["043","Waiting",65,29],["044","Control RM",70,29],["042","HPU-6",67,37],["041","HPU-5",67,44],["040","Sims Hall Way P2",68,50],["039","COMM",68,56],["036","HPU-4",67,64],["035","CRM Store",68,70],["034","Mech Store",68,76],["032","Mech/Elect Workshop",78,86],["013","Sect",43,49],["014","Instr",57,49],["Admin CRM","Admin CRM",50,43],["Cafeteria","Cafeteria",50,28],["007","Store",54,65],["008","Lobby",50,72],["009","Book Shop",43,84],["012","Gift Shop",57,84],["Ground Restrooms","Restrooms",50,58]
      ] },
      "1": { label: "Floor 1", image: "assets/campus/b1_floor1.jpg", you: [40.4,80.2], exits: [[40.4,8.8],[21.7,69.9],[50.3,69.8],[80.3,70.7]], rooms: floorData["1"].rooms },
      "2": { label: "Floor 2", image: "assets/campus/b1_floor2.jpg", you: [44.5,75.7], exits: [[44.3,7.0],[22.5,65.8],[55.1,64.6],[89.6,65.8]], rooms: floorData["2"].rooms },
      "3": { label: "Floor 3", image: "assets/campus/b1_floor3.jpg", you: [42.5,60.8], exits: [[30.0,47.6],[49.3,46.2],[69.0,47.5]], rooms: floorData["3"].rooms },
      "4": { label: "Floor 4", image: "assets/campus/b1_floor4.jpg", you: [50,70], exits: [], rooms: [
        ["Roof Deck West","Roof Deck",22,52],
        ["Roof Deck East","Roof Deck",78,52],
        ["Roof Deck South","Roof Deck",50,83],
        ["Mechanical Room","Mechanical Room",50,39],
        ["Elevator Lobby","Elevator Lobby",50,66]
      ] }
    }
  },
  b2: {
    label: "Building 2",
    floors: {
      "g": { label: "Ground Floor", image: "assets/campus/b2_ground.jpg", you: [25.0,62.5], exits: [[10.2,6.5],[22.6,66.7]], rooms: [["106","Maint. Store",27,12],["108","Class room",28,32],["110","Maint/store",72,84],["111","Men's toilets",34,48],["114","Women's toilets",40,48],["117","Security",39,62],["118","Supervisor",48,62],["119","Classroom",22,82],["121","Computer room",33,82],["125","Hydr room",48,42],["128","Pool",68,53],["013","Electr. room",93,87],["018","Laundry",94,63],["020","Fire fight",92,10]] },
      "1": { label: "Floor 1", image: "assets/campus/b2_floor1.jpg", you: [9.5,63.5], exits: [[21.7,61.7]], rooms: [["202","Door Trainers",12,22],["s3","Class room",26,78],["GERT","GERT Access Room",46,17],["W1","Entrance Area",91,57],["SWIMMING POOL","Swimming Pool",66,54]] },
      "2": { label: "Floor 2", image: "assets/campus/b2_floor2.jpg", you: [20,55], exits: [], rooms: [["B2-F2-Staircase","Staircase",28,83]] }
    }
  },
  b3: {
    label: "Building 3",
    floors: {
      "g": { label: "Ground Floor", image: "assets/campus/b3_ground.jpg", you: [8.8,64.0], exits: [[43.0,2.3],[38.1,31.5],[87.4,31.7],[6.7,62.3],[31.2,85.2]], rooms: [["S011","Parking/Driveway",57,38],["020","Fire Fight",91,10],["B3-FIRE","Fire Fighting Training Area",91,10],["Security Room","Security Room",39,64],["Foyer","Foyer",34,72],["Main Entrance","Main Entrance",31,88],["Suite Case Section","Suite Case Section",58,67],["Drivers Lounge","Drivers Lounge",88,58],["Loading Platform","Loading Platform",37,17],["Main Electrical Room","Main Electrical Room",63,10],["Generator Room","Generator Room",82,10]] },
      "1": { label: "Floor 1 · Parking", image: "assets/campus/b3_floor1_parking.jpg", you: [18,72], exits: [[15,8],[83,8],[15,91],[83,91]], rooms: [["S011-PARKING","Parking S011",53,50],["Lift E","Lift E",16,12],["Prayer Room","Prayer Room",48,8],["Store","Store",85,8],["Auditorium","Auditorium",10,69],["Lift Lobby","Lift Lobby",17,75],["Parking Ramp","Parking Ramp",91,60]] },
      "2": { label: "Floor 2", image: "assets/campus/b3_floor2.jpg", you: [8.9,58.5], exits: [[33.3,3.1],[9.0,58.8],[95.9,91.1]], rooms: [["Safety & Quality Compliance","Safety & Quality Compliance",58,24],["Cabin Crew Performance Administration","Cabin Crew Performance Administration",47,48],["Premium Performance Supervisor","Premium Performance Supervisor",70,48],["Main Conference Room","Main Conference Room",45,73],["Performance Supervisor","Performance Supervisor",68,73],["IFS Manager","IFS Manager",91,18],["Senior Performance Supervisor","Senior Performance Supervisor",90,31],["Manager Cabin Crew Performance Administration","Manager Cabin Crew Performance Administration",94,18],["Administration & Finance Office","Administration & Finance Office",57,88],["Development & Service Design","Development & Service Design",61,94],["Resources Planning","Resources Planning",82,91]] },
      "3": { label: "Floor 3", image: "assets/campus/b3_floor3.jpg", you: [8.7,61.0], exits: [[33.6,2.9],[9.4,60.5]], rooms: [["Instructor Offices","Instructor Offices",53,16],["IFS Manager","IFS Manager",78,14],["Reception","Reception",78,24],["Senior Instructor","Senior Instructor",94,15],["Senior Specialist Training & Development","Senior Specialist Training & Development",94,25],["Senior Specialist Training Operation","Senior Specialist Training Operation",94,37],["IFS & Hospitality Training","IFS & Hospitality Training",94,49],["Crew Services","Crew Services",68,55],["English Lab","English Lab",44,63],["IF&E Connectivity","IF&E Connectivity",57,64],["Resources Planning","Resources Planning",61,88],["Manuals & Standards","Manuals & Standards",26,44],["Tea Room","Tea Room",37,25],["Toilets","Toilets",32,79]] },
      "4": { label: "Floor 4", image: "assets/campus/b3_floor4.jpg", you: [8.7,56.0], exits: [[33.0,7.0],[23.0,94.5]], rooms: [["Lounge / Seating Area","Lounge / Seating Area",52,9],["Class Room 1","Class Room 1",57,88],["Class Room 2","Class Room 2",85,79],["Class Room 3","Class Room 3",85,64],["Class Room 4","Class Room 4",85,49],["Class Room 5","Class Room 5",58,67],["Class Room 6","Class Room 6",85,34],["Class Room 7","Class Room 7",58,50],["Class Room 8","Class Room 8",85,20],["Class Room 9","Class Room 9",58,33],["Class Room 10","Class Room 10",31,27],["Class Room 11","Class Room 11",31,48],["Class Room 12","Class Room 12",31,69],["Reading Library","Reading Library",64,74]] },
      "5": { label: "Floor 5", image: "assets/campus/b3_floor5.jpg", you: [8.7,58.0], exits: [[33.0,7.0],[8.7,61.0],[31.5,94.0]], rooms: [["Food Presentation Room 1","Food Presentation Room",38,18],["Food Presentation Room 2","Food Presentation Room",38,36],["Food Presentation Room 3","Food Presentation Room",38,53],["Mock Up 1","Mock Up #1",60,18],["Mock Up 2","Mock Up #2",83,18],["Mock Up 3","Mock Up #3",60,43],["Mock Up 4","Mock Up #4",83,43],["Mock Up 5","Mock Up #5",60,78],["Mock Up 6","Mock Up #6",83,78]] },
      "6": { label: "Floor 6", image: "assets/campus/b3_floor6.jpg", you: [8.6,55.0], exits: [[33.0,7.0],[8.0,62.0],[87.0,22.5],[31.5,94.0],[89.0,80.5]], rooms: [["Cafeteria","Cafeteria",61,20],["Multi Purpose Lounge","Multi Purpose Lounge",82,20],["Grooming Saloon 1","Grooming Saloon 1",28,25],["Grooming Saloon 2","Grooming Saloon 2",28,47],["Grooming Saloon 3","Grooming Saloon 3",28,68],["Men Prayer Hall","Men Prayer Hall",82,83],["Women Prayer Area","Women Prayer Area",63,83],["Service Area","Service Area",49,9],["Toilets","Toilets",44,85],["LC Room","LC Room",42,78],["Office","Office",51,78]] }
    }
  }
};

// Floor-specific Nearby Places. Each entry points to a real searchable map room.
const nearbyPlacesByFloor = {
  b1: {
    g: [
      {code:"Cafeteria", title:"Cafeteria", icon:"☕", detail:"Ground Floor"},
      {code:"Ground Restrooms", title:"حمام", icon:"🚻", detail:"Ground Floor"}
    ],
    "1": [
      {code:"M126", title:"Slemiter · Simulator Room", icon:"✈️", detail:"Floor 1"},
      {code:"GATE-A320-1", title:"A320-1 Simulator Gate", icon:"✈️", detail:"Simulator gate · Floor 1"},
      {code:"GATE-B747", title:"B747 Simulator Gate", icon:"✈️", detail:"Simulator gate · Floor 1"},
      {code:"GATE-A320-5", title:"A320-5 Simulator Gate", icon:"✈️", detail:"Simulator gate · Floor 1"},
      {code:"GATE-A320-4", title:"A320-4 Simulator Gate", icon:"✈️", detail:"Simulator gate · Floor 1"},
      {code:"GATE-A320-3", title:"A320-3 Simulator Gate", icon:"✈️", detail:"Simulator gate · Floor 1"},
      {code:"GATE-A320-2", title:"A320-2 Simulator Gate", icon:"✈️", detail:"Simulator gate · Floor 1"},
      {code:"GATE-A330", title:"A330 Simulator Gate", icon:"✈️", detail:"Simulator gate · Floor 1"},
      {code:"GATE-A330-340", title:"A330/340 Simulator Gate", icon:"✈️", detail:"Simulator gate · Floor 1"},
      {code:"GATE-B77-300", title:"B777-300 Simulator Gate", icon:"✈️", detail:"Simulator gate · Floor 1"},
      {code:"GATE-B77-200", title:"B777-200 Simulator Gate", icon:"✈️", detail:"Simulator gate · Floor 1"},
      {code:"M107", title:"TSV Class Room", icon:"🏫", detail:"Room M107"},
      {code:"EM111", title:"Flight Training", icon:"✈️", detail:"Training room"},
      {code:"M110", title:"CRM Training Workshop", icon:"🧑‍✈️", detail:"Workshop"},
      {code:"M108", title:"Room M108", icon:"🚪", detail:"Room M108"}
    ],
    "2": [],
    "3": [],
    "4": []
  },
  b2: {
    g: [
      {code:"020", title:"Safety Training Practice Area", icon:"🧯", detail:"Fire-fighting practical training"},
      {code:"111", title:"Men's Restroom", icon:"🚻", detail:"Room 111"},
      {code:"114", title:"Women's Restroom", icon:"🚻", detail:"Room 114"},
      {code:"117", title:"Security", icon:"🛡️", detail:"Security room"}
    ],
    "1": [],
    "2": []
  },
  b3: {
    "1": [],
    g: [],
    "2": [],
    "3": [],
    "4": [
      {code:"Class Room 1", title:"Class Room 1", icon:"🏫", detail:"Floor 4"},
      {code:"Class Room 5", title:"Class Room 5", icon:"🏫", detail:"Floor 4"},
      {code:"Class Room 9", title:"Class Room 9", icon:"🏫", detail:"Floor 4"},
      {code:"Class Room 10", title:"Class Room 10", icon:"🏫", detail:"Floor 4"},
      {code:"Reading Library", title:"Reading Library", icon:"📚", detail:"Floor 4"},
      {code:"Lounge / Seating Area", title:"Lounge / Seating Area", icon:"🛋️", detail:"Floor 4"}
    ],
    "5": [
      {code:"Food Presentation Room 1", title:"Food Presentation Room", icon:"🍽️", detail:"Floor 5"},
      {code:"Mock Up 1", title:"Mock-up Training 1", icon:"✈️", detail:"Practical training"},
      {code:"Mock Up 3", title:"Mock-up Training 3", icon:"✈️", detail:"Practical training"},
      {code:"Food Presentation Room 2", title:"Food Presentation Room 2", icon:"🍽️", detail:"Floor 5"}
    ],
    "6": [
      {code:"Cafeteria", title:"Cafeteria", icon:"☕", detail:"Floor 6"},
      {code:"Multi Purpose Lounge", title:"Multi-purpose Lounge", icon:"🛋️", detail:"Floor 6"},
      {code:"Men Prayer Hall", title:"Prayer Hall", icon:"🕌", detail:"Floor 6"},
      {code:"Grooming Saloon 1", title:"Grooming Saloon", icon:"🪞", detail:"Floor 6"}
    ]
  }
};

function renderNearbyPlaces(){
  const list=$("#nearbyPlacesList");
  if(!list) return;
  const buildingId=appState.currentBuilding, floorId=appState.currentFloor;
  const places=[...(nearbyPlacesByFloor[buildingId]?.[floorId] || [])];
  const config=campusMaps[buildingId]?.floors?.[floorId];
  // Make every mapped emergency exit a selectable destination on every floor.
  (config?.exits || []).forEach((pos,i)=>places.push({code:`EXIT:${buildingId}:${floorId}:${i+1}`,title:`Emergency Exit ${i+1}`,icon:"🟢",detail:"Emergency exit · marked on map"}));
  const building=campusMaps[buildingId]?.label || "Building";
  const floor=config?.label || "Current floor";
  list.innerHTML=places.length ? places.map(p=>`<button type="button" class="nearby-place" data-nearby-room="${String(p.code).replace(/&/g,"&amp;").replace(/"/g,"&quot;")}" data-nearby-building="${buildingId}" data-nearby-floor="${floorId}"><span>${p.icon}</span><div><b>${p.title}</b><small>${p.detail} · ${building}</small></div><i aria-hidden="true">↗</i></button>`).join("") : `<p class="nearby-empty">No featured places are listed for this floor yet.</p>`;
  const heading=$("#nearbyFloorLabel"); if(heading) heading.textContent=`${building} · ${floor}`;
}

// Additional searchable room/area labels visible on Building 3 evacuation plans.
// Names are kept as written on the plans; coordinates are approximate label points.
const b3ExtraRooms = {
  "2": [
    ["FC Administration","FC Administration",8,22],["Faisal Ahmed Manager","Faisal Ahmed Manager",8,38],
    ["GM Product & Operation IFE-IFC","GM Product & Operation IFE-IFC",8,52],["Turkey Airways Manager","Turkey Airways Manager",8,66],
    ["Media Team","Media Team",8,77],["Manager IFE & Connectivity","Manager IFE & Connectivity",8,88],
    ["Anas Meer Manager","Anas Meer Manager",31,18],["Specialist In Flight Services Support","Specialist In Flight Services Support",93,27],
    ["GM Cabin Crew Performance","GM Cabin Crew Performance",93,38],["Sameh Basha Senior Supervisor","Sameh Basha Senior Supervisor",93,49],
    ["Senior Performance Supervisor","Senior Performance Supervisor",93,61],["VP Admin","VP Admin",79,80],
    ["Store","Store",92,78],["Toilets","Toilets",29,87]
  ],
  "3": [
    ["Development Room","Development Room",35,39],["Store","Store",47,40],
    ["Instructor & Authorized Personnel","Instructor & Authorized Personnel",65,45],
    ["Manuals & Standards 1","Manuals & Standards",8,24],["Manuals & Standards 2","Manuals & Standards",8,34],
    ["Manuals & Standards 3","Manuals & Standards",8,44],["Manuals & Standards 4","Manuals & Standards",8,54],
    ["Manuals & Standards 5","Manuals & Standards",8,64],["Manuals & Standards 6","Manuals & Standards",8,74],
    ["Senior Instructor","Senior Instructor",93,16],["Tea Room","Tea Room",22,20],
    ["Toilets","Toilets",18,82]
  ],
  "4": [
    ["Class Room 10","Class Room 10",18,28],["Class Room 11","Class Room 11",18,48],
    ["Class Room 12","Class Room 12",18,69],["Class Room 9","Class Room 9",56,25],
    ["Class Room 7","Class Room 7",56,48],["Class Room 5","Class Room 5",56,70],
    ["Class Room 8","Class Room 8",86,20],["Class Room 6","Class Room 6",86,39],
    ["Class Room 4","Class Room 4",86,57],["Class Room 3","Class Room 3",86,73],
    ["Class Room 2","Class Room 2",86,88]
  ],
  "6": [
    ["Grooming Storage","Grooming Storage",25,18],["Service Area","Service Area",45,14],
    ["Stock Space for Future Use","Stock Space for Future Use",68,83],
    ["Open to Below Mock-up Area","Open to Below Mock-up Area",67,52]
  ]
};

for (const [floorId, rooms] of Object.entries(b3ExtraRooms)) {
  if (campusMaps.b3.floors[floorId]) {
    const existing = new Set(campusMaps.b3.floors[floorId].rooms.map(r => String(r[0]).toLowerCase()));
    for (const r of rooms) if (!existing.has(String(r[0]).toLowerCase())) campusMaps.b3.floors[floorId].rooms.push(r);
  }
}

function renderSimulatorRoomLabels(){
  const stage=$("#mapStage");
  if(!stage)return;
  let layer=$("#simulatorRoomLabelLayer");
  if(!layer){
    layer=document.createElement("div");
    layer.id="simulatorRoomLabelLayer";
    layer.className="simulator-room-label-layer";
    layer.setAttribute("aria-label","Simulator room names");
    stage.appendChild(layer);
  }
  layer.innerHTML="";
  if(appState.currentBuilding!=="b1" || appState.currentFloor!=="1"){
    layer.hidden=true;
    return;
  }
  layer.hidden=false;
  const simulatorCodes=new Set(["EM106","EM102","M131","M126","M115","M144A","M144B"]);
  const rooms=currentFloorData().rooms||[];
  layer.innerHTML=rooms.filter(r=>simulatorCodes.has(String(r[0]))).map(([code,name,x,y])=>
    `<div class="simulator-room-label" style="left:${x}%;top:${y}%"><b>${code}</b><span>${name}</span></div>`
  ).join("");
}

const alternateCampusMaps = {
  fotb: { label: "Operations Building (FOTB)", floors: {
    g:{label:"Ground Floor",image:"assets/model2/page_01.jpg"},
    "1":{label:"First Floor",image:"assets/model2/page_02.jpg"},
    "2":{label:"Second Floor",image:"assets/model2/page_03.jpg"},
    "3":{label:"Third Floor",image:"assets/model2/page_04.jpg"},
    "4":{label:"Fourth Floor · Roof",image:"assets/model2/page_05.jpg"}
  }},
  fstb: { label: "Safety Building (FSTB)", floors: {
    g:{label:"Ground Floor",image:"assets/model2/page_06.jpg"},
    "1":{label:"First Floor",image:"assets/model2/page_07.jpg"},
    "2":{label:"Second Floor · Roof",image:"assets/model2/page_08.jpg"}
  }},
  ifs: { label: "Hospitality Building (IFS)", floors: {
    g:{label:"Ground Floor",image:"assets/model2/page_09.jpg"},
    "1":{label:"First Floor · Parking",image:"assets/model2/page_10.jpg"},
    "2":{label:"Second Floor",image:"assets/model2/page_11.jpg"},
    "3":{label:"Third Floor",image:"assets/model2/page_12.jpg"},
    "4":{label:"Fourth Floor",image:"assets/model2/page_13.jpg"},
    "5":{label:"Fifth Floor",image:"assets/model2/page_14.jpg"},
    "6":{label:"Sixth Floor",image:"assets/model2/page_15.jpg"}
  }},
  psaa: { label: "PSAA · AMT School", floors: {
    g:{label:"Ground Floor",image:"assets/model2/page_16.jpg"},
    "1":{label:"First Floor",image:"assets/model2/page_17.jpg"}
  }}
};

function setupMap(){
  const viewport=$("#mapViewport"),stage=$("#mapStage"),img=$("#floorMapImage");
  let activeMapModel="original";
  const originalBuildingOptions=Array.from($("#buildingSelector").options).map(o=>({value:o.value,text:o.textContent}));
  // The two uploaded plan sets describe the same three buildings with different
  // images. Keep the building and floor identity when switching between them.
  const originalToModel2={b1:"fotb",b2:"fstb",b3:"ifs"};
  const model2ToOriginal={fotb:"b1",fstb:"b2",ifs:"b3"};
  const modelViewState={original:{buildingId:appState.currentBuilding,floorId:appState.currentFloor},new:null};

  // Model 2 room directory: searchable room labels transcribed from the supplied plans.
  // Exact room pins/routes will be added only after coordinates are digitized.
  const model2Directory = [
    ["fotb","g","A320 1","A320 1 Simulator",15.5,16.8],["fotb","g","A320 2","A320 2 Simulator",83.7,16.8],
    ["fotb","g","A320 3","A320 3 Simulator",14.8,69.4],["fotb","g","A320 4","A320 4 Simulator",14.8,60.6],
    ["fotb","g","A320 5","A320 5 Simulator",14.8,44.6],["fotb","g","B747","B747 Simulator",15.37,34.28],
    ["fotb","g","A330","A330 Simulator",85.0,38.48],["fotb","g","A330/340","A330/340 Simulator",85.0,53.84],
    ["fotb","g","B77-300","B777-300 Simulator",85.0,62.23],["fotb","g","B77-200","B777-200 Simulator",85.0,72.41],
    ["fotb","g","E001","Elevator Lobby",51.95,68.26],["fotb","g","E003","Cafeteria",52.6,28.53],
    ["fotb","g","E008","CRM Store",68.51,24.28],["fotb","g","E009","Electrical Room",68.51,17.36],
    ["fotb","g","E010","Mechanical Facilities",71.19,10.27],["fotb","g","E012","Publications",31.93,20.71],
    ["fotb","1","EM106","Simulators Computers Room",32.13,7.74],["fotb","1","EM102","Simulation Maintenance Workshop",53.83,9.75],
    ["fotb","1","NM130","IT Consultant",36.1,53.2],
    ["fotb","1","EM107","A320 #1 Briefing",27.88,14.22],["fotb","1","EM108","A320 #5 Briefing",35.04,14.22],
    ["fotb","1","EM104","Oral Examination Room #1",66.91,14.22],["fotb","1","EM109","A320 #3 Briefing",27.72,21.81],
    ["fotb","1","EM110","A320 #4 Briefing",35.1,21.81],["fotb","1","EM116","A330/340 Briefing",65.81,21.66],
    ["fotb","1","EM117","A330/340 Briefing",73.92,21.66],["fotb","1","M126","Simulator Room",69.93,44.12],
    ["fotb","2","EM202","English Language Testing Center",61.19,7.5],["fotb","2","EM205","FMST B777",49.92,10.71],
    ["fotb","2","EM207","Abbas Ibn Fernas Hall",73.49,11.43],["fotb","2","EM219","A330 FTD",27.19,10.41],
    ["fotb","2","EM220","A320 FTD",36.13,10.41],["fotb","2","M227","Classroom M4",45.71,33.32],
    ["fotb","2","M226","Classroom M3",53.3,33.32],["fotb","2","M215","Classroom M1",70.15,53.83],
    ["fotb","3","RM161","Flight Safety Training CBT",16.71,19.32],["fotb","3","RM160","F6 Classroom",38.01,19.32],
    ["fotb","3","RM159","F5 Classroom",49.27,19.32],["fotb","3","RM157","F4 Classroom",60.49,19.32],
    ["fotb","3","RM156","F3 Classroom",71.75,19.32],["fotb","3","RM155","F2 Classroom",83.01,19.32],
    ["fotb","3","RM154","F1 Classroom",93.67,19.32],["fotb","4","Roof Deck","Roof Deck",81.63,47.22],
    ["fstb","g","102","Media Services",12.38,22.61],["fstb","g","103","Production Room",14.43,27.23],
    ["fstb","g","105","Chemical Store",20.46,28.24],["fstb","g","106","Maintenance Store",25.54,24.67],
    ["fstb","g","107","Sprinkler Room",20.56,17.94],["fstb","g","108","Classroom S1",23.81,37.88],
    ["fstb","g","119","Classroom S2",13.57,69.28],["fstb","g","127","Observation Room",76.34,22.92],
    ["fstb","g","128","Pool",56.38,52.75],["fstb","1","202","Door Trainers",18.45,31.14],
    ["fstb","1","S3","Class Room",23.24,66.76],["fstb","1","W1","W1 Entrance Area",73.1,58.76],
    ["fstb","2","Roof","Roof",58.45,22.17],["ifs","g","102","Auditorium",50.0,50.0],
    ["ifs","g","103","Main Communication Room",57.53,13.72],["ifs","g","105","Control Room",79.55,13.18],
    ["ifs","g","106","A/C Room",79.55,13.18],["ifs","g","109","Store",12.47,57.67],
    ["ifs","g","111","Electrical Room",45.27,13.15],["ifs","g","018","Generator Room",77.85,12.38],
    ["ifs","g","019","Main Electrical Room",60.12,12.93],["ifs","1","Parking","Parking Area",58.76,48.21],
    ["ifs","2","253","Manager, IFS Out of Kingdom",46.41,4.65],["ifs","2","236","P&R IFS Senior Specialist",81.96,5.23],
    ["ifs","2","238","Manager, Cabin Crew Performance",89.22,5.65],["ifs","3","Conference Room","Main Conference Room",85.53,69.29],
    // PSAA / AMT School plans (PDF pages 16–17).
    ["psaa","g","001","Main Entrance",50.0,2.0],
    ["psaa","g","Simulator Hall","Simulator Hall",31.0,31.0],
    ["psaa","g","SLC","SLC Store",61.0,47.0],
    ["psaa","g","Library","Library",55.0,80.0],
    ["psaa","g","Classroom 002","Classroom 002",44.0,91.0],
    ["psaa","g","Classroom 003","Classroom 003",50.0,91.0],
    ["psaa","g","Classroom 004","Classroom 004",57.0,91.0],
    ["psaa","g","Classroom 008","Classroom 008",38.0,91.0],
    ["psaa","g","Classroom 009","Classroom 009",32.0,91.0],
    ["psaa","1","101","Classroom 101",48.0,77.0],
    ["psaa","1","102","Classroom 102",55.0,77.0],
    ["psaa","1","103","Classroom 103",66.0,77.0],
    ["psaa","1","104","Classroom 104",74.0,77.0],
    ["psaa","1","105","Classroom 105",58.0,66.0],
    ["psaa","1","106","Classroom 106",58.0,58.0],
    ["psaa","1","107","Classroom 107",58.0,50.0],
    ["psaa","1","108","Classroom 108",70.0,42.0],
    ["psaa","1","109","Classroom 109",62.0,42.0],
    ["psaa","1","110","Classroom 110",52.0,42.0],
    ["psaa","1","111","Classroom 111",43.0,42.0],
    ["psaa","1","112","Classroom 112",35.0,42.0],
    ["psaa","1","113","Classroom 113",31.0,35.0],
    ["psaa","1","114","Classroom 114",31.0,28.0],
    ["psaa","1","115","Classroom 115",31.0,21.0],
    ["psaa","1","116","Classroom 116",31.0,14.0],
    ["psaa","1","117","Classroom 117",42.0,14.0],
    ["psaa","1","118","Classroom 118",49.0,14.0],
    ["psaa","1","119","Classroom 119",56.0,14.0],
    ["psaa","1","120","Classroom 120",63.0,14.0],
    ["psaa","1","121","Classroom 121",70.0,14.0],
    ["psaa","1","122","Office 122",57.0,87.0],
    ["psaa","1","123","Office 123",65.0,87.0],
    ["psaa","1","124","Office 124",74.0,87.0],
    ["psaa","1","125","Office 125",81.0,87.0],
    ["psaa","1","126","Lounge 126",88.0,87.0]
  ];
  const model2Nearby = {
    fotb:{g:[["Assembly","Assembly point","📍"],["E003","Cafeteria","☕"],["E001","Elevator lobby","🛗"],["EXIT","Emergency exits","🚪"],["Stairs","Stairs","🪜"]],
      "1":[["Assembly","Assembly point","📍"],["Elevator","Lift lobby","🛗"],["Toilets","Restrooms","🚻"],["Stairs","Stairs","🪜"],["EXIT","Emergency exits","🚪"]],
      "2":[["Assembly","Assembly point","📍"],["Elevator","Lift lobby","🛗"],["Toilets","Restrooms","🚻"],["Stairs","Stairs","🪜"],["EXIT","Emergency exits","🚪"]],
      "3":[["Assembly","Assembly point","📍"],["Elevator","Lift lobby","🛗"],["Toilets","Restrooms","🚻"],["Stairs","Stairs","🪜"],["EXIT","Emergency exits","🚪"]],
      "4":[["Assembly","Assembly point","📍"],["Elevator","Lift lobby","🛗"],["Stairs","Stairs","🪜"],["EXIT","Emergency exits","🚪"]]},
    fstb:{g:[["Assembly","Assembly point","📍"],["Pool","Pool","🏊"],["108","Classroom S1","📚"],["119","Classroom S2","📚"],["EXIT","Emergency exits","🚪"],["Stairs","Stairs","🪜"]],
      "1":[["Assembly","Assembly point","📍"],["202","Door trainers","✈️"],["S3","Classroom S3","📚"],["W1","W1 entrance","🚪"],["Stairs","Stairs","🪜"]],
      "2":[["Roof","Roof deck","🌤️"],["Stairs","Stairs","🪜"]]},
    ifs:{g:[["Assembly","Assembly point","📍"],["102","Auditorium","🎭"],["Reception","Reception","ℹ️"],["Elevator","Elevators","🛗"],["EXIT","Emergency exits","🚪"]],
      "1":[["Assembly","Assembly point","📍"],["Parking","Parking area","🅿️"],["Elevator","Elevators","🛗"],["Stairs","Stairs","🪜"]],
      "2":[["Assembly","Assembly point","📍"],["Conference Room","Conference rooms","👥"],["Elevator","Elevators","🛗"],["Stairs","Stairs","🪜"]],
      "3":[["Assembly","Assembly point","📍"],["Conference Room","Conference rooms","👥"],["Elevator","Elevators","🛗"],["Stairs","Stairs","🪜"]],
      "4":[["Assembly","Assembly point","📍"],["Elevator","Elevators","🛗"],["Stairs","Stairs","🪜"]],
      "5":[["Assembly","Assembly point","📍"],["Elevator","Elevators","🛗"],["Stairs","Stairs","🪜"]],
      "6":[["Assembly","Assembly point","📍"],["Elevator","Elevators","🛗"],["Stairs","Stairs","🪜"]]},
    psaa:{g:[["Entrance","Main entrance","🚪"],["Stairs","Stairs","🪜"],["EXIT","Emergency exits","🚨"]],
      "1":[["Elevator","Lift / stair lobby","🛗"],["Stairs","Stairs","🪜"],["EXIT","Emergency exits","🚨"]]}
  };
  // Assembly point coordinates: centers of the elevator symbols marked with an X
  // on the supplied Model 2 floor plans. Floors without an X symbol are intentionally omitted.
  const model2AssemblyPoints = {
    fotb:{g:[44.0,67.5],"1":[43.3,76.7],"2":[42.6,74.2],"3":[42.5,57.5],"4":[42.6,55.5]},
    fstb:{g:[17.3,57.0],"1":[17.3,56.8]},
    ifs:{g:[18.4,62.9],"1":[17.2,59.0],"2":[15.3,59.0],"3":[12.2,61.2],"4":[15.4,61.1],"5":[15.5,63.8],"6":[15.5,63.9]},
    psaa:{"1":[52.0,78.0]}
  };
  // Model 2 nearby-place coordinates digitized from the supplied floor-plan labels.
  // Each entry is independent of Model 1 and uses normalized image percentages.
  const model2NearbyCoords = {
    fotb:{
      g:{"E001":[52.0,68.3],"E003":[15.5,16.8]},
      "1":{"Elevator":[51.4,79.2]},
      "2":{"Elevator":[52.2,71.9]},
      "3":{"Elevator":[19.5,65.4]},
      "4":{"Elevator":[47.0,57.6]}
    },
    fstb:{
      g:{},
      "1":{"Stairs":[10.0,55.6]},
      "2":{"Roof":[22.0,73.0]}
    },
    ifs:{
      g:{"Elevator":[15.0,74.0],"102":[50.0,50.0]},
      "1":{"Elevator":[25.9,60.3]},
      "2":{"Elevator":[22.0,64.7]},
      "3":{"Elevator":[19.5,65.4]},
      "4":{"Elevator":[21.7,63.3]},
      "5":{"Elevator":[20.6,64.6]},
      "6":{"Elevator":[20.6,64.4]}
    },
    psaa:{g:{"Entrance":[50.0,3.0]},"1":{"Elevator":[52.0,78.0]}}
  };
  function renderModel2Nearby(buildingId,floorId){
    const list=$("#nearbyPlacesList"), label=$("#nearbyFloorLabel");
    if(!list)return;
    const b=alternateCampusMaps[buildingId];
    label.textContent=`${b.label} · ${b.floors[floorId].label}`;
    const items=model2Nearby[buildingId]?.[floorId]||[["Elevator","Elevators","🛗"],["Stairs","Stairs","🪜"]];
    const coords={...(model2NearbyCoords[buildingId]?.[floorId]||{})};
    const assembly=model2AssemblyPoints[buildingId]?.[floorId];
    if(assembly)coords.Assembly=assembly;
    list.innerHTML=items.map(([code,name,icon])=>{
      const xy=coords[code];
      return `<button type="button" class="nearby-place-btn" data-model2-nearby="${code}" ${xy?`data-model2-x="${xy[0]}" data-model2-y="${xy[1]}"`:""}><span>${icon}</span><b>${name}</b><small>${xy?"Show route on this floor":"Location needs map calibration"}</small></button>`;
    }).join("");
    $(".nearby-card").hidden=false;
  }
  function setupModel2Search(){
    const input=$("#roomSearch"), suggestions=$("#roomSuggestions");
    if(!input || input.dataset.model2Ready)return;
    input.dataset.model2Ready="1";
    // Normalize room searches independently of how the plan prints the label:
    // e.g. NM130 on the drawing must be found by NM130, 130, or "IT Consultant".
    function compactModel2Search(value){
      return normalizeSearchText(value).replace(/[^a-z0-9]/g,"");
    }
    function model2RoomMatchesQuery(r,q){
      if(!q)return true;
      const query=compactModel2Search(q);
      const code=compactModel2Search(r[2]);
      const name=compactModel2Search(r[3]);
      const numericCode=code.replace(/^[a-z]+/,"");
      const numericQuery=query.replace(/^[a-z]+/,"");
      return code.includes(query) || name.includes(query) ||
        (numericQuery.length>=2 && numericCode.includes(numericQuery));
    }
    input.addEventListener("input",()=>{
      if(activeMapModel!=="new")return;
      const q=input.value;
      const hits=model2Directory.filter(r=>model2RoomMatchesQuery(r,q)).slice(0,12);
      suggestions.innerHTML=hits.map((r,i)=>`<button type="button" data-model2-result="${i}"><span>${r[2]} · ${r[3]}</span><small>${alternateCampusMaps[r[0]].label} · ${alternateCampusMaps[r[0]].floors[r[1]].label}</small></button>`).join("") || `<div class="empty-search">No matching room in the supplied plans.</div>`;
      suggestions.classList.add("show");
      suggestions._model2Hits=hits;
    });
    const openModel2Room=async r=>{
      if(!r)return;
      const [b,f,code,name,x,y]=r;
      renderAlternateModel(b,f);
      input.value=`${code} · ${name}`; suggestions.classList.remove("show");
      await waitForFloorImage();
      await routeModel2ToPoint([x,y],`${code} · ${name}`);
    };
    input.addEventListener("keydown",e=>{
      if(activeMapModel!=="new" || e.key!=="Enter")return;
      e.preventDefault(); e.stopImmediatePropagation();
      const hit=model2Directory.find(r=>model2RoomMatchesQuery(r,input.value));
      if(!hit){showToast("No matching room in Model 2.");return;}
      openModel2Room(hit);
    },true);
    suggestions.addEventListener("click",e=>{
      const btn=e.target.closest("[data-model2-result]"); if(!btn || activeMapModel!=="new")return;
      const r=suggestions._model2Hits?.[Number(btn.dataset.model2Result)];
      openModel2Room(r);
    });
    $("#nearbyPlacesList")?.addEventListener("click",async e=>{
      const btn=e.target.closest("[data-model2-nearby]"); if(!btn || activeMapModel!=="new")return;
      const code=btn.dataset.model2Nearby;
      const x=Number(btn.dataset.model2X),y=Number(btn.dataset.model2Y);
      if(Number.isFinite(x)&&Number.isFinite(y)&&btn.dataset.model2X!==undefined){
        input.value=`${code} · ${btn.querySelector("b")?.textContent||code}`;
        if(code==="Assembly"){
          const start=placeModel2Start();
          if(Math.hypot(start[0]-x,start[1]-y)<1.5){
            showToast("You are at the assembly point marked X beside the elevator.");
            return;
          }
        }
        await waitForFloorImage();
        await routeModel2ToPoint([x,y],btn.querySelector("b")?.textContent||code);
      } else {
        showToast(`${code} is not mapped on this floor yet.`);
      }
    });
  }


  // Independent Model 2 start locations, normalized to each supplied PDF page.
  // Ground floors start at the main entrance; upper floors start at the lift lobby.
  const model2Starts = {
    // Ground floors start at the main entrance; upper floors start at the X-marked elevator.
    fotb:{g:[54.2,76.3],"1":[43.3,76.7],"2":[42.6,74.2],"3":[42.5,57.5],"4":[42.6,55.5]},
    fstb:{g:[8.0,55.0],"1":[17.3,56.8],"2":[10.0,55.6]},
    ifs:{g:[34.0,84.0],"1":[17.2,59.0],"2":[15.3,59.0],"3":[12.2,61.2],"4":[15.4,61.1],"5":[15.5,63.8],"6":[15.5,63.9]},
    // PSAA origins follow the entrance on the ground plan and the lift/stair lobby on level 1.
    psaa:{g:[50.0,2.0],"1":[52.0,78.0]}
  };
  function updateModel2AssemblyMarker(){
    const marker=$("#assemblyPointMarker");
    if(!marker)return;
    const point=model2AssemblyPoints[appState.currentBuilding]?.[appState.currentFloor];
    if(!point){marker.style.display="none";return;}
    marker.style.left=`${point[0]}%`;
    marker.style.top=`${point[1]}%`;
    marker.style.display="block";
  }
  function placeModel2Start(){
    const p=model2Starts[appState.currentBuilding]?.[appState.currentFloor] || [50,50];
    const marker=$("#youMarker");
    marker.style.display="block"; marker.style.left=`${p[0]}%`; marker.style.top=`${p[1]}%`;
    marker.classList.add("model2-origin-marker");
    marker.querySelector("b").textContent=(appState.currentFloor==="g"?"Main entrance":"Lift lobby")+" · You are here";
    const svg=$("#destinationSvgMarker"); svg.style.display="none";
    return p;
  }
  async function routeModel2ToPoint(endPct,label="Selected destination"){
    const start=placeModel2Start();
    const route=await model2YellowRoute(start,endPct);
    if(!route || route.length<2){
      showToast("Could not find a connected corridor route from this start point on this floor.");
      return;
    }
    const points=route.map(p=>p.join(",")).join(" ");
    $("#routeUnderlay").setAttribute("points",points);
    $("#routeLine").setAttribute("points",points);
    $("#routeUnderlay").style.opacity="1"; $("#routeUnderlay").style.visibility="visible";
    $("#routeLine").style.opacity="1"; $("#routeLine").style.visibility="visible";
    $("#routeOverlay").style.display="block";
    const marker=$("#destinationSvgMarker");
    const routeEnd=route[route.length-1]||endPct;
    marker.setAttribute("transform",`translate(${routeEnd[0]} ${routeEnd[1]})`);
    marker.style.display="block";
    $("#markerLabelSvg").textContent="Destination";
    $("#markerNameSvg").textContent=label;
    $("#mapStatus").textContent=`Model 2 · Route from ${appState.currentFloor==="g"?"main entrance":"lift lobby"} to ${label}`;
    $("#routeCard").hidden=false;
    $("#routeDestination").textContent=label;
    $("#routeDistance").textContent="—"; $("#routeTime").textContent="—";
    $("#routeDot").setAttribute("cx",route[0][0]); $("#routeDot").setAttribute("cy",route[0][1]);
    $("#routeDot").style.opacity="1";
    $("#youMarker").style.left=`${route[0][0]}%`; $("#youMarker").style.top=`${route[0][1]}%`;
    animateYouAlongRoute(route);
    const labelNode=$("#youMarker").querySelector("b");
    if(labelNode)labelNode.textContent="You are here";
    showToast("Model 2 route calculated along the red tracking line.");
  }
  function setupModel2MapClick(){
    if(viewport.dataset.model2ClickReady)return;
    viewport.dataset.model2ClickReady="1";
    viewport.addEventListener("dblclick",async e=>{
      if(activeMapModel!=="new")return;
      e.preventDefault();
      const r=img.getBoundingClientRect();
      const p=[Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100)),Math.max(0,Math.min(100,(e.clientY-r.top)/r.height*100))];
      await routeModel2ToPoint(p,`Map point ${Math.round(p[0])}, ${Math.round(p[1])}`);
    });
  }

  function renderAlternateModel(buildingId=null,floorId=null){
    const selector=$("#buildingSelector");
    const ids=Object.keys(alternateCampusMaps);
    // Keep the building the visitor entered from (especially PSAA School) when
    // switching map models; never silently fall back to Building 1 / FOTB.
    const remembered = window.__aeromapPreferredModel2Building;
    const current = alternateCampusMaps[appState.currentBuilding] ? appState.currentBuilding : null;
    const selected=buildingId && alternateCampusMaps[buildingId] ? buildingId
      : (ids.includes(selector.value) ? selector.value
      : (remembered && alternateCampusMaps[remembered] ? remembered
      : (current || "fotb")));
    selector.innerHTML=ids.map(id=>`<option value="${id}">${alternateCampusMaps[id].label}</option>`).join("");
    selector.value=selected;
    const building=alternateCampusMaps[selected];
    const entries=Object.entries(building.floors);
    const rememberedFloor=floorId || (modelViewState.new?.buildingId===selected ? modelViewState.new.floorId : null);
    const floor= rememberedFloor && building.floors[rememberedFloor] ? rememberedFloor : entries[0][0];
    $("#floorButtons").innerHTML=entries.map(([key,data])=>`<button type="button" data-floor="${key}">${data.label}</button>`).join("");
    $$("#floorButtons button").forEach(btn=>btn.addEventListener("click",()=>renderAlternateModel(selected,btn.dataset.floor)));
    const config=building.floors[floor];
    appState.currentBuilding=selected; appState.currentFloor=floor;
    modelViewState.new={buildingId:selected,floorId:floor};
    $$("#floorButtons button").forEach(btn=>btn.classList.toggle("active",btn.dataset.floor===floor));
    img.src=config.image; img.alt=`${building.label} · ${config.label}`;
    $("#buildingStatusChip").textContent=`📍 ${building.label} · ${config.label}`;
    $("#mapStatus").textContent=`Model 2 · ${building.label} · ${config.label} · searchable rooms · independent corridor tracking`;
    $("#roomSearch").disabled=false; $("#roomSearch").placeholder="Search room code or name in Model 2";
    $(".map-search-box").classList.remove("model2-disabled");
    $("#routeCard").hidden=false;
    renderModel2Nearby(selected,floor);
    setupModel2Search();
    $("#routeOverlay").style.display="block";
    ["routeUnderlay","routeLine"].forEach(id=>{const el=$("#"+id);el.setAttribute("points","");el.style.opacity="0";el.style.visibility="hidden";});
    $("#destinationSvgMarker").style.display="none";
    $("#emergencyExitLayer").innerHTML=""; $("#emergencyExitLayer").classList.add("off");
    $("#destinationSvgMarker").style.display="none";
    $("#simulatorRoomLabelLayer").hidden=true;
    $("#mapStage").classList.add("model2-mode");
    $("#routeOverlay").style.display="block";
    placeModel2Start();
    updateModel2AssemblyMarker();
    setupModel2MapClick();
    $("#mapStatus").textContent += " · Search a room to calculate its route";
    $("#mapMeasurePanel").hidden=true;
    $("#mapStatus").setAttribute("aria-live","polite");
    appState.mapScale=1;appState.mapX=0;appState.mapY=0;apply();
  }
  function restoreOriginalModel(buildingId=null,floorId=null){
    $("#assemblyPointMarker") && ($("#assemblyPointMarker").style.display="none");
    const selector=$("#buildingSelector");
    selector.innerHTML=originalBuildingOptions.map(o=>`<option value="${o.value}">${o.text}</option>`).join("");
    const remembered=modelViewState.original || {};
    const restoreBuilding=campusMaps[buildingId]?buildingId:(campusMaps[remembered.buildingId]?remembered.buildingId:"b1");
    const wantedFloor=floorId || (remembered.buildingId===restoreBuilding?remembered.floorId:null);
    const restoreFloor=campusMaps[restoreBuilding].floors[wantedFloor]?wantedFloor:Object.keys(campusMaps[restoreBuilding].floors)[0];
    selector.value=restoreBuilding; appState.currentBuilding=restoreBuilding; appState.currentFloor=restoreFloor;
    $("#youMarker").classList.remove("model2-origin-marker");
    $("#youMarker").querySelector("b").textContent="You are here";
    $("#youMarker").querySelector("span").style.transform="";
    $("#roomSearch").disabled=false; $("#roomSearch").placeholder="Search room code or room name";
    $("#roomSearch").value=""; $("#roomSuggestions").innerHTML=""; $("#roomSuggestions").classList.remove("show");
    $(".map-search-box").classList.remove("model2-disabled");
    $("#routeCard").hidden=false; $(".nearby-card").hidden=false;
    $("#emergencyExitLayer").classList.remove("off"); $("#youMarker").style.display="";
    $("#simulatorRoomLabelLayer").hidden=false;
    $("#mapStage").classList.remove("model2-mode");
    $("#routeOverlay").style.display="";
    renderFloorButtons(restoreBuilding,true);
    modelViewState.original={buildingId:restoreBuilding,floorId:restoreFloor};
  }
  $("#mapModelSelector").addEventListener("change",e=>{
    const requested=e.target.value;
    if(requested==="new"){
      // Capture the exact Model 1 location before changing the image set.
      const sourceBuilding=appState.currentBuilding;
      const sourceFloor=appState.currentFloor;
      modelViewState.original={buildingId:sourceBuilding,floorId:sourceFloor};
      const targetBuilding=originalToModel2[sourceBuilding];
      if(!targetBuilding || !alternateCampusMaps[targetBuilding]){
        e.target.value="original";
        showToast("This building has no matching map in Model 2.");
        return;
      }
      const targetFloor=alternateCampusMaps[targetBuilding].floors[sourceFloor] ? sourceFloor : null;
      activeMapModel="new"; window.__aeromapActiveModel="new";
      window.__aeromapPreferredModel2Building=targetBuilding;
      renderAlternateModel(targetBuilding,targetFloor);
      modelViewState.new={buildingId:targetBuilding,floorId:appState.currentFloor};
    } else {
      // Capture Model 2 location, then load the same building and floor in Model 1.
      const sourceBuilding=appState.currentBuilding;
      const sourceFloor=appState.currentFloor;
      modelViewState.new={buildingId:sourceBuilding,floorId:sourceFloor};
      const targetBuilding=model2ToOriginal[sourceBuilding];
      if(!targetBuilding || !campusMaps[targetBuilding]){
        e.target.value="new";
        showToast("This building has no matching map in Model 1.");
        return;
      }
      const targetFloor=campusMaps[targetBuilding].floors[sourceFloor] ? sourceFloor : null;
      activeMapModel="original"; window.__aeromapActiveModel="original";
      restoreOriginalModel(targetBuilding,targetFloor);
    }
  });
  function syncStageSize(){
    if(!img.naturalWidth||!img.naturalHeight)return;
    const vw=viewport.clientWidth, vh=viewport.clientHeight, ratio=img.naturalWidth/img.naturalHeight;
    let w=vw,h=w/ratio;if(h>vh){h=vh;w=h*ratio;}
    stage.style.setProperty("--map-stage-w",`${w}px`);stage.style.setProperty("--map-stage-h",`${h}px`);
  }
  function apply(){
    stage.style.transform=`translate(calc(-50% + ${appState.mapX}px), calc(-50% + ${appState.mapY}px)) scale(${appState.mapScale})`;
    alignMapOverlays();
  }
  img.addEventListener("load",()=>{syncStageSize();apply();alignMapOverlays();if(activeMapModel==="new"){placeModel2Start();updateModel2AssemblyMarker();}});
  window.addEventListener("resize",syncStageSize);
  $("#zoomInBtn").addEventListener("click",()=>{appState.mapScale=Math.min(2.7,appState.mapScale+.2);apply();});
  $("#zoomOutBtn").addEventListener("click",()=>{appState.mapScale=Math.max(.85,appState.mapScale-.2);apply();});
  $("#resetMapBtn").addEventListener("click",()=>{appState.mapScale=1;appState.mapX=0;appState.mapY=0;apply();});
  let dragging=false,lastX=0,lastY=0;
  viewport.addEventListener("pointerdown",e=>{dragging=true;lastX=e.clientX;lastY=e.clientY;viewport.setPointerCapture(e.pointerId);});
  viewport.addEventListener("pointermove",e=>{if(!dragging)return;appState.mapX+=e.clientX-lastX;appState.mapY+=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;apply();});
  viewport.addEventListener("pointerup",()=>dragging=false); viewport.addEventListener("pointercancel",()=>dragging=false);
  viewport.addEventListener("wheel",e=>{e.preventDefault();appState.mapScale=Math.max(.85,Math.min(2.7,appState.mapScale+(e.deltaY<0?.12:-.12)));apply();},{passive:false});
  function renderFloorButtons(buildingId, preserveFloor=true){
    const building=campusMaps[buildingId];
    const buttons=$("#floorButtons");
    const floorEntries=Object.entries(building.floors).sort(([a],[b])=>{if(a==="g"||b==="g")return a===b?0:a==="g"?-1:1;return Number(a)-Number(b);});
    buttons.innerHTML=floorEntries.map(([key,f])=>`<button type="button" data-floor="${key}">${f.label}</button>`).join("");
    $$("#floorButtons button").forEach(btn=>btn.addEventListener("click",()=>setCampusFloor(buildingId,btn.dataset.floor)));
    let key=preserveFloor && building.floors[appState.currentFloor] ? appState.currentFloor : floorEntries[0][0];
    setCampusFloor(buildingId,key,true);
  }
  function setCampusFloor(buildingId,floor,clear=true){
    const building=campusMaps[buildingId];
    const config=building.floors[floor] || Object.values(building.floors)[0];
    appState.currentFloor=floor;
    appState.currentBuilding=buildingId;
    if(activeMapModel==="original") modelViewState.original={buildingId,floorId:floor};
    $("#buildingSelector").value=buildingId;
    $$("#floorButtons button").forEach(b=>b.classList.toggle("active",b.dataset.floor===floor));
    $("#floorMapImage").src=config.image;
    $("#floorMapImage").alt=`${building.label} ${config.label} academy floor map`;
    $("#buildingStatusChip").textContent=`📍 ${building.label} · ${config.label}`;
    renderNearbyPlaces();
    renderSimulatorRoomLabels();
    const data=currentFloorData();
    alignMapOverlays();
    const exitLayer=$("#emergencyExitLayer");
    exitLayer.innerHTML=(config.exits||[]).map((pos,i)=>`<button class="emergency-exit" type="button" data-exit="Emergency Exit ${i+1}" data-exit-code="EXIT:${buildingId}:${floor}:${i+1}" style="left:${pos[0]}%;top:${pos[1]}%" aria-label="Emergency exit ${i+1}"><span>↗</span></button>`).join("");
    $$("[data-exit-code]",exitLayer).forEach(btn=>btn.addEventListener("click",async()=>{
      await chooseRoom(btn.dataset.exitCode,buildingId,floor);
      showToast(`${btn.dataset.exit} highlighted on the map.`);
    }));
    if(clear){
      cancelAnimationFrame(routeAnimationId);
      cancelAnimationFrame(planeMoveAnimationId);
      $("#youMarker").style.left=data.you[0]+"%";
      $("#youMarker").style.top=data.you[1]+"%";
      $("#youMarker span").style.transform="rotate(0deg)";
      $("#destinationSvgMarker").style.display="none";
      $("#routeUnderlay").setAttribute("points","");
      $("#routeLine").setAttribute("points","");
      $("#routeUnderlay").style.opacity="0";
      $("#routeLine").style.opacity="0";
      $("#routeArrows").innerHTML="";
      $("#routeDot").style.opacity="0";
      $("#routeDestination").textContent="Choose a room";
      $("#routeDistance").textContent="—";
      $("#routeTime").textContent="—";
      $("#startRouteBtn").disabled=true;
      $("#mapStatus").textContent=`${building.label} · ${config.label} · Emergency exits marked on plan`;
    }
  }
  window.openBuilding=(buildingId)=>{
    if(campusMaps[buildingId]) renderFloorButtons(buildingId,false);
  };
  window.openFloor=(buildingId,floor)=>{
    if(campusMaps[buildingId] && campusMaps[buildingId].floors[floor]){
      renderFloorButtons(buildingId,true);
      setCampusFloor(buildingId,floor,true);
    }
  };
  $("#buildingSelector").addEventListener("change",e=>{
    if(activeMapModel==="new"){
      if(alternateCampusMaps[e.target.value]) window.__aeromapPreferredModel2Building=e.target.value;
      renderAlternateModel(e.target.value);
      modelViewState.new={buildingId:appState.currentBuilding,floorId:appState.currentFloor};
    } else {
      renderFloorButtons(e.target.value,false);
      modelViewState.original={buildingId:appState.currentBuilding,floorId:appState.currentFloor};
    }
  });
  window.setFloor=(floor,clear=true)=>{
    const preferred=campusMaps[appState.currentBuilding];
    if(preferred && preferred.floors[floor]){renderFloorButtons(appState.currentBuilding,true);setCampusFloor(appState.currentBuilding,floor,clear);return;}
    for(const [id,b] of Object.entries(campusMaps)){
      if(b.floors[floor]){renderFloorButtons(id,true);setCampusFloor(id,floor,clear);return;}
    }
  };
  const emergencyBtn=$("#emergencyBtn");
  emergencyBtn.addEventListener("click",()=>{const isOn=emergencyBtn.classList.toggle("active");emergencyBtn.setAttribute("aria-pressed",String(isOn));emergencyBtn.textContent=isOn?"⚠ Emergency exits ON":"⚠ Emergency exits OFF";$("#emergencyExitLayer").classList.toggle("off",!isOn);});
  $("#startRouteBtn").addEventListener("click",()=>{
    showToast("Route guidance is disabled. Your location and destination pins remain visible.");
  });
  renderFloorButtons("b1",false);
}

function openChat() {
  $("#chatbot").classList.add("open");
  $("#chatbot").setAttribute("aria-hidden","false");
  setTimeout(()=>$("#chatInput").focus(),150);
}
function closeChat() {
  $("#chatbot").classList.remove("open");
  $("#chatbot").setAttribute("aria-hidden","true");
}
function addMessage(text,type="bot") {
  const div=document.createElement("div");div.className=`message ${type}`;div.textContent=text;
  $("#chatMessages").appendChild(div);$("#chatMessages").scrollTop=$("#chatMessages").scrollHeight;
}
function setupChat() {
  const config=roleConfigs[appState.role];
  $("#chatMessages").innerHTML="";
  addMessage(`Hello ${appState.profile.fullName?.split(" ")[0] || ""}! I’m AeroBot. I can help with ${config.label.toLowerCase()} services, rooms, access, tasks and appointments.`);
  const suggestions = appState.role==="visitor" ? ["Where is Room 35?","Show my visitor pass","What should I bring?"] :
    appState.role==="employee" ? ["Book a meeting room","Where is Room 44?","Show my tasks"] :
    ["Where is Room 28?","What are my tasks?","How is my progress?"];
  $("#chatSuggestions").innerHTML=suggestions.map(s=>`<button type="button">${s}</button>`).join("");
  $$("#chatSuggestions button").forEach(b=>b.addEventListener("click",()=>sendChat(b.textContent)));
}
function sendChat(text) {
  const clean=text.trim();if(!clean)return;
  addMessage(clean,"user");
  $("#chatInput").value="";
  setTimeout(()=>addMessage(getBotReply(clean)),400);
}
function getBotReply(text) {
  const q=text.toLowerCase();
  const roomMatch=q.match(/room\s*(\d+)/);
  if(roomMatch){const room=`Room ${roomMatch[1]}`;const found=findRoom(room);if(found){setTimeout(()=>{goToPage("navigation");chooseRoom(found.room[0]);},500);return `I found ${found.room[0]} · ${found.room[1]}. I’ve opened Indoor Navigation and prepared the route.`;}}
  if(q.includes("pass")||q.includes("qr")||q.includes("security")){setTimeout(()=>goToPage("security"),500);return "Your digital access pass is active. I’m opening Security & Access so you can show the QR code at the gate.";}
  if(q.includes("task")||q.includes("milestone")){setTimeout(()=>goToPage("tasks"),500);return `You currently have ${roleConfigs[appState.role].tasks.todo.length} items to do and ${roleConfigs[appState.role].tasks.doing.length} in progress. I’ve opened your task board.`;}
  if(q.includes("appointment")||q.includes("meeting")||q.includes("book")){setTimeout(()=>goToPage("appointments"),500);return "I’ve opened Appointments. Choose New appointment to book a service, mentor meeting, room or host visit.";}
  if(q.includes("bring")&&appState.role==="visitor")return "Please bring the same identification used in your visit request and keep your AeroMap digital pass ready for scanning at Gate A.";
  if(q.includes("progress"))return `Your current ${roleConfigs[appState.role].journeyTitle.toLowerCase()} is ${roleConfigs[appState.role].progress}% complete.`;
  if(q.includes("hello")||q.includes("hi"))return "Hello! How can I help with your AeroMap journey today?";
  return "I can help you find rooms by code or name, switch floors, show emergency exits, open your access pass, review tasks, or book appointments.";
}

function openModal(html) {
  $("#modalContent").innerHTML=html;
  $("#modalBackdrop").classList.add("open");
}
function closeModal() { $("#modalBackdrop").classList.remove("open"); }

function openAppointmentModal() {
  openModal(`<h2>New appointment</h2><p>Choose the service and preferred time.</p>
    <form class="modal-form" id="appointmentForm">
      <label>Service<select required><option value="">Choose service</option><option>Supervisor meeting</option><option>Room booking</option><option>Security support</option><option>Training consultation</option><option>Visitor appointment</option></select></label>
      <label>Date<input type="date" required></label><label>Time<input type="time" required></label>
      <label>Notes<textarea rows="3" placeholder="Optional details"></textarea></label>
      <button class="primary-btn" type="submit">Confirm appointment</button>
    </form>`);
  $("#appointmentForm").addEventListener("submit",e=>{e.preventDefault();closeModal();showToast("Appointment request submitted successfully.");});
}

function openTaskModal() {
  openModal(`<h2>Add a new task</h2><p>Create a personal task for your AeroMap board.</p>
    <form class="modal-form" id="taskForm"><label>Task title<input required placeholder="Task name"></label><label>Category<select><option>Project</option><option>Training</option><option>Meeting</option><option>Personal</option></select></label><label>Due date<input type="date" required></label><label>Description<textarea rows="3"></textarea></label><button class="primary-btn" type="submit">Add task</button></form>`);
  $("#taskForm").addEventListener("submit",e=>{e.preventDefault();closeModal();showToast("Task added to your board.");});
}

function openNotifications() {
  openModal(`<h2>Notifications</h2><p>Your latest AeroMap updates.</p><div class="notification-list">
    <div class="notification-item"><span>✓</span><div><b>Access approved</b><small>Your academy digital pass is active.</small></div></div>
    <div class="notification-item"><span>▣</span><div><b>Upcoming appointment</b><small>You have an appointment today at 11:30.</small></div></div>
    <div class="notification-item"><span>🤖</span><div><b>AeroBot tip</b><small>Use Indoor Navigation to find any room from 1 to 51.</small></div></div>
  </div>`);
}

function setupEvents() {
  $$(".role-card").forEach(card=>card.addEventListener("click",()=>selectRole(card.dataset.role)));
  $("#backToRoles").addEventListener("click",()=>showView("welcomeView"));
  $("#profileForm").addEventListener("submit",e=>{
    e.preventDefault();
    const formData=Object.fromEntries(new FormData(e.target).entries());
    enterApp({...createDemoProfile(appState.role),...formData});
  });
  $("#languageBtn").addEventListener("click",()=>showToast("Arabic interface can be added in the next version."));
  $$(".nav-item").forEach(n=>n.addEventListener("click",()=>goToPage(n.dataset.page)));
  const mapsSiteBtn=$("#mapsSiteBtn"); if(mapsSiteBtn) mapsSiteBtn.addEventListener("click",()=>window.location.href="../../AeroMap_Maps/index.html");
  $$("[data-open-page]").forEach(b=>b.addEventListener("click",()=>goToPage(b.dataset.openPage)));
  $("#menuBtn").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
  $("#logoutBtn").addEventListener("click",logoutAccount);
  ["floatingChatBtn","topChatBtn","sidebarChatBtn"].forEach(id=>$("#"+id).addEventListener("click",openChat));
  $("#closeChatBtn").addEventListener("click",closeChat);
  $("#chatForm").addEventListener("submit",e=>{e.preventDefault();sendChat($("#chatInput").value);});
  $("#newAppointmentBtn").addEventListener("click",openAppointmentModal);
  $("#addTaskBtn").addEventListener("click",openTaskModal);
  $("#notificationBtn").addEventListener("click",openNotifications);
  $("#editProfileBtn").addEventListener("click",()=>{showView("profileView");renderProfileFields(roleConfigs[appState.role].fields);});
  $("#modalClose").addEventListener("click",closeModal);
  $("#modalBackdrop").addEventListener("click",e=>{if(e.target===$("#modalBackdrop"))closeModal();});
  $$("[data-emergency]").forEach(b=>b.addEventListener("click",()=>openModal(`<h2>${b.dataset.emergency} support</h2><p>AeroMap has prepared the campus ${b.dataset.emergency.toLowerCase()} contact action for this prototype.</p><button class="primary-btn" onclick="document.getElementById('modalBackdrop').classList.remove('open')">Close</button>`)));
  $("#todayText").textContent=new Date().toLocaleDateString("en-GB",{weekday:"long",day:"numeric",month:"long",year:"numeric"});
}

function restoreSession() {
  const role=localStorage.getItem("aeromapRole");
  const profile=localStorage.getItem("aeromapProfile");
  if(roleConfigs[role]&&profile){
    appState.role=role;
    try{appState.profile=JSON.parse(profile);}catch{appState.profile=createDemoProfile(role);}
    renderApp();showView("appView");
  }
}


function setupAdvancedMapTools(){
  const viewport=$("#mapViewport"), stage=$("#mapStage");
  if(!viewport || !stage) return;

  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
  const persist=()=>{try{localStorage.setItem("aeromapMapView",JSON.stringify({x:appState.mapX,y:appState.mapY,scale:appState.mapScale}))}catch{}};
  const restore=()=>{try{const v=JSON.parse(localStorage.getItem("aeromapMapView")||"null");if(v){appState.mapX=Number(v.x)||0;appState.mapY=Number(v.y)||0;appState.mapScale=clamp(Number(v.scale)||1,.85,2.7)}}catch{}};
  restore();

  const apply=()=>{
    stage.style.transform=`translate(calc(-50% + ${appState.mapX}px), calc(-50% + ${appState.mapY}px)) scale(${appState.mapScale})`;
    alignMapOverlays();
    persist();
  };

  // Add the advanced controls without replacing the existing UI.
  const tools=$(".map-tool-buttons");
  if(tools && !$("#advancedMapTools")){
    const wrap=document.createElement("span");
    wrap.id="advancedMapTools";
    wrap.innerHTML=`
      <button id="fitMapBtn" type="button" title="Fit map">⛶</button>
      <button id="fullscreenMapBtn" type="button" title="Fullscreen">⛶</button>
      <button id="measureMapBtn" type="button" title="Measure distance">⌁</button>
      <button id="gpsMapBtn" type="button" title="Use my location">⌖</button>
      <button id="screenshotMapBtn" type="button" title="Screenshot">▣</button>`;
    tools.appendChild(wrap);
  }

  const fit=()=>{appState.mapScale=1;appState.mapX=0;appState.mapY=0;apply();showToast("Map fitted to screen.")};
  $("#fitMapBtn")?.addEventListener("click",fit);
  $("#resetMapBtn")?.addEventListener("click",()=>{setTimeout(persist,0)});
  $("#zoomInBtn")?.addEventListener("click",()=>setTimeout(persist,0));
  $("#zoomOutBtn")?.addEventListener("click",()=>setTimeout(persist,0));

  // Double click / double tap zoom.
  viewport.addEventListener("dblclick",e=>{
    e.preventDefault();
    appState.mapScale=clamp(appState.mapScale+.35,.85,2.7);
    apply();
  });

  // Keyboard map controls.
  viewport.tabIndex=0;
  viewport.addEventListener("keydown",e=>{
    const step=e.shiftKey?40:20;
    if(e.key==="+"){appState.mapScale=clamp(appState.mapScale+.15,.85,2.7);apply();}
    else if(e.key==="-"){appState.mapScale=clamp(appState.mapScale-.15,.85,2.7);apply();}
    else if(e.key==="0"){fit();}
    else if(e.key==="ArrowLeft"){appState.mapX+=step;apply();}
    else if(e.key==="ArrowRight"){appState.mapX-=step;apply();}
    else if(e.key==="ArrowUp"){appState.mapY+=step;apply();}
    else if(e.key==="ArrowDown"){appState.mapY-=step;apply();}
    else return;
    e.preventDefault();
  });

  // Fullscreen with graceful fallback.
  $("#fullscreenMapBtn")?.addEventListener("click",async()=>{
    try{
      if(!document.fullscreenElement) await (viewport.requestFullscreen?.() || viewport.webkitRequestFullscreen?.());
      else await (document.exitFullscreen?.() || document.webkitExitFullscreen?.());
    }catch{showToast("Fullscreen is not available in this browser.")}
  });

  // Persistent touch-friendly pinch zoom. The existing pointer pan remains intact.
  let pinchStart=null;
  viewport.addEventListener("pointerdown",e=>{
    if(e.pointerType==="touch"){
      const touches=[...viewport.querySelectorAll("*")];
    }
  },{passive:true});
  viewport.addEventListener("touchstart",e=>{
    if(e.touches.length===2){
      const a=e.touches[0],b=e.touches[1];
      pinchStart={distance:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),scale:appState.mapScale};
    }
  },{passive:true});
  viewport.addEventListener("touchmove",e=>{
    if(e.touches.length===2 && pinchStart){
      e.preventDefault();
      const a=e.touches[0],b=e.touches[1];
      const d=Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY);
      appState.mapScale=clamp(pinchStart.scale*(d/pinchStart.distance),.85,2.7);
      apply();
    }
  },{passive:false});
  viewport.addEventListener("touchend",e=>{if(e.touches.length<2)pinchStart=null},{passive:true});

  // GPS: never break the app if permissions/security context prevent geolocation.
  $("#gpsMapBtn")?.addEventListener("click",()=>{
    if(!navigator.geolocation){showToast("GPS is not supported by this browser.");return;}
    showToast("Requesting your location…");
    navigator.geolocation.getCurrentPosition(pos=>{
      // Browser GPS is outdoor latitude/longitude. Do NOT paint those
      // coordinates directly onto an indoor floor-plan: without a calibrated
      // GPS-to-floor transform that creates a misleading marker outside the map.
      const accuracy=Math.round(pos.coords.accuracy);
      $("#gpsMarker")?.remove();
      $("#mapStatus").textContent=`GPS available · accuracy ±${accuracy}m`;
      showToast(`GPS available (accuracy ±${accuracy}m). Indoor navigation remains locked to the yellow corridor.`);
    },err=>{
      const messages={1:"GPS permission was denied.",2:"GPS position is unavailable.",3:"GPS request timed out."};
      showToast(messages[err.code]||"Unable to read GPS location.");
    },{enableHighAccuracy:true,timeout:10000,maximumAge:5000});
  });

  // Two-point distance measurement in the currently displayed floor plan.
  let measureMode=false, measurePoints=[];
  const distanceMeters=(a,b)=>{
    const img=$("#floorMapImage");
    const w=img?.naturalWidth||1000, h=img?.naturalHeight||700;
    const px=Math.hypot((a[0]-b[0])*w/100,(a[1]-b[1])*h/100);
    // A floor-plan pixel-to-meter scale is not supplied by the source project.
    // Show map pixels and a clearly labeled relative distance rather than inventing meters.
    return px;
  };
  const clearMeasure=()=>{$$(".measure-point,.measure-line").forEach(n=>n.remove());measurePoints=[]};
  $("#measureMapBtn")?.addEventListener("click",()=>{
    measureMode=!measureMode; clearMeasure();
    $("#measureMapBtn").classList.toggle("active",measureMode);
    showToast(measureMode?"Measurement mode: select two points on the map.":"Measurement mode off.");
  });
  viewport.addEventListener("click",e=>{
    if(!measureMode || e.target.closest("button"))return;
    const r=stage.getBoundingClientRect();
    const x=clamp((e.clientX-r.left)/r.width*100,0,100), y=clamp((e.clientY-r.top)/r.height*100,0,100);
    measurePoints.push([x,y]);
    const dot=document.createElement("span");dot.className="measure-point";dot.style.left=x+"%";dot.style.top=y+"%";stage.appendChild(dot);
    if(measurePoints.length===2){
      const [a,b]=measurePoints, line=document.createElement("div");line.className="measure-line";
      const dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),ang=Math.atan2(dy,dx)*180/Math.PI;
      line.style.left=a[0]+"%";line.style.top=a[1]+"%";line.style.width=len+"%";line.style.transform=`rotate(${ang}deg)`;stage.appendChild(line);
      showToast(`Measured distance: ${Math.round(distanceMeters(a,b))} map px`);
    }
  });

  // Screenshot of the visible map. Uses the actual image and overlays, with a safe fallback.
  $("#screenshotMapBtn")?.addEventListener("click",()=>{
    const img=$("#floorMapImage");
    if(!img?.complete){showToast("Map image is still loading.");return;}
    try{
      const c=document.createElement("canvas"),w=img.naturalWidth||1200,h=img.naturalHeight||800;c.width=w;c.height=h;
      const ctx=c.getContext("2d");ctx.drawImage(img,0,0,w,h);
      const link=document.createElement("a");link.download="aeromap-map.png";link.href=c.toDataURL("image/png");link.click();showToast("Map screenshot created.");
    }catch{showToast("Screenshot is not available in this browser.")}
  });

  apply();
}

setupEvents();
setupRoomSearch();
setupMap();
setupAdvancedMapTools();



/* Local account storage for academic prototype */
const ACCOUNT_DB_KEY="aeromapAccountsV3",CURRENT_ACCOUNT_KEY="aeromapCurrentAccountV3";
const accounts=()=>{try{return JSON.parse(localStorage.getItem(ACCOUNT_DB_KEY)||"{}")}catch{return {}}};
const saveAccounts=a=>localStorage.setItem(ACCOUNT_DB_KEY,JSON.stringify(a));
const emailKey=e=>String(e||"").trim().toLowerCase();
async function hashPassword(v){const d=new TextEncoder().encode("AeroMap::"+v);if(crypto?.subtle){const h=await crypto.subtle.digest("SHA-256",d);return [...new Uint8Array(h)].map(x=>x.toString(16).padStart(2,"0")).join("")}let h=2166136261;for(const b of d){h^=b;h=Math.imul(h,16777619)}return String(h>>>0)}
function authMessage(pane,msg,ok=false){const p=$("#"+pane),old=$(".auth-error,.auth-success",p);if(old)old.remove();if(!msg)return;const d=document.createElement("div");d.className=ok?"auth-success":"auth-error";d.textContent=msg;p.insertBefore(d,$("form",p))}
function switchAuth(mode){const l=mode==="login";$("#loginTab").classList.toggle("active",l);$("#registerTab").classList.toggle("active",!l);$("#loginPane").classList.toggle("active",l);$("#registerPane").classList.toggle("active",!l);authMessage("loginPane","");authMessage("registerPane","")}
function currentEmail(){return sessionStorage.getItem(CURRENT_ACCOUNT_KEY)||localStorage.getItem(CURRENT_ACCOUNT_KEY)}
function openStandaloneMap(user){
  const name=user?.fullName || user?.name || "AeroMap User";
  $("#sidebarUserName").textContent=name;
  $("#sidebarUserRole").textContent="Signed in · Map access";
  $("#avatarInitials").textContent=name.split(/\s+/).slice(0,2).map(v=>v[0]||"").join("").toUpperCase()||"AM";
  const nav=$("#navigationPage"),dash=$("#dashboardPage");
  dash?.classList.remove("active"); nav?.classList.add("active");
  appState.currentPage="navigation"; $("#pageTitle").textContent="Academy Maps";
  $("#todayText").textContent="BUILDINGS · FLOORS · INDOOR WAYFINDING";
  showView("appView"); window.dispatchEvent(new Event("resize"));
}
async function createAccount(e){e.preventDefault();const name=$("#registerName").value.trim(),email=emailKey($("#registerEmail").value),pw=$("#registerPassword").value,confirm=$("#registerConfirmPassword").value,a=accounts();if(pw!==confirm)return authMessage("registerPane","Passwords do not match.");if(a[email])return authMessage("registerPane","An account already exists with this email.");a[email]={id:"USR-"+Date.now(),fullName:name,email,passwordHash:await hashPassword(pw),createdAt:new Date().toISOString(),role:null,profile:null};
  saveAccounts(a); sessionStorage.setItem(CURRENT_ACCOUNT_KEY,email);
  if($("#rememberMe")?.checked) localStorage.setItem(CURRENT_ACCOUNT_KEY,email);
  showToast("Account created successfully."); openStandaloneMap(a[email]);}
async function loginAccount(e){e.preventDefault();const email=emailKey($("#loginEmail").value),a=accounts(),u=a[email];if(!u)return authMessage("loginPane","No account was found for this email.");if(await hashPassword($("#loginPassword").value)!==u.passwordHash)return authMessage("loginPane","Incorrect password.");sessionStorage.setItem(CURRENT_ACCOUNT_KEY,email);if($("#rememberMe").checked)localStorage.setItem(CURRENT_ACCOUNT_KEY,email);else localStorage.removeItem(CURRENT_ACCOUNT_KEY);openStandaloneMap(u);showToast("Welcome back, "+u.fullName.split(" ")[0]+"!")}
function saveAccountProfile(){const email=currentEmail(),a=accounts();if(!email||!a[email])return;a[email].role=appState.role;a[email].profile=appState.profile;a[email].updatedAt=new Date().toISOString();saveAccounts(a)}
const originalEnterApp=enterApp;enterApp=function(profile){originalEnterApp(profile);saveAccountProfile()};
function logoutAccount(){closeChat();sessionStorage.removeItem(CURRENT_ACCOUNT_KEY);localStorage.removeItem(CURRENT_ACCOUNT_KEY);localStorage.removeItem("aeromapRole");localStorage.removeItem("aeromapProfile");appState.role=null;appState.profile={};$("#loginPassword").value="";switchAuth("login");showView("authView");showToast("Logged out successfully.")}
function resumeAccount(){const email=currentEmail(),u=accounts()[email];if(!u)return false;$("#loginEmail").value=u.email;openStandaloneMap(u);return true}
function forgotPassword(){const email=emailKey($("#loginEmail").value),a=accounts();if(!email)return authMessage("loginPane","Enter your registered email first.");if(!a[email])return authMessage("loginPane","No account exists with this email.");openModal(`<h2>Reset password</h2><p>Set a new password for this browser prototype.</p><form class="modal-form" id="resetForm"><label>New password<input id="newPw" type="password" minlength="6" required></label><label>Confirm password<input id="newPw2" type="password" minlength="6" required></label><button class="primary-btn" type="submit">Save password</button></form>`);$("#resetForm").addEventListener("submit",async e=>{e.preventDefault();if($("#newPw").value!==$("#newPw2").value)return showToast("Passwords do not match.");a[email].passwordHash=await hashPassword($("#newPw").value);saveAccounts(a);closeModal();authMessage("loginPane","Password changed successfully.",true)})}
function setupAccountUI(){$("#loginTab").onclick=()=>switchAuth("login");const existingLogin=$("#existingUserLoginBtn");if(existingLogin)existingLogin.onclick=()=>{switchAuth("login");showView("authView")};$("#registerTab").onclick=()=>switchAuth("register");$("#goRegisterBtn").onclick=()=>switchAuth("register");$("#goLoginBtn").onclick=()=>switchAuth("login");$("#registerForm").onsubmit=createAccount;$("#loginForm").onsubmit=loginAccount;$("#forgotPasswordBtn").onclick=forgotPassword;$$('[data-toggle]').forEach(b=>b.onclick=()=>{const i=$("#"+b.dataset.toggle);if(!i)return;i.type=i.type==="password"?"text":"password";b.textContent=i.type==="password"?"Show":"Hide"})}
function startAeroMap(){
  // Direct map access: the login / registration gate is intentionally bypassed.
  const navigation = $("#navigationPage");
  const dashboard = $("#dashboardPage");
  if (dashboard) dashboard.classList.remove("active");
  if (navigation) navigation.classList.add("active");
  $$(".nav-item").forEach(item=>item.classList.toggle("active",item.dataset.page==="navigation"));
  appState.currentPage = "navigation";
  appState.currentBuilding = "b1";
  appState.currentFloor = "1";
  $("#pageTitle").textContent = "Academy Maps";
  $("#todayText").textContent = "BUILDINGS · FLOORS · INDOOR WAYFINDING";
  const nameEl=$("#sidebarUserName"); if(nameEl) nameEl.textContent="Guest User";
  const roleEl=$("#sidebarUserRole"); if(roleEl) roleEl.textContent="Map access · No login required";
  const avatar=$("#avatarInitials"); if(avatar) avatar.textContent="GU";
  const logout=$("#logoutBtn"); if(logout) logout.hidden=true;
  showView("splashView");
  setTimeout(() => {
    showView("buildingSelectView");
  }, 2200);
}

// AMT School is intentionally kept as its own standalone map experience.
const amtFloorData = {
  ground: { title:"Ground Floor", full:"assets/amt/ground_full.jpg", areas:["A","B","C","D","E","F","G"] },
  first: { title:"First Floor", full:"assets/amt/first_full.jpg", areas:["A","B","C"] }
};
let amtCurrentFloor = "ground";
let amtCurrentArea = "full";
let amtRouteAnimationId=null;
// Search destinations are positioned on the complete floor plan. Search always
// opens the complete map first, so coordinates remain consistent with the source plan.
const amtRoomDirectory = [
  ["ground","A","Office","Office",78,80],["ground","A","Meeting Room","Meeting Room",78,84],["ground","A","Kitchen","Kitchen",75,78],["ground","A","Security","Security",69,91],["ground","A","Electricity Room","Electricity Room",93,90],
  ["ground","B","Classroom 005","CLASS ROOM 005",57,82],["ground","B","Classroom 006","CLASS ROOM 006",56,86],["ground","B","Office","Office",48,82],["ground","B","WC","WC",59,85],
  ["ground","C","Classroom 001","CLASS ROOM 001",40,88],["ground","C","Classroom 002","CLASS ROOM 002",32,88],["ground","C","Classroom 003","CLASS ROOM 003",32,83],["ground","C","Classroom 004","CLASS ROOM 004",40,83],["ground","C","Workers Break","Workers Break",25,83],
  ["ground","D","Classroom 008","CLASS ROOM 008",29,72],["ground","D","Classroom 009","CLASS ROOM 009",38,72],["ground","D","Lounge","Lounge",45,72],["ground","D","Library","Library",54,72],["ground","D","Mosque","Mosque",60,72],["ground","D","Overhaul Shop 2","Overhaul Shop 2",83,74],
  ["ground","E","Offices","Offices",55,57],["ground","E","Lounge","Lounge",56,53],["ground","E","Avionics Shop","Avionics Shop",66,54],["ground","E","Hydraulic Shop","Hydraulic Shop",78,54],["ground","E","Mechanical Shop","Mechanical Shop",67,59],["ground","E","Instruments Area","Instruments Area",78,59],["ground","E","Welding Shop","Welding Shop",19,48],
  ["ground","F","Engine Overhaul Shop","Engine Overhaul Shop",23,25],["ground","F","Avionics Lab","Avionics Lab",25,17],["ground","F","Break Room","Break Room",30,16],["ground","F","Saudi Technical Office","Saudi Technical Office",31,23],["ground","F","Sheet Metal Shop","Sheet Metal Shop",22,8],
  ["ground","G","Aircraft Hanger","Aircraft Hanger",67,10],["ground","G","Parking Area","Parking Area",55,17],["ground","G","Lab SLC","Lab SLC",49,40],["ground","G","Single Propeller Aircraft","Single Propeller Aircraft",67,39],["ground","G","Cafeteria","Cafeteria",81,40],["ground","G","Gate","Gate",84,29],
  ["first","A","Classroom 101","CLASS ROOM 101",34,77],["first","A","Classroom 102","CLASS ROOM 102",42,77],["first","A","Classroom 103","CLASS ROOM 103",56,77],["first","A","Classroom 104","CLASS ROOM 104",65,77],
  ["first","B","Classroom 105","CLASS ROOM 105",55,64],["first","B","Classroom 106","CLASS ROOM 106",55,55],["first","B","Classroom 107","CLASS ROOM 107",55,47],["first","B","Classroom 108","CLASS ROOM 108",63,39],["first","B","Classroom 109","CLASS ROOM 109",54,39],["first","B","Classroom 110","CLASS ROOM 110",41,39],["first","B","Classroom 111","CLASS ROOM 111",32,39],["first","B","Classroom 112","CLASS ROOM 112",25,39],
  ["first","C","Classroom 113","CLASS ROOM 113",20,28],["first","C","Classroom 114","CLASS ROOM 114",20,24],["first","C","Classroom 115","CLASS ROOM 115",20,20],["first","C","Classroom 116","CLASS ROOM 116",24,16],["first","C","Classroom 117","CLASS ROOM 117",32,11],["first","C","Classroom 118","CLASS ROOM 118",27,11],["first","C","Classroom 119","CLASS ROOM 119",22,11],["first","C","Classroom 120","CLASS ROOM 120",17,11],["first","C","Classroom 121","CLASS ROOM 121",12,11],
  ["first","A","Room 122 SIC","122 SIC",51,88],["first","A","INST 1 123","INST #1 123",57,89],["first","A","INST 2 124","INST #2 124",69,89],["first","A","INST 3 125","INST #3 125",75,89],["first","A","Lounge 126","LOUNGE 126",81,88]
];
function clearAmtRoute(){
  if(amtRouteAnimationId)cancelAnimationFrame(amtRouteAnimationId);
  amtRouteAnimationId=null;
  const line=document.getElementById("amtRouteLine"),under=document.getElementById("amtRouteUnderlay"),dot=document.getElementById("amtRouteDot"),marker=document.getElementById("amtYouMarker"),plane=document.getElementById("amtPlaneMarker");
  [line,under].forEach(el=>{if(el){el.setAttribute("points","");el.style.opacity="0";}});
  if(dot)dot.style.opacity="0";if(marker)marker.style.display="none";if(plane)plane.style.display="none";
}
function renderAmtMap(){
  const floor=amtFloorData[amtCurrentFloor],img=document.getElementById("amtMapImage"),full=amtCurrentArea==="full";
  clearAmtRoute();img.src=full?floor.full:`assets/amt/sections/${amtCurrentFloor}_${amtCurrentArea}.png`;
  img.alt=full?`AMT School ${floor.title} complete map`:`AMT School ${floor.title} Area ${amtCurrentArea}`;img.dataset.full=String(full);
  document.getElementById("amtFloorTitle").textContent=floor.title;
  const mapCardFloor=document.getElementById("amtMapCardFloor");
  if(mapCardFloor)mapCardFloor.textContent=floor.title+" · AMT School";
  document.getElementById("amtViewHint").textContent=full?"Complete floor plan · choose a section or search for a room":"Section "+amtCurrentArea+" · double-click a destination to show its local route";
  document.getElementById("amtShowFull").classList.toggle("active",full);
  const backSections=document.getElementById("amtBackToAreas");
  if(backSections) backSections.hidden=full;
  document.getElementById("amtAreaChoices").innerHTML=floor.areas.map(area=>`<button type="button" data-amt-area="${area}" class="${amtCurrentArea===area?"active":""}">SECTION ${area}</button>`).join("");
  document.querySelectorAll("[data-amt-floor]").forEach(btn=>btn.classList.toggle("active",btn.dataset.amtFloor===amtCurrentFloor));
  const search=document.getElementById("amtRoomSearch"),results=document.getElementById("amtSearchResults");
  if(search)search.value="";if(results){results.innerHTML="";results.classList.remove("show");}
}
async function routeAmtToPoint(endPct){
  const img=document.getElementById("amtMapImage");
  if(!img.complete||!img.naturalWidth){showToast("Map is still loading. Try again in a moment.");return;}
  const start=amtCurrentFloor==="ground"?[62,90]:[49.5,39.5];
  const route=await model2YellowRoute(start,endPct,img);
  if(!route||route.length<2){showToast("No connected red corridor route was found from the selected start on this floor.");return;}
  clearAmtRoute();
  const pts=route.map(p=>p.join(",")).join(" "),under=document.getElementById("amtRouteUnderlay"),line=document.getElementById("amtRouteLine"),dot=document.getElementById("amtRouteDot"),marker=document.getElementById("amtYouMarker"),plane=document.getElementById("amtPlaneMarker");
  under.setAttribute("points",pts);line.setAttribute("points",pts);under.style.opacity=".35";line.style.opacity="1";
  dot.setAttribute("cx",route[0][0]);dot.setAttribute("cy",route[0][1]);dot.style.opacity="1";
  marker.style.left=route[0][0]+"%";marker.style.top=route[0][1]+"%";marker.style.display="block";
  plane.style.left=route[0][0]+"%";plane.style.top=route[0][1]+"%";plane.style.display="block";
  const duration=Math.min(9000,Math.max(3500,route.length*38)),started=performance.now();
  const frame=now=>{const t=Math.min(1,(now-started)/duration),pos=t*(route.length-1),i=Math.min(route.length-2,Math.floor(pos)),f=pos-i,a=route[i],b=route[i+1],x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f,angle=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI;dot.setAttribute("cx",x);dot.setAttribute("cy",y);plane.style.left=x+"%";plane.style.top=y+"%";plane.style.transform=`translate(-50%,-50%) rotate(${angle}deg)`;if(t<1)amtRouteAnimationId=requestAnimationFrame(frame);};
  amtRouteAnimationId=requestAnimationFrame(frame);showToast("AMT route calculated along the red corridor path.");
}
function setupAmtSearch(){
  const input=document.getElementById("amtRoomSearch"),results=document.getElementById("amtSearchResults");if(!input||input.dataset.ready)return;input.dataset.ready="1";
  const norm=s=>String(s||"").toLowerCase().replace(/[^a-z0-9\u0600-\u06ff]/g,"");
  const render=()=>{const q=norm(input.value);if(!q){results.innerHTML="";results.classList.remove("show");return;}
    const hits=amtRoomDirectory.filter(r=>norm(r[2]+" "+r[3]+" "+r[1]).includes(q)).slice(0,14);
    results.innerHTML=hits.map((r,i)=>`<button type="button" data-amt-result="${i}"><b>${r[2]}</b><small>${amtFloorData[r[0]].title} · AREA ${r[1]}</small></button>`).join("")||`<div class="amt-search-empty">No matching room or place found.</div>`;
    results._hits=hits;results.classList.add("show");};
  input.addEventListener("input",render);input.addEventListener("keydown",e=>{if(e.key==="Enter"){e.preventDefault();const hit=results._hits?.[0];if(hit)open(hit);else showToast("No matching AMT room or place found.");}if(e.key==="Escape")results.classList.remove("show");});
  function open(r){amtCurrentFloor=r[0];amtCurrentArea="full";renderAmtMap();input.value=r[2];const img=document.getElementById("amtMapImage");const go=()=>routeAmtToPoint([r[4],r[5]]);if(img.complete&&img.naturalWidth)go();else img.addEventListener("load",go,{once:true});}
  results.addEventListener("click",e=>{const btn=e.target.closest("[data-amt-result]");if(!btn)return;const hit=results._hits?.[Number(btn.dataset.amtResult)];if(hit)open(hit);});
  document.getElementById("amtSearchClear")?.addEventListener("click",()=>{input.value="";results.innerHTML="";results.classList.remove("show");input.focus();});
  document.addEventListener("click",e=>{if(!e.target.closest(".amt-search-wrap"))results.classList.remove("show");});
}
const amtMapFrame=document.getElementById("amtMapFrame");
amtMapFrame?.addEventListener("dblclick",async e=>{
  if(e.target.closest("button"))return;const img=document.getElementById("amtMapImage"),r=img.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)return;
  await routeAmtToPoint([Math.max(0,Math.min(100,(e.clientX-r.left)/r.width*100)),Math.max(0,Math.min(100,(e.clientY-r.top)/r.height*100))]);
});
document.querySelectorAll("[data-amt-floor]").forEach(btn=>btn.addEventListener("click",()=>{amtCurrentFloor=btn.dataset.amtFloor;amtCurrentArea="full";renderAmtMap();}));
document.getElementById("amtAreaChoices")?.addEventListener("click",e=>{const btn=e.target.closest("[data-amt-area]");if(!btn)return;amtCurrentArea=btn.dataset.amtArea;renderAmtMap();});
document.getElementById("amtShowFull")?.addEventListener("click",()=>{amtCurrentArea="full";renderAmtMap();});
document.getElementById("amtBackToAreas")?.addEventListener("click",()=>{amtCurrentArea="full";renderAmtMap();document.getElementById("amtAreaChoices")?.scrollIntoView({block:"nearest",behavior:"smooth"});});
document.getElementById("amtBackBtn")?.addEventListener("click",()=>{clearAmtRoute();showView("buildingSelectView");});
document.getElementById("mapExitToBuildings")?.addEventListener("click",()=>{window.__aeromapPreferredModel2Building=null;showView("buildingSelectView");});
setupAmtSearch();

function chooseCampusBuilding(choice){
  // The school has its own Model 2 experience with the original A–G / A–C
  // section selectors. Do not route it through the generic Building 1 map.
  if(choice === "psaa"){
    amtCurrentFloor = "ground";
    amtCurrentArea = "full";
    renderAmtMap();
    showView("amtMapView");
    return;
  }
  const modelSelector=$("#mapModelSelector");
  const buildingSelector=$("#buildingSelector");
  if(!modelSelector || !buildingSelector) return;
  window.__aeromapPreferredModel2Building=choice;
  modelSelector.value="new";
  modelSelector.dispatchEvent(new Event("change",{bubbles:true}));
  // renderAlternateModel populates the Model 2 options synchronously.
  if(buildingSelector.value!==choice){
    buildingSelector.value=choice;
    buildingSelector.dispatchEvent(new Event("change",{bubbles:true}));
  }
  showView("appView");
  $("#navigationPage")?.scrollIntoView({block:"start"});
  window.dispatchEvent(new Event("resize"));
}
$$("[data-campus-choice]").forEach(card=>{
  card.addEventListener("click",()=>chooseCampusBuilding(card.dataset.campusChoice));
});
setupAccountUI();
startAeroMap();
