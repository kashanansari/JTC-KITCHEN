// Scripts for firebase and firebase messaging
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

// Initialize the Firebase app in the service worker by passing the generated config
const firebaseConfig = {
  apiKey: "AIzaSyCPGrBB7zXW14ompkFhDs0zyN8u3RN53vE",
  authDomain: "jtc-pos.firebaseapp.com",
  projectId: "jtc-pos",
  storageBucket: "jtc-pos.appspot.com",
  messagingSenderId: "837126375756",
  appId: "1:837126375756:web:18170cc39d6366798327e9",
  measurementId: "G-NK222DXE4Y"
};

firebase.initializeApp(firebaseConfig);

// Retrieve firebase messaging
const messaging = firebase.messaging();

messaging.onMessage(function(payload) {
  console.log('Message', payload);

  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
  };

  self.registration.showNotification(notificationTitle,
    notificationOptions);
});
