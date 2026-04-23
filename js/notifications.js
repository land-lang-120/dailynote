/* DailyNote — Notifications & Reminder Settings */

function NotificationsScreen({ onBack }) {
  var useState = React.useState;
  var [tab, setTab]       = useState("notifs");
  var [settings, setS]    = useState(NOTIF_SETTINGS_DEFAULT);
  var [savedMsg, setSaved]= useState(false);
  var [showLangPicker, setLangP] = useState(false);

  var saveSettings = function(){
    setSaved(true);
    setTimeout(function(){setSaved(false)},2000);
  };

  var set = function(k,v){ setS(function(s){ var n=Object.assign({},s); n[k]=v; return n; }); };

  var changeLang = function(code){
    setLang(code);
    setLangP(false);
    /* Force re-render by updating a state */
    window.location.reload();
  };

  var currentLangObj = LANGS.find(function(l){return l.code===_currentLang}) || LANGS[0];

  return React.createElement("div",null,
    /* Header */
    React.createElement("div",{style:{display:"flex",alignItems:"center",gap:12,marginBottom:20}},
      React.createElement("button",{onClick:onBack,style:{width:36,height:36,borderRadius:10,background:T.surface2,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:T.body}},Ic.back),
      React.createElement("h2",{style:{fontFamily:"'Lora',serif",fontSize:22,fontWeight:700,color:T.title,margin:0}},t("notifications"))
    ),

    /* Tab toggle */
    React.createElement("div",{style:{display:"flex",gap:8,marginBottom:22}},
      React.createElement(Chip,{active:tab==="notifs",onClick:function(){setTab("notifs")}},"\uD83D\uDD14 "+t("notifications")),
      React.createElement(Chip,{active:tab==="settings",onClick:function(){setTab("settings")}},"\u2699\uFE0F "+t("reminderSettings")),
      React.createElement(Chip,{active:tab==="lang",onClick:function(){setTab("lang")}},"\uD83C\uDF10 "+currentLangObj.flag)
    ),

    /* === Notifications tab === */
    tab === "notifs" && React.createElement("div",null,
      DEMO_NOTIFS.filter(function(n){return n.unread}).map(function(n){
        return React.createElement("div",{key:n.id,style:{background:T.accentSoft,border:"1px solid "+T.accentMid,borderRadius:14,padding:"14px 16px",marginBottom:10}},
          React.createElement("div",{style:{display:"flex",alignItems:"flex-start",gap:10}},
            React.createElement("span",{style:{fontSize:20,flexShrink:0}},n.icon),
            React.createElement("div",{style:{flex:1}},
              React.createElement("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:4}},
                React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:700,color:T.body,margin:0}},n.title),
                React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:500,color:T.muted}},n.time)
              ),
              React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.sub,margin:0,lineHeight:1.5}},n.body)
            )
          )
        );
      }),
      DEMO_NOTIFS.filter(function(n){return !n.unread}).map(function(n){
        return React.createElement("div",{key:n.id,style:{background:T.surface,border:"1px solid "+T.line,borderRadius:14,padding:"14px 16px",marginBottom:10}},
          React.createElement("div",{style:{display:"flex",alignItems:"flex-start",gap:10}},
            React.createElement("span",{style:{fontSize:20,flexShrink:0}},n.icon),
            React.createElement("div",{style:{flex:1}},
              React.createElement("div",{style:{display:"flex",justifyContent:"space-between",marginBottom:4}},
                React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:600,color:T.body,margin:0}},n.title),
                React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:500,color:T.muted}},n.time)
              ),
              React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.sub,margin:0,lineHeight:1.5}},n.body)
            )
          )
        );
      })
    ),

    /* === Settings tab === */
    tab === "settings" && React.createElement("div",null,
      /* Wake up time */
      React.createElement(Card,{style:{marginBottom:14}},
        React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:14}},
          React.createElement("span",{style:{fontSize:20}},"\u2600\uFE0F"),
          React.createElement("div",{style:{flex:1}},
            React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:600,color:T.body,margin:"0 0 2px"}},t("wakeUpTime"))
          )
        ),
        React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10}},
          React.createElement("input",{type:"time",value:settings.wakeUp,onChange:function(e){set("wakeUp",e.target.value)},style:{padding:"8px 12px",borderRadius:10,border:"1.5px solid "+T.line2,background:T.surface,fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:500,color:T.body,outline:"none"}})
        )
      ),

      /* Periodic */
      React.createElement(Card,{style:{marginBottom:14}},
        React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}},
          React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10}},
            React.createElement("span",{style:{fontSize:20}},"\uD83D\uDD04"),
            React.createElement("div",null,
              React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:600,color:T.body,margin:"0 0 2px"}},t("periodicReminder"))
            )
          ),
          React.createElement("div",{onClick:function(){set("periodic",!settings.periodic)},style:{width:50,height:28,borderRadius:100,background:settings.periodic?T.accent:T.line2,cursor:"pointer",position:"relative",transition:"background 0.2s"}},
            React.createElement("div",{style:{width:22,height:22,borderRadius:"50%",background:"white",position:"absolute",top:3,left:settings.periodic?25:3,transition:"left 0.2s",boxShadow:"0 1px 4px rgba(0,0,0,0.2)"}})
          )
        ),
        settings.periodic && React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10}},
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,color:T.sub}},t("every")),
          React.createElement("div",{style:{display:"flex",gap:6}},
            [2,4,6,8].map(function(h){
              return React.createElement("button",{key:h,onClick:function(){set("periodicInterval",h)},style:{padding:"6px 12px",borderRadius:8,border:"1.5px solid "+(settings.periodicInterval===h?T.accent:T.line2),background:settings.periodicInterval===h?T.accentSoft:"transparent",color:settings.periodicInterval===h?T.accent:T.sub,fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,cursor:"pointer"}},h+"h");
            })
          )
        )
      ),

      /* Evening reminder */
      React.createElement(Card,{style:{marginBottom:14}},
        React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}},
          React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10}},
            React.createElement("span",{style:{fontSize:20}},"\uD83C\uDF19"),
            React.createElement("div",null,
              React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:600,color:T.body,margin:"0 0 2px"}},t("eveningReminder"))
            )
          ),
          React.createElement("div",{onClick:function(){set("eveningReminder",!settings.eveningReminder)},style:{width:50,height:28,borderRadius:100,background:settings.eveningReminder?T.warn:T.line2,cursor:"pointer",position:"relative",transition:"background 0.2s"}},
            React.createElement("div",{style:{width:22,height:22,borderRadius:"50%",background:"white",position:"absolute",top:3,left:settings.eveningReminder?25:3,transition:"left 0.2s",boxShadow:"0 1px 4px rgba(0,0,0,0.2)"}})
          )
        ),
        settings.eveningReminder && React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10}},
          React.createElement("input",{type:"time",value:settings.eveningTime,onChange:function(e){set("eveningTime",e.target.value)},style:{padding:"8px 12px",borderRadius:10,border:"1.5px solid "+T.line2,background:T.surface,fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:500,color:T.body,outline:"none"}})
        )
      ),

      React.createElement(Btn,{variant:savedMsg?"ghost":"primary",onClick:saveSettings,full:true},
        savedMsg ? "\u2713" : t("save")
      )
    ),

    /* === Language tab === */
    tab === "lang" && React.createElement("div",null,
      React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.muted,marginBottom:16}},"\uD83C\uDF10"),
      LANGS.map(function(lang){
        var active = _currentLang === lang.code;
        return React.createElement("button",{key:lang.code,onClick:function(){changeLang(lang.code)},style:{
          width:"100%",display:"flex",alignItems:"center",gap:12,padding:"14px 16px",
          background:active?T.accentSoft:T.surface,
          border:"1.5px solid "+(active?T.accent+"40":T.line),
          borderRadius:14,marginBottom:8,cursor:"pointer",transition:"all 0.15s"
        }},
          React.createElement("span",{style:{fontSize:22}},lang.flag),
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:active?700:500,color:active?T.accent:T.body,flex:1,textAlign:"left"}},lang.label),
          active && React.createElement("span",{style:{color:T.accent}},Ic.check)
        );
      })
    )
  );
}
