const QUESTION_KEY="daily-question-state-v1",THEME_KEY="daily-question-theme-v1";
const questionEl=document.getElementById("question"),dateEl=document.getElementById("date-label"),skipButton=document.getElementById("skip-button"),wrap=document.getElementById("question-wrap"),counterEl=document.getElementById("counter"),themeToggle=document.getElementById("theme-toggle"),themeIcon=document.getElementById("theme-icon"),answerEl=document.getElementById("answer"),answerForm=document.getElementById("answer-form"),sampleAnswer=document.getElementById("sample-answer"),sampleAnswerText=document.getElementById("sample-answer-text"),submitButton=document.getElementById("submit-button");
let questions=[];

// These are examples, not "correct" answers. The visitor's own answer is never sent or saved.
const sampleResponses={
  preference:[
    "I'd choose the option that makes me happiest in the moment. Small preferences can say a lot about what we enjoy.",
    "It depends on my mood, but I'd go with the choice that feels the most meaningful rather than the most impressive."
  ],
  hypothetical:[
    "I'd take a little time to think it through, consider who might be affected, and then choose the option I'd feel good about afterward.",
    "I'd start with the simplest possibility and see where curiosity takes me. Sometimes the unexpected choice is the most interesting."
  ],
  memory:[
    "The details that stay with me are usually the small ones — a conversation, a place, or a moment that felt different at the time.",
    "I'd remember how it felt as much as what happened. Those are often the parts that make a memory meaningful."
  ],
  values:[
    "I'd try to be thoughtful, honest, and kind. I don't think there's always one perfect answer, but the intention behind a choice matters.",
    "I'd focus on what is fair and what helps people, while remembering that different people can see the same situation differently."
  ],
  creativity:[
    "I'd start with one interesting idea and build on it without worrying too much about getting it perfect. The first version is just a starting point.",
    "I'd combine something familiar with something unexpected. That's often where the most original ideas begin."
  ],
  general:[
    "There isn't one right answer. I'd look at what matters most in the situation, stay open to other perspectives, and choose what feels meaningful.",
    "My answer would probably change with time and experience. That's part of what makes questions like this worth thinking about."
  ]
};
function localDateKey(){const now=new Date(),y=now.getFullYear(),m=String(now.getMonth()+1).padStart(2,"0"),d=String(now.getDate()).padStart(2,"0");return `${y}-${m}-${d}`}
function readState(){try{return JSON.parse(localStorage.getItem(QUESTION_KEY))||{}}catch{return{}}}
function saveState(state){try{localStorage.setItem(QUESTION_KEY,JSON.stringify(state))}catch{}}
function randomIndex(excluded){const blocked=new Set(excluded),available=questions.map((_,i)=>i).filter(i=>!blocked.has(i));return available.length?available[Math.floor(Math.random()*available.length)]:Math.floor(Math.random()*questions.length)}
function hideSample(){sampleAnswer.hidden=true;sampleAnswerText.textContent="";if(answerEl)answerEl.value=""}
function showQuestion(index,animate=false){if(animate){wrap.classList.remove("changing");void wrap.offsetWidth;wrap.classList.add("changing")}questionEl.textContent=questions[index];hideSample();counterEl.textContent=`${questions.length.toLocaleString()} questions`;submitButton.disabled=false}
function startOrRestore(){const today=localDateKey(),state=readState();if(state.date===today&&Number.isInteger(state.current)&&questions[state.current]){showQuestion(state.current);return}const used=Array.isArray(state.used)?state.used:[],index=randomIndex(used);saveState({date:today,current:index,used:[...used,index]});showQuestion(index)}
function nextQuestion(){const state=readState(),used=Array.isArray(state.used)?state.used:[],index=randomIndex([...used,state.current]);saveState({date:localDateKey(),current:index,used:[...used,index]});showQuestion(index,true)}
function responseType(question){const q=question.toLowerCase();if(/favorite|favourite|prefer|choose|pick|best|like most|enjoy/.test(q))return"preference";if(/remember|memory|moment|past|childhood|experience/.test(q))return"memory";if(/imagine|what if|would you|could you|if you|superpower|dream/.test(q))return"hypothetical";if(/important|value|believe|fair|right thing|kind|trust|friendship|success/.test(q))return"values";if(/create|invent|design|write|build|art|idea|imagine/.test(q))return"creativity";return"general"}
function showSampleResponse(){if(!answerEl.value.trim()){answerEl.focus();answerEl.setCustomValidity("Write a little something first, or choose “I don't know”.");answerEl.reportValidity();return}answerEl.setCustomValidity("");const choices=sampleResponses[responseType(questionEl.textContent)]||sampleResponses.general;sampleAnswerText.textContent=choices[Math.floor(Math.random()*choices.length)];sampleAnswer.hidden=false;sampleAnswer.scrollIntoView({behavior:"smooth",block:"nearest"})}
function applyTheme(theme){document.documentElement.dataset.theme=theme;themeIcon.textContent=theme==="dark"?"☀":"☾";try{localStorage.setItem(THEME_KEY,theme)}catch{}}
themeToggle.addEventListener("click",()=>applyTheme(document.documentElement.dataset.theme==="dark"?"light":"dark"));skipButton.addEventListener("click",nextQuestion);answerForm.addEventListener("submit",event=>{event.preventDefault();showSampleResponse()});answerEl.addEventListener("input",()=>answerEl.setCustomValidity(""));
dateEl.textContent=new Intl.DateTimeFormat(undefined,{weekday:"long",month:"long",day:"numeric"}).format(new Date());applyTheme((()=>{try{return localStorage.getItem(THEME_KEY)||"light"}catch{return"light"}})());
fetch("questions.json").then(r=>{if(!r.ok)throw Error("Question list could not be loaded.");return r.json()}).then(data=>{if(!Array.isArray(data)||!data.length)throw Error("Question list is empty.");questions=data;startOrRestore()}).catch(()=>{questionEl.textContent="Couldn't load the questions. Try refreshing the page.";skipButton.disabled=true;submitButton.disabled=true;skipButton.style.opacity=".55"});
