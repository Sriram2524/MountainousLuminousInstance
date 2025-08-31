import { InfoIcon, MinusIcon, PlusIcon, StarIcon } from "lucide-react";
import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";

export const FlavorProfileSection = (): JSX.Element => {
  const [quantity, setQuantity] = useState(1);
  const [selectedPayment, setSelectedPayment] = useState("one-time");

  const certifications = [
    { src: "/figmaAssets/certifications.png" },
    { src: "/figmaAssets/certifications-1.png" },
    { src: "/figmaAssets/certifications-2.png" },
    { src: "/figmaAssets/certifications-3.png" },
    { src: "/figmaAssets/certifications-4.png" },
    { src: "/figmaAssets/certifications-5.png" },
  ];

  const sizeVariants = [
    { src: "/figmaAssets/label---label-paints.png", selected: true },
    { src: "/figmaAssets/label---label-paints-5.svg", selected: false },
    { src: "/figmaAssets/label---label-paints-1.svg", selected: false },
    { src: "/figmaAssets/label---label-paints-6.svg", selected: false },
    { src: "/figmaAssets/label---label-paints-3.svg", selected: false },
    { src: "/figmaAssets/label---label-paints-2.svg", selected: false },
    { src: "/figmaAssets/label---label-paints-4.svg", selected: false },
  ];

  const umfScaleItems = [
    { label: "UMF™ 10+", color: "#e87722" },
    { label: "UMF™ 15+", color: "#e10600" },
    { label: "UMF™ 20+", color: "#ce0f69" },
    { label: "UMF™ 24+", color: "#830065", active: true },
    { label: "UMF™ 26+", color: "#0085ca" },
    { label: "UMF™ 28+", color: "#3bad4e" },
    { label: "UMF™ 30+", color: "#203e96" },
  ];

  return (
    <div className="w-full max-w-[650px] mx-auto relative px-4 lg:px-0">
      <header className="mb-6 lg:mb-8">
        <h1 className="text-[28px] lg:text-[40px] leading-[34px] lg:leading-[48px] [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131] mb-4 lg:mb-6">
          Manuka Honey
        </h1>

        <div className="flex items-end gap-3 lg:gap-4 mb-3 lg:mb-4">
          <div className="flex items-baseline gap-1">
            <span className="text-[28px] lg:text-[38.3px] leading-8 lg:leading-10 [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
              UMF
            </span>
            <span className="text-base lg:text-lg [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
              ™
            </span>
          </div>
          <span className="text-[42px] lg:text-[56.1px] leading-[40px] lg:leading-[52.8px] [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
            24+
          </span>
        </div>

        <div className="flex items-end gap-3 lg:gap-4">
          <span className="text-[28px] lg:text-[40px] leading-8 lg:leading-10 [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
            MGO
          </span>
          <span className="text-[38px] lg:text-[50.7px] leading-[40px] lg:leading-[52.8px] [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
            1122+
          </span>
        </div>
      </header>

      <Badge
        variant="secondary"
        className="inline-flex items-center gap-2 px-3 py-2.5 bg-[#66666626] rounded-[99px] mb-8 lg:mb-12"
      >
        <InfoIcon className="w-4 h-4" />
        <span className="[font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#666666] text-[13.9px]">
          What is UMF and MGO?
        </span>
      </Badge>

      <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start mb-6 lg:mb-8 gap-3 lg:gap-0">
        <h2 className="text-lg [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
          The Optimiser
        </h2>

        <div className="flex items-center gap-3 lg:gap-4">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <StarIcon
                key={i}
                className="w-[16px] lg:w-[18px] h-[14px] lg:h-4 fill-current text-yellow-400"
              />
            ))}
          </div>
          <span className="text-xs tracking-[1.5px] lg:tracking-[2.00px] [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
            825 REVIEWS
          </span>
        </div>
      </div>

      <p className="text-base lg:text-lg leading-[24px] lg:leading-[27px] [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131] mb-6 lg:mb-8">
        For those times in life when quality comes first. This pure UMF™ 24+ Manuka Honey is powerfully active, sourced from wild and rugged locations around Aotearoa New Zealand and great for almost all uses. It has a full, delicious flavour and your body will love you for it.
      </p>

      <div className="flex gap-4 lg:gap-[40px] mb-8 lg:mb-12 overflow-x-auto">
        {certifications.map((cert, index) => (
          <div
            key={index}
            className="w-[50px] lg:w-[70px] h-[50px] lg:h-[70px] bg-cover bg-center bg-no-repeat flex-shrink-0"
            style={{ backgroundImage: `url(${cert.src})` }}
          />
        ))}
      </div>

      <section className="mb-8 lg:mb-12">
        <div className="mb-2">
          <span className="text-sm tracking-[1.50px] [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
            SIZE (SELECT ONE)
          </span>
        </div>
        <div className="mb-4 lg:mb-6">
          <span className="text-base lg:text-lg [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
            Variant: 125g | 4.4oz
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 lg:gap-[9px] mb-6 lg:mb-8">
          {sizeVariants.slice(0, 4).map((variant, index) => (
            <div
              key={index}
              className={`w-full aspect-square max-w-[150px] lg:w-[130px] lg:h-[130px] rounded-[15px] lg:rounded-[25px] bg-cover bg-center bg-no-repeat ${
                variant.selected ? "border border-solid border-[#e87722]" : ""
              }`}
              style={{ backgroundImage: `url(${variant.src})` }}
            />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 lg:gap-[9px]">
          {sizeVariants.slice(4).map((variant, index) => (
            <div
              key={index + 4}
              className="w-full aspect-square max-w-[150px] lg:w-[130px] lg:h-[130px] rounded-[15px] lg:rounded-[25px] bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${variant.src})` }}
            />
          ))}
        </div>
      </section>

      <section className="mb-6 lg:mb-8">
        <div className="mb-3 lg:mb-4">
          <span className="text-sm tracking-[1.50px] [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
            PAYMENT OPTIONS (SELECT ONE)
          </span>
        </div>

        <Card className="bg-[#f2f2f2] rounded-[20px] lg:rounded-[25px] border-0">
          <CardContent className="p-4 lg:p-7">
            <div className="flex flex-col lg:flex-row gap-3 lg:gap-4 mb-4 lg:mb-6">
              <Button
                variant={selectedPayment === "one-time" ? "default" : "outline"}
                className={`flex-1 h-[55px] lg:h-[65px] rounded-[50px] ${
                  selectedPayment === "one-time"
                    ? "bg-[#f1b434] text-white border-[#f1b434]"
                    : "bg-white text-[#313131] border-[#f1b434]"
                }`}
                onClick={() => setSelectedPayment("one-time")}
              >
                <div className="text-center">
                  <div className="text-base leading-[17.6px]">One-time</div>
                  <div className="text-base leading-[17.6px]">purchase</div>
                </div>
                <div className="ml-4 text-center">
                  <div className="text-base leading-[17.6px]">$55.88</div>
                  <div className="text-base leading-[17.6px]">USD</div>
                </div>
              </Button>

              <Button
                variant={
                  selectedPayment === "subscribe" ? "default" : "outline"
                }
                className={`flex-1 h-[55px] lg:h-[65px] rounded-[50px] ${
                  selectedPayment === "subscribe"
                    ? "bg-[#f1b434] text-white border-[#f1b434]"
                    : "bg-white text-[#313131] border-[#f1b434]"
                }`}
                onClick={() => setSelectedPayment("subscribe")}
              >
                <div className="text-center">
                  <div className="text-[15.9px] leading-[17.6px]">
                    Subscribe & save
                  </div>
                  <div className="text-[15.9px] leading-[17.6px]">20%</div>
                </div>
                <div className="ml-4 text-center">
                  <div className="text-base leading-[17.6px]">$44.70</div>
                  <div className="text-base leading-[17.6px]">USD</div>
                </div>
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <InfoIcon className="w-4 h-4" />
              <span className="text-sm [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
                What is a Subscription?
              </span>
            </div>
          </CardContent>
        </Card>
      </section>

      <div className="flex flex-col lg:flex-row gap-3 lg:gap-4 mb-6 lg:mb-8">
        <div className="flex-shrink-0">
          <div className="mb-2">
            <span className="text-[13px] tracking-[0.40px] [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
              SELECT QUANTITY
            </span>
          </div>
          <div className="flex items-center bg-[#f1b434] rounded-[50px] border border-white w-full lg:w-[195px] h-[42px] lg:h-[47px]">
            <Button
              variant="ghost"
              size="sm"
              className="text-white text-lg tracking-[2.70px] h-auto p-0 w-12 hover:bg-transparent"
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
            >
              <MinusIcon className="w-2.5 h-[18px] lg:h-[21px]" />
            </Button>
            <div className="flex-1 text-center text-white text-base">
              {quantity}
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-white text-lg tracking-[2.70px] h-auto p-0 w-12 hover:bg-transparent"
              onClick={() => setQuantity(quantity + 1)}
            >
              <PlusIcon className="w-3 h-[18px] lg:h-[21px]" />
            </Button>
          </div>
        </div>

        <Button className="flex-1 bg-[#313131] text-white rounded-[35px] lg:rounded-[41px] h-[42px] lg:h-[47px] text-[14px] lg:text-[15px] tracking-[1.00px]">
          ADD TO CART
        </Button>
      </div>

      <Card className="bg-[#f2f2f2] rounded-2xl lg:rounded-3xl border-0 mb-6 lg:mb-8">
        <CardContent className="p-4 lg:p-5">
          <div className="flex items-center justify-center gap-3 mb-6">
            <img
              className="w-6 h-6"
              alt="Frame"
              src="/figmaAssets/frame-1484578602.svg"
            />
            <h3 className="text-xl text-center [font-family:'Segoe_UI-Semibold',Helvetica] font-normal text-[#313131]">
              Beauty Bundle
            </h3>
            <img
              className="w-6 h-6"
              alt="Frame"
              src="/figmaAssets/frame-1484578601.svg"
            />
          </div>

          <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
            <div className="flex-1 flex items-start gap-1">
              <div className="flex flex-col items-center gap-2.5 flex-1">
                <img
                  className="w-full h-[94.67px]"
                  alt="Image"
                  src="/figmaAssets/image-2.svg"
                />
                <div className="text-lg text-center [font-family:'Segoe_UI-Semibold',Helvetica] font-normal text-[#313131]">
                  UMF 20+
                </div>
                <Select>
                  <SelectTrigger className="w-full rounded-[20px] border-[#cdcdcd] h-auto px-3 py-1">
                    <SelectValue defaultValue="250g" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="250g">250g</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="w-[13px] h-[97px] flex items-center justify-center">
                <span className="text-lg text-center [font-family:'Segoe_UI-Semibold',Helvetica] font-normal text-[#313131]">
                  +
                </span>
              </div>

              <div className="flex flex-col items-center gap-2.5 flex-1">
                <img
                  className="w-full h-[94.67px] object-cover"
                  alt="Image"
                  src="/figmaAssets/image-3.svg"
                />
                <div className="text-lg text-center [font-family:'Segoe_UI-Semibold',Helvetica] font-normal text-[#313131]">
                  UMF 24+
                </div>
                <Select>
                  <SelectTrigger className="w-full rounded-[20px] border-[#cdcdcd] h-auto px-3 py-1">
                    <SelectValue defaultValue="250g" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="250g">250g</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="w-[13px] h-[97px] flex items-center justify-center">
                <span className="text-lg text-center [font-family:'Segoe_UI-Semibold',Helvetica] font-normal text-[#313131]">
                  +
                </span>
              </div>

              <div className="flex flex-col items-start gap-2.5 flex-1">
                <img
                  className="w-full h-[94.67px]"
                  alt="Image"
                  src="/figmaAssets/image-152.svg"
                />
                <div className="text-lg text-center w-full [font-family:'Segoe_UI-Semibold',Helvetica] font-normal text-[#313131]">
                  Wooden Spoon
                </div>
              </div>
            </div>

            <div className="w-full lg:w-[260px] flex flex-col items-center gap-3">
              <div className="flex flex-col lg:flex-row lg:items-baseline gap-1 lg:gap-2">
                <span className="text-sm text-center line-through [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
                  $478.75 USD
                </span>
                <span className="text-lg text-center [font-family:'Segoe_UI-Semibold',Helvetica] font-normal text-[#313131]">
                  $430.88 USD
                </span>
                <Badge
                  variant="secondary"
                  className="bg-transparent text-[#087f1a] text-sm p-0 h-auto"
                >
                  Save 10%
                </Badge>
              </div>

              <Button className="w-full bg-[#313131] text-white rounded-[40px] lg:rounded-[50px] h-auto py-3 lg:py-3.5 text-sm lg:text-base tracking-[1.20px] lg:tracking-[1.50px]">
                ADD BUNDLE TO CART
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <section>
        <div className="flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 mb-4">
          <div className="flex items-center gap-2 lg:gap-4">
            <img
              className="w-8 lg:w-10 h-[31px] lg:h-[39px]"
              alt="Colourclub logo"
              src="/figmaAssets/colourclub-logo.svg"
            />
            <span className="text-sm [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
              Colourclub members earn up to
            </span>
            <Badge
              variant="secondary"
              className="bg-white rounded-[15px] lg:rounded-[18.69px] text-[#f39c12] text-base lg:text-lg px-2 lg:px-2.5 py-1"
            >
              56
            </Badge>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-center gap-1 lg:gap-4">
            <span className="text-sm [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
              reward points when buy this item.
            </span>
            <span className="text-[13.8px] [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131] underline">
              Sign up or log in
            </span>
          </div>
        </div>

        <div className="mb-4 lg:mb-6">
          <div className="mb-2">
            <span className="text-sm tracking-[1.50px] [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
              DELIVERY
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:justify-between gap-2 lg:gap-0">
            <span className="text-sm [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
              FREE DELIVERY ON ORDERS OVER $30
            </span>
            <div className="text-[13.9px] [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
              ESTIMATED DELIVERY DATE:
              <br />
              Jun 9 - Jun 13 to
            </div>
          </div>
        </div>

        <Separator className="border-[#313131] border-t-[0.8px] mb-4" />

        <div className="mb-4 lg:mb-6">
          <div className="mb-2">
            <span className="text-sm tracking-[1.50px] [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
              AFTER PAY
            </span>
          </div>
          <div className="flex flex-col lg:flex-row lg:items-center gap-2">
            <span className="text-sm [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
              or 4 interest-free payments of $13.97 with
            </span>
            <div className="flex items-center gap-2">
              <img
                className="w-[75px] lg:w-[90px] h-[18px] lg:h-[22px]"
                alt="Afterpay logo"
                src="/figmaAssets/button---afterpay-logo---opens-a-dialog---svg.svg"
              />
              <InfoIcon className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        <Separator className="border-[#313131] border-t-[0.8px] mb-8" />

        <div>
          <div className="mb-6">
            <span className="text-sm tracking-[1.50px] [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
              UMF™ SCALE
            </span>
          </div>

          <div className="flex mb-8 lg:mb-12 overflow-x-auto">
            {umfScaleItems.map((item, index) => (
              <div key={index} className="w-[70px] lg:w-[88px] h-6 relative flex-shrink-0">
                <div
                  className="w-full h-6 border-b-[0.8px] border-solid"
                  style={{ borderColor: item.color }}
                >
                  <div
                    className={`absolute -top-0.5 left-1 lg:left-2 text-[11px] lg:text-[13.2px] text-center tracking-[0.8px] lg:tracking-[1.00px] leading-[12px] lg:leading-[14px] [font-family:'Segoe_UI-Regular',Helvetica] font-normal ${
                      item.active ? "text-[#830065]" : "text-[#313131]"
                    }`}
                  >
                    {item.label}
                  </div>
                </div>
                {item.active && (
                  <div
                    className="absolute top-5 left-0 w-full h-[3px]"
                    style={{ backgroundColor: item.color }}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="mb-6">
            <span className="text-sm tracking-[1.50px] [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
              TASTE PROFILE
            </span>
          </div>

          <div className="relative mb-4">
            <img
              className="w-full h-px"
              alt="Input"
              src="/figmaAssets/input.svg"
            />
          </div>

          <div className="flex justify-between">
            <span className="text-[13.9px] [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
              Clean & Intense
            </span>
            <span className="text-[13.3px] [font-family:'Segoe_UI-Regular',Helvetica] font-normal text-[#313131]">
              Bold & Intense
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
