/* DailyNote — S\u00e9pulture & Cimeti\u00e8re Virtuel */

/* Gradient per category level — the color IS the metal */
var LEVEL_GRADIENTS = {
  commun:     "linear-gradient(160deg,#5C4A1E 0%,#8B6914 40%,#D4A017 100%)",
  rare:       "linear-gradient(160deg,#3A3F47 0%,#5C6470 40%,#7B8794 100%)",
  legendaire: "linear-gradient(160deg,#1A4B6E 0%,#2980B9 40%,#3BA5D9 100%)",
  eternel:    "linear-gradient(160deg,#2D1B69 0%,#5B3CB5 40%,#8B7EF0 100%)",
};
var LEVEL_GLOW = {
  commun:     "rgba(212,160,23,0.25)",
  rare:       "rgba(123,135,148,0.25)",
  legendaire: "rgba(59,165,217,0.25)",
  eternel:    "rgba(108,92,231,0.3)",
};

function SepultureScreen({ entries }) {
  var useState = React.useState;
  var [isPublic, setPub]    = useState(false);
  var [votes, setVotes]     = useState(1247);
  var [voted, setVoted]     = useState(false);
  var [legacyLevel, setLL]  = useState(null);
  var [showCemetery, setCem]= useState(false);

  if (showCemetery) return React.createElement(CemeteryScreen,{onBack:function(){setCem(false)}});

  /* Monument gradient changes with selected level */
  var currentGrad = legacyLevel ? LEVEL_GRADIENTS[legacyLevel] : "linear-gradient(160deg,#1A1A2E 0%,#16213E 40%,#0F3460 100%)";
  var currentGlow = legacyLevel ? LEVEL_GLOW[legacyLevel] : "transparent";
  var currentLvl  = legacyLevel ? LEGACY_LEVELS.find(function(l){return l.id===legacyLevel}) : null;

  /* Translated level labels */
  var tLevel = function(id){ return t(id); };
  var tDur = function(id){
    var map = {commun:"dur30",rare:"dur50",legendaire:"dur100",eternel:"durForever"};
    return t(map[id]||id);
  };
  var tDesc = function(id){
    var map = {commun:"descCommun",rare:"descRare",legendaire:"descLegendaire",eternel:"descEternel"};
    return t(map[id]||id);
  };

  return React.createElement("div",null,
    React.createElement("h2",{style:{fontFamily:"'Lora',serif",fontSize:26,fontWeight:700,color:T.title,margin:"0 0 6px"}},t("mySepulture")),
    React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.muted,margin:"0 0 6px"}},t("sepSub")),
    React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:13,fontWeight:500,color:T.sub,fontStyle:"italic",margin:"0 0 22px"}},t("slogan2")),

    /* Visibility toggle */
    React.createElement(Card,{style:{marginBottom:16}},
      React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"}},
        React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10}},
          React.createElement("span",{style:{color:isPublic?T.accent:T.muted}},isPublic?Ic.globe:Ic.lock),
          React.createElement("div",null,
            React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:600,color:T.body,margin:"0 0 2px"}},isPublic?t("publicProfile"):t("privateProfile")),
            React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.muted,margin:0}},isPublic?t("visibleCemetery"):t("onlyYou"))
          )
        ),
        React.createElement("div",{onClick:function(){setPub(function(p){return !p})},style:{width:50,height:28,borderRadius:100,background:isPublic?T.accent:T.line2,cursor:"pointer",position:"relative",transition:"background 0.2s"}},
          React.createElement("div",{style:{width:22,height:22,borderRadius:"50%",background:"white",position:"absolute",top:3,left:isPublic?25:3,transition:"left 0.2s",boxShadow:"0 1px 4px rgba(0,0,0,0.2)"}})
        )
      )
    ),

    /* Monument preview — color = category level */
    React.createElement(Card,{style:{overflow:"hidden",marginBottom:18,padding:0,border:legacyLevel?"1.5px solid "+currentGlow:"none",transition:"border 0.3s"}},
      React.createElement("div",{style:{height:180,background:currentGrad,display:"flex",alignItems:"center",justifyContent:"center",position:"relative",transition:"background 0.4s"}},
        Array.from({length:25}).map(function(_,i){
          return React.createElement("div",{key:i,style:{position:"absolute",left:(i*37+11)%100+"%",top:(i*53+7)%100+"%",width:i%4===0?2:1,height:i%4===0?2:1,borderRadius:"50%",background:"white",opacity:0.05+((i*17)%10)/25}});
        }),
        React.createElement("div",{style:{textAlign:"center",position:"relative"}},
          React.createElement("div",{style:{width:80,height:80,borderRadius:"50%",border:"3px solid rgba(255,255,255,0.3)",background:"rgba(255,255,255,0.1)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:40,margin:"0 auto 12px"}},"\uD83E\uDDD4\uD83C\uDFFF"),
          React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:24,fontWeight:700,color:"white",margin:"0 0 4px"}},"Lando"),
          React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:"rgba(255,255,255,0.5)",margin:0,letterSpacing:"0.12em"}},"1994 \u2014 \u221E"),
          currentLvl && React.createElement("div",{style:{display:"inline-flex",alignItems:"center",gap:4,marginTop:8,padding:"3px 10px",borderRadius:100,background:"rgba(255,255,255,0.15)",backdropFilter:"blur(4px)"}},
            React.createElement("span",{style:{fontSize:12}},currentLvl.icon),
            React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:600,color:"rgba(255,255,255,0.8)"}},tLevel(legacyLevel)+" \u00b7 "+tDur(legacyLevel))
          )
        )
      ),

      React.createElement("div",{style:{padding:"22px 20px"}},
        React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:16,fontWeight:500,color:T.sub,lineHeight:1.85,margin:"0 0 18px",fontStyle:"italic",textAlign:"center"}},
          "\u201CIl choisit de vivre avec intention, de penser avec profondeur, et de ne jamais passer dans ce monde sans y laisser une trace.\u201D"
        ),
        React.createElement("div",{style:{height:1,background:T.line,margin:"16px 0"}}),

        /* Stats grid */
        React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:18}},
          [{v:entries.length,l:t("entries")},{v:"5",l:t("years")},{v:votes.toLocaleString(),l:t("votes")},{v:"2 847",l:t("readers")}].map(function(s){
            return React.createElement("div",{key:s.l,style:{background:T.surface2,borderRadius:12,padding:"12px 14px",textAlign:"center"}},
              React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:22,fontWeight:700,color:T.title,margin:"0 0 2px"}},s.v),
              React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:600,color:T.muted,margin:0}},s.l)
            );
          })
        ),

        /* Vote */
        React.createElement("div",{style:{background:T.accentSoft,borderRadius:14,padding:"16px 15px"}},
          React.createElement(Label,null,t("popularVote")),
          React.createElement("div",{style:{marginBottom:12}},
            React.createElement("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:7}},
              React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,color:T.sub}},votes.toLocaleString()),
              React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:700,color:T.accent}},t("legendGoal"))
            ),
            React.createElement("div",{style:{height:7,background:T.accentMid,borderRadius:4,overflow:"hidden"}},
              React.createElement("div",{style:{width:Math.min(100,votes/10000*100)+"%",height:"100%",background:T.accent,borderRadius:4}})
            )
          ),
          React.createElement(Btn,{variant:voted?"ghost":"primary",onClick:function(){if(!voted){setVoted(true);setVotes(function(v){return v+1})}},full:true,small:true},
            voted ? t("voteRecorded") : t("voteForLife")
          )
        )
      )
    ),

    /* Choose your category = choose your color & duration */
    React.createElement(Label,null,t("chooseCategory")),
    React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.sub,lineHeight:1.6,marginBottom:14}},
      t("chooseCatDesc")
    ),
    LEGACY_LEVELS.map(function(lvl){
      var active = legacyLevel === lvl.id;
      var grad = LEVEL_GRADIENTS[lvl.id];
      return React.createElement("div",{key:lvl.id,onClick:function(){setLL(active?null:lvl.id)},style:{background:active?lvl.bg:T.surface,border:"1.5px solid "+(active?lvl.color+"40":T.line),borderRadius:16,padding:"0",marginBottom:10,cursor:"pointer",transition:"all 0.2s",overflow:"hidden"}},
        /* Color bar on left = metal color preview */
        React.createElement("div",{style:{display:"flex"}},
          React.createElement("div",{style:{width:6,background:grad,flexShrink:0,borderRadius:"16px 0 0 16px"}}),
          React.createElement("div",{style:{flex:1,padding:"16px 16px"}},
            React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6}},
              React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10}},
                React.createElement("span",{style:{fontSize:22}},lvl.icon),
                React.createElement("div",null,
                  React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:15,fontWeight:700,color:active?lvl.color:T.body,margin:"0 0 2px"}},tLevel(lvl.id)),
                  React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.muted,margin:0}},tDur(lvl.id))
                )
              ),
              React.createElement("span",{style:{fontFamily:"'Lora',serif",fontSize:18,fontWeight:700,color:active?lvl.color:T.muted}},fmt$(lvl.price)+" $")
            ),
            React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.sub,lineHeight:1.5,margin:0}},tDesc(lvl.id))
          )
        )
      );
    }),

    /* 2-year inactivity notice */
    React.createElement("div",{style:{display:"flex",gap:10,padding:"14px 16px",background:T.surface2,borderRadius:14,marginTop:16,marginBottom:20}},
      React.createElement("span",{style:{fontSize:18,flexShrink:0}},"\uD83D\uDD52"),
      React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.sub,lineHeight:1.6,margin:0}},
        t("inactivity")
      )
    ),

    /* Visit cemetery */
    React.createElement(Btn,{variant:"outline",onClick:function(){setCem(true)},full:true,style:{marginBottom:10}},"\uD83C\uDFDB\uFE0F  "+t("visitCemetery")),

    legacyLevel && React.createElement(Btn,{variant:legacyLevel==="eternel"?"diamond":"gold",full:true},
      t("choose")+": "+tLevel(legacyLevel)+" \u2014 "+fmt$(currentLvl.price)+" $"
    )
  );
}

/* Cemetery Screen — by category, NO "Tous" tab */
function CemeteryScreen({ onBack }) {
  var useState = React.useState;
  var [activeTab, setTab] = useState("commun");

  var filtered = CEMETERY_PROFILES.filter(function(p){ return p.level === activeTab; });
  var activeLvl = LEGACY_LEVELS.find(function(l){ return l.id === activeTab; });

  var tLevel = function(id){ return t(id); };
  var tDur = function(id){
    var map = {commun:"dur30",rare:"dur50",legendaire:"dur100",eternel:"durForever"};
    return t(map[id]||id);
  };
  var tDesc = function(id){
    var map = {commun:"descCommun",rare:"descRare",legendaire:"descLegendaire",eternel:"descEternel"};
    return t(map[id]||id);
  };

  return React.createElement("div",null,
    /* Header */
    React.createElement("div",{style:{display:"flex",alignItems:"center",gap:12,marginBottom:22}},
      React.createElement("button",{onClick:onBack,style:{width:36,height:36,borderRadius:10,background:T.surface2,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:T.body}},Ic.back),
      React.createElement("div",null,
        React.createElement("h2",{style:{fontFamily:"'Lora',serif",fontSize:22,fontWeight:700,color:T.title,margin:0}},t("cemetery")),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.muted,margin:0}},t("cemeterySub"))
      )
    ),

    React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:14,fontWeight:500,color:T.sub,fontStyle:"italic",lineHeight:1.6,marginBottom:18}},
      t("cemeteryIntro")
    ),

    /* Category tabs — NO "Tous" */
    React.createElement("div",{style:{display:"flex",gap:6,marginBottom:22,overflowX:"auto",paddingBottom:4}},
      LEGACY_LEVELS.map(function(lvl){
        var active = activeTab === lvl.id;
        var count = CEMETERY_PROFILES.filter(function(p){return p.level===lvl.id}).length;
        return React.createElement("button",{key:lvl.id,onClick:function(){setTab(lvl.id)},style:{
          display:"flex",alignItems:"center",gap:5,padding:"8px 14px",borderRadius:100,
          border:"1.5px solid "+(active?lvl.color+"40":T.line),
          background:active?lvl.bg:T.surface,
          cursor:"pointer",whiteSpace:"nowrap",flexShrink:0,transition:"all 0.2s"
        }},
          React.createElement("span",{style:{fontSize:14}},lvl.icon),
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:active?700:500,color:active?lvl.color:T.sub}},tLevel(lvl.id)),
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:10,fontWeight:700,color:active?lvl.color:T.muted,background:active?"rgba(255,255,255,0.5)":"rgba(0,0,0,0.04)",padding:"1px 6px",borderRadius:100}},count)
        );
      })
    ),

    /* Category info banner */
    activeLvl && React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10,padding:"12px 16px",background:activeLvl.bg,border:"1.5px solid "+activeLvl.color+"25",borderRadius:14,marginBottom:18}},
      React.createElement("div",{style:{width:4,height:32,borderRadius:2,background:LEVEL_GRADIENTS[activeTab],flexShrink:0}}),
      React.createElement("div",null,
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:700,color:activeLvl.color,margin:"0 0 2px"}},tLevel(activeTab)+" \u2014 "+tDur(activeTab)),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:500,color:T.sub,margin:0}},tDesc(activeTab))
      )
    ),

    /* Profiles — colored by their category level */
    filtered.length === 0
      ? React.createElement("div",{style:{textAlign:"center",padding:"40px 20px"}},
          React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:500,color:T.muted}},t("noProfileCat"))
        )
      : filtered.map(function(p, i){
          var legLvl = LEGACY_LEVELS.find(function(l){return l.id===p.level});
          var grad = LEVEL_GRADIENTS[p.level];
          var glow = LEVEL_GLOW[p.level];

          return React.createElement(Card,{key:i,style:{overflow:"hidden",marginBottom:14,padding:0,border:"1.5px solid "+glow}},
            /* Header gradient = category color (the "metal") */
            React.createElement("div",{style:{background:grad,padding:"22px 18px",textAlign:"center",position:"relative"}},
              Array.from({length:12}).map(function(_,j){
                return React.createElement("div",{key:j,style:{position:"absolute",left:(j*41+13)%100+"%",top:(j*47+9)%100+"%",width:1,height:1,borderRadius:"50%",background:"white",opacity:0.12}});
              }),
              React.createElement("div",{style:{width:60,height:60,borderRadius:"50%",background:"rgba(255,255,255,0.1)",border:"2px solid rgba(255,255,255,0.25)",margin:"0 auto 10px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:30}},p.photo),
              React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:18,fontWeight:700,color:"white",margin:"0 0 3px"}},p.name),
              React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:"rgba(255,255,255,0.5)",margin:"0 0 8px"}},p.birth+" \u2014 "+p.death),
              /* Only show category badge — no metal text */
              legLvl && React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:10,fontWeight:600,color:"rgba(255,255,255,0.9)",background:"rgba(255,255,255,0.15)",padding:"3px 10px",borderRadius:100}},legLvl.icon+" "+tLevel(p.level)+" \u00b7 "+tDur(p.level))
            ),
            React.createElement("div",{style:{padding:"14px 18px"}},
              React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:14,fontWeight:500,color:T.sub,lineHeight:1.7,margin:"0 0 12px",fontStyle:"italic",textAlign:"center"}},"\u201C"+p.epitaph+"\u201D"),
              React.createElement("div",{style:{display:"flex",justifyContent:"center",gap:16}},
                React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,color:T.muted}},p.entries+" "+t("entries")),
                React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,color:legLvl?legLvl.color:T.accent}},p.votes.toLocaleString()+" "+t("votes"))
              )
            )
          );
        })
  );
}
