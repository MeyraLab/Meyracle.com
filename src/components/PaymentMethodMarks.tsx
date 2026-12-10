type PaymentKey = 'visa' | 'mastercard' | 'applePay' | 'googlePay' | 'wechatPay' | 'alipay'

const paymentMarks: { src: string; key: PaymentKey }[] = [
  { src: '/payments/visa.svg', key: 'visa' },
  { src: '/payments/mastercard.svg', key: 'mastercard' },
  { src: '/payments/apple-pay.svg', key: 'applePay' },
  { src: '/payments/google-pay.svg', key: 'googlePay' },
  { src: '/payments/wechat-pay.svg', key: 'wechatPay' },
  { src: '/payments/alipay.svg', key: 'alipay' },
]

type PaymentMethodMarksProps = {
  /** Accessible name for the list, e.g. 支持的付款方式 */
  label: string
  /** Localized name of each payment method, used as the badge alt text */
  names: Record<PaymentKey, string>
  className?: string
}

// Same badge row as the Inkpai product pricing page (inkpai.meyracle.com/pricing).
export function PaymentMethodMarks({ label, names, className = '' }: PaymentMethodMarksProps) {
  return (
    <div className={`@container/pay w-full ${className}`.trim()}>
      <ul
        aria-label={label}
        className="grid grid-cols-3 justify-items-start gap-1.5 @min-[280px]/pay:flex @min-[280px]/pay:flex-nowrap @min-[280px]/pay:items-center @min-[280px]/pay:justify-start"
      >
        {paymentMarks.map((mark) => (
          <li key={mark.src} className="flex">
            <img
              src={mark.src}
              alt={names[mark.key]}
              width={48}
              height={32}
              decoding="async"
              draggable={false}
              className="h-[27px] w-10 rounded-[3px] bg-white ring-1 ring-black/10 @min-[340px]/pay:h-8 @min-[340px]/pay:w-12"
            />
          </li>
        ))}
      </ul>
    </div>
  )
}
