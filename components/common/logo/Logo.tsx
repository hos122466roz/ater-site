import Image from 'next/image';
import React from 'react';
import logo from "@/public/images/logo/ChatGPT Image ۱۱ مرداد ۱۴۰۵، ۰۰_۲۳_۱۴.png";
 const Logo = () => {
    return (
      <div>
        <Image className='rounded-full' src={logo} width={60} height={60} alt="Ater logo" />
      </div>
    );
}

export default Logo;
