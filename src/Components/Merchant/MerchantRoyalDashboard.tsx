"use client";

import ChangeEmailModal from "@/Components/Popup/ChangeEmailPopup";
import ChangePasswordModal from "@/Components/Popup/ChangePassword";
import ChangePhoneNumberModal from "@/Components/Popup/ChangePhoneNumber";
import { jwtDecode } from "jwt-decode";
import { useState } from "react";
import { useSelector } from "react-redux";
import ConfirmBox from "../Popup/ConfirmBox";
import Button from "../Common/Button";
import royallogo from "../../../public/Royal Logo-creme.png";
import { RootState } from "../../redux/store";

import { TokenPayload, RoyalMerchatProps } from "@/lib/type";
import ErrorPopup from "../Popup/ErrorPopup";
import { Copy } from "lucide-react";
import Image from "next/image";

function MerchantRoyalDashboard({
  email,
  royalId,
  phoneNumber,
  account,
}: RoyalMerchatProps) {
  const [isPasswordModalOpen, setPasswordModalOpen] = useState(false);
  const [isPhoneModalOpen, setIsPhoneModalOpen] = useState(false);
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);
  const token = useSelector((state: RootState) => state.auth.token);
  const [open, setOpen] = useState(false);
  const [userData, setUserData] = useState({
    email,
    phoneNumber,
    royalId,
    account,
  });

  const [copied, setCopied] = useState(false);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };
  console.log("copied", copied);

  const fetchUser = async () => {
    if (!token) return;

    try {
      const decoded = jwtDecode<TokenPayload>(token);
      const id = decoded.id;
      const res = await fetch(`/api/user/me?id=${id}`);
      const data = await res.json();

      if (data?.user) {
        setUserData((prev) => ({
          ...prev,
          email: data.user.email,
          phoneNumber: data.user.phoneNumber,
          account: data.user.account || null,
        }));
      }
    } catch (err) {
      console.error("Invalid token", err);
    }
  };

  return (
    <div className="min-h-screen bg-primary text-secondary font-sans px-4">
      {/* Header */}
      <div className="mt-8 items-end px-6">
        <Image src={royallogo} alt="Logo" width={60} height={60} priority />
      </div>

      <div className="px-4 sm:px-6 lg:px-8 py-4 space-y-6">
        <div className="px-4 sm:px-6 lg:px-4 border-b-2 border-white pb-2 mb-8"></div>

        {/* My Account */}
        <h2 className="text-lg lg:text-[38px] font-semibold mb-4 flex justify-between items-center">
          <span>My Account</span>
          <Button
            title="Logout"
            variant="secondary"
            size="sm"
            onClick={() => setOpen(true)}
          />
        </h2>
        <ConfirmBox isOpen={open} onClose={() => setOpen(false)} />

        <div className="px-4 sm:px-6 lg:px-8 border-b-2 border-white pb-2 mb-8"></div>

        <div className="px-4 sm:px-6 lg:px-8 border-b-2 border-white "></div>

      
           <div className="text-[10px] my-2 lg:-mt-4 -mt-4 lg:text-[18px]">
          Click to edit any of your account details
        </div>
        <div className="px-4 sm:px-6 lg:px-8 border-b-2 border-white mb-4"></div>

        <div className="space-y-3">
          <div
            className="flex flex-row sm:items-center gap-2"
            onClick={() => setIsErrorModalOpen(true)}
          >
            <span className="text-lg lg:text-[31px] font-light w-fit">
              My ID:
            </span>

            <span className="text-lg lg:text-[31px] font-bold flex items-center gap-2">
              {royalId ? royalId : "Loading..."}

              {royalId && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    copyToClipboard(royalId);
                  }}
                  className="p-1 hover:bg-secondary rounded transition-colors"
                >
                  <Copy className="w-4 h-4 text-gray-400 hover:text-primary" />
                </button>
              )}
              {copied && (
                <span className="text-sm text-seconday font-medium">
                  Copied!
                </span>
              )}
            </span>
          </div>
          <div
            onClick={() => setPasswordModalOpen(true)}
            className="flex flex-row sm:items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <span className="text-lg lg:text-[31px] font-light w-fit">
              Password:
            </span>
            <span className="text-lg lg:text-[31px]">**************</span>
          </div>
          <div
            onClick={() => setIsPhoneModalOpen(true)}
            className="flex flex-row sm:items-center gap-1 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <span className="text-lg lg:text-[31px] font-light w-fit">
              Recovery Phone Number:
            </span>
            <span className="text-lg lg:text-[31px]">
              {userData.phoneNumber || "Loading..."}
            </span>
          </div>
          <div
            onClick={() => setIsEmailModalOpen(true)}
            className="flex flex-row sm:items-center gap-1 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <span className="text-lg lg:text-[31px] font-light w-fit">
              Recovery Email:
            </span>
            <span className="text-lg lg:text-[31px]">
              {userData.email || "Loading..."}
            </span>
          </div>
        </div>
      </div>

      <ErrorPopup
        isOpen={isErrorModalOpen}
        onClose={() => {
          setIsErrorModalOpen(false);
        }}
      />

      {userData && (
        <ChangePasswordModal
          isOpen={isPasswordModalOpen}
          onClose={() => {
            setPasswordModalOpen(false);
            fetchUser();
          }}
          royalId={royalId}
        />
      )}

      <ChangePhoneNumberModal
        isOpen={isPhoneModalOpen}
        onClose={() => setIsPhoneModalOpen(false)}
        onSuccess={(newNumber) => {
          setUserData((prev) => ({
            ...prev,
            phoneNumber: newNumber,
          }));
        }}
        email={userData.email}
        phoneNumber={userData.phoneNumber}
        userId={royalId}
      />
      {email && (
        <ChangeEmailModal
          isOpen={isEmailModalOpen}
          onClose={() => {
            setIsEmailModalOpen(false);
            fetchUser();
          }}
          onSuccess={(updatedEmail) => {
            setUserData((prev) => ({ ...prev, email: updatedEmail }));
          }}
          userId={royalId}
          email={email}
        />
      )}
    </div>
  );
}

export default MerchantRoyalDashboard;
