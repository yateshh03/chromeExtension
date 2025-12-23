// ===== LISTENING FOR MESSAGES FROM POPUP =====
chrome.runtime.onMessage.addListener((message) => {

  // Check which action came from the popup
  if (message.action === "formFilling") {

    // Extract the user data sent from the popup
    const userData = message.userData;

    // Select all <input> elements on the current webpage
    const inputs = document.querySelectorAll("input");

    // Select all <textarea> elements on the current webpage
    const textareas = document.querySelectorAll("textarea");

    // -------- AUTO FILL INPUT FIELDS --------

    // If the first input exists, fill the Name field
    if (inputs[0]) {
      inputs[0].value = userData.name;
    }

    // If the second input exists, fill the Email field
    if (inputs[1]) {
      inputs[1].value = userData.email;
    }

    // If the third input exists, fill the Phone number field
    if (inputs[2]) {
      inputs[2].value = userData.phone;
    }

    // -------- AUTO FILL TEXTAREA --------

    // If a textarea exists, fill the Skills / Experience field
    if (textareas[0]) {
      textareas[0].value = userData.skills;
    }
  }
});
