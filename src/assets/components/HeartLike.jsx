import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaHeart, FaRegHeart } from "react-icons/fa";

const INITIAL_LIKES = 104;
const LIKED_KEY = "portfolioLiked_v2";
const COUNT_KEY = "portfolioLikeCount_v2";

const HeartLike = () => {
  const [likeCount, setLikeCount] = useState(INITIAL_LIKES);
  const [isLiked, setIsLiked] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    localStorage.removeItem("hasLikedPortfolio");
    localStorage.removeItem("portfolioLikeCount");

    const liked = localStorage.getItem(LIKED_KEY) === "true";
    const storedCount = Number(localStorage.getItem(COUNT_KEY));
    setIsLiked(liked);
    if (!Number.isNaN(storedCount) && storedCount >= INITIAL_LIKES) {
      setLikeCount(storedCount);
    } else {
      setLikeCount(liked ? INITIAL_LIKES + 1 : INITIAL_LIKES);
    }
  }, []);

  const handleToggleLike = () => {
    const nextLiked = !isLiked;
    const nextCount = nextLiked ? likeCount + 1 : Math.max(INITIAL_LIKES, likeCount - 1);

    setIsLiked(nextLiked);
    setLikeCount(nextCount);
    localStorage.setItem(LIKED_KEY, String(nextLiked));
    localStorage.setItem(COUNT_KEY, String(nextCount));

    if (nextLiked) {
      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 2000);
    }
  };

  return (
    <>
      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.92 }}
        onClick={handleToggleLike}
        aria-label={isLiked ? "Unlike portfolio" : "Like portfolio"}
        aria-pressed={isLiked}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-sm font-medium transition-all duration-200 cursor-pointer ${
          isLiked
            ? "border-red-500/60 bg-red-500/15 text-red-400 shadow-[0_0_12px_rgba(239,68,68,0.25)]"
            : "border-white/15 bg-white/5 text-gray-200 hover:border-red-400/50 hover:text-red-400"
        }`}
      >
        <motion.span
          key={String(isLiked)}
          initial={{ scale: 0.7 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 450, damping: 18 }}
          className="inline-flex items-center justify-center"
        >
          {isLiked ? (
            <FaHeart className="w-4 h-4 text-red-500" />
          ) : (
            <FaRegHeart className="w-4 h-4" />
          )}
        </motion.span>
        <span className="tabular-nums font-semibold leading-none">{likeCount}</span>
      </motion.button>

      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 bg-black/90 border border-red-500/40 text-white text-sm px-4 py-2 rounded-full shadow-lg z-50"
          >
            Thanks for supporting ❤️
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default HeartLike;
