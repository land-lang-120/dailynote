/* DailyNote — Shared Components & Icons */

const Ic = {
  home:     React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"m3 9 9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"}),React.createElement("polyline",{points:"9,22 9,12 15,12 15,22"})),
  pen:      React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M17 3a2.85 2.83 0 114 4L7.5 20.5 2 22l1.5-5.5Z"})),
  book:     React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M4 19.5A2.5 2.5 0 016.5 17H20"}),React.createElement("path",{d:"M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z"})),
  dna:      React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M2 15c6.667-6 13.333 0 20-6"}),React.createElement("path",{d:"M9 22c1.798-1.998 2.518-3.995 2.807-5.993"}),React.createElement("path",{d:"M15 2c-1.798 1.998-2.518 3.995-2.807 5.993"}),React.createElement("path",{d:"M2 9c6.667 6 13.333 0 20 6"})),
  tomb:     React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M5 21V9a7 7 0 0114 0v12"}),React.createElement("line",{x1:3,y1:21,x2:21,y2:21}),React.createElement("path",{d:"M12 9v4M10 11h4"})),
  mic:      React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("rect",{x:9,y:2,width:6,height:11,rx:3}),React.createElement("path",{d:"M5 10a7 7 0 0014 0M12 19v3M8 22h8"})),
  sparkle:  React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5z"})),
  bell:     React.createElement("svg",{width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"}),React.createElement("path",{d:"M13.73 21a2 2 0 01-3.46 0"})),
  check:    React.createElement("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.5,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("polyline",{points:"20 6 9 17 4 12"})),
  x:        React.createElement("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("line",{x1:18,y1:6,x2:6,y2:18}),React.createElement("line",{x1:6,y1:6,x2:18,y2:18})),
  lock:     React.createElement("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("rect",{x:3,y:11,width:18,height:11,rx:2}),React.createElement("path",{d:"M7 11V7a5 5 0 0110 0v4"})),
  globe:    React.createElement("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("circle",{cx:12,cy:12,r:10}),React.createElement("line",{x1:2,y1:12,x2:22,y2:12}),React.createElement("path",{d:"M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"})),
  chevR:    React.createElement("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("polyline",{points:"9,18 15,12 9,6"})),
  chevD:    React.createElement("svg",{width:16,height:16,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2.5,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("polyline",{points:"6,9 12,15 18,9"})),
  back:     React.createElement("svg",{width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("polyline",{points:"15,18 9,12 15,6"})),
  camera:   React.createElement("svg",{width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M14.5 4h-5L7 7H4a2 2 0 00-2 2v9a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2h-3l-2.5-3z"}),React.createElement("circle",{cx:12,cy:13,r:3})),
  shield:   React.createElement("svg",{width:16,height:16,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"})),
  star:     React.createElement("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})),
  calendar: React.createElement("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("rect",{x:3,y:4,width:18,height:18,rx:2}),React.createElement("line",{x1:16,y1:2,x2:16,y2:6}),React.createElement("line",{x1:8,y1:2,x2:8,y2:6}),React.createElement("line",{x1:3,y1:10,x2:21,y2:10})),
  crown:    React.createElement("svg",{width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M2 17l3-10 5 6 2-8 2 8 5-6 3 10z"}),React.createElement("path",{d:"M2 17h20v3H2z"})),
  play:     React.createElement("svg",{width:16,height:16,viewBox:"0 0 24 24",fill:"currentColor",stroke:"none"},React.createElement("polygon",{points:"5 3 19 12 5 21 5 3"})),
  pause:    React.createElement("svg",{width:16,height:16,viewBox:"0 0 24 24",fill:"currentColor",stroke:"none"},React.createElement("rect",{x:6,y:4,width:4,height:16}),React.createElement("rect",{x:14,y:4,width:4,height:16})),
  send:     React.createElement("svg",{width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("line",{x1:22,y1:2,x2:11,y2:13}),React.createElement("polygon",{points:"22 2 15 22 11 13 2 9 22 2"})),
  settings: React.createElement("svg",{width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("circle",{cx:12,cy:12,r:3}),React.createElement("path",{d:"M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"})),
  infinity: React.createElement("svg",{width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("path",{d:"M12 12c-2-2.67-4-4-6-4a4 4 0 100 8c2 0 4-1.33 6-4zm0 0c2 2.67 4 4 6 4a4 4 0 000-8c-2 0-4 1.33-6 4z"})),
  portrait: React.createElement("svg",{width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round",strokeLinejoin:"round"},React.createElement("rect",{x:3,y:3,width:18,height:18,rx:2}),React.createElement("circle",{cx:12,cy:10,r:3}),React.createElement("path",{d:"M7 21v-1a5 5 0 0110 0v1"})),
  wave:     React.createElement("svg",{width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round"},React.createElement("path",{d:"M2 12c1-3 3-5 5-5s3 4 5 4 3-6 5-6 3 3 5 7"})),
};

/* Reusable Components */
function Card({ children, style }) {
  return React.createElement("div",{style:{background:T.surface,borderRadius:18,border:"1px solid "+T.line,padding:"20px 18px",boxShadow:"0 2px 8px "+T.shadow,...(style||{})}},children);
}

function Label({ children, right }) {
  return React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}},
    React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:700,color:T.muted,letterSpacing:"0.08em",textTransform:"uppercase"}},children),
    right
  );
}

function Btn({ children, onClick, disabled, variant, icon, full, small, style:extraStyle }) {
  var v = variant || "primary";
  var styles = {
    primary: {bg:T.accent,fg:"#fff",bd:"none"},
    outline: {bg:"transparent",fg:T.accent,bd:"1.5px solid "+T.accentMid},
    ghost:   {bg:T.surface2,fg:T.sub,bd:"none"},
    danger:  {bg:T.warn,fg:"#fff",bd:"none"},
    gold:    {bg:"linear-gradient(135deg,#D4A017,#F0C850)",fg:"#fff",bd:"none"},
    diamond: {bg:"linear-gradient(135deg,#3BA5D9,#60C0E8)",fg:"#fff",bd:"none"},
  };
  var s = styles[v] || styles.primary;
  return React.createElement("button",{onClick:onClick,disabled:disabled,style:{display:"flex",alignItems:"center",justifyContent:"center",gap:7,width:full?"100%":"auto",padding:small?"9px 16px":"13px 22px",borderRadius:13,background:disabled?T.line:s.bg,color:disabled?T.muted:s.fg,border:s.bd||"none",fontFamily:"'Inter',sans-serif",fontSize:small?13:14,fontWeight:600,cursor:disabled?"default":"pointer",transition:"all 0.15s",letterSpacing:"0.01em",...(extraStyle||{})}},children);
}

function Chip({ children, active, color, onClick }) {
  var c = color || T.accent;
  return React.createElement("button",{onClick:onClick,style:{padding:"6px 14px",borderRadius:100,border:"1.5px solid "+(active?c:T.line2),background:active?c+"12":"transparent",color:active?c:T.sub,fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:active?600:500,cursor:"pointer",whiteSpace:"nowrap",transition:"all 0.15s"}},children);
}

function Field({ label, value, onChange, type, ph, multi, opts }) {
  var t = type || "text";
  var inner;
  if (opts) {
    inner = React.createElement("select",{value:value||"\u2014",onChange:function(e){onChange(e.target.value)},style:{width:"100%",padding:"12px 14px",borderRadius:11,border:"1.5px solid "+T.line2,background:T.surface,color:value&&value!=="\u2014"?T.body:T.muted,fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:500,outline:"none",appearance:"none",cursor:"pointer"}},
      opts.map(function(o){return React.createElement("option",{key:o,value:o},o)})
    );
  } else if (multi) {
    inner = React.createElement("textarea",{value:value||"",onChange:function(e){onChange(e.target.value)},placeholder:ph,rows:3,style:{width:"100%",padding:"13px 14px",borderRadius:11,border:"1.5px solid "+T.line2,background:T.surface,color:T.body,fontFamily:"'Lora',serif",fontSize:16,fontWeight:500,lineHeight:1.7,resize:"none",outline:"none",boxSizing:"border-box"}});
  } else {
    inner = React.createElement("input",{type:t,value:value||"",onChange:function(e){onChange(e.target.value)},placeholder:ph,style:{width:"100%",padding:"12px 14px",borderRadius:11,border:"1.5px solid "+T.line2,background:T.surface,color:T.body,fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:500,outline:"none",boxSizing:"border-box"}});
  }
  return React.createElement("div",{style:{marginBottom:16}},
    label && React.createElement("label",{style:{display:"block",fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,color:T.sub,marginBottom:7}},label),
    inner
  );
}

function BottomNav({ view, setView, hasAlert }) {
  var tabs = [
    {id:"journal",   label:t("navJournal"),   icon:Ic.home},
    {id:"portrait",  label:t("navPortrait"),  icon:Ic.portrait},
    {id:"biography", label:t("navHistory"),   icon:Ic.book},
    {id:"dna",       label:t("navDNA"),       icon:Ic.dna},
    {id:"sepulture", label:t("navSepulture"), icon:Ic.tomb},
  ];
  return React.createElement("div",{style:{position:"fixed",bottom:0,left:"50%",transform:"translateX(-50%)",width:"100%",maxWidth:430,background:T.surface,borderTop:"1px solid "+T.line,display:"flex",zIndex:700,paddingBottom:"env(safe-area-inset-bottom,8px)"}},
    tabs.map(function(tab){
      var active = view === tab.id;
      return React.createElement("button",{key:tab.id,onClick:function(){setView(tab.id)},style:{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:4,padding:"10px 4px 8px",background:"none",border:"none",cursor:"pointer",position:"relative",color:active?T.accent:T.sub}},
        tab.id==="journal" && hasAlert && React.createElement("div",{style:{position:"absolute",top:8,right:"calc(50% - 14px)",width:7,height:7,borderRadius:"50%",background:T.warn,zIndex:1}}),
        tab.icon,
        React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:10,fontWeight:active?700:500,color:active?T.accent:T.muted}},tab.label),
        active && React.createElement("div",{style:{position:"absolute",bottom:0,width:20,height:2.5,borderRadius:2,background:T.accent}})
      );
    })
  );
}
