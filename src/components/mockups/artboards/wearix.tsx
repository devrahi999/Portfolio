import { ArrowRight, Brand, Cap, C, HR, mc, Pill, R, Shirt, T, VR } from "../primitives";

const PRODUCTS = [
  { name: "Overshirt — Charcoal", price: "৳ 2,450", glyph: "shirt" as const, badge: "New" },
  { name: "Wool Blend Coat", price: "৳ 4,900", glyph: "shirt" as const },
  { name: "Knit Tee — Sage", price: "৳ 1,250", glyph: "shirt" as const },
  { name: "Canvas Cap", price: "৳ 850", glyph: "cap" as const },
];

export function WearixCover() {
  return (
    <g>
      <R x={0} y={0} w={760} h={480} fill={mc.bg} />

      {/* Storefront header */}
      <Brand x={28} y={20} label="Wearix" size={18} />
      <T x={200} y={33} size={10.5} weight={600}>
        New In
      </T>
      <T x={258} y={33} size={10.5} fill={mc.muted}>
        Men
      </T>
      <T x={298} y={33} size={10.5} fill={mc.muted}>
        Women
      </T>
      <T x={356} y={33} size={10.5} fill={mc.muted}>
        Accessories
      </T>
      <Pill x={540} y={16} w={96} h={24} fill={mc.panel} label="Search" labelFill={mc.dim} size={9.5} rx={12} />
      <Pill x={652} y={15} w={80} h={28} fill={mc.em} label="Cart · 2" labelFill={mc.emInk} size={9.5} weight={600} rx={14} />
      <HR x={0} y={58} w={760} />

      {/* Campaign banner */}
      <R x={28} y={76} w={704} h={136} rx={14} fill={mc.panel} />
      <T x={54} y={124} size={25} weight={800} display>
        Winter Drop 26
      </T>
      <T x={54} y={144} size={10} fill={mc.muted}>
        Layered essentials built for long Dhaka evenings.
      </T>
      <R x={54} y={158} w={100} h={28} rx={14} fill={mc.em} />
      <T x={104} y={176} size={9.5} weight={600} fill={mc.emInk} anchor="middle">
        Shop the drop
      </T>
      <R x={460} y={96} w={52} h={94} rx={9} fill="#193028" />
      <Shirt x={466} y={104} scale={0.84} fill="#2E4A40" />
      <R x={524} y={90} w={50} h={100} rx={9} fill="#1A1D24" />
      <Cap x={529} y={108} scale={0.82} fill="#2B303A" />
      <R x={586} y={98} w={54} h={92} rx={9} fill="#10261F" />
      <Shirt x={592} y={106} scale={0.86} fill="#1E4436" />
      <R x={652} y={92} w={52} h={98} rx={9} fill="#1C1F26" />
      <Shirt x={658} y={100} scale={0.84} fill="#2A2F38" />
      <Pill x={640} y={82} w={62} h={16} fill={mc.em} label="Up to 20% off" labelFill={mc.emInk} size={7.5} weight={600} />

      {/* Product grid header */}
      <T x={28} y={244} size={12.5} weight={600}>
        Featured products
      </T>
      <T x={708} y={244} size={8.5} mono fill={mc.em} anchor="end">
        VIEW ALL
      </T>
      <ArrowRight x={714} y={241} size={10} />

      {/* Product cards */}
      {PRODUCTS.map((product, i) => {
        const x = 28 + i * 178;
        const y = 258;
        return (
          <g key={product.name}>
            <R x={x} y={y} w={164} h={136} rx={10} fill={i === 1 ? "#131A17" : mc.panel} />
            {product.glyph === "shirt" ? (
              <Shirt x={x + 46} y={y + 24} scale={1.55} fill="#262C34" />
            ) : (
              <Cap x={x + 48} y={y + 36} scale={1.5} fill="#262C34" />
            )}
            {product.badge ? (
              <Pill x={x + 10} y={y + 10} w={38} h={18} fill={mc.emDeep} label={product.badge} labelFill={mc.em} size={8} />
            ) : null}
            <T x={x + 2} y={y + 158} size={10.5} weight={500}>
              {product.name}
            </T>
            <T x={x + 2} y={y + 174} size={9} mono fill={mc.muted}>
              {product.price}
            </T>
          </g>
        );
      })}
      <T x={28} y={471} size={8} mono fill={mc.dim}>
        FREE DELIVERY OVER ৳ 2,500
      </T>
      <T x={732} y={471} size={8} mono fill={mc.dim} anchor="end">
        SECURE CHECKOUT · PAYMENT GATEWAY
      </T>
    </g>
  );
}

const PAYMENT_METHODS = [
  {
    title: "Card — Visa / Mastercard",
    sub: "Secure card & mobile banking processing",
    tag: "CARD",
    selected: true,
  },
  {
    title: "bKash",
    sub: "Mobile banking · instant confirmation",
    tag: "bKash",
    selected: false,
  },
  {
    title: "Nagad",
    sub: "Mobile banking · instant confirmation",
    tag: "Nagad",
    selected: false,
  },
];

export function WearixCheckout() {
  return (
    <g>
      <R x={0} y={0} w={760} h={480} fill={mc.bg} />
      <Brand x={28} y={20} label="Wearix" size={16} />
      <T x={420} y={34} size={8.5} mono fill={mc.em}>
        01 BAG
      </T>
      <T x={488} y={34} size={8.5} mono fill={mc.fg} weight={500}>
        02 PAYMENT
      </T>
      <T x={584} y={34} size={8.5} mono fill={mc.dim}>
        03 REVIEW
      </T>
      <HR x={0} y={58} w={760} />

      {/* Payment methods */}
      <R x={28} y={80} w={420} h={372} rx={14} fill={mc.panel} />
      <T x={50} y={114} size={13} weight={600}>
        Payment method
      </T>
      <T x={50} y={131} size={9} fill={mc.muted}>
        Choose how you want to pay.
      </T>
      {PAYMENT_METHODS.map((method, i) => {
        const y = 148 + i * 70;
        return (
          <g key={method.title}>
            <R
              x={48}
              y={y}
              w={380}
              h={58}
              rx={10}
              fill={method.selected ? "#0F231C" : mc.panel2}
              stroke={method.selected ? mc.em : mc.line}
              strokeWidth={method.selected ? 1.4 : 1}
            />
            <C
              cx={70}
              cy={y + 29}
              r={8}
              fill="none"
              stroke={method.selected ? mc.em : mc.dim}
              strokeWidth={1.5}
            />
            {method.selected ? <C cx={70} cy={y + 29} r={3.4} fill={mc.em} /> : null}
            <T x={90} y={y + 24} size={10.5} weight={600}>
              {method.title}
            </T>
            <T x={90} y={y + 40} size={8.5} fill={mc.muted}>
              {method.sub}
            </T>
            <Pill
              x={370}
              y={y + 19}
              w={42}
              h={20}
              fill={method.selected ? mc.emDeep : mc.panel3}
              label={method.tag}
              labelFill={method.selected ? mc.em : mc.muted}
              size={7.5}
              mono
            />
          </g>
        );
      })}
      <T x={50} y={390} size={9} fill={mc.muted}>
        Payments are verified server-side before an order is confirmed.
      </T>
      <T x={50} y={408} size={8.5} mono fill={mc.dim}>
        CALLBACKS ARE IDEMPOTENT · NO DOUBLE CHARGES
      </T>

      {/* Order summary */}
      <R x={468} y={80} w={264} h={372} rx={14} fill={mc.panel} />
      <T x={488} y={114} size={12} weight={600}>
        Order summary
      </T>
      <R x={488} y={132} w={34} h={34} rx={7} fill={mc.panel2} />
      <Shirt x={492} y={136} scale={0.52} fill="#2E353F" />
      <T x={532} y={145} size={9.5} weight={500}>
        Overshirt — Charcoal
      </T>
      <T x={532} y={158} size={7.5} mono fill={mc.dim}>
        QTY 1
      </T>
      <T x={712} y={150} size={9.5} mono fill={mc.soft} anchor="end">
        ৳ 2,450
      </T>
      <R x={488} y={178} w={34} h={34} rx={7} fill={mc.panel2} />
      <Shirt x={492} y={182} scale={0.52} fill="#2E353F" />
      <T x={532} y={191} size={9.5} weight={500}>
        Knit Tee — Sage
      </T>
      <T x={532} y={204} size={7.5} mono fill={mc.dim}>
        QTY 1
      </T>
      <T x={712} y={196} size={9.5} mono fill={mc.soft} anchor="end">
        ৳ 1,250
      </T>
      <HR x={488} y={232} w={224} />
      <T x={488} y={256} size={9.5} fill={mc.muted}>
        Subtotal
      </T>
      <T x={712} y={256} size={9.5} mono fill={mc.soft} anchor="end">
        ৳ 3,700
      </T>
      <T x={488} y={278} size={9.5} fill={mc.muted}>
        Delivery
      </T>
      <T x={712} y={278} size={9.5} mono fill={mc.em} anchor="end">
        FREE
      </T>
      <HR x={488} y={298} w={224} />
      <T x={488} y={328} size={11} weight={600}>
        Total
      </T>
      <T x={712} y={328} size={17} weight={700} display anchor="end">
        ৳ 3,700
      </T>
      <R x={488} y={352} w={224} h={42} rx={21} fill={mc.em} />
      <T x={600} y={378} size={11.5} weight={600} fill={mc.emInk} anchor="middle">
        Pay ৳ 3,700
      </T>
      <T x={600} y={418} size={8} mono fill={mc.dim} anchor="middle">
        SECURED PAYMENT
      </T>
    </g>
  );
}

const ADMIN_NAV = ["Orders", "Products", "Inventory", "Customers", "Payouts"];

const ADMIN_ROWS = [
  { order: "#WR-1042", customer: "Nusrat Jahan", total: "৳ 3,700", pay: "bKash", status: "Paid" },
  { order: "#WR-1041", customer: "Tanvir Ahmed", total: "৳ 4,900", pay: "Card", status: "Paid" },
  { order: "#WR-1040", customer: "Sadia Islam", total: "৳ 1,250", pay: "Nagad", status: "Paid" },
  { order: "#WR-1039", customer: "Rakib Hasan", total: "৳ 2,450", pay: "Card", status: "Processing" },
  { order: "#WR-1038", customer: "Mehedi Karim", total: "৳ 850", pay: "bKash", status: "Paid" },
];

export function WearixAdmin() {
  return (
    <g>
      <R x={0} y={0} w={760} h={480} fill={mc.bg} />
      <Brand x={28} y={20} label="Wearix Admin" size={14} />
      <Pill x={632} y={20} w={100} h={26} fill={mc.panel} label="Store live" labelFill={mc.soft} size={8.5} mono />
      <C cx={647} cy={33} r={3.2} fill={mc.em} />
      <HR x={0} y={58} w={760} />

      {/* Admin nav */}
      <R x={0} y={59} w={150} h={421} fill={mc.well} />
      {ADMIN_NAV.map((item, i) => {
        const y = 80 + i * 38;
        const active = i === 0;
        return (
          <g key={item}>
            {active ? <R x={12} y={y} w={126} h={30} rx={8} fill={mc.emDeep} /> : null}
            <T
              x={26}
              y={y + 20}
              size={10.5}
              weight={active ? 600 : 500}
              fill={active ? mc.emBright : mc.muted}
            >
              {item}
            </T>
            {active ? (
              <T x={128} y={y + 20} size={8.5} mono fill={mc.em} anchor="end">
                12
              </T>
            ) : null}
          </g>
        );
      })}

      {/* Main */}
      <T x={174} y={96} size={17} weight={700}>
        Orders
      </T>
      <T x={174} y={113} size={8} mono fill={mc.muted}>
        TODAY · 12 NEW ORDERS
      </T>
      {[
        { label: "NEW ORDERS", value: "12" },
        { label: "REVENUE TODAY", value: "৳ 18,400" },
        { label: "LOW STOCK", value: "03" },
      ].map((card, i) => {
        const x = 174 + i * 190;
        return (
          <g key={card.label}>
            <R x={x} y={126} w={178} h={62} rx={10} fill={mc.panel} />
            <T x={x + 12} y={146} size={8} mono fill={mc.muted}>
              {card.label}
            </T>
            <T x={x + 12} y={172} size={18} weight={700} display>
              {card.value}
            </T>
          </g>
        );
      })}

      {/* Orders table */}
      <R x={174} y={206} w={558} h={250} rx={12} fill={mc.panel} />
      <T x={190} y={230} size={11.5} weight={600}>
        Recent orders
      </T>
      <T x={716} y={230} size={8.5} mono fill={mc.em} anchor="end">
        EXPORT
      </T>
      <T x={190} y={252} size={7.5} mono fill={mc.dim}>
        ORDER
      </T>
      <T x={272} y={252} size={7.5} mono fill={mc.dim}>
        CUSTOMER
      </T>
      <T x={430} y={252} size={7.5} mono fill={mc.dim}>
        TOTAL
      </T>
      <T x={496} y={252} size={7.5} mono fill={mc.dim}>
        PAYMENT
      </T>
      <T x={606} y={252} size={7.5} mono fill={mc.dim}>
        STATUS
      </T>
      <HR x={190} y={260} w={526} />
      {ADMIN_ROWS.map((row, i) => {
        const y = 268 + i * 36;
        const paid = row.status === "Paid";
        return (
          <g key={row.order}>
            <T x={190} y={y + 20} size={9} mono fill={mc.soft}>
              {row.order}
            </T>
            <T x={272} y={y + 20} size={10} weight={500}>
              {row.customer}
            </T>
            <T x={430} y={y + 20} size={9.5} mono fill={mc.soft}>
              {row.total}
            </T>
            <Pill x={496} y={y + 8} w={54} h={18} fill={mc.panel3} label={row.pay} labelFill={mc.em} size={8} mono />
            <Pill
              x={606}
              y={y + 8}
              w={62}
              h={18}
              fill={paid ? mc.emDeep : mc.panel3}
              label={row.status}
              labelFill={paid ? mc.em : mc.muted}
              size={8}
            />
            {i < ADMIN_ROWS.length - 1 ? <HR x={190} y={y + 36} w={526} opacity={0.55} /> : null}
          </g>
        );
      })}
      <VR x={150} y={59} h={421} opacity={0.5} />
    </g>
  );
}
