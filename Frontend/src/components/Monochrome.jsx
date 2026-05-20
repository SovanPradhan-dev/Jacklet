export default function MonochromeLandingPage() {
  const features = [
    {
      title: 'Create Rooms',
      desc: 'Make a room for your class, hostel, or friend group before graduation.',
      emoji: '🏠'
    },
    {
      title: 'Write Freely',
      desc: 'Say what you never said — appreciation, memories, confessions, anything.',
      emoji: '💌'
    },
    {
      title: 'Optional Anonymous',
      desc: 'Choose whether your message shows your name or stays anonymous.',
      emoji: '🎭'
    },
    {
      title: 'Delayed Opening',
      desc: 'Messages unlock together on farewell night for maximum emotions.',
      emoji: '⏳'
    }
  ];

  const messages = [
    'You made college feel easier ❤️',
    'I wish we talked more.',
    'Thank you for always helping everyone.',
    'You were my favorite memory here ✨',
    'I liked you since first year 😭',
    'Never stop shining.'
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-orange-50 text-gray-900 overflow-hidden">
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-8 py-6 max-w-7xl mx-auto">
        <div>
          <h1 className="text-4xl font-black tracking-tight">
            Monochrome
          </h1>
          <p className="text-sm text-purple-600 font-medium">
            Say what you never said.
          </p>
        </div>

        <div className="hidden md:flex gap-8 text-lg font-medium">
          <button className="hover:text-purple-600 transition">
            Home
          </button>
          <button className="hover:text-purple-600 transition">
            Rooms
          </button>
          <button className="hover:text-purple-600 transition">
            Memories
          </button>
          <button className="hover:text-purple-600 transition">
            About
          </button>
        </div>

        <button className="bg-black text-white px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition">
          Create Room
        </button>
      </nav>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-8 py-20 grid lg:grid-cols-2 gap-16 items-center">
        {/* LEFT */}
        <div>
          <div className="inline-block bg-yellow-200 px-4 py-2 rounded-full text-sm font-semibold mb-6 shadow-md">
            🎓 Last Day Memories
          </div>

          <h2 className="text-6xl md:text-7xl font-black leading-tight mb-6">
            Say anything.
            <br />
            <span className="text-purple-600">To anyone.</span>
          </h2>

          <p className="text-xl text-gray-700 leading-relaxed mb-8 max-w-xl">
            A space where classmates can leave honest words,
            memories, confessions, and appreciation before everyone
            moves on.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <input
              type="text"
              placeholder="Enter room code"
              className="px-6 py-4 rounded-2xl border border-gray-200 shadow-sm w-full outline-none focus:ring-4 focus:ring-purple-200"
            />

            <button className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition shadow-xl">
              Join Room
            </button>
          </div>

          <div className="flex flex-wrap gap-4 text-sm font-medium">
            <div className="bg-white/70 backdrop-blur px-4 py-2 rounded-full shadow">
              💬 Real Conversations
            </div>
            <div className="bg-white/70 backdrop-blur px-4 py-2 rounded-full shadow">
              ⏰ Timed Unlocks
            </div>
            <div className="bg-white/70 backdrop-blur px-4 py-2 rounded-full shadow">
              📖 Scrapbook Export
            </div>
          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="relative">
          <div className="bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 rounded-[40px] p-8 shadow-2xl rotate-1">
            <div className="bg-white rounded-[30px] p-8 min-h-[500px] relative overflow-hidden">
              <div className="absolute top-4 right-4 bg-black text-white px-4 py-2 rounded-full text-sm font-semibold">
                ROOM: LASTDAY26
              </div>

              <h3 className="text-3xl font-black mb-10 mt-10 text-center">
                Memory Wall 💖
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-2xl shadow-md rotate-${index % 2 === 0 ? '[-2deg]' : '[2deg]'} ${
                      index % 3 === 0
                        ? 'bg-pink-100'
                        : index % 3 === 1
                        ? 'bg-yellow-100'
                        : 'bg-purple-100'
                    }`}
                  >
                    <p className="font-medium text-gray-800">{msg}</p>
                  </div>
                ))}
              </div>

              <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
                <button className="bg-black text-white px-6 py-3 rounded-full font-semibold shadow-xl">
                  Unlocks on Farewell Night ✨
                </button>
              </div>
            </div>
          </div>

          <div className="absolute -top-6 -left-6 bg-yellow-300 w-24 h-24 rounded-full blur-2xl opacity-60"></div>
          <div className="absolute -bottom-10 -right-10 bg-pink-400 w-40 h-40 rounded-full blur-3xl opacity-30"></div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-7xl mx-auto px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black mb-4">
            How it works
          </h2>
          <p className="text-gray-600 text-lg">
            Simple. Emotional. Memorable.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/70 backdrop-blur-lg rounded-3xl p-8 shadow-lg border border-white hover:-translate-y-2 transition duration-300"
            >
              <div className="text-5xl mb-6">{feature.emoji}</div>

              <h3 className="text-2xl font-bold mb-4">
                {feature.title}
              </h3>

              <p className="text-gray-600 leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ROOM PREVIEW */}
      <section className="max-w-7xl mx-auto px-8 py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-block bg-purple-100 text-purple-700 px-4 py-2 rounded-full font-semibold mb-6">
            💡 Popular Feature
          </div>

          <h2 className="text-5xl font-black leading-tight mb-6">
            Delayed message
            <br />
            reveal.
          </h2>

          <p className="text-lg text-gray-700 leading-relaxed mb-8">
            Everyone writes throughout the week.
            Nobody reads anything until the final day.
            Then the whole room unlocks together.
          </p>

          <div className="space-y-4">
            <div className="bg-white rounded-2xl p-5 shadow-md flex items-center gap-4">
              <div className="text-3xl">🔒</div>
              <div>
                <h4 className="font-bold">Private until unlock</h4>
                <p className="text-gray-600 text-sm">
                  Builds anticipation and emotion.
                </p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 shadow-md flex items-center gap-4">
              <div className="text-3xl">📚</div>
              <div>
                <h4 className="font-bold">Memory scrapbook export</h4>
                <p className="text-gray-600 text-sm">
                  Save messages forever as a digital memory book.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-black text-white rounded-[40px] p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500 rounded-full blur-3xl opacity-30"></div>

          <h3 className="text-4xl font-black mb-10 relative z-10">
            Tonight at 12:00 AM
          </h3>

          <div className="grid grid-cols-4 gap-4 relative z-10">
            {['08', '13', '42', '11'].map((num, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 text-center"
              >
                <div className="text-4xl font-black">{num}</div>
                <div className="text-sm text-gray-300 mt-2">
                  {['Hours', 'Minutes', 'Messages', 'People'][index]}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 relative z-10 bg-white/10 rounded-3xl p-6 backdrop-blur-lg">
            <p className="text-lg leading-relaxed text-gray-200 italic">
              “Some words are easier to say when you know everyone is listening from the heart.”
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-8 pb-24">
        <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 rounded-[40px] p-14 text-center text-white shadow-2xl">
          <h2 className="text-5xl font-black mb-6">
            Before everyone leaves,
            <br />
            leave something meaningful.
          </h2>

          <p className="text-xl mb-10 text-white/90 max-w-2xl mx-auto leading-relaxed">
            Create a room for your batch and collect memories,
            confessions, and heartfelt words before graduation.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-black px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 transition">
              Create Your Room
            </button>

            <button className="border-2 border-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-white hover:text-black transition">
              Explore Demo
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
