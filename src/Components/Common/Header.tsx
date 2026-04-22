import React from "react";

interface HeaderProps {
  title: string;
  className?: string;
}

function Header({ title, className = "" }: HeaderProps) {
  return (
    <div
      className={`sm:bg-secondary bg-primary border-radius-50 p-6 text-start ${className}`}
    >
      <h1 className="text-6xl ml-6 overflow-auto md:overflow-visible sm:text-[100px] sm:text-5xl font-bold sm:text-gray-900 text-gray-300">
        {title}
      </h1>
    </div>
  );
}

export default Header;
