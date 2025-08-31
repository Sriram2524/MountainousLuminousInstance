import React from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const ProductDetailsSection = (): JSX.Element => {
  const leftNavItems = [
    { label: "Shop", href: "#" },
    { label: "Explore", href: "#" },
  ];

  const rightNavItems = [
    { label: "About", href: "#" },
    { label: "Rewards", href: "#" },
    { label: "Contact", href: "#" },
  ];

  return (
    <div className="relative w-full bg-[#fbf9f6]">
      <header className="flex flex-col lg:flex-row items-center justify-between w-full max-w-[1360px] mx-auto px-4 lg:px-10 py-[18px] min-h-[127px] gap-4 lg:gap-0">
        {/* Mobile Layout */}
        <div className="flex lg:hidden items-center justify-between w-full">
          <img
            className="w-[150px] h-[72px]"
            alt="New Zealand Honey Co. Logo"
            src="/figmaAssets/link.svg"
          />
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="w-9 h-9 p-0">
              <img
                className="w-9 h-9"
                alt="UserIcon Account"
                src="/figmaAssets/link-1.svg"
              />
            </Button>
            <Button variant="ghost" size="icon" className="w-9 h-9 p-0">
              <img
                className="w-9 h-9"
                alt="Search"
                src="/figmaAssets/details-modal---details---slot---button-dialog---search.svg"
              />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="w-9 h-9 p-0 relative"
            >
              <img
                className="w-5 h-5"
                alt="Shopping Cart"
                src="/figmaAssets/svg-3.svg"
              />
              <Badge className="absolute -top-1 -right-1 w-[18px] h-[18px] rounded-[9px] bg-[#f1b434] text-[#313131] text-xs p-0 flex items-center justify-center [font-family:'Segoe_UI-Regular',Helvetica] font-normal">
                0
              </Badge>
            </Button>
          </div>
        </div>

        {/* Desktop Layout */}
        <div className="hidden lg:flex items-center gap-8">
          <Button
            variant="outline"
            className="h-[41px] px-[21px] rounded-[50px] border-[#313131] bg-transparent hover:bg-[#313131] hover:text-white"
          >
            <span className="[font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[13px] tracking-[1.95px] leading-[14.3px] text-[#313131] hover:text-white">
              WHICH MANUKA IS FOR ME?
            </span>
          </Button>

          <nav className="flex items-center">
            {leftNavItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="px-[22px] py-[34px] [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131] text-lg tracking-[0] leading-[23.4px] hover:text-[#313131]/70 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="hidden lg:flex flex-1 justify-center">
          <img
            className="w-[215px] h-[103px]"
            alt="New Zealand Honey Co. Logo"
            src="/figmaAssets/link.svg"
          />
        </div>

        <div className="hidden lg:flex items-center">
          <nav className="flex items-center">
            {rightNavItems.map((item, index) => (
              <a
                key={index}
                href={item.href}
                className="px-[22px] py-[34px] [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131] text-lg tracking-[0] leading-[23.4px] hover:text-[#313131]/70 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1 ml-4">
            <Button variant="ghost" size="icon" className="w-11 h-11 p-0">
              <img
                className="w-11 h-11"
                alt="UserIcon Account"
                src="/figmaAssets/link-1.svg"
              />
            </Button>

            <Button variant="ghost" size="icon" className="w-11 h-11 p-0">
              <img
                className="w-11 h-11"
                alt="Search"
                src="/figmaAssets/details-modal---details---slot---button-dialog---search.svg"
              />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="w-11 h-11 p-0 relative"
            >
              <img
                className="w-6 h-6"
                alt="Shopping Cart"
                src="/figmaAssets/svg-3.svg"
              />
              <Badge className="absolute -top-1 -right-1 w-[22px] h-[22px] rounded-[11.25px] bg-[#f1b434] text-[#313131] text-xs p-0 flex items-center justify-center [font-family:'Segoe_UI-Regular',Helvetica] font-normal">
                0
              </Badge>
            </Button>
          </div>
        </div>
      </header>
    </div>
  );
};
