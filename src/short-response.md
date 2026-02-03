# Short Response Questions

Answer the following questions in 2-4 sentences each. Be specific and use vocabulary from the lessons. Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

## Question 1: Loading JavaScript

Examine the HTML code below:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Button Clicker</title>
    <link rel="stylesheet" href="style.css" />
    <script src="index.js"></script>
  </head>
  <body>
    <h1>Button Clicker</h1>
    <button id="my-button">Click Me!</button>
  </body>
</html>
```

In the `index.js` file, they have the code:

```js
document.querySelector('#my-button').style.color = 'red';
```

But an error is thrown.

1. What is the error (be specific)?
2. Why does this error occur?
3. What can be done to fix it?

**Your Answer:**

- The error that is thrown is a **Type Error** that cannot read the properties of `.style` as it reads as `null`.
- This error occurs due to the script of `index.js` being ran *before* the button with the `#my-button` id is loaded on the page.
- This can be fixed by placing the `script` tag for the `index.js` file at the end of the `body` tag, rather than in the `head` tag. That way the JavaScript file will run *after* the body content has loaded. 

## Question 2: event.target vs event.currentTarget

Consider this HTML:

```html
<div id='button-container'>
  <button>Click Me</button>
</div>
```

And this JavaScript:

```js
const div = document.querySelector('#button-container');
div.addEventListener('click', (event) => {
  console.log(event.target);
  console.log(event.currentTarget);
});
```

When a user clicks the button, both `event.target` and `event.currentTarget` are logged. Explain what each property represents in this scenario and why they might be different.

**Your Answer:**

- The `event.target` here represents **the element that triggered the event**. In this case, clicking the button in the `button-container` caused the event.
- The `event.currentTarget` represents the element that **`addEventListener` is attached to**. Here, the event listener is **not** attached to the button itself, but rather the container it is in.
- Since the event listener is attached to the container, this gives the different result for `event.target` and `event.currentTarget`.

## Question 3: Creating Elements Dynamically

Look at the JavaScript code below that is attempting to create a product card dynamically and add it to the body.

```js
const product = {
  name: 'iPhone 17',
  price: 1099.99,
  img: './images/iphone17.png'
}

/* Desired structure: 
<div>
  <img src="./images/iphone17.png">
  <h3>iPhone 17</h3>
  <p>$1099.99</p>
</div>
*/

const productCard = document.createElement('div');
const productImage = document.createElement('img');
const productName = document.createElement('h3');
const productPrice = document.createElement('p');

productImage.src = product.img;
productName.textContent = product.name;
productPrice.textContent = `$${product.price}`;

document.body.append(productCard);
```

However, when the page loads and the code is executed, the user isn't able to see the image, product name or product price. What is the issue with this code?

**Your Answer:**

- The issue with the code is that even though the `productCard` div is being appended to the page's body, the product name, image and price are **never appended to the card** itself.
- To fix this, we can simply append the features of the card **before** the card is appended to the body as shown below:

```js
productCard.append(productImage, productName, productPrice);
```

## Question 4: Event Delegation and event.target.closest()

Consider this HTML:

```html
<ul id="todo-list">
  <li id="todo-1">
    <p class='description'>Walk the dog</p>
    <p class='is-complete'>✅</p>
  </li>
  <li id="todo-2">
    <p class='description'>Take out the trash</p>
    <p class='is-complete'>❌</p>
  </li>
  <li id="todo-3">
    <p class='description'>Wash the dishes</p>
    <p class='is-complete'>❌</p>
  </li>
</ul>
```

And this JavaScript:

```js
const todoList = document.querySelector('#todo-list');
todoList.addEventListener('click', (event) => {
  const clickedLi = event.target.closest('li');

  if (!clickedLi) return;

  clickedLi.querySelector('.is-complete').textContent = "✅";
});
```

1. What is the name for this approach to event handling? What is the alternative and why is this approach better?
2. Explain what the `event.target.closest('li')` method does and why it is essential to this approach.

**Your Answer:**

1. The name for this approach of event handling is **Event Delegation** as the parent element manages the listener, then we use  `event.target` to tell us which child element was clicked.  
2. What `event.target.closest('li')` does here is find the nearest `li` element to whichever element was clicked. For example, if the description was clicked, that item in the to-do list would still be marked as complete as it will find the `.is-complete` class through the `li` that is closest to the description. 

## Question 5: NodeList

Do some independent learning and reading about the `querySelectorAll()` method. Then, answer these questions:

1. What is the difference between `querySelectorAll()` and `querySelector()`. Give an example of when you would use `querySelectorAll()`.
2. What is the difference between a `NodeList` and an array? Why is it important to know this difference?

**Your Answer:**

1. The difference between `querySelectorAll()` and `querySelector()` is that `querySelectorAll()` will return *all* elements that match the query in a static NodeList, while `querySelector()` will only return the first element that matches the query. You would use `querySelectorAll()` for when you want all elements that belong to a certain class, or all of a certain type of element like a `p` or `li`. 
2. The difference between a `NodeList`and an array is that a `NodeList` is a collection of nodes that have been extracted from a document, while an array is an object that can hold a collection of different data types. It is important to know the difference because while both are a collection of data, a `NodeList` is only used for elements, while an array can be used for objects, numbers, etc. and can utilize methods like `.pop()` and `.push()`. 