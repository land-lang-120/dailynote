/* DailyNote — New Entry Sheet (Text + Voice) */

function NewEntrySheet({ cats, onClose, onSave, missedDays }) {
  var useState = React.useState;
  var [txt, setTxt]       = useState("");
  var [cat, setCat]       = useState(cats[0]?cats[0].name:"");
  var [type, setType]     = useState("text");
  var [mood, setMood]     = useState("");
  var [showAI, setAI]     = useState(false);
  var [recording, setRec] = useState(false);
  var [recTime, setRecT]  = useState(0);
  var [target, setTgt]    = useState(todayStr());

  /* Voice recording simulation */
  React.useEffect(function(){
    if (!recording) return;
    var iv = setInterval(function(){ setRecT(function(v){return v+1}); }, 1000);
    return function(){ clearInterval(iv); };
  },[recording]);

  var fmtTime = function(s){ return Math.floor(s/60)+":"+(s%60<10?"0":"")+s%60; };

  var startRec = function(){
    setType("voice");
    setRec(true);
    setRecT(0);
  };

  var stopRec = function(){
    setRec(false);
    if (!txt.trim()) {
      setTxt("("+t("voice")+" IA) \u2014 " + fmtTime(recTime));
    }
  };

  var save = function(){
    if (!txt.trim()) return;
    onSave({
      id: Date.now(),
      date: target,
      time: new Date().toLocaleTimeString(currentLocale(),{hour:"2-digit",minute:"2-digit"}),
      type: type,
      cat: cat,
      content: txt,
      sealed: false,
      mood: mood,
      duration: type==="voice" ? fmtTime(recTime) : null,
    });
    onClose();
  };

  return React.createElement("div",{style:{position:"fixed",inset:0,zIndex:800,background:"rgba(13,13,11,0.5)",display:"flex",alignItems:"flex-end",backdropFilter:"blur(4px)"}},
    React.createElement("div",{style:{width:"100%",background:T.surface,borderRadius:"24px 24px 0 0",maxHeight:"94vh",display:"flex",flexDirection:"column",animation:"slideUp .3s ease"}},

      /* Header */
      React.createElement("div",{style:{padding:"14px 22px 0",flexShrink:0}},
        React.createElement("div",{style:{width:40,height:4,borderRadius:2,background:T.line2,margin:"0 auto 20px"}}),
        React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6}},
          React.createElement("h2",{style:{fontFamily:"'Lora',serif",fontSize:22,fontWeight:700,color:T.title,margin:0}},t("newEntry")),
          React.createElement("button",{onClick:onClose,style:{width:34,height:34,borderRadius:9,background:T.surface2,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:T.body}},Ic.x)
        ),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.muted,margin:"0 0 18px"}},fmtLong(target))
      ),

      /* Scrollable content */
      React.createElement("div",{style:{flex:1,overflowY:"auto",padding:"0 22px 32px"}},

        /* Type toggle */
        React.createElement("div",{style:{display:"flex",gap:8,marginBottom:18}},
          React.createElement("button",{onClick:function(){setType("text")},style:{flex:1,padding:"12px",borderRadius:12,border:"1.5px solid "+(type==="text"?T.accent:T.line2),background:type==="text"?T.accentSoft:T.surface,display:"flex",alignItems:"center",justifyContent:"center",gap:8,cursor:"pointer",color:type==="text"?T.accent:T.sub,fontFamily:"'Inter',sans-serif",fontWeight:600,fontSize:13}},
            Ic.pen," ",t("text")
          ),
          React.createElement("button",{onClick:startRec,style:{flex:1,padding:"12px",borderRadius:12,border:"1.5px solid "+(type==="voice"?T.accent:T.line2),background:type==="voice"?T.accentSoft:T.surface,display:"flex",alignItems:"center",justifyContent:"center",gap:8,cursor:"pointer",color:type==="voice"?T.accent:T.sub,fontFamily:"'Inter',sans-serif",fontWeight:600,fontSize:13}},
            Ic.mic," ",t("voice")
          )
        ),

        /* Voice recorder */
        recording && React.createElement("div",{style:{background:"linear-gradient(135deg,"+T.accent+","+T.accentL+")",borderRadius:16,padding:"24px 20px",marginBottom:18,textAlign:"center"}},
          React.createElement("div",{style:{width:64,height:64,borderRadius:"50%",background:"rgba(255,255,255,0.2)",margin:"0 auto 16px",display:"flex",alignItems:"center",justifyContent:"center",animation:"pulse 1.5s ease-in-out infinite"}},
            React.createElement("div",{style:{width:20,height:20,borderRadius:"50%",background:"#fff"}})
          ),
          React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:32,fontWeight:700,color:"#fff",margin:"0 0 6px"}},fmtTime(recTime)),
          React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:"rgba(255,255,255,0.7)",margin:"0 0 20px"}},t("recording")+"\u2026"),
          React.createElement("button",{onClick:stopRec,style:{padding:"12px 32px",borderRadius:100,background:"rgba(255,255,255,0.25)",border:"2px solid rgba(255,255,255,0.5)",color:"#fff",fontFamily:"'Inter',sans-serif",fontWeight:700,fontSize:14,cursor:"pointer",backdropFilter:"blur(4px)"}},"\u23F9 Stop")
        ),

        /* Mood selector */
        React.createElement(Label,null,t("mood")),
        React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:8,marginBottom:20}},
          MOODS.map(function(m){
            var active = mood === m.id;
            var moodKey = "mood"+m.id.charAt(0).toUpperCase()+m.id.slice(1);
            var moodLabel = t(moodKey) || m.label;
            return React.createElement("button",{key:m.id,onClick:function(){setMood(active?"":m.id)},style:{padding:"7px 14px",borderRadius:100,border:"1.5px solid "+(active?T.accent:T.line2),background:active?T.accentSoft:"transparent",cursor:"pointer",display:"flex",alignItems:"center",gap:5,fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:active?600:500,color:active?T.accent:T.sub}},
              m.emoji," ",moodLabel
            );
          })
        ),

        /* Category */
        React.createElement(Label,null,t("category")),
        React.createElement("div",{style:{display:"flex",flexWrap:"wrap",gap:7,marginBottom:20}},
          cats.map(function(c){
            return React.createElement(Chip,{key:c.id,active:cat===c.name,onClick:function(){setCat(c.name)}},c.emoji+" "+c.name);
          })
        ),

        /* Text area */
        !recording && React.createElement("div",{style:{marginBottom:16}},
          React.createElement("textarea",{value:txt,onChange:function(e){setTxt(e.target.value)},placeholder:t("writeHere"),rows:6,style:{width:"100%",padding:"16px",borderRadius:14,border:"1.5px solid "+T.line2,background:T.surface,color:T.body,fontFamily:"'Lora',serif",fontSize:16,fontWeight:500,lineHeight:1.75,resize:"none",outline:"none",boxSizing:"border-box"}}),
          React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:8}},
            React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.muted}},txt.length),
            React.createElement("button",{onClick:function(){setAI(!showAI)},style:{display:"flex",alignItems:"center",gap:5,padding:"6px 12px",borderRadius:100,background:T.accentSoft,border:"1px solid "+T.accentMid,color:T.accent,fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,cursor:"pointer"}},
              Ic.sparkle," IA"
            )
          )
        ),

        /* AI Panel */
        showAI && React.createElement(AIPanel,{text:txt,onInsert:function(v){setTxt(txt+(txt?" ":"")+v);setAI(false)},onClose:function(){setAI(false)}}),

        /* Save */
        React.createElement(Btn,{onClick:save,disabled:!txt.trim()&&!recording,variant:"primary",full:true,style:{marginTop:8}},
          t("save")
        )
      )
    )
  );
}

/* AI Panel */
function AIPanel({ text, onInsert, onClose }) {
  var useState = React.useState;
  var [mode, setMode] = useState("correct");
  var [res, setRes]   = useState("");
  var [loading, setL] = useState(false);

  var modes = [
    {id:"correct", label:t("correct"),   emoji:"\u270D\uFE0F"},
    {id:"rephrase",label:t("rephrase"),  emoji:"\uD83D\uDD04"},
    {id:"expand",  label:t("develop"),   emoji:"\uD83D\uDCDD"},
    {id:"summary", label:t("summarize"), emoji:"\uD83D\uDCCB"},
  ];

  var run = function(m) {
    if (!text.trim()) return;
    setL(true); setRes("");
    /* Simulated AI response */
    setTimeout(function(){
      var responses = {
        correct: text.charAt(0).toUpperCase() + text.slice(1).replace(/\s{2,}/g," ").trim() + (text.endsWith(".")?"":" ."),
        rephrase: text.split(".").reverse().join(". ").trim(),
        expand: text + " ...",
        summary: text.split(".")[0].trim() + ".",
      };
      setRes(responses[m] || text);
      setL(false);
    }, 1200);
  };

  React.useEffect(function(){ if(text.trim()) run(mode); },[mode]);

  return React.createElement("div",{style:{background:T.accentSoft,borderRadius:16,padding:18,marginBottom:18,border:"1px solid "+T.accentMid}},
    React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14}},
      React.createElement("div",{style:{display:"flex",alignItems:"center",gap:7}},
        React.createElement("span",{style:{color:T.accent}},Ic.sparkle),
        React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:700,color:T.accent}},t("aiAssistant"))
      ),
      React.createElement("button",{onClick:onClose,style:{background:"none",border:"none",cursor:"pointer",padding:4,color:T.sub}},Ic.x)
    ),
    React.createElement("div",{style:{display:"flex",gap:6,marginBottom:14,overflowX:"auto"}},
      modes.map(function(m){
        return React.createElement(Chip,{key:m.id,active:mode===m.id,color:T.accent,onClick:function(){setMode(m.id)}},m.emoji+" "+m.label);
      })
    ),
    React.createElement("div",{style:{background:T.surface,borderRadius:12,padding:"14px 16px",minHeight:64,marginBottom:12}},
      loading
        ? React.createElement("div",{style:{display:"flex",alignItems:"center",gap:8,color:T.muted}},
            React.createElement("div",{style:{animation:"spin 1s linear infinite",color:T.accent}},Ic.sparkle),
            React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500}},"...")
          )
        : res
          ? React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:15,fontWeight:500,color:T.body,lineHeight:1.7,margin:0,fontStyle:"italic"}},res)
          : React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.muted,margin:0}},"...")
    ),
    res && !loading && React.createElement(Btn,{variant:"outline",onClick:function(){onInsert(res)},full:true,small:true},t("insertSuggestion"))
  );
}
