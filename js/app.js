/* DailyNote — Main App */

function DailyNoteApp() {
  var useState = React.useState, useEffect = React.useEffect;
  var [view, setView]       = useState("journal");
  var [entries, setEnt]     = useState(INIT_ENTRIES);
  var [cats, setCats]       = useState(CATEGORIES_DEFAULT);
  var [showNew, setNew]     = useState(false);
  var [showPen, setPen]     = useState(false);
  var [notifsOpen, setNot]  = useState(false);
  var [showSub, setSub]     = useState(false);
  var [subscribed, setSubd] = useState(false);
  var [toast, setToast]     = useState("");

  /* Check trial / subscription */
  useEffect(function(){
    var firstLaunch = localStorage.getItem("dn_first_launch");
    if (!firstLaunch) {
      localStorage.setItem("dn_first_launch", Date.now().toString());
    }
    var sub = localStorage.getItem("dn_subscribed");
    if (sub) setSubd(true);
  },[]);

  /* Show trial paywall after 3 days */
  useEffect(function(){
    if (subscribed) return;
    var fl = parseInt(localStorage.getItem("dn_first_launch")||"0");
    var daysSince = (Date.now() - fl) / 86400000;
    if (daysSince > 3 && !localStorage.getItem("dn_sub_dismissed")) {
      setTimeout(function(){ setSub(true); }, 2000);
    }
  },[subscribed]);

  var missedDays = ["2025-04-13"].filter(function(d){ return !entries.some(function(e){return e.date===d}) && isPast(d); });

  var showToast = function(msg){ setToast(msg); setTimeout(function(){setToast("")},2500); };

  var handleSubscribe = function(plan){
    localStorage.setItem("dn_subscribed", plan);
    setSubd(true);
    setSub(false);
    showToast(t("freeTrial")+" \u2713");
  };

  var render = function(){
    if (notifsOpen) return React.createElement(NotificationsScreen,{onBack:function(){setNot(false)}});

    switch(view) {
      case "journal":
        return React.createElement(JournalScreen,{entries:entries,cats:cats,onNew:function(){setNew(true)},missedDays:missedDays,onPenalty:function(){setPen(true)},onNotifs:function(){setNot(true)}});
      case "portrait":
        return React.createElement(PortraitScreen,{entries:entries});
      case "biography":
        return React.createElement(BiographyScreen,{entries:entries});
      case "dna":
        return React.createElement(DNAScreen,null);
      case "sepulture":
        return React.createElement(SepultureScreen,{entries:entries});
      default:
        return React.createElement(JournalScreen,{entries:entries,cats:cats,onNew:function(){setNew(true)},missedDays:missedDays,onPenalty:function(){setPen(true)}});
    }
  };

  return React.createElement("div",null,
    React.createElement("div",{style:{minHeight:"100vh",background:T.bg,display:"flex",justifyContent:"center"}},
      React.createElement("div",{style:{width:"100%",maxWidth:430,position:"relative",minHeight:"100vh"}},

        /* Top bar */
        React.createElement("div",{style:{height:58,display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 20px",background:T.surface,borderBottom:"1px solid "+T.line,position:"sticky",top:0,zIndex:600}},
          React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10}},
            React.createElement("div",{style:{width:36,height:36,borderRadius:11,background:"linear-gradient(135deg,"+T.accent+",#3D2DB7)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}},"\uD83D\uDCD6"),
            React.createElement("span",{style:{fontFamily:"'Lora',serif",fontSize:18,fontWeight:700,color:T.title}},"DailyNote")
          ),
          /* Bell */
          React.createElement("button",{onClick:function(){setNot(true)},style:{width:38,height:38,borderRadius:11,border:"1.5px solid "+T.line,background:T.surface,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:T.body,position:"relative"}},
            Ic.bell,
            React.createElement("span",{style:{position:"absolute",top:5,right:5,width:8,height:8,borderRadius:4,background:T.warn,border:"2px solid "+T.surface}})
          )
        ),

        /* Content */
        React.createElement("div",{style:{padding:"22px 20px 104px",animation:"fadeUp .25s ease"}},
          render()
        ),

        /* FAB */
        view==="journal" && !notifsOpen && React.createElement("button",{onClick:function(){setNew(true)},style:{position:"fixed",bottom:82,right:"calc(50% - 215px + 18px)",width:56,height:56,borderRadius:"50%",background:"linear-gradient(135deg,"+T.accent+",#3D2DB7)",border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 4px 20px "+T.accent+"50",zIndex:650,color:"white"}},
          Ic.pen
        ),

        /* Bottom nav */
        !notifsOpen && React.createElement(BottomNav,{view:view,setView:setView,hasAlert:missedDays.length>0})
      )
    ),

    /* Modals */
    showNew && React.createElement(NewEntrySheet,{cats:cats,onClose:function(){setNew(false)},onSave:function(e){setEnt(function(p){return [e].concat(p)});showToast(t("newEntry")+" \u2713")},missedDays:missedDays}),
    showPen && missedDays.length>0 && React.createElement(PenaltySheet,{missedDays:missedDays,onPay:function(){setPen(false);showToast(t("accessUnlocked")+" \u2713")},onClose:function(){setPen(false)}}),
    showSub && React.createElement(SubscriptionScreen,{onSubscribe:handleSubscribe,onClose:function(){setSub(false);localStorage.setItem("dn_sub_dismissed","1")}}),

    /* Toast */
    toast && React.createElement("div",{style:{position:"fixed",top:20,left:"50%",transform:"translateX(-50%)",background:T.body,color:"white",padding:"12px 24px",borderRadius:100,fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:600,zIndex:999,boxShadow:"0 4px 20px rgba(0,0,0,0.3)",animation:"fadeUp .25s ease"}},toast)
  );
}
