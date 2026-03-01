import { Navbar } from '@/components/navbar';
import { HeroSlider } from '@/components/hero-slider';
import { Footer } from '@/components/footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#D6E6F3]">
      <Navbar />
      <HeroSlider />

      {/* How it Works Section */}
      <section
        id="how-it-works"
        className="py-20 px-4 bg-[#D6E6F3]"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-[#0a0f2c] mb-12 text-center">
            How it Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className="bg-[#000926] rounded-2xl p-8 border border-[#0F52BA]/25 shadow-lg shadow-[#000926]/20"
              >
                <div className="w-12 h-12 bg-[#0F52BA] rounded-full flex items-center justify-center text-[#FFFFFF] font-bold mb-4">
                  {step}
                </div>
                <h3 className="text-xl font-semibold text-[#FFFFFF] mb-3">
                  Step {step}
                </h3>
                <p className="text-[#A6C5D7]">
                  Learn how our platform helps you develop your technical skills and compete with the best.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tracks Section */}
      <section
        id="tracks"
        className="py-20 px-4 bg-[#D6E6F3]"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-[#0a0f2c] mb-12 text-center">
            Tracks
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {['Web Development', 'Mobile Development', 'AI/ML', 'Data Science'].map((track) => (
              <div
                key={track}
                className="bg-[#000926] rounded-2xl p-8 border border-[#0F52BA]/25 hover:shadow-lg hover:shadow-[#0F52BA]/10 transition-shadow"
              >
                <h3 className="text-2xl font-semibold text-[#FFFFFF] mb-3">
                  {track}
                </h3>
                <p className="text-[#A6C5D7]">
                  Master the fundamentals and advanced concepts in {track.toLowerCase()}.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LeaderBoard Section */}
      <section
        id="leaderboard"
        className="py-20 px-4 bg-[#D6E6F3]"
      >
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-[#0a0f2c] mb-12 text-center">
            LeaderBoard
          </h2>
          <div className="bg-[#000926] rounded-2xl border border-[#0F52BA]/25 overflow-hidden shadow-lg shadow-[#000926]/20">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#0F52BA]/25 bg-[#0F52BA]/10">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-[#FFFFFF]">
                      Rank
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-[#FFFFFF]">
                      User
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-[#FFFFFF]">
                      Score
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-[#FFFFFF]">
                      Track
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[1, 2, 3, 4, 5].map((rank) => (
                    <tr
                      key={rank}
                      className="border-b border-[#0F52BA]/15 hover:bg-[#0F52BA]/8 transition-colors"
                    >
                      <td className="px-6 py-4 text-sm font-semibold text-[#FFFFFF]">
                        #{rank}
                      </td>
                      <td className="px-6 py-4 text-sm text-[#A6C5D7]">
                        User {rank}
                      </td>
                      <td className="px-6 py-4 text-sm font-semibold text-[#0F52BA]">
                        {1000 - rank * 100}
                      </td>
                      <td className="px-6 py-4 text-sm text-[#A6C5D7]">
                        Web Development
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
