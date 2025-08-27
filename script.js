const API_KEY = 'AIzaSyCMcqL7xE9-RtLG3ci6_Vpx4Ub4nBnpON0'; 
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent';
 
const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const sendButton = document.getElementById('send-button');
 
async function generateResponse(prompt) {
    const response = await fetch(`${API_URL}?key=${API_KEY}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            contents: [
                {
                    parts: [
                        {
                            text: prompt
                        }
                    ]
                }
            ]
        })
    });

    if (!response.ok) {
        throw new Error('Failed to generate response... Sorry for that...');
    }

    const data = await response.json();

    return data.candidates[0].content.parts[0].text;

}

function cleanMarkdown(text) {
    return text
        .replace(/#{1,6}\s?/g, '')
        .replace(/\\/g, '')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}
function welcomeMessage() {
  const welcomeText = "Hello! Welcome to the Student Chatbot. I'm here to help you with any questions or topics you'd like to discuss.";
  addMessage(welcomeText, false);
}
welcomeMessage();

function addMessage(message, isUser) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message');
     
    messageElement.classList.add(isUser ? 'user-message' : 'bot-message');
     
    const profileImage = document.createElement('img');
    profileImage.classList.add('profile-image');
    
    profileImage.src = isUser ? 'user.jpg' : 'bot.jpg';
     
    profileImage.alt = isUser ? 'User' : 'Bot';
     
    const messageContent = document.createElement('div');
    messageContent.classList.add('message-content');
     
    messageContent.textContent = message;
     
    messageElement.appendChild(profileImage);
    messageElement.appendChild(messageContent);
    
    chatMessages.appendChild(messageElement);
     
    chatMessages.scrollTop = chatMessages.scrollHeight;

    if (!isUser) { 
    speak(message); 
  } 

}

function speak(text) { 
  const utterance = new SpeechSynthesisUtterance(text); 
  speechSynthesis.speak(utterance); 
} 


async function handleUserInput() {
    const userMessage = userInput.value.trim();
     
    if (userMessage) {
        addMessage(userMessage, true);

        userInput.value = '';

        sendButton.disabled = true;
        userInput.disabled = true;
         
        try {
            const botMessage = await generateResponse(userMessage);

            addMessage(cleanMarkdown(botMessage), false);
        } catch (error) {
            console.error('Error:', error);
            addMessage('Sorry, I encountered an error. Please try again.', false);
        } finally {
            sendButton.disabled = false;
            userInput.disabled = false;
            userInput.focus();
        }
    }
}

sendButton.addEventListener('click', handleUserInput);

