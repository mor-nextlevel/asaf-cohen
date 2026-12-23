/* האפסייל של מדיג׳יי לאומן · the one button goes straight to the questionnaire (/apply).
   The questionnaire does not ask name, mail or phone. The DROP 21 form on the main page keeps
   them in this browser on the way to Cardcom (lp.js, "spacho_buyer"), so they ride along here. */
(function(d){
  var a=d.getElementById("toQuiz"); if(!a) return;
  var here=new URLSearchParams(location.search), qs=new URLSearchParams();
  try{
    var b=JSON.parse(localStorage.getItem("spacho_buyer")||"null");
    if(b&&Date.now()-b.at<48*36e5){ if(b.name)qs.set("name",b.name); if(b.email)qs.set("email",b.email); if(b.phone)qs.set("phone",b.phone); }
  }catch(e){}
  ["utm_source","utm_medium","utm_campaign","utm_content","utm_term","fbclid"].forEach(function(k){ if(here.get(k)) qs.set(k,here.get(k)); });
  qs.set("ref","drop21-upsell");
  a.href="/apply?"+qs.toString();
  a.addEventListener("click",function(){ try{ fbq("track","Lead"); }catch(_){} });
})(document);
