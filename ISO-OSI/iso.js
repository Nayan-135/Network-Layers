let state = {
    message: '',
    messageType: 'http',
    sourceIP: '192.168.10.25',
    destIP: '198.51.100.42',
    sourceMAC: 'AA:BB:CC:11:22:33',
    destMAC: '44:55:66:77:88:99',
    sourcePort: 0,
    destPort: 0,
    sessionType: 'persistent',
    encoding: 'utf8',
    errorType: 'none',
    sessionId: '',
    isRunning: false
};

const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');

startBtn.addEventListener('click', startTransmission);
resetBtn.addEventListener('click', resetSimulation);

function log(message, type = 'info', layer = '') {
    const container = document.getElementById('logContainer');
    const time = new Date().toLocaleTimeString();
    const entry = document.createElement('div');
    entry.className = `log-entry log-${type}`;
    
    let layerText = layer ? `[${layer}]` : '[SYSTEM]';
    entry.innerHTML = `<span class="log-time">${time}</span><span class="log-layer">${layerText}</span><span class="log-message">${message}</span>`;
    
    container.appendChild(entry);
    container.scrollTop = container.scrollHeight;
}

function updateStatus(text, progress) {
    document.getElementById('statusText').textContent = text;
    document.getElementById('progressPercent').textContent = `${progress}%`;
    document.getElementById('progressBar').style.width = `${progress}%`;
}

function activateLayer(side, layer) {
    document.querySelectorAll(`#${side}-layer1, #${side}-layer2, #${side}-layer3, #${side}-layer4, #${side}-layer5, #${side}-layer6, #${side}-layer7`).forEach(el => {
        el.classList.remove('active');
    });
    const activeLayer = document.getElementById(`${side}-layer${layer}`);
    if (activeLayer) {
        activeLayer.classList.add('active');
        activeLayer.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
            inline: 'nearest'
        });
    }
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function generateSessionId() {
    return 'SID-' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

function textToBinary(text) {
    return text.split('').map(char => 
        char.charCodeAt(0).toString(2).padStart(8, '0')
    ).join('');
}

function calculateChecksum(data) {
    let sum = 0;
    for (let i = 0; i < data.length; i++) {
        sum += data.charCodeAt(i);
    }
    return (sum % 65536).toString(16).toUpperCase().padStart(4, '0');
}

async function startTransmission() {
    if (state.isRunning) return;
    
    state.isRunning = true;
    startBtn.disabled = true;
    
    state.message = document.getElementById('messageInput').value;
    state.messageType = document.getElementById('messageType').value;
    state.sourceIP = document.getElementById('sourceIP').value;
    state.destIP = document.getElementById('destIP').value;
    state.sessionType = document.getElementById('sessionType').value;
    state.encoding = document.getElementById('encoding').value;
    state.errorType = document.getElementById('errorType').value;
    state.sessionId = generateSessionId();
    
    if (state.messageType === 'http') {
        state.sourcePort = 54321;
        state.destPort = 80;
    } else if (state.messageType === 'email') {
        state.sourcePort = 52893;
        state.destPort = 25;
    } else if (state.messageType === 'file') {
        state.sourcePort = 53724;
        state.destPort = 21;
    } else {
        state.sourcePort = 51234;
        state.destPort = 53;
    }
    
    log('Starting OSI 7-Layer transmission protocol', 'success');
    
    try {
        await senderApplicationLayer();
        await sleep(1500);
        
        await senderPresentationLayer();
        await sleep(1500);
        
        await senderSessionLayer();
        await sleep(1500);
        
        await senderTransportLayer();
        await sleep(1500);
        
        await senderNetworkLayer();
        await sleep(1500);
        
        await senderDataLinkLayer();
        await sleep(1500);
        
        await senderPhysicalLayer();
        await sleep(2000);
        
        updateStatus('Transmission in Progress', 50);
        document.getElementById('flowLabel').textContent = 'TRANSMITTING';
        await sleep(1500);
        
        await receiverPhysicalLayer();
        await sleep(1500);
        
        await receiverDataLinkLayer();
        await sleep(1500);
        
        await receiverNetworkLayer();
        await sleep(1500);
        
        await receiverTransportLayer();
        await sleep(1500);
        
        await receiverSessionLayer();
        await sleep(1500);
        
        await receiverPresentationLayer();
        await sleep(1500);
        
        await receiverApplicationLayer();
        await sleep(1500);
        
        updateStatus('Transmission Complete', 100);
        log('Transmission completed successfully', 'success');
        
    } catch (error) {
        log(`Transmission failed: ${error.message}`, 'error');
        updateStatus('Transmission Failed', 0);
    }
    
    state.isRunning = false;
    startBtn.disabled = false;
}

async function senderApplicationLayer() {
    updateStatus('Application Layer - Processing User Data', 7);
    activateLayer('sender', 7);
    
    const content = document.getElementById('sender-app-content');
    content.innerHTML = `
        <div class="process-step step-success">
            <div class="process-icon">✓</div>
            <div>Application protocol selected: ${state.messageType.toUpperCase()}</div>
        </div>
        <div class="detail-section">
            <h4>Application Data</h4>
            <div class="detail-item">
                <span class="detail-label">Protocol:</span>
                <span class="detail-value">${getProtocolName(state.messageType)}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Source Port:</span>
                <span class="detail-value">${state.sourcePort}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Destination Port:</span>
                <span class="detail-value">${state.destPort}</span>
            </div>
        </div>
        <div class="data-box">
            ${state.message}
        </div>
        <div class="explanation-box">
            <h5>Application Layer (Layer 7)</h5>
            <p>• Provides network services directly to user applications</p>
            <p>• Protocols: HTTP, FTP, SMTP, DNS, etc.</p>
            <p>• Handles user authentication and data formatting</p>
        </div>
    `;
    
    log('Application data prepared for transmission', 'success', 'Application');
    await sleep(2000);
}

async function senderPresentationLayer() {
    updateStatus('Presentation Layer - Data Translation & Encryption', 14);
    activateLayer('sender', 6);
    
    const content = document.getElementById('sender-presentation-content');
    let encodedData = state.message;
    
    if (state.encoding === 'json') {
        encodedData = JSON.stringify({ message: state.message, timestamp: new Date().toISOString() });
    } else if (state.encoding === 'xml') {
        encodedData = `<message><content>${state.message}</content><timestamp>${new Date().toISOString()}</timestamp></message>`;
    }
    
    content.innerHTML = `
        <div class="process-step step-success">
            <div class="process-icon">✓</div>
            <div>Data encoded using ${state.encoding.toUpperCase()} format</div>
        </div>
        <div class="detail-section">
            <h4>Presentation Processing</h4>
            <div class="detail-item">
                <span class="detail-label">Encoding:</span>
                <span class="detail-value">${state.encoding.toUpperCase()}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Data Size:</span>
                <span class="detail-value">${encodedData.length} bytes</span>
            </div>
        </div>
        <div class="data-box">
            ${encodedData}
        </div>
        ${state.errorType === 'presentation' ? `
        <div class="error-box">
            ⚠️ Simulated encoding error - Invalid character sequence detected
        </div>
        ` : ''}
        <div class="explanation-box">
            <h5>Presentation Layer (Layer 6)</h5>
            <p>• Data translation, encryption, and compression</p>
            <p>• Ensures data format compatibility between systems</p>
            <p>• Handles character encoding and data representation</p>
        </div>
    `;
    
    log(`Data encoded using ${state.encoding} format`, 'success', 'Presentation');
    await sleep(2000);
}

async function senderSessionLayer() {
    updateStatus('Session Layer - Connection Management', 21);
    activateLayer('sender', 5);
    
    const content = document.getElementById('sender-session-content');
    content.innerHTML = `
        <div class="process-step step-success">
            <div class="process-icon">✓</div>
            <div>Session established: ${state.sessionId}</div>
        </div>
        <div class="detail-section">
            <h4>Session Information</h4>
            <div class="detail-item">
                <span class="detail-label">Session ID:</span>
                <span class="detail-value">${state.sessionId}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Session Type:</span>
                <span class="detail-value">${state.sessionType}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Start Time:</span>
                <span class="detail-value">${new Date().toLocaleTimeString()}</span>
            </div>
        </div>
        ${state.errorType === 'session' ? `
        <div class="warning-box">
            ⚠️ Session timeout detected - Re-establishing connection
        </div>
        ` : ''}
        <div class="explanation-box">
            <h5>Session Layer (Layer 5)</h5>
            <p>• Establishes, manages, and terminates connections</p>
            <p>• Provides dialog control and synchronization</p>
            <p>• Manages multiple sessions between applications</p>
        </div>
    `;
    
    log(`Session ${state.sessionId} established`, 'success', 'Session');
    await sleep(2000);
}

async function senderTransportLayer() {
    updateStatus('Transport Layer - End-to-End Delivery', 28);
    activateLayer('sender', 4);
    
    const content = document.getElementById('sender-transport-content');
    const checksum = calculateChecksum(state.message);
    const segments = Math.ceil(state.message.length / 100);
    
    content.innerHTML = `
        <div class="process-step step-success">
            <div class="process-icon">✓</div>
            <div>Data segmented into ${segments} TCP segments</div>
        </div>
        <div class="detail-section">
            <h4>Transport Segment</h4>
            <div class="detail-item">
                <span class="detail-label">Protocol:</span>
                <span class="detail-value">TCP</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Source Port:</span>
                <span class="detail-value">${state.sourcePort}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Dest Port:</span>
                <span class="detail-value">${state.destPort}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Checksum:</span>
                <span class="detail-value">0x${checksum}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Sequence:</span>
                <span class="detail-value">1-${segments}</span>
            </div>
        </div>
        ${state.errorType === 'transport' ? `
        <div class="error-box">
            ❌ Segment loss detected - Retransmitting data
        </div>
        ` : ''}
        <div class="explanation-box">
            <h5>Transport Layer (Layer 4)</h5>
            <p>• Provides reliable end-to-end data transfer</p>
            <p>• Segmentation, flow control, and error recovery</p>
            <p>• Protocols: TCP (reliable) and UDP (fast)</p>
        </div>
    `;
    
    log(`Data segmented into ${segments} TCP segments`, 'success', 'Transport');
    await sleep(2000);
}

async function senderNetworkLayer() {
    updateStatus('Network Layer - Routing & Addressing', 35);
    activateLayer('sender', 3);
    
    const content = document.getElementById('sender-network-content');
    content.innerHTML = `
        <div class="process-step step-success">
            <div class="process-icon">✓</div>
            <div>IP packet routed from ${state.sourceIP} to ${state.destIP}</div>
        </div>
        <div class="detail-section">
            <h4>IP Packet Header</h4>
            <div class="detail-item">
                <span class="detail-label">Source IP:</span>
                <span class="detail-value">${state.sourceIP}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Destination IP:</span>
                <span class="detail-value">${state.destIP}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Protocol:</span>
                <span class="detail-value">TCP</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">TTL:</span>
                <span class="detail-value">64 hops</span>
            </div>
        </div>
        ${state.errorType === 'network' ? `
        <div class="error-box">
            🚫 Routing error - No route to destination network
        </div>
        ` : ''}
        <div class="explanation-box">
            <h5>Network Layer (Layer 3)</h5>
            <p>• Logical addressing and routing between networks</p>
            <p>• Determines best path for data packets</p>
            <p>• Protocols: IP, ICMP, IPsec, etc.</p>
        </div>
    `;
    
    log(`IP packet created: ${state.sourceIP} → ${state.destIP}`, 'success', 'Network');
    await sleep(2000);
}

async function senderDataLinkLayer() {
    updateStatus('Data Link Layer - Frame Creation', 42);
    activateLayer('sender', 2);
    
    const content = document.getElementById('sender-datalink-content');
    content.innerHTML = `
        <div class="process-step step-success">
            <div class="process-icon">✓</div>
            <div>Ethernet frame created with MAC addressing</div>
        </div>
        <div class="detail-section">
            <h4>Ethernet Frame</h4>
            <div class="detail-item">
                <span class="detail-label">Source MAC:</span>
                <span class="detail-value">${state.sourceMAC}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Dest MAC:</span>
                <span class="detail-value">${state.destMAC}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Frame Type:</span>
                <span class="detail-value">Ethernet II</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Frame Check:</span>
                <span class="detail-value">CRC-32</span>
            </div>
        </div>
        <div class="explanation-box">
            <h5>Data Link Layer (Layer 2)</h5>
            <p>• Physical addressing (MAC addresses)</p>
            <p>• Frame creation and error detection</p>
            <p>• Access to physical transmission medium</p>
        </div>
    `;
    
    log(`Ethernet frame created: ${state.sourceMAC} → ${state.destMAC}`, 'success', 'Data Link');
    await sleep(2000);
}

async function senderPhysicalLayer() {
    updateStatus('Physical Layer - Signal Transmission', 49);
    activateLayer('sender', 1);
    
    const content = document.getElementById('sender-physical-content');
    const binaryData = textToBinary(state.message.substring(0, 100));
    
    content.innerHTML = `
        <div class="process-step step-success">
            <div class="process-icon">✓</div>
            <div>Converting data to electrical/optical signals</div>
        </div>
        <div class="detail-section">
            <h4>Physical Transmission</h4>
            <div class="detail-item">
                <span class="detail-label">Medium:</span>
                <span class="detail-value">Ethernet Cable</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Signal Type:</span>
                <span class="detail-value">Electrical</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Speed:</span>
                <span class="detail-value">1 Gbps</span>
            </div>
        </div>
        <div class="binary-viz">
            ${binaryData.match(/.{1,32}/g).slice(0, 3).map(chunk => chunk).join('<br>')}
            ${binaryData.length > 96 ? '<br>...' : ''}
        </div>
        <div class="explanation-box">
            <h5>Physical Layer (Layer 1)</h5>
            <p>• Physical connection between devices</p>
            <p>• Electrical/optical signal transmission</p>
            <p>• Bit synchronization and encoding</p>
        </div>
    `;
    
    log('Data converted to physical signals for transmission', 'success', 'Physical');
    await sleep(2000);
}

async function receiverPhysicalLayer() {
    updateStatus('Physical Layer - Signal Reception', 57);
    activateLayer('receiver', 1);
    
    const content = document.getElementById('receiver-physical-content');
    const binaryData = textToBinary(state.message.substring(0, 100));
    
    content.innerHTML = `
        <div class="process-step step-success">
            <div class="process-icon">✓</div>
            <div>Electrical signals detected and converted to binary</div>
        </div>
        <div class="detail-section">
            <h4>Signal Reception</h4>
            <div class="detail-item">
                <span class="detail-label">Signal Quality:</span>
                <span class="detail-value">Excellent</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Bit Error Rate:</span>
                <span class="detail-value">1×10⁻¹²</span>
            </div>
        </div>
        <div class="binary-viz">
            ${binaryData.match(/.{1,32}/g).slice(0, 3).map(chunk => chunk).join('<br>')}
            ${binaryData.length > 96 ? '<br>...' : ''}
        </div>
        <div class="explanation-box">
            <h5>Physical Layer (Layer 1)</h5>
            <p>• Receives raw bit stream from physical medium</p>
            <p>• Converts signals to digital data</p>
            <p>• Handles signal synchronization</p>
        </div>
    `;
    
    log('Physical signals received and converted to binary', 'success', 'Physical');
    await sleep(2000);
}

async function receiverDataLinkLayer() {
    updateStatus('Data Link Layer - Frame Validation', 64);
    activateLayer('receiver', 2);
    
    const content = document.getElementById('receiver-datalink-content');
    content.innerHTML = `
        <div class="process-step step-success">
            <div class="process-icon">✓</div>
            <div>Ethernet frame validated - CRC check passed</div>
        </div>
        <div class="detail-section">
            <h4>Frame Validation</h4>
            <div class="detail-item">
                <span class="detail-label">Dest MAC:</span>
                <span class="detail-value">${state.destMAC}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Source MAC:</span>
                <span class="detail-value">${state.sourceMAC}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">CRC Status:</span>
                <span class="detail-value">Valid</span>
            </div>
        </div>
        <div class="explanation-box">
            <h5>Data Link Layer (Layer 2)</h5>
            <p>• Validates frame integrity using CRC</p>
            <p>• Checks MAC address for local delivery</p>
            <p>• Removes frame header and trailer</p>
        </div>
    `;
    
    log('Ethernet frame validated successfully', 'success', 'Data Link');
    await sleep(2000);
}

async function receiverNetworkLayer() {
    updateStatus('Network Layer - IP Processing', 71);
    activateLayer('receiver', 3);
    
    const content = document.getElementById('receiver-network-content');
    content.innerHTML = `
        <div class="process-step step-success">
            <div class="process-icon">✓</div>
            <div>IP packet validated - Destination IP matches</div>
        </div>
        <div class="detail-section">
            <h4>IP Packet Processing</h4>
            <div class="detail-item">
                <span class="detail-label">Destination IP:</span>
                <span class="detail-value">${state.destIP}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Source IP:</span>
                <span class="detail-value">${state.sourceIP}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">TTL Remaining:</span>
                <span class="detail-value">62 hops</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Protocol:</span>
                <span class="detail-value">TCP</span>
            </div>
        </div>
        <div class="explanation-box">
            <h5>Network Layer (Layer 3)</h5>
            <p>• Verifies IP packet destination address</p>
            <p>• Decrements TTL and checks for expiration</p>
            <p>• Routes packet to appropriate transport protocol</p>
        </div>
    `;
    
    log('IP packet processed successfully', 'success', 'Network');
    await sleep(2000);
}

async function receiverTransportLayer() {
    updateStatus('Transport Layer - Segment Reassembly', 78);
    activateLayer('receiver', 4);
    
    const content = document.getElementById('receiver-transport-content');
    const segments = Math.ceil(state.message.length / 100);
    
    content.innerHTML = `
        <div class="process-step step-success">
            <div class="process-icon">✓</div>
            <div>TCP segments reassembled in correct order</div>
        </div>
        <div class="detail-section">
            <h4>Transport Processing</h4>
            <div class="detail-item">
                <span class="detail-label">Source Port:</span>
                <span class="detail-value">${state.sourcePort}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Dest Port:</span>
                <span class="detail-value">${state.destPort}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Checksum:</span>
                <span class="detail-value">Verified</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Segments:</span>
                <span class="detail-value">${segments} reassembled</span>
            </div>
        </div>
        <div class="explanation-box">
            <h5>Transport Layer (Layer 4)</h5>
            <p>• Reassembles TCP segments in correct sequence</p>
            <p>• Verifies data integrity using checksum</p>
            <p>• Manages flow control and acknowledgments</p>
        </div>
    `;
    
    log('TCP segments reassembled successfully', 'success', 'Transport');
    await sleep(2000);
}

async function receiverSessionLayer() {
    updateStatus('Session Layer - Session Management', 85);
    activateLayer('receiver', 5);
    
    const content = document.getElementById('receiver-session-content');
    content.innerHTML = `
        <div class="process-step step-success">
            <div class="process-icon">✓</div>
            <div>Session ${state.sessionId} validated and maintained</div>
        </div>
        <div class="detail-section">
            <h4>Session Management</h4>
            <div class="detail-item">
                <span class="detail-label">Session ID:</span>
                <span class="detail-value">${state.sessionId}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Session Type:</span>
                <span class="detail-value">${state.sessionType}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Status:</span>
                <span class="detail-value">Active</span>
            </div>
        </div>
        <div class="explanation-box">
            <h5>Session Layer (Layer 5)</h5>
            <p>• Manages session establishment and maintenance</p>
            <p>• Coordinates dialog between applications</p>
            <p>• Handles session recovery and synchronization</p>
        </div>
    `;
    
    log(`Session ${state.sessionId} maintained`, 'success', 'Session');
    await sleep(2000);
}

async function receiverPresentationLayer() {
    updateStatus('Presentation Layer - Data Decoding', 92);
    activateLayer('receiver', 6);
    
    const content = document.getElementById('receiver-presentation-content');
    let decodedData = state.message;
    
    if (state.encoding === 'json') {
        try {
            const parsed = JSON.parse(`{"message":"${state.message}","timestamp":"${new Date().toISOString()}"}`);
            decodedData = parsed.message;
        } catch (e) {
            decodedData = state.message;
        }
    } else if (state.encoding === 'xml') {
        decodedData = state.message;
    }
    
    content.innerHTML = `
        <div class="process-step step-success">
            <div class="process-icon">✓</div>
            <div>Data decoded from ${state.encoding.toUpperCase()} format</div>
        </div>
        <div class="detail-section">
            <h4>Presentation Processing</h4>
            <div class="detail-item">
                <span class="detail-label">Decoding:</span>
                <span class="detail-value">${state.encoding.toUpperCase()}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Data Integrity:</span>
                <span class="detail-value">Verified</span>
            </div>
        </div>
        <div class="data-box">
            ${decodedData}
        </div>
        <div class="explanation-box">
            <h5>Presentation Layer (Layer 6)</h5>
            <p>• Translates data to application-readable format</p>
            <p>• Handles decryption and decompression</p>
            <p>• Ensures data format compatibility</p>
        </div>
    `;
    
    log(`Data decoded from ${state.encoding} format`, 'success', 'Presentation');
    await sleep(2000);
}

async function receiverApplicationLayer() {
    updateStatus('Application Layer - Data Delivery', 99);
    activateLayer('receiver', 7);
    
    const content = document.getElementById('receiver-app-content');
    const protocolName = getProtocolName(state.messageType);
    
    content.innerHTML = `
        <div class="process-step step-success">
            <div class="process-icon">✓</div>
            <div>Message delivered to ${protocolName} application</div>
        </div>
        <div class="detail-section">
            <h4>Application Delivery</h4>
            <div class="detail-item">
                <span class="detail-label">Protocol:</span>
                <span class="detail-value">${protocolName}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Status:</span>
                <span class="detail-value">Successfully Delivered</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Timestamp:</span>
                <span class="detail-value">${new Date().toLocaleString()}</span>
            </div>
        </div>
        <div class="data-box">
            ${state.message}
        </div>
        <div class="success-box">
            ✅ Message successfully delivered through all 7 OSI layers!
        </div>
        <div class="explanation-box">
            <h5>Application Layer (Layer 7)</h5>
            <p>• Presents data to the end-user application</p>
            <p>• Provides network services interface</p>
            <p>• Handles application-specific protocols</p>
        </div>
    `;
    
    log(`Message delivered to ${protocolName} application`, 'success', 'Application');
    await sleep(2000);
}

function getProtocolName(type) {
    const protocols = {
        'http': 'HTTP (Web)',
        'email': 'SMTP (Email)',
        'file': 'FTP (File Transfer)',
        'dns': 'DNS (Name Resolution)'
    };
    return protocols[type] || 'Unknown Protocol';
}

function resetSimulation() {
    if (state.isRunning) return;
    
    document.querySelectorAll('.layer-box').forEach(box => {
        box.classList.remove('active');
    });
    
    document.getElementById('sender-app-content').innerHTML = '<p>User interface and application services</p>';
    document.getElementById('sender-presentation-content').innerHTML = '<p>Data translation and encryption</p>';
    document.getElementById('sender-session-content').innerHTML = '<p>Session establishment and management</p>';
    document.getElementById('sender-transport-content').innerHTML = '<p>Reliable end-to-end delivery</p>';
    document.getElementById('sender-network-content').innerHTML = '<p>Logical addressing and routing</p>';
    document.getElementById('sender-datalink-content').innerHTML = '<p>Physical addressing and framing</p>';
    document.getElementById('sender-physical-content').innerHTML = '<p>Electrical signal transmission</p>';
    
    document.getElementById('receiver-app-content').innerHTML = '<p>Awaiting message delivery</p>';
    document.getElementById('receiver-presentation-content').innerHTML = '<p>Data translation and decryption</p>';
    document.getElementById('receiver-session-content').innerHTML = '<p>Session management</p>';
    document.getElementById('receiver-transport-content').innerHTML = '<p>Segment reassembly</p>';
    document.getElementById('receiver-network-content').innerHTML = '<p>Routing and addressing</p>';
    document.getElementById('receiver-datalink-content').innerHTML = '<p>Frame validation pending</p>';
    document.getElementById('receiver-physical-content').innerHTML = '<p>Awaiting signal reception</p>';
    
    document.getElementById('logContainer').innerHTML = '';
    document.getElementById('flowLabel').textContent = 'NETWORK';
    
    updateStatus('Ready', 0);
    
    log('Simulation reset - Ready for new transmission', 'info');
}

document.addEventListener('DOMContentLoaded', function() {
    log('ISO-OSI 7-Layer Model Visualization loaded successfully', 'success');
});