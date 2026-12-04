import { useEffect, useState } from "react";
import { asset } from "./asset";
const imgBank = asset("e844b.svg");
const imgIcon = asset("466a8.svg");
const imgCreditCard = asset("3a898.svg");
const imgRadioButtonChecked = asset("2a072.svg");
const imgCompanyLogo = asset("afcc2.svg");
const imgPaymentMethodIcon = asset("61950.svg");
const imgFluentPaymentWireless16Regular = asset("5ed17.svg");
const imgMastercard = asset("98ff1.svg");

export default function PaymentDemo() {
  const [method, setMethod] = useState("card");
  const [paid, setPaid] = useState(false);
  const [tilted, setTilted] = useState(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setTilted(true); return; }
    const t = setTimeout(() => setTilted(true), 1150);
    return () => clearTimeout(t);
  }, []);
  return (
    <div
      className={`payment-demo${tilted ? " tilted" : ""}`}
      onClick={(e) => {
        const text = (e.target as HTMLElement).textContent;
        if (text === "Pay") setPaid(true);
        if (text === "Bank Account") setMethod("bank");
        if (text === "Credit / Debit Card") setMethod("card");
      }}
    >
      <div
        className="relative h-[444px] w-[545px]"
        data-node-id="I4001:3016;2688:3958"
        data-name="Component 2"
      >
        <div
          className="absolute bg-white inset-[12.48%_18.68%_18.03%_27.37%] overflow-clip rounded-[16px]"
          data-node-id="I4001:3016;2688:3958;2085:1366"
        >
          <div
            className="-translate-y-1/2 absolute bg-[#006b6b] content-stretch flex gap-[10px] h-[40px] items-center justify-center left-[19px] p-[10px] right-[18.05px] rounded-[8px] top-[calc(50%+110.73px)]"
            data-node-id="I4001:3016;2688:3958;2085:1370"
            data-name="Auth Item"
          >
            <div
              className="-translate-x-1/2 -translate-y-1/2 absolute border border-[#055] border-solid h-[38px] left-[calc(50%+0.24px)] pointer-events-none rounded-[7px] top-1/2 w-full"
              data-node-id="I4001:3016;2688:3958;2742:2802"
            >
              <div
                aria-hidden
                className="absolute bg-gradient-to-b from-[#006b6b] from-[17.647%] inset-0 rounded-[7px] to-[#075757] to-[110.29%]"
              />
              <div className="absolute inset-0 rounded-[inherit] shadow-[inset_0px_-2px_4px_0px_rgba(0,26,26,0.25),inset_0px_4px_4px_0px_rgba(255,255,255,0.25)]" />
            </div>
            <p
              className="[word-break:break-word] font-['Manrope:SemiBold'] font-semibold leading-[normal] relative shrink-0 text-[16px] text-white whitespace-nowrap"
              data-node-id="I4001:3016;2688:3958;2085:1371"
            >
              Pay
            </p>
          </div>
          <div
            className="absolute border border-[#d5d5d5] border-solid content-stretch flex gap-[137px] h-[34px] items-center left-[21px] p-[10px] right-[20.05px] rounded-[6px] top-[197px]"
            data-node-id="I4001:3016;2688:3958;2085:1372"
            data-name="Auth Item"
          >
            <div
              className="absolute content-stretch flex gap-[8px] items-center justify-center left-[9.5px] top-[9.5px]"
              data-node-id="I4001:3016;2688:3958;2085:1373"
            >
              <div
                className="relative shrink-0 size-[14px]"
                data-node-id="I4001:3016;2688:3958;2085:1374"
                data-name="Bank"
              >
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBank} />
              </div>
              <p
                className="[word-break:break-word] font-['Manrope:Bold'] font-bold leading-[normal] relative shrink-0 text-[#055] text-[8px] whitespace-nowrap"
                data-node-id="I4001:3016;2688:3958;2085:1383"
              >
                Bank Account
              </p>
            </div>
            <div
              className="absolute left-[225.5px] size-[14px] top-[9.5px]"
              data-node-id="I4001:3016;2688:3958;2085:1384"
              data-name="icon"
            >
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
            </div>
          </div>
          <div
            className="absolute border border-[#008080] border-solid content-stretch flex gap-[139px] h-[34px] items-center left-[21px] p-[10px] right-[20.05px] rounded-[6px] top-[155px]"
            data-node-id="I4001:3016;2688:3958;2085:1385"
            data-name="Auth Item"
          >
            <div
              className="absolute content-stretch flex gap-[8px] items-center justify-center left-[9.5px] top-[9.5px]"
              data-node-id="I4001:3016;2688:3958;2085:1386"
            >
              <div
                className="relative shrink-0 size-[14px]"
                data-node-id="I4001:3016;2688:3958;2085:1387"
                data-name="CreditCard"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgCreditCard}
                />
              </div>
              <p
                className="[word-break:break-word] font-['Manrope:Bold'] font-bold leading-[normal] relative shrink-0 text-[#055] text-[8px] whitespace-nowrap"
                data-node-id="I4001:3016;2688:3958;2085:1393"
              >
                Credit / Debit Card
              </p>
            </div>
            <div
              className="absolute left-[224.5px] size-[16px] top-[8.5px]"
              data-node-id="I4001:3016;2688:3958;2085:1394"
              data-name="radio_button_checked"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                src={imgRadioButtonChecked}
              />
            </div>
          </div>
          <div
            className="absolute border border-[#d5d5d5] border-solid content-stretch flex gap-[82px] h-[83px] items-start left-[21px] px-[10px] py-[16px] right-[20.05px] rounded-[6px] top-[64px]"
            data-node-id="I4001:3016;2688:3958;2085:1395"
            data-name="Auth Item"
          >
            <div
              className="absolute content-stretch flex items-center justify-center left-[7.5px] top-[15.5px]"
              data-node-id="I4001:3016;2688:3958;2085:1396"
            >
              <p
                className="[word-break:break-word] font-['Poppins:Medium'] leading-[normal] not-italic relative shrink-0 text-[#979797] text-[8px] whitespace-nowrap"
                data-node-id="I4001:3016;2688:3958;2085:1397"
              >
                Invoice
              </p>
            </div>
            <div
              className="absolute content-stretch flex items-center justify-center left-[7.5px] top-[48.5px]"
              data-node-id="I4001:3016;2688:3958;2085:1398"
            >
              <p
                className="[word-break:break-word] font-['Poppins:Regular'] leading-[normal] not-italic relative shrink-0 text-[#979797] text-[8px] whitespace-nowrap"
                data-node-id="I4001:3016;2688:3958;2085:1399"
              >
                Mar 29, 2025
              </p>
            </div>
            <div
              className="absolute content-stretch flex items-center justify-center left-[7.5px] top-[26.5px]"
              data-node-id="I4001:3016;2688:3958;2085:1400"
            >
              <p
                className="[word-break:break-word] font-['Poppins:SemiBold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#004040] text-[16px] whitespace-nowrap"
                data-node-id="I4001:3016;2688:3958;2085:1401"
              >
                $1,750,320
              </p>
            </div>
          </div>
          <div
            className="absolute content-stretch flex gap-[8px] items-center left-[30px] top-[24px]"
            data-node-id="I4001:3016;2688:3958;2085:1402"
          >
            <div
              className="h-[24px] relative shrink-0 w-[15px]"
              data-node-id="I4001:3016;2688:3958;2085:1403"
              data-name="Company logo"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                src={imgCompanyLogo}
              />
            </div>
            <div
              className="[word-break:break-word] content-stretch flex flex-col gap-[9px] items-start leading-[0] not-italic relative shrink-0 w-[81px]"
              data-node-id="I4001:3016;2688:3958;2085:1404"
            >
              <div
                className="flex flex-col font-['Poppins:SemiBold'] font-semibold justify-center relative shrink-0 text-[#001a1a] text-[10px] w-full"
                data-node-id="I4001:3016;2688:3958;2085:1405"
              >
                <p className="leading-[7px]">Michael Sim</p>
              </div>
              <div
                className="flex flex-col font-['Poppins:Regular'] justify-center relative shrink-0 text-[#979797] text-[8px] w-full"
                data-node-id="I4001:3016;2688:3958;2085:1406"
              >
                <p className="leading-[0px]">Simmic@gmail.com</p>
              </div>
            </div>
          </div>
        </div>
        <div
          className="absolute flex inset-[0_0_54.51%_68.05%] items-center justify-center"
          data-node-id="I4001:3016;2688:3958;2085:1451"
          style={{ containerType: "size" }}
        >
          <div className="flex-none h-[hypot(-11.7594cqw,91.561cqh)] tilt tilt-a w-[hypot(88.2406cqw,8.43899cqh)]">
            <div
              className="bg-[#5aa] overflow-clip relative rounded-[9px] size-full"
              data-name="Component 1"
            >
              <div
                className="-translate-x-1/2 absolute bg-[#5aa] h-[154px] left-[calc(50%-0.94px)] rounded-tl-[9px] rounded-tr-[9px] top-[0.32px] w-[162.571px]"
                data-node-id="I4001:3016;2688:3958;2481:2502"
              />
              <div
                className="absolute bg-gradient-to-r bottom-[0.07px] from-[#013a3a] from-[32.515%] h-[42px] left-0 overflow-clip right-[-0.38px] to-[#013a3a] to-[67.485%] via-[#038b8b] via-[50.069%]"
                data-node-id="I4001:3016;2688:3958;2085:1452"
              >
                <div
                  className="-translate-y-1/2 absolute content-stretch flex items-center justify-between left-[8px] right-[8px] top-1/2"
                  data-node-id="I4001:3016;2688:3958;2085:1453"
                >
                  <div
                    className="h-[28px] relative shrink-0 w-[40px]"
                    data-node-id="I4001:3016;2688:3958;2085:1454"
                    data-name="Payment method icon"
                  >
                    <img
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src={imgPaymentMethodIcon}
                    />
                  </div>
                  <div
                    className="relative shrink-0 size-[24px]"
                    data-node-id="I4001:3016;2688:3958;2085:1455"
                    data-name="fluent:payment-wireless-16-regular"
                  >
                    <img
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src={imgFluentPaymentWireless16Regular}
                    />
                  </div>
                </div>
              </div>
              <p
                className="[word-break:break-word] absolute font-['Poppins:Medium'] leading-[normal] left-[14px] not-italic text-[10px] text-white top-[16px] whitespace-nowrap"
                data-node-id="I4001:3016;2688:3958;2085:1457"
              >
                Credit Card
              </p>
              <div
                className="[word-break:break-word] absolute contents font-['Poppins:SemiBold'] font-semibold leading-[0] left-[14px] not-italic text-[12px] text-white top-[30px]"
                data-node-id="I4001:3016;2688:3958;2085:1458"
              >
                <div
                  className="-translate-y-1/2 absolute flex flex-col justify-center left-[14px] top-[39px] w-[38.721px]"
                  data-node-id="I4001:3016;2688:3958;2085:1459"
                >
                  <p className="leading-[normal]">{`2345 `}</p>
                </div>
                <div
                  className="-translate-y-1/2 absolute flex flex-col justify-center left-[48.85px] top-[41px] w-[76.151px]"
                  data-node-id="I4001:3016;2688:3958;2085:1460"
                >
                  <p className="leading-[normal] whitespace-pre-wrap">{`****   ****`}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          className="absolute flex inset-[51.55%_64.93%_0_0] items-center justify-center"
          data-node-id="I4001:3016;2688:3958;2085:1408"
          style={{ containerType: "size" }}
        >
          <div className="flex-none h-[hypot(21.0236cqw,84.4517cqh)] tilt tilt-b w-[hypot(78.9764cqw,-15.5483cqh)]">
            <div className="bg-[#5aa] overflow-clip relative rounded-[9px] size-full">
              <div
                className="-translate-x-1/2 absolute bg-[#5aa] h-[154.564px] left-[calc(50%-0.83px)] rounded-tl-[9px] rounded-tr-[9px] top-[-0.16px] w-[162.141px]"
                data-node-id="I4001:3016;2688:3958;2481:2504"
              />
              <div
                className="absolute bottom-[0.07px] h-[42px] left-0 overflow-clip right-[-0.38px]"
                data-node-id="I4001:3016;2688:3958;2085:1409"
                style={{
                  backgroundImage:
                    "linear-gradient(89.99999909372526deg, rgb(1, 58, 58) 32.515%, rgb(3, 139, 139) 50.069%, rgb(1, 58, 58) 67.485%), linear-gradient(90deg, rgb(0, 85, 85) 0%, rgb(0, 85, 85) 100%)",
                }}
              >
                <div
                  className="-translate-y-1/2 absolute content-stretch flex items-center justify-between left-[8px] right-[8px] top-1/2"
                  data-node-id="I4001:3016;2688:3958;2085:1410"
                >
                  <div
                    className="h-[28px] relative rounded-[4px] shrink-0 w-[40px]"
                    data-node-id="I4001:3016;2688:3958;2085:1411"
                    data-name="Payment method icon"
                  >
                    <div
                      className="absolute inset-[20.96%_16.59%_23.21%_17.65%]"
                      data-node-id="I4001:3016;2688:3958;2085:1411;2019:12061"
                      data-name="Mastercard"
                    >
                      <img
                        alt=""
                        className="absolute block inset-0 max-w-none size-full"
                        src={imgMastercard}
                      />
                    </div>
                  </div>
                  <div
                    className="relative shrink-0 size-[24px]"
                    data-node-id="I4001:3016;2688:3958;2085:1412"
                    data-name="fluent:payment-wireless-16-regular"
                  >
                    <img
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src={imgFluentPaymentWireless16Regular}
                    />
                  </div>
                </div>
              </div>
              <p
                className="[word-break:break-word] absolute font-['Poppins:Medium'] leading-[normal] left-[14px] not-italic text-[10px] text-white top-[16px] whitespace-nowrap"
                data-node-id="I4001:3016;2688:3958;2085:1414"
              >
                Debit Card
              </p>
              <div
                className="[word-break:break-word] absolute contents font-['Poppins:SemiBold'] font-semibold leading-[0] left-[14px] not-italic text-[12px] text-white top-[30px]"
                data-node-id="I4001:3016;2688:3958;2085:1415"
              >
                <div
                  className="-translate-y-1/2 absolute flex flex-col justify-center left-[14px] top-[39px] w-[38.721px]"
                  data-node-id="I4001:3016;2688:3958;2085:1416"
                >
                  <p className="leading-[normal]">{`2345 `}</p>
                </div>
                <div
                  className="-translate-y-1/2 absolute flex flex-col justify-center left-[48.85px] top-[41px] w-[76.151px]"
                  data-node-id="I4001:3016;2688:3958;2085:1417"
                >
                  <p className="leading-[normal] whitespace-pre-wrap">{`****   ****`}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="demo-controls">
        <button
          className={method === "card" ? "selected" : ""}
          onClick={() => setMethod("card")}
          aria-label="Pay with credit or debit card"
        >
          <img src={asset("3a898.svg")} alt="" />
          Credit / Debit Card<span className="radio" aria-hidden="true" />
        </button>
        <button
          className={method === "bank" ? "selected" : ""}
          onClick={() => setMethod("bank")}
          aria-label="Pay with bank account"
        >
          <img src={asset("e844b.svg")} alt="" />
          Bank Account<span className="radio" aria-hidden="true" />
        </button>
        <button className="primary" onClick={() => setPaid(!paid)}>
          {paid ? "Payment successful" : "Pay"}
        </button>
      </div>
    </div>
  );
}
