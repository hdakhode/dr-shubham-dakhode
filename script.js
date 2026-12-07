
document.querySelectorAll(".menu").forEach(btn=>btn.addEventListener("click",()=>document.querySelector(".links").classList.toggle("open")));
document.querySelectorAll("form[data-contact]").forEach(form=>form.addEventListener("submit",e=>{
  e.preventDefault();
  const data=new FormData(form);
  const name=data.get("name"), email=data.get("email"), message=data.get("message");
  const subject=encodeURIComponent("Website enquiry from "+name);
  const body=encodeURIComponent("Name: "+name+"\nEmail: "+email+"\n\nMessage:\n"+message);
  window.location.href="mailto:drshubhamorthodoc@gmail.com?subject="+subject+"&body="+body;
  document.getElementById("form-status").textContent="Your email app should open with the enquiry prepared. Please press Send there.";
}));


document.querySelectorAll(".specialty-tabs").forEach(tablist => {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.dataset.panel)).filter(Boolean);
  function activate(tab) {
    tabs.forEach(item => {
      const selected = item === tab;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-selected", selected ? "true" : "false");
      item.tabIndex = selected ? 0 : -1;
    });
    panels.forEach(panel => { panel.hidden = panel.id !== tab.dataset.panel; });
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", event => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      let next = index;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      activate(tabs[next]);
      tabs[next].focus();
    });
  });
  tabs.forEach((tab, index) => { tab.tabIndex = index === 0 ? 0 : -1; });
});


/* Scroll reveal: progressive enhancement, including all pre-marked reveal elements */
const revealItems = document.querySelectorAll(
  ".reveal, main > section, .reference-specialty-card, .specialty-card, .tile, .timeline article, .contact-card, .form-card, .location-card, .reference-location-inner"
);
revealItems.forEach((item, index) => {
  item.classList.add("reveal");
  item.style.setProperty("--reveal-delay", `${(index % 4) * 85}ms`);
});

/* Only hide reveal elements after this script has successfully started.
   If JavaScript is unavailable, the page remains fully readable. */
document.documentElement.classList.add("js-reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      entry.target.classList.toggle("is-visible", entry.isIntersecting);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("is-visible"));
}

const panelHash = window.location.hash;
if (panelHash && document.querySelector(".specialty-tabs")) {
  const tab = document.querySelector(`[data-panel="${panelHash.slice(1)}"]`);
  if (tab) tab.click();
}

/* Condition explorer: content, accessible accordions and cross-fades */
const conditionData={"foot":[["Ankle Sprain","A stretch or tear of the ligaments that steady the ankle.","A sudden twist, awkward landing, uneven ground or change of direction during sport.","Pain, swelling, bruising, tenderness and difficulty bearing weight; the ankle may feel unstable.","The clinician asks how the injury happened and checks tenderness, movement and stability. X-rays may be used when a fracture is suspected; ultrasound or MRI may be considered for selected persistent or complex injuries.","assets/condition-ankle-sprain.svg"],["Foot & Ankle Fractures","A break in one or more bones of the foot or ankle.","A fall, direct impact, road accident, sports injury or repeated loading that causes a stress fracture.","Pain, swelling, bruising, tenderness and difficulty standing or walking. Some fractures cause visible deformity.","Assessment includes the injury history, skin and circulation checks, and examination. X-rays are usually the first imaging test; CT or MRI may be used for selected fractures."],["Achilles Tendon Problems","The Achilles tendon connects the calf muscles to the heel and helps push the foot down when walking or running.","A sudden increase in activity, forceful push-off, jumping, ageing-related tendon change or a sudden acceleration.","Pain or stiffness at the back of the heel or ankle, swelling, weakness when pushing off, or a sudden snap and difficulty standing on tiptoe with a rupture.","The clinician examines the tendon, calf strength and ability to push off. Ultrasound or MRI may help when the diagnosis or extent of injury is uncertain."],["Bunions (Hallux Valgus)","A bunion is a change in alignment at the base of the big toe, creating a prominence on the inner side of the foot.","Family tendency, foot shape, joint laxity and footwear that places pressure on the forefoot may contribute.","A bump near the big-toe joint, soreness, redness, swelling, stiffness or difficulty finding comfortable shoes.","Diagnosis is usually based on examination of foot shape, toe movement and symptoms. Weight-bearing foot X-rays help assess alignment and severity."],["Plantar Fasciitis","Irritation of the plantar fascia, a strong band of tissue running along the sole of the foot.","A sudden increase in walking or running, prolonged standing, tight calf muscles, foot mechanics and repetitive loading.","Heel pain, often strongest with the first steps in the morning or after sitting, which may ease as the foot warms up.","The clinician asks about the pattern of pain and examines the heel, arch and calf flexibility. Imaging is not always needed; X-ray or ultrasound may be considered if another cause is suspected."]],"knee":[["ACL Injury","A tear of the anterior cruciate ligament, which helps stabilise the knee.","A sudden pivot, abrupt stop, awkward landing or collision during sport.","A pop at injury, rapid swelling, pain and a feeling that the knee may give way.","The clinician checks the injury history, swelling and ligament stability. X-rays assess bone injury; MRI is commonly used to evaluate the ACL and associated structures."],["Meniscus Tear","A tear in the meniscus, the cushioning cartilage between the thigh bone and shin bone.","A twisting injury on a bent knee, deep squatting, or gradual age-related tissue change.","Joint-line pain, swelling, catching, clicking or difficulty fully bending or straightening the knee.","Assessment includes joint-line tenderness and movement tests. X-rays may check for arthritis or bone injury; MRI can help assess the meniscus."],["Kneecap Dislocation & Instability","The kneecap (patella) moves partly or completely out of its normal track.","A twist, direct impact, sports injury, shallow tracking groove or previous instability.","A visibly displaced kneecap during an episode, pain, swelling, apprehension or repeated giving-way sensations.","The clinician assesses alignment, tracking and ligament support. X-rays evaluate bone position; MRI may assess cartilage and supporting soft tissues."],["Knee Fractures","A break in the kneecap or the lower end of the thigh bone or upper end of the shin bone.","A fall directly onto the knee, road traffic collision, sports impact or weakened bone.","Pain, swelling, bruising, tenderness and difficulty straightening the knee or bearing weight.","The examination checks skin, circulation, sensation and extensor function. X-rays are initial imaging; CT may clarify complex fracture patterns."],["Knee Osteoarthritis","Gradual change and loss of joint cartilage with changes in the underlying bone and joint lining.","Ageing, previous injury, family tendency, higher joint loading or altered joint alignment.","Activity-related pain, stiffness after rest, swelling, reduced movement and sometimes a grinding sensation.","Diagnosis is based on symptom history and examination. Weight-bearing X-rays help assess joint-space change; MRI is not routinely required for typical osteoarthritis."]],"trauma":[["Upper & Lower Limb Fractures","A break in a bone of the arm, wrist, leg or around a joint.","Falls, road traffic accidents, sports collisions, direct blows or weakened bone.","Pain, swelling, bruising, deformity or inability to use the limb normally.","The clinician checks the injury, skin, circulation and nerves. X-rays are standard first-line imaging; CT may be used for complex or joint-involving fractures."],["Joint Dislocations","A joint dislocation occurs when the bones forming a joint are forced out of their normal position.","A fall, collision, twisting injury or high-energy impact.","Sudden severe pain, abnormal joint shape, swelling and inability to move the joint normally.","A prompt examination checks circulation and nerve function. X-rays usually confirm the dislocation and look for associated fractures; imaging may be repeated after reduction."],["Complex & Multiple Injuries","Injuries involving more than one bone, joint or body region, sometimes with significant soft-tissue damage.","High-energy events such as road traffic collisions, falls from height or major workplace injuries.","Symptoms vary and may include severe pain, swelling, deformity, bleeding or inability to move an injured area.","Assessment follows an emergency trauma approach, prioritising life-threatening problems. X-rays and CT scans are selected according to injury pattern and clinical stability."],["Soft-Tissue Injuries","Damage to muscles, tendons, ligaments or other tissues around a joint or limb.","Sudden overstretching, twisting, direct impact, repetitive loading or a sports injury.","Pain, swelling, bruising, weakness, reduced movement or joint instability.","The clinician examines the affected area and function. Ultrasound or MRI may be considered for suspected significant tendon or ligament injury."],["Open Fractures","A fracture associated with a wound that communicates with the broken bone, requiring urgent specialist care.","A high-energy impact, road traffic collision, industrial injury or severe fall.","A wound near the fracture, bleeding, pain, swelling or visible bone; nerve or circulation symptoms may also occur.","This is an emergency. Assessment includes urgent wound, circulation and nerve checks, X-rays and sometimes CT. Treatment decisions are made urgently by the trauma team."]]};
const areaIntro={"foot":["Primary area of focus","Foot & Ankle Surgery","The foot and ankle support body weight, balance and movement. Conditions affecting bones, joints, tendons and ligaments can make everyday activities such as standing and walking difficult."],"knee":["Additional specialisation","Knee Surgery","The knee joins the thigh bone, shin bone and kneecap. Ligaments, cartilage and tendons help it remain stable while you walk, bend, climb stairs and play sport."],"trauma":["Orthopaedic care","Orthopaedic Trauma","Orthopaedic trauma care focuses on injuries to bones, joints and supporting soft tissues, from everyday fractures to complex injuries after major accidents."]};


const conditionImages={
foot:[
["https://static.wixstatic.com/media/70ecb2_9547248e97354433a8b7a2fc5992dc54~mv2.png/v1/fill/w_980%2Ch_653%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/70ecb2_9547248e97354433a8b7a2fc5992dc54~mv2.png","Ankle ligament illustration — Advanced Health"],
["https://bmrat.org/public/journals/2/article_624_cover_en_US.jpg","Ankle fracture and X-ray illustration — Biomedical Research and Therapy"],
["https://www.vejthani.com/wp-content/uploads/2022/04/Achilles-tendon-rupture-2-1024x1024.jpg","Achilles tendon rupture illustration — Vejthani Hospital"],
["https://www.novanthealth.org/globalassets/image-field/2-medium-size-image/images-1424x978/asset-images/foot-medical-illustrations-bunion-bone-1424-978px.webp","Bunion anatomy illustration — Novant Health"],
["https://www.eastcoastpodiatry.sg/hs-fs/hubfs/East_coast_podiatry/heel-pain-causes.jpeg?height=720&name=heel-pain-causes.jpeg&width=1000","Plantar fascia illustration — East Coast Podiatry"]
],
knee:[
["https://commons.wikimedia.org/wiki/Special:FilePath/Knee_injuries.svg","Knee ligament and ACL injury illustration — InjuryMap, CC BY-SA 4.0"],
["https://commons.wikimedia.org/wiki/Special:FilePath/Knee_injuries.svg","Meniscus injury illustration — InjuryMap, CC BY-SA 4.0"],
["https://commons.wikimedia.org/wiki/Special:FilePath/Patellar_dislocation.svg","Patellar dislocation illustration — InjuryMap, CC BY-SA 4.0"],
["https://commons.wikimedia.org/wiki/Special:FilePath/Patellar_fracture.svg","Patellar fracture illustration — InjuryMap, CC BY-SA 4.0"],
["https://commons.wikimedia.org/wiki/Special:FilePath/Knee_joint_pain.svg","Knee osteoarthritis illustration — InjuryMap, CC BY-SA 4.0"]
],
trauma:[
["https://commons.wikimedia.org/wiki/Special:FilePath/Displaced_fracture.jpg","Displaced fracture image — Wikimedia Commons"],
["https://commons.wikimedia.org/wiki/Special:FilePath/Offene_Luxation.jpg","Open joint fracture-dislocation image — Xy01, Wikimedia Commons"],
["https://commons.wikimedia.org/wiki/Special:FilePath/Open_fracture_right_arm.jpg","Open fracture and soft-tissue injury image — Bobjgalindo, Wikimedia Commons"],
["https://commons.wikimedia.org/wiki/Special:FilePath/Knee_injuries.svg","Soft-tissue and ligament injury illustration — InjuryMap, CC BY-SA 4.0"],
["https://commons.wikimedia.org/wiki/Special:FilePath/Open_fracture_right_arm.jpg","Open fracture image — Bobjgalindo, Wikimedia Commons"]
]};
function renderConditions(){let n=0;Object.keys(conditionData).forEach(area=>{const grid=document.getElementById('grid-'+area);if(!grid)return;grid.innerHTML=conditionData[area].map((c,i)=>{const source=conditionImages[area]?.[i];const image=source?'<img class="condition-image" loading="lazy" src="'+source[0]+'" alt="Medical visual for '+c[0]+'" referrerpolicy="no-referrer">':'<span class="medical-art-fallback" aria-hidden="true">ORTHOPAEDIC CARE</span>';const credit=source?'<span class="image-credit">'+source[1]+'</span>':'';return '<article class="condition-card" style="--card-delay:'+i*65+'ms"><button type="button" class="condition-toggle" aria-expanded="false"><span class="condition-thumb">'+image+credit+'</span><span class="condition-summary"><span class="condition-number">0'+(i+1)+' · '+(area==='foot'?'FOOT &amp; ANKLE':area==='knee'?'KNEE SURGERY':'ORTHOPAEDIC TRAUMA')+'</span><strong>'+c[0]+'</strong><span class="condition-short">'+c[1]+'</span><span class="condition-more">Explore condition <b>＋</b></span></span></button><div class="condition-detail" hidden><div class="detail-inner"><div class="detail-block"><h4>Common causes</h4><p>'+c[2]+'</p></div><div class="detail-block"><h4>Common symptoms</h4><p>'+c[3]+'</p></div><div class="detail-block"><h4>How is it diagnosed?</h4><p>'+c[4]+'</p></div></div></div></article>';}).join('');grid.querySelectorAll('.condition-toggle').forEach(btn=>btn.addEventListener('click',()=>{const card=btn.closest('.condition-card'),detail=card.querySelector('.condition-detail'),opening=btn.getAttribute('aria-expanded')!=='true';grid.querySelectorAll('.condition-card').forEach(other=>{if(other!==card){other.classList.remove('expanded');other.querySelector('.condition-toggle').setAttribute('aria-expanded','false');other.querySelector('.condition-detail').hidden=true;}});btn.setAttribute('aria-expanded',String(opening));card.classList.toggle('expanded',opening);detail.hidden=!opening;}));});}
function setupConditionTabs(){const tabs=[...document.querySelectorAll('.specialty-tab[data-area]')];tabs.forEach(tab=>tab.addEventListener('click',()=>{const area=tab.dataset.area;tabs.forEach(t=>{t.classList.toggle('active',t===tab);t.setAttribute('aria-selected',String(t===tab));});document.querySelectorAll('.condition-panel').forEach(p=>{const active=p.id==='conditions-'+area;p.classList.toggle('active',active);p.hidden=!active;});const info=areaIntro[area],intro=document.getElementById('specialty-intro');intro.classList.remove('intro-visible');window.setTimeout(()=>{intro.innerHTML='<span class="panel-kicker">'+info[0]+'</span><h3>'+info[1]+'</h3><p>'+info[2]+'</p>';intro.classList.add('intro-visible');},120);}));}
if(document.getElementById('grid-foot')){renderConditions();setupConditionTabs();document.getElementById('specialty-intro').classList.add('intro-visible');}
