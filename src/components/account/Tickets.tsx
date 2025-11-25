"use client"

import React, { useState } from 'react';
import { Card, CardBody, Button, Input, Textarea, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, useDisclosure } from '@heroui/react';
import { MessageSquare, Plus, Clock, CheckCircle2, AlertCircle, Send, Paperclip, Search, Check, MapPin } from 'lucide-react';

interface Ticket {
  id: string;
  subject: string;
  message: string;
  status: 'open' | 'answered' | 'closed';
  date: string;
  ticketNumber: string;
  replies: number;
}

const TicketsPage = () => {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [searchTerm, setSearchTerm] = useState('');

  const tickets: Ticket[] = [
    {
      id: '1',
      subject: 'مشکل در دریافت کد اشتراک',
      message: 'سلام، من اشتراک پلی استیشن پلاس خریداری کردم اما کد رو دریافت نکردم',
      status: 'answered',
      date: '۱۴۰۳/۰۸/۱۵',
      ticketNumber: 'TKT-۱۲۳۴۵',
      replies: 3
    },
    {
      id: '2',
      subject: 'سوال در مورد روش پرداخت',
      message: 'آیا امکان پرداخت با کریپتو وجود دارد؟',
      status: 'open',
      date: '۱۴۰۳/۰۸/۱۴',
      ticketNumber: 'TKT-۱۲۳۴۴',
      replies: 0
    },
    {
      id: '3',
      subject: 'درخواست بازگشت وجه',
      message: 'لطفا وجه سفارش را برگردانید',
      status: 'closed',
      date: '۱۴۰۳/۰۸/۱۰',
      ticketNumber: 'TKT-۱۲۳۴۳',
      replies: 5
    }
  ];

  const getStatusConfig = (status: Ticket['status']) => {
    switch (status) {
      case 'open':
        return {
          label: 'باز',
          color: 'from-blue-500 to-cyan-500',
          icon: Clock,
          bgColor: 'bg-blue-500/10',
          borderColor: 'border-blue-500/30',
          textColor: 'text-blue-400'
        };
      case 'answered':
        return {
          label: 'پاسخ داده شده',
          color: 'from-green-500 to-emerald-500',
          icon: CheckCircle2,
          bgColor: 'bg-green-500/10',
          borderColor: 'border-green-500/30',
          textColor: 'text-green-400'
        };
      case 'closed':
        return {
          label: 'بسته شده',
          color: 'from-gray-500 to-gray-600',
          icon: AlertCircle,
          bgColor: 'bg-gray-500/10',
          borderColor: 'border-gray-500/30',
          textColor: 'text-gray-400'
        };
    }
  };

  return (
    <>
      {/* Header */}
      <div className="mb-8 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 bg-purple-600/10 backdrop-blur-sm border border-purple-500/20 rounded-full px-4 py-2 mb-4">
          <MessageSquare size={16} className="text-purple-400" />
          <span className="text-sm text-purple-300 font-medium">پشتیبانی و ارتباط</span>
        </div>
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-4xl lg:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-l from-purple-400 via-pink-400 to-purple-400 mb-4">
              تیکت‌های پشتیبانی
            </h1>
            <p className="text-gray-400 text-lg">مدیریت تیکت‌ها و ارتباط با پشتیبانی</p>
          </div>
          <Button
            onPress={onOpen}
            className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold px-8 shadow-lg hover:shadow-purple-500/50 hover:scale-105 transition-all duration-300"
            radius="full"
            size="lg"
            startContent={<Plus size={20} />}
          >
            تیکت جدید
          </Button>
        </div>
      </div>

        {/* Search Bar */}
        <div className="mb-8">
          <Input
            placeholder="جستجو در تیکت‌ها..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            startContent={<Search className="text-gray-400" size={20} />}
            className="w-full"
            classNames={{
              input: "bg-slate-900/50 text-white",
              inputWrapper: "bg-slate-900/50 border border-slate-800/50 hover:border-purple-500/50 rounded-2xl h-14"
            }}
          />
        </div>

        {/* Tickets List */}
        {tickets.length === 0 ? (
          <Card className="bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 rounded-3xl">
            <CardBody className="p-12 text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <MessageSquare className="w-12 h-12 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">هیچ تیکتی وجود ندارد</h3>
              <p className="text-gray-400 mb-6">برای ایجاد تیکت جدید روی دکمه زیر کلیک کنید</p>
              <Button
                onPress={onOpen}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold px-8"
                radius="full"
                size="lg"
                startContent={<Plus size={20} />}
              >
                ایجاد اولین تیکت
              </Button>
            </CardBody>
          </Card>
        ) : (
          <div className="space-y-4">
            {tickets.map((ticket, index) => {
              const statusConfig = getStatusConfig(ticket.status);
              const StatusIcon = statusConfig.icon;

              return (
                <Card
                  key={ticket.id}
                  className="group w-full bg-slate-900/50 backdrop-blur-sm border border-slate-800/50 hover:border-purple-500/50 transition-all duration-500 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-purple-500/20 cursor-pointer animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  isPressable
                >
                  <CardBody className="p-6">
                    <div className="flex items-start gap-6">
                      {/* Icon */}
                      <div className="relative">
                        <div className={`absolute inset-0 bg-gradient-to-br ${statusConfig.color} rounded-2xl blur-xl opacity-30`}></div>
                        <div className={`relative w-16 h-16 bg-gradient-to-br ${statusConfig.color} rounded-2xl flex items-center justify-center shadow-2xl`}>
                          <MessageSquare className="w-8 h-8 text-white" />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-xl font-bold text-white group-hover:text-purple-400 transition-colors mb-2">
                              {ticket.subject}
                            </h3>
                            <p className="text-sm text-gray-400 line-clamp-1">
                              {ticket.message}
                            </p>
                          </div>
                          <div className={`inline-flex items-center gap-2 ${statusConfig.bgColor} ${statusConfig.borderColor} border rounded-xl px-4 py-2`}>
                            <StatusIcon size={16} className={statusConfig.textColor} />
                            <span className={`font-medium text-sm ${statusConfig.textColor}`}>
                              {statusConfig.label}
                            </span>
                          </div>
                        </div>

                        {/* Meta Info */}
                        <div className="flex items-center gap-6 text-sm text-gray-400">
                          <span className="flex items-center gap-2">
                            <Clock size={14} />
                            {ticket.date}
                          </span>
                          <span>شماره تیکت: {ticket.ticketNumber}</span>
                          <span className="flex items-center gap-2">
                            <MessageSquare size={14} />
                            {ticket.replies} پاسخ
                          </span>
                        </div>
                      </div>

                      {/* View Button */}
                      <Button
                        className="bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium"
                        radius="lg"
                        size="sm"
                      >
                        مشاهده
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              );
            })}
          </div>
        )}

        {/* Create Ticket Modal */}
        <Modal 
      isOpen={isOpen} 
      onOpenChange={onOpenChange}
      size="2xl"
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
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full blur-2xl opacity-30 animate-pulse"></div>
                  <div className="relative w-20 h-20 bg-gradient-to-br from-purple-600 via-purple-500 to-pink-600 rounded-full flex items-center justify-center shadow-2xl shadow-purple-500/30">
                    <Send className="w-10 h-10 text-white" strokeWidth={2.5} />
                  </div>
                </div>
                
                {/* عنوان */}
                <div>
                  <h3 className="text-2xl font-black text-white mb-2">
                    ایجاد تیکت جدید
                  </h3>
                  <p className="text-sm text-gray-400 font-normal">
                    پشتیبانی ما در اسرع وقت به شما پاسخ خواهد داد
                  </p>
                </div>
              </div>
            </ModalHeader>

            <ModalBody dir="rtl" className="py-6 px-8">
              <div className="space-y-5">
                {/* باکس اطلاعاتی */}
                <div className="relative overflow-hidden bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 border border-indigo-500/30 rounded-2xl p-4">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl"></div>
                  <div className="relative flex items-start gap-3">
                    <div className="w-8 h-8 bg-indigo-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <AlertCircle size={16} className="text-indigo-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs text-gray-300 leading-relaxed">
                        لطفاً مشکل یا سوال خود را با جزئیات کامل شرح دهید تا بتوانیم بهترین پاسخ را ارائه دهیم
                      </p>
                    </div>
                  </div>
                </div>

                {/* فرم ورودی */}
                <div className="space-y-4">
                  <Input
                    label="موضوع تیکت"
                    placeholder="موضوع تیکت خود را وارد کنید"
                    variant="bordered"
                    classNames={{
                      input: "text-white",
                      label: "text-gray-400",
                      inputWrapper: "border-slate-700 hover:border-purple-500 bg-slate-800/30"
                    }}
                  />
                  <Textarea
                    label="پیام"
                    placeholder="توضیحات کامل مشکل یا سوال خود را بنویسید..."
                    minRows={6}
                    variant="bordered"
                    classNames={{
                      input: "text-white",
                      label: "text-gray-400",
                      inputWrapper: "border-slate-700 hover:border-purple-500 bg-slate-800/30"
                    }}
                  />
                  <div className="flex items-center gap-3 p-4 bg-slate-800/50 border border-slate-700 rounded-2xl hover:border-purple-500/50 transition-all cursor-pointer group">
                    <div className="w-10 h-10 bg-purple-500/20 rounded-xl flex items-center justify-center group-hover:bg-purple-500/30 transition-all">
                      <Paperclip size={20} className="text-purple-400" />
                    </div>
                    <span className="text-gray-400 text-sm group-hover:text-gray-300 transition-all">افزودن فایل پیوست</span>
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
                  className="flex-1 bg-gradient-to-r from-purple-600 via-purple-500 to-pink-600 hover:from-purple-700 hover:via-purple-600 hover:to-pink-700 text-white font-bold py-6 rounded-xl shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300"
                  endContent={<Send size={20} strokeWidth={2.5} />}
                  size="lg"
                >
                  ارسال تیکت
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
    </>
  );
};



export default TicketsPage;