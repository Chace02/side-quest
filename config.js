// Which Firebase project holds the online saves. These two values are meant to be public:
// what protects each save is firestore.rules, which lets a player reach only their own.
window.SQ_FIREBASE = window.SQ_FIREBASE || { apiKey: '', projectId: '' };
