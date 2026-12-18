/* Doctor list used by the home page, the calculator and the doctor page. Edit this file only.
   Fill these when the clinic confirms them (nothing is shown for a field left empty):
     exp    = years of experience, as a number, e.g. 18
     langs  = languages spoken, e.g. ["English","Hindi"]
     spec   = areas they operate in: eyes, nose, face, breast, body, buttocks, hair, skin
     procs  = specific procedures, e.g. ["rhinoplasty","facelift"] (used to show "Specialises in ...")
     about  = a short bio
   A doctor with no spec filled in is shown for every procedure. Once spec is filled in, the calculator
   shows only the doctors who work in the chosen procedure's area. */
window.DOCTORS = [
  {"slug":"dr-rohit-krishna","name":"Dr. Rohit Krishna","degrees":"MBBS, MS (General Surgery), MCh (Plastic Surgery)","role":"Director, Plastic, Cosmetic & Reconstructive Surgery · Lajpat Nagar","photo":"https://trueartis.com/assets/images/doctors/dr-rohit.png","exp":"30+","langs":[],"spec":["face","nose","breast","body","hair"],"procs":["Rhinoplasty","Facelift","Breast","Liposuction","Tummy tuck","Gynecomastia","Hair","Chin","Lip"],"about":"Member of the All India Association of Plastic Surgeons and an international member of the American Society of Plastic Surgeons. He begins with each patient's concerns, anatomy and expectations, and plans for natural, proportionate results."},
  {"slug":"dr-ashutosh-misra","name":"Dr. Ashutosh Misra","degrees":"MBBS, MS (General Surgery), MCh (Plastic & Reconstructive Surgery)","role":"Senior Consultant, Plastic & Reconstructive Surgeon","photo":"https://trueartis.com/assets/images/doctors/dr-ashutosh.png","exp":"25+","langs":[],"spec":["eyes","nose","face","breast","body","hair"],"procs":["Rhinoplasty","Eyelid","Breast","Liposuction","Tummy tuck","Gynecomastia","Hair","Chin","Cheek","Lip"],"about":"Also treats reconstructive cases such as oral cancer and facial trauma. Member of IAAPS, APSI, ASI, IMA and the Association of Hair Restoration Surgeons–India."},
  {"slug":"dr-raman-sharma","name":"Dr. Raman Sharma","degrees":"MBBS, MS (Surgery), MCh (Plastic Surgery)","role":"Plastic, Cosmetic & Reconstructive Surgeon","photo":"https://trueartis.com/assets/images/doctors/dr-raman-sharma.png","exp":"19","langs":[],"spec":["face","breast","body","skin"],"procs":["Breast","Gynecomastia"],"about":"Reports All India Rank 1 in MCh Plastic Surgery. Advanced aesthetic training in the UK and Australia. Member of APSI, IAAPS, ASI, IMA and ISAPS."},
  {"slug":"dr-lipy-gupta","name":"Dr. Lipy Gupta","degrees":"MBBS, MD (Dermatology, Venereology & Leprosy)","role":"Senior Consultant, Dermatology, Cosmetology & Laser Specialist","photo":"https://trueartis.com/assets/images/doctors/dr-lipy-gupta.png","exp":"17+","langs":[],"spec":["skin","hair"],"procs":["Hair","Lip","Botox","Filler","Laser","PRP"],"about":"A dermatologist rather than a plastic surgeon, so she appears for skin and non-surgical treatments. Practises evidence-based dermatology alongside current aesthetic technology."},
  {"slug":"dr-hitesh-gupta","name":"Dr. Hitesh Gupta","degrees":"MBBS, MS (General Surgery), MCh (Plastic, Reconstructive & Burns Surgery, AIIMS), MRCS (England)","role":"Senior Consultant, Plastic & Cosmetic Surgeon","photo":"https://trueartis.com/assets/images/doctors/dr-hitesh.png","exp":"10+","langs":[],"spec":["eyes","nose","face","breast","body","hair"],"procs":["Rhinoplasty","Facelift","Eyelid","Breast","Liposuction","Tummy tuck","Gynecomastia","Hair","Chin","Lip"],"about":"Trained at UCMS and AIIMS New Delhi, with a fellowship in aesthetic surgery from IAAPS. Member of ISAPS, IAAPS, the Royal College of Surgeons (London) and the Delhi Medical Council."},
  {"slug":"dr-ritesh-bazaz","name":"Dr. Ritesh Bazaz","degrees":"MBBS, MS (General Surgery), MCh (Plastic Surgery, AIIMS New Delhi)","role":"Senior Consultant, Plastic & Reconstructive Surgeon","photo":"https://trueartis.com/assets/images/doctors/dr-ritesh.png","exp":"13+","langs":[],"spec":["eyes","nose","face","breast","body","hair","skin"],"procs":["Rhinoplasty","Facelift","Eyelid","Breast","Liposuction","Gynecomastia","Hair","Lip"],"about":"Member of ISAPS, IAAPS, the Delhi Medical Council and the Royal College of Surgeons (London)."},
  {"slug":"dr-charu-sharma","name":"Dr. Charu Sharma","degrees":"MBBS, MS (General Surgery), MCh (Plastic Surgery, gold medallist)","role":"Senior Consultant, Plastic, Cosmetic & Reconstructive Surgeon","photo":"https://trueartis.com/assets/images/doctors/dr-charu-sharma.png","exp":"20+","langs":[],"spec":["eyes","nose","face","breast","body","buttocks","hair"],"procs":["Rhinoplasty","Facelift","Eyelid","Blepharoplasty","Breast","Liposuction","Tummy tuck","Gynecomastia","Hair","Brazilian butt lift","Chin","Cheek","Lip","Arm lift","Thigh lift","Mommy makeover"],"about":"Gold medallist in MCh Plastic Surgery. Member of ISAPS, APSI and the Delhi Medical Association."},
  {"slug":"dr-itishree-gupta","name":"Dr. Itishree Gupta","degrees":"MBBS, DNB (Plastic Surgery)","role":"Senior Consultant, Plastic & Cosmetic Surgeon","photo":"https://trueartis.com/assets/images/doctors/dr-itishree.png","exp":"13+","langs":[],"spec":["eyes","nose","face","breast","body","skin"],"procs":["Rhinoplasty","Facelift","Eyelid","Breast","Liposuction","Tummy tuck","Gynecomastia","Lip","Mommy makeover"],"about":"Her reconstructive work includes trauma, burn, cancer-related and congenital cases."},
  {"slug":"dr-diksha-dixit","name":"Dr. Diksha Dixit","degrees":"MBBS, MS (General Surgery), MCh (Plastic Surgery, gold medallist)","role":"Senior Consultant, Plastic Surgeon","photo":"https://trueartis.com/assets/images/doctors/dr-diksha.png","exp":"20+","langs":[],"spec":["nose","face","breast","body","buttocks","hair"],"procs":["Rhinoplasty","Breast","Liposuction","Hair","Buttock","Otoplasty","Lip"],"about":"Life member of the Association of Plastic Surgeons of India, the Delhi Medical Association and IAAPS."}
];

/* ---- Full profile details (from the doctors' profile PDFs, Dec 2026) ----
   Used by doctor-detail.html. Fields:
     title, bio, education[], memberships[] (keys of window.MEMBERSHIPS), awards[], position,
     surgeries ("10,000+"), expertise[] (keys of window.EXPERTISE or plain text),
     cutout (portrait image), stories (before/after + Google reviews image),
     yt[] = words that identify this doctor in True Artis YouTube video titles/descriptions,
     videos[] = YouTube video IDs or links to always show (optional, e.g. "dQw4w9WgXcQ"). */
window.MEMBERSHIPS={
 asps:{n:"American Society of Plastic Surgeons",s:"ASPS",domain:"plasticsurgery.org",logo:"/assets/logos/asps.png"},
 isaps:{n:"International Society of Aesthetic Plastic Surgery",s:"ISAPS",domain:"isaps.org",logo:"/assets/logos/isaps.png"},
 iaaps:{n:"Indian Association of Aesthetic Plastic Surgeons",s:"IAAPS",domain:"iaaps.net",logo:"/assets/logos/iaaps.png"},
 aiaps:{n:"All India Association of Plastic Surgeons",s:"AIAPS",domain:""},
 apsi:{n:"Association of Plastic Surgeons of India",s:"APSI",domain:"apsi.in",logo:"/assets/logos/apsi.png"},
 asi:{n:"Association of Surgeons of India",s:"ASI",domain:"asiindia.org"},
 ima:{n:"Indian Medical Association",s:"IMA",domain:"ima-india.org",logo:"https://www.ima-india.org/ima/images/ima-new-logo-2024-2.jpg"},
 ahrs:{n:"Association of Hair Restoration Surgeons – India",s:"AHRS-India",domain:"",logo:"/assets/logos/ahrs.png"},
 dmc:{n:"Delhi Medical Council",s:"DMC",domain:"delhimedicalcouncil.org"},
 rcs:{n:"Royal College of Surgeons of England",s:"RCS",domain:"rcseng.ac.uk",logo:"https://www.rcseng.ac.uk/-/media/Images/RCS/System/royal-college-of-surgeons-of-england-logo-v2-transparent.png?h=186&w=438&la=en&hash=A118A418DB1EF248B30DFE97E32CDDAF"},
 dma:{n:"Delhi Medical Association",s:"DMA",domain:""},
 dpsi:{n:"Dallas Plastic Surgery Institute",s:"Dallas PSI",domain:""},
 dha:{n:"Dubai Health Authority (licensed)",s:"DHA",domain:"dha.gov.ae"}
};
/* To use your own logo files instead: save them as /public/assets/logos/<key>.png and set logo:"/assets/logos/<key>.png" above. */
window.EXPERTISE={
 rhinoplasty:{n:"Rhinoplasty",icon:"rhinoplasty",p:"primary-rhinoplasty"},
 liposuction:{n:"Liposuction",icon:"liposuction",p:"liposuction"},
 tummytuck:{n:"Tummy tuck",icon:"tummy-tuck",p:"tummy-tuck-and-abdominal-surgery"},
 facelift:{n:"Facelift",icon:"facelift",p:"facelift-and-lifting"},
 breastaug:{n:"Breast augmentation",icon:"breast-augmentation",p:"breast-augmentation"},
 breastred:{n:"Breast reduction",icon:"breast-reduction",p:"breast-lift-reduction-and-revision"},
 hair:{n:"Hair transplant",icon:"hair-transplant",p:"scalp-hair-transplant"},
 gyno:{n:"Gynecomastia",icon:"gynecomastia",p:"nipple-areola-and-male-chest"}
};
(function(){
var STD=["rhinoplasty","liposuction","tummytuck","facelift","breastaug","breastred","hair","gyno"],A="/assets/doctors/";
var P={
"dr-rohit-krishna":{title:"Plastic & Cosmetic Surgeon",position:"Director, Plastic & Cosmetic Surgery · TRUE ARTIS, Lajpat Nagar",exp:"30+",surgeries:"10,000+",
 bio:"Dr. Krishna's expertise covers all aspects of aesthetic and reconstructive surgery, with a special focus on facial plastic surgery, breast surgery, liposuction and body contouring. Patients consistently praise his compassionate approach, meticulous attention to detail and natural results. His practice is built on honesty, integrity and a dedication to excellence, and he aims to give every patient the latest, world-class cosmetic plastic surgery.",
 education:["MBBS","MS (General Surgery)","MCh (Plastic & Reconstructive Surgery)"],memberships:["aiaps","asps","isaps","dpsi"],awards:[],expertise:STD,yt:["rohit krishna","dr rohit","dr. rohit"]},
"dr-ashutosh-misra":{title:"Plastic & Cosmetic Surgeon",position:"Senior Consultant · TRUE ARTIS",exp:"25+",surgeries:"31,000+",
 bio:"Dr. Ashutosh Misra is a highly experienced plastic and reconstructive surgeon with more than two decades of experience in delivering safe, natural and refined results. He is known for his patient-centred approach, meticulous surgical skill and commitment to the highest standards of care, and he builds a personal treatment plan for every patient.",
 philosophy:"I believe in enhancing your natural beauty with precision, compassion and integrity. My goal is not just to change the way you look, but to transform the way you feel about yourself.",
 education:["MBBS","MS (General Surgery)","MCh (Plastic Surgery)","Advanced training in aesthetic & reconstructive surgery"],memberships:["iaaps","apsi","asi","ima","ahrs"],awards:[],expertise:STD,yt:["ashutosh misra","ashutosh"]},
"dr-charu-sharma":{title:"Plastic & Cosmetic Surgeon",position:"Senior Consultant · Fortis Hospital, Gurgaon",exp:"20+",surgeries:"15,000+",
 bio:"Dr. Charu Sharma is a plastic and cosmetic surgeon with over 20 years of experience in aesthetic and reconstructive surgery. A gold medallist in MCh Plastic Surgery with international training, she specialises in breast surgery, body contouring, hair transplantation and facial aesthetics.",
 education:["MBBS","MS (General Surgery)","MCh (Plastic Surgery) – Gold Medallist"],memberships:["isaps","apsi","dma"],awards:["Rajdhani Ratna Award","Mahila Gaurav Award","Mana Seva Samman Award","Founder & Director, Gorzeous Looks Cosmetic Surgery Clinic"],expertise:STD,yt:["charu sharma","dr charu","chaaru"]},
"dr-diksha-dixit":{title:"Plastic & Cosmetic Surgeon",position:"Senior Consultant, Plastic Surgeon · TRUE ARTIS",exp:"20+",surgeries:"6,200+",
 bio:"Dr. Diksha Dixit is a gold medallist plastic and aesthetic surgeon trained at VMMC & Safdarjung Hospital, New Delhi. With international fellowships in India, Germany and the USA, she specialises in body contouring, facial aesthetics, breast surgery and hair transplantation, with natural-looking results and a patient-focused approach.",
 education:["MBBS","MS (General Surgery)","MCh (Plastic Surgery)","Expert in FUE & FUT hair transplant surgery","Advanced training in non-surgical facial aesthetics & anti-ageing"],memberships:["apsi","iaaps","dma"],awards:["Gold Medallist, MCh Plastic Surgery","International fellowship training in the USA & Germany"],expertise:STD,yt:["diksha dixit","deeksha dixit","dr diksha","dr deeksha"]},
"dr-hitesh-gupta":{title:"Plastic & Cosmetic Surgeon",position:"Senior Consultant, Plastic & Cosmetic Surgeon · TRUE ARTIS",exp:"10+",surgeries:"6,000+",
 bio:"Trained at AIIMS New Delhi and MRCS-qualified from England, Dr. Hitesh Gupta is an expert in aesthetic and reconstructive surgery. With over 10 years of experience and a philosophy centred on natural beauty, he gives personal care and results that build confidence while respecting each patient's own features.",
 education:["MBBS","MS (General Surgery)","MCh (Plastic & Reconstructive Surgery), AIIMS New Delhi","MRCS (England)"],memberships:["isaps","iaaps","dmc","rcs"],awards:[],expertise:STD,yt:["hitesh gupta","dr hitesh"]},
"dr-itishree-gupta":{title:"Plastic & Cosmetic Surgeon",position:"Senior Consultant, Plastic & Cosmetic Surgeon · TRUE ARTIS",exp:"13+",surgeries:"6,000+",
 bio:"Dr. Itishree Gupta is a board-certified plastic surgeon who combines surgical precision with an artistic eye. Trained in plastic surgery at Medical Trust Hospital, Kochi, with experience at Medanta, Sir Ganga Ram and BLK-Max, she specialises in surgical and non-surgical aesthetics. She is a national trainer in Botox, dermal fillers and threads, and has been invited faculty at national and international conferences.",
 education:["MBBS","DNB (Plastic Surgery)"],memberships:["iaaps"],awards:["Scholastic Excellence Award, 1999–2004","High Distinction & Distinction awards, University of Wales international assessments","Junior & Senior Mathematics Olympiad recognition, Delhi, 2002","National Science Olympiad & National Mathematical Olympiad recognition, 2003"],expertise:STD,yt:["itishree gupta","dr itishree","itishree"]},
"dr-ritesh-bazaz":{title:"Plastic & Cosmetic Surgeon",position:"Senior Consultant, Plastic & Reconstructive Surgeon · TRUE ARTIS",exp:"13+",surgeries:"7,500+",
 bio:"With over 13 years of experience and super-speciality training in plastic surgery, Dr. Ritesh Bazaz is a trusted name in aesthetic and reconstructive care. Known for surgical precision and a patient-first philosophy, he delivers results that look natural, feel right and stand the test of time.",
 education:["MBBS","MS (General Surgery)","MCh (Plastic Surgery), AIIMS New Delhi","Expert in FUE & FUT hair transplant surgery","Advanced training in non-surgical facial aesthetics & anti-ageing"],memberships:["isaps","iaaps","dmc","rcs"],awards:[],expertise:STD,yt:["ritesh bazaz","dr ritesh"]},
"dr-raman-sharma":{title:"Cosmetic & Aesthetic Surgeon",position:"Plastic, Cosmetic & Reconstructive Surgeon · TRUE ARTIS",exp:"19",surgeries:"",cutout:"https://trueartis.com/assets/images/doctors/dr-raman-sharma.png",stories:"",
 bio:"Dr. Raman Sharma secured All India Rank 1 in MCh Plastic Surgery and has 19 years of overall experience. He has advanced aesthetic training from the UK and Australia and is an active researcher, treating breast, body, facial and non-surgical aesthetic concerns as well as burns, scars, hand surgery and microsurgery.",
 education:["MBBS","MS (Surgery)","MCh (Plastic Surgery) – All India Rank 1","Advanced aesthetic training, UK & Australia"],memberships:["apsi","iaaps","asi","ima","isaps"],awards:["Cooper Prize – Best Poster, APHS Congress"],
 expertise:[{n:"Breast surgery",icon:"breast-augmentation",p:"breast-augmentation"},{n:"Body contouring",icon:"liposuction",p:"liposuction"},{n:"Facial aesthetics",icon:"facelift",p:"facelift-and-lifting"},{n:"Gynecomastia",icon:"gynecomastia",p:"nipple-areola-and-male-chest"},{n:"Non-surgical aesthetics",p:"dermal-fillers-and-injectables"},{n:"Burn & scar care"},{n:"Hand & microsurgery"}],yt:["raman sharma","dr raman"]}
};
var NEW=[
 {slug:"dr-ravi-saroha",name:"Dr. (Maj)(Prof) Ravi Saroha",degrees:"MBBS, MS (General Surgery), DNB (Plastic Surgery)",role:"Senior Plastic & Cosmetic Surgeon",photo:A+"dr-ravi-saroha.webp",exp:"15+",langs:[],spec:["breast","body","face"],procs:["Liposuction","Gynecomastia","Breast","Tummy tuck","Rhinoplasty","Facelift","Hair"],
  about:"Board-certified plastic surgeon, former Major in the Indian Army and Professor of Plastic Surgery, with 13,000+ surgeries.",
  title:"Senior Plastic & Cosmetic Surgeon",position:"Senior Plastic & Cosmetic Surgeon · TRUE ARTIS",surgeries:"13,000+",
  bio:"Dr. (Maj)(Prof) Ravi Saroha is a board-certified plastic and cosmetic surgeon with 15+ years of experience and more than 13,000 surgeries. A former Major in the Indian Army and Professor of Plastic Surgery, he specialises in body contouring, gynecomastia, breast surgery and reconstructive procedures, with safe, precise and natural-looking results.",
  education:["MBBS","MS (General Surgery)","DNB (Plastic Surgery)","Former Major, Indian Army"],memberships:[],awards:["Chief of Defence Staff (CDS) Commendation","DGAFMS Commendation","Gold Medal – 7th World Congress of the Abdominal Compartment Society, Belgium"],expertise:STD,yt:["ravi saroha","dr ravi"]},
 {slug:"dr-mansi-dhende",name:"Dr. Mansi Dhende",degrees:"MBBS, MS (General Surgery), MCh (Aesthetic & Reconstructive Surgery)",role:"Plastic & Cosmetic Surgeon",photo:A+"dr-mansi-dhende.webp",exp:"11+",langs:[],spec:["face","breast","body","buttocks","hair","skin"],procs:["Breast","Mommy makeover","Liposuction","Tummy tuck","Hair","Facelift","Gynecomastia","Brazilian butt lift","Botox","Filler","Lip"],
  about:"Board-certified female plastic surgeon in Delhi NCR, specialising in breast, body and facial aesthetic surgery.",
  title:"Plastic & Cosmetic Surgeon",position:"Plastic & Cosmetic Surgeon · TRUE ARTIS, Delhi NCR",surgeries:"5,000+",
  bio:"Dr. Mansi Dhende is a board-certified female plastic surgeon in Delhi NCR with 11 years of experience in plastic, aesthetic and reconstructive surgery. She specialises in breast augmentation, reduction and lift, mommy makeovers, liposuction for men and women, tummy tuck, hair transplant, brow lift, facelift, body contouring, gynecomastia, buccal fat removal, dimple creation, buttock augmentation and female genital rejuvenation, as well as non-surgical treatments such as Botox, dermal fillers and thread lifts.",
  education:["MBBS","MS (General Surgery)","MCh (Aesthetic & Reconstructive Surgery)"],memberships:["iaaps"],awards:[],expertise:STD,stories:"",yt:["mansi dhende","dr mansi"]},
 {slug:"dr-sumeet-shinde",name:"Dr. Sumeet Shinde",degrees:"MDS (Oral & Maxillofacial Surgery), Fellowship in Facial Plastic & Reconstructive Surgery",role:"Facial Plastic & Reconstructive Surgeon",photo:A+"dr-sumeet-shinde.webp",exp:"6+",langs:[],spec:["nose","face","eyes","skin"],procs:["Rhinoplasty","Facelift","Blepharoplasty","Eyelid","Chin","Otoplasty","Botox","Filler"],
  about:"Facial plastic and reconstructive surgeon practising in India and Dubai.",
  title:"Facial Plastic & Reconstructive Surgeon",position:"Facial Plastic & Reconstructive Surgeon · practising in India & Dubai",surgeries:"",
  bio:"Dr. Sumeet Shinde is a facial plastic and reconstructive surgeon practising in India and Dubai. After his MDS in oral and maxillofacial surgery and a fellowship in facial plastic and reconstructive surgery, he treats cosmetic concerns of the face, nose, eyes, chin and ears, as well as complex reconstruction: jaw surgery, head and neck cancer surgery, facial trauma and microvascular reconstruction. His work is guided by precision, artistry and compassion.",
  education:["MDS (Oral & Maxillofacial Surgery)","Fellowship in Facial Plastic & Reconstructive Surgery"],memberships:[],awards:[],stories:"",
  expertise:[{n:"Rhinoplasty",icon:"rhinoplasty",p:"primary-rhinoplasty"},{n:"Facelift & neck lift",icon:"facelift",p:"facelift-and-lifting"},{n:"Blepharoplasty",p:"upper-and-lower-eyelid-surgery"},{n:"Genioplasty",p:"facial-contouring-and-fat-procedures"},{n:"Otoplasty",p:"lip-ear-and-other-facial-procedures"},{n:"Buccal fat removal",p:"facial-contouring-and-fat-procedures"},{n:"Botox & dermal fillers",p:"botulinum-toxin-botox"},{n:"Reconstructive surgery"},{n:"Orthognathic (jaw) surgery"},{n:"Head & neck onco surgery"},{n:"Facial trauma & microvascular reconstruction"}],yt:["sumeet shinde","dr sumeet"]}
];
window.DOCTORS.forEach(function(d){var x=P[d.slug];if(!x)return;
  if(!x.cutout)x.cutout=A+d.slug+".webp";if(x.stories===undefined)x.stories=A+d.slug+"-stories.jpg";Object.assign(d,x)});
NEW.forEach(function(d){d.cutout=d.photo;if(d.stories===undefined)d.stories=A+d.slug+"-stories.jpg";window.DOCTORS.push(d)});
/* Dr. Lipy Gupta (dermatologist) has no PDF yet; her page uses the short details above. */
})();
