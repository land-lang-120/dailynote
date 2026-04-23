/* DailyNote — Journal Screen (Home) */

/* Mini Calendar Overlay */
function CalendarOverlay({ entries, onSelect, onClose }) {
  var useState = React.useState;
  var now = new Date();
  var [year, setYear]   = useState(now.getFullYear());
  var [month, setMonth] = useState(now.getMonth());

  var DAYS = t("days");
  var MONTHS = t("months");

  var entryDates = {};
  entries.forEach(function(e){ entryDates[e.date] = (entryDates[e.date]||0) + 1; });

  var firstDay = new Date(year, month, 1).getDay();
  var offset = firstDay === 0 ? 6 : firstDay - 1;
  var daysInMonth = new Date(year, month + 1, 0).getDate();
  var cells = [];
  for (var i = 0; i < offset; i++) cells.push(null);
  for (var d = 1; d <= daysInMonth; d++) cells.push(d);

  var prevMonth = function(){ if(month===0){setMonth(11);setYear(year-1)}else{setMonth(month-1)} };
  var nextMonth = function(){ if(month===11){setMonth(0);setYear(year+1)}else{setMonth(month+1)} };
  var todayDate = todayStr();

  return React.createElement("div",{style:{position:"fixed",inset:0,zIndex:800,background:"rgba(13,13,11,0.5)",display:"flex",alignItems:"flex-end",backdropFilter:"blur(4px)"},onClick:onClose},
    React.createElement("div",{onClick:function(e){e.stopPropagation()},style:{width:"100%",background:T.surface,borderRadius:"24px 24px 0 0",padding:"0 20px 36px",maxHeight:"80vh",overflowY:"auto"}},
      React.createElement("div",{style:{width:40,height:4,borderRadius:2,background:T.line2,margin:"14px auto 22px"}}),
      React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}},
        React.createElement("h3",{style:{fontFamily:"'Lora',serif",fontSize:20,fontWeight:700,color:T.title,margin:0}},"\uD83D\uDCC5  "+t("findStory")),
        React.createElement("button",{onClick:onClose,style:{width:32,height:32,borderRadius:8,background:T.surface2,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:T.muted,fontSize:18}},"\u2715")
      ),
      React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}},
        React.createElement("button",{onClick:prevMonth,style:{width:36,height:36,borderRadius:10,background:T.surface2,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:T.body,fontSize:18}},"\u2039"),
        React.createElement("span",{style:{fontFamily:"'Lora',serif",fontSize:17,fontWeight:700,color:T.title}},MONTHS[month]+" "+year),
        React.createElement("button",{onClick:nextMonth,style:{width:36,height:36,borderRadius:10,background:T.surface2,border:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",color:T.body,fontSize:18}},"\u203A")
      ),
      React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2,marginBottom:6}},
        DAYS.map(function(day,i){
          return React.createElement("div",{key:i,style:{textAlign:"center",fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:700,color:T.muted,padding:"6px 0"}},day);
        })
      ),
      React.createElement("div",{style:{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:3}},
        cells.map(function(day,i){
          if (day === null) return React.createElement("div",{key:"e"+i});
          var dateStr = year+"-"+String(month+1).padStart(2,"0")+"-"+String(day).padStart(2,"0");
          var hasEntry = entryDates[dateStr];
          var isToday = dateStr === todayDate;
          var isFuture = dateStr > todayDate;
          return React.createElement("button",{key:i,disabled:isFuture||!hasEntry,onClick:function(){if(hasEntry)onSelect(dateStr)},style:{
            width:"100%",aspectRatio:"1",borderRadius:12,border:"none",cursor:hasEntry?"pointer":"default",
            background:isToday?T.accent:hasEntry?T.accentSoft:"transparent",
            color:isToday?"white":hasEntry?T.accent:isFuture?T.line2:T.muted,
            fontFamily:"'Inter',sans-serif",fontSize:14,fontWeight:isToday||hasEntry?700:500,
            position:"relative",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",
            opacity:isFuture?0.3:1,transition:"all 0.15s"
          }},
            day,
            hasEntry && !isToday && React.createElement("div",{style:{width:4,height:4,borderRadius:"50%",background:T.accent,marginTop:2}}),
            isToday && hasEntry && React.createElement("div",{style:{width:4,height:4,borderRadius:"50%",background:"rgba(255,255,255,0.7)",marginTop:2}})
          );
        })
      ),
      React.createElement("div",{style:{display:"flex",gap:16,justifyContent:"center",marginTop:18}},
        React.createElement("div",{style:{display:"flex",alignItems:"center",gap:6}},
          React.createElement("div",{style:{width:10,height:10,borderRadius:"50%",background:T.accent}}),
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:500,color:T.muted}},t("today"))
        ),
        React.createElement("div",{style:{display:"flex",alignItems:"center",gap:6}},
          React.createElement("div",{style:{width:10,height:10,borderRadius:3,background:T.accentSoft}}),
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:500,color:T.muted}},t("storyWritten"))
        )
      )
    )
  );
}

/* Journal Screen — simple chronological feed */
function JournalScreen({ entries, cats, onNew, missedDays, onPenalty, onNotifs }) {
  var useState = React.useState;
  var [showCal, setShowCal]  = useState(false);
  var [dateFilter, setDateF] = useState(null);

  var visibleEntries = dateFilter
    ? entries.filter(function(e){ return e.date === dateFilter; })
    : entries;

  /* Group by date */
  var grouped = {};
  visibleEntries.forEach(function(e){
    if (!grouped[e.date]) grouped[e.date] = [];
    grouped[e.date].push(e);
  });
  var dates = Object.keys(grouped).sort(function(a,b){return b.localeCompare(a)});

  var onCalSelect = function(date){ setDateF(date); setShowCal(false); };

  return React.createElement("div",null,

    showCal && React.createElement(CalendarOverlay,{entries:entries,onSelect:onCalSelect,onClose:function(){setShowCal(false)}}),

    /* Header */
    React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:20}},
      React.createElement("div",null,
        React.createElement("h1",{style:{fontFamily:"'Lora',serif",fontWeight:700,fontSize:26,color:T.title,margin:"0 0 4px"}},t("myStory")),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.muted,margin:0}},t("slogan"))
      ),
      React.createElement("button",{onClick:function(){setShowCal(true)},style:{width:44,height:44,borderRadius:14,background:T.accentSoft,border:"1.5px solid "+T.accent+"30",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0}},"\uD83D\uDCC5")
    ),

    /* Missed days alert */
    missedDays.length > 0 && React.createElement("div",{onClick:onPenalty,style:{background:T.warnSoft,border:"1.5px solid "+T.warn+"30",borderRadius:14,padding:"14px 16px",marginBottom:18,display:"flex",gap:12,alignItems:"center",cursor:"pointer"}},
      React.createElement("span",{style:{fontSize:24}},"\u26A0\uFE0F"),
      React.createElement("div",{style:{flex:1}},
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:700,color:T.warn,margin:"0 0 3px"}},missedDays.length+" "+(missedDays.length>1?t("daysMissedPlural"):t("daysMissed"))),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.warn+"99",margin:0}},t("catchUp"))
      ),
      React.createElement("span",{style:{color:T.warn}},Ic.chevR)
    ),

    /* Date filter banner */
    dateFilter && React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",background:T.accentSoft,border:"1.5px solid "+T.accent+"30",borderRadius:14,padding:"12px 16px",marginBottom:18}},
      React.createElement("div",{style:{display:"flex",alignItems:"center",gap:8}},
        React.createElement("span",{style:{fontSize:18}},"\uD83D\uDCC5"),
        React.createElement("span",{style:{fontFamily:"'Lora',serif",fontSize:14,fontWeight:600,color:T.accent}},fmtLong(dateFilter))
      ),
      React.createElement("button",{onClick:function(){setDateF(null)},style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:700,color:T.accent,background:"white",border:"1px solid "+T.accent+"30",borderRadius:100,padding:"5px 12px",cursor:"pointer"}},t("seeAll"))
    ),

    /* Stories feed — grouped by date */
    dates.map(function(date){
      return React.createElement("div",{key:date,style:{marginBottom:22}},
        React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10,marginBottom:12}},
          React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:700,color:T.muted,letterSpacing:"0.06em",textTransform:"uppercase"}},fmtDay(date)),
          React.createElement("div",{style:{flex:1,height:1,background:T.line}})
        ),
        grouped[date].map(function(entry){
          var mood = MOODS.find(function(m){return m.id===entry.mood});
          var catObj = cats.find(function(c){return c.name===entry.cat});
          return React.createElement("div",{key:entry.id,style:{background:T.surface,borderRadius:16,border:"1px solid "+T.line,padding:"16px 18px",marginBottom:10,boxShadow:"0 1px 4px "+T.shadow}},
            React.createElement("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}},
              React.createElement("div",{style:{display:"flex",alignItems:"center",gap:8}},
                catObj && React.createElement("span",{style:{fontSize:16}},catObj.emoji),
                React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:600,color:T.accent,background:T.accentSoft,padding:"3px 10px",borderRadius:100}},entry.cat),
                entry.type==="voice" && React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:600,color:T.blue,background:T.blueSoft,padding:"3px 8px",borderRadius:100,display:"flex",alignItems:"center",gap:4}},Ic.wave," ",entry.duration||"0:00")
              ),
              React.createElement("div",{style:{display:"flex",alignItems:"center",gap:6}},
                mood && React.createElement("span",{style:{fontSize:16},title:mood.label},mood.emoji),
                React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:500,color:T.muted}},entry.time),
                entry.sealed && React.createElement("span",{style:{color:T.green}},Ic.shield)
              )
            ),
            React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:15,fontWeight:500,color:T.body,lineHeight:1.75,margin:0}},entry.content)
          );
        })
      );
    }),

    /* Empty */
    dates.length === 0 && React.createElement("div",{style:{textAlign:"center",padding:"50px 20px"}},
      React.createElement("p",{style:{fontSize:48,marginBottom:16}},dateFilter?"\uD83D\uDCC5":"\uD83D\uDCD6"),
      React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:18,fontWeight:600,color:T.body}},dateFilter?t("noStoryDay"):t("startStory")),
      React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,color:T.muted,marginTop:6}},dateFilter?fmtLong(dateFilter):t("slogan2"))
    )
  );
}
