import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Trophy, Star, Award, ChevronDown, ChevronUp, X } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Progress } from '../ui/progress';

interface FloatingProgressProps {
  progress: number;
}

export function FloatingProgress({ progress }: FloatingProgressProps) {
  const [showButton, setShowButton] = useState(false);
  const [points, setPoints] = useState(0);
  const [level, setLevel] = useState(1);
  const [badges, setBadges] = useState<string[]>([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showCongrats, setShowCongrats] = useState(false);

  useEffect(() => {
    setShowButton(progress > 20);
    
    // Gamification: Award points based on scroll progress
    const newPoints = Math.floor(progress * 10);
    setPoints(newPoints);

    // Level calculation
    const newLevel = Math.floor(newPoints / 100) + 1;
    setLevel(newLevel);

    // Badges
    const newBadges: string[] = [];
    if (progress > 25) newBadges.push('Explorateur');
    if (progress > 50) newBadges.push('Curieux');
    if (progress > 75) newBadges.push('Expert');
    if (progress >= 100) newBadges.push('Maître Resistone');
    setBadges(newBadges);

    // Show congratulations when reaching 100%
    if (progress >= 100 && !showCongrats) {
      setShowCongrats(true);
      setIsExpanded(true);
      // Auto-close after 5 seconds
      setTimeout(() => {
        setShowCongrats(false);
        setIsExpanded(false);
      }, 5000);
    }
  }, [progress, showCongrats]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showButton && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-6 right-6 z-50"
          >
            <Button
              onClick={scrollToTop}
              size="lg"
              className="rounded-full w-14 h-14 shadow-2xl bg-blue-600 hover:bg-blue-700"
            >
              <ArrowUp className="w-6 h-6" />
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gamification Progress - Minimizable Version */}
      <AnimatePresence>
        {progress > 10 && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="fixed bottom-24 right-6 z-40"
          >
            {!isExpanded ? (
              // MINIMIZED VERSION - Small Badge
              <motion.button
                onClick={() => setIsExpanded(true)}
                className="group relative"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Card className="p-3 bg-gradient-to-br from-purple-600 to-blue-600 border-0 shadow-xl hover:shadow-2xl transition-shadow cursor-pointer">
                  <div className="flex items-center gap-2 text-white">
                    <Trophy className="w-5 h-5 text-yellow-300" />
                    <div className="flex flex-col items-start">
                      <span className="text-xs opacity-90">Niveau {level}</span>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-yellow-300 text-yellow-300" />
                        <span className="text-xs">{points}</span>
                      </div>
                    </div>
                    <ChevronUp className="w-4 h-4 ml-1 opacity-60" />
                  </div>
                  
                  {/* Mini progress bar */}
                  <div className="mt-2 h-1 bg-white/20 rounded-full overflow-hidden">
                    <motion.div 
                      className="h-full bg-yellow-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>

                  {/* Notification badge for new achievements */}
                  {badges.length > 0 && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center border-2 border-white"
                    >
                      {badges.length}
                    </motion.div>
                  )}
                </Card>
              </motion.button>
            ) : (
              // EXPANDED VERSION - Full Card
              <Card className="p-4 w-72 md:w-80 bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-200 shadow-xl">
                {/* Header with close button */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-yellow-600" />
                    <span className="text-sm">Niveau {level}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 text-sm text-purple-700">
                      <Star className="w-4 h-4 fill-purple-600" />
                      <span>{points} pts</span>
                    </div>
                    <button 
                      onClick={() => setIsExpanded(false)}
                      className="ml-2 p-1 hover:bg-slate-200 rounded-full transition-colors"
                    >
                      <ChevronDown className="w-4 h-4 text-slate-500" />
                    </button>
                  </div>
                </div>

                <div className="mb-3">
                  <div className="text-xs text-slate-600 mb-1">Progression de lecture</div>
                  <Progress value={progress} className="h-2" />
                  <div className="text-xs text-slate-500 mt-1 text-right">{Math.round(progress)}%</div>
                </div>

                {badges.length > 0 && (
                  <div className="space-y-1">
                    <div className="text-xs text-slate-600">Badges débloqués:</div>
                    <div className="flex flex-wrap gap-1">
                      {badges.map((badge, index) => (
                        <motion.div
                          key={badge}
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: index * 0.1 }}
                          className="inline-flex items-center gap-1 bg-gradient-to-r from-yellow-100 to-amber-100 px-2 py-1 rounded-full text-xs border border-yellow-300"
                        >
                          <Award className="w-3 h-3 text-amber-600" />
                          {badge}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                )}

                {showCongrats && progress >= 100 && (
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    className="mt-3 p-3 bg-gradient-to-r from-green-100 to-emerald-100 rounded-lg border-2 border-green-300 text-center"
                  >
                    <div className="text-2xl mb-1">🎉</div>
                    <div className="text-xs text-green-900">
                      <strong>Félicitations!</strong><br />
                      Vous êtes maintenant un expert Resistone
                    </div>
                  </motion.div>
                )}
              </Card>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 h-1 bg-slate-200">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
          style={{ width: `${progress}%` }}
        />
      </div>
    </>
  );
}
