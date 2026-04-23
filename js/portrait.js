/* DailyNote — Portrait & Photos */

function PortraitScreen({ entries }) {
  var useState = React.useState;
  var thisYear = new Date().getFullYear().toString();
  var [viewDaily, setViewDaily] = useState(false);
  var [selectedDay, setSelDay]  = useState(null);

  /* Demo daily photos data */
  var DAILY_PHOTOS_DEMO = [
    { date:"2026-04-15", morning:true, evening:false },
    { date:"2026-04-14", morning:true, evening:true },
    { date:"2026-04-13", morning:true, evening:true },
    { date:"2026-04-12", morning:true, evening:false },
    { date:"2026-04-10", morning:true, evening:true },
  ];

  var todayPhoto = DAILY_PHOTOS_DEMO.find(function(p){ return p.date === todayStr() });

  return React.createElement("div",null,
    React.createElement("h2",{style:{fontFamily:"'Lora',serif",fontSize:26,fontWeight:700,color:T.title,margin:"0 0 6px"}},t("myPortrait")),
    React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.muted,margin:"0 0 24px"}},t("portraitSub")),

    /* ========== SECTION 1 : Photo Annuelle (pilier central) ========== */
    React.createElement(Label,null,"\uD83C\uDF1F "+t("annualPhoto")),
    React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.sub,lineHeight:1.6,marginBottom:14}},
      t("annualPhotoDesc")
    ),

    /* Current year — main card */
    React.createElement(Card,{style:{marginBottom:18,padding:0,overflow:"hidden"}},
      React.createElement("div",{style:{background:"linear-gradient(135deg,"+T.accent+",#3D2DB7)",padding:"28px 22px",textAlign:"center",position:"relative"}},
        /* Stars effect */
        Array.from({length:8}).map(function(_,i){
          return React.createElement("div",{key:i,style:{position:"absolute",left:(i*31+15)%100+"%",top:(i*43+12)%100+"%",width:2,height:2,borderRadius:"50%",background:"white",opacity:0.15}});
        }),
        React.createElement("div",{style:{width:90,height:90,borderRadius:"50%",background:"rgba(255,255,255,0.15)",border:"3px solid rgba(255,255,255,0.35)",margin:"0 auto 14px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:46,position:"relative"}},
          ANNUAL_PHOTOS[0] ? ANNUAL_PHOTOS[0].emoji : "\uD83D\uDC64",
          /* Year badge */
          React.createElement("div",{style:{position:"absolute",bottom:-4,right:-4,background:"white",borderRadius:8,padding:"2px 8px",boxShadow:"0 2px 8px rgba(0,0,0,0.15)"}},
            React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:800,color:T.accent}},thisYear)
          )
        ),
        React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:28,fontWeight:700,color:"#fff",margin:"8px 0 4px"}},thisYear),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:"rgba(255,255,255,0.6)",margin:0}},t("yearCurrent"))
      ),
      React.createElement("div",{style:{padding:"18px 20px"}},
        /* Jan 1 / Dec 31 status */
        React.createElement("div",{style:{display:"flex",gap:10,marginBottom:14}},
          React.createElement("div",{style:{flex:1,background:T.greenSoft,borderRadius:12,padding:"12px 12px",textAlign:"center"}},
            React.createElement("span",{style:{fontSize:20}},"\uD83C\uDF05"),
            React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:600,color:T.green,margin:"6px 0 2px"}},t("jan1")),
            React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:700,color:T.green,margin:0}},t("photoTaken"))
          ),
          React.createElement("div",{style:{flex:1,background:T.surface2,borderRadius:12,padding:"12px 12px",textAlign:"center"}},
            React.createElement("span",{style:{fontSize:20}},"\uD83C\uDF06"),
            React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:600,color:T.muted,margin:"6px 0 2px"}},t("dec31")),
            React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:700,color:T.muted,margin:0}},t("waiting"))
          )
        ),
        React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:13,fontWeight:500,color:T.sub,lineHeight:1.7,textAlign:"center",fontStyle:"italic",margin:0}},
          t("portraitForever")
        )
      )
    ),

    /* Past years gallery */
    React.createElement(Label,null,t("prevYears")),
    ANNUAL_PHOTOS.filter(function(p){return p.year!==thisYear}).map(function(yr){
      return React.createElement("div",{key:yr.year,style:{background:T.surface,borderRadius:16,border:"1px solid "+T.line,padding:"16px 18px",marginBottom:10,display:"flex",gap:14,alignItems:"center"}},
        React.createElement("div",{style:{width:56,height:56,borderRadius:14,background:yr.dec31?"linear-gradient(135deg,"+T.line2+","+T.sub+")":"linear-gradient(135deg,"+T.accent+","+T.accentL+")",display:"flex",alignItems:"center",justifyContent:"center",fontSize:28,flexShrink:0}},yr.emoji),
        React.createElement("div",{style:{flex:1}},
          React.createElement("div",{style:{display:"flex",alignItems:"center",gap:8,marginBottom:4}},
            React.createElement("span",{style:{fontFamily:"'Lora',serif",fontSize:17,fontWeight:700,color:T.body}},yr.year),
            yr.dec31 && React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:600,color:T.green,background:T.greenSoft,padding:"2px 8px",borderRadius:100}},t("yearClosed"))
          ),
          React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.muted,margin:0,lineHeight:1.5}},yr.note)
        )
      );
    }),

    /* Separator */
    React.createElement("div",{style:{height:1,background:T.line,margin:"24px 0"}}),

    /* ========== SECTION 2 : Photos Quotidiennes ========== */
    React.createElement(Label,null,"\uD83D\uDCF8 "+t("dailyPhotos")),
    React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.sub,lineHeight:1.6,marginBottom:16}},
      t("dailyPhotosDesc")
    ),

    /* Today's photo status */
    React.createElement(Card,{style:{marginBottom:16,background:T.accentSoft,border:"1.5px solid "+T.accent+"25"}},
      React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:14}},
        React.createElement("span",{style:{fontSize:22}},"\uD83D\uDCC6"),
        React.createElement("span",{style:{fontFamily:"'Lora',serif",fontSize:16,fontWeight:700,color:T.title}},t("today"))
      ),
      React.createElement("div",{style:{display:"flex",gap:10}},
        /* Morning */
        React.createElement("div",{style:{flex:1,background:"white",borderRadius:14,padding:"16px 12px",textAlign:"center",border:todayPhoto&&todayPhoto.morning?"1.5px solid "+T.green+"40":"1.5px dashed "+T.line2}},
          React.createElement("span",{style:{fontSize:28}},"\uD83C\uDF05"),
          React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:700,color:todayPhoto&&todayPhoto.morning?T.green:T.muted,margin:"8px 0 4px"}},
            todayPhoto&&todayPhoto.morning ? t("taken") : t("morning")
          ),
          React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:500,color:T.muted,margin:0}},
            todayPhoto&&todayPhoto.morning ? t("thisMorning") : ""
          ),
          !(todayPhoto&&todayPhoto.morning) && React.createElement(Btn,{variant:"primary",small:true,full:true,style:{marginTop:10}},"\uD83D\uDCF7 "+t("capture"))
        ),
        /* Evening */
        React.createElement("div",{style:{flex:1,background:"white",borderRadius:14,padding:"16px 12px",textAlign:"center",border:todayPhoto&&todayPhoto.evening?"1.5px solid "+T.green+"40":"1.5px dashed "+T.line2}},
          React.createElement("span",{style:{fontSize:28}},"\uD83C\uDF19"),
          React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:700,color:todayPhoto&&todayPhoto.evening?T.green:T.muted,margin:"8px 0 4px"}},
            todayPhoto&&todayPhoto.evening ? t("taken") : t("evening")
          ),
          React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:500,color:T.muted,margin:0}},
            todayPhoto&&todayPhoto.evening ? t("thisEvening") : t("beforeSleep")
          ),
          !(todayPhoto&&todayPhoto.evening) && React.createElement(Btn,{variant:"outline",small:true,full:true,style:{marginTop:10}},"\uD83D\uDCF7 "+t("capture"))
        )
      )
    ),

    /* Recent daily photos timeline */
    React.createElement(Label,null,t("lastDays")),
    DAILY_PHOTOS_DEMO.filter(function(p){return p.date!==todayStr()}).slice(0,5).map(function(p){
      return React.createElement("div",{key:p.date,style:{background:T.surface,borderRadius:14,border:"1px solid "+T.line,padding:"14px 16px",marginBottom:8,display:"flex",alignItems:"center",justifyContent:"space-between"}},
        React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10}},
          React.createElement("div",{style:{width:42,height:42,borderRadius:12,background:"linear-gradient(135deg,"+T.accentSoft+","+T.blueSoft+")",display:"flex",alignItems:"center",justifyContent:"center"}},
            React.createElement("span",{style:{fontSize:20}},"\uD83E\uDDD4\uD83C\uDFFF")
          ),
          React.createElement("div",null,
            React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:600,color:T.body,margin:"0 0 2px"}},fmtDay(p.date)),
            React.createElement("div",{style:{display:"flex",gap:8}},
              React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:600,color:p.morning?T.green:T.muted}},
                p.morning ? "\uD83C\uDF05 \u2713" : "\uD83C\uDF05 \u2014"
              ),
              React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:600,color:p.evening?T.green:T.muted}},
                p.evening ? "\uD83C\uDF19 \u2713" : "\uD83C\uDF19 \u2014"
              )
            )
          )
        ),
        /* Compare button if both photos exist */
        p.morning && p.evening && React.createElement("button",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:700,color:T.accent,background:T.accentSoft,border:"1px solid "+T.accent+"30",borderRadius:100,padding:"5px 12px",cursor:"pointer"}},t("compare"))
      );
    }),

    /* Info box */
    React.createElement("div",{style:{display:"flex",gap:10,padding:"14px 16px",background:T.surface2,borderRadius:14,marginTop:16}},
      React.createElement("span",{style:{fontSize:18,flexShrink:0}},"\uD83D\uDCA1"),
      React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.sub,lineHeight:1.6,margin:0}},
        t("photoTip")
      )
    )
  );
}
