NITYA E-MITRA — COMPLETE ONLINE PROJECT (V2)

महत्वपूर्ण:
यह Firebase-ready source project है। इसे live करने के लिए Firebase project और hosting setup जरूरी है। इस ZIP में कोई APK नहीं है और कोई live server अभी चालू नहीं है।

फीचर्स:
- Customer side: Home, services, ads, live rates, photo gallery, WhatsApp enquiry, contact/map
- Admin side: Email/password login; ads, rates, gallery photos और headline publish
- Firestore realtime listeners: प्रकाशित सामग्री सभी visitors को live दिखाई देती है
- Firebase Storage: banner/gallery uploads
- Firestore/Storage security rules: केवल admins collection में role=admin वाले users को बदलाव की अनुमति
- PWA install support

SETUP (एक बार):
1. अपने Google account से https://console.firebase.google.com खोलें।
2. Add project दबाकर project name रखें: nitya-emitra-beawar
3. Project में Web App (</>) जोड़ें। Firebase config values public/firebase-config.js में भरें।
4. Authentication > Sign-in method > Email/Password enable करें।
5. Firestore Database बनाएं; Rules tab में firestore.rules की सामग्री publish करें।
6. Storage enable करें; Rules tab में storage.rules की सामग्री publish करें।
7. Firebase CLI install करें: npm install -g firebase-tools
8. Terminal में इस project folder में चलाएँ:
   firebase login
   firebase use --add
   firebase deploy --only hosting,firestore:rules,storage
9. Hosting URL Android Chrome में खोलें > menu ⋮ > Install app / Add to Home screen.

पहला Admin कैसे बनाएं:
1. Hosting URL पर Admin tab खोलें और अपना email/password देकर "पहली बार Admin बनाएँ" दबाएँ।
2. Firebase Console > Authentication > Users में अपने नए user का UID copy करें।
3. Firestore Database में collection `admins` बनाएं।
4. Document ID में वही UID रखें और field जोड़ें: role (string) = admin
5. अब app में Admin tab से login करें। Admin panel उपलब्ध होगा।

NOTIFICATIONS:
इस source में permission prompt है, लेकिन push broadcast service अभी configure नहीं है। सभी ग्राहक मोबाइलों तक notifications भेजने के लिए Firebase Cloud Messaging (FCM), VAPID key, service worker messaging और trusted server function जोड़ना होगा। केवल browser permission देने से broadcast नहीं होता।

APK:
यह package PWA है। HTTPS hosting के बाद Android Chrome से install किया जा सकता है। Native APK बनाने के लिए अलग Android Studio/Capacitor build और signing की जरूरत है।

SECURITY:
- Admin password किसी से साझा न करें।
- Firebase config web app में सामान्यतः visible होती है; सुरक्षा Firestore/Storage rules से आती है।
- Admin user को role देना केवल project owner को करना चाहिए।
- वास्तविक सरकारी शुल्क/पोर्टल उपलब्धता बदल सकती है; ऐप में दिखाई गई दरें दुकान की घोषित सेवा दरें हैं, सरकारी शुल्क की गारंटी नहीं।
