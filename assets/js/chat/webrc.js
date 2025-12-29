document.addEventListener('DOMContentLoaded', function () {
    // Get the elements
    const voiceCallBtn = document.querySelector('a i.ti-phone');
    const videoCallBtn = document.querySelector('a i.ti-video');
    const endCallBtn = document.getElementById('endCall');
    const localVideo = document.getElementById('localVideo');
    const remoteVideo = document.getElementById('remoteVideo');
    const callContainer = document.getElementById('callContainer');

    // WebRTC configuration
    const iceServers = [
        { urls: 'stun:stun.l.google.com:19302' }  // Google STUN server
    ];

    let localStream;
    let remoteStream;
    let peerConnection;

    // Event listeners for buttons
    voiceCallBtn.addEventListener('click', function () {
        console.log("Voice Call button clicked!");
        startCall(false);  // False for voice call
    });

    videoCallBtn.addEventListener('click', function () {
        console.log("Video Call button clicked!");
        startCall(true);  // True for video call
    });

    endCallBtn.addEventListener('click', function () {
        console.log("End Call button clicked!");
        endCall();  // End the call
    });

    // Start a call
    function startCall(isVideo) {
        navigator.mediaDevices.getUserMedia({
            audio: true,
            video: isVideo  // Set video option based on isVideo parameter
        }).then(stream => {
            console.log('Local stream obtained');
            
            // Set local stream to the video element
            localStream = stream;
            localVideo.srcObject = localStream;
            localVideo.style.display = 'block';  // Show local video
            
            // Set up PeerConnection
            peerConnection = new RTCPeerConnection({ iceServers });
            peerConnection.addEventListener('icecandidate', handleICECandidate);
            peerConnection.addEventListener('track', handleTrackEvent);

            // Add tracks to PeerConnection
            localStream.getTracks().forEach(track => {
                peerConnection.addTrack(track, localStream);
            });

            // Show the call container (for video or voice)
            callContainer.style.display = 'block';

            // Create an offer for video call
            if (isVideo) {
                createOffer();
            } else {
                console.log('Voice call started');
            }
        }).catch(err => {
            console.error('Error accessing media devices', err);
        });
    }

    // Create an offer for video call
    function createOffer() {
        peerConnection.createOffer().then(offer => {
            return peerConnection.setLocalDescription(offer);
        }).then(() => {
            console.log('Offer created and set as local description');
            // Normally, you'd send this offer to the remote peer via signaling (skipping this for local testing)
        }).catch(err => {
            console.error('Error creating offer', err);
        });
    }

    // Handle ICE candidate
    function handleICECandidate(event) {
        if (event.candidate) {
            console.log('New ICE candidate', event.candidate);
            // Normally, send this candidate to the remote peer via signaling
        }
    }

    // Handle remote track (video/audio from peer)
    function handleTrackEvent(event) {
        remoteStream = event.streams[0];
        remoteVideo.srcObject = remoteStream;
        console.log('Remote stream received');
    }

    // End the call
    function endCall() {
        console.log('Ending the call');
        
        // Stop the media tracks for local stream if it exists
        if (localStream) {
            localStream.getTracks().forEach(track => track.stop());
        }
    
        // Stop the media tracks for remote stream if it exists
        if (remoteStream) {
            remoteStream.getTracks().forEach(track => track.stop());
        }
    
        // Close the peer connection if it exists
        if (peerConnection) {
            peerConnection.close();
            peerConnection = null;
        }
    
        // Hide call UI and reset the video elements
        callContainer.style.display = 'none';
        localVideo.style.display = 'none';
        remoteVideo.style.display = 'none';
    }
    
});
