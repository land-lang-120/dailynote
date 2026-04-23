/* DailyNote — Penalty System */

function PenaltySheet({ missedDays, onPay, onClose }) {
  var useState = React.useState;
  var [paying, setPaying] = useState(false);
  var [done, setDone]     = useState(false);
  var [selected, setSel]  = useState(0);

  var dayCount = missedDays.length;
  var tier = dayCount <= 1 ? 0 : dayCount <= 2 ? 1 : dayCount <= 3 ? 2 : 3;

  var pay = function() {
    setPaying(true);
    setTimeout(function(){
      setDone(true);
      setPaying(false);
      setTimeout(onPay, 800);
    }, 1500);
  };

  return React.createElement("div",{style:{position:"fixed",inset:0,zIndex:900,background:"rgba(13,13,11,0.6)",display:"flex",alignItems:"flex-end",backdropFilter:"blur(4px)"}},
    React.createElement("div",{style:{width:"100%",background:T.surface,borderRadius:"24px 24px 0 0",padding:"0 22px 44px",maxHeight:"90vh",overflowY:"auto"}},

      React.createElement("div",{style:{width:40,height:4,borderRadius:2,background:T.line2,margin:"14px auto 26px"}}),

      /* Icon */
      React.createElement("div",{style:{width:56,height:56,borderRadius:16,background:T.warnSoft,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:18}},
        React.createElement("span",{style:{fontSize:28}},"\u23F3")
      ),

      /* Title */
      React.createElement("h2",{style:{fontFamily:"'Lora',serif",fontSize:24,fontWeight:700,color:T.title,margin:"0 0 10px"}},
        dayCount === 1 ? t("oneDayMissed") : dayCount + " " + t("daysMissedTitle")
      ),
      React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:500,color:T.sub,lineHeight:1.65,margin:"0 0 24px"}},
        t("penaltyIntro")
      ),

      /* Pricing table */
      React.createElement("div",{style:{background:T.surface2,borderRadius:16,padding:"16px 18px",marginBottom:22}},
        React.createElement(Label,null,t("penaltyScale")),
        PENALTY_TIERS.map(function(tier_item, i){
          var active = i === tier;
          var unlocked = i <= tier;
          return React.createElement("div",{key:i,onClick:function(){if(unlocked)setSel(i)},style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"12px 14px",marginBottom:i<PENALTY_TIERS.length-1?8:0,borderRadius:12,background:active?T.warnSoft:selected===i?"#F8F8F5":"transparent",border:active?"1.5px solid "+T.warn+"40":"1.5px solid transparent",cursor:unlocked?"pointer":"default",opacity:unlocked?1:0.4}},
            React.createElement("div",null,
              React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:active?700:500,color:active?T.warn:T.body,margin:"0 0 2px"}},tier_item.label),
              React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.muted,margin:0}},tier_item.desc)
            ),
            React.createElement("span",{style:{fontFamily:"'Lora',serif",fontSize:active?22:16,fontWeight:700,color:active?T.warn:T.muted}},
              fmt$(tier_item.price)+" $"
            )
          );
        })
      ),

      /* Current penalty */
      React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"18px 20px",background:T.warnSoft,borderRadius:16,marginBottom:22,border:"1.5px solid "+T.warn+"30"}},
        React.createElement("div",null,
          React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:700,color:T.warn,margin:"0 0 4px",letterSpacing:"0.06em"}},t("amountDue")),
          React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:34,fontWeight:700,color:T.warn,margin:0}},fmt$(PENALTY_TIERS[tier].price)+" $")
        ),
        React.createElement("div",{style:{textAlign:"right"}},
          React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.warn+"99",maxWidth:120,lineHeight:1.5}},
            dayCount+" "+t("forCatchup")
          )
        )
      ),

      /* Info */
      React.createElement("div",{style:{display:"flex",gap:10,padding:"12px 14px",background:T.surface2,borderRadius:12,marginBottom:22}},
        React.createElement("span",{style:{fontSize:16,flexShrink:0}},"\uD83D\uDCA1"),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.sub,lineHeight:1.6,margin:0}},
          t("penaltyPhilosophy")
        )
      ),

      /* Buttons */
      done
        ? React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",gap:8,padding:"16px",borderRadius:14,background:T.greenSoft,color:T.green,fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:600}},
            React.createElement("span",{style:{color:T.green}},Ic.check), " "+t("accessUnlocked")
          )
        : React.createElement("div",{style:{display:"flex",gap:10}},
            React.createElement(Btn,{variant:"ghost",onClick:onClose},t("ignore")),
            React.createElement(Btn,{variant:"danger",onClick:pay,disabled:paying,full:true},
              paying ? t("processing") : t("pay")+" "+fmt$(PENALTY_TIERS[tier].price)+" $"
            )
          )
    )
  );
}
