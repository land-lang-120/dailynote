/* DailyNote — Subscription & Paywall */

function SubscriptionScreen({ onSubscribe, onClose }) {
  var useState = React.useState;
  var [plan, setPlan] = useState("yearly");
  var [processing, setProc] = useState(false);

  var subscribe = function(){
    setProc(true);
    setTimeout(function(){
      onSubscribe(plan);
    }, 1500);
  };

  return React.createElement("div",{style:{position:"fixed",inset:0,zIndex:950,background:"linear-gradient(180deg,#0D0D0B 0%,#1A1A2E 50%,#0F3460 100%)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24}},

    /* Close button */
    React.createElement("button",{onClick:onClose,style:{position:"absolute",top:20,right:20,width:36,height:36,borderRadius:10,background:"rgba(255,255,255,0.1)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:"white"}},Ic.x),

    /* Logo */
    React.createElement("div",{style:{width:64,height:64,borderRadius:20,background:"linear-gradient(135deg,"+T.accent+",#3D2DB7)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:32,marginBottom:20}},"\uD83D\uDCD6"),

    React.createElement("h1",{style:{fontFamily:"'Lora',serif",fontSize:28,fontWeight:700,color:"white",textAlign:"center",margin:"0 0 8px"}},"DailyNote"),
    React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:15,fontWeight:500,color:"rgba(255,255,255,0.6)",textAlign:"center",fontStyle:"italic",margin:"0 0 32px",maxWidth:300}},t("slogan")),

    /* Features */
    React.createElement("div",{style:{width:"100%",maxWidth:360,marginBottom:28}},
      [
        {emoji:"\u270D\uFE0F", text:t("navJournal")},
        {emoji:"\uD83C\uDFA4", text:t("voice")+" + IA"},
        {emoji:"\uD83E\uDD16", text:t("aiAssistant")},
        {emoji:"\uD83C\uDFDB\uFE0F", text:t("navSepulture")},
        {emoji:"\uD83E\uDDEC", text:t("navDNA")},
        {emoji:"\uD83D\uDD14", text:t("notifications")},
      ].map(function(f,i){
        return React.createElement("div",{key:i,style:{display:"flex",alignItems:"center",gap:12,marginBottom:12}},
          React.createElement("span",{style:{fontSize:18}},f.emoji),
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:500,color:"rgba(255,255,255,0.85)"}},f.text)
        );
      })
    ),

    /* Trial badge */
    React.createElement("div",{style:{background:"rgba(255,255,255,0.1)",borderRadius:100,padding:"8px 20px",marginBottom:24,backdropFilter:"blur(4px)",border:"1px solid rgba(255,255,255,0.15)"}},
      React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:600,color:"white"}},t("freeTrial"))
    ),

    /* Plan toggle */
    React.createElement("div",{style:{display:"flex",gap:12,width:"100%",maxWidth:360,marginBottom:24}},
      /* Monthly */
      React.createElement("div",{onClick:function(){setPlan("monthly")},style:{flex:1,background:plan==="monthly"?"rgba(255,255,255,0.12)":"rgba(255,255,255,0.04)",border:"1.5px solid "+(plan==="monthly"?"rgba(255,255,255,0.3)":"rgba(255,255,255,0.08)"),borderRadius:16,padding:"16px 14px",cursor:"pointer",textAlign:"center",transition:"all 0.2s"}},
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,color:"rgba(255,255,255,0.5)",margin:"0 0 6px"}},t("monthly").toUpperCase()),
        React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:28,fontWeight:700,color:"white",margin:"0 0 2px"}},"14 $"),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:"rgba(255,255,255,0.4)",margin:0}},t("perMonth"))
      ),
      /* Yearly */
      React.createElement("div",{onClick:function(){setPlan("yearly")},style:{flex:1,background:plan==="yearly"?"rgba(108,92,231,0.2)":"rgba(255,255,255,0.04)",border:"1.5px solid "+(plan==="yearly"?T.accent+"60":"rgba(255,255,255,0.08)"),borderRadius:16,padding:"16px 14px",cursor:"pointer",textAlign:"center",transition:"all 0.2s",position:"relative"}},
        React.createElement("div",{style:{position:"absolute",top:-10,left:"50%",transform:"translateX(-50%)",background:T.accent,borderRadius:100,padding:"2px 10px"}},
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:10,fontWeight:700,color:"white"}},"-24 $ "+t("saving"))
        ),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,color:"rgba(255,255,255,0.5)",margin:"0 0 6px"}},t("yearly").toUpperCase()),
        React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:28,fontWeight:700,color:"white",margin:"0 0 2px"}},"144 $"),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:"rgba(255,255,255,0.4)",margin:0}},t("perYear"))
      )
    ),

    /* Subscribe button */
    React.createElement("button",{onClick:subscribe,disabled:processing,style:{width:"100%",maxWidth:360,padding:"16px",borderRadius:14,background:"linear-gradient(135deg,"+T.accent+",#3D2DB7)",border:"none",color:"white",fontFamily:"'Inter',sans-serif",fontSize:15,fontWeight:700,cursor:processing?"default":"pointer",letterSpacing:"0.02em"}},
      processing ? t("processing") : t("subscribe")
    ),

    React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:500,color:"rgba(255,255,255,0.35)",textAlign:"center",marginTop:12,maxWidth:300,lineHeight:1.5}},
      t("freeTrial")+". "+( plan==="yearly"?"144 $"+t("perYear"):"14 $"+t("perMonth") )+"."
    )
  );
}
