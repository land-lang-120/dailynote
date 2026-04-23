/* DailyNote — DNA (Mon ADN de vie) */

function DNAScreen() {
  var useState = React.useState;
  var [profile, setP] = useState({});
  var [open, setOpen]  = useState("identity");
  var [saved, setSaved]= useState(false);
  var [summary, setSummary] = useState("");
  var [loadingS, setLS] = useState(false);

  var set = function(id,val){ setP(function(p){ var n=Object.assign({},p); n[id]=val; return n; }); };

  var filled = DNA_SECTIONS.reduce(function(a,s){return a+s.fields.filter(function(f){return profile[f.id]&&String(profile[f.id]).trim()&&profile[f.id]!=="\u2014"}).length},0);
  var total = DNA_SECTIONS.reduce(function(a,s){return a+s.fields.length},0);
  var pct = Math.round(filled/total*100);

  var genSummary = function(){
    setLS(true);
    setTimeout(function(){
      setSummary("Un homme ancr\u00e9 dans ses valeurs, guid\u00e9 par l\u2019int\u00e9grit\u00e9 et la famille. Amateur de caf\u00e9 noir et de cuisine africaine, il traverse la vie avec \u00e9l\u00e9gance et d\u00e9termination.\n---\nVivre avec intention, inspirer par l\u2019exemple.");
      setLS(false);
    },1800);
  };

  return React.createElement("div",null,
    React.createElement("h2",{style:{fontFamily:"'Lora',serif",fontSize:26,fontWeight:700,color:T.title,margin:"0 0 6px"}},t("myDNA")),
    React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.muted,margin:"0 0 22px"}},t("slogan2")),

    /* Progress */
    React.createElement(Card,{style:{marginBottom:20}},
      React.createElement("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}},
        React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:600,color:T.body}},pct+"%"),
        React.createElement("span",{style:{fontFamily:"'Lora',serif",fontSize:20,fontWeight:700,color:pct>70?T.green:pct>40?T.warn:T.accent}},pct+"%")
      ),
      React.createElement("div",{style:{height:7,background:T.line,borderRadius:4,overflow:"hidden"}},
        React.createElement("div",{style:{width:pct+"%",height:"100%",background:pct>70?T.green:pct>40?T.warn:T.accent,borderRadius:4,transition:"width 0.5s"}})
      )
    ),

    /* Sections */
    DNA_SECTIONS.map(function(section){
      var isOpen = open === section.id;
      var sectionFilled = section.fields.filter(function(f){return profile[f.id]&&String(profile[f.id]).trim()&&profile[f.id]!=="\u2014"}).length;

      return React.createElement("div",{key:section.id,style:{marginBottom:8}},
        React.createElement("button",{onClick:function(){setOpen(isOpen?null:section.id)},style:{width:"100%",display:"flex",alignItems:"center",gap:12,padding:"15px 17px",background:T.surface,borderRadius:isOpen?"14px 14px 0 0":"14px",border:"1px solid "+(isOpen?T.accent+"40":T.line),cursor:"pointer",transition:"all 0.2s"}},
          React.createElement("span",{style:{fontSize:20}},section.emoji),
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:600,color:T.body,flex:1,textAlign:"left"}},section.label),
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,color:sectionFilled===section.fields.length?T.green:T.muted}},sectionFilled+"/"+section.fields.length),
          React.createElement("div",{style:{transform:"rotate("+(isOpen?90:0)+"deg)",transition:"transform 0.2s",color:isOpen?T.accent:T.muted}},Ic.chevR)
        ),
        isOpen && React.createElement("div",{style:{background:T.bg,border:"1px solid "+T.accent+"30",borderTop:"none",borderRadius:"0 0 14px 14px",padding:"18px 17px 20px"}},
          section.fields.map(function(f){
            return React.createElement(Field,{key:f.id,label:f.label,value:profile[f.id]||"",onChange:function(v){set(f.id,v)},type:f.type==="number"?"number":"text",ph:f.ph,multi:f.type==="textarea",opts:f.opts});
          })
        )
      );
    }),

    /* Save button */
    React.createElement("div",{style:{margin:"18px 0"}},
      React.createElement(Btn,{variant:saved?"ghost":"primary",onClick:function(){setSaved(true);setTimeout(function(){setSaved(false)},2000)},full:true},
        saved ? "\u2713 "+t("save") : t("save")
      )
    ),

    /* Separator */
    React.createElement("div",{style:{height:1,background:T.line,margin:"24px 0"}}),

    /* AI Portrait for sepulture */
    React.createElement(Label,null,t("mySepulture")),
    summary
      ? React.createElement(Card,{style:{marginBottom:14}},
          summary.split("---").map(function(p,i){
            return React.createElement("p",{key:i,style:{fontFamily:i===0?"'Lora',serif":"'Inter',sans-serif",fontSize:i===0?16:14,fontWeight:i===0?500:700,color:i===0?T.body:T.accent,lineHeight:i===0?1.8:1.4,margin:"0 0 "+(i===0?"14":"0")+"px",fontStyle:i===0?"italic":"normal"}},
              i===1 ? "\u275D "+p.trim()+" \u275E" : p.trim()
            );
          })
        )
      : React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.muted,lineHeight:1.6,marginBottom:14}},
          "..."
        ),
    React.createElement(Btn,{variant:"outline",onClick:genSummary,disabled:loadingS,full:true},
      loadingS ? t("processing") : "\uD83E\uDD16"
    )
  );
}
