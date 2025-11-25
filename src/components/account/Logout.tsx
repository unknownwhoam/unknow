"use client"
import React from 'react';
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Button } from '@heroui/react';
import { LogOut, AlertTriangle, X } from 'lucide-react';

interface LogoutModalProps {
  isOpen: boolean;
  onOpenChange: () => void;
  onConfirm: () => void;
}

const LogoutModal: React.FC<LogoutModalProps> = ({ isOpen, onOpenChange, onConfirm }) => {
  return (
    <Modal 
      isOpen={isOpen} 
      onOpenChange={onOpenChange}
      size="lg"
      placement="center"
      backdrop="blur"
      classNames={{
        wrapper: "z-[9999] items-center justify-center",
        backdrop: "z-[9998] bg-slate-950/80 backdrop-blur-md",
        base: "bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 border-2 border-slate-700/50 shadow-2xl w-[40%] rounded-lg",
        closeButton: "hover:bg-white/5 active:bg-white/10 text-white"
      }}
      motionProps={{
        variants: {
          enter: {
            scale: 1,
            opacity: 1,
            transition: {
              duration: 0.3,
              ease: "easeOut"
            }
          },
          exit: {
            scale: 0.95,
            opacity: 0,
            transition: {
              duration: 0.2,
              ease: "easeIn"
            }
          }
        }
      }}
    >
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1 pb-0 pt-8" dir="rtl">
              <div className="flex flex-col items-center text-center gap-4 ">
                {/* Icon با افکت جذاب */}
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-red-500 to-orange-500 rounded-full blur-2xl opacity-30 animate-pulse"></div>
                  <div className="relative w-20 h-20 bg-gradient-to-br from-red-600 via-red-500 to-orange-600 rounded-full flex items-center justify-center shadow-2xl shadow-red-500/30">
                    <LogOut className="w-10 h-10 text-white" strokeWidth={2.5} />
                  </div>
                </div>
                
                {/* عنوان */}
                <div>
                  <h3 className="text-2xl font-black text-white mb-2">
                    خروج از حساب کاربری
                  </h3>
                  <p className="text-sm text-gray-400 font-normal">
                    آیا مطمئن هستید که می‌خواهید خارج شوید؟
                  </p>
                </div>
              </div>
            </ModalHeader>

            <ModalBody dir="rtl" className="py-6 px-8">
              <div className="space-y-4">
                {/* متن اصلی */}
                <div className="text-center">
                  <p className="text-gray-300 leading-relaxed text-base">
                    با خروج از حساب کاربری، جلسه فعلی شما به پایان می‌رسد
                  </p>
                </div>

                {/* باکس هشدار */}
                <div className="relative overflow-hidden bg-gradient-to-br from-yellow-500/10 via-orange-500/10 to-red-500/10 border border-yellow-500/30 rounded-2xl p-5">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/5 rounded-full blur-3xl"></div>
                  <div className="relative flex items-start gap-3">
                    <div className="w-10 h-10 bg-yellow-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <AlertTriangle size={20} className="text-yellow-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-yellow-200 font-bold mb-1">نکته مهم</p>
                      <p className="text-xs text-gray-300 leading-relaxed">
                        برای دسترسی مجدد به حساب کاربری خود، نیاز به ورود مجدد دارید
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </ModalBody>

            <ModalFooter dir="rtl" className="pt-2 pb-6 px-8">
              <div className="flex gap-3 w-full">
                <Button 
                  onPress={onClose}
                  className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-bold py-6 rounded-xl border border-slate-700/50 transition-all duration-300"
                  size="lg"
                >
                  انصراف
                </Button>
                <Button
                  onPress={() => {
                    onConfirm();
                    onClose();
                  }}
                  className="flex-1 bg-gradient-to-r from-red-600 via-red-500 to-orange-600 hover:from-red-700 hover:via-red-600 hover:to-orange-700 text-white font-bold py-6 rounded-xl shadow-lg shadow-red-500/30 hover:shadow-red-500/50 transition-all duration-300"
                  endContent={<LogOut size={20} strokeWidth={2.5} />}
                  size="lg"
                >
                  خروج از حساب
                </Button>
              </div>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default LogoutModal;