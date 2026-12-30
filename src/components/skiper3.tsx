"use client";

import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

const Skiper3 = ({ onFinish }: { onFinish?: () => void }) => {
  const finishRef = useRef(onFinish);
  finishRef.current = onFinish;
  const [toggle, setToggle] = useState(false);
  const [word, setWord] = useState("dragoralabs");
  const [dropped, setDropped] = useState(false);
  const [covered, setCovered] = useState(false);
  const [dot, setDot] = useState(false);
  const [dotGrow, setDotGrow] = useState(false);
  const [done, setDone] = useState(false);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    if (!toggle) {
      setWord("dragoralabs");
      setDropped(false);
      setCovered(false);
      setDot(false);
      setDotGrow(false);
      setDone(false);
      return;
    }
    const wordTimer = setTimeout(() => setWord("studio"), 2600);
    const dropTimer = setTimeout(() => setDropped(true), 4100);
    const coverTimer = setTimeout(() => {
      setSize({ w: window.innerWidth, h: window.innerHeight });
      setCovered(true);
    }, 4600);
    const dotTimer = setTimeout(() => setDot(true), 5800);
    const growTimer = setTimeout(() => setDotGrow(true), 6700);
    const doneTimer = setTimeout(() => setDone(true), 7600);
    return () => {
      clearTimeout(wordTimer);
      clearTimeout(dropTimer);
      clearTimeout(coverTimer);
      clearTimeout(dotTimer);
      clearTimeout(growTimer);
      clearTimeout(doneTimer);
    };
  }, [toggle]);

  useEffect(() => {
    if (!done) return;
    finishRef.current?.();
  }, [done]);

  const letters = word.split("");

  return (
    <div className="flex h-full w-full items-center justify-center">
      <motion.div layout>
        <motion.button
          type="button"
          onClick={() => setToggle((x) => !x)}
          aria-label="Toggle"
          className={cn(
            "bg-foreground/20 h-15 relative flex items-center justify-between overflow-hidden border-0 p-0 transition-[border-radius] duration-100",
            covered ? "cursor-default" : "cursor-pointer",
            done && "pointer-events-none",
          )}
          style={{ borderRadius: covered ? 0 : 30 }}
          initial={{
            scale: 0,
            y: "100%",
            width: 60,
            height: 60,
          }}
          transition={{ type: "spring", bounce: 0.16 }}
          animate={{
            scale: 1,
            y: 0,
            width: covered ? size.w : toggle ? 330 : 60,
            height: covered ? size.h : 60,
          }}
        >
          <div
            className={cn(
              "relative flex h-full w-[260px] items-center justify-center overflow-hidden rounded-full transition-opacity duration-200",
              covered && "opacity-0",
            )}
          >
            <AnimatePresence mode="wait">
              {toggle && !dropped && (
                <motion.div
                  key={word}
                  exit={{ y: 80, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="text-foreground/8 flex items-center gap-[1px] text-[28px] leading-none font-black tracking-tight"
                >
                  {letters.map((char, i) => (
                    <motion.span
                      key={`${word}-${i}`}
                      initial={{ y: -70, rotate: i % 2 ? 16 : -16, opacity: 0 }}
                      animate={{ y: 0, rotate: 0, opacity: 1 }}
                      transition={{
                        y: {
                          type: "spring",
                          bounce: 0.4,
                          duration: 0.9,
                          delay: i * (word === "dragoralabs" ? 0.06 : 0.08),
                        },
                        rotate: {
                          duration: 0.8,
                          delay: i * (word === "dragoralabs" ? 0.06 : 0.08),
                        },
                        opacity: {
                          duration: 0.15,
                          delay: i * (word === "dragoralabs" ? 0.06 : 0.08),
                        },
                      }}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {toggle && (
            <div
              className={cn(
                "flex h-full w-[60px] items-center justify-center gap-2 rounded-full transition-opacity duration-200",
                covered && "opacity-0",
              )}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.5, filter: "blur(4px)" }}
                animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.5, filter: "blur(4px)" }}
                className="flex items-center justify-center gap-2"
              >
                <motion.svg
                  key="play"
                  initial={{ opacity: 0, scale: 0.5, filter: "blur(4px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 0.5, filter: "blur(4px)" }}
                  transition={{ delay: 0.25 }}
                  viewBox="-1 0 12 14"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-foreground/8 h-5 w-5 fill-current"
                >
                  <path d="M0.9375 13.2422C1.25 13.2422 1.51562 13.1172 1.82812 12.9375L10.9375 7.67188C11.5859 7.28906 11.8125 7.03906 11.8125 6.625C11.8125 6.21094 11.5859 5.96094 10.9375 5.58594L1.82812 0.3125C1.51562 0.132812 1.25 0.015625 0.9375 0.015625C0.359375 0.015625 0 0.453125 0 1.13281V12.1172C0 12.7969 0.359375 13.2422 0.9375 13.2422Z" />
                </motion.svg>
              </motion.div>
            </div>
          )}
          {dot && (
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
              <motion.span
                initial={{ scale: 0 }}
                animate={{
                  scale: dotGrow
                    ? Math.ceil(Math.hypot(size.w, size.h) / 16) + 1
                    : 1,
                }}
                transition={
                  dotGrow
                    ? { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
                    : { type: "spring", bounce: 0.5, duration: 0.6 }
                }
                className="bg-black size-4 rounded-full"
              />
            </div>
          )}
        </motion.button>
      </motion.div>
    </div>
  );
};

export { Skiper3 };
