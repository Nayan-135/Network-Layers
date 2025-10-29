let state = {
    message: '',
    messageType: 'http',
    mss: 1460,
    sourceIP: '192.168.1.100',
    destIP: '203.0.113.50',
    sourceMAC: 'AA:BB:CC:DD:EE:FF',
    destMAC: '11:22:33:44:55:66',
    sourcePort: 0,
    destPort: 0,
    segments: [],
    isRunning: false,
    errorType: 'none'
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

function updateStatus(text, segments, progress) {
    document.getElementById('statusText').textContent = text;
    document.getElementById('segmentCount').textContent = segments;
    document.getElementById('progressBar').style.width = `${progress}%`;
}

function activateLayer(side, layer) {
    document.querySelectorAll(`#${side}-layer1, #${side}-layer2, #${side}-layer3, #${side}-layer4, #${side}-layer5`).forEach(el => {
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

async function startTransmission() {
    if (state.isRunning) return;
    
    state.isRunning = true;
    startBtn.disabled = true;
    
    state.message = document.getElementById('messageInput').value;
    state.messageType = document.getElementById('messageType').value;
    state.mss = parseInt(document.getElementById('mssInput').value);
    state.sourceIP = document.getElementById('sourceIP').value;
    state.destIP = document.getElementById('destIP').value;
    state.errorType = document.getElementById('errorType').value;
    
    if (state.messageType === 'http') {
        state.sourcePort = 52341;
        state.destPort = 80;
    } else if (state.messageType === 'email') {
        state.sourcePort = 51892;
        state.destPort = 25;
    } else {
        state.sourcePort = 53412;
        state.destPort = 21;
    }
    
    log('Initiating TCP/IP transmission protocol', 'success');
    
    try {
        await senderApplicationLayer();
        await sleep(1500);
        
        await senderTransportLayer();
        await sleep(1800);
        
        await senderNetworkLayer();
        await sleep(1500);
        
        await senderDataLinkLayer();
        await sleep(1500);
        
        await senderPhysicalLayer();
        await sleep(2000);
        
        updateStatus('Data Transmission In Progress', state.segments.length, 50);
        document.getElementById('flowLabel').textContent = 'TRANSMITTING';
        await sleep(1500);
        
        await receiverPhysicalLayer();
        await sleep(1500);
        
        await receiverDataLinkLayer();
        await sleep(1800);
        
        await receiverNetworkLayer();
        await sleep(1500);
        
        await receiverTransportLayer();
        await sleep(1800);
        
        await receiverApplicationLayer();
        await sleep(1000);
        
        log('Complete transmission cycle finished successfully', 'success');
        updateStatus('Transmission Complete', state.segments.length, 100);
        document.getElementById('flowLabel').textContent = 'COMPLETED';
        
    } catch (error) {
        log(`Transmission error: ${error.message}`, 'error');
    } finally {
        state.isRunning = false;
        startBtn.disabled = false;
    }
}

async function senderApplicationLayer() {
    updateStatus('Application Layer Processing', 0, 5);
    activateLayer('sender', 5);
    
    let protocol = state.messageType.toUpperCase();
    let header = '';
    let description = '';
    
    if (state.messageType === 'http') {
        header = 'GET /index.html HTTP/1.1\nHost: www.example.com\nUser-Agent: Mozilla/5.0\nAccept: text/html\nConnection: keep-alive';
        description = 'HTTP request prepared for web server communication';
    } else if (state.messageType === 'email') {
        header = 'From: sender@example.com\nTo: recipient@example.com\nSubject: TCP/IP Demonstration\nMIME-Version: 1.0\nContent-Type: text/plain';
        description = 'Email message formatted according to SMTP protocol';
    } else {
        header = 'USER anonymous\nPASS guest@\nSTOR document.txt\nTYPE I\nMODE S';
        description = 'File transfer command prepared for FTP server';
    }
    
    document.getElementById('sender-app-content').innerHTML = `
        <div class="explanation-box">
            <h5>APPLICATION LAYER PROCESSING</h5>
            <p><strong>Purpose:</strong> Create application-specific data format</p>
            <p><strong>Protocol:</strong> ${protocol}</p>
            <p><strong>Process:</strong> ${description}</p>
        </div>

        <div class="process-step step-processing">
            <div class="process-icon">1</div>
            <div>User data received from application</div>
        </div>

        <div class="process-step step-processing">
            <div class="process-icon">2</div>
            <div>Protocol header information added</div>
        </div>

        <div class="detail-section">
            <h4>${protocol} Protocol Header</h4>
            <div style="font-family: 'Courier New', monospace; font-size: 0.8em; line-height: 1.8; white-space: pre-line;">${header}</div>
        </div>

        <div class="data-box">
Message Content: ${state.message.substring(0, 150)}${state.message.length > 150 ? '...' : ''}
        </div>

        <div class="process-step step-success">
            <div class="process-icon">✓</div>
            <div>Total application data size: ${state.message.length} bytes</div>
        </div>

        <div class="explanation-box">
            <h5>WHAT HAPPENS HERE</h5>
            <p>The application layer formats data according to the specific protocol requirements. Headers contain metadata like source, destination, content type, and protocol-specific commands. This formatted data is then passed down to the transport layer.</p>
        </div>
    `;
    
    log(`Application layer: ${protocol} data prepared`, 'info', 'Layer 5');
    log(`Message size: ${state.message.length} bytes`, 'info', 'Layer 5');
}

async function senderTransportLayer() {
    updateStatus('Transport Layer - TCP Processing', 0, 15);
    activateLayer('sender', 4);
    
    const numSegments = Math.ceil(state.message.length / state.mss);
    state.segments = [];
    
    let sequenceNum = 1000;
    for (let i = 0; i < numSegments; i++) {
        const start = i * state.mss;
        const end = Math.min(start + state.mss, state.message.length);
        state.segments.push({
            num: i + 1,
            seq: sequenceNum,
            ack: 0,
            data: state.message.substring(start, end),
            size: end - start,
            checksum: calculateChecksum(state.message.substring(start, end))
        });
        sequenceNum += (end - start);
    }
    
    let handshakeHTML = `
        <div class="explanation-box">
            <h5>TCP THREE-WAY HANDSHAKE</h5>
            <p><strong>Purpose:</strong> Establish reliable connection before data transfer</p>
            <p><strong>Process:</strong> Synchronize sequence numbers and confirm both sides are ready</p>
        </div>

        <div class="handshake-viz">
    `;
    
    document.getElementById('sender-transport-content').innerHTML = handshakeHTML;
    await sleep(500);
    
    handshakeHTML += `<div class="process-step step-processing">
        <div class="process-icon">1</div>
        <div><strong>SYN:</strong> Client sends synchronization request (Seq=${state.segments[0].seq})</div>
    </div>`;
    document.getElementById('sender-transport-content').innerHTML = handshakeHTML;
    log('TCP Handshake: SYN packet sent', 'info', 'Layer 4');
    await sleep(1000);
    
    handshakeHTML += `<div class="process-step step-processing">
        <div class="process-icon">2</div>
        <div><strong>SYN-ACK:</strong> Server acknowledges and sends its own SYN (Ack=${state.segments[0].seq + 1}, Seq=5000)</div>
    </div>`;
    document.getElementById('sender-transport-content').innerHTML = handshakeHTML;
    log('TCP Handshake: SYN-ACK received', 'info', 'Layer 4');
    await sleep(1000);
    
    handshakeHTML += `<div class="process-step step-success">
        <div class="process-icon">3</div>
        <div><strong>ACK:</strong> Client acknowledges server's SYN (Ack=5001)</div>
    </div>`;
    document.getElementById('sender-transport-content').innerHTML = handshakeHTML;
    log('TCP Handshake: Connection established', 'success', 'Layer 4');
    await sleep(1000);
    
    let segmentsHTML = `
        <div class="explanation-box">
            <h5>DATA SEGMENTATION</h5>
            <p><strong>Purpose:</strong> Break large data into manageable segments</p>
            <p><strong>MSS:</strong> ${state.mss} bytes per segment</p>
            <p><strong>Segments:</strong> ${numSegments} segments created</p>
        </div>
    `;
    
    document.getElementById('sender-transport-content').innerHTML = segmentsHTML;
    await sleep(500);
    
    for (let i = 0; i < state.segments.length; i++) {
        const segment = state.segments[i];
        segmentsHTML += `
            <div class="process-step step-processing">
                <div class="process-icon">${i + 1}</div>
                <div>Segment ${segment.num}: Seq=${segment.seq}, Size=${segment.size} bytes, Checksum=${segment.checksum}</div>
            </div>
        `;
        document.getElementById('sender-transport-content').innerHTML = segmentsHTML;
        log(`Segment ${segment.num} created: Seq=${segment.seq}, Size=${segment.size} bytes`, 'info', 'Layer 4');
        await sleep(300);
    }
    
    segmentsHTML += `
        <div class="explanation-box">
            <h5>TRANSPORT LAYER RESPONSIBILITIES</h5>
            <p><strong>Connection Management:</strong> Three-way handshake establishes reliable connection</p>
            <p><strong>Segmentation:</strong> Large data broken into smaller segments</p>
            <p><strong>Flow Control:</strong> Prevents overwhelming the receiver</p>
            <p><strong>Error Detection:</strong> Checksums verify data integrity</p>
            <p><strong>Port Addressing:</strong> Source Port: ${state.sourcePort}, Destination Port: ${state.destPort}</p>
        </div>
    `;
    
    document.getElementById('sender-transport-content').innerHTML = segmentsHTML;
}

async function senderNetworkLayer() {
    updateStatus('Network Layer - IP Processing', state.segments.length, 25);
    activateLayer('sender', 3);
    
    let networkHTML = `
        <div class="explanation-box">
            <h5>NETWORK LAYER PROCESSING</h5>
            <p><strong>Purpose:</strong> Logical addressing and routing across networks</p>
            <p><strong>Protocol:</strong> IP (Internet Protocol)</p>
            <p><strong>Process:</strong> Add IP headers and prepare for routing</p>
        </div>

        <div class="detail-section">
            <h4>IP HEADER INFORMATION</h4>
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
                <span class="detail-value">TCP (6)</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">TTL (Time to Live):</span>
                <span class="detail-value">64 hops</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">IP Version:</span>
                <span class="detail-value">IPv4</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Header Checksum:</span>
                <span class="detail-value">${calculateIPChecksum(state.sourceIP, state.destIP)}</span>
            </div>
        </div>
    `;
    
    document.getElementById('sender-network-content').innerHTML = networkHTML;
    await sleep(500);
    
    networkHTML += `
        <div class="process-step step-processing">
            <div class="process-icon">1</div>
            <div>IP header added to each segment with source/destination addresses</div>
        </div>
    `;
    document.getElementById('sender-network-content').innerHTML = networkHTML;
    await sleep(800);
    
    networkHTML += `
        <div class="process-step step-processing">
            <div class="process-icon">2</div>
            <div>Route calculation based on destination IP address</div>
        </div>
    `;
    document.getElementById('sender-network-content').innerHTML = networkHTML;
    await sleep(800);
    
    networkHTML += `
        <div class="process-step step-success">
            <div class="process-icon">✓</div>
            <div>${state.segments.length} packets created, ready for data link layer</div>
        </div>

        <div class="explanation-box">
            <h5>WHAT HAPPENS HERE</h5>
            <p>The network layer adds logical addressing (IP addresses) and determines the best path through the network. It handles fragmentation if needed and implements TTL to prevent infinite loops. Each packet can take different routes to reach the destination.</p>
        </div>
    `;
    
    document.getElementById('sender-network-content').innerHTML = networkHTML;
    log(`Network layer: ${state.segments.length} packets created with IP headers`, 'info', 'Layer 3');
    log(`Source: ${state.sourceIP}, Destination: ${state.destIP}`, 'info', 'Layer 3');
}

async function senderDataLinkLayer() {
    updateStatus('Data Link Layer - Frame Creation', state.segments.length, 35);
    activateLayer('sender', 2);
    
    let datalinkHTML = `
        <div class="explanation-box">
            <h5>DATA LINK LAYER PROCESSING</h5>
            <p><strong>Purpose:</strong> Physical addressing and error detection</p>
            <p><strong>Protocol:</strong> Ethernet (IEEE 802.3)</p>
            <p><strong>Process:</strong> Frame encapsulation and MAC addressing</p>
        </div>

        <div class="detail-section">
            <h4>ETHERNET FRAME HEADER</h4>
            <div class="detail-item">
                <span class="detail-label">Destination MAC:</span>
                <span class="detail-value">${state.destMAC}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Source MAC:</span>
                <span class="detail-value">${state.sourceMAC}</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">EtherType:</span>
                <span class="detail-value">0x0800 (IPv4)</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">Frame Check Sequence:</span>
                <span class="detail-value">CRC-32</span>
            </div>
        </div>
    `;
    
    document.getElementById('sender-datalink-content').innerHTML = datalinkHTML;
    await sleep(500);
    
    datalinkHTML += `
        <div class="process-step step-processing">
            <div class="process-icon">1</div>
            <div>Ethernet frame header added with MAC addresses</div>
        </div>
    `;
    document.getElementById('sender-datalink-content').innerHTML = datalinkHTML;
    await sleep(800);
    
    datalinkHTML += `
        <div class="process-step step-processing">
            <div class="process-icon">2</div>
            <div>CRC-32 checksum calculated for error detection</div>
        </div>
    `;
    document.getElementById('sender-datalink-content').innerHTML = datalinkHTML;
    await sleep(800);
    
    datalinkHTML += `
        <div class="process-step step-success">
            <div class="process-icon">✓</div>
            <div>${state.segments.length} frames ready for physical transmission</div>
        </div>

        <div class="binary-viz">
Frame Structure: [PREAMBLE] [DEST_MAC] [SRC_MAC] [ETHERTYPE] [IP_HEADER] [TCP_HEADER] [DATA] [FCS]
        </div>

        <div class="explanation-box">
            <h5>WHAT HAPPENS HERE</h5>
            <p>The data link layer adds physical addressing (MAC addresses) and creates frames with error detection. It handles local network delivery and media access control. The Frame Check Sequence (FCS) allows receivers to detect transmission errors.</p>
        </div>
    `;
    
    document.getElementById('sender-datalink-content').innerHTML = datalinkHTML;
    log(`Data link layer: ${state.segments.length} Ethernet frames created`, 'info', 'Layer 2');
    log(`Source MAC: ${state.sourceMAC}, Destination MAC: ${state.destMAC}`, 'info', 'Layer 2');
}

async function senderPhysicalLayer() {
    updateStatus('Physical Layer - Signal Transmission', state.segments.length, 45);
    activateLayer('sender', 1);
    
    let physicalHTML = `
        <div class="explanation-box">
            <h5>PHYSICAL LAYER PROCESSING</h5>
            <p><strong>Purpose:</strong> Convert digital data to physical signals</p>
            <p><strong>Medium:</strong> Electrical signals over copper wire</p>
            <p><strong>Process:</strong> Signal encoding and transmission</p>
        </div>

        <div class="process-step step-processing">
            <div class="process-icon">1</div>
            <div>Converting frames to binary signals (Manchester encoding)</div>
        </div>
    `;
    
    document.getElementById('sender-physical-content').innerHTML = physicalHTML;
    await sleep(800);
    
    physicalHTML += `
        <div class="process-step step-processing">
            <div class="process-icon">2</div>
            <div>Applying signal modulation for transmission medium</div>
        </div>
    `;
    document.getElementById('sender-physical-content').innerHTML = physicalHTML;
    await sleep(800);
    
    physicalHTML += `
        <div class="process-step step-success">
            <div class="process-icon">✓</div>
            <div>Data transmission initiated - ${state.segments.length} frames being sent</div>
        </div>

        <div class="binary-viz">
10101010 10101010 10101010 10101010 10101010 10101010 10101010 10101011
${generateBinarySegment()}
        </div>

        <div class="explanation-box">
            <h5>WHAT HAPPENS HERE</h5>
            <p>The physical layer converts binary data into electrical, optical, or radio signals. It handles signal encoding, timing, and physical transmission. This layer deals with raw bit streams and physical connection characteristics.</p>
        </div>
    `;
    
    document.getElementById('sender-physical-content').innerHTML = physicalHTML;
    log(`Physical layer: Transmission started - ${state.segments.length} frames`, 'info', 'Layer 1');
}

async function receiverPhysicalLayer() {
    updateStatus('Physical Layer - Signal Reception', state.segments.length, 55);
    activateLayer('receiver', 1);
    
    let physicalHTML = `
        <div class="explanation-box">
            <h5>PHYSICAL LAYER RECEPTION</h5>
            <p><strong>Purpose:</strong> Convert physical signals back to digital data</p>
            <p><strong>Process:</strong> Signal demodulation and bit recovery</p>
        </div>

        <div class="process-step step-processing">
            <div class="process-icon">1</div>
            <div>Receiving electrical signals from transmission medium</div>
        </div>
    `;
    
    document.getElementById('receiver-physical-content').innerHTML = physicalHTML;
    await sleep(800);
    
    physicalHTML += `
        <div class="process-step step-processing">
            <div class="process-icon">2</div>
            <div>Demodulating signals and recovering bit stream</div>
        </div>
    `;
    document.getElementById('receiver-physical-content').innerHTML = physicalHTML;
    await sleep(800);
    
    physicalHTML += `
        <div class="process-step step-success">
            <div class="process-icon">✓</div>
            <div>Binary data recovered from physical signals</div>
        </div>

        <div class="binary-viz">
Signal Recovery: [PREAMBLE DETECTED] → [BIT SYNCHRONIZATION] → [DATA EXTRACTION]
        </div>

        <div class="explanation-box">
            <h5>WHAT HAPPENS HERE</h5>
            <p>The receiving physical layer detects signals, synchronizes timing, and converts them back to binary data. It handles signal quality, noise reduction, and clock recovery to accurately reconstruct the original bit stream.</p>
        </div>
    `;
    
    document.getElementById('receiver-physical-content').innerHTML = physicalHTML;
    log('Physical layer: Signals received and converted to binary', 'info', 'Layer 1');
}

async function receiverDataLinkLayer() {
    updateStatus('Data Link Layer - Frame Validation', state.segments.length, 65);
    activateLayer('receiver', 2);
    
    let datalinkHTML = `
        <div class="explanation-box">
            <h5>DATA LINK LAYER VALIDATION</h5>
            <p><strong>Purpose:</strong> Frame validation and error checking</p>
            <p><strong>Process:</strong> MAC address verification and CRC checking</p>
        </div>
    `;
    
    document.getElementById('receiver-datalink-content').innerHTML = datalinkHTML;
    await sleep(500);
    
    if (state.errorType === 'corruption' && Math.random() > 0.7) {
        datalinkHTML += `
            <div class="error-box">
                <strong>CRC ERROR DETECTED:</strong> Frame checksum mismatch - possible data corruption
            </div>
            <div class="process-step step-error">
                <div class="process-icon">✗</div>
                <div>Frame discarded due to checksum failure</div>
            </div>
        `;
        document.getElementById('receiver-datalink-content').innerHTML = datalinkHTML;
        log('Data link layer: CRC error detected - frame discarded', 'error', 'Layer 2');
        await sleep(1500);
    } else {
        datalinkHTML += `
            <div class="process-step step-processing">
                <div class="process-icon">1</div>
                <div>Verifying destination MAC address: ${state.destMAC}</div>
            </div>
        `;
        document.getElementById('receiver-datalink-content').innerHTML = datalinkHTML;
        await sleep(800);
        
        datalinkHTML += `
            <div class="process-step step-processing">
                <div class="process-icon">2</div>
                <div>CRC-32 checksum validation successful</div>
            </div>
        `;
        document.getElementById('receiver-datalink-content').innerHTML = datalinkHTML;
        await sleep(800);
        
        datalinkHTML += `
            <div class="process-step step-success">
                <div class="process-icon">✓</div>
                <div>Frame validated, stripping Ethernet header</div>
            </div>
            <div class="success-box">
                <strong>FRAME VALIDATION SUCCESSFUL:</strong> No transmission errors detected
            </div>
        `;
        document.getElementById('receiver-datalink-content').innerHTML = datalinkHTML;
        log('Data link layer: Frame validation successful', 'success', 'Layer 2');
    }
    
    await sleep(1000);
}

async function receiverNetworkLayer() {
    updateStatus('Network Layer - IP Processing', state.segments.length, 75);
    activateLayer('receiver', 3);
    
    let networkHTML = `
        <div class="explanation-box">
            <h5>NETWORK LAYER PROCESSING</h5>
            <p><strong>Purpose:</strong> IP address verification and packet routing</p>
            <p><strong>Process:</strong> IP header validation and defragmentation</p>
        </div>

        <div class="process-step step-processing">
            <div class="process-icon">1</div>
            <div>Verifying destination IP address: ${state.destIP}</div>
        </div>
    `;
    
    document.getElementById('receiver-network-content').innerHTML = networkHTML;
    await sleep(800);
    
    networkHTML += `
        <div class="process-step step-processing">
            <div class="process-icon">2</div>
            <div>Checking IP header checksum and TTL</div>
        </div>
    `;
    document.getElementById('receiver-network-content').innerHTML = networkHTML;
    await sleep(800);
    
    if (state.errorType === 'loss' && Math.random() > 0.8) {
        networkHTML += `
            <div class="warning-box">
                <strong>PACKET LOSS DETECTED:</strong> Some packets missing in sequence
            </div>
            <div class="process-step step-warning">
                <div class="process-icon">!</div>
                <div>Requesting retransmission of missing packets</div>
            </div>
        `;
        document.getElementById('receiver-network-content').innerHTML = networkHTML;
        log('Network layer: Packet loss detected - requesting retransmission', 'warning', 'Layer 3');
        await sleep(1500);
    } else {
        networkHTML += `
            <div class="process-step step-success">
                <div class="process-icon">✓</div>
                <div>IP validation successful, stripping IP header</div>
            </div>
        `;
        document.getElementById('receiver-network-content').innerHTML = networkHTML;
        log('Network layer: IP validation successful', 'success', 'Layer 3');
    }
    
    await sleep(1000);
}

async function receiverTransportLayer() {
    updateStatus('Transport Layer - TCP Processing', state.segments.length, 85);
    activateLayer('receiver', 4);
    
    let transportHTML = `
        <div class="explanation-box">
            <h5>TRANSPORT LAYER PROCESSING</h5>
            <p><strong>Purpose:</strong> Segment reassembly and reliability verification</p>
            <p><strong>Process:</strong> TCP validation and data reconstruction</p>
        </div>
    `;
    
    document.getElementById('receiver-transport-content').innerHTML = transportHTML;
    await sleep(500);
    
    if (state.errorType === 'delay' && Math.random() > 0.7) {
        transportHTML += `
            <div class="warning-box">
                <strong>OUT-OF-ORDER PACKETS:</strong> Segments received in wrong sequence
            </div>
            <div class="process-step step-warning">
                <div class="process-icon">!</div>
                <div>Reordering segments using sequence numbers</div>
            </div>
        `;
        document.getElementById('receiver-transport-content').innerHTML = transportHTML;
        log('Transport layer: Out-of-order segments detected - reordering', 'warning', 'Layer 4');
        await sleep(1500);
    }
    
    transportHTML += `
        <div class="process-step step-processing">
            <div class="process-icon">1</div>
            <div>Verifying TCP checksums for data integrity</div>
        </div>
    `;
    document.getElementById('receiver-transport-content').innerHTML = transportHTML;
    await sleep(800);
    
    transportHTML += `
        <div class="process-step step-processing">
            <div class="process-icon">2</div>
            <div>Reassembling segments in correct order</div>
        </div>
    `;
    document.getElementById('receiver-transport-content').innerHTML = transportHTML;
    await sleep(800);
    
    for (let i = 0; i < state.segments.length; i++) {
        transportHTML += `
            <div class="process-step step-success">
                <div class="process-icon">${i + 1}</div>
                <div>Segment ${i + 1} verified and added to reassembly buffer</div>
            </div>
        `;
        document.getElementById('receiver-transport-content').innerHTML = transportHTML;
        await sleep(300);
    }
    
    transportHTML += `
        <div class="process-step step-success">
            <div class="process-icon">✓</div>
            <div>Sending TCP ACK for successful reception</div>
        </div>

        <div class="explanation-box">
            <h5>TRANSPORT LAYER RESPONSIBILITIES</h5>
            <p><strong>Reliability:</strong> Ensures all data arrives correctly</p>
            <p><strong>Ordering:</strong> Reassembles segments in proper sequence</p>
            <p><strong>Flow Control:</strong> Manages data flow between endpoints</p>
            <p><strong>Error Recovery:</strong> Handles retransmission when needed</p>
        </div>
    `;
    
    document.getElementById('receiver-transport-content').innerHTML = transportHTML;
    log(`Transport layer: ${state.segments.length} segments reassembled successfully`, 'success', 'Layer 4');
}

async function receiverApplicationLayer() {
    updateStatus('Application Layer - Data Delivery', state.segments.length, 95);
    activateLayer('receiver', 5);
    
    let appHTML = `
        <div class="explanation-box">
            <h5>APPLICATION LAYER DELIVERY</h5>
            <p><strong>Purpose:</strong> Present data to the receiving application</p>
            <p><strong>Protocol:</strong> ${state.messageType.toUpperCase()}</p>
            <p><strong>Process:</strong> Protocol processing and data presentation</p>
        </div>

        <div class="process-step step-processing">
            <div class="process-icon">1</div>
            <div>Processing ${state.messageType.toUpperCase()} protocol headers</div>
        </div>
    `;
    
    document.getElementById('receiver-app-content').innerHTML = appHTML;
    await sleep(800);
    
    appHTML += `
        <div class="process-step step-processing">
            <div class="process-icon">2</div>
            <div>Extracting application data from received segments</div>
        </div>
    `;
    document.getElementById('receiver-app-content').innerHTML = appHTML;
    await sleep(800);
    
    appHTML += `
        <div class="process-step step-success">
            <div class="process-icon">✓</div>
            <div>Complete message delivered to application</div>
        </div>

        <div class="success-box">
            <strong>TRANSMISSION SUCCESSFUL:</strong> ${state.message.length} bytes delivered intact
        </div>

        <div class="data-box">
Received Message: ${state.message.substring(0, 150)}${state.message.length > 150 ? '...' : ''}
        </div>

        <div class="explanation-box">
            <h5>END-TO-END PROCESS COMPLETE</h5>
            <p>The complete TCP/IP protocol stack has successfully processed the transmission from application layer to physical layer and back. All reliability mechanisms, error checking, and protocol processing have ensured the data arrived exactly as sent.</p>
        </div>
    `;
    
    document.getElementById('receiver-app-content').innerHTML = appHTML;
    log(`Application layer: ${state.message.length} bytes delivered to application`, 'success', 'Layer 5');
    log('Complete TCP/IP transmission cycle finished successfully', 'success', 'SYSTEM');
}

function resetSimulation() {
    state.isRunning = false;
    state.segments = [];
    startBtn.disabled = false;
    
    document.getElementById('logContainer').innerHTML = '';
    document.getElementById('progressBar').style.width = '0%';
    document.getElementById('segmentCount').textContent = '0';
    document.getElementById('statusText').textContent = 'Ready';
    document.getElementById('flowLabel').textContent = 'NETWORK';
    
    document.querySelectorAll('.layer-box').forEach(box => {
        box.classList.remove('active');
    });
    
    document.getElementById('sender-app-content').innerHTML = '<p>Preparing application data for transmission</p>';
    document.getElementById('sender-transport-content').innerHTML = '<p>Establishing reliable connection and segmenting data</p>';
    document.getElementById('sender-network-content').innerHTML = '<p>Adding logical addressing and routing information</p>';
    document.getElementById('sender-datalink-content').innerHTML = '<p>Adding physical addressing and error detection</p>';
    document.getElementById('sender-physical-content').innerHTML = '<p>Converting to binary signals for transmission</p>';
    
    document.getElementById('receiver-app-content').innerHTML = '<p>Awaiting complete message delivery</p>';
    document.getElementById('receiver-transport-content').innerHTML = '<p>Segment reassembly and reliability checks</p>';
    document.getElementById('receiver-network-content').innerHTML = '<p>IP address verification and routing</p>';
    document.getElementById('receiver-datalink-content').innerHTML = '<p>Frame validation and error detection</p>';
    document.getElementById('receiver-physical-content').innerHTML = '<p>Awaiting binary signal reception</p>';
    
    log('Simulation reset - ready for new transmission', 'info');
}

function calculateChecksum(data) {
    let sum = 0;
    for (let i = 0; i < data.length; i++) {
        sum += data.charCodeAt(i);
    }
    return (sum & 0xFFFF).toString(16).toUpperCase();
}

function calculateIPChecksum(sourceIP, destIP) {
    let sum = 0;
    sourceIP.split('.').forEach(octet => sum += parseInt(octet));
    destIP.split('.').forEach(octet => sum += parseInt(octet));
    return (sum & 0xFFFF).toString(16).toUpperCase();
}

function generateBinarySegment() {
    const binaryChars = ['01001000', '01100101', '01101100', '01101100', '01101111'];
    return binaryChars.slice(0, 3).join(' ') + ' ...';
}

document.addEventListener('DOMContentLoaded', function() {
    log('TCP/IP Protocol Stack Visualization initialized', 'success');
    log('Configure transmission parameters and click "Start Transmission"', 'info');
});