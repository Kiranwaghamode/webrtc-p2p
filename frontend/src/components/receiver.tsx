import { useEffect } from "react"

    

const Receiver = () => {

    
    
    useEffect(()=>{
        const socket = new WebSocket("ws://localhost:8080/receiver")
        socket.onopen = () => {
            socket.send(JSON.stringify({type: "receiver"}))
        }



        socket.onmessage = async (data) => {
            const message = JSON.parse(data.data);
            const pc : RTCPeerConnection | null = null;

            if(message.type === "createOffer"){
                const pc = new RTCPeerConnection();
                pc.setRemoteDescription(message.sdp);
                pc.onicecandidate = (event) => {
                  console.log("Event", event);
                  if(event.candidate){ 
                      socket.send(JSON.stringify({type: "iceCandidate", candidate: event.candidate}))
                  }
                }
                pc.ontrack = (event) => {
                  const video = document.createElement('video');
                  video.controls = true;
                  document.body.appendChild(video);
                  video.srcObject = new MediaStream([event.track]);
                  video.play();
                }


                const answer = await pc.createAnswer();
                await pc.setLocalDescription(answer);
                socket.send(JSON.stringify({type: "createAnswer", sdp: pc.localDescription}) );
            }else if(message.type === 'iceCandidate') {
              //@ts-ignore
              pc?.addIceCandidate(message.candidate);
            }
        }

    },[])

  return (
    <div>receiver page</div>
  )
}

export default Receiver