// Select the "Auto Fill" button in the popup
document.getElementById("autofillBtn").addEventListener("click", () => {

  // Get the current active tab (the tab the user is currently viewing)
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {

    // Send a message to the content script of the active tab
    chrome.tabs.sendMessage(tabs[0].id, {

      // Action tells content.js what task to perform
      action: "formFilling", 

      // User data that will be filled into the form
      userData: {
        name: "Yatesh Sharma",
        email: "yatesh@gmail.com",
        phone: "9876543210",
        skills: "Frontend Developer | HTML | CSS | JavaScript"
      }
    });

  });

});
