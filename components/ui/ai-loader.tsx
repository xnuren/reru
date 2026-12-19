import * as React from "react";

interface LoaderProps {
  size?: number;
  text?: string;
}

export const Component: React.FC<LoaderProps> = ({ size = 180, text = "Generating" }) => {
  const letters = text.split("");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-b from-[#eaf1ff] via-white to-white dark:from-[#1a3379] dark:via-[#0f172a] dark:to-black">
      <div
        className="relative flex items-center justify-center font-inter select-none"
        style={{ width: size, height: size }}
      >
        {letters.map((letter, index) => (
          <span
            key={index}
            className="animate-loaderLetter inline-block text-black opacity-40 dark:text-white"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {letter}
          </span>
        ))}

        <div className="animate-loaderCircle absolute inset-0 rounded-full" />
      </div>
    </div>
  );
};
