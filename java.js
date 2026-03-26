import { createDomElement, setUserInfoCookie, saveUserInfo, getUserInfo  } from "./main.js"

// #1 
const container = document.body // В якості прикладу використовуємо body як контейнер
console.log(createDomElement('p', 'This paragraph has been added to the specified container.', container))

// #2 
setUserInfoCookie('language', 'en');
console.log ('Cookie saved')

// #3 
saveUserInfo('username', 'JohnDoe');
console.log(getUserInfo('username')); // Виведе: JohnDoe
