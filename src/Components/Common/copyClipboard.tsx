"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

type CopyRoyalIdButtonProps = {
  royalId: string;
};

const CopyRoyalIdButton = ({ royalId }: CopyRoyalIdButtonProps) => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(royalId);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={copyToClipboard}
        className="p-2 hover:bg-secondary rounded-lg transition-colors"
        aria-label="Copy Royal ID"
      >
          {/* {copied ? (
          <Check className="w-4 h-4 text-green-500" />
        ) : (
          <Copy className="w-4 h-4 text-gray-400 hover:text-primary" />
        )}
      </button> */}
        <Copy className="w-4 h-4 text-gray-400 hover:text-primary" />
      </button>

      {copied && (
        <span className="text-md text-secondary font-medium">Copied!</span>
      )}
    </div>
  );
};

export default CopyRoyalIdButton;
