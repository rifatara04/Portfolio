const chatMessages = document.getElementById("chatMessages");
const messageInput = document.getElementById("messageInput");
const sendButton = document.getElementById("sendButton");

const STORAGE_KEY = 'chatMessages'; // Key for local storage

// Function to load chat messages from local storage (if available)
function loadMessages() {
  try {
    const storedMessages = localStorage.getItem(STORAGE_KEY);
    if (storedMessages) {
      const messages = JSON.parse(storedMessages);
      for (const message of messages) {
        displayMessage(message.text, message.type);
      }
    }
  } catch (error) {
    console.error('Error loading messages:', error);
  }
}

// Function to display a message
function displayMessage(text, type) {
  const message = document.createElement("div");
  message.classList.add("message", type);
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight; // Auto-scroll
}

// Function to save chat messages to local storage
function saveMessages() {
  const messages = [];
  for (const child of chatMessages.children) {
    messages.push({ text: child.textContent, type: child.classList.contains('user') ? 'user' : 'other' });
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  } catch (error) {
    console.error('Error saving messages:', error);
    // Handle storage quota issues or other errors (optional)
  }
}

// Send button event listener
sendButton.addEventListener("click", () => {
  const messageText = messageInput.value.trim();
  if (messageText) {
    displayMessage(messageText, "user");
    messageInput.value = "";

    // Simulated response from the "other user"
    // setTimeout(() => {
    //   displayMessage("This is a response.", "other");
    // }, 1000);

    saveMessages(); // Save messages to local storage after sending
  }
});

// Press Enter to send a message
messageInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendButton.click();
  }
});

// Load chat messages from local storage on page load
loadMessages();