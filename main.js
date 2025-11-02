const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");
  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

// Search functionality
const navSearch = document.getElementById("nav-search");
const searchInputField = document.getElementById("searchInputField");
const searchIconBtn = document.getElementById("searchIconBtn");
const searchResultsContainer = document.getElementById("searchResultsContainer");

const sneakerData = [
    { name: "ASICS GEL KAYANO-14", price: "₹14,000", img: "assets/product-1.png", keywords: ["asics", "gel", "kayano", "kayano-14", "running", "silver", "grey"] },
    { name: "AIR JORDAN ONE", price: "₹34,000", img: "assets/product-2.png", keywords: ["nike", "air jordan", "jordan 1", "one", "basketball", "high top", "blue", "black", "white"] },
    { name: "NEWBALANCE 530", price: "₹8,000", img: "assets/product-3.png", keywords: ["newbalance", "nb", "530", "lifestyle", "retro", "white", "grey", "silver"] },
    { name: "NEWBALANCE RUNNER", price: "₹14,000", img: "assets/product-4.png", keywords: ["newbalance", "nb", "runner", "running", "green", "grey", "training"] },
    { name: "NEWBALANCE 1906R", price: "₹18,000", img: "assets/product-5.png", keywords: ["newbalance", "nb", "1906r", "lifestyle", "retro", "grey", "silver", "tech"] },
    { name: "NEWBALANCE PP 2002R", price: "₹24,000", img: "assets/product-6.png", keywords: ["newbalance", "nb", "pp 2002r", "2002r", "protection pack", "grey", "lifestyle", "suede"] }
];

if (searchIconBtn && navSearch && searchInputField) {
    searchIconBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        navSearch.classList.toggle("open");
        if (navSearch.classList.contains("open")) {
            searchInputField.focus();
        } else {
            searchInputField.value = "";
            clearSearchResults();
        }
    });

    searchInputField.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent navSearch toggle if already open
        if (!navSearch.classList.contains('open')) {
            navSearch.classList.add('open');
            searchInputField.focus();
        }
    });

    searchInputField.addEventListener("keydown", function(event) {
        if (event.key === "Enter") {
            event.preventDefault();
            const query = searchInputField.value.trim().toLowerCase();
            if (query) {
                performSearch(query);
            } else {
                clearSearchResults();
            }
        }
    });
    
    // Optional: Real-time search or clear on empty
    // searchInputField.addEventListener("input", function() {
    //     const query = searchInputField.value.trim().toLowerCase();
    //     if (query) {
    //         performSearch(query);
    //     } else {
    //         clearSearchResults();
    //     }
    // });
}

function performSearch(query) {
    const queryTerms = query.split(" ").filter(term => term.length > 0);
    const filteredSneakers = sneakerData.filter(sneaker => {
        const searchableText = (sneaker.name.toLowerCase() + " " + sneaker.keywords.join(" ")).toLowerCase();
        return queryTerms.every(term => searchableText.includes(term));
    });
    displayResults(filteredSneakers);
}

function displayResults(results) {
    if (!searchResultsContainer) return;
    searchResultsContainer.innerHTML = ""; 

    if (results.length > 0) {
        const ul = document.createElement("ul");
        ul.className = "search-results-list";
        results.forEach(sneaker => {
            const li = document.createElement("li");
            li.className = "search-result-item";
            li.innerHTML = `
                <img src="${sneaker.img}" alt="${sneaker.name}">
                <div>
                    <strong>${sneaker.name}</strong>
                    <span>${sneaker.price}</span>
                </div>
            `;
            // Example: Scroll to product section on click (if products have IDs or can be found)
            li.onclick = () => {
                alert(`You selected ${sneaker.name}. Navigation to product page/section can be implemented here.`);
                clearSearchResults();
                searchInputField.value = "";
                if (navSearch.classList.contains("open")) {
                    navSearch.classList.remove("open");
                }
            };
            ul.appendChild(li);
        });
        searchResultsContainer.appendChild(ul);
        searchResultsContainer.style.display = "block";
    } else if (searchInputField.value.trim() !== "") {
        searchResultsContainer.innerHTML = "<p>No sneakers found.</p>";
        searchResultsContainer.style.display = "block";
    } else {
        searchResultsContainer.style.display = "none";
    }
}

function clearSearchResults() {
    if (searchResultsContainer) {
        searchResultsContainer.innerHTML = "";
        searchResultsContainer.style.display = "none";
    }
}

document.addEventListener("click", function(event) {
    if (navSearch && searchResultsContainer) {
        // Check if the click is outside the navSearch parent and outside the results container
        const isClickInsideSearchParent = navSearch.contains(event.target);
        // Note: searchResultsContainer is already a child of navSearch, so isClickInsideSearchParent covers it.
        // However, for clarity or if it were positioned elsewhere:
        // const isClickInsideResults = searchResultsContainer.contains(event.target);

        if (!isClickInsideSearchParent && searchResultsContainer.style.display === "block") {
            clearSearchResults();
            // Optionally, also close the search bar if it's open
            // if (navSearch.classList.contains("open")) {
            //     navSearch.classList.remove("open");
            //     searchInputField.value = "";
            // }
        }
    }
});


// ScrollReveal and Swiper initialization
const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

ScrollReveal().reveal(".header__image img", {
  ...scrollRevealOption,
  origin: "right",
});
ScrollReveal().reveal(".header__content div", {
  duration: 2000, // This was 20000, likely a typo, changed to 2000
  delay: 500,
});
ScrollReveal().reveal(".header__content h1", {
  ...scrollRevealOption,
  delay: 1000, // Adjusted delays for better sequence
});
ScrollReveal().reveal(".header__content p", {
  ...scrollRevealOption,
  delay: 1500, // Adjusted delays
});

ScrollReveal().reveal(".deals__card", {
  ...scrollRevealOption,
  interval: 500, // Adjusted interval
});

ScrollReveal().reveal(".about__image img", {
  ...scrollRevealOption,
  origin: "bottom", // This was 'left', changing to bottom for consistency or as per visual
});
ScrollReveal().reveal(".about__card", {
  duration: 1000, // Adjusted duration
  interval: 300,  // Adjusted interval
  delay: 500,     // Adjusted delay
});

const swiper = new Swiper(".swiper", {
  loop: true,
  autoplay: { // Added autoplay for better user experience
    delay: 4000,
    disableOnInteraction: false,
  },
  pagination: { // Added pagination for swiper
    el: '.swiper-pagination',
    clickable: true,
  },
  navigation: { // Added navigation buttons for swiper
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
});

// Chatbot functionality
function sendMessage() {
  const userInputElement = document.getElementById("userInput");
  const chatlog = document.getElementById("chatlog");

  if (!userInputElement || !chatlog) {
    console.error("Chatbot elements not found.");
    return;
  }

  const message = userInputElement.value.trim();
  if (!message) return;

  const userDiv = document.createElement("div");
  userDiv.textContent = "You: " + message;
  chatlog.appendChild(userDiv);

  const response = getSneakerBotResponse(message);
  const botDiv = document.createElement("div");
  botDiv.textContent = "Bot: " + response;
  chatlog.appendChild(botDiv);

  userInputElement.value = "";
  chatlog.scrollTop = chatlog.scrollHeight;
}

function getSneakerBotResponse(message) {
  message = message.toLowerCase();
  if (message.includes("best sneakers") || message.includes("recommend")) {
    return "I recommend Nike Air Max, Adidas Ultraboost, or New Balance 550 for general popularity! You can also use the search bar for specific models on our site.";
  } else if (message.includes("price")) {
    return "Sneaker prices vary. For example, New Balance 530 is around ₹8,000, while Air Jordan Ones can be ₹34,000 or more. Check our product listings or search!";
  } else if (message.includes("brands")) {
    return "We feature popular brands like ASICS, Nike (Air Jordan), New Balance, and more. See our 'Sneakers' section!";
  } else if (message.includes("hello") || message.includes("hi") || message.includes("hey")) {
    return "Hey there! Ask me anything about sneakers, or use the search bar to find specific shoes.";
  } else if (message.includes("how are you")) {
    return "I'm doing great, ready to help you find some awesome sneakers!";
  } else if (message.includes("bye") || message.includes("goodbye")) {
    return "Goodbye! Happy shoe hunting!";
  } else {
    return "Sorry, I'm not sure how to answer that. Try asking about sneaker brands, prices, or recommendations, or use our site's search feature.";
  }
}