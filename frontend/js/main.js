// Clock functionality
const clockElement = document.getElementById('live-clock');

function updateClock() {
    if (!clockElement) return;
    
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    clockElement.textContent = `${hours}:${minutes}:${seconds}`;
}

// Start the clock immediately and update every second
if (clockElement) {
    updateClock();
    setInterval(updateClock, 1000);
}

// Terminal functionality (only if terminal elements exist)
document.addEventListener('DOMContentLoaded', function() {
    const terminalInput = document.getElementById('terminal-input');
    const terminalOutput = document.getElementById('terminal-output');
    
    if (terminalInput && terminalOutput) {
        const commands = {
            'help': 'Available commands: help, about, skills, hack, matrix, coffee, time, cat, clear',
            'about': 'I am Aman - a human who codes in the celestial realm',
            'skills': 'Python: 80% | JavaScript: 70% | Django: 80% | ML/AI: 60%',
            'hack': 'Access denied. Nice try, agent Smith!',
            'matrix': 'There is no spoon... only JavaScript and Python.',
            'coffee': 'Coffee levels: CRITICAL! Emergency caffeine protocol initiated',
            'time': function() { return new Date().toLocaleString(); },
            'cat': 'Meow! The cat is already following your cursor!',
            'whoami': 'You are exploring unit13.in - a portfolio in the digital void.',
            'clear': 'CLEAR_SCREEN'
        };

        terminalInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                const input = event.target.value.toLowerCase().trim();
                
                if (input) {
                    const commandLine = document.createElement('div');
                    commandLine.style.color = '#35ff5c';
                    commandLine.textContent = `user@unit13:~$ ${input}`;
                    terminalOutput.appendChild(commandLine);
                    
                    if (commands[input]) {
                        if (input === 'clear') {
                            terminalOutput.replaceChildren();
                            const notice = document.createElement('div');
                            notice.style.color = '#3bff00';
                            notice.textContent = 'Terminal cleared. Type help for commands.';
                            terminalOutput.appendChild(notice);
                        } else {
                            const response = typeof commands[input] === 'function' ? commands[input]() : commands[input];
                            const responseLine = document.createElement('div');
                            responseLine.style.color = '#3ef6e2';
                            responseLine.style.marginLeft = '20px';
                            responseLine.textContent = response;
                            terminalOutput.appendChild(responseLine);
                        }
                    } else {
                        const errorLine = document.createElement('div');
                        errorLine.style.color = '#ff4444';
                        errorLine.style.marginLeft = '20px';
                        errorLine.textContent = 'Command not found. Type help for commands.';
                        terminalOutput.appendChild(errorLine);
                    }
                }
                
                event.target.value = '';
                terminalOutput.scrollTop = terminalOutput.scrollHeight;
            }
        });
    }
});