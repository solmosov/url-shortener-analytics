importScripts(
  "https://www.gstatic.com/firebasejs/11.0.0/firebase-app-compat.js",
);
importScripts(
  "https://www.gstatic.com/firebasejs/11.0.0/firebase-messaging-compat.js",
);

const params = new URL(self.location.href).searchParams;

firebase.initializeApp({
  apiKey: params.get("apiKey"),
  authDomain: params.get("authDomain"),
  projectId: params.get("projectId"),
  storageBucket: params.get("storageBucket"),
  messagingSenderId: params.get("messagingSenderId"),
  appId: params.get("appId"),
  measurementId: params.get("measurementId")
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