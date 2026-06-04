import{u as c}from"./Flj6v5Zy.js";function m(){c({link:[{key:"intl-tel-input-css",rel:"stylesheet",href:"/assets/css/intlTelInput.min.css"}],script:[{key:"libphonenumber-js",src:"/assets/js/libphonenumber-js.min.js",async:!0,type:"text/javascript"},{key:"intl-tel-input-utils",src:"/assets/js/utils.min.js",async:!0,type:"text/javascript"},{key:"intl-tel-input-js",src:"/assets/js/intlTelInput.min.js",async:!0,type:"text/javascript"}]})}const u=(e,t)=>{const o=e?.bgImage?.trim()||"",n=e?.mobileBgImage?.trim()||"",s=!!e?.mobileBgImageDeleted;return n||(s?"":o)},r=(e,t=!1)=>e?`background-image: url('${e}')${t?" !important":""};
background-size: cover;
background-repeat: no-repeat;
background-attachment: fixed;
background-position: top center;`:`background-image: none !important;
background-attachment: initial;
background-size: initial;
background-repeat: initial;
background-position: initial;`,g=(e,t)=>{const o=t?.bgImage?.trim?.()||"",n=t?.mobileBgImage?.trim?.()||"",s=t?.mobileBgImageDeleted===!0,a=r(o);let i="";return n?i=r(n,!0):s?i=r(""):i=a,`
${e} {
  ${a}
}
@media screen and (max-width: 1024px) {
  ${e} {
    ${i}
  }
}`};export{g as b,u as g,m as u};
