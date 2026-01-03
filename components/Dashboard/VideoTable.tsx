import React from 'react';
import { ExternalLink, EyeOff, Flame, Search } from 'lucide-react';
import { VideoItem } from '../../types/report';

interface VideoTableProps {
  videos: VideoItem[];
  onShowViralDetails?: (video: VideoItem) => void;
}

const VideoTable: React.FC<VideoTableProps> = ({ videos, onShowViralDetails }) => {
  return (
    <div className="bg-brand-dark/40 border border-white/10 rounded-[20px] overflow-hidden">
      <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between">
        <h3 className="text-lg font-bold text-white">Ranking dos Vídeos</h3>
        <div className="text-xs text-white/40 font-medium bg-white/5 px-3 py-1 rounded-full border border-white/5">
          Top {videos.length} Recentes
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-white/5 text-xs uppercase text-white/40 font-medium">
            <tr>
              <th className="px-6 py-4">Vídeo</th>
              <th className="px-6 py-4 text-center">Status</th>
              <th className="px-6 py-4 text-right">Views</th>
              <th className="px-6 py-4 text-right">Likes</th>
              <th className="px-6 py-4 text-right">Engajamento</th>
              <th className="px-6 py-4 text-right">Duração</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {videos.map((video, idx) => (
              <tr key={idx} className="hover:bg-white/5 transition-colors group">
                <td className="px-6 py-4">
                  <a href={video.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-brand-purple hover:text-brand-purpleHover text-sm font-medium">
                    Ver no Instagram <ExternalLink className="w-3 h-3" />
                  </a>
                </td>
                <td className="px-6 py-4 text-center">
                  {video.viral ? (
                    <button 
                      onClick={() => onShowViralDetails && onShowViralDetails(video)}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-brand-purple/20 text-brand-purple shadow-[0_0_10px_rgba(106,75,255,0.5)] hover:scale-110 hover:bg-brand-purple hover:text-white transition-all cursor-pointer group/btn" 
                      title="Ver análise do viral"
                    >
                      <Flame className="w-4 h-4 fill-current group-hover/btn:animate-pulse" />
                    </button>
                  ) : (
                    <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/5 text-white/10" title="Não Viral">
                      <EyeOff className="w-4 h-4" />
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 text-sm text-white font-medium text-right">{video.views.toLocaleString()}</td>
                <td className="px-6 py-4 text-sm text-white/60 text-right">
                  {video.likes === -1 ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold bg-white/10 text-white/40 uppercase tracking-wide">
                      <EyeOff className="w-3 h-3" /> Ocultados
                    </span>
                  ) : (
                    video.likes.toLocaleString()
                  )}
                </td>
                <td className="px-6 py-4 text-sm text-white/60 text-right">{video.engagement}%</td>
                <td className="px-6 py-4 text-sm text-white/60 text-right">{Math.round(video.durationSeconds)}s</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="px-6 py-3 bg-white/5 border-t border-white/5 text-center md:text-right">
         <p className="text-xs text-white/30 flex items-center justify-end gap-2">
            <Search className="w-3 h-3" />
            Clique na chama <Flame className="w-3 h-3 text-brand-purple" /> para ver por que o vídeo viralizou.
         </p>
      </div>
    </div>
  );
};

export default VideoTable;