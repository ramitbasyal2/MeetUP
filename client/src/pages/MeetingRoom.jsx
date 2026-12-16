import React, { useCallback, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { dummyMeetingDetails, dummyUser } from '../assets/asset';
import VideoGrid from '../components/meeting/VideoGrid';
import useWebRTC from '../hooks/useWebRTC';
import ChatPanel from '../components/meeting/ChatPanel';
import { useChat } from '../hooks/useChat';
import ParticipantList from '../components/meeting/ParticipantList';
import ControlBar from '../components/meeting/ControlBar';
import toast from 'react-hot-toast';

const MeetingRoom = () => {
 const {meetingId} = useParams();
 const navigate = useNavigate();
 const userdata = dummyUser;

 const [isParticipantsOpen, setIsParticipantOpen] = useState(false);

 const handleMeetingEnded = useCallback(()=> {
     navigate('/dashboard')
 },[navigate]);


//  Initialize webRTC
const {localStream, remoteUsers, audioEnabled, videoEnabled,toggleAudio,
   toggleVideo, endMeeting} = useWebRTC(meetingId, userdata, handleMeetingEnded)

// Initialize chat
const {messages,  sendMessage, unreadCount, isChatOpen,toggleChat} = useChat(meetingId, userdata)

 const isHost = true;

 const handleLeave = ()=>{
   toast.success("You left the meeting");
   navigate("/dashboard")
 }

 const handleEndMeeting = ()=>{
    endMeeting();
    toast.success("Meeting ended for all participants");
    navigate("/dashboard")
 }

  return (
    <div className='h-screen w-screen bg-slate-100 flex flex-col overflow-hidden
    relative font-sans'>
      {/* Top bar */}
      <header className='w-full bg-white/90 backdrop-blur-md px-6 py-3 border-b
      border-slate-200 flex items-center justify-between z-30 shadow-xs '>
         <div className='flex items-center gap-3'>
            <h2 className='text-base font-semibold text-slate-900 tracking-tight'>
              {dummyMeetingDetails.title} ({meetingId || dummyMeetingDetails.meetingId})
            </h2>
            <span className='size-1.5 rounded-full bg-emerald-500 animate-pulse' />
         </div>
      </header>

      {/* Main content area (video grid + side penels) */}
      <div className='flex-1 flex overflow-hidden relative'>
         {/* Video grid center // we should use webrtc for video */}
       <VideoGrid localStream={localStream}
                 localUser={userdata}
                 remoteUsers={remoteUsers}
                 audioEnabled={audioEnabled}
                 videoEnabled={videoEnabled} />

         {/* In-meeting chat drawer */}
              <ChatPanel 
              isOpen={isChatOpen}
              onClose={toggleChat}
              messages={messages}
              onSendMessage={sendMessage}
              currentUser={userdata} />

              
         {/* Participants Drawer */}
         <ParticipantList
           isOpen={isParticipantsOpen}
           onClose={()=> setIsParticipantOpen(false)}
           localUser={userdata}
           localAudio={audioEnabled}
           localVideo={videoEnabled}
           remoteUsers={remoteUsers}
           meetingHostId={dummyUser.id}
          />

       
      </div>
        {/* Bottom Floating control Bar */}
          <ControlBar 
           roomId={meetingId || dummyMeetingDetails.meetingId }
           audioEnabled={audioEnabled}
           videoEnabled={videoEnabled}
           onToggleAudio={toggleAudio}
           onToggleVideo={toggleVideo}
           onToggleChat={toggleChat}
           onToggleParticipants={()=> setIsParticipantOpen((prev)=> !prev)}
           isChatOpen={isChatOpen}
           isParticipantsOpen={isParticipantsOpen}
           unreadCount={unreadCount}
           participantCount={1 + remoteUsers.length}
           isHost={isHost}
           onLeave={handleLeave}
           onEndMeeting={handleEndMeeting}
          /> 

    </div>
  )
}

export default MeetingRoom