import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js';
import { getMessaging, onBackgroundMessage } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging.js';

// TODO: Replace with your Firebase project config from Firebase Console
const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  databaseURL: "https://YOUR_PROJECT-default-rtdb.firebaseio.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "",
  appId: ""
};

// TODO: Get VAPID key from Firebase Console → Cloud Messaging → Web configuration
const VAPID_KEY = "YOUR_FIREBASE_VAPID_KEY";

const app = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

onBackgroundMessage(messaging, (payload) => {
  const { roomId, opponentName, pinetLink } = payload.data || {};

  const notificationTitle = "Your turn in Pi Tic-Tac-Toe!";
  const notificationOptions = {
    body: `${opponentName || 'Opponent'} is waiting for your move in room ${roomId || ''}`,
    icon: 'https://cdn.minepi.com/favicon.ico',
    badge: 'https://cdn.minepi.com/favicon.ico',
    tag: `turn-${roomId || 'game'}`,
    requireInteraction: true,
    data: { url: pinetLink || '' }
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});

// Handle notification click — open the .pinet.com deep link
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = event.notification.data && event.notification.data.url
    ? event.notification.data.url
    : 'https://thiimoo.github.io/pi-tic-tac-toe/';

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url === url && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(url);
      }
    })
  );
});
