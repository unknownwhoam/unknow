// "use client"

// import React, { useState } from 'react';
// import { Card, CardBody, Button, Input } from '@heroui/react';
// import { User, Grid3x3, Luggage, Bell, FileText, MapPin, Users, Heart, LogOut } from 'lucide-react';

// // OTP Verification Page Component
// const OTPPage = ({ onVerify }) => {
//   const [otp, setOtp] = useState(['', '', '', '', '', '']);
//   const phoneNumber = '۰۹۳۷۷۱۷۴۴۳۱';

//   const handleOtpChange = (index, value) => {
//     if (value.length <= 1 && /^\d*$/.test(value)) {
//       const newOtp = [...otp];
//       newOtp[index] = value;
//       setOtp(newOtp);
      
//       if (value && index < 5) {
//         document.getElementById(`otp-${index + 1}`)?.focus();
//       }
//     }
//   };

//   const handleKeyDown = (index, e) => {
//     if (e.key === 'Backspace' && !otp[index] && index > 0) {
//       document.getElementById(`otp-${index - 1}`)?.focus();
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-purple-50 flex items-center justify-center p-4" dir="rtl">
//       <Card className="w-full max-w-md shadow-xl">
//         <CardBody className="p-8">
//           <div className="flex justify-center mb-6">
//             <div className="bg-purple-600 rounded-2xl p-4">
//               <User className="w-8 h-8 text-white" />
//             </div>
//           </div>

//           <h1 className="text-2xl font-bold text-center mb-2">کد تایید را وارد نمایید</h1>
//           <p className="text-center text-gray-600 mb-2 flex items-center justify-center gap-2">
//             <span>کد ارسال شده</span>
//             <span className="font-bold text-purple-600">{phoneNumber}</span>
//             <span>را وارد نمایید</span>
//           </p>

//           <div className="text-center mb-8">
//             <span className="text-sm text-gray-500">کد ارسالی معتبر تا </span>
//             <span className="text-sm text-purple-600 font-semibold">۱۴۷ ثانیه</span>
//           </div>

//           <div className="flex gap-2 justify-center mb-8" dir="ltr">
//             {otp.map((digit, index) => (
//               <input
//                 key={index}
//                 id={`otp-${index}`}
//                 type="text"
//                 maxLength={1}
//                 value={digit}
//                 onChange={(e) => handleOtpChange(index, e.target.value)}
//                 onKeyDown={(e) => handleKeyDown(index, e)}
//                 className="w-12 h-14 text-center text-2xl font-bold border-2 border-gray-300 rounded-lg focus:border-purple-600 focus:outline-none transition-colors"
//               />
//             ))}
//           </div>

//           <Button
//             className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-6 rounded-full"
//             onClick={onVerify}
//           >
//             ادامه
//           </Button>

//           <div className="text-center mt-6 text-sm text-gray-600">
//             <p>
//               قوانین و مقررات سامانه را مطالعه نموده و با آنها{' '}
//               <a href="#" className="text-purple-600 font-semibold">موافقت</a> دارم.
//             </p>
//           </div>
//         </CardBody>
//       </Card>
//     </div>
//   );
// };



const OTPPage = ()=>{
    return (
        <div>HI</div>
    )
}
export default OTPPage