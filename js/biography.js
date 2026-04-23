/* DailyNote — Biography Screen (AI-generated life story) */

function BiographyScreen({ entries }) {
  var useState = React.useState;
  var [bio, setBio] = useState("Lando est de ceux qui refusent de passer dans ce monde sans y laisser une trace. \u00c0 travers le fil de ses journ\u00e9es, une v\u00e9rit\u00e9 s\u2019impose : il vit avec l\u2019intensit\u00e9 rare de quelqu\u2019un qui sait que chaque heure compte.\n\nSes matins lui appartiennent \u2014 la simplicit\u00e9 est une force revient comme un fil d\u2019or dans ses notes. Ce qui le d\u00e9finit profond\u00e9ment, c\u2019est un ancrage in\u00e9branlable dans l\u2019humain.\n\nIl est en train d\u2019\u00e9crire quelque chose d\u2019important. Pas seulement dans ses notes \u2014 dans l\u2019histoire.");
  var [loading, setL] = useState(false);
  var [weekSummary, setWS] = useState("");
  var [loadingW, setLW] = useState(false);

  var gen = function() {
    setL(true);
    setTimeout(function(){
      setBio("Chaque page de sa vie est une preuve que les \u00e2mes d\u00e9termin\u00e9es ne connaissent pas de limites. Depuis ses premiers mots dans ce journal, il a construit bien plus qu\u2019un r\u00e9cit \u2014 il a b\u00e2ti un h\u00e9ritage.\n\nCe qui frappe chez lui, c\u2019est cette capacit\u00e9 \u00e0 transformer le quotidien en posie. Un caf\u00e9 du matin devient une m\u00e9ditation, un appel \u00e0 sa m\u00e8re devient un acte de r\u00e9sistance contre l\u2019oubli.\n\nSon histoire n\u2019est pas encore termin\u00e9e. Mais d\u00e9j\u00e0, elle inspire.");
      setL(false);
    }, 2000);
  };

  var genWeek = function() {
    setLW(true);
    setTimeout(function(){
      setWS("Cette semaine a \u00e9t\u00e9 marqu\u00e9e par des moments de r\u00e9flexion profonde et de gratitude. Les th\u00e8mes dominants : l\u2019importance des liens humains, la beaut\u00e9 des instants simples, et la conviction que chaque d\u00e9cision consciente construit un avenir meilleur.");
      setLW(false);
    }, 1500);
  };

  return React.createElement("div",null,
    React.createElement("h2",{style:{fontFamily:"'Lora',serif",fontSize:26,fontWeight:700,color:T.title,margin:"0 0 6px"}},t("myHistory")),
    React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500,color:T.muted,margin:"0 0 24px"}},t("slogan2")),

    /* Main biography */
    React.createElement(Card,{style:{marginBottom:16}},
      loading
        ? React.createElement("div",{style:{display:"flex",alignItems:"center",gap:10,color:T.muted,padding:"20px 0"}},
            React.createElement("div",{style:{animation:"spin 1s linear infinite",color:T.accent}},Ic.sparkle),
            React.createElement("span",{style:{fontFamily:"'Inter',sans-serif",fontSize:13,fontWeight:500}},"...")
          )
        : bio.split("\n\n").map(function(p, i){
            return React.createElement("p",{key:i,style:{fontFamily:"'Lora',serif",fontSize:16,fontWeight:500,color:T.body,lineHeight:1.85,margin:"0 0 16px"}},p);
          }),
      React.createElement("div",{style:{display:"flex",gap:8,padding:"12px 14px",background:T.greenSoft,borderRadius:12,marginTop:8}},
        React.createElement("span",{style:{color:T.green}},Ic.shield),
        React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:12,fontWeight:500,color:T.green,margin:0,lineHeight:1.5}},
          "\u2713"
        )
      )
    ),

    React.createElement(Btn,{variant:"outline",onClick:gen,disabled:loading,full:true},"\uD83D\uDD04"),

    /* Stats */
    React.createElement("div",{style:{marginTop:28}},
      React.createElement(Label,null,"\uD83D\uDCCA"),
      React.createElement("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}},
        [{v:entries.length,l:t("entries"),emoji:"\uD83D\uDCDD"},{v:entries.filter(function(e){return e.type==="voice"}).length,l:t("voice"),emoji:"\uD83C\uDFA4"},{v:entries.filter(function(e){return e.sealed}).length,l:"\uD83D\uDD12",emoji:"\uD83D\uDD12"},{v:new Set(entries.map(function(e){return e.cat})).size,l:t("category"),emoji:"\uD83D\uDCC1"}].map(function(s){
          return React.createElement("div",{key:s.l,style:{background:T.surface2,borderRadius:14,padding:"14px 16px",textAlign:"center"}},
            React.createElement("span",{style:{fontSize:24}},s.emoji),
            React.createElement("p",{style:{fontFamily:"'Lora',serif",fontSize:22,fontWeight:700,color:T.title,margin:"6px 0 2px"}},s.v),
            React.createElement("p",{style:{fontFamily:"'Inter',sans-serif",fontSize:11,fontWeight:600,color:T.muted,margin:0}},s.l)
          );
        })
      )
    )
  );
}
