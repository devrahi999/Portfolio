import { Avatar, AVATAR_FILLS, Brand, C, HR, mc, Pill, R, T } from "../primitives";

const NAV_ITEMS = ["Overview", "Attendance", "Team Chat", "Payroll", "Settings"];

export function TeamOpsCover() {
  return (
    <g>
      <R x={0} y={0} w={760} h={480} fill={mc.bg} />

      {/* Sidebar */}
      <R x={0} y={0} w={170} h={480} fill={mc.well} />
      <Brand x={20} y={20} label="TeamOPS" size={14} />
      {NAV_ITEMS.map((item, i) => {
        const y = 66 + i * 36;
        const active = i === 0;
        return (
          <g key={item}>
            {active ? <R x={12} y={y} w={146} h={32} rx={8} fill={mc.emDeep} /> : null}
            <rect
              x={24}
              y={y + 11}
              width={10}
              height={10}
              rx={2.5}
              fill={active ? mc.em : mc.dim}
            />
            <T
              x={44}
              y={y + 21}
              size={11}
              weight={active ? 600 : 500}
              fill={active ? mc.emBright : mc.muted}
            >
              {item}
            </T>
          </g>
        );
      })}
      <R x={12} y={410} w={146} h={52} rx={10} fill={mc.panel} />
      <Avatar cx={34} cy={436} r={12} fill={mc.emDeep} initials="RR" />
      <T x={54} y={433} size={10} weight={600}>
        Rahi Rahman
      </T>
      <T x={54} y={446} size={7.5} mono fill={mc.muted}>
        ADMIN
      </T>

      {/* Top bar */}
      <R x={171} y={0} w={589} h={52} fill={mc.bg} />
      <HR x={171} y={52} w={589} />
      <T x={194} y={32} size={13.5} weight={600}>
        Overview
      </T>
      <Pill x={560} y={15} w={108} h={24} fill={mc.panel} label="Search" labelFill={mc.dim} size={9.5} rx={12} />
      <Avatar cx={722} cy={27} r={12} fill={mc.emDeep} initials="RR" />

      {/* Greeting */}
      <T x={194} y={86} size={18} weight={700}>
        Good morning, Rahi
      </T>
      <T x={194} y={105} size={9} mono fill={mc.muted}>
        TUE 24 FEB · 142 OF 156 ON SHIFT
      </T>

      {/* Stat cards */}
      {[
        { label: "PRESENT TODAY", value: "142", pill: "+2 vs yesterday", w: 92, em: true },
        { label: "ON LEAVE", value: "08", pill: "2 pending", w: 62, em: false },
        { label: "PAYROLL · FEB", value: "৳ 4.8L", pill: "On track", w: 56, em: true },
      ].map((card, i) => {
        const x = 194 + i * 184;
        return (
          <g key={card.label}>
            <R x={x} y={122} w={172} h={86} rx={10} fill={mc.panel} />
            <T x={x + 14} y={145} size={8} mono fill={mc.muted}>
              {card.label}
            </T>
            <T x={x + 14} y={181} size={24} weight={700} display>
              {card.value}
            </T>
            <Pill
              x={x + 14}
              y={188}
              w={card.w}
              h={15}
              fill={card.em ? mc.emDeep : mc.panel3}
              label={card.pill}
              labelFill={card.em ? mc.em : mc.muted}
              size={8}
            />
          </g>
        );
      })}

      {/* Attendance panel */}
      <R x={194} y={220} w={330} h={236} rx={12} fill={mc.panel} />
      <T x={210} y={247} size={11.5} weight={600}>
        Attendance — Today
      </T>
      <T x={508} y={247} size={8.5} mono fill={mc.em} anchor="end">
        VIEW ALL
      </T>
      <T x={210} y={269} size={7.5} mono fill={mc.dim}>
        EMPLOYEE
      </T>
      <T x={392} y={269} size={7.5} mono fill={mc.dim}>
        IN
      </T>
      <T x={452} y={269} size={7.5} mono fill={mc.dim}>
        STATUS
      </T>
      <HR x={210} y={276} w={298} />
      {[
        { name: "Nusrat Jahan", role: "Floor Staff", time: "09:02", status: "Present", initials: "NJ" },
        { name: "Tanvir Ahmed", role: "Warehouse", time: "08:56", status: "Present", initials: "TA" },
        { name: "Sadia Islam", role: "Floor Staff", time: "09:11", status: "Present", initials: "SI" },
        { name: "Rakib Hasan", role: "Warehouse", time: "—", status: "On leave", initials: "RH" },
        { name: "Mehedi Karim", role: "Support", time: "09:04", status: "Present", initials: "MK" },
      ].map((row, i) => {
        const top = 280 + i * 34;
        const present = row.status === "Present";
        return (
          <g key={row.name}>
            <Avatar cx={222} cy={top + 17} r={9.5} fill={AVATAR_FILLS[i]} initials={row.initials} />
            <T x={240} y={top + 15} size={9.8} weight={600}>
              {row.name}
            </T>
            <T x={240} y={top + 26} size={7.8} fill={mc.dim}>
              {row.role}
            </T>
            <T x={392} y={top + 20} size={9} mono fill={mc.soft}>
              {row.time}
            </T>
            <Pill
              x={452}
              y={top + 8}
              w={54}
              h={18}
              fill={present ? mc.emDeep : mc.panel3}
              label={row.status}
              labelFill={present ? mc.em : mc.muted}
              size={8}
            />
            {i < 4 ? <HR x={210} y={top + 34} w={298} opacity={0.6} /> : null}
          </g>
        );
      })}

      {/* Team chat panel */}
      <R x={536} y={220} w={200} h={236} rx={12} fill={mc.panel} />
      <T x={552} y={247} size={11.5} weight={600}>
        Team Chat
      </T>
      <T x={552} y={260} size={8} mono fill={mc.dim}>
        #floor-operations
      </T>
      <R x={552} y={272} w={138} h={26} rx={9} fill={mc.panel2} />
      <T x={562} y={288} size={9} fill={mc.soft}>
        Stock count done.
      </T>
      <R x={552} y={304} w={152} h={26} rx={9} fill={mc.panel2} />
      <T x={562} y={320} size={9} fill={mc.soft}>
        Shift swap on Friday?
      </T>
      <R x={596} y={336} w={124} h={26} rx={9} fill={mc.em} />
      <T x={606} y={352} size={9} fill={mc.emInk} weight={600}>
        Approved.
      </T>
      <R x={552} y={368} w={96} h={26} rx={9} fill={mc.panel2} />
      <T x={562} y={384} size={9} fill={mc.soft}>
        On it.
      </T>
      <R x={552} y={404} w={144} h={28} rx={14} fill={mc.well} />
      <T x={564} y={421} size={8.5} fill={mc.dim}>
        Message #floor-operations
      </T>
      <C cx={718} cy={418} r={11} fill={mc.em} />
      <path
        d="M713 418h10m-3.5-3.5L723 418l-3.5 3.5"
        fill="none"
        stroke={mc.emInk}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

export function TeamOpsAttendance() {
  const days = [
    { label: "MON", h: 126, value: "7.8h" },
    { label: "TUE", h: 138, value: "8.4h" },
    { label: "WED", h: 118 },
    { label: "THU", h: 146 },
    { label: "FRI", h: 132 },
    { label: "SAT", h: 64 },
    { label: "SUN", h: 12 },
  ];
  return (
    <g>
      <R x={0} y={0} w={760} h={480} fill={mc.bg} />
      <Brand x={28} y={22} label="TeamOPS" size={14} />
      <Pill x={612} y={21} w={120} h={26} fill={mc.panel} label="Today · 24 Feb" labelFill={mc.muted} size={8.5} mono />
      <HR x={0} y={60} w={760} />

      {/* Check-in card */}
      <R x={28} y={80} w={300} h={372} rx={14} fill={mc.panel} />
      <T x={50} y={112} size={12.5} weight={600}>
        Check In
      </T>
      <T x={308} y={112} size={8} mono fill={mc.dim} anchor="end">
        SHIFT 09:00 — 18:00
      </T>
      <circle cx={178} cy={216} r={68} fill="none" stroke="#1B1F25" strokeWidth={12} />
      <circle
        cx={178}
        cy={216}
        r={68}
        fill="none"
        stroke={mc.em}
        strokeWidth={12}
        strokeLinecap="round"
        strokeDasharray="300 427"
        transform="rotate(-90 178 216)"
      />
      <T x={178} y={212} size={30} weight={700} anchor="middle" display>
        09:02
      </T>
      <T x={178} y={236} size={8.5} mono fill={mc.em} anchor="middle">
        CHECKED IN · ON TIME
      </T>
      <R x={78} y={322} w={200} h={42} rx={21} fill={mc.em} />
      <T x={178} y={348} size={12} weight={600} anchor="middle" fill={mc.emInk}>
        Check out
      </T>
      <T x={178} y={392} size={9.5} fill={mc.muted} anchor="middle">
        Auto-marked present
      </T>
      <T x={178} y={410} size={9} fill={mc.dim} anchor="middle">
        Office · Pabna
      </T>

      {/* Weekly chart */}
      <T x={356} y={112} size={12.5} weight={600}>
        This Week
      </T>
      <T x={732} y={112} size={8.5} mono fill={mc.muted} anchor="end">
        42H 15M LOGGED
      </T>
      <HR x={356} y={330} w={376} opacity={0.9} />
      {days.map((day, i) => {
        const x = 364 + i * 52;
        const today = i === 1;
        const rest = i === 6;
        const fill = today ? mc.em : rest ? mc.panel3 : mc.panel2;
        return (
          <g key={day.label}>
            <R x={x} y={330 - day.h} w={30} h={day.h} rx={5} fill={fill} />
            {day.value ? (
              <T x={x + 15} y={330 - day.h - 8} size={8} mono fill={mc.em} anchor="middle">
                {day.value}
              </T>
            ) : null}
            <T
              x={x + 15}
              y={350}
              size={8}
              mono
              fill={today ? mc.soft : mc.muted}
              anchor="middle"
              weight={today ? 600 : 400}
            >
              {day.label}
            </T>
          </g>
        );
      })}
      <R x={356} y={376} w={376} h={76} rx={12} fill={mc.panel} />
      <C cx={374} cy={398} r={4} fill={mc.em} />
      <T x={388} y={402} size={11} weight={600}>
        On-time streak
      </T>
      <T x={716} y={402} size={9} mono fill={mc.muted} anchor="end">
        18 DAYS
      </T>
      <T x={374} y={430} size={9} fill={mc.muted}>
        No late check-ins logged this month.
      </T>
    </g>
  );
}

const CHANNELS = [
  { name: "floor-operations", active: true },
  { name: "payroll", active: false },
  { name: "announcements", active: false },
  { name: "design-team", active: false },
];

type ChatMessage = {
  y: number;
  out?: boolean;
  who?: string;
  initials?: string;
  fill?: string;
  text: string;
  w: number;
  time: string;
};

const MESSAGES: ChatMessage[] = [
  { y: 78, who: "Nusrat Jahan", initials: "N", fill: AVATAR_FILLS[0], text: "Morning team — stock count for aisle 3 is done.", w: 252, time: "09:02" },
  { y: 130, who: "Tanvir Ahmed", initials: "T", fill: AVATAR_FILLS[1], text: "Anyone free to cover the 4 PM shift on Friday?", w: 288, time: "09:06" },
  { y: 186, out: true, text: "I can cover it — adding it to my schedule.", w: 236, time: "09:14" },
  { y: 234, who: "Nusrat Jahan", initials: "N", fill: AVATAR_FILLS[0], text: "Thanks Rahi — swap request approved.", w: 252, time: "09:15" },
  { y: 290, who: "Sadia Islam", initials: "S", fill: AVATAR_FILLS[4], text: "Payroll for February is on track for Friday.", w: 280, time: "09:21" },
  { y: 346, out: true, text: "Perfect, thanks for the update.", w: 190, time: "09:22" },
];

export function TeamOpsChat() {
  return (
    <g>
      <R x={0} y={0} w={760} h={480} fill={mc.bg} />

      {/* Channel column */}
      <R x={0} y={0} w={220} h={480} fill={mc.well} />
      <T x={26} y={38} size={15} weight={800} display>
        Team Chat
      </T>
      <T x={26} y={54} size={7.5} mono fill={mc.dim}>
        6 ONLINE
      </T>
      <HR x={0} y={70} w={220} />
      {CHANNELS.map((channel, i) => {
        const y = 86 + i * 44;
        return (
          <g key={channel.name}>
            {channel.active ? <R x={12} y={y} w={196} h={36} rx={9} fill={mc.emDeep} /> : null}
            <T x={26} y={y + 23} size={12} mono fill={channel.active ? mc.em : mc.dim} weight={500}>
              #
            </T>
            <T
              x={44}
              y={y + 23}
              size={10.5}
              weight={channel.active ? 600 : 500}
              fill={channel.active ? mc.emBright : mc.muted}
            >
              {channel.name}
            </T>
          </g>
        );
      })}
      <R x={12} y={414} w={196} h={44} rx={10} fill={mc.panel} />
      <Avatar cx={34} cy={436} r={11} fill={mc.emDeep} initials="RR" />
      <T x={52} y={432} size={10} weight={600}>
        Rahi Rahman
      </T>
      <T x={52} y={445} size={7.5} mono fill={mc.muted}>
        ADMIN · ONLINE
      </T>

      {/* Conversation */}
      <R x={221} y={0} w={539} h={64} fill={mc.bg} />
      <T x={244} y={29} size={12.5} weight={600}>
        # floor-operations
      </T>
      <T x={244} y={46} size={7.5} mono fill={mc.muted}>
        24 MEMBERS · 6 ONLINE
      </T>
      <HR x={221} y={64} w={539} />
      {MESSAGES.map((msg, i) => {
        if (msg.out) {
          const x = 760 - 24 - msg.w;
          return (
            <g key={i}>
              <T x={x - 10} y={msg.y + 16} size={7.5} mono fill={mc.dim} anchor="end">
                {msg.time}
              </T>
              <R x={x} y={msg.y} w={msg.w} h={32} rx={10} fill={mc.em} />
              <T x={x + 14} y={msg.y + 20} size={10} fill={mc.emInk} weight={600}>
                {msg.text}
              </T>
            </g>
          );
        }
        return (
          <g key={i}>
            <Avatar cx={256} cy={msg.y + 18} r={10} fill={msg.fill} initials={msg.initials} />
            <T x={274} y={msg.y + 6} size={8.5} fill={mc.em} weight={600}>
              {msg.who}
            </T>
            <R x={274} y={msg.y + 12} w={msg.w} h={32} rx={10} fill={mc.panel} />
            <T x={288} y={msg.y + 32} size={10} fill={mc.soft}>
              {msg.text}
            </T>
            <T x={274 + msg.w + 10} y={msg.y + 32} size={7.5} mono fill={mc.dim}>
              {msg.time}
            </T>
          </g>
        );
      })}
      <R x={244} y={414} w={448} h={40} rx={20} fill={mc.panel} />
      <T x={264} y={438} size={9.5} fill={mc.dim}>
        Message #floor-operations
      </T>
      <C cx={712} cy={434} r={16} fill={mc.em} />
      <path
        d="M705 434h13m-4.5-4.5L718 434l-4.5 4.5"
        fill="none"
        stroke={mc.emInk}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}
