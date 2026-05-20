import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ========== Helpers ==========
const randomPastel = () => {
  const colors = ['#FFEAA7', '#FFD5C2', '#B8E1FF', '#D4F0D4', '#FFD3E0', '#F8E8A6', '#E0BBE4'];
  return colors[Math.floor(Math.random() * colors.length)];
};

// Simulated data for trending & battles
const topStudents = [
  { name: 'Priya', dept: 'CS', reactions: 41 },
  { name: 'Rohan', dept: 'Mech', reactions: 32 },
  { name: 'Neha', dept: 'CS', reactions: 27 },
  { name: 'Arjun', dept: 'EE', reactions: 24 },
  { name: 'Someone', dept: 'BioTech', reactions: 20 },
];

const departmentBattles = {
  'CS': 68,
  'Mech': 48,
  'EE': 30,
  'BioTech': 22,
};

const initialNotes = [
  {
    id: 1,
    message: "That 3am chai near gate 4... I'll miss your crazy laughter.",
    authorName: "Rohan",
    anonymous: false,
    category: "memory",
    color: '#FFEAA7',
    position: { x: 120, y: 80 },
    rotation: -3,
    reactions: { '😭': 12, '💌': 7, '🔥': 3 },
  },
  // ... other notes same as before
  // (keep the existing initialNotes array unchanged)
];

const MonochromeFullWall = () => {
  const wallRef = useRef(null);
  const [notes, setNotes] = useState(initialNotes);
  const [composerOpen, setComposerOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [anonymous, setAnonymous] = useState(false);
  const [category, setCategory] = useState('memory');

  // New state for additional features
  const [liveReactions, setLiveReactions] = useState([
    { emoji: '💌', noteId: 2, text: 'Anonymous note got a 💌', time: 'just now' },
    { emoji: '😭', noteId: 1, text: 'Rohan’s note made someone cry', time: '2s ago' },
  ]);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [showBattles, setShowBattles] = useState(false);
  const [showShareCard, setShowShareCard] = useState(null);
  const [showCapsule, setShowCapsule] = useState(false);
  const [capsuleOpen, setCapsuleOpen] = useState(false);
  const [aiSummary, setAiSummary] = useState('');
  const [summaryVisible, setSummaryVisible] = useState(false);

  // Simulate real‑time reaction feed (random new events)
  useEffect(() => {
    const interval = setInterval(() => {
      const emojis = ['😭', '💌', '🔥'];
      const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
      const randomNote = notes[Math.floor(Math.random() * notes.length)];
      if (randomNote) {
        setLiveReactions(prev => [{
          emoji: randomEmoji,
          noteId: randomNote.id,
          text: `${randomNote.authorName}'s note got a ${randomEmoji}`,
          time: 'just now',
        }, ...prev.slice(0, 4)]);
      }
    }, 10000);
    return () => clearInterval(interval);
  }, [notes]);

  // Handlers (same as before)
  const handleAddNote = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    const newNote = {
      id: Date.now(),
      message,
      authorName: anonymous ? 'Anonymous' : 'You',
      anonymous,
      category,
      color: randomPastel(),
      position: {
        x: 100 + Math.random() * (window.innerWidth - 300),
        y: 100 + Math.random() * (window.innerHeight - 300),
      },
      rotation: Math.random() * 6 - 3,
      reactions: { '😭': 0, '💌': 0, '🔥': 0 },
    };
    setNotes([...notes, newNote]);
    setMessage('');
    setComposerOpen(false);
  };

  const handleReaction = (noteId, emoji) => {
    setNotes(prev => prev.map(n =>
      n.id === noteId ? { ...n, reactions: { ...n.reactions, [emoji]: n.reactions[emoji] + 1 } } : n
    ));
    // Add to live feed instantly
    const note = notes.find(n => n.id === noteId);
    setLiveReactions(prev => [{
      emoji,
      noteId,
      text: `${note.authorName}'s note got a ${emoji}`,
      time: 'just now',
    }, ...prev.slice(0, 4)]);
  };

  const handleDragEnd = (noteId, info) => {
    setNotes(prev => prev.map(n =>
      n.id === noteId ? { ...n, position: { x: info.point.x, y: info.point.y } } : n
    ));
  };

  // AI Summary (simulated)
  const generateSummary = () => {
    setAiSummary("“Four years of chai, late nights, and whispered dreams — this batch leaves behind a wall full of laughter, crushes, and the kind of memories that stick like tape on a brick wall. Here’s to the stories we’ll tell tomorrow.”");
    setSummaryVisible(true);
  };

  // Time capsule unlock (simulated)
  const unlockCapsule = () => {
    setCapsuleOpen(true);
  };

  return (
    <div
      ref={wallRef}
      className="relative w-full h-screen overflow-hidden font-inter bg-gray-900 text-white"
    >
      {/* ---- Styles (brick wall + new UI) ---- */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;700&family=Inter:wght@300;400;600;700&family=Playfair+Display:wght@700;900&display=swap');

        .farewell-wall {
          background-color: #3A2618;
          background-image:
            repeating-linear-gradient(to bottom, transparent, transparent 19px, #1A1410 19px, #1A1410 20px),
            repeating-linear-gradient(to right, transparent, transparent 59px, #1A1410 59px, #1A1410 60px);
          position: relative;
        }
        .farewell-wall::after {
          content: "";
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.5) 100%);
          pointer-events: none;
        }
        .farewell-wall::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.06'/%3E%3C/svg%3E");
          opacity: 1;
          pointer-events: none;
        }

        .glass {
          background: rgba(18, 18, 18, 0.85);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        /* New UI classes */
        .side-panel {
          position: absolute;
          right: 0; top: 0; bottom: 0;
          width: 280px;
          overflow-y: auto;
          z-index: 40;
        }
      `}</style>

      {/* ---- Brick wall ---- */}
      <div className="absolute inset-0 farewell-wall" />

      {/* ---- Floating dust ---- */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-amber-300/40 rounded-full"
          animate={{ x: [Math.random()*200, Math.random()*400], y: [Math.random()*200, Math.random()*100], opacity: [0,0.5,0] }}
          transition={{ duration: 4+Math.random()*10, repeat: Infinity, ease: 'linear' }}
        />
      ))}

      {/* ========== TOP BAR ========== */}
      <div className="absolute top-0 left-0 right-0 z-30 flex justify-between items-center p-4 bg-black/20 backdrop-blur-sm">
        <div className="flex items-center gap-3">
          <span className="text-amber-400 font-bold font-['Playfair_Display'] text-xl tracking-wider">MONOCHROME</span>
          <span className="bg-black/40 text-gray-200 text-xs px-2 py-1 rounded-full border border-amber-500/30">
            Room: X7B2MK
          </span>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowLeaderboard(true)} className="text-xs bg-amber-400/20 text-amber-300 px-3 py-1 rounded-full hover:bg-amber-400/30">🏆 Trending</button>
          <button onClick={() => setShowBattles(true)} className="text-xs bg-rose-400/20 text-rose-300 px-3 py-1 rounded-full hover:bg-rose-400/30">⚔️ Dept Battles</button>
          <button onClick={() => setShowCapsule(true)} className="text-xs bg-blue-400/20 text-blue-300 px-3 py-1 rounded-full hover:bg-blue-400/30">⏳ Capsule</button>
          <button onClick={generateSummary} className="text-xs bg-purple-400/20 text-purple-300 px-3 py-1 rounded-full hover:bg-purple-400/30">✨ AI Summary</button>
        </div>
      </div>

      {/* ========== STICKY NOTES (draggable) ========== */}
      {notes.map(note => (
        <motion.div
          key={note.id}
          drag
          dragConstraints={wallRef}
          dragMomentum={false}
          onDragEnd={(_, info) => handleDragEnd(note.id, info)}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, x: note.position.x, y: note.position.y }}
          style={{ rotate: note.rotation, backgroundColor: note.color }}
          className="absolute w-52 p-4 shadow-2xl rounded-sm cursor-grab active:cursor-grabbing select-none"
          whileHover={{ scale: 1.03, zIndex: 50 }}
        >
          {/* Tape */}
          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-14 h-5 bg-[#D4C5A9]/70 rotate-3 rounded-sm backdrop-blur-[2px] border border-white/20" />
          <div className="font-['Caveat'] text-xl leading-relaxed text-gray-900">{note.message}</div>
          <div className="text-xs text-gray-600 mt-2 italic">— {note.anonymous ? 'someone' : note.authorName}</div>
          <div className="flex gap-1 mt-3 justify-end">
            {Object.entries(note.reactions).map(([emoji, count]) => (
              <button key={emoji} onClick={() => handleReaction(note.id, emoji)} className="flex items-center gap-1 text-xs bg-black/10 px-1.5 py-0.5 rounded-full hover:bg-black/20 transition">
                <span>{emoji}</span><span className="text-gray-800">{count}</span>
              </button>
            ))}
            {/* Share button */}
            <button onClick={() => setShowShareCard(note)} className="text-xs bg-black/10 px-1.5 py-0.5 rounded-full hover:bg-black/20">📤</button>
          </div>
        </motion.div>
      ))}

      {/* ========== LIVE REACTION FEED (right side) ========== */}
      <div className="absolute top-24 right-4 w-64 z-30 space-y-2 hidden lg:block">
        <h3 className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Live Activity</h3>
        <AnimatePresence>
          {liveReactions.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-black/40 backdrop-blur-md p-2 rounded-lg text-xs text-gray-200 flex items-center gap-2 border border-white/5"
            >
              <span className="text-lg">{item.emoji}</span>
              <span>{item.text}</span>
              <span className="text-gray-500 ml-auto">{item.time}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* ========== COMPOSER (bottom-right) ========== */}
      <div className="absolute bottom-6 right-6 z-40 flex flex-col items-end gap-3">
        <motion.button
          whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
          onClick={() => setComposerOpen(!composerOpen)}
          className="w-14 h-14 bg-amber-400 text-black rounded-full shadow-2xl flex items-center justify-center text-3xl font-bold"
        >
          {composerOpen ? '×' : '+'}
        </motion.button>
        {composerOpen && (
          <motion.form
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="glass w-80 p-4 rounded-xl text-white"
            onSubmit={handleAddNote}
          >
            <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Write a memory, confession..." className="w-full bg-transparent placeholder-gray-500 outline-none resize-none font-['Caveat'] text-lg" rows={3} />
            <div className="flex items-center gap-2 mt-2 text-sm">
              <select value={category} onChange={e => setCategory(e.target.value)} className="bg-black/30 rounded px-2 py-1 text-gray-200">
                <option value="memory">Memory</option>
                <option value="confession">Confession</option>
                <option value="crush">Secret Crush</option>
                <option value="appreciation">Appreciation</option>
              </select>
              <label className="flex items-center gap-1 text-gray-400 cursor-pointer">
                <input type="checkbox" checked={anonymous} onChange={() => setAnonymous(!anonymous)} />
                Anonymous
              </label>
              <button type="submit" className="ml-auto bg-amber-400 text-black px-4 py-1 rounded-full font-semibold hover:bg-amber-300 transition">Post</button>
            </div>
          </motion.form>
        )}
      </div>

      {/* ========== MODALS & PANELS ========== */}

      {/* Leaderboard Modal */}
      <AnimatePresence>
        {showLeaderboard && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center"
            onClick={() => setShowLeaderboard(false)}
          >
            <motion.div
              initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}
              className="glass p-6 rounded-2xl w-80 max-h-96 overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <h2 className="text-xl font-bold text-amber-400 mb-4">🏆 Trending Students</h2>
              {topStudents.map((s, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="text-amber-300 font-bold">{i+1}.</span>
                    <span>{s.name}</span>
                    <span className="text-xs text-gray-400">({s.dept})</span>
                  </div>
                  <span className="text-amber-400 font-semibold">{s.reactions} 🔥</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Department Battles Modal */}
      <AnimatePresence>
        {showBattles && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center"
            onClick={() => setShowBattles(false)}
          >
            <motion.div
              initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}
              className="glass p-6 rounded-2xl w-80"
              onClick={e => e.stopPropagation()}
            >
              <h2 className="text-xl font-bold text-rose-400 mb-4">⚔️ Department Battles</h2>
              {Object.entries(departmentBattles).map(([dept, points]) => (
                <div key={dept} className="mb-3">
                  <div className="flex justify-between text-sm">
                    <span>{dept}</span>
                    <span className="text-rose-300">{points}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2 mt-1">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(points/100)*100}%` }}
                      className="h-full bg-rose-500 rounded-full"
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Share Card Modal */}
      <AnimatePresence>
        {showShareCard && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center"
            onClick={() => setShowShareCard(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}
              className="glass p-4 rounded-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="bg-[#3A2618] p-6 rounded-xl" style={{ backgroundImage: 'repeating-linear-gradient(...)' }}>
                {/* Share card with brick background */}
                <div className="bg-white/10 backdrop-blur p-4 rounded-lg">
                  <p className="font-['Caveat'] text-2xl text-white">{showShareCard.message}</p>
                  <p className="text-right text-sm text-amber-300 mt-2">— {showShareCard.anonymous ? 'someone' : showShareCard.authorName}</p>
                </div>
              </div>
              <div className="flex justify-center mt-3 gap-2">
                <button className="bg-amber-400 text-black px-4 py-1 rounded-full text-sm">📲 Save Story</button>
                <button className="bg-gray-600 text-white px-4 py-1 rounded-full text-sm">Copy</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Time Capsule Modal */}
      <AnimatePresence>
        {showCapsule && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center"
            onClick={() => setShowCapsule(false)}
          >
            <motion.div
              initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}
              className="glass p-6 rounded-2xl w-80 text-center"
              onClick={e => e.stopPropagation()}
            >
              <h2 className="text-xl font-bold text-blue-400">⏳ Time Capsule</h2>
              {!capsuleOpen ? (
                <>
                  <p className="text-gray-300 mt-4">A message locked until farewell night.</p>
                  <p className="text-xs text-gray-500 mt-2">Unlocks at midnight</p>
                  <button onClick={unlockCapsule} className="mt-4 bg-blue-500 text-white px-4 py-2 rounded-full">🔓 Unlock Now (demo)</button>
                </>
              ) : (
                <div className="mt-4 font-['Caveat'] text-lg text-amber-200">
                  "To my best friend: No matter where life takes us, the library stairs will always be our place."
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Summary Modal */}
      <AnimatePresence>
        {summaryVisible && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center"
            onClick={() => setSummaryVisible(false)}
          >
            <motion.div
              initial={{ scale: 0.8 }} animate={{ scale: 1 }} exit={{ scale: 0.8 }}
              className="glass p-6 rounded-2xl w-96"
              onClick={e => e.stopPropagation()}
            >
              <h2 className="text-xl font-bold text-purple-400">✨ AI Farewell Summary</h2>
              <div className="mt-4 font-['Playfair_Display'] text-gray-200 italic leading-relaxed">
                {aiSummary}
              </div>
              <button onClick={() => setSummaryVisible(false)} className="mt-4 bg-purple-500 text-white px-4 py-2 rounded-full">Close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ========== BRANDING (bottom-left) ========== */}
      <div className="absolute bottom-6 left-6 z-30">
        <h2 className="text-3xl md:text-4xl font-['Playfair_Display'] font-bold text-amber-400/90 tracking-widest drop-shadow-lg">MONOCHROME</h2>
        <p className="text-gray-400 text-sm mt-1">the wall that remembers</p>
      </div>
    </div>
  );
};

export default MonochromeFullWall;