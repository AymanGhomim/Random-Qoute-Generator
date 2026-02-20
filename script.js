let quotes = [
  {
    text: "Be yourself; everyone else is already taken.",
    author: "Oscar Wilde",
  },
  {
    text: "So many books, so little time.",
    author: "Frank Zappa",
  },
  {
    text: "A room without books is like a body without a soul.",
    author: "Marcus Tullius Cicero",
  },
  {
    text: "You only live once, but if you do it right, once is enough.",
    author: "Mae West",
  },
  {
    text: "Be the change that you wish to see in the world.",
    author: "Mahatma Gandhi",
  },
  
];

let lastIndex = -1;

let quoteElement = document.getElementById("quote");
let authorElement = document.getElementById("author");
let button = document.getElementById("btn");

button.addEventListener("click", function () {
  let randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * quotes.length);
  } while (randomIndex === lastIndex);

  lastIndex = randomIndex;

  quoteElement.classList.remove("show");
  authorElement.classList.remove("show");

  quoteElement.classList.add("fade");
  authorElement.classList.add("fade");

  setTimeout(function () {
    quoteElement.innerHTML = `"${quotes[randomIndex].text}"`;
    authorElement.innerHTML = `— ${quotes[randomIndex].author}`;

    quoteElement.classList.remove("fade");
    authorElement.classList.remove("fade");

    quoteElement.classList.add("show");
    authorElement.classList.add("show");
  }, 200);
});
