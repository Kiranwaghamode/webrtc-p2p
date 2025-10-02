import { useEffect, useState } from "react"

const Sender = () => {

    const [socket , setSocket] = useState<WebSocket | null>(null);

    useEffect(()=>{
        const socket = new WebSocket("ws://localhost:8080/sender")
        socket.onopen = () => {
            socket.send(JSON.stringify({type: "sender"}))
        }

        setSocket(socket);
    },[]) 

    const startSendingVideo = async () => {
      if(!socket) return;
      const pc = new RTCPeerConnection();

      pc.onnegotiationneeded = async () => {
          console.log("Negotiation needed");
          const offer = await pc.createOffer();
          await pc.setLocalDescription(offer);
          socket.send(JSON.stringify({ type: "createOffer", sdp: pc.localDescription }));
      }

      pc.onicecandidate = (event) => {
        console.log("Event", event);
        if(event.candidate){
            socket.send(JSON.stringify({type: "iceCandidate", candidate: event.candidate}))
        }
      }

      socket.onmessage = async (data) => {
        const message = JSON.parse(data.data);
        if(message.type === "createAnswer"){
            await pc.setRemoteDescription(message.sdp);
        }else if (message.type === 'iceCandidate') {
          await pc.addIceCandidate(message.candidate);
        }
      }
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      pc.addTrack(stream.getVideoTracks()[0], stream);
      

    }


  return (
    <>
        <div>Sender Page</div>
        <button onClick={startSendingVideo}>Start Video Call</button>
    </>
  )
}

export default Sender