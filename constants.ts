// Raw HTML strings for the ads provided. 
// Note: We use iframes to render these safely within React to prevent script conflicts.

export const AD_CODES = {
  // Script: prototypesorting.com/f39f9ab9522ca9c70f6de8516e53b8ce/invoke.js
  BANNER_INVOKE: `
    <div id="container-f39f9ab9522ca9c70f6de8516e53b8ce"></div>
    <script async="async" data-cfasync="false" src="//prototypesorting.com/f39f9ab9522ca9c70f6de8516e53b8ce/invoke.js"></script>
  `,
  
  // Script: atOptions 468x60
  BANNER_468: `
    <script type="text/javascript">
      atOptions = {
        'key' : '08358c12212fecbb1a5338067a9a989f',
        'format' : 'iframe',
        'height' : 60,
        'width' : 468,
        'params' : {}
      };
    </script>
    <script type="text/javascript" src="//prototypesorting.com/08358c12212fecbb1a5338067a9a989f/invoke.js"></script>
  `,

  // Script: data527.click responsive ins
  NATIVE_RESPONSIVE: `
    <ins style="width: 300px;height:250px; display:block; margin:0 auto;" data-width="300" data-height="250" class="t1df6dc239f" data-domain="//data527.click" data-affquery="/6f291d419f1fe7ec0d93/1df6dc239f/?placementName=default"></ins>
    <script src="//data527.click/js/responsive.js" async></script>
  `,

  // One of the data527 scripts
  SCRIPT_1: `<script type="text/javascript" src="//data527.click/3079dd866383e7b563b3/b729c8ed44/?placementName=default"></script>`,
  
  // Another data527 script
  SCRIPT_2: `<script type="text/javascript" src="//data527.click/4170ad1d28285d341b7b/874c0854c1/?placementName=default"></script>`,

  // Direct Link
  DIRECT_LINK_URL: "https://prototypesorting.com/e6j1e3a44k?key=47288c424a161ac46e9ce6d414297b43"
};