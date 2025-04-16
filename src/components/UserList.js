import React, { useEffect, useRef } from 'react';
import './userList.css'; // Use a simplified version now

function UserList() {
  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    const items = list.querySelectorAll('li');

    const setIndex = (event) => {
      const closest = event.target.closest('li');
      if (closest) {
        const index = [...items].indexOf(closest);
        const cols = new Array(items.length)
          .fill()
          .map((_, i) => {
            items[i].dataset.active = (index === i).toString();
            return index === i ? '10fr' : '1fr';
          })
          .join(' ');
        list.style.setProperty('grid-template-columns', cols);
      }
    };

    const resync = () => {
      const w = Math.max(...[...items].map((i) => i.offsetWidth));
      list.style.setProperty('--article-width', w);
    };

    list.addEventListener('focus', setIndex, true);
    list.addEventListener('click', setIndex);
    list.addEventListener('pointermove', setIndex);
    window.addEventListener('resize', resync);

    resync();

    return () => {
      list.removeEventListener('focus', setIndex, true);
      list.removeEventListener('click', setIndex);
      list.removeEventListener('pointermove', setIndex);
      window.removeEventListener('resize', resync);
    };
  }, []);

  const playSound = () => {
    const songs = [
      'OpusLyra-A.ogg',
      'OpusLyra-B.ogg',
      'OpusLyra-C.ogg',
      'OpusLyra-D.ogg',
      'OpusLyra-E.ogg',
      'OpusLyra-F.ogg',
    ];
    const randomSong = songs[Math.floor(Math.random() * songs.length)];
    const audio = new Audio(`https://www.opusmajor.io/audio/${randomSong}`);
    audio.play().catch((err) => console.error('Playback error:', err));
  };

  return (
    <div className="container">
      <h1 className="title">The Craft of UI</h1>
      <p className="intro">
        Unlock the art and science of interface development. This isn’t just about
        pushing pixels or following documentation — it’s about mastering the
        tools, understanding the nuances, and shaping experiences with intention.
      </p>
      <ul className="item-grid" ref={listRef}>
        {[...Array(7)].map((_, i) => (
          <li key={i} data-active={i === 0}>
            <article>
              <h3>{['The Craft', 'CSS Animation', 'SVG Filters', 'Scroll Animation', 'Taming Canvas', 'Layout Tricks', 'Mastering Time'][i]}</h3>
              <p>
                {[
                  'Gain the confidence to build anything you envision, transforming motion, interaction, and design principles into second nature.',
                  'Master CSS animations from your very first set of @keyframes right through to things no one else ever teaches you.',
                  'Shaders on a budget. Learn how to use noise to your advantage whilst making flames and stickers.',
                  'Take your users on a journey with the joy of tasteful scroll animation. You might not even need JavaScript.',
                  'Grasp how to tame the pixel playground and when to do so. Whilst building with "Performance Driven Development".',
                  'Do you really need a library for that? Sometimes stepping back and rethinking the problem yields a nifty solution.',
                  'It\'s not all just easings and compositions. Time plays a crucial part in various UI patterns that might not seem obvious at first.',
                ][i]}
              </p>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
              </svg>
              <a href="#">
                <span>Watch now</span>
              </a>
              <img
                src={`https://picsum.photos/720/720?random=${10 + i * 7}`}
                alt="Slide Visual"
              />
            </article>
          </li>
        ))}
      </ul>
      <div onClick={playSound} className="click-to-play">
        Test (click to play random sound)
      </div>
    </div>
  );
}

export default UserList;
