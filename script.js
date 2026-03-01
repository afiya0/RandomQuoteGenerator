 const quoteText = document.querySelector(".text");
    const quoteAuthor = document.querySelector(".author");
    function getQuote() {
      fetch("quotes.json")
        .then((response) => response.json())
        .then((data) => {
          const randomIndex = Math.floor(Math.random() * data.length);
          quoteText.textContent = data[randomIndex].quote;
          quoteAuthor.textContent = data[randomIndex].author;
        })
        .catch((error) => console.error("Error:", error));
    }
    getQuote();