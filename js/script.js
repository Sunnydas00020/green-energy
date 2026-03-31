// Load your images on page-load
function preloader() {
  const imagesList = [
    "./img/masthead.jpg",
    "./img/solar-panels.jpg",
    "./img/insulation.jpg",
    "./img/community-energy.jpg"
  ];

  const images = [];
  for (let i = 0; i < imagesList.length; i++) {
    images[i] = new Image();
    images[i].src = imagesList[i];
  }

  console.log(`Preloaded images:
  ${images[0].src}
  ${images[1].src}
  ${images[2].src}
  ${images[3].src}`);
}

window.addEventListener("load", preloader);

// Resource object that stores the dynamic content
const contentData = {
  solar: {
    headingContent: "Solar Savings for Smaller Homes",
    bodyText: "Installing smaller solar systems, using government rebates, and choosing payment plans can make solar power possible for average-income families. Even partial solar setups can reduce electricity bills over time and lower long-term energy costs.",
    imgUrl: "img/solar-panels.jpg",
    imgAlt: "Solar panels on a small house roof"
  },
  efficiency: {
    headingContent: "Home Efficiency Before Expensive Upgrades",
    bodyText: "Simple improvements like better insulation, LED lighting, sealing drafts, and energy-efficient appliances can lower electricity use without a huge upfront investment. These changes make clean energy more affordable because households use less power overall.",
    imgUrl: "img/insulation.jpg",
    imgAlt: "A worker adding home insulation for better energy efficiency"
  },
  community: {
    headingContent: "Community Power and Shared Energy Programs",
    bodyText: "Community solar and local energy-sharing programs let people access renewable energy without installing expensive systems at home. This is especially helpful for renters and families with limited budgets who still want lower bills and cleaner power sources.",
    imgUrl: "img/community-energy.jpg",
    imgAlt: "A neighborhood using shared renewable energy solutions"
  }
};

// Get all buttons in a NODE LIST
const buttons = document.querySelectorAll(".content-button");

// Get the reference to your HTML-container
const dynamicContent = document.getElementById("dynamic-content");

// Start your handleSelection function here
function handleSelection(event) {
  // Remove active-button from the element that contains it
  for (let i = 0; i < buttons.length; i++) {
    if (buttons[i].hasAttribute("id")) {
      buttons[i].removeAttribute("id");
    }
  }

  // Set active-button to the clicked button
  event.target.setAttribute("id", "active-button");

  // Check which button is clicked
  const selectedContent = event.target.dataset.content;

  // Create HTML with object data
  dynamicContent.innerHTML = `
    <h3>${contentData[selectedContent].headingContent}</h3>
    <img src="${contentData[selectedContent].imgUrl}" alt="${contentData[selectedContent].imgAlt}">
    <p>${contentData[selectedContent].bodyText}</p>
  `;
}

// Register all buttons to click event
for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", handleSelection);
}