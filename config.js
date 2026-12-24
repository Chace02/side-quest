// Which Firebase project holds the online saves. These two values are meant to be public:
// what protects each save is firestore.rules, which lets a player reach only their own.
window.SQ_FIREBASE = window.SQ_FIREBASE || { apiKey: 'AIzaSyCKeJJdIga9rcrb3JQB_aHaenpFPV2Nzik', projectId: 'gen-lang-client-0723254835' };
// The game's own address. The old one on github.io sends people here.
window.SQ_HOME = window.SQ_HOME || 'https://restawhile.web.app';
