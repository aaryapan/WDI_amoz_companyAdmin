import React from 'react';

interface AuthLayoutProps {
  children: React.ReactNode;
  backgroundImage?: string;
  logo?: string;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  children,
  backgroundImage = 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2000',
  logo = 'https://www.figma.com/api/mcp/asset/751991e7-a8ad-4548-9c7b-7d023a26f15a',
}) => {
  return (
    <div className="relative min-h-screen w-full bg-white flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src={backgroundImage}
          alt=""
          className="absolute object-cover object-center w-full h-full"
        />
        <div className="absolute inset-0 bg-black/70" />
      </div>

      {/* Auth Card */}
      <div className="relative z-10 bg-white rounded-card p-10 w-full max-w-[911px] mx-4 flex flex-col gap-[60px] items-center">
        {/* Logo */}
        <div className="w-[215px] h-[98px] flex-shrink-0">
          <img src={logo} alt="AMOZ Logo" className="w-full h-full object-contain" />
        </div>

        {/* Content */}
        {children}
      </div>
    </div>
  );
};

