import{t as e}from"./rolldown-runtime.Bb20lRZn.mjs";import{R as t,W as n,Y as r,Z as i,b as a,et as o,nt as s,v as c}from"./react.2qOs9AWn.mjs";import{Z as l,c as u,j as d}from"./framer.CjlAb1wk.mjs";import{x as f,y as p}from"./propUtils.DmHMOszA.mjs";import{n as m}from"./OIjZRBmWDcIE2B6qgG1j.DAeuz3ii.mjs";import{t as h}from"./default-utils.BwMsNMD6.mjs";function g({type:e,url:t,html:n,style:r={}}){return e===`url`&&t?a(v,{url:t,style:r}):e===`html`&&n?a(b,{html:n,style:r}):a(_,{style:r})}function _({style:e}){return a(`div`,{style:{minHeight:D(e),...f,overflow:`hidden`,...e},children:a(`div`,{style:A,children:`To embed a website or widget, add it to the properties\xA0panel.`})})}function v({url:e,style:t}){let n=!t.height;/[a-z]+:\/\//.test(e)||e.startsWith(`/`)||(e=`https://`+e);let o=m(),[s,c]=i(o?void 0:!1);return r(()=>{if(!o)return;let t=!0;c(void 0);async function n(){let n=await fetch(`https://api.framer.com/functions/check-iframe-url?url=`+encodeURIComponent(e));if(n.status==200){let{isBlocked:e}=await n.json();t&&c(e)}else{let e=await n.text();console.error(e),c(Error(`This site can’t be reached.`))}}return n().catch(e=>{console.error(e),c(e)}),()=>{t=!1}},[e]),o&&n?a(E,{message:`URL embeds do not support auto height.`,style:t}):(e.startsWith(`https://`)||e.startsWith(`/`))?s===void 0?a(T,{}):s instanceof Error?a(E,{message:s.message,style:t}):s===!0?a(E,{message:`Can’t embed ${e} due to its content security policy.`,style:t}):a(`iframe`,{src:e,style:{...O,...t},loading:`lazy`,fetchPriority:o?`low`:`auto`,referrerPolicy:`no-referrer`,sandbox:y(o)}):a(E,{message:`Unsupported protocol.`,style:t})}function y(e){let t=[`allow-same-origin`,`allow-scripts`];return e||t.push(`allow-downloads`,`allow-forms`,`allow-modals`,`allow-orientation-lock`,`allow-pointer-lock`,`allow-popups`,`allow-popups-to-escape-sandbox`,`allow-presentation`,`allow-storage-access-by-user-activation`,`allow-top-navigation-by-user-activation`),t.join(` `)}function b({html:e,...t}){if(e.includes(`<\/script>`)){let n=e.includes(`</spline-viewer>`),r=e.includes(`<!-- framer-direct-embed -->`);return a(n||r?S:x,{html:e,...t})}return a(C,{html:e,...t})}function x({html:e,style:t}){let o=n(),[c,l]=i(0);r(()=>{let e=o.current?.contentWindow;function t(t){if(t.source!==e)return;let n=t.data;if(typeof n!=`object`||!n)return;let r=n.embedHeight;typeof r==`number`&&l(r)}return s.addEventListener(`message`,t),e?.postMessage(`getEmbedHeight`,`*`),()=>{s.removeEventListener(`message`,t)}},[]);let u=`
<html>
    <head>
        <style>
            html, body {
                margin: 0;
                padding: 0;
            }

            body {
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 100vh;
            }

            :root {
                -webkit-font-smoothing: antialiased;
                -moz-osx-font-smoothing: grayscale;
            }

            * {
                box-sizing: border-box;
                -webkit-font-smoothing: inherit;
            }

            h1, h2, h3, h4, h5, h6, p, figure {
                margin: 0;
            }

            body, input, textarea, select, button {
                font-size: 12px;
                font-family: sans-serif;
            }
        </style>
    </head>
    <body>
        ${e}
        <script type="module">
            let height = 0

            function sendEmbedHeight() {
                window.parent.postMessage({
                    embedHeight: height
                }, "*")
            }

            const observer = new ResizeObserver((entries) => {
                if (entries.length !== 1) return
                const entry = entries[0]
                if (entry.target !== document.body) return

                height = entry.contentRect.height
                sendEmbedHeight()
            })

            observer.observe(document.body)

            window.addEventListener("message", (event) => {
                if (event.source !== window.parent) return
                if (event.data !== "getEmbedHeight") return
                sendEmbedHeight()
            })
        <\/script>
    <body>
</html>
`,d={...O,...t};return t.height||(d.height=c+`px`),a(`iframe`,{ref:o,style:d,srcDoc:u})}function S({html:e,style:t}){let i=n();return r(()=>{let t=i.current;if(t)return t.innerHTML=e,w(t),()=>{t.innerHTML=``}},[e]),a(`div`,{ref:i,style:{...k,...t}})}function C({html:e,style:t}){return a(`div`,{style:{...k,...t},dangerouslySetInnerHTML:{__html:e}})}function w(e){if(e instanceof Element&&e.tagName===`SCRIPT`){let t=document.createElement(`script`);t.text=e.innerHTML;for(let{name:n,value:r}of e.attributes)t.setAttribute(n,r);e.parentElement.replaceChild(t,e)}else for(let t of e.childNodes)w(t)}function T(){return a(`div`,{className:`framerInternalUI-componentPlaceholder`,style:{...p,overflow:`hidden`},children:a(`div`,{style:A,children:`Loading…`})})}function E({message:e,style:t}){return a(`div`,{className:`framerInternalUI-errorPlaceholder`,style:{minHeight:D(t),...p,overflow:`hidden`,...t},children:a(`div`,{style:A,children:e})})}function D(e){if(!e.height)return 200}var O,k,A,j=e((()=>{o(),c(),t(),l(),h(),d(g,{type:{type:u.Enum,defaultValue:`url`,displaySegmentedControl:!0,options:[`url`,`html`],optionTitles:[`URL`,`HTML`]},url:{title:`URL`,type:u.String,description:`Some websites don’t support embedding.`,hidden(e){return e.type!==`url`}},html:{title:`HTML`,type:u.String,displayTextArea:!0,hidden(e){return e.type!==`html`}}}),O={width:`100%`,height:`100%`,border:`none`},k={width:`100%`,height:`100%`,display:`flex`,flexDirection:`column`,justifyContent:`center`,alignItems:`center`},A={textAlign:`center`,minWidth:140}}));export{j as n,g as t};
//# sourceMappingURL=Embed.DiZ-bfHs.mjs.map