importScripts(
  "https://www.gstatic.com/firebasejs/11.0.0/firebase-app-compat.js",
);
importScripts(
  "https://www.gstatic.com/firebasejs/11.0.0/firebase-messaging-compat.js",
);

firebase.initializeApp({
  apiKey: "AIzaSyDEu2WEVheyelwrttFH6XGLlL8ISv7GJ18",
  authDomain: "push-notification-5a002.firebaseapp.com",
  projectId: "push-notification-5a002",
  storageBucket: "push-notification-5a002.firebasestorage.app",
  messagingSenderId: "1053220660738",
  appId: "1:1053220660738:web:b884b29cf03f8d8cabe91b",
  measurementId: "G-J8DJKZJYJ4",
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(() =>
  self.clients
    .matchAll({ type: "window", includeUncontrolled: true })
    .then((clients) =>
      clients.forEach((client) =>
        client.postMessage({ type: "NEW_NOTIFICATION" }),
      ),
    ),
);
