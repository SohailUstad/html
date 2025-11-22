function scrollToBottom() {
    const chatArea = document.querySelector('.chat-area');
    chatArea.scrollTop = chatArea.scrollHeight;
}

scrollToBottom(); // call after adding new message