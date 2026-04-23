/* DailyNote — Entry Point */
ReactDOM.render(React.createElement(DailyNoteApp), document.getElementById("root"));

/* Notify the loading screen that the app has mounted (replaces setTimeout poll) */
window.dispatchEvent(new Event("dn-ready"));
