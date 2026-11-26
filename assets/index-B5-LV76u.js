(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=class{static renderHtml(e,t){document.querySelectorAll(`.`+e).forEach(e=>{e.outerHTML=t})}static renderHtml2(e,t){document.querySelectorAll(`.`+e)[0].replaceWith(t)}},t=class e{static buildTag(e=`div`,t=``,n=``,r={}){let i=Array.isArray(n)?n.filter(Boolean).join(` `):(n||``).trim(),a={...i?{class:i}:{},...r};return`<${e}${Object.entries(a).filter(([e,t])=>t!=null&&t!==!1&&t!==``).map(([e,t])=>t===!0?` ${e}`:` ${e}="${t}"`).join(``)}>${t}</${e}>`}static Img(e,t){for(var n=``,r=t.split(`,`),i=0;i<r.length;i++)n+=`<img src="`+e+r[i]+`"  />`;return n}static applyCssToHtml(t,n,r){let i=document.createElement(`template`);i.innerHTML=t.trim();let a=i.content.firstElementChild;return a?(e.#e(a,n,r),a.outerHTML):t}static#e(e,t,n){if(n){let t=n.trim().split(/\s+/).filter(Boolean);t.length&&e.classList.add(...t)}if(t){let n=t.replace(/(\d+(?:\.\d+)?)\s+(rem|px|em|%|vw|vh)\b/gi,`$1$2`);e.style.cssText+=`; ${n}`}}static getRow(e,t=``){let n=t+` row`,r=``;for(let t=0;t<e.length;t++)r+=`<div class="respitem">`+e[t]+`</div>`;return`<div class="`+n+`" >`+r+`</div>`}},n=class{static getP(e,t){return this.getHTML(`p`,e,t)}static getH1(e,t){return this.getHTML(`h1`,e,t)}static getH2(e,t){return this.getHTML(`h2`,e,t)}static getH3(e,t){return this.getHTML(`h3`,e,t)}static getDiv(e,t){return this.getHTML(`div`,e,t)}static getSpan(e,t){return this.getHTML(`span`,e,t)}static xgetLink(e,t,n={}){return this.getHTML(`a`,e,{...n,href:t})}static getHTML(e=`p`,n=``,r={}){let{align:i=`center`,variant:a=``,href:o=null,...s}=r,c=[a,i===`left`?`left-align`:``].filter(Boolean).join(` `);return t.buildTag(e,n,c,{href:o,...s})}static create(e=`p`,t=``,n={}){let r=this.getHTML(e,t,n);return new DOMParser().parseFromString(r,`text/html`).body.firstElementChild}static getH1Hero(e,t={}){return this.getH1(e,{...t,variant:`hero`})}static getPHero(e,t={}){return this.getP(e,{...t,variant:`hero`})}static getH1p(e,t,n={}){return this.getH1(e,n)+this.getP(t,n)}static getH2p(e,t,n={}){return this.getH2(e,n)+this.getP(t,n)}},r=class extends n{static getH1Hero(e,t={}){return this.getH1(e,{...t,variant:`hero`})}static getPHero(e,t={}){return this.getP(e,{...t,variant:`hero`})}static getH2Hero(e,t={}){return this.getH2(e,{...t,variant:`hero`})}},i=class e{constructor(){}static getHtml(e,t=`i`,n=``){let r=e;r===`envelop`&&(r=`envelope`);let i=`icon-`+r;n!=null&&n!==``&&(i=i+` `+n);let a=t!=null&&t!==``?t:`i`;return`<`+a+` class="`+i+`"></`+a+`>`}static Create(t,n=`i`,r=``){let i=e.getHtml(t,n,r);return new DOMParser().parseFromString(i,`text/html`).body.firstElementChild}},a=class{static getHTML(e=[],t={}){return`<div class="accordion${t.className?` ${t.className}`:``}">\n${e.map((e,t)=>{let n=e.id||t,a=`faq-question-${n}`,o=`faq-answer-${n}`,s=!!e.defaultOpen;return`
          <button class="container${s?` active`:``}" type="button" id="${a}" aria-expanded="${s}" aria-controls="${o}">
            ${r.getP(e.question)}
            <span class="faq-icons" aria-hidden="true">
              ${i.getHtml(`plus`,`span`)}
              ${i.getHtml(`minus`,`span`)}
            </span>
          </button>
          <div class="panel" id="${o}" role="region"${s?``:` hidden`}>
            ${r.getP(e.answer)}
          </div>
        `.trim()}).join(`
`)}\n</div>`}static init(e=document){(typeof e==`string`?document.querySelector(e):e).querySelectorAll(`.accordion .container`).forEach(e=>{let t=e.nextElementSibling,n=e.classList.contains(`active`);e.classList.toggle(`active`,n),e.setAttribute(`aria-expanded`,String(n)),t.hidden=!n,e.addEventListener(`click`,()=>{let n=e.classList.toggle(`active`);e.setAttribute(`aria-expanded`,String(n)),t.hidden=!n})})}static create(e=[],t={}){let n=this.getHTML(e,t),r=document.createElement(`template`);r.innerHTML=n.trim();let i=r.content.firstElementChild;return this.init(i),i}},o=class{static getButtonsHTML(e=[],n={}){let{navClass:r=`tab`}=n,i=this.#e(e),a=e.map((e,n)=>{let r=n===i?`tablinks active`:`tablinks`;return t.buildTag(`button`,e.label||e.id,r,{type:`button`,"data-tab":e.id})}).join(`
  `);return t.buildTag(`div`,`\n  ${a}\n`,r)}static getPanelsHTML(e=[],r={}){let i=this.#e(e);return e.map((e,r)=>{let a=r===i,o=e.title?n.getH3(e.title):``,s=typeof e.content==`string`&&!e.content.trimStart().startsWith(`<`)?n.getP(e.content):e.content;return t.buildTag(`div`,`\n  ${o}\n  ${s}\n`,`tabcontent`,{id:e.id,style:a?`display: block;`:`display: none;`,hidden:!a})}).join(`

`)}static getHTML(e=[],n={}){let{createButtons:r=!0,className:i=``}=n,a=[r?this.getButtonsHTML(e,n):``,this.getPanelsHTML(e,n)].filter(Boolean).join(`

`),o=[i].filter(Boolean).join(` `);return o?t.buildTag(`div`,`\n${a}\n`,o):a}static init(e=document,t={}){let n=typeof e==`string`?document.querySelector(e):e;if(!n)return;let r=t.buttonSelector||`.tablinks, [data-tab]`,i=t.panelSelector||`.tabcontent`,a=n.querySelectorAll(r),o=n.querySelectorAll(i),s=e=>{let t=e.getAttribute(`data-tab`);a.forEach(t=>{let n=t===e;t.classList.toggle(`active`,n),t.setAttribute(`aria-selected`,String(n)),t.tabIndex=n?0:-1}),o.forEach(e=>{let n=e.id===t;e.style.display=n?`block`:`none`,e.hidden=!n})};a.forEach(e=>{e.addEventListener(`click`,()=>s(e)),e.addEventListener(`keydown`,t=>{let n=Array.prototype.indexOf.call(a,e),r;if(t.key===`ArrowRight`)r=(n+1)%a.length;else if(t.key===`ArrowLeft`)r=(n-1+a.length)%a.length;else if(t.key===`Home`)r=0;else if(t.key===`End`)r=a.length-1;else return;t.preventDefault(),a[r].focus(),s(a[r])})})}static#e(e){let t=e.findIndex(e=>e.defaultOpen);return t>=0?t:0}},s=class{static getLink(e,t,n={}){return this.getHTML(`a`,e,{...n,href:t})}static getHTML(e=`a`,n=``,r={}){let{className:a=``,href:o=null,icon:s=null,iconTag:c=`span`,...l}=r,u=``;if(s){let e=typeof s==`string`?s:s.name,t=typeof s==`object`&&s.tag?s.tag:c;u=i.getHtml(e,t)}let d=`${u}${n}`,f={href:o,...l};return t.buildTag(e,d,a,f)}},c=class extends t{constructor(){}static getNav(){return`<nav class="nav"><div class="links">${[s.getLink(`Home`,`#home`),s.getLink(`Services`,`#service`),s.getLink(`Testimonials`,`#testimony`),s.getLink(`FAQ`,`#faqSect`)].join(``)}</div></nav>`}static getBrand(){return`<p class="brand" href="#home" class="brand-text">CRAFTYMON</p>`}static GetActionBtn(e=`emlbtn`,t=`action`){return`
        <button id="${e}"  class="${t}" >
        ${i.getHtml(`envelop`,`span`)} 
        hellocraftymon@gmail.com</button>
        `}},l=class{constructor(e={}){this.FactorySettings(),e&&Object.keys(e).length>0&&this.ModifySettings(e)}FactorySettings(){}ModifySettings(e={}){}static display(e,t){return`
      <waterfall-gallery>
        ${c.Img(e,t)} 
     </waterfall-gallery>
        `}},u=class{numClm_Int;responsive_Bool;ratio_Str;valignItem_Str;justify_Str;sticker_Str;items_Arr;constructor(){this.FactorySettings()}FactorySettings(){this.numClm_Int=4,this.responsive_Bool=!0,this.ratio_Str=`1111`,this.valignItem_Str=`top`,this.justify_Str=`stretch`,this.sticker_Str=`Section Header`,this.items_Arr=[];for(let e=1;e<=this.numClm_Int;e+=1)this.items_Arr.push(`<p>Item `+e+`</p>`)}Modify_settings(e,t,n,r,i){this.numClm_Int=e,this.responsive_Bool=t,this.ratio_Str=n,this.valignItem_Str=r,this.justify_Str=i}SetSticker(e){this.sticker_Str=e}AddItem(e){this.items_Arr.push(e)}ClearItems(){this.items_Arr=[]}CreateSticker(){return this.sticker_Str===``?``:`<p class="sticker">`+this.sticker_Str+`</p>`}CreateItems(){let e=``;for(let t=0;t<this.items_Arr.length;t+=1){let n=this.items_Arr[t];e=e+`<div class="vrespitem">`+n+`</div>
`}return e}Create(){let e=`respLayout`;this.numClm_Int>0&&(e=e+` col`+this.numClm_Int),this.ratio_Str!==``&&(e=e+` ratio`+this.ratio_Str),this.valignItem_Str===`top`&&(e+=` valign-top`),this.justify_Str===`stretch`?e+=` stretch`:this.justify_Str===`left`&&(e+=` align-left`);let t=``;return t+=`<section>
`,t=t+`  `+this.CreateSticker()+`
`,t=t+`  <div class="`+e+`">
`,t+=this.CreateItems(),t+=`  </div>
`,t+=`</section>`,new DOMParser().parseFromString(t,`text/html`).body.firstElementChild}},d=class{constructor(){}static testimony(e){return`<img src="`+e+`" class="Testimony" />`}},f=class extends u{constructor(){super(),this.numClm_Int=4,this.responsive_Bool=!0,this.ratio_Str=`1111`,this.valignItem_Str=`top`,this.justify_Str=`stretch`}Modify_settings(e,t,n,r,i){let a=(e,t)=>e==null||e===``?t:e;this.numClm_Int=a(e,this.numClm_Int),this.responsive_Bool=a(t,this.responsive_Bool),this.ratio_Str=a(n,this.ratio_Str),this.valignItem_Str=a(r,this.valignItem_Str),this.justify_Str=a(i,this.justify_Str)}},p=class e{static getAsciiArt(){var e=`
<pre >
 _   _ _____ _     _     ___    
| | | | ____| |   | |   / _ \\ 
| |_| |  _| | |   | |  | | | |  
|  _  | |___| |___| |__| |_| |  
|_| |_|_____|_____|_____\\___/
</pre>
`,t=`

<pre >
__        _____  ____  _     ____  
\\ \\      / / _ \\|  _ \\| |   |  _ \\ 
 \\ \\ /\\ / / | | | |_) | |   | | | |
  \\ V  V /| |_| |  _ <| |___| |_| |
   \\_/\\_/  \\___/|_| \\_\\_____|____/
</pre>
    `;return e=c.applyCssToHtml(e),t=c.applyCssToHtml(t),c.getRow([e,t],`ascii`)}static getTechStackInfo(){var e=``;return e+=`<tagged-txt>Html5</tagged-txt>`,e+=`<tagged-txt>CSS</tagged-txt>`,e+=`<tagged-txt>Bootstrap</tagged-txt>`,e+=`<tagged-txt>Jquery</tagged-txt>`,e+=`<tagged-txt>Javascript</tagged-txt>`,e+=`<tagged-txt>Haxe</tagged-txt>`,e+=`<tagged-txt>Zim</tagged-txt>`,e+=`<tagged-txt>Vue</tagged-txt>`,e+=`<tagged-txt>Unity</tagged-txt>`,e+=`<tagged-txt>PlayerIO</tagged-txt>`,e+=`<tagged-txt>Photon</tagged-txt>`,e+=`<tagged-txt>CodeIgniter</tagged-txt>`,e+=`<tagged-txt>Laravel</tagged-txt>`,e+=`<tagged-txt>Google Firebase</tagged-txt>`,e+=`<tagged-txt>MySQL</tagged-txt>`,e+=`<tagged-txt>Wordpress</tagged-txt>`,e+=`<tagged-txt>Elementor</tagged-txt>`,e}static copyeml(){let t=document.getElementById(`emlbtn`),n=document.getElementById(`emlbtnfooter`);!t||!n?console.error(`Email copy controls were not found.`):(t.addEventListener(`click`,()=>e.copyBtnClicked(t)),n.addEventListener(`click`,()=>e.copyBtnClicked(n)))}static async copyBtnClicked(e){let t=e.innerHTML;try{await navigator.clipboard.writeText(e.textContent.trim()),e.textContent=`Copied!`,setTimeout(()=>{e.innerHTML=t},2e3)}catch(e){console.error(`Failed to copy:`,e)}}},m=class{static getAssetPath(){return`/src/assets/images/`}static getWaterfallImages(){return`bike-jump-3.png,chest.jpg,find-objects.png,memory-1.jpg,number-sequence-1.png,pic-slide-math.jpg,roulette-games.jpg,sliding-blocks-puzzle-game.jpg`}};document.addEventListener(`click`,function(e){let t=e.target instanceof Element?e.target.closest(`.carousel-btn`):null;if(!t)return;let n=t.closest(`.carousel-wrapper`),r=n&&n.querySelector(`.carousel-track`),i=t.classList.contains(`next`)?1:t.classList.contains(`prev`)?-1:0;if(!r||i===0)return;let a=r.querySelector(`.carousel-card`);if(!a)return;let o=parseFloat(getComputedStyle(r).columnGap)||0;r.scrollBy({left:i*(a.getBoundingClientRect().width+o),behavior:`smooth`})}),class t extends e{static factorySettings(){document.documentElement.setAttribute(`data-theme`,`portfolio`),t.renderActionBtn(),t.renderGotoPortfolioBtn(),t.serviceSection(),t.renderWaterfallGallery(),t.howDoesItWork(),t.faqSection(),t.testimonySection(),t.renderHeaderSection(),t.renderFooterSection(),t.renderCardList(),t.renderWelcomeTextContent(),t.renderPortfolioSection(),p.copyeml()}static renderGotoPortfolioBtn(){let e=s.getLink(`View Full Portfolio`,`#portfolio`,{className:`pill`,icon:`laptop`,iconTag:`span`});t.renderHtml(`renderGotoPortfolioBtn`,e)}static renderActionBtn(){let e=c.GetActionBtn(`emlbtn`);t.renderHtml(`renderActionBtn`,e)}static renderHeaderSection(){let e=c.getRow([c.getBrand(),c.getNav()]);t.renderHtml(`render-header-section`,e)}static getCardHtml(e,t,n,a){return`
                    <div class="card col1">
                        
                            <div class="vitem">
                              <h2> ${i.getHtml(a,`span`)+e} </h2>
                                ${r.getP(t)}
                            </div>
                                                   
                      </div>
    `}static getStickerHtml(e){return`
      <p class="sticker">${e}</p>
      `}static serviceSection(){let e=new f;e.Modify_settings(),e.SetSticker(`Services`),e.ClearItems();var n=`Consultancy & Demo`,r=`Consult with me on technical matters - usually free, with paid work available for longer or more complex engagements.`,i=`Learn More >`;e.AddItem(t.getCardHtml(n,r,i,`laptop`)),n=`App Development`,r=`I develop frontend and backend applications using technologies including JavaScript, Haxe, ZIM, PHP, Laravel.`,e.AddItem(t.getCardHtml(n,r,i,`code`)),n=`Game Development`,r=`I specialize in game development and code games as per your requirements`,e.AddItem(t.getCardHtml(n,r,i,`gamepad`)),n=`Conversion`,r=`I can convert games from one technology into another. For example javascript to unity or vice versa`,e.AddItem(t.getCardHtml(n,r,i,`film`));let a=e.Create();a.id=`service`,t.renderHtml2(`render-service-section`,a)}static getTechCarouselHtml(e,t){return`
        <div class="carousel-wrapper" role="region" aria-label="${e} projects">
          <button class="carousel-btn prev" type="button" >&larr;</button>
          <div class="carousel-track" tabindex="0" aria-label="${e} projects">
            ${t.map((t,n)=>`
        <div class="carousel-card" role="group" aria-label="${e} project ${n+1}">
          <img src="/src/assets/images/${t}" alt="${e} project ${n+1}">
        </div>
      `).join(``)}
          </div>
          <button class="carousel-btn next" type="button" >&rarr;</button>
        </div>
      `}static renderPortfolioSection(){r.getP(`Note: Some screenshots may represent similar work rather than the actual project. This is to respect client NDAs and requests to keep their project content private.`);let e=[`Games`,`Apps`,`Websites`,`Utilities`],n=[[`memory-2.jpg`,`board-game-1.jpg`,`board-game-2.jpg`,`bike-game-1.jpg`,`mp-casino-card-games.jpg`,`simon.jpg`],[`quiz.jpg`,`lucky-chest.jpg`,`todolist.jpg`,`num-paint.png`,`simulation2.png`],[`website-1.jpg`,`website-2.jpg`,`wp-news-mag.jpg`,`wp-news-mag2.jpg`],[`audio-player.jpg`,`custom-video-player.jpg`,`geometry-tools-1.png`,`piano-app.png`]],i=[];for(let r=0;r<e.length;r++){let a=e[r],o=r===0;i.push({id:a,content:t.getTechCarouselHtml(a,n[r]),defaultOpen:o})}let a=``;for(let e=0;e<i.length;e++){let t=i[e],n=e===0;a+=`
          <tagged-txt 
            class="tablinks${n?` active`:``}" 
            role="tab"
            aria-selected="${n?`true`:`false`}" 
            tabindex="${n?`0`:`-1`}"
            data-tab="${t.id}" 
            aria-controls="${t.id}">
            ${t.id}
          </tagged-txt>
        `}let s=t.getStickerHtml(`Portfolio`),c=o.getHTML(i,{createButtons:!1}),l=`
        <section id="portfolio" class="tech-section">
          ${s}

          <div class="row ">

            <div class="respitem   tabcontent--small">
                <div class="row portfolio-tab-list" role="tablist" aria-label="Portfolio technologies">
                  ${a}
                </div>
            </div>

            <div class="respitem tabcontent--large">
                  ${c}
                </div>


          </div>

        </section>
      `;t.renderHtml(`renderTechSection`,l),o.init(`#portfolio`,{buttonSelector:`[role="tab"]`})}static renderWelcomeTextContent(){let e=` 
        ${t.getStickerHtml(`Portfolio`)}
        ${p.getAsciiArt()}
        ${r.getH1Hero(`WELCOME TO MY </br>PORTFOLIO`)}
        ${r.getPHero(`I have over 18 years of experience in IT industry, working with big and small brands, businesses, teachers, tutors, book-writers, influencers, and bloggers. I specialize in game development for mobile, web, and desktop platforms.`)}  

        `;t.renderHtml(`renderWelcomeTextContent`,e)}static renderWaterfallGallery(){let e=l.display(m.getAssetPath(),m.getWaterfallImages());t.renderHtml(`renderWaterfallGallery`,e)}static howDoesItWork(){var e={variant:`left-align`};let n=`
        <section class=" how-work-section">
        <p class="sticker"> How it works?  </p>

        <div class="respLayout col4 ratio1111 fillColFirst stretch how-steps">
          <div class="vrespitem"><p class="step-number">Step-1</p></div>
          <div class="vrespitem ">
            ${r.getH2p(`Brief`,`Share your project requirements and expectations via email or your preferred freelancing platform.`,e)} 
          </div>

          <div class="vrespitem step-number"><p  class="step-number">Step-2</p></div>
          <div class="vrespitem ">
            ${r.getH2p(`Proposal & Estimate`,`I will review your requirements, assess the scope of work, and provide a project estimate.`,e)} 
          </div>

          <div class="vrespitem step-number"><p  class="step-number">Step-3</p></div>
          <div class="vrespitem ">
                  ${r.getH2p(` Project Initiation`,`Once the proposal is approved, we will officially kick off the project.`,e)} 
          </div>

          <div class="vrespitem step-number"><p  class="step-number">Step-4</p></div>
          <div class="vrespitem ">
                      ${r.getH2p(`Delivery & Approval`,`I will demonstrate the completed work for your review. Once you are satisfied and approve the final output, we'll mark the project as complete.`,e)} 
          </div>
        </div>
        
    </section>   
    `;t.renderHtml(`render-how-does-it-work-section`,n)}static faqSection(){let e=`
      <section id="faqSect" class="respLayout">

      <p class="sticker"> F.A.Q </p>
          <div class="col1 stretch">
            <div class="vrespitem">
            ${a.getHTML([{id:`services`,question:`What services do you offer?`,answer:`I offer app, website, and game development, porting/conversion, and technical consultancy.`,defaultOpen:!0},{id:`pricing`,question:`How do you charge for projects?`,answer:`Pricing is generally project-based or milestone-based, depending on the scope and requirements of the project.`},{id:`time`,question:`How long does it usually take to complete a project?`,answer:`The timeline depends on the project's requirements and complexity. I generally break down the work into smaller tasks, each taking no longer than a month. The proposed timeline and milestones are shared and discussed with you before the work begins.`},{id:`examples`,question:`Where can I find examples of your previous work?`,answer:`You can find examples of different types of work in the portfolio section. However, it's not possible to showcase everything there. Feel free to contact me and share your project requirements. If I have relevant examples, I'll be happy to share them with you.`},{id:`immediate`,question:`Can you start working on my project immediately?`,answer:`In most cases, an immediate start isn't possible. I usually have ongoing commitments, and every new project requires some initial discussion and planning. We need to discuss the requirements, finalize the scope, and get everything agreed upon and approved by both parties before work can begin.`}])}
            </div>
          </div>

    </section>

    `;t.renderHtml(`render-faq-section`,e),a.init(`#faqSect`)}static getTestimony(e){return`
                  <div class="card col1">
                    ${d.testimony(`/src/assets/images/`+e+`.png`)}
                      <div class="vitem">
                     
                        
                      </div>
                  </div>

                      `}static testimonySection(){let e=`
      <section id="testimony"  >
        
      <p class="sticker"> Testimony  </p>
        
      <div class="respLayout col4 ratio1111 stretch">
                  
        <div class="vrespitem span4">
                <p>
          I have been a professional for 5 years in various IT companes working for games and websites. And later I started freelancing. I have around 18 years of experience as freelancer. Have completed hundreds of projects either independently or via freelancing platforms.  
                </p>
              </div>  
            <div class="vrespitem">
                ${t.getTestimony(`r1`)}
            </div>

            <div class="vrespitem">

                ${t.getTestimony(`r2`)}

            </div>
            <div class="vrespitem">

                ${t.getTestimony(`r3`)}
            </div>

            <div class="vrespitem">
                
                ${t.getTestimony(`r4`)}

            </div>

    </div>
      </section>
    `;t.renderHtml(`render-testimony-section`,e)}static renderFooterSection(){let e=`

    <div class="respLayout col4 ratio1111 stretch">
    
        <div class="vrespitem center">
            <div class="col">
            <span class="footer-brand-name">CRAFTYMON</span>
            ${r.getP(`Independent development and creative services, backed by more than 18 years in IT.`)}
            </div>
        </div>

        <div class="vrespitem center">
            <div class="col" >
            <h2>Explore</h2>
            ${s.getLink(`Home`,`#home`)}
            ${s.getLink(`Services`,`#service`)}
            ${s.getLink(`Testimonials`,`#testimony`)}
            ${s.getLink(`FAQ`,`#faqSect`)}
            </div>
        </div>

          <div class="vrespitem center">
              <div class="col">
              <h2>Services</h2>
              ${s.getLink(`Technical Consultancy`)}
              ${s.getLink(`App development`)}
              ${s.getLink(`Game development`)}
              ${s.getLink(`Conversion`)}
              </div>
          </div>

          <div class="vrespitem center">
              <div class="col">
              <h2>Get in touch</h2>
              <p>Have a project in mind? Let's talk.</p>
              ${c.GetActionBtn(`emlbtnfooter`,`action footermod`)} 
              </div>
          </div>

    </div>
    `;t.renderHtml(`render-footer-section`,`<footer>`+e+`</footer>`)}static renderFreelanceProfileCard(e){return`<img  src="/src/assets/${e}.svg" alt="${e} profile" />`}static renderCardList(){let e=c.getRow([t.renderFreelanceProfileCard(`fiverr`),t.renderFreelanceProfileCard(`pph`),t.renderFreelanceProfileCard(`upwork`)],`freelanceplatformlogo`);t.renderHtml(`renderCardList`,e)}}.factorySettings();