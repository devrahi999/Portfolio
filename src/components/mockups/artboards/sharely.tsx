import { Brand, C, HR, mc, Pill, Qr, R, T } from "../primitives";

type QueueItem = {
  kind: string;
  name: string;
  meta: string;
  pct: number;
  state: string;
  tint: string;
};

const QUEUE: QueueItem[] = [
  {
    kind: "APP",
    name: "TeamOPS.apk",
    meta: "Apps · 48.2 MB",
    pct: 100,
    state: "Done",
    tint: mc.em,
  },
  {
    kind: "4K",
    name: "Vacation_4K.mp4",
    meta: "Video 4K · 1.8 GB",
    pct: 72,
    state: "82 MB/s",
    tint: mc.emBright,
  },
  {
    kind: "IMG",
    name: "Portraits_RAW.zip",
    meta: "Photos · 312 MB",
    pct: 34,
    state: "Queued",
    tint: mc.soft,
  },
  {
    kind: "PDF",
    name: "Design_Deck.pdf",
    meta: "Document · 24 MB",
    pct: 100,
    state: "Done",
    tint: mc.muted,
  },
];

function KindTile({
  x,
  y,
  label,
  fill,
}: {
  x: number;
  y: number;
  label: string;
  fill: string;
}) {
  return (
    <g>
      <R x={x} y={y} w={34} h={34} rx={9} fill={fill} opacity={0.16} />
      <T
        x={x + 17}
        y={y + 21}
        size={8}
        mono
        weight={600}
        fill={fill}
        anchor="middle"
      >
        {label}
      </T>
    </g>
  );
}

function QueueRow({
  item,
  x,
  y,
  w,
}: {
  item: QueueItem;
  x: number;
  y: number;
  w: number;
}) {
  const barW = w - 104;
  return (
    <g>
      <R x={x} y={y} w={w} h={58} rx={11} fill={mc.panel2} />
      <KindTile x={x + 12} y={y + 12} label={item.kind} fill={item.tint} />
      <T x={x + 56} y={y + 23} size={10.5} weight={600} fill={mc.fg}>
        {item.name}
      </T>
      <T x={x + 56} y={y + 37} size={7.6} mono fill={mc.muted}>
        {item.meta.toUpperCase()}
      </T>
      <T
        x={x + w - 14}
        y={y + 23}
        size={8}
        mono
        fill={item.pct === 100 ? mc.em : item.pct > 50 ? mc.emBright : mc.muted}
        anchor="end"
      >
        {item.state.toUpperCase()}
      </T>
      <R x={x + 56} y={y + 43} w={barW} h={4} rx={2} fill={mc.line} />
      <R
        x={x + 56}
        y={y + 43}
        w={Math.max(6, (barW * item.pct) / 100)}
        h={4}
        rx={2}
        fill={item.pct === 100 ? mc.em : mc.emBright}
      />
      <T
        x={x + w - 14}
        y={y + 48}
        size={7.4}
        mono
        fill={mc.muted}
        anchor="end"
      >
        {item.pct}%
      </T>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Cover — transfer queue + web receiver QR                            */
/* ------------------------------------------------------------------ */
export function ShareLyCover() {
  return (
    <g>
      <R x={0} y={0} w={760} h={480} fill={mc.bg} />
      <Brand x={28} y={20} label="ShareLy" size={15} />
      <Pill
        x={536}
        y={20}
        w={196}
        h={26}
        fill={mc.panel}
        label="LOCAL TRANSFER · 100% QUALITY"
        labelFill={mc.em}
        size={7.6}
        mono
      />
      <HR x={0} y={58} w={760} />

      {/* Transfer queue */}
      <R x={28} y={76} w={442} h={376} rx={14} fill={mc.panel} />
      <T x={46} y={102} size={8} mono fill={mc.muted}>
        TRANSFER QUEUE · OFFLINE MODE
      </T>
      <T x={46} y={124} size={15} weight={700} display>
        Sending at full quality
      </T>
      <Pill
        x={350}
        y={94}
        w={102}
        h={22}
        fill={mc.emDeep}
        label="86 MB/s"
        labelFill={mc.emBright}
        size={8}
        mono
      />

      {QUEUE.slice(0, 3).map((item, i) => (
        <QueueRow
          key={item.name}
          item={item}
          x={44}
          y={144 + i * 68}
          w={410}
        />
      ))}

      <R x={44} y={354} w={410} h={76} rx={11} fill={mc.emDeep} />
      <T x={60} y={378} size={8} mono fill={mc.em}>
        ZERO-COMPRESSION ENGINE
      </T>
      <T x={60} y={394} size={10.5} weight={600} fill={mc.fg}>
        Original bytes streamed end-to-end
      </T>
      <T x={60} y={412} size={8} mono fill={mc.muted}>
        WI-FI DIRECT · LOCAL SERVER · CHECKSUM VERIFIED
      </T>
      <C cx={424} cy={392} r={14} fill={mc.em} />
      <path
        d="M418 392l4.5 4.5 8-8"
        fill="none"
        stroke={mc.emInk}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Web receiver card */}
      <R x={488} y={76} w={244} h={212} rx={14} fill={mc.panel} />
      <T x={506} y={102} size={8} mono fill={mc.muted}>
        WEB RECEIVER · NO APP NEEDED
      </T>
      <T x={506} y={123} size={13} weight={700} display>
        Scan or open link
      </T>
      <R x={506} y={138} w={112} h={112} rx={10} fill="#08090B" stroke={mc.line} />
      <Qr x={520} y={152} size={84} fill="#E9EBEE" bg="#08090B" seed={4} />
      <T x={636} y={158} size={8} mono fill={mc.em}>
        RECEIVER CONNECTED
      </T>
      <T x={636} y={176} size={9.5} weight={600} fill={mc.fg}>
        Any phone or laptop
      </T>
      <T x={636} y={191} size={8.2} fill={mc.muted}>
        Opens in the browser
      </T>
      <T x={636} y={205} size={8.2} fill={mc.muted}>
        instantly.
      </T>
      <R x={506} y={262} w={208} h={14} rx={7} fill={mc.panel3} />
      <T x={514} y={272} size={7.6} mono fill={mc.soft}>
        http://sharely.local/r/7f3a
      </T>

      {/* Dual-mode card */}
      <R x={488} y={302} w={244} h={150} rx={14} fill={mc.panel} />
      <T x={506} y={328} size={8} mono fill={mc.muted}>
        DUAL-MODE TRANSPORT
      </T>
      <R x={506} y={342} w={208} h={34} rx={9} fill="#0F231C" stroke={mc.em} strokeWidth={1} />
      <C cx={524} cy={359} r={4} fill={mc.em} />
      <T x={536} y={356} size={9.5} weight={600} fill={mc.fg}>
        Offline · Wi-Fi Direct
      </T>
      <T x={536} y={368} size={7.4} mono fill={mc.em}>
        ACTIVE · NO DATA USED
      </T>
      <R x={506} y={384} w={208} h={34} rx={9} fill={mc.panel2} />
      <C cx={524} cy={401} r={4} fill={mc.dim} />
      <T x={536} y={398} size={9.5} weight={600} fill={mc.soft}>
        Online · Remote link
      </T>
      <T x={536} y={410} size={7.4} mono fill={mc.dim}>
        READY WHEN APART
      </T>
      <T x={506} y={438} size={7.4} mono fill={mc.dim}>
        100% ORIGINAL QUALITY · KOTLIN NATIVE
      </T>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Transfer — detailed active queue                                    */
/* ------------------------------------------------------------------ */
export function ShareLyTransfer() {
  return (
    <g>
      <R x={0} y={0} w={760} h={480} fill={mc.bg} />
      <Brand x={28} y={20} label="ShareLy" size={15} />
      <Pill
        x={614}
        y={20}
        w={118}
        h={26}
        fill={mc.panel}
        label="TRANSFERRING · 3/5"
        labelFill={mc.em}
        size={7.6}
        mono
      />
      <HR x={0} y={58} w={760} />

      {/* Active queue */}
      <R x={28} y={78} w={476} h={374} rx={14} fill={mc.panel} />
      <T x={46} y={104} size={8} mono fill={mc.muted}>
        ACTIVE QUEUE · LOCAL SERVER
      </T>
      <T x={46} y={126} size={15} weight={700} display>
        4 items · original size
      </T>
      <T x={486} y={122} size={8} mono fill={mc.em} anchor="end">
        86 MB/S
      </T>

      {QUEUE.map((item, i) => (
        <QueueRow
          key={item.name}
          item={item}
          x={44}
          y={146 + i * 66}
          w={444}
        />
      ))}

      <T x={46} y={432} size={7.6} mono fill={mc.dim}>
        APPS · 4K VIDEO · RAW PHOTOS · DOCUMENTS — NEVER RE-ENCODED
      </T>

      {/* Speed / mode column */}
      <R x={522} y={78} w={210} h={130} rx={14} fill={mc.panel} />
      <T x={540} y={104} size={8} mono fill={mc.muted}>
        LIVE THROUGHPUT
      </T>
      <T x={540} y={140} size={30} weight={800} display fill={mc.fg}>
        86
      </T>
      <T x={592} y={140} size={11} weight={600} fill={mc.em}>
        MB/s
      </T>
      <R x={540} y={156} w={174} h={4} rx={2} fill={mc.line} />
      <R x={540} y={156} w={132} h={4} rx={2} fill={mc.em} />
      <T x={540} y={180} size={7.6} mono fill={mc.muted}>
        LOCAL WI-FI DIRECT · 5 GHZ
      </T>

      <R x={522} y={222} w={210} h={112} rx={14} fill={mc.panel} />
      <T x={540} y={248} size={8} mono fill={mc.muted}>
        RECEIVER
      </T>
      <R x={540} y={260} w={174} h={36} rx={9} fill="#0F231C" stroke={mc.em} strokeWidth={1} />
      <C cx={558} cy={278} r={4} fill={mc.em} />
      <T x={570} y={275} size={9.5} weight={600} fill={mc.fg}>
        Web Receiver
      </T>
      <T x={570} y={287} size={7.4} mono fill={mc.em}>
        CONNECTED · 0 APPS INSTALLED
      </T>
      <T x={540} y={318} size={8} fill={mc.muted}>
        Browser download page live
      </T>

      <R x={522} y={348} w={210} h={104} rx={14} fill={mc.emDeep} />
      <T x={540} y={374} size={8} mono fill={mc.em}>
        INTEGRITY
      </T>
      <T x={540} y={394} size={11} weight={700} fill={mc.fg}>
        100% original bytes
      </T>
      <T x={540} y={410} size={8} fill={mc.soft}>
        Zero compression. Zero loss.
      </T>
      <T x={540} y={432} size={7.4} mono fill={mc.em}>
        CHECKSUM VERIFIED PER FILE
      </T>
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Receiver — browser page on the receiving device                     */
/* ------------------------------------------------------------------ */
export function ShareLyReceiver() {
  const files = [
    { name: "TeamOPS.apk", meta: "Apps · 48.2 MB", pct: 100 },
    { name: "Vacation_4K.mp4", meta: "Video 4K · 1.8 GB", pct: 72 },
    { name: "Portraits_RAW.zip", meta: "Photos · 312 MB", pct: 34 },
  ];

  return (
    <g>
      <R x={0} y={0} w={760} h={480} fill={mc.bg} />
      <Brand x={28} y={20} label="ShareLy" size={15} />
      <Pill
        x={548}
        y={20}
        w={184}
        h={26}
        fill={mc.panel}
        label="WEB RECEIVER · NO INSTALL"
        labelFill={mc.em}
        size={7.6}
        mono
      />
      <HR x={0} y={58} w={760} />

      {/* Browser chrome */}
      <R x={28} y={76} w={704} h={376} rx={14} fill={mc.panel} />
      <R x={28} y={76} w={704} h={44} rx={14} fill={mc.panel2} />
      <R x={28} y={106} w={704} h={14} fill={mc.panel2} />
      <C cx={52} cy={98} r={4} fill={mc.line} />
      <C cx={66} cy={98} r={4} fill={mc.line} />
      <C cx={80} cy={98} r={4} fill={mc.line} />
      <R x={106} y={86} w={436} h={24} rx={12} fill={mc.bg} stroke={mc.line} />
      <C cx={122} cy={98} r={3.5} fill={mc.em} />
      <T x={134} y={101} size={8.4} mono fill={mc.soft}>
        http://sharely.local:8080/r/7f3a
      </T>
      <Pill
        x={636}
        y={87}
        w={82}
        h={22}
        fill={mc.emDeep}
        label="DIRECT"
        labelFill={mc.em}
        size={7.4}
        mono
      />
      <HR x={28} y={120} w={704} />

      {/* QR panel */}
      <R x={48} y={142} w={176} h={228} rx={12} fill={mc.well} stroke={mc.line} />
      <T x={136} y={166} size={7.6} mono fill={mc.muted} anchor="middle">
        OPEN ON ANOTHER DEVICE
      </T>
      <R x={78} y={180} w={116} h={116} rx={10} fill="#08090B" />
      <Qr x={92} y={194} size={88} fill="#E9EBEE" bg="#08090B" seed={4} />
      <T x={136} y={320} size={8.4} mono fill={mc.em} anchor="middle">
        NO APP NEEDED
      </T>
      <T x={136} y={336} size={9} fill={mc.muted} anchor="middle">
        Scan with any camera
      </T>
      <T x={136} y={352} size={8} mono fill={mc.dim} anchor="middle">
        PHONE · TABLET · LAPTOP
      </T>

      {/* Files panel */}
      <T x={250} y={156} size={8} mono fill={mc.muted}>
        FILES FROM RAHI&apos;S PHONE
      </T>
      <T x={250} y={178} size={15} weight={700} display>
        3 files ready to download
      </T>
      <T x={250} y={196} size={8.6} fill={mc.muted}>
        Original quality preserved. Downloads start instantly in your browser.
      </T>

      {files.map((file, i) => {
        const y = 212 + i * 58;
        return (
          <g key={file.name}>
            <R x={250} y={y} w={462} h={50} rx={10} fill={mc.panel2} />
            <R x={262} y={y + 12} w={26} h={26} rx={7} fill={mc.emDeep} />
            <C cx={275} cy={y + 25} r={5} fill={mc.em} />
            <T x={300} y={y + 21} size={10.5} weight={600} fill={mc.fg}>
              {file.name}
            </T>
            <T x={300} y={y + 35} size={7.6} mono fill={mc.muted}>
              {file.meta.toUpperCase()}
            </T>
            <R x={454} y={y + 30} w={130} h={4} rx={2} fill={mc.line} />
            <R
              x={454}
              y={y + 30}
              w={Math.max(6, (130 * file.pct) / 100)}
              h={4}
              rx={2}
              fill={file.pct === 100 ? mc.em : mc.emBright}
            />
            <Pill
              x={610}
              y={y + 14}
              w={88}
              h={22}
              fill={file.pct === 100 ? mc.em : mc.emDeep}
              label={file.pct === 100 ? "Download" : `${file.pct}% · Sync`}
              labelFill={file.pct === 100 ? mc.emInk : mc.em}
              size={7.8}
              weight={600}
            />
          </g>
        );
      })}

      <HR x={250} y={392} w={462} />
      <T x={250} y={414} size={7.6} mono fill={mc.em}>
        DIRECT LOCAL TRANSFER · ZERO COMPRESSION · CHECKSUM VERIFIED
      </T>
      <T x={250} y={432} size={7.6} mono fill={mc.dim}>
        SENDER USES SHARELY FOR ANDROID · RECEIVER USES ANY BROWSER
      </T>
    </g>
  );
}
