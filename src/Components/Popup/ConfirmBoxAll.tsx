"use client";

import React from "react";
import Card from "../Common/Card";
import Button from "../Common/Button";

function ConfirmBoxAll({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  onConfirm: () => void;
  description: string;
}) {
  return (
    <Card isOpen={isOpen} title={title} onClose={onClose}>
      <div className="text-md lg:text-2xl font-light text-black">
        <p className="text-md lg:text-lg text-gray-700 mb-6">{description}</p>

        {/* Buttons */}
        <div className="flex justify-end gap-4">
          <Button
            title="Cancel"
            variant="secondary"
            size="md"
            onClick={onClose}
            className="border-2 border-black"
          />

          <Button
            title="Yes"
            variant="primary"
            size="md"
            onClick={() => {
              onConfirm();
              onClose();
            }}
          />
        </div>
      </div>
    </Card>
  );
}

export default ConfirmBoxAll;
