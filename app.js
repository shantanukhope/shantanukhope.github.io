document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       MOBILE NAVIGATION TOGGLE
       ========================================================================== */
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navLinksItems = document.querySelectorAll('.nav-link');

    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-active');
        const icon = navToggle.querySelector('i');
        if (navLinks.classList.contains('mobile-active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Close mobile menu on link click
    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinks.classList.remove('mobile-active');
            navToggle.querySelector('i').className = 'fa-solid fa-bars';
        });
    });

    /* ==========================================================================
       SCROLL OBSERVER FOR ACTIVE LINK & HEADER STYLING
       ========================================================================== */
    const header = document.querySelector('.navbar-container');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('navbar-scrolled');
        } else {
            header.classList.remove('navbar-scrolled');
        }
    });

    const activeScrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinksItems.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: "-10% 0px -40% 0px"
    });

    sections.forEach(section => activeScrollObserver.observe(section));

    /* ==========================================================================
       REVEAL ON SCROLL ANIMATIONS
       ========================================================================== */
    const revealElements = document.querySelectorAll('[data-reveal]');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // If it's the skills section, animate the progress bars
                if (entry.target.classList.contains('skills-card')) {
                    const bars = entry.target.querySelectorAll('.skill-progress');
                    bars.forEach(bar => {
                        const targetWidth = bar.style.width;
                        bar.style.width = '0%';
                        setTimeout(() => {
                            bar.style.width = targetWidth;
                        }, 100);
                    });
                }
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(el => revealObserver.observe(el));

    /* ==========================================================================
       INTERACTIVE TERMINAL CONSOLE EMULATOR
       ========================================================================== */
    const terminalInput = document.getElementById('terminal-input');
    const terminalBody = document.getElementById('terminal-body');

    // Available console commands
    const commands = {
        help: () => `
Available commands:
  <span class="text-primary">about</span>      - View Shantanu's core background profile
  <span class="text-primary">skills</span>     - List key technologies and proficiency charts
  <span class="text-primary">projects</span>   - Display featured portfolio engineering projects
  <span class="text-primary">socials</span>    - Show LinkedIn, GitHub, and email links
  <span class="text-primary">hack</span>       - Jump to the SecOps Sandbox mini-game
  <span class="text-primary">clear</span>      - Clean terminal history
  <span class="text-primary">help</span>       - Print this command directory
`,
        about: () => `
<span class="text-success">[PROFILE VERIFIED]</span>
Candidate Name: Shantanu Khope
Degree: B.Tech Computer Science & Engineering
Core Goal: Placement at tier-1 MNCs (Oracle, CrowdStrike, etc.)
Core Focus: Cybersecurity, secure network design, DevOps pipelines, MERN Full Stack.
Motto: Building bulletproof engineering layers.
`,
        skills: () => `
<span class="text-success">[TECH MATRIX QUERY SUCCESSFUL]</span>
Cybersecurity  [==================] 75%  Concepts, Firewalls, Network Defense
MERN Stack     [===================] 80%  MongoDB, Express, React, Node.js
DevOps         [=================] 70%  Docker, CI/CD, Git, AWS basics
C (DSA)        [====================] 85%  Data Structures, Algorithmic C
Python         [===================] 75%  Sec Dev, Log Automation Scripts
Java           [===============] 60%  OOP Basics
`,
        projects: () => `
<span class="text-success">[PROJECT INVENTORY RETRIEVED]</span>
- <span class="text-warning">Sentinel Defender</span>: Log Analyzer & IP Ban trigger daemon [Python/DevOps]
- <span class="text-warning">SecurAuth MERN</span>: Secure clearances portal with Rate Limits/JWT [React/Node]
- <span class="text-warning">GitOps Docker</span>: Hardened deployment pipelines with Trivy scanning [CI/CD]
- <span class="text-warning">Crypta-C</span>: Binary encrypter and AVL-tree key storage utility [C/DSA]
`,
        socials: () => `
<span class="text-success">[CONNECTION CHANNELS ESTABLISHED]</span>
Email:     <a href="mailto:shantanukhope@gmail.com" class="text-primary">shantanukhope@gmail.com</a>
LinkedIn:  <a href="https://www.linkedin.com/in/shantanu-khope-aa354b348/" target="_blank" class="text-primary">linkedin.com/in/shantanu-khope-aa354b348</a>
GitHub:    <a href="https://github.com/shantanukhope" target="_blank" class="text-primary">github.com/shantanukhope</a>
`,
        hack: () => {
            document.getElementById('sandbox').scrollIntoView({ behavior: 'smooth' });
            return `<span class="text-warning">Redirecting shell connection to SecOps Sandbox terminal...</span>`;
        },
        clear: () => {
            terminalBody.innerHTML = '';
            return '';
        }
    };

    function appendTerminalLine(text, isHTML = false) {
        const line = document.createElement('div');
        line.className = 'terminal-line';
        if (isHTML) {
            line.innerHTML = text;
        } else {
            line.textContent = text;
        }
        // Insert before the input row
        const inputRow = terminalBody.querySelector('.terminal-input-row');
        terminalBody.insertBefore(line, inputRow);
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }

    terminalInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const inputVal = terminalInput.value.trim().toLowerCase();
            terminalInput.value = '';

            // Print prompt first
            appendTerminalLine(`guest@skhope:~$ ${inputVal}`);

            if (inputVal === '') return;

            if (commands[inputVal]) {
                const result = commands[inputVal]();
                if (result !== '') {
                    appendTerminalLine(result, true);
                }
            } else {
                appendTerminalLine(`Command not found: '${inputVal}'. Type 'help' for available options.`, false);
                terminalBody.querySelector('.terminal-line:last-of-type').classList.add('text-error');
            }
        }
    });

    // Make terminal wrapper clickable to focus input
    document.querySelector('.terminal-body').addEventListener('click', () => {
        terminalInput.focus();
    });


    /* ==========================================================================
       SECOPS SANDBOX MINI-GAME LOGIC
       ========================================================================== */
    let gameStep = 1;
    const attackerIp = "198.51.100.42";

    // Panel controls
    const stepLogNav = document.getElementById('step-log-nav');
    const stepMitigateNav = document.getElementById('step-mitigate-nav');
    const stepPatchNav = document.getElementById('step-patch-nav');

    const panelScan = document.getElementById('panel-scan');
    const panelMitigate = document.getElementById('panel-mitigate');
    const panelPatch = document.getElementById('panel-patch');
    const panelSuccess = document.getElementById('panel-success');

    // Step 1: Scan & Detect
    const btnStartScan = document.getElementById('btn-start-scan');
    const scanConsole = document.getElementById('scan-console');
    const scanWarning = document.getElementById('scan-warning');

    btnStartScan.addEventListener('click', () => {
        btnStartScan.disabled = true;
        scanConsole.innerHTML = '';
        
        const scanLogs = [
            "Initializing Port Scanner daemon...",
            "Listening on network interface: eth0...",
            "Scanning local loopback and incoming interfaces...",
            "[INFO] Connection requests normal on HTTP/HTTPS ports.",
            "[INFO] Traffic peak observed on host server...",
            "[WARNING] Multiple failed SSH connections from subnet 198.51.100.0/24...",
            "[ALERT] Host 198.51.100.42 reached 45 failed logins within 60s.",
            "[CRITICAL] SSH authentication brute-force attempt detected!",
            "Intruder IP registered: 198.51.100.42"
        ];

        let logIdx = 0;
        const printInterval = setInterval(() => {
            if (logIdx < scanLogs.length) {
                const logLine = document.createElement('div');
                const logText = scanLogs[logIdx];
                logLine.textContent = logText;
                
                if (logText.includes('INFO')) logLine.className = 'text-system';
                else if (logText.includes('WARNING')) logLine.className = 'text-warning';
                else if (logText.includes('ALERT') || logText.includes('CRITICAL')) logLine.className = 'text-error';
                else if (logText.includes('Intruder')) logLine.className = 'text-primary';
                
                scanConsole.appendChild(logLine);
                scanConsole.scrollTop = scanConsole.scrollHeight;
                logIdx++;
            } else {
                clearInterval(printInterval);
                scanWarning.style.display = 'inline-flex';
                
                // Delay moving to Step 2 for readability
                setTimeout(() => {
                    moveToStep(2);
                }, 2000);
            }
        }, 550);
    });

    // Step 2: Mitigate Intrusion
    const mitigateOptions = document.querySelectorAll('.mitigate-opt-card');
    const mitigateFeedback = document.getElementById('mitigate-feedback');
    const btnDeployPipeline = document.getElementById('btn-deploy-pipeline');

    mitigateOptions.forEach(opt => {
        opt.addEventListener('click', () => {
            const isCorrect = opt.getAttribute('data-correct') === 'true';
            
            // Clear previous states
            mitigateOptions.forEach(card => {
                card.classList.remove('correct-opt', 'incorrect-opt');
                card.disabled = true; // Disable further clicking after selection
            });

            if (isCorrect) {
                opt.classList.add('correct-opt');
                mitigateFeedback.textContent = "SUCCESS: IP banned via iptables. Network anomaly halted.";
                mitigateFeedback.className = "feedback-msg text-success";
                
                setTimeout(() => {
                    moveToStep(3);
                }, 2000);
            } else {
                opt.classList.add('incorrect-opt');
                mitigateFeedback.textContent = "FAILURE: Command failed to drop brute-force. Host is still vulnerable.";
                mitigateFeedback.className = "feedback-msg text-error";
                
                // Allow user to try again
                setTimeout(() => {
                    mitigateFeedback.textContent = "";
                    mitigateOptions.forEach(card => {
                        card.classList.remove('correct-opt', 'incorrect-opt');
                        card.disabled = false;
                    });
                }, 2500);
            }
        });
    });

    // Step 3: Patch & Pipeline Deploy
    const btnDeploy = document.getElementById('btn-deploy-pipeline');
    const pipelineConsole = document.getElementById('pipeline-console');
    
    // Nodes
    const nodeBuild = document.getElementById('node-build');
    const nodeScan = document.getElementById('node-scan');
    const nodeDeploy = document.getElementById('node-deploy');
    const conn1 = document.getElementById('conn-1');
    const conn2 = document.getElementById('conn-2');

    btnDeploy.addEventListener('click', () => {
        btnDeploy.disabled = true;
        pipelineConsole.innerHTML = '';
        
        // Node 1: Build
        nodeBuild.className = "pipeline-node running";
        appendPipelineLog("Deploying DevOps job runner...", "system");
        appendPipelineLog("Reading secure Dockerfile template...", "system");
        appendPipelineLog("Executing Docker build -t skhope-service:hardened ...", "system");
        
        setTimeout(() => {
            nodeBuild.className = "pipeline-node success";
            conn1.className = "pipeline-connector active";
            appendPipelineLog("Docker container build complete. Status: SUCCESS", "success");
            
            // Node 2: Security Scan
            setTimeout(() => {
                nodeScan.className = "pipeline-node running";
                appendPipelineLog("Triggering Trivy container vulnerability scanner...", "warning");
                appendPipelineLog("Analyzing base layers, dependencies, and OS packages...", "system");
                
                setTimeout(() => {
                    appendPipelineLog("[Trivy Scan Results]: CRITICAL: 0, HIGH: 0, MEDIUM: 2, LOW: 5", "success");
                    appendPipelineLog("Compliance scan status: PASSED", "success");
                    nodeScan.className = "pipeline-node success";
                    conn2.className = "pipeline-connector active";
                    
                    // Node 3: Deploy
                    setTimeout(() => {
                        nodeDeploy.className = "pipeline-node running";
                        appendPipelineLog("Rolling out container update to hosts...", "system");
                        appendPipelineLog("Configuring port 22 limit configurations...", "system");
                        
                        setTimeout(() => {
                            nodeDeploy.className = "pipeline-node success";
                            appendPipelineLog("Container successfully deployed in Kubernetes pods.", "success");
                            appendPipelineLog("Mitigation complete. Service is healthy and protected.", "success");
                            
                            setTimeout(() => {
                                moveToSuccess();
                            }, 1800);
                        }, 1200);
                    }, 1200);
                }, 2000);
            }, 1500); // connection fill delay
        }, 1500);
    });

    function appendPipelineLog(text, type) {
        const line = document.createElement('div');
        line.textContent = `[PIPELINE] ${text}`;
        if (type === 'success') line.className = 'text-success';
        else if (type === 'warning') line.className = 'text-warning';
        else line.className = 'text-system';
        
        pipelineConsole.appendChild(line);
        pipelineConsole.scrollTop = pipelineConsole.scrollHeight;
    }

    function moveToStep(step) {
        gameStep = step;
        
        // Update nav items class states
        stepLogNav.className = "sandbox-step" + (step === 1 ? " active" : " complete");
        stepMitigateNav.className = "sandbox-step" + (step === 2 ? " active" : (step > 2 ? " complete" : ""));
        stepPatchNav.className = "sandbox-step" + (step === 3 ? " active" : "");

        // Switch active panels
        panelScan.classList.remove('active');
        panelMitigate.classList.remove('active');
        panelPatch.classList.remove('active');
        panelSuccess.classList.remove('active');

        if (step === 1) panelScan.classList.add('active');
        else if (step === 2) panelMitigate.classList.add('active');
        else if (step === 3) {
            panelPatch.classList.add('active');
            btnDeploy.disabled = false; // Enable deploy action
        }
    }

    function moveToSuccess() {
        panelPatch.classList.remove('active');
        panelSuccess.classList.add('active');
        
        // Add complete state to step navigation
        stepPatchNav.className = "sandbox-step complete";
    }

    // Restart Sandbox
    document.getElementById('btn-restart-sandbox').addEventListener('click', () => {
        // Reset steps nav
        moveToStep(1);
        
        // Reset panels logic states
        btnStartScan.disabled = false;
        scanConsole.innerHTML = '<div class="console-placeholder">[Click Start Scan to query network state...]</div>';
        scanWarning.style.display = 'none';

        mitigateFeedback.textContent = "";
        mitigateOptions.forEach(card => {
            card.classList.remove('correct-opt', 'incorrect-opt');
            card.disabled = false;
        });

        // Pipeline reset
        btnDeploy.disabled = true;
        pipelineConsole.innerHTML = '<div class="console-placeholder">[Awaiting pipeline deployment trigger...]</div>';
        nodeBuild.className = "pipeline-node";
        nodeScan.className = "pipeline-node";
        nodeDeploy.className = "pipeline-node";
        conn1.className = "pipeline-connector";
        conn2.className = "pipeline-connector";
    });

    /* ==========================================================================
       CONTACT FORM SUBMIT - TERMINAL ANIMATION
       ========================================================================== */
    const contactForm = document.getElementById('contact-form');
    const contactConsoleLogs = document.getElementById('contact-console-logs');
    const btnSubmitContact = document.getElementById('btn-submit-contact');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('contact-name').value;
        const email = document.getElementById('contact-email').value;
        const subject = document.getElementById('contact-subject').value;
        const message = document.getElementById('contact-message').value;

        // Hide form inputs and show console simulator
        contactForm.style.display = 'none';
        contactConsoleLogs.style.display = 'flex';
        contactConsoleLogs.innerHTML = '';

        const logs = [
            `Connecting to skhope-uplink server...`,
            `Tunnel established. Remote port active (TCP 443).`,
            `Initiating key agreement (Elliptic Curve Diffie-Hellman)...`,
            `Shared encryption secret set.`,
            `Compiling payload block... [Sender: ${name}, Email: ${email}]`,
            `Subject Header: "${subject}"`,
            `Packaging payload data: ${message.slice(0, 15)}...`,
            `Encrypting block with AES-256-GCM...`,
            `Sending encrypted payload blocks...`,
            `[UPLINK STATUS]: 200 OK. Transmission received successfully!`,
            `Thank you, ${name}. Shantanu will respond shortly.`
        ];

        let logIndex = 0;
        const printLogs = setInterval(() => {
            if (logIndex < logs.length) {
                const logLine = document.createElement('div');
                const logText = logs[logIndex];
                logLine.textContent = `> ${logText}`;
                
                if (logText.includes('STATUS')) logLine.style.color = 'var(--color-green)';
                else if (logText.includes('Encrypting') || logText.includes('Tunnel')) logLine.style.color = 'var(--color-cyan)';
                
                contactConsoleLogs.appendChild(logLine);
                contactConsoleLogs.scrollTop = contactConsoleLogs.scrollHeight;
                logIndex++;
            } else {
                clearInterval(printLogs);
            }
        }, 600);
    });

    /* ==========================================================================
       3D TILT EFFECT FOR TERMINAL CARD
       ========================================================================== */
    const terminalWrapper = document.querySelector('.terminal-wrapper');
    
    if (terminalWrapper && window.innerWidth > 1024) {
        terminalWrapper.addEventListener('mousemove', (e) => {
            const rect = terminalWrapper.getBoundingClientRect();
            const x = e.clientX - rect.left; // x coordinate inside the element
            const y = e.clientY - rect.top;  // y coordinate inside the element
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate tilt angle (max 5 degrees)
            const tiltX = (centerY - y) / centerY * 5;
            const tiltY = (x - centerX) / centerX * 5;
            
            terminalWrapper.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        terminalWrapper.addEventListener('mouseleave', () => {
            terminalWrapper.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
            terminalWrapper.style.transition = 'transform 0.5s ease';
        });
        
        terminalWrapper.addEventListener('mouseenter', () => {
            terminalWrapper.style.transition = 'none';
        });
    }

    /* ==========================================================================
       WELCOME TOAST SYSTEM BANNER TRIGGER
       ========================================================================== */
    const toast = document.getElementById('cyber-toast');
    if (toast) {
        setTimeout(() => {
            toast.classList.add('active');
            setTimeout(() => {
                toast.classList.remove('active');
            }, 6000);
        }, 1200);
    }

    /* ==========================================================================
       PREMIUM CUSTOM CURSOR TRACKING (lerping & pointer hover scales)
       ========================================================================== */
    const customCursor = document.getElementById('custom-cursor');
    const customCursorDot = document.getElementById('custom-cursor-dot');
    
    if (customCursor && customCursorDot && window.matchMedia('(pointer: fine)').matches) {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let currentX = mouseX;
        let currentY = mouseY;
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        document.addEventListener('mousedown', () => {
            customCursor.classList.add('cursor-clicked');
            customCursorDot.classList.add('cursor-clicked');
        });
        
        document.addEventListener('mouseup', () => {
            customCursor.classList.remove('cursor-clicked');
            customCursorDot.classList.remove('cursor-clicked');
        });
        
        function animateCursor() {
            // Elastic delay tracking (lerp factor: 0.18)
            const dx = mouseX - currentX;
            const dy = mouseY - currentY;
            currentX += dx * 0.18;
            currentY += dy * 0.18;
            
            customCursor.style.left = `${currentX}px`;
            customCursor.style.top = `${currentY}px`;
            
            // Dot stays exactly at the pointer coordinate
            customCursorDot.style.left = `${mouseX}px`;
            customCursorDot.style.top = `${mouseY}px`;
            
            requestAnimationFrame(animateCursor);
        }
        animateCursor();
        
        // Dynamic scales on links, terminals, buttons, inputs, and interactive cards
        const hoverables = document.querySelectorAll(
            'a, button, input, textarea, select, .mitigate-opt-card, .btn, .nav-toggle, .dossier-avatar, .project-card, .terminal-wrapper'
        );
        
        hoverables.forEach(el => {
            el.addEventListener('mouseenter', () => {
                customCursor.classList.add('cursor-hover');
                customCursorDot.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                customCursor.classList.remove('cursor-hover');
                customCursorDot.classList.remove('cursor-hover');
            });
        });
    }

    /* ==========================================================================
       HERO INTERACTIVE NODE CANVAS PARTICLES
       ========================================================================== */
    const canvas = document.getElementById('hero-particles');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        const particleCount = 45;
        const connectionDistance = 110;
        const hero = document.getElementById('hero');
        
        // Align canvas sizes with hero height
        function resizeCanvas() {
            canvas.width = hero.offsetWidth;
            canvas.height = hero.offsetHeight;
        }
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        
        // Coords tracking inside Hero zone
        let mouseOnHero = { x: null, y: null };
        hero.addEventListener('mousemove', (e) => {
            const rect = hero.getBoundingClientRect();
            mouseOnHero.x = e.clientX - rect.left;
            mouseOnHero.y = e.clientY - rect.top;
        });
        
        hero.addEventListener('mouseleave', () => {
            mouseOnHero.x = null;
            mouseOnHero.y = null;
        });
        
        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.7;
                this.vy = (Math.random() - 0.5) * 0.7;
                this.radius = Math.random() * 1.5 + 1;
            }
            
            update() {
                this.x += this.vx;
                this.y += this.vy;
                
                // Bounce off boundaries
                if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
                if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
                
                // Clamp within dimensions
                this.x = Math.max(0, Math.min(canvas.width, this.x));
                this.y = Math.max(0, Math.min(canvas.height, this.y));
            }
            
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(0, 240, 255, 0.45)';
                ctx.fill();
            }
        }
        
        // Seed particles
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
        
        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            
            // Connect close nodes
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const p1 = particles[i];
                    const p2 = particles[j];
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    
                    if (dist < connectionDistance) {
                        const opacity = (1 - (dist / connectionDistance)) * 0.12;
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `rgba(0, 240, 255, ${opacity})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
                
                // Draw nodes link to cursor point
                if (mouseOnHero.x !== null && mouseOnHero.y !== null) {
                    const p1 = particles[i];
                    const dx = p1.x - mouseOnHero.x;
                    const dy = p1.y - mouseOnHero.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);
                    
                    if (dist < connectionDistance + 30) {
                        const opacity = (1 - (dist / (connectionDistance + 30))) * 0.22;
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(mouseOnHero.x, mouseOnHero.y);
                        ctx.strokeStyle = `rgba(0, 255, 102, ${opacity})`; // Neon green security hook line
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }
});
