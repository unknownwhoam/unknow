"use client"

import React, { useState } from 'react';
import { Card, CardBody, Button, Input, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure, Textarea } from '@heroui/react';
import { MapPin, Plus, Edit, Trash2, Home, Building2, Check, AlertCircle } from 'lucide-react';

interface Address {
  id: string;
  title: string;
  recipient: string;
  phone: string;
  province: string;
  city: string;
  address: string;
  postalCode: string;
  isDefault: boolean;
  type: 'home' | 'work';
}

const AddressesPage = () => {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: '1',
      title: 'منزل',
      recipient: 'علی احمدی',
      phone: '۰۹۱۲۳۴۵۶۷۸۹',
      province: 'تهران',
      city: 'تهران',
      address: 'خیابان ولیعصر، خیابان توانیر، پلاک ۲۳، واحد ۵',
      postalCode: '۱۴۳۵۷۸۹۰۱۲',
      isDefault: true,
      type: 'home'
    },
    {
      id: '2',
      title: 'محل کار',
      recipient: 'علی احمدی',
      phone: '۰۹۱۲۳۴۵۶۷۸۹',
      province: 'تهران',
      city: 'تهران',
      address: 'میدان ونک، برج سپهر، طبقه ۱۲، واحد ۳',
      postalCode: '۱۹۸۳۷۴۵۶۰۱',
      isDefault: false,
      type: 'work'
    }
  ]);

  const getAddressIcon = (type: Address['type']) => {
    return type === 'home' ? Home : Building2;
  };

  const getAddressColor = (type: Address['type']) => {
    return type === 'home' 
      ? 'from-blue-600 to-cyan-600' 
      : 'from-purple-600 to-pink-600';
  };

  return (
    <div dir="rtl">
      {/* Header */}
      <div className="mb-8 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 bg-green-600/10 backdrop-blur-sm border border-green-500/20 rounded-full px-4 py-2 mb-4">
          <MapPin size={16} className="text-green-400" />
          <span className="text-sm text-green-300 font-medium">مدیریت آدرس‌ها</span>
        </div>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-l from-green-400 via-emerald-400 to-green-400 mb-4">
              آدرس‌های من
            </h1>
            <p className="text-gray-400 text-lg">مدیریت آدرس‌های ارسال سفارشات</p>
          </div>
          <Button
            onPress={onOpen}
            className="bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold px-8 shadow-lg hover:shadow-green-500/50 hover:scale-105 transition-all duration-300"
            radius="full"
            size="lg"
            startContent={<Plus size={20} />}
          >
            افزودن آدرس جدید
          </Button>
        </div>
      </div>

        {/* Addresses Grid */}
        {addresses.length === 0 ? (
          <Card className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-3xl">
            <CardBody className="p-12 text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MapPin className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">هیچ آدرسی ثبت نشده</h3>
              <p className="text-gray-400 mb-6">اولین آدرس خود را اضافه کنید</p>
              <Button
                onPress={onOpen}
                className="bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold px-8"
                radius="full"
                size="lg"
                startContent={<Plus size={20} />}
              >
                افزودن آدرس
              </Button>
            </CardBody>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {addresses.map((address, index) => {
              const AddressIcon = getAddressIcon(address.type);
              const colorGradient = getAddressColor(address.type);

              return (
                <Card
                  key={address.id}
                  className={`group bg-slate-900/50 backdrop-blur-sm border transition-all duration-500 rounded-3xl overflow-hidden hover:shadow-2xl animate-fade-in-up ${
                    address.isDefault 
                      ? 'border-green-500/50 shadow-green-500/20' 
                      : 'border-slate-800/50 hover:border-green-500/50 hover:shadow-green-500/20'
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardBody className="p-6">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-4">
                        {/* Icon */}
                        <div className="relative">
                          <div className={`absolute inset-0 bg-gradient-to-br ${colorGradient} rounded-2xl blur-xl opacity-30`}></div>
                          <div className={`relative w-14 h-14 bg-gradient-to-br ${colorGradient} rounded-2xl flex items-center justify-center shadow-2xl`}>
                            <AddressIcon className="w-7 h-7 text-white" />
                          </div>
                        </div>

                        {/* Title */}
                        <div>
                          <h3 className="text-xl font-bold text-white mb-1">{address.title}</h3>
                          {address.isDefault && (
                            <div className="inline-flex items-center gap-1 bg-green-500/10 border border-green-500/30 rounded-lg px-3 py-1">
                              <Check size={14} className="text-green-400" />
                              <span className="text-xs text-green-400 font-medium">پیش‌فرض</span>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2">
                        <Button
                          isIconOnly
                          variant="flat"
                          className="bg-slate-800/50 hover:bg-blue-500/20 text-gray-400 hover:text-blue-400 transition-all"
                          size="sm"
                          radius="lg"
                        >
                          <Edit size={16} />
                        </Button>
                        <Button
                          isIconOnly
                          variant="flat"
                          className="bg-slate-800/50 hover:bg-red-500/20 text-gray-400 hover:text-red-400 transition-all"
                          size="sm"
                          radius="lg"
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    </div>

                    {/* Address Details */}
                    <div className="space-y-3">
                      <div className="flex items-start gap-2">
                        <span className="text-gray-500 text-sm min-w-[80px]">گیرنده:</span>
                        <span className="text-white text-sm font-medium">{address.recipient}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-gray-500 text-sm min-w-[80px]">تلفن:</span>
                        <span className="text-white text-sm">{address.phone}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-gray-500 text-sm min-w-[80px]">استان:</span>
                        <span className="text-white text-sm">{address.province}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-gray-500 text-sm min-w-[80px]">شهر:</span>
                        <span className="text-white text-sm">{address.city}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-gray-500 text-sm min-w-[80px]">آدرس:</span>
                        <span className="text-white text-sm leading-relaxed">{address.address}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="text-gray-500 text-sm min-w-[80px]">کد پستی:</span>
                        <span className="text-white text-sm font-mono">{address.postalCode}</span>
                      </div>
                    </div>

                    {/* Set as Default Button */}
                    {!address.isDefault && (
                      <div className="mt-6 pt-6 border-t border-slate-800/50">
                        <Button
                          className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white font-medium hover:shadow-lg hover:shadow-green-500/50"
                          radius="lg"
                          startContent={<Check size={18} />}
                        >
                          انتخاب به عنوان پیش‌فرض
                        </Button>
                      </div>
                    )}
                  </CardBody>
                </Card>
              );
            })}
          </div>
        )}

        {/* Add Address Modal */}
        <Modal 
          isOpen={isOpen} 
          onOpenChange={onOpenChange}
          size="3xl"
          scrollBehavior="inside"
          placement="center"
          backdrop="blur"
          classNames={{
            wrapper: "z-[9999] items-center justify-center",
            backdrop: "z-[9998] bg-slate-950/80 backdrop-blur-md",
            base: "bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 border-2 border-slate-700/50 shadow-2xl rounded-lg",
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
                  <div className="flex flex-col items-center text-center gap-4">
                    {/* Icon با افکت جذاب */}
                    <div className="relative">
                      <div className="absolute inset-0 bg-linear-to-br from-green-500 to-emerald-500 rounded-full blur-2xl opacity-30 animate-pulse"></div>
                      <div className="relative w-20 h-20 bg-linear-to-br from-green-600 via-green-500 to-emerald-600 rounded-full flex items-center justify-center shadow-2xl shadow-green-500/30">
                        <MapPin className="w-10 h-10 text-white" strokeWidth={2.5} />
                      </div>
                    </div>
                    
                    {/* عنوان */}
                    <div>
                      <h3 className="text-2xl font-black text-white mb-2">
                        افزودن آدرس جدید
                      </h3>
                      <p className="text-sm text-gray-400 font-normal">
                        اطلاعات آدرس خود را با دقت وارد کنید
                      </p>
                    </div>
                  </div>
                </ModalHeader>

                <ModalBody dir="rtl" className="py-6 px-8">
                  <div className="space-y-5">
                    {/* باکس اطلاعاتی */}
                    <div className="relative overflow-hidden bg-gradient-to-br from-blue-500/10 via-cyan-500/10 to-green-500/10 border border-blue-500/30 rounded-2xl p-4">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl"></div>
                      <div className="relative flex items-start gap-3">
                        <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                          <AlertCircle size={16} className="text-blue-400" />
                        </div>
                        <div className="flex-1">
                          <p className="text-xs text-gray-300 leading-relaxed">
                            لطفاً تمامی فیلدها را با دقت تکمیل کنید تا ارسال مرسولات با موفقیت انجام شود
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* فرم ورودی */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="عنوان آدرس"
                        placeholder="مثال: منزل، محل کار"
                        variant="bordered"
                        classNames={{
                          input: "text-white",
                          label: "text-gray-400",
                          inputWrapper: "border-slate-700 hover:border-green-500 bg-slate-800/30"
                        }}
                      />
                      <Input
                        label="نام گیرنده"
                        placeholder="نام و نام خانوادگی"
                        variant="bordered"
                        classNames={{
                          input: "text-white",
                          label: "text-gray-400",
                          inputWrapper: "border-slate-700 hover:border-green-500 bg-slate-800/30"
                        }}
                      />
                      <Input
                        label="شماره تماس"
                        placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                        variant="bordered"
                        classNames={{
                          input: "text-white",
                          label: "text-gray-400",
                          inputWrapper: "border-slate-700 hover:border-green-500 bg-slate-800/30"
                        }}
                      />
                      <Input
                        label="استان"
                        placeholder="انتخاب استان"
                        variant="bordered"
                        classNames={{
                          input: "text-white",
                          label: "text-gray-400",
                          inputWrapper: "border-slate-700 hover:border-green-500 bg-slate-800/30"
                        }}
                      />
                      <Input
                        label="شهر"
                        placeholder="انتخاب شهر"
                        variant="bordered"
                        classNames={{
                          input: "text-white",
                          label: "text-gray-400",
                          inputWrapper: "border-slate-700 hover:border-green-500 bg-slate-800/30"
                        }}
                      />
                      <Input
                        label="کد پستی"
                        placeholder="۱۴۳۵۷۸۹۰۱۲"
                        variant="bordered"
                        classNames={{
                          input: "text-white",
                          label: "text-gray-400",
                          inputWrapper: "border-slate-700 hover:border-green-500 bg-slate-800/30"
                        }}
                      />
                      <div className="md:col-span-2">
                        <Textarea
                          label="آدرس کامل"
                          placeholder="خیابان، کوچه، پلاک، واحد"
                          minRows={3}
                          variant="bordered"
                          classNames={{
                            input: "text-white",
                            label: "text-gray-400",
                            inputWrapper: "border-slate-700 hover:border-green-500 bg-slate-800/30"
                          }}
                        />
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
                      onPress={onClose}
                      className="flex-1 bg-gradient-to-r from-green-600 via-green-500 to-emerald-600 hover:from-green-700 hover:via-green-600 hover:to-emerald-700 text-white font-bold py-6 rounded-xl shadow-lg shadow-green-500/30 hover:shadow-green-500/50 transition-all duration-300"
                      endContent={<Check size={20} strokeWidth={2.5} />}
                      size="lg"
                    >
                      ذخیره آدرس
                    </Button>
                  </div>
                </ModalFooter>
              </>
            )}
          </ModalContent>
        </Modal>

      <style jsx>{`
        @keyframes fade-in-up {
          from { 
            opacity: 0;
            transform: translateY(30px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default AddressesPage;