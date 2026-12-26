const questions = [
  {en:"When did the Constitution of India come into force?",ml:"ഇന്ത്യൻ ഭരണഘടന പ്രാബല്യത്തിൽ വന്നത് എന്നാണ്?",options:["15 August 1947","26 January 1950","26 November 1949","2 October 1950"],mlOptions:["1947 ഓഗസ്റ്റ് 15","1950 ജനുവരി 26","1949 നവംബർ 26","1950 ഒക്ടോബർ 2"],answer:1,explain:"The Constitution came into force on 26 January 1950. 26 November is observed as Constitution Day because the Constituent Assembly adopted it on that date.",mlExplain:"1950 ജനുവരി 26-നാണ് ഭരണഘടന പ്രാബല്യത്തിൽ വന്നത്. 1949 നവംബർ 26-ന് ഭരണഘടനാ നിർമ്മാണസഭ ഇത് അംഗീകരിച്ചു."},
  {en:"Who was the Chairman of the Drafting Committee of the Constituent Assembly?",ml:"ഭരണഘടനാ നിർമ്മാണസഭയുടെ കരട് സമിതിയുടെ അധ്യക്ഷൻ ആരായിരുന്നു?",options:["Jawaharlal Nehru","Dr. B. R. Ambedkar","Dr. Rajendra Prasad","Sardar Vallabhbhai Patel"],mlOptions:["ജവഹർലാൽ നെഹ്റു","ഡോ. ബി. ആർ. അംബേദ്കർ","ഡോ. രാജേന്ദ്ര പ്രസാദ്","സർദാർ വല്ലഭായ് പട്ടേൽ"],answer:1,explain:"Dr. B. R. Ambedkar chaired the Drafting Committee.",mlExplain:"കരട് സമിതിയുടെ അധ്യക്ഷൻ ഡോ. ബി. ആർ. അംബേദ്കർ ആയിരുന്നു."},
  {en:"How many Fundamental Duties are listed in the Constitution at present?",ml:"നിലവിൽ ഭരണഘടനയിൽ എത്ര മൗലിക കടമകളാണുള്ളത്?",options:["10","11","12","9"],mlOptions:["10","11","12","9"],answer:1,explain:"There are 11 Fundamental Duties in Article 51A.",mlExplain:"അനുച്ഛേദം 51A-യിൽ 11 മൗലിക കടമകളുണ്ട്."},
  {en:"Which Part of the Constitution deals with Fundamental Rights?",ml:"മൗലികാവകാശങ്ങൾ ഭരണഘടനയുടെ ഏത് ഭാഗത്തിലാണ് ഉൾപ്പെടുത്തിയിരിക്കുന്നത്?",options:["Part II","Part III","Part IV","Part IVA"],mlOptions:["ഭാഗം II","ഭാഗം III","ഭാഗം IV","ഭാഗം IVA"],answer:1,explain:"Fundamental Rights are contained in Part III (Articles 12–35).",mlExplain:"മൗലികാവകാശങ്ങൾ ഭാഗം III-ലാണ് (അനുച്ഛേദങ്ങൾ 12–35)."},
  {en:"Who is the constitutional head of the Union of India?",ml:"ഇന്ത്യൻ യൂണിയന്റെ ഭരണഘടനാപരമായ തലവൻ ആര്?",options:["Prime Minister","Chief Justice of India","President","Home Minister"],mlOptions:["പ്രധാനമന്ത്രി","ഇന്ത്യയുടെ ചീഫ് ജസ്റ്റിസ്","രാഷ്ട്രപതി","ആഭ്യന്തര മന്ത്രി"],answer:2,explain:"The President is the constitutional head of the Union. The executive power of the Union is vested in the President under Article 53.",mlExplain:"ഇന്ത്യൻ യൂണിയന്റെ ഭരണഘടനാപരമായ തലവൻ രാഷ്ട്രപതിയാണ്. അനുച്ഛേദം 53 പ്രകാരം കേന്ദ്രത്തിന്റെ കാര്യനിർവഹണ അധികാരം രാഷ്ട്രപതിയിൽ നിക്ഷിപ്തമാണ്."}
];
const copy = {
 en:{eyebrow:"LEARN • PRACTISE • IMPROVE",heading:"Prepare smarter for Kerala PSC.",intro:"Practise one question at a time, understand the explanation and build confidence.",practice:"PRACTICE SESSION",next:"Next question",restart:"Restart",question:"Question",of:"of",note:"Learning note",noteText:"These are sample practice questions for demonstration, not verified previous-year questions or official Kerala PSC answer keys.",correct:"Correct! ",wrong:"Not quite. ",score:"Session complete! Your score: "},
 ml:{eyebrow:"പഠിക്കൂ • പരിശീലിക്കൂ • മുന്നേറൂ",heading:"കേരള PSC പരീക്ഷയ്ക്ക് മികച്ച തയ്യാറെടുപ്പ്.",intro:"ഓരോ ചോദ്യവും പരിശീലിക്കൂ, വിശദീകരണം മനസ്സിലാക്കൂ, ആത്മവിശ്വാസം വളർത്തൂ.",practice:"പരിശീലന സെഷൻ",next:"അടുത്ത ചോദ്യം",restart:"വീണ്ടും തുടങ്ങുക",question:"ചോദ്യം",of:"ൽ",note:"പഠനക്കുറിപ്പ്",noteText:"ഇവ മാതൃകാ പരിശീലന ചോദ്യങ്ങളാണ്. സ്ഥിരീകരിച്ച മുൻവർഷ ചോദ്യങ്ങളോ ഔദ്യോഗിക കേരള PSC ഉത്തരസൂചികയോ അല്ല.",correct:"ശരി! ",wrong:"ഉത്തരം ശരിയല്ല. ",score:"പരിശീലനം പൂർത്തിയായി! നിങ്ങളുടെ സ്കോർ: "}
};
let lang="en", index=0, score=0, chosen=false;
const $=id=>document.getElementById(id);
function render(){
 const q=questions[index], c=copy[lang];
 $("eyebrow").textContent=c.eyebrow;$("heading").textContent=c.heading;$("intro").textContent=c.intro;
 $("practiceLabel").textContent=c.practice;$("topicTitle").textContent=lang==="en"?"Indian Constitution":"ഇന്ത്യൻ ഭരണഘടന";
 $("counter").textContent=`${c.question} ${index+1} / ${questions.length}`;
 $("progressBar").style.width=((index+1)/questions.length*100)+"%";
 $("question").textContent=lang==="en"?q.en:q.ml;
 $("answers").innerHTML="";$("feedback").textContent="";$("feedback").className="feedback";
 (lang==="en"?q.options:q.mlOptions).forEach((option,i)=>{
   const b=document.createElement("button");b.className="answer";b.type="button";b.textContent=String.fromCharCode(65+i)+". "+option;
   b.addEventListener("click",()=>choose(i));$("answers").appendChild(b);
 });
 $("nextBtn").disabled=true;$("nextBtn").textContent=index===questions.length-1?(lang==="en"?"See result":"ഫലം കാണുക"):c.next;
 $("restartBtn").textContent=c.restart;$("noteTitle").textContent=c.note;$("noteText").textContent=c.noteText;
 $("languageBtn").textContent=lang==="en"?"മലയാളം":"English";
}
function choose(i){
 if(chosen)return;chosen=true;const q=questions[index],ok=i===q.answer;if(ok)score++;
 [...$("answers").children].forEach((b,n)=>{b.disabled=true;if(n===q.answer)b.classList.add("correct");else if(n===i)b.classList.add("wrong");});
 const f=$("feedback");f.className="feedback "+(ok?"good":"bad");
 f.textContent=(ok?copy[lang].correct:copy[lang].wrong)+(lang==="en"?q.explain:q.mlExplain);
 $("nextBtn").disabled=false;
}
$("nextBtn").addEventListener("click",()=>{
 if(!chosen)return;
 if(index<questions.length-1){index++;chosen=false;render();}
 else{
  $("question").textContent=copy[lang].score+score+" / "+questions.length;
  $("answers").innerHTML="";$("feedback").textContent=lang==="en"?"You can restart to practise again.":"വീണ്ടും പരിശീലിക്കാൻ Restart അമർത്തുക.";
  $("nextBtn").disabled=true;$("progressBar").style.width="100%";
 }
});
$("restartBtn").addEventListener("click",()=>{index=0;score=0;chosen=false;render();});
$("languageBtn").addEventListener("click",()=>{lang=lang==="en"?"ml":"en";render();});
render();
