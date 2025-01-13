import React, { useEffect, useState } from 'react';

function UserList() {
    // Playing song function
    const playSound = () => {
        const songs = ["OpusLyra-A.ogg", "OpusLyra-B.ogg", "OpusLyra-C.ogg", "OpusLyra-D.ogg", "OpusLyra-E.ogg", "OpusLyra-F.ogg"];

        // Generate a random number ( songs array size - 1) 
        const randomIndex = Math.floor(Math.random() * songs.length);
        
        // random song
        const randomSong = songs[randomIndex];

        const audio = new Audio(`https://www.opusmajor.io/audio/${randomSong}`);
        
        audio.play().catch((error) => {
            console.error('Error :', error);
        });
    };

    return (
        <div className="container">
            <div onClick={() => { playSound();}} > 
                Test
            </div>
        </div>
     
    );
}

export default UserList;
