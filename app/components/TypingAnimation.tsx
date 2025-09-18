"use client";

import React, { useEffect, useState } from "react";

const TypingAnimation = () => {
  const strings = [
    "A presentation by Kaled, Nathan, Kirushigoon and Adrian",
    "Market Structures",
  ];
  const typingSpeed = 100;
  const delayBetweenStrings = 1500;
  const [currentStringIndex, setCurrentStringIndex] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    const handleTyping = () => {
      const fullText = strings[currentStringIndex];

      if (isDeleting) {
        setTypedText((prev) => prev.slice(0, -1));
        if (typedText === "") {
          setIsDeleting(false);
          setCurrentStringIndex((prev) => (prev + 1) % strings.length);
        }
      } else {
        setTypedText((prev) => fullText.slice(0, prev.length + 1));
        if (typedText === fullText) {
          setIsDeleting(true);
          timeout = setTimeout(() => {}, delayBetweenStrings);
        }
      }
    };

    timeout = setTimeout(handleTyping, isDeleting ? 50 : typingSpeed);

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, currentStringIndex]);

  return (
    <div id="typing-animation" className="text-content">
      {typedText}
    </div>
  );
};

export default TypingAnimation;
