'use strict';

// Знайди всі елементи li.item всередині ul#categories.
// Виведи в консоль загальну кількість знайдених категорій.
// Перебери категорії циклом або методом forEach().
// У кожній категорії знайди <h2> і отримай його текст.
// Порахуй елементи <li> у вкладеному списку цієї категорії.
// Виведи назву та кількість елементів кожної категорії в консоль у тілі перебору.
// У файлі стилів оформи список категорій, картки, заголовки та вкладені
// елементи відповідно до макета.

const itemCategory = document.querySelectorAll('#categories .item');
console.log(`Number of categories: ${itemCategory.length}`);

itemCategory.forEach(item => {
  const categoryTitle = item.querySelector('h2').textContent;
  const elementsCount = item.querySelectorAll('ul li').length;

  console.log(`Category: ${categoryTitle}`);
  console.log(`Elements: ${elementsCount}`);
});
