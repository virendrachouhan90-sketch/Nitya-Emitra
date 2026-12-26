import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, collection, doc, setDoc, addDoc, onSnapshot, query, orderBy, serverTimestamp, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getStorage, ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";
import { firebaseConfig, SHOP } from "./firebase-config.js";
const configured = firebaseConfig.apiKey !== "PASTE_API_KEY";
let db,auth,storage,currentUser=null,isAdmin=false;
const $=id=>document.getElementById(id);
window.page=id=>{document.querySelectorAll('main section').forEach(s=>s.classList.add('hidden'));$(id).classList.remove('hidden');window.scrollTo(0,0)};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function status(t){$('conn').textContent=t}
function renderRates(rows){$('rateList').innerHTML=rows.length?rows.map(x=>`<div class="card row"><span>${esc(x.name)}</span><span class="price">₹${esc(x.price)}</span></div>`).join(''):'<div class="card muted">रेट जल्द अपडेट होंगे।</div>'}
function renderAds(rows){$('ads').innerHTML=rows.length?rows.map(x=>`<div class="card ad"><span class="pill">ADVERTISEMENT</span><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p>${x.imageUrl?`<img src="${x.imageUrl}" alt="विज्ञापन">`:''}</div>`).join(''):'<div class="card muted">अभी कोई नया विज्ञापन नहीं है।</div>'}
function renderPhotos(rows){let html=rows.map(x=>`<img src="${x.imageUrl}" alt="NITYA E-MITRA gallery">`).join('');$('galleryGrid').innerHTML=html||'<p class="muted">अभी फोटो उपलब्ध नहीं हैं।</p>';$('homeGallery').innerHTML=rows.slice(0,4).map(x=>`<img src="${x.imageUrl}" alt="Gallery">`).join('')}
function fail(e){alert(e?.message||'कुछ समस्या हुई। कृपया दोबारा कोशिश करें।')}
if(!configured){status('Setup बाकी');renderRates([['8 पासपोर्ट साइज फोटो',50],['जन आधार',70],['आधार कार्ड',50],['डॉक्यूमेंट लैमिनेशन',30],['PAN कार्ड आवेदन',200],['B/W प्रिंट (सिंगल)',10],['कलर प्रिंट (सिंगल)',15],['फोटोकॉपी (1 साइड)',2],['आधार / जन आधार फोटोकॉपी',3]].map(([name,price])=>({name,price})));renderAds([]);renderPhotos([]);$('ads').innerHTML='<div class="card notice">Firebase सेटअप पूरा होने के बाद लाइव विज्ञापन यहाँ दिखेंगे।</div>'; $('authBox').insertAdjacentHTML('beforeend','<p class="notice">अभी Firebase config भरा नहीं गया है। README में दिए निर्देश पूरे करें।</p>');}
else{
 const app=initializeApp(firebaseConfig);auth=getAuth(app);db=getFirestore(app);storage=getStorage(app);status('Connected');
 onSnapshot(query(collection(db,'ads'),orderBy('createdAt','desc')),s=>renderAds(s.docs.map(d=>({id:d.id,...d.data()}))),e=>status('Ads offline'));
 onSnapshot(query(collection(db,'rates'),orderBy('sortOrder')),s=>renderRates(s.docs.map(d=>({id:d.id,...d.data()}))),e=>status('Rates offline'));
 onSnapshot(query(collection(db,'gallery'),orderBy('createdAt','desc')),s=>renderPhotos(s.docs.map(d=>({id:d.id,...d.data()}))),e=>status('Gallery offline'));
 onSnapshot(doc(db,'settings','public'),s=>{if(s.exists())$('headline').textContent=s.data().headline||'✨ नए ऑफर और जरूरी अपडेट यहाँ देखें।'});
 onAuthStateChanged(auth,async u=>{currentUser=u;isAdmin=false;if(u){const a=await getDoc(doc(db,'admins',u.uid));isAdmin=a.exists()&&a.data().role==='admin'}$('authBox').classList.toggle('hidden',!!u&&isAdmin);$('adminBox').classList.toggle('hidden',!u||!isAdmin);$('adminWho').textContent=u?.email||'';if(u&&!isAdmin)alert('यह अकाउंट Admin के रूप में अधिकृत नहीं है।');});
}
window.signup=async()=>{try{await createUserWithEmailAndPassword(auth,$('email').value,$('password').value);alert('अकाउंट बन गया। अब Firebase Console में admins collection में इस UID को admin role दें।')}catch(e){fail(e)}};
window.login=async()=>{try{await signInWithEmailAndPassword(auth,$('email').value,$('password').value)}catch(e){fail(e)}};
window.logout=async()=>{try{await signOut(auth)}catch(e){fail(e)}};
async function upload(file,path){if(!file) return '';const r=ref(storage,path);await uploadBytes(r,file);return await getDownloadURL(r)}
window.publishAd=async()=>{try{if(!isAdmin)return alert('Admin login जरूरी है');let title=$('at').value.trim(),description=$('ad').value.trim();if(!title)return alert('शीर्षक लिखें');let imageUrl=await upload($('af').files[0],`ads/${Date.now()}-${$('af').files[0]?.name||'banner'}`);await addDoc(collection(db,'ads'),{title,description,imageUrl,createdAt:serverTimestamp(),createdBy:currentUser.uid});$('at').value='';$('ad').value='';$('af').value='';alert('विज्ञापन प्रकाशित हो गया।')}catch(e){fail(e)}};
window.publishRate=async()=>{try{if(!isAdmin)return;let name=$('rn').value.trim(),price=Number($('rp').value);if(!name||!Number.isFinite(price))return alert('सेवा और सही कीमत लिखें');await addDoc(collection(db,'rates'),{name,price,sortOrder:Date.now(),updatedAt:serverTimestamp()});$('rn').value='';$('rp').value='';}catch(e){fail(e)}};
window.publishPhoto=async()=>{try{if(!isAdmin)return;let f=$('gf').files[0];if(!f)return alert('फोटो चुनें');let imageUrl=await upload(f,`gallery/${Date.now()}-${f.name}`);await addDoc(collection(db,'gallery'),{imageUrl,createdAt:serverTimestamp(),createdBy:currentUser.uid});$('gf').value='';alert('फोटो अपलोड हो गई।')}catch(e){fail(e)}};
window.saveHeadline=async()=>{try{if(!isAdmin)return;await setDoc(doc(db,'settings','public'),{headline:$('hl').value.trim()||'✨ नए ऑफर और जरूरी अपडेट यहाँ देखें。'},{merge:true});alert('अपडेट हो गया')}catch(e){fail(e)}};
window.enquiry=()=>{let n=$('cn').value.trim(),p=$('cp').value.trim(),s=$('cs').value,m=$('cm').value.trim();if(!n||p.replace(/\D/g,'').length!==10)return alert('नाम और 10 अंकों का मोबाइल नंबर भरें');let msg=`NITYA E-MITRA Enquiry\nनाम: ${n}\nमोबाइल: ${p}\nसेवा: ${s}\nसंदेश: ${m}`;location.href=`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(msg)}`};
window.enableNotifications=async()=>{if(!('Notification'in window))return alert('इस ब्राउज़र में Notifications उपलब्ध नहीं हैं');let p=await Notification.requestPermission();alert(p==='granted'?'इस डिवाइस पर अनुमति मिल गई। Broadcast notifications के लिए FCM server setup बाकी है.':'Notification अनुमति नहीं मिली।')};
if('serviceWorker'in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
