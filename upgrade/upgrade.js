/* האפסייל של מדיג׳יי לאומן · page behaviour on top of lp.js and asaf.js. */
(function(d){
  var QUIZ="/apply", here=new URLSearchParams(location.search);

  /* "no thanks" goes on to the DROP 21 thank-you page. A preview of this page stays a preview there too, so no sale is counted. */
  if(here.has("preview")) d.querySelectorAll(".nothx").forEach(function(a){a.href="/thanks?preview";});

  /* the arrangement: the playhead runs the width of the timeline (same as /artist) */
  var daw=d.querySelector(".daw");
  function measure(){
    if(!daw) return;
    var t=daw.querySelector(".lane__time");
    if(t) daw.style.setProperty("--tw",t.getBoundingClientRect().width+"px");
  }
  measure(); window.addEventListener("resize",measure,{passive:true}); window.addEventListener("load",measure);

  /* the form: name, mail, phone, then on to the same questionnaire as /artist, marked as coming from here */
  d.querySelectorAll(".upform").forEach(function(f){
    var note=f.querySelector(".thanks");
    f.addEventListener("submit",function(e){
      e.preventDefault();
      if(!f.checkValidity()){f.reportValidity();return;}
      f.classList.add("sent");
      try{fbq("track","Lead");}catch(_){}
      note.textContent="עוברים לשאלון…";
      var qs=new URLSearchParams({name:f.name.value.trim(),email:f.email.value.trim(),phone:f.phone.value.trim()});
      ["utm_source","utm_medium","utm_campaign","utm_content","utm_term","fbclid"].forEach(function(k){if(here.get(k))qs.set(k,here.get(k));});
      qs.set("ref",here.get("ref")||"drop21-upsell");
      setTimeout(function(){location.href=QUIZ+"?"+qs.toString();},350);
    });
  });
})(document);
