import { Avatar, AVATAR_FILLS, Brand, C, HR, mc, Pill, R, T } from "../primitives";

const NEARBY = [
  { name: "Nusrat Jahan", meta: "120 m · 2 blocks", initials: "NJ", active: true },
  { name: "Tanvir Ahmed", meta: "240 m · 4 blocks", initials: "TA", active: false },
  { name: "Sadia Islam", meta: "410 m · 6 blocks", initials: "SI", active: false },
  { name: "Rakib Hasan", meta: "520 m · 9 blocks", initials: "RH", active: false },
];

export function NearWavesCover() {
  return (
    <g>
      <R x={0} y={0} w={760} h={480} fill={mc.bg} />
      <Brand x={28} y={20} label="NearWaves" size={15} />
      <Pill x={596} y={20} w={136} h={26} fill={mc.panel} label="Sharing location · ON" labelFill={mc.em} size={8} mono />
      <HR x={0} y={58} w={760} />

      {/* Radar panel */}
      <R x={28} y={76} w={460} h={376} rx={14} fill={mc.panel} />
      <T x={46} y={102} size={8} mono fill={mc.muted}>
        NEARBY · 2 KM RADIUS
      </T>
      <T x={46} y={124} size={15} weight={700} display>
        4 people nearby
      </T>
      <C cx={258} cy={276} r={128} fill="none" stroke={mc.line} strokeWidth={1} />
      <C cx={258} cy={276} r={94} fill="none" stroke={mc.line} strokeWidth={1} />
      <C cx={258} cy={276} r={94} fill="none" stroke={mc.em} strokeWidth={1} opacity={0.35} dash="3 5" />
      <C cx={258} cy={276} r={58} fill="none" stroke={mc.line} strokeWidth={1} />
      <C cx={258} cy={276} r={26} fill="none" stroke={mc.line} strokeWidth={1} />
      <rect x={130} y={276} width={256} height={1} fill={mc.line} opacity={0.55} />
      <rect x={258} y={148} width={1} height={256} fill={mc.line} opacity={0.55} />
      <C cx={258} cy={276} r={22} fill={mc.em} opacity={0.14} />
      <C cx={258} cy={276} r={9} fill={mc.em} />
      <C cx={258} cy={276} r={14} fill="none" stroke={mc.em} strokeWidth={1} opacity={0.6} />

      {/* Nearby people */}
      <C cx={330} cy={214} r={15} fill="none" stroke={mc.em} strokeWidth={1} opacity={0.55} />
      <Avatar cx={330} cy={214} r={10} fill={AVATAR_FILLS[0]} initials="N" />
      <Pill x={286} y={234} w={96} h={18} fill={mc.panel2} label="Nusrat · 120 m" labelFill={mc.soft} size={8} />
      <C cx={186} cy={236} r={12} fill="none" stroke={mc.em} strokeWidth={1} opacity={0.35} />
      <Avatar cx={186} cy={236} r={8} fill={AVATAR_FILLS[1]} initials="T" />
      <Pill x={132} y={252} w={94} h={18} fill={mc.panel2} label="Tanvir · 240 m" labelFill={mc.soft} size={8} />
      <Avatar cx={348} cy={338} r={8} fill={AVATAR_FILLS[4]} initials="S" />
      <Pill x={298} y={354} w={88} h={18} fill={mc.panel2} label="Sadia · 410 m" labelFill={mc.soft} size={8} />
      <Avatar cx={176} cy={332} r={8} fill={AVATAR_FILLS[3]} initials="R" />
      <Pill x={124} y={348} w={92} h={18} fill={mc.panel2} label="Rakib · 520 m" labelFill={mc.soft} size={8} />
      <T x={46} y={436} size={7.5} mono fill={mc.dim}>
        PRESENCE SESSIONS EXPIRE AUTOMATICALLY
      </T>

      {/* Chat preview */}
      <R x={504} y={76} w={228} h={178} rx={14} fill={mc.panel} />
      <Avatar cx={526} cy={101} r={11} fill={AVATAR_FILLS[0]} initials="N" />
      <T x={544} y={99} size={10} weight={600}>
        Nusrat Jahan
      </T>
      <T x={544} y={112} size={7} mono fill={mc.em}>
        120 M AWAY · ONLINE
      </T>
      <HR x={520} y={126} w={196} />
      <R x={520} y={138} w={142} h={26} rx={9} fill={mc.panel2} />
      <T x={530} y={154} size={9} fill={mc.soft}>
        Hey, are you nearby?
      </T>
      <R x={592} y={170} w={124} h={26} rx={9} fill={mc.em} />
      <T x={602} y={186} size={9} fill={mc.emInk} weight={600}>
        Two blocks away.
      </T>
      <R x={520} y={202} w={158} h={26} rx={9} fill={mc.panel2} />
      <T x={530} y={218} size={9} fill={mc.soft}>
        Meet at the corner cafe?
      </T>

      {/* Push engine panel */}
      <R x={504} y={270} w={228} h={182} rx={14} fill={mc.panel} />
      <T x={524} y={298} size={11} weight={600}>
        Push engine
      </T>
      <T x={524} y={312} size={7} mono fill={mc.dim}>
        SERVERLESS · NODE.JS + FCM
      </T>
      {[
        { title: "New message", sub: "Delivered via FCM push", on: true },
        { title: "Proximity event", sub: "Session entered your radius", on: true },
        { title: "Session expired", sub: "Nearby list updated", on: false },
      ].map((row, i) => {
        const y = 330 + i * 34;
        return (
          <g key={row.title}>
            <C cx={532} cy={y} r={3.5} fill={row.on ? mc.em : mc.dim} />
            <T x={544} y={y + 3.5} size={9} fill={mc.fg} weight={500}>
              {row.title}
            </T>
            <T x={544} y={y + 15} size={7.5} fill={mc.muted}>
              {row.sub}
            </T>
            {i < 2 ? <HR x={524} y={y + 22} w={188} opacity={0.5} /> : null}
          </g>
        );
      })}
      <T x={524} y={440} size={7} mono fill={mc.dim}>
        SCALES TO ZERO WHEN IDLE
      </T>
    </g>
  );
}

export function NearWavesNearby() {
  return (
    <g>
      <R x={0} y={0} w={760} h={480} fill={mc.bg} />
      <Brand x={28} y={20} label="NearWaves" size={15} />
      <Pill x={628} y={20} w={104} h={26} fill={mc.panel} label="Sharing · ON" labelFill={mc.em} size={8} mono />
      <HR x={0} y={58} w={760} />

      {/* Nearby list */}
      <R x={28} y={78} w={380} h={374} rx={14} fill={mc.panel} />
      <T x={48} y={112} size={13} weight={600}>
        Nearby now
      </T>
      <T x={48} y={128} size={8} mono fill={mc.muted}>
        OPT-IN · 2 KM RADIUS
      </T>
      {NEARBY.map((person, i) => {
        const y = 146 + i * 66;
        return (
          <g key={person.name}>
            {person.active ? (
              <R x={44} y={y} w={348} h={54} rx={10} fill="#0F231C" stroke={mc.em} strokeWidth={1} />
            ) : (
              <R x={44} y={y} w={348} h={54} rx={10} fill={mc.panel2} />
            )}
            <Avatar cx={72} cy={y + 27} r={15} fill={AVATAR_FILLS[i]} initials={person.initials} />
            <T x={98} y={y + 23} size={10.5} weight={600}>
              {person.name}
            </T>
            <T x={98} y={y + 38} size={8} mono fill={mc.muted}>
              {person.meta.toUpperCase()}
            </T>
            <Pill
              x={322}
              y={y + 16}
              w={58}
              h={22}
              fill={person.active ? mc.em : mc.emDeep}
              label="Message"
              labelFill={person.active ? mc.emInk : mc.em}
              size={8}
            />
          </g>
        );
      })}
      <T x={48} y={434} size={7.5} mono fill={mc.dim}>
        LOCATION SHARING PAUSES WHEN YOU CLOSE THE APP
      </T>

      {/* Mini radar */}
      <R x={424} y={78} w={308} h={374} rx={14} fill={mc.panel} />
      <T x={444} y={106} size={8} mono fill={mc.muted}>
        LIVE RADAR
      </T>
      <Pill x={672} y={94} w={40} h={16} fill={mc.panel3} label="2 KM" labelFill={mc.em} size={7.5} mono />
      <C cx={578} cy={262} r={108} fill="none" stroke={mc.line} strokeWidth={1} />
      <C cx={578} cy={262} r={78} fill="none" stroke={mc.line} strokeWidth={1} />
      <C cx={578} cy={262} r={78} fill="none" stroke={mc.em} strokeWidth={1} opacity={0.3} dash="3 5" />
      <C cx={578} cy={262} r={46} fill="none" stroke={mc.line} strokeWidth={1} />
      <rect x={470} y={262} width={216} height={1} fill={mc.line} opacity={0.5} />
      <rect x={578} y={154} width={1} height={216} fill={mc.line} opacity={0.5} />
      <C cx={578} cy={262} r={18} fill={mc.em} opacity={0.15} />
      <C cx={578} cy={262} r={8} fill={mc.em} />
      <C cx={620} cy={224} r={8} fill="none" stroke={mc.em} strokeWidth={1} opacity={0.5} />
      <C cx={620} cy={224} r={5} fill={mc.emBright} />
      <C cx={530} cy={302} r={5} fill={mc.soft} />
      <C cx={612} cy={320} r={5} fill={mc.muted} />
      <C cx={540} cy={216} r={4} fill={mc.muted} />
      <T x={578} y={424} size={9} fill={mc.muted} anchor="middle">
        4 active sessions
      </T>
    </g>
  );
}

const CHAT = [
  { y: 154, text: "Hey, are you nearby?", w: 186, out: false, time: "09:40" },
  { y: 202, text: "I'm at the corner cafe on the main road.", w: 268, out: false, time: "09:41" },
  { y: 250, text: "Yes — two blocks away. Be there in five.", w: 270, out: true, time: "09:41" },
  { y: 298, text: "Ordering you a coffee.", w: 196, out: false, time: "09:42" },
  { y: 346, text: "Perfect. See you soon.", w: 194, out: true, time: "09:42" },
];

export function NearWavesChat() {
  return (
    <g>
      <R x={0} y={0} w={760} h={480} fill={mc.bg} />

      {/* Chat header */}
      <Avatar cx={46} cy={38} r={16} fill={AVATAR_FILLS[0]} initials="NJ" />
      <T x={74} y={35} size={13} weight={600}>
        Nusrat Jahan
      </T>
      <T x={74} y={51} size={8} mono fill={mc.em}>
        120 M AWAY · ONLINE
      </T>
      <Pill x={592} y={25} w={140} h={26} fill={mc.panel} label="View on radar" labelFill={mc.soft} size={8.5} mono />
      <HR x={0} y={76} w={760} />

      {/* Proximity banner */}
      <R x={28} y={92} w={704} h={42} rx={12} fill={mc.emDeep} />
      <C cx={50} cy={113} r={4} fill={mc.em} />
      <T x={64} y={117} size={9.8} fill={mc.emBright} weight={500}>
        You and Nusrat are within 150 m — this conversation can start.
      </T>

      {/* Messages */}
      {CHAT.map((msg, i) => {
        if (msg.out) {
          const x = 760 - 28 - msg.w;
          return (
            <g key={i}>
              <T x={x - 10} y={msg.y + 21} size={7.5} mono fill={mc.dim} anchor="end">
                {msg.time}
              </T>
              <R x={x} y={msg.y} w={msg.w} h={34} rx={12} fill={mc.em} />
              <T x={x + 16} y={msg.y + 22} size={10} fill={mc.emInk} weight={600}>
                {msg.text}
              </T>
            </g>
          );
        }
        return (
          <g key={i}>
            <R x={68} y={msg.y} w={msg.w} h={34} rx={12} fill={mc.panel} />
            <T x={84} y={msg.y + 22} size={10} fill={mc.soft}>
              {msg.text}
            </T>
            <T x={68 + msg.w + 10} y={msg.y + 21} size={7.5} mono fill={mc.dim}>
              {msg.time}
            </T>
          </g>
        );
      })}

      {/* Composer */}
      <R x={28} y={408} w={704} h={48} rx={24} fill={mc.panel} />
      <T x={54} y={437} size={10} fill={mc.dim}>
        Message Nusrat...
      </T>
      <C cx={654} cy={432} r={16} fill={mc.panel2} />
      <path d="M648 432h12M654 426v12" stroke={mc.muted} strokeWidth={1.6} strokeLinecap="round" />
      <C cx={700} cy={432} r={18} fill={mc.em} />
      <path
        d="M693 432h13m-4.5-4.5L706 432l-4.5 4.5"
        fill="none"
        stroke={mc.emInk}
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}
