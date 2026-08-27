const questions = [
  {
    category:"تحليل البيانات",
    icon:"01",
    text:"ما أول خطوة في تحليل البيانات؟",
    options:["رسم مخطط","تحديد سؤال واضح","كتابة تقرير"],
    answer:1,
    explanation:"البداية الصحيحة هي تحديد سؤال واضح يوجّه التحليل ويحدد ما الذي نبحث عنه."
  },
  {
    category:"اختيار الرسم",
    icon:"02",
    text:"ما الرسم الأفضل لمقارنة أنشطة مختلفة؟",
    options:["مخطط أعمدة","مخطط دائري دائمًا","لا نحتاج رسمًا"],
    answer:0,
    explanation:"مخطط الأعمدة مناسب للمقارنة الواضحة بين فئات مختلفة."
  },
  {
    category:"تنظيف البيانات",
    icon:"03",
    text:"بعد اكتشاف التكرار ماذا نفعل؟",
    options:["نتجاهله","نتحقق منه وننظمه","نزيده"],
    answer:1,
    explanation:"التكرار يحتاج إلى التحقق منه وتنظيم البيانات قبل الاعتماد على النتائج."
  },
  {
    category:"المحقق البياني",
    icon:"04",
    text:"أمامك تسجيل لأنشطة مختلفة. ما الرسم الأنسب لمقارنة الفئات؟",
    options:["مخطط دائري","مخطط أعمدة","خريطة"],
    answer:1,
    explanation:"الحل المعتمد في المثال: مخطط أعمدة، لأنه يجعل مقارنة الفئات مباشرة وواضحة."
  },
  {
    category:"المحقق البياني",
    icon:"05",
    text:"بالاعتماد على بيانات تسجيل الأنشطة، أي يوم سجّل أعلى عدد؟",
    options:["الأحد — 27","الثلاثاء — 33","الاثنين — 22","السبت — 18"],
    answer:1,
    explanation:"الثلاثاء هو الأعلى بـ 33 تسجيلًا."
  },
  {
    category:"قرار مبني على البيانات",
    icon:"06",
    text:"بعد اكتشاف أن الثلاثاء هو الأعلى تسجيلًا، ما القرار الأنسب؟",
    options:["إلغاء النشاط يوم الثلاثاء","دعم النشاط يوم الثلاثاء","تجاهل البيانات"],
    answer:1,
    explanation:"الاستنتاج في المادة: زيادة التسجيل يوم الثلاثاء تدعم قرار زيادة الدعم أو تكرار النشاط في هذا اليوم."
  }
];

let current=0, score=0, answered=false;

const $ = id => document.getElementById(id);

function showScreen(id){
  document.querySelectorAll(".screen").forEach(s=>s.classList.remove("active"));
  $(id).classList.add("active");
}

function startGame(){
  current=0; score=0; answered=false;
  $("score").textContent=score;
  showScreen("gameScreen");
  renderQuestion();
}

function renderQuestion(){
  const q=questions[current];
  answered=false;
  $("category").textContent=q.category;
  $("questionTitle").textContent=`القضية ${String(current+1).padStart(2,"0")}`;
  $("qIndex").textContent=String(current+1).padStart(2,"0");
  $("qIcon").textContent=q.icon;
  $("questionText").textContent=q.text;
  $("progressText").textContent=`القضية ${current+1} من ${questions.length}`;
  $("percent").textContent=`${Math.round(((current+1)/questions.length)*100)}%`;
  $("progressBar").style.width=`${((current+1)/questions.length)*100}%`;
  $("feedback").className="feedback";
  $("feedback").textContent="";
  $("nextBtn").disabled=true;
  $("dataEvidence").classList.toggle("show", current >= 4);
  $("nextBtn").innerHTML=current===questions.length-1 ? 'عرض النتيجة <span>←</span>' : 'القضية التالية <span>←</span>';

  const letters=["أ","ب","ج","د"];
  $("answers").innerHTML=q.options.map((opt,i)=>`
    <button class="answer" onclick="chooseAnswer(${i})">
      <span class="letter">${letters[i]}</span>
      <span>${opt}</span>
    </button>`).join("");
}

function chooseAnswer(selected){
  if(answered)return;
  answered=true;
  const q=questions[current];
  const buttons=[...document.querySelectorAll(".answer")];
  buttons.forEach(b=>b.classList.add("locked"));
  buttons[q.answer].classList.add("correct");

  if(selected===q.answer){
    score++;
    $("score").textContent=score;
    $("feedback").className="feedback good";
    $("feedback").textContent="✓ إجابة صحيحة — "+q.explanation;
  }else{
    buttons[selected].classList.add("wrong");
    $("feedback").className="feedback bad";
    $("feedback").textContent="✕ ليست الإجابة الصحيحة — "+q.explanation;
  }
  $("nextBtn").disabled=false;
}

function nextQuestion(){
  if(!answered)return;
  current++;
  if(current<questions.length) renderQuestion();
  else showResult();
}

function showResult(){
  $("finalScore").textContent=score;
  let msg="";
  if(score===6) msg="ممتاز! حللت القضايا كلها بدقة، وأثبت أن الأرقام عندك تتحول إلى قرارات.";
  else if(score>=4) msg="نتيجة قوية! عندك أساس ممتاز في قراءة البيانات واختيار التمثيل المناسب.";
  else if(score>=2) msg="بداية جيدة! راجع القضايا مرة ثانية واكتشف أين كانت الأدلة.";
  else msg="المحقق يحتاج جولة إضافية. ارجع للأدلة وحاول من جديد!";
  $("resultMessage").textContent=msg;
  showScreen("resultScreen");
}

function restartGame(){ startGame(); }
