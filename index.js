const h1=React.createElement("h1",{ id:"heading" , abc:"xyz"},
    [React.createElement("div",{},[React.createElement("h1",{},"i am a h1 tag"),
        React.createElement("h2",{},"i am a h2 tag")]),
        React.createElement("h1",{},"i am a h1 tag"),React.createElement("h2",{},"i am a h2 tag")]);
const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(h1);