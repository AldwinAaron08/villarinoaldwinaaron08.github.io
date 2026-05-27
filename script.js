document.addEventListener('DOMContentLoaded', () => {
    // Typed.js subtitle animation
    new Typed('#typed-subtitle', {
        strings: [
            '// Software Developer',
            '// IT Graduate (Ongoing)',
            '// Mobile & Web Developer'
        ],
        typeSpeed: 50,
        backSpeed: 30,
        loop: true,
        backDelay: 2000,
    });

    // Uptime counter
    const uptimeEl = document.getElementById('uptime');
    let seconds = 0;
    setInterval(() => {
        seconds++;
        const h = String(Math.floor(seconds / 3600)).padStart(2, '0');
        const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
        const s = String(seconds % 60).padStart(2, '0');
        uptimeEl.textContent = `${h}:${m}:${s}`;
    }, 1000);

    // Interactive terminal
    const terminalInput = document.getElementById('terminal-input');
    const terminalOutput = document.getElementById('terminal-output');

    const commands = {
        'help': 'Available commands: <br> > <span class="text-yellow-400">help</span> - Show this list <br> > <span class="text-yellow-400">contact</span> - Display contact information <br> > <span class="text-yellow-400">socials</span> - List social media links <br> > <span class="text-yellow-400">clear</span> - Clear the terminal screen',
        'contact': 'Establishing secure link... <br> &gt; Email: <a href="mailto:villarino.aldwinaaron08@gmail.com" class="glitch-hover">villarino.aldwinaaron08@gmail.com</a> <br> &gt; Phone: 0939-632-7149 / 0993-386-3738',
        'socials': 'Querying network... <br> &gt; GitHub: <a href="https://github.com/AldwinAaron08" target="_blank" class="glitch-hover">github.com/AldwinAaron08</a> <br> &gt; LinkedIn: <a href="https://www.linkedin.com/in/aldwin-aaron-villarino-697751247/" target="_blank" class="glitch-hover">linkedin.com/in/aldwin-aaron-villarino</a>',
        'clear': () => {
            terminalOutput.innerHTML = '';
            return 'Screen cleared.';
        }
    };

    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const command = terminalInput.value.trim().toLowerCase();
            const promptLine = document.createElement('p');
            promptLine.innerHTML = `<span class="prompt"></span>${command}`;
            terminalOutput.appendChild(promptLine);

            const outputLine = document.createElement('p');
            if (command in commands) {
                const result = commands[command];
                if (typeof result === 'function') {
                    outputLine.innerHTML = result();
                } else {
                    outputLine.innerHTML = result;
                }
            } else if (command) {
                outputLine.textContent = `Error: command not found: ${command}`;
            }
            
            if (outputLine.innerHTML) {
                terminalOutput.appendChild(outputLine);
            }

            terminalOutput.appendChild(document.createElement('br'));
            terminalInput.value = '';
            const terminalContainer = document.getElementById('interactive-terminal');
            terminalContainer.scrollTop = terminalContainer.scrollHeight;
        }
    });
});