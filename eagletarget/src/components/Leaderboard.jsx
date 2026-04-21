import React from 'react';

const Leaderboard = () => {
  const players = [
    { rank: "01", name: "MUHAMMAD_KHIZAR", score: "99,999", status: "ONLINE" },
    { rank: "02", name: "ZELTRIX_OP", score: "85,400", status: "ONLINE" },
    { rank: "03", name: "CYBER_BOT", score: "72,150", status: "OFFLINE" },
    { rank: "04", name: "NEON_WOLF", score: "68,000", status: "ONLINE" },
  ];

  return (
    <div className="w-full py-16 bg-black/40 rounded-2xl border border-[#39FF14]/10 p-8 my-10 backdrop-blur-md">
      <div className="flex justify-between items-center mb-10 border-l-4 border-[#39FF14] pl-4">
        <div>
          <h2 className="text-white font-black text-2xl tracking-tighter italic">GLOBAL LEADERBOARD</h2>
          <p className="text-white/30 text-xs font-mono">TOP OPERATIVES CURRENTLY ACTIVE IN THE SECTOR</p>
        </div>
        <div className="text-right">
          <span className="text-[#39FF14] text-xs font-mono block animate-pulse">● SYSTEM LIVE</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-white/40 text-[10px] uppercase tracking-[0.3em] border-b border-white/5">
              <th className="pb-4">Rank</th>
              <th className="pb-4">Operative</th>
              <th className="pb-4">Score</th>
              <th className="pb-4">Status</th>
            </tr>
          </thead>
          <tbody className="text-white">
            {players.map((p, i) => (
              <tr key={i} className="group hover:bg-[#39FF14]/5 transition-all cursor-pointer border-b border-white/5">
                <td className="py-5 font-mono text-[#39FF14] text-xl italic">{p.rank}</td>
                <td className="py-5 font-bold tracking-widest group-hover:translate-x-2 transition-transform">{p.name}</td>
                <td className="py-5 font-mono text-white/60">{p.score}</td>
                <td className={`py-5 text-[10px] font-bold ${p.status === 'ONLINE' ? 'text-[#39FF14]' : 'text-red-600'}`}>
                  {p.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Leaderboard;