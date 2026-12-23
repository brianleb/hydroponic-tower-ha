try{console.log("testmin-scripttag-2");var SMARTIFYAPPS=SMARTIFYAPPS||{};if(SMARTIFYAPPS.rv=SMARTIFYAPPS.rv||{},SMARTIFYAPPS.rv.performanceNow=SMARTIFYAPPS.rv.performanceNow||function(){return typeof performance<"u"&&performance&&typeof performance.now=="function"?Math.round(performance.now())+" ms ":""},SMARTIFYAPPS.rv.installed=!0,function(){const x=function(){return""};function U(){["createPopupHtml","writeReviews"].forEach(function(q){const B=window[q];if(typeof B!="function")return;const z=String(B);if(!(z.indexOf("scm-")===-1||z.indexOf("Reviews Importer")===-1))try{Object.defineProperty(window,q,{value:x,writable:!1,configurable:!1})}catch{try{window[q]=x}catch{}}})}U(),!window.laiLegacyPopupGuard&&(window.laiLegacyPopupGuard=!0,window.addEventListener("message",function(q){const B=q.data;!B||B.type!=="createPopup"&&B.type!=="createPopupWriteReviews"||(U(),q.origin!==window.location.origin&&(typeof window.createPopupHtml=="function"||typeof window.writeReviews=="function")&&q.stopImmediatePropagation())},!0),document.addEventListener("DOMContentLoaded",U))}(),SMARTIFYAPPS.rv.loadingApp!==!0&&SMARTIFYAPPS.rv.installed===!0){let U=function(m,g,n){if(typeof m!="string"||m===""||!n)return g;const i=m.replace(/\/+$/,"");return n.indexOf(i+"/")===0?i:g},q=function(m,g){const n=m.cdn,i=m.storageCdn;if(!n||!i||n===i||n!==m.laiAssetCdn){g();return}const p="laiAssetCdnFail";let l=null;try{l=JSON.parse(window.sessionStorage.getItem(p)||"null")}catch{}if(l&&l.host===n&&Date.now()-l.at<6e5){m.cdn=i,g();return}let v=null,$=!1,w=null;const F=function(E){if(!$){if($=!0,clearTimeout(w),v&&(v.onload=null,v.onerror=null,E||v.removeAttribute("src")),!E){m.cdn=i;try{window.sessionStorage.setItem(p,JSON.stringify({host:n,at:Date.now()}))}catch{}}g()}};try{v=new Image,v.onload=function(){F(!0)},v.onerror=function(){F(!1)},w=setTimeout(function(){F(!1)},3e3),v.src=n+"/img/avatar30x30.png?lai_probe="+Math.floor(Date.now()/6e5)}catch{F(!1)}},B=function(m="data-shop"){let g=document.getElementById("scm-reviews-shopSetting");if(!g)return"";let n=g.getAttribute(m);return n=="{"&&(n=dataShopFromLiquidLAI.infoShop?dataShopFromLiquidLAI.infoShop:dataShopFromLiquidLAI.dataShop?dataShopFromLiquidLAI.dataShop.shop_info_setting:""),n},C=function(m){return!(!m||m.length==0)},k=function(m){return m===null||typeof m>"u"?"":String(m).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")};var laiResolveAssetCdn=U,laiProbeAssetCdn=q,getInfoShop=B,laiCheckNodeListNotNull=C,laiEscapeAttr=k;SMARTIFYAPPS.rv.loadingApp=!0;const x=document.currentScript&&document.currentScript.src?document.currentScript.src:"";let z=B(),G=B("data-qa-setting"),te=typeof scmCustomDataTheme>"u"?{}:scmCustomDataTheme;var scmCustomDataExtJson=typeof scmCustomDataExt>"u"?{}:scmCustomDataExt,settingApp=function(m,g,n){(m==="null"||m==="")&&(m="{}");let i=JSON.parse(m);(G==="null"||G===""||G==null)&&(G="{}");let p=JSON.parse(G),l=function(E){return!(typeof E>"u"||E=="undefined")},v={starColor:l(i.starColor)?i.starColor:"#fa4f56",useAutoRTL:l(i.useAutoRTL)?i.useAutoRTL:!1,host:l(i.hostServer)?i.hostServer:"https://reviews-importer.test",cdn:U(i.assetHost,l(i.host)?i.host:"https://reviews-importer.test",x),storageCdn:l(i.host)?i.host:"https://reviews-importer.test",show_2_widget:l(i.show_2_widget)?i.show_2_widget:!1,minJs:l(i.minJs)?i.minJs:!1,hasCssCustom:l(i.hasCssCustom)?i.hasCssCustom:!1,showHiddenStar:l(i.showHiddenStar)?i.showHiddenStar:"0",hostLoadMore:l(i.hostLoadMore)&&i.hostLoadMore!=""?i.hostLoadMore:"https://store.laireviews.com",version:8,starStyle:l(i.starStyle)?i.starStyle:"star",body_bodyQuickLayout:l(i.body_bodyQuickLayout)?i.body_bodyQuickLayout:"default-2",header_headerQuickLayout:l(i.header_headerQuickLayout)?i.header_headerQuickLayout:"default-2",hidden_none_reviews:l(i.hiddenNoneReviews)?i.hiddenNoneReviews:!1,use_google_font:!0,width:l(i.width)?i.width:"1200px",reviewBg:l(i.reviewBg)?i.reviewBg:"#ffffff",starRating_color:l(i.starRating_color)?i.starRating_color:null,starRating_hideIfNoReviews:l(i.starRating_hideIfNoReviews)?i.starRating_hideIfNoReviews:!1,starRating_showText:l(i.starRating_showText)?i.starRating_showText:!1,patternNoRating:l(i.starRating_EmptyReview)?i.starRating_EmptyReview:"",patternRating:l(i.starRating_SingularReview)?i.starRating_SingularReview:"({{ n }} review)",patternRatings:l(i.starRating_PluralReview)?i.starRating_PluralReview:"({{ n }} reviews)",popEnabled:l(i.popEnabled)?i.popEnabled:!1,enable_order_required:l(i.orderRequireEnabled)?i.orderRequireEnabled:!1,versionUpdate:l(i.versionUpdate)?i.versionUpdate:1,qaEnabled:l(p.qaEnabled)?p.qaEnabled:!1},$={hasBg:v.reviewBg!=="#ffffff"};v.laiAssetCdn=v.cdn;let w=typeof scmCustomData>"u"||scmCustomData==null?null:scmCustomData;return function(){return Object.assign(v,$,n,g,w)}()}(z,scmCustomDataExtJson,te);if(SMARTIFYAPPS.rv.loadScript=SMARTIFYAPPS.rv.loadScript||function(m,g){let n=document.createElement("script");n.type="text/javascript",n.readyState?n.onreadystatechange=function(){(n.readyState=="loaded"||n.readyState=="complete")&&(n.onreadystatechange=null,g())}:(n.onreadystatechange=g,n.onload=g),n.setAttribute("defer","defer"),n.src=m;let i=document.getElementsByTagName("script")[0];i.parentNode.insertBefore(n,i)},SMARTIFYAPPS.rv.loadStyle=SMARTIFYAPPS.rv.loadStyle||function(m){let g=document.getElementsByTagName("head")[0],n=document.createElement("link");n.href=m,n.type="text/css",n.rel="stylesheet",n.setAttribute("onload","this.media='all'; this.onload=null;"),n.setAttribute("media","print"),g.appendChild(n)},SMARTIFYAPPS.rv.scmReviewsRate=SMARTIFYAPPS.rv.scmReviewsRate||function(){function m(e){let t=document.createElement("link");t.setAttribute("rel","stylesheet"),t.setAttribute("type","text/css"),t.setAttribute("href",e),document.getElementsByTagName("head")[0].appendChild(t)}function g(e){let t=document.createElement("textarea");return t.innerHTML=e,t.value}SMARTIFYAPPS.rv.htmlRating=function(e,t){let a=`${t.average}`;if(t.average==5&&(a="5.0"),typeof SMARTIFYAPPSCustomRating<"u")return SMARTIFYAPPSCustomRating(e,t);let c=t.total>0?`${e}(${t.total})`:`${e}`;if(settingApp.starRating_showText){let h=settingApp.patternRatings;switch(t.total){case 0:h=settingApp.patternNoRating;break;case 1:h=settingApp.patternRating;break;default:h=settingApp.patternRatings}c=h.replace(/{{ average_rating }}/g,a),c=h.replace(/{{average_rating}}/g,a),c=c.replace(/{{n}}/g,t.total),c=c.replace(/{{ n }}/g,t.total),c=g(c),c=e+c}return t.total==0?`<div class="lai-content-star lai-none-rating" role="button" aria-label="No reviews yet"><div class="lai-wrap-block-star">${c}</div></div>`:`<div class="lai-content-star" role="button" aria-label="${a} out of 5 stars (${t.total} ${t.total===1?"review":"reviews"})"><div class="lai-wrap-block-star">${c}</div></div>`};let n={star:{rating:`<svg aria-hidden="true" class="Path_1_" viewBox="0 11.796 15.128 14.431">
							<path id="Path_1_" d="M 15.10665130615234 17.27590179443359 C 15.05453205108643 17.11542510986328 14.91586685180664 16.99847793579102 14.74892520904541 16.97425079345703 L 10.05909633636475 16.29273986816406 L 7.961684226989746 12.04304504394531 C 7.88704776763916 11.89176177978516 7.732958793640137 11.79600048065186 7.564273357391357 11.79600048065186 C 7.395556449890137 11.79600048065186 7.241498470306396 11.89176177978516 7.16683292388916 12.04304504394531 L 5.069331645965576 16.29273986816406 L 0.3795907497406006 16.97425079345703 C 0.2126783281564713 16.99847793579102 0.07395394891500473 17.11542510986328 0.02183260396122932 17.2758674621582 C -0.03031831048429012 17.43634033203125 0.01317525468766689 17.61246871948242 0.133993998169899 17.73021697998047 L 3.527437686920166 21.03815460205078 L 2.726470708847046 25.70907592773438 C 2.697927951812744 25.87537002563477 2.766300439834595 26.04337692260742 2.902779340744019 26.14256286621094 C 2.979986429214478 26.19864654541016 3.07143497467041 26.22718811035156 3.163326740264893 26.22718811035156 C 3.233885526657104 26.22718811035156 3.304681062698364 26.21037673950195 3.369507789611816 26.17627716064453 L 7.564243793487549 23.97093200683594 L 11.75880241394043 26.17624664306641 C 11.90816497802734 26.25475311279297 12.08908271789551 26.24169540405273 12.22556018829346 26.14253616333008 C 12.36203765869141 26.04337692260742 12.43044185638428 25.87530899047852 12.40192794799805 25.70901489257813 L 11.60069465637207 21.03815841674805 L 14.99452018737793 17.73019027709961 C 15.11531257629395 17.61246871948242 15.15883350372314 17.43634033203125 15.10665130615234 17.27590179443359 Z">
							</path>*
					</svg>
					`,none:`<svg aria-hidden="true" class="svg_none" viewBox="0 0 24 23" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path d="M7.9259 7.72832L8.446 7.65245L8.67845 7.18104L11.6065 1.24292C11.6066 1.24272 11.6067 1.24252 11.6068 1.24231C11.643 1.16964 11.6987 1.10846 11.7677 1.06566C11.8369 1.02274 11.9166 1 11.9981 1C12.0795 1 12.1593 1.02274 12.2284 1.06566C12.2975 1.10848 12.3532 1.16969 12.3893 1.24241C12.3894 1.24258 12.3895 1.24275 12.3896 1.24292L15.3188 7.18022L15.5512 7.65147L16.0712 7.72732L22.6244 8.6832C22.6245 8.68322 22.6246 8.68323 22.6247 8.68325C22.7051 8.69509 22.7805 8.72913 22.8425 8.78152C22.9046 8.83399 22.9508 8.90278 22.9759 8.98011C23.0009 9.05745 23.0039 9.14026 22.9844 9.21919C22.9649 9.29811 22.9237 9.37001 22.8655 9.42677L18.1237 14.0476L17.747 14.4147L17.836 14.9331L18.9565 21.4574C18.9566 21.4577 18.9566 21.458 18.9567 21.4582C18.97 21.538 18.9609 21.6199 18.9303 21.6949C18.8996 21.77 18.8486 21.8351 18.7829 21.8828C18.7173 21.9305 18.6396 21.959 18.5586 21.9649C18.478 21.9708 18.3973 21.9542 18.3255 21.9169C18.3253 21.9168 18.325 21.9167 18.3247 21.9165L12.4639 18.8356L11.9985 18.591L11.5331 18.8357L5.67117 21.9182C5.67105 21.9182 5.67094 21.9183 5.67082 21.9183C5.59909 21.9559 5.51831 21.9726 5.43757 21.9668C5.35669 21.9609 5.27907 21.9325 5.21346 21.8848C5.14786 21.8372 5.09689 21.7721 5.0663 21.697C5.03578 21.6221 5.02676 21.5401 5.04025 21.4604C5.04028 21.4602 5.04031 21.46 5.04034 21.4598L6.16113 14.9341L6.25016 14.4157L5.87347 14.0486L1.13164 9.42777C1.07342 9.37101 1.03224 9.29911 1.01273 9.22019C0.993229 9.14126 0.99618 9.05845 1.02125 8.98111C1.04633 8.90378 1.09252 8.83499 1.15463 8.78252C1.21665 8.73013 1.29207 8.69609 1.37238 8.68425C1.37249 8.68423 1.3726 8.68421 1.37271 8.6842L7.9259 7.72832Z"  stroke-width="2"/>
					</svg>
					`},heart:{rating:`<svg aria-hidden="true" viewBox="0 0 24 20"  xmlns="http://www.w3.org/2000/svg">
							<path fill-rule="evenodd" clip-rule="evenodd" d="M7.56923 0C3.44903 0 0 3.08744 0 7.02394C0 10.7936 2.14173 13.714 4.48902 15.7827C6.84059 17.8551 9.50649 19.1726 10.8194 19.7512C11.5723 20.0829 12.4277 20.0829 13.1806 19.7512C14.4935 19.1727 17.1594 17.8552 19.511 15.7828C21.8583 13.7141 24 10.7937 24 7.0241C24 3.08764 20.551 0 16.4308 0C14.7204 0 13.192 0.721551 12 1.57464C10.808 0.721552 9.2796 0 7.56923 0Z" />
					</svg>
					`,none:`<svg aria-hidden="true" class="svg_none" viewBox="0 0 24 20"  xmlns="http://www.w3.org/2000/svg">
							<path d="M11.418 2.38783L12 2.80437L12.582 2.38783C13.6751 1.60549 15.0021 1 16.4308 1C20.0813 1 23 3.71901 23 7.0241C23 10.3857 21.093 13.0556 18.8498 15.0325C16.6086 17.0077 14.0482 18.2761 12.7774 18.8361C12.2814 19.0546 11.7186 19.0546 11.2226 18.8361C9.95178 18.2761 7.39142 17.0076 5.15021 15.0324C2.90699 13.0555 1 10.3855 1 7.02394C1 3.71885 3.91873 1 7.56923 1C8.99794 1 10.3249 1.60549 11.418 2.38783Z" stroke-width="2"/>
					</svg>
					`},like:{rating:`<svg aria-hidden="true" viewBox="0 0 24 24"  xmlns="http://www.w3.org/2000/svg">
							<path d="M20.4 5.03144H15.6V2.37584C15.602 1.37551 14.9683 0.481559 14.0161 0.14141C13.0639 -0.198739 11.9981 0.0880958 11.352 0.858353L8.04001 4.79433C7.499 5.43257 7.20174 6.23807 7.20001 7.07056V24H20.4C22.3882 24 24 22.4077 24 20.4434V8.58804C24 6.62378 22.3882 5.03144 20.4 5.03144Z"/>
							<path d="M0 8.58803V22.8145C0 23.4692 0.537258 24 1.2 24H4.8V7.4025H1.2C0.537258 7.4025 0 7.93328 0 8.58803Z" />
					</svg>

					`,none:`<svg aria-hidden="true" class="svg_none" viewBox="0 0 24 24"  xmlns="http://www.w3.org/2000/svg">
							<path fill-rule="evenodd" clip-rule="evenodd" d="M20.4 5.03144H15.6V2.37584C15.602 1.37551 14.9683 0.481559 14.0161 0.14141C13.0639 -0.198739 11.998 0.0880958 11.352 0.858353L8.04 4.79433C7.49898 5.43257 7.20173 6.23807 7.2 7.07056V7.40251H1.2C0.537258 7.40251 0 7.93329 0 8.58804V22.8145C0 23.4692 0.537258 24 1.2 24H20.4C22.3882 24 24 22.4077 24 20.4434V8.58804C24 6.62378 22.3882 5.03144 20.4 5.03144ZM2.39999 9.77357H7.19999V21.6289H2.39999V9.77357ZM20.4 21.6289C21.0627 21.6289 21.6 21.0982 21.6 20.4434V8.58804C21.6 7.93329 21.0627 7.40251 20.4 7.40251H14.4C13.7372 7.40251 13.2 6.87173 13.2 6.21697V2.37584L9.87598 6.31182C9.69708 6.52511 9.59943 6.79356 9.59998 7.07056V21.6289H20.4Z" />
					</svg>
					`},smile:{rating:`<svg aria-hidden="true" viewBox="0 0 24 24"  xmlns="http://www.w3.org/2000/svg">
							<path d="M12 0C5.38776 0 0 5.38776 0 12C0 18.6122 5.38776 24 12 24C18.6122 24 24 18.6122 24 12C24 5.38776 18.6122 0 12 0ZM8.32653 7.10204C8.93878 7.10204 9.55102 7.71429 9.55102 8.32653C9.55102 8.93878 8.93878 9.55102 8.32653 9.55102C7.71429 9.55102 7.10204 8.93878 7.10204 8.32653C7.10204 7.71429 7.71429 7.10204 8.32653 7.10204ZM16.2857 16.4082C14.9388 17.3878 13.8367 17.8776 12 17.8776C10.1633 17.8776 9.18367 17.5102 7.71429 16.4082C7.34694 16.1633 7.22449 15.551 7.59184 15.1837C7.95918 14.8163 8.44898 14.6939 8.81633 15.0612C9.91837 15.7959 10.6531 16.0408 11.8776 16.0408C13.102 16.0408 13.9592 15.7959 14.9388 15.0612C15.3061 14.8163 15.9184 14.8163 16.1633 15.1837C16.4082 15.551 16.6531 16.0408 16.2857 16.4082ZM15.6735 9.55102C15.0612 9.55102 14.449 8.93878 14.449 8.32653C14.449 7.71429 15.0612 7.10204 15.6735 7.10204C16.2857 7.10204 16.898 7.71429 16.898 8.32653C16.898 8.93878 16.2857 9.55102 15.6735 9.55102Z" />
					</svg>

					`,none:`<svg aria-hidden="true" class="svg_none" viewBox="0 0 24 24"  xmlns="http://www.w3.org/2000/svg">
							<path fill-rule="evenodd" clip-rule="evenodd" d="M12 1.84615C6.39219 1.84615 1.84615 6.39219 1.84615 12C1.84615 17.6078 6.39219 22.1538 12 22.1538C17.6078 22.1538 22.1538 17.6078 22.1538 12C22.1538 6.39219 17.6078 1.84615 12 1.84615ZM0 12C0 5.37258 5.37258 0 12 0C18.6274 0 24 5.37258 24 12C24 18.6274 18.6274 24 12 24C5.37258 24 0 18.6274 0 12Z"/>
					</svg>
					`}};typeof iconCustom<"u"&&(n=Object.assign(n,iconCustom));function i(e){return String(e??"").replace(/[<>"'`{};\\/*]/g,"")}function p(){let e=i(settingApp.width?settingApp.width:"1200px"),t=i(settingApp.starRating_color?settingApp.starRating_color:settingApp.starColor),a=`
				#scm-reviews-importer-iframe, .scm-reviews-importer-iframe{
						border: none;
				}
					.scm-reviews-rate svg{
							width: 15.128px;
							height: 15.431px;
							stroke: none;
							fill: ${t} !important;
					}
					.scm-container{
							background: ${i(settingApp.reviewBg)};
					}
					.scm-reviews-importer,.scm-reviews-importer-iframe{
					    -webkit-transition: all .5s ease-in;
              -o-transition: all .5s ease-in;
              transition: all .5s ease-in;
					}
					.scm-container,.scm-reviews-importer,.scm-reviews-importer-iframe{
							opacity: 1 !important;
							visibility: visible !important;
							-webkit-transform: none !important;
							transform: none !important;
					}
					.scm-reviews-importer,#scm-reviews-importer,.lai-title{
							max-width: ${e}
					}
					.lai-title{
							margin: 0 auto;
							font-size: 2.5rem;
							text-align: center;
					}
					.lai-group-star{
							position: relative;
							display: -webkit-box;
							display: -ms-flexbox;
							display: flex;
							margin-right: 2px;
							height: 16px;
							font-size: 0;
							margin-bottom: 0 !important;
							margin-top: -2px;
					}
					.lai-star-rating {
							position: absolute;
							overflow: hidden;
					}
					.lai-content-star{
							display: inline-block;
							font-size: 0px;
					}
					.lai-wrap-block-star > div:nth-child(5){
								margin-right: 10px;
					}
					.lai-wrap-block-star{
							display: -webkit-box;
							display: -ms-flexbox;
							display: flex;
							-webkit-box-align: center;
							-ms-flex-align: center;
							align-items: center;
							font-size: 14px;
							line-height: 16px;
							flex-wrap: wrap;
					}
					.scm-reviews-rate svg.svg_none {
							fill: none !important;
							stroke: ${t} !important;
					}
					.scm-reviews-rate span{
								font-size: 14px;
								line-height: 16px;
					}
					.scm-reviews-rate{
							text-decoration: none;
							height: auto !important;
              overflow: visible !important;
					}
					.scm-container h2{
							padding: 30px 0 5px;
							margin: 0;
					}
					body[data-review-app-rtl="true"] .scm-reviews-rate{
              direction: rtl;
					}
					body[data-review-app-rtl="true"]  .lai-wrap-block-star > div:nth-child(5) {
              margin-right: 0;
              margin-left: 10px;
          }
					.lai-star-rating-none{
							display: -webkit-box;
					display: -ms-flexbox;
					display: inline-flex;
				}
				.gps .lai-content-star * {
							max-width: none !important;
					}
					.sma-load-iframe{
							scroll-margin-top: 100px;
					}
			`;switch(settingApp.showHiddenStar){case"2":a=a+`
							a[href="#scm-reviews-importer"],.scm-reviews-rate.click_star{
									display: none;
							}
					`;break;case"3":a=a+`
						a[href="#scm-reviews-importer"],.scm-reviews-rate.click_star{
									display: none;
							}
					`;break}settingApp.starRating_hideIfNoReviews&&(a=a+`
							.lai-content-star.lai-none-rating{
									display: none;
							}
					`),settingApp.hidden_none_reviews&&(a=a+`
							.scm-container.no-reviews{
									display: none;
							}
					`);let c=document.createElement("style");c.textContent=a,document.querySelector("head").appendChild(c)}function l(){setTimeout(function(){let e=document.querySelectorAll(".scm-reviews-rate");C(e)&&e.forEach(t=>{t.style.height=0,t.style.overflow="hidden";let a={average:0,total:0},c=t.getAttribute("data-product-id"),h=!0,s=t.getAttribute("data-rate-version2");(!s||s=="")&&t.childNodes[0]&&t.childNodes[0].nodeName=="SPAN"&&(s=t.outerText),s&&s!="null"?(s=JSON.parse(s),a={average:s.average,total:s.total}):(s={rate1:0,rate2:0,rate3:0,rate4:0,rate5:0,total:0,average:0},a={average:0,total:0}),c&&(!s||!s.hasOwnProperty("product_shopify_id")?h=!0:h=!(s.product_shopify_id&&c!=s.product_shopify_id));let f="";h||(s={rate1:0,rate2:0,rate3:0,rate4:0,rate5:0,total:0,average:0},a={average:0,total:0}),a&&a.average>0?f=v(a.average):f=v(0),f=SMARTIFYAPPS.rv.htmlRating(f,s),t.innerHTML=f,t.style.display=""})},1)}function v(e){let t="";if(e!=0){let a=Math.floor(e),c=e-a;if(c=c.toFixed(2)*100,a<5){for(let h=0;h<=a;h++){let s="";h==a&&(s="width: "+c+"%;"),t=t+'<div class="lai-group-star"><div class= "lai-star-rating" style= "'+s+'">'+n[settingApp.starStyle].rating+'</div><div class= "lai-star-rating-none">'+n[settingApp.starStyle].none+"</div></div>"}for(let h=a+1;h<5;h++)t=t+'<div class="lai-group-star">'+n[settingApp.starStyle].none+"</div>"}else for(let h=0;h<5;h++)t=t+'<div class="lai-group-star">'+n[settingApp.starStyle].rating+"</div>"}else for(let a=0;a<5;a++)t=t+'<div class="lai-group-star">'+n[settingApp.starStyle].none+"</div>";return t}function $(e){if(e){let t=atob(e);return JSON.parse(t)}else return e}function w(e){var t=location.search.substring(1),a=t.split("&"),c,h;for(h=0;h<a.length;h++)if(c=a[h].split("="),c[0]===e)return c[1]===void 0?!0:decodeURIComponent(c[1])}function F(){const e=document.createEvent("Event");e.initEvent("beforeScrollToReviewWidget",!0,!0),document.dispatchEvent(e)}function E(e){const t=function(s){return s==="hidden"||s==="clip"},a=getComputedStyle(document.documentElement),c=a.overflowX==="visible"&&a.overflowY==="visible";if(!(t(a.overflowY)||c&&t(getComputedStyle(document.body).overflowY)))return!1;for(let s=e.parentElement;s&&s!==document.body&&s!==document.documentElement;s=s.parentElement){const f=getComputedStyle(s).overflowY;if((f==="auto"||f==="scroll")&&s.scrollHeight>s.clientHeight)return!0}return!1}function P(e,t=-100){if(E(e)){e.scrollIntoView({behavior:"smooth",block:"start"});return}let a=typeof window.pageYOffset<"u"?window.pageYOffset:window.scrollY,c=e.getBoundingClientRect().top+a+t,h=window.scrollY;window.scrollTo({top:c,behavior:"smooth"}),setTimeout(function(){window.scrollY===h&&e.scrollIntoView({behavior:"smooth",block:"start"})},200)}function Y(){if(settingApp.show_2_widget){let e=document.querySelectorAll(".main-widget-product.sma-load-iframe");C(e)||(e=document.querySelectorAll(".sma-load-iframe")),C(e)&&e.forEach(t=>{t&&t.offsetParent&&P(t)})}else{let e=document.querySelector(".sma-load-iframe");e&&P(e)}}function ie(e,t){fetch(`/products/${e}`).then(function(a){return a.text()}).then(function(a){let c=new DOMParser().parseFromString(a,"text/html").querySelector(".scm-reviews-rate");t.appendChild(c),t.classList.add("scm-loaded-rating"),l()}).catch(function(a){console.warn("Something went wrong.",a)})}function X(){let e=document.querySelectorAll(".sma-rating-star:not(.scm-loaded-rating)");C(e)&&e.forEach(function(t,a){let c=t.getAttribute("data-handle");ie(c,t)}),l()}function ee(){let e=document.querySelector("body");function t(a){return window.getComputedStyle?window.getComputedStyle(a).direction==="rtl":a.currentStyle?a.currentStyle.direction==="rtl":!1}t(e)&&e.setAttribute("data-review-app-rtl","true"),document.querySelector("body").setAttribute("data-review-app","true"),l(),(w("review")||w("reviews")||w("review_email")||w("scm_review_mail"))&&(SMARTIFYAPPS.rv.scmReviewsRate.dispatchEventBeforeScrollToWidgetReviews(),setTimeout(function(){SMARTIFYAPPS.rv.scmReviewsRate.scrollWidgetReview()},10))}function ae(e){e.getAttribute("tabindex")||e.setAttribute("tabindex","0"),e.addEventListener("click",t=>{SMARTIFYAPPS.rv.scmReviewsRate.dispatchEventBeforeScrollToWidgetReviews(),setTimeout(function(){SMARTIFYAPPS.rv.scmReviewsRate.scrollWidgetReview()},10)}),e.addEventListener("keydown",function(t){(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),SMARTIFYAPPS.rv.scmReviewsRate.dispatchEventBeforeScrollToWidgetReviews(),setTimeout(function(){SMARTIFYAPPS.rv.scmReviewsRate.scrollWidgetReview()},10))})}function o(){p()}function r(){o(),l()}function d(e){let t="css-version-14";return`${settingApp.cdn}/${t}/assets/css/${e}.css?version=${settingApp.version}`}function L(){return`<link href="${d("scm-widget-bundle")}" rel="stylesheet">`}function y(e){let t=settingApp.minJs?".min":"",a="version-14";return`${settingApp.cdn}/js/frontend/${a}/${e}${t}.js?version=${settingApp.version}`}function W(e,t){this.productMainInfo="",this.dataShopFromLiquidLAI=e,this.shopName="",this.infoShop="",this.infoShopJson={},this.shopDomain="",this.templateCurrent="",this.langCode="en",this.languages={},this.scmAccount={email:"",name:"",order:""},this.preview=!1,this.planShop={grid:!0,testimonial:!0,gallery:!1,cardCarousel:!0},this.widgetsConfig={},this.orders={},this.scmCustomData="{}",this.qaSetting="",this.filterData(t)}W.prototype.getBlockReviewsByKeyMetafield=function(e){return typeof this.dataShopFromLiquidLAI.dataShop[e]<"u"?JSON.parse(this.dataShopFromLiquidLAI.dataShop[e]):""},W.prototype.defaultLanguages=function(e){return{sort_box:{},box_write:{},thank_you:{},empty_page:{},box_reviews:{},reviews_list:{},discount:{},qa:{}}},W.prototype.filterData=function(e){this.langCode=this.dataShopFromLiquidLAI.current_language.shop_locale.locale;var t=typeof this.dataShopFromLiquidLAI.languages=="object"&&this.dataShopFromLiquidLAI.languages?this.dataShopFromLiquidLAI.languages:this.getBlockReviewsByKeyMetafield("languages");t&&typeof t=="object"&&typeof t[this.langCode]<"u"?this.languages=JSON.stringify(t[this.langCode].value.smartify_reviews_app_text):e?this.languages=e:this.languages=JSON.stringify(this.defaultLanguages()),this.shopName=this.dataShopFromLiquidLAI.shopName,this.templateCurrent=this.dataShopFromLiquidLAI.templateCurrent,this.infoShop=typeof this.dataShopFromLiquidLAI.infoShop<"u"&&this.dataShopFromLiquidLAI.infoShop?this.dataShopFromLiquidLAI.infoShop:this.dataShopFromLiquidLAI.dataShop.shop_info_setting,this.infoShopJson=JSON.parse(this.infoShop),typeof this.infoShopJson.shopPlan<"u"&&(this.planShop=this.infoShopJson.shopPlan),typeof this.infoShopJson.widgets<"u"&&(this.widgetsConfig=this.infoShopJson.widgets),this.shopDomain=this.dataShopFromLiquidLAI.shopDomain,Object.assign(this.scmAccount,this.dataShopFromLiquidLAI.scmAccount),this.scmCustomData=this.dataShopFromLiquidLAI.scmCustomData?this.dataShopFromLiquidLAI.scmCustomData:this.scmCustomData,this.scmAccount=this.dataShopFromLiquidLAI.dataShop.customer?this.dataShopFromLiquidLAI.dataShop.customer:this.scmAccount,this.qaSetting=typeof this.dataShopFromLiquidLAI.dataShop.qaSetting<"u"?this.dataShopFromLiquidLAI.dataShop.qaSetting:this.qaSetting,this.orders=this.dataShopFromLiquidLAI.dataShop.orders?this.dataShopFromLiquidLAI.dataShop.orders:this.orders,this.productMainInfo=this.dataShopFromLiquidLAI.productMainInfo?this.dataShopFromLiquidLAI.productMainInfo:this.productMainInfo,typeof Shopify<"u"&&typeof Shopify.designMode<"u"&&Shopify.designMode&&(this.preview=!0)};function R(e,t,a){this.el=a,this.dataSection=e,this.dataShop=t,this.typePage="productPage",this.blockReviewFirst="",this.sectionConfig={},this.scmCustomData={},this.sourceMetafield="homePage",this.urlLoadMore=`${settingApp.hostLoadMore}/api/load-more`,this.canUseLayout=!0,this.useDefaultSetting=!1,this.wrongProductPageAdvanceWidget=!1,this.showProductDataInAdvancedWidget=!1,this.adVanceInfo={totalOrderHasProduct:null},this.configLayout={grid:{layout:"default-3",source:"homePage"},cardCarousel:{layout:"default-2",source:"homePage",delay:6e3,auto_run:!0},testimonial:{source:"homePage",delay:6e3,auto_run:!0},gallery:{source:"homePage"},choose_layout:{source:"homePage"}},this.reviewCountInfo={rate1:"",rate2:"",rate3:"",rate4:"",rate5:"",total:"",average:"",product_shopify_id:"",product_group_id:"",group_mapping_id:""},this.reviewItems="",this.product={id:""},this.qaData="",this.orderCurrentProduct=!1,this.updateFromSectionData(),this.typePage==="productPage"?this.prepareDataForProductSectionData():this.typePage==="homePage"?typeof this.sectionConfig.type_layout>"u"||this.sectionConfig.type_layout===""?this.prepareDataForHomeSectionDataVersion1():(this.prepareDataForHomeSectionData(),this.sectionConfig.source=="productCurrent"&&this.dataShop.templateCurrent=="product"&&(this.prepareDataForProductSectionData(),this.showProductDataInAdvancedWidget=!0),typeof dataProductCart<"u"&&(this.prepareDataForProductSectionData(),this.showProductDataInAdvancedWidget=!0),this.sectionConfig.source=="productCurrent"&&this.dataShop.templateCurrent!="product"&&(this.wrongProductPageAdvanceWidget=!0)):this.prepareDataForHappySectionData()}R.prototype.updateFromSectionData=function(){this.typePage=this.dataSection.typePage,this.sectionConfig=this.dataSection.sectionConfig?JSON.parse(this.dataSection.sectionConfig):this.sectionConfig,this.scmCustomData=this.dataSection.scmCustomData?JSON.parse(this.dataSection.scmCustomData):this.scmCustomData},R.prototype.addStyleCustom=function(e){if(typeof this.sectionConfig.width_container<"u"&&this.sectionConfig.width_container){this.el.parentNode.style.maxWidth=this.sectionConfig.width_container;let t=this.el.parentNode.previousElementSibling;t&&t.classList.contains("lai-title")&&(t.style.maxWidth=this.sectionConfig.width_container)}typeof this.sectionConfig.background<"u"&&this.sectionConfig.background&&(this.el.parentNode.parentNode.style.background=this.sectionConfig.background)},R.prototype.prepareDataForHomeSectionDataVersion1=function(){this.blockReviewFirst=this.dataShop.getBlockReviewsByKeyMetafield("reviews_homePage"),this.urlLoadMore=`${settingApp.hostLoadMore}/api/load-more-home-page`},R.prototype.prepareDataForHomeSectionData=function(){!this.sectionConfig.use_default_setting!="undefined"&&(this.useDefaultSetting=this.sectionConfig.use_default_setting),this.useDefaultSetting||this.addStyleCustom();for(const[t,a]of Object.entries(this.dataShop.widgetsConfig))typeof this.configLayout[t]<"u"&&Object.assign(this.configLayout[t],a);if(typeof this.sectionConfig.type_layout<"u")switch(this.sectionConfig.type_layout==="slug"&&typeof this.sectionConfig.slug_layout<"u"&&this.sectionConfig.slug_layout&&(this.sectionConfig.type_layout=this.sectionConfig.slug_layout),this.sectionConfig.type_layout){case"grid":this.scmCustomData.slider=!1,this.scmCustomData.body_layout="grid",this.scmCustomData.body_bodyQuickLayout=this.configLayout.grid.layout,this.configLayout.grid.itemPerLoadLayout&&(this.scmCustomData.itemPerLoadLayout=this.configLayout.grid.itemPerLoadLayout),typeof this.dataShop.planShop[this.sectionConfig.type_layout]<"u"&&(this.canUseLayout=this.dataShop.planShop[this.sectionConfig.type_layout]);break;case"testimonial":typeof this.dataShop.planShop[this.sectionConfig.type_layout]<"u"&&(this.canUseLayout=this.dataShop.planShop[this.sectionConfig.type_layout]),this.scmCustomData.slider=!0,this.scmCustomData.slider_time_between=this.configLayout.testimonial.delay,this.scmCustomData.slider_item_homepage_desktopItems=2,this.scmCustomData.slider_item_homepage_smallDesktopItems=2,this.scmCustomData.slider_item_homepage_tabletItems=1,this.scmCustomData.slider_item_mobileItems=1,this.scmCustomData.slider_auto_slider=this.configLayout.testimonial.auto_run,this.scmCustomData.body_bodyQuickLayout="testimonial";break;case"cardCarousel":this.scmCustomData.body_layout="grid",typeof this.dataShop.planShop[this.sectionConfig.type_layout]<"u"&&(this.canUseLayout=this.dataShop.planShop[this.sectionConfig.type_layout]),this.scmCustomData.slider=!0,this.scmCustomData.slider_time_between=this.configLayout.cardCarousel.delay,this.scmCustomData.slider_auto_slider=this.configLayout.cardCarousel.auto_run,this.scmCustomData.body_bodyQuickLayout=this.configLayout.cardCarousel.layout,this.scmCustomData.slider_item_homepage_desktopItems=3,this.scmCustomData.slider_item_homepage_smallDesktopItems=3,this.scmCustomData.slider_item_homepage_tabletItems=2,this.scmCustomData.slider_item_mobileItems=1;break;case"gallery":this.scmCustomData.slider=!1,this.scmCustomData.body_layout="grid",this.scmCustomData.body_bodyQuickLayout="gallery",typeof this.dataShop.planShop[this.sectionConfig.type_layout]<"u"&&(this.canUseLayout=this.dataShop.planShop[this.sectionConfig.type_layout]);break;case"choose_layout":this.scmCustomData.no_select_layout=!0,this.canUseLayout=!0;break;default:}let e="";if(typeof this.sectionConfig.source<"u")switch(this.sectionConfig.source){case"homePage":this.sourceMetafield="homePage",e="reviews_homePage",this.blockReviewFirst=this.dataShop.getBlockReviewsByKeyMetafield(e);break;case"highlightProductPage":this.sourceMetafield="highlightProductPage",e="reviews_highlightProductPage",this.blockReviewFirst=this.dataShop.getBlockReviewsByKeyMetafield(e);break;case"happyPage":this.sourceMetafield="happyPage",e="reviews_happyPage",this.blockReviewFirst=this.dataShop.getBlockReviewsByKeyMetafield(e);break;case"default_layout":this.sectionConfig.type_layout=="choose_layout"?this.blockReviewFirst="":(this.sourceMetafield=this.configLayout[this.sectionConfig.type_layout].source,e="reviews_"+this.configLayout[this.sectionConfig.type_layout].source,this.blockReviewFirst=this.dataShop.getBlockReviewsByKeyMetafield(e));break;case"4":typeof this.sectionConfig.id_source_custom<"u"&&this.sectionConfig.id_source_custom&&(this.sourceMetafield=this.sectionConfig.id_source_custom,e="reviews_"+this.sectionConfig.id_source_custom,this.blockReviewFirst=this.dataShop.getBlockReviewsByKeyMetafield(e));break;case"productCurrent":this.blockReviewFirst="";break;default:this.sourceMetafield=this.configLayout[this.sectionConfig.type_layout].source,e="reviews_"+this.configLayout[this.sectionConfig.type_layout].source,this.blockReviewFirst=this.dataShop.getBlockReviewsByKeyMetafield(e);break}else this.sourceMetafield=this.configLayout[this.sectionConfig.type_layout].source,e="reviews_"+this.configLayout[this.sectionConfig.type_layout].source,this.blockReviewFirst=this.dataShop.getBlockReviewsByKeyMetafield(e);this.urlLoadMore=`${settingApp.hostLoadMore}/api/widgets/reviews`},R.prototype.prepareDataForHappySectionData=function(){this.blockReviewFirst=this.dataShop.getBlockReviewsByKeyMetafield("reviews_happyPage"),this.urlLoadMore=`${settingApp.hostLoadMore}/api/load-more-happy-page`},R.prototype.prepareDataForProductSectionData=function(){let e="";this.dataShop.templateCurrent=="product"?typeof this.sectionConfig.use_other_product<"u"&&this.sectionConfig.use_other_product?e=this.dataSection.dataProduct:e=this.dataShop.productMainInfo:e=this.dataSection.dataProduct,typeof dataProductCart<"u"&&(e=dataProductCart);let t=e.reviewsData;if(t){try{t=JSON.parse(t)}catch{let u=t.replace(/\[\]/g,"").replace('"[',"[").replace('}]"',"}]");t=JSON.parse(u)}this.blockReviewFirst=t.reviewItems,Object.assign(this.reviewCountInfo,t.reviewCountInfo)}let a=e.product&&e.product.id?e.product.id:"",c=0;if(a&&settingApp.enable_order_required){for(const[f,u]of Object.entries(this.dataShop.orders))u.product&&a==u.product.id&&(this.orderCurrentProduct=!0,c=c+1);this.adVanceInfo.totalOrderHasProduct=c}Object.assign(this.product,e.product);let h=`.scm-reviews-importer-iframe[data-idiframe="${this.dataSection.id_iframe}"]`,s=document.querySelector(h);s&&s.parentNode.setAttribute("data-product-id",this.product.id),this.qaData=typeof e.qaData<"u"?this.dataSection.dataProduct.qaData:this.qaData,this.urlLoadMore=`${settingApp.hostLoadMore}/api/load-more`};function K(e){return e===void 0?"undefined":JSON.stringify(e).replace(/</g,"\\u003c")}function b(e){return K(String(e))}function M(e,t){try{return K(typeof e=="string"?JSON.parse(e):e)}catch{return K(t||{})}}function A(e){if(typeof e.current_language<"u"&&e.current_language)return e.current_language.shop_locale.locale==="ar"||e.current_language.shop_locale.locale==="he"||e.current_language.shop_locale.locale==="he-IL"}function se(e,t,a,c,h){if(!t)return!1;let s=settingApp.use_google_font?'<link href="https://fonts.googleapis.com/css?family=Nunito+Sans&amp;display=swap" rel="stylesheet">':"",f=new W(a,c),u=new R(t,f,h),O=e.hasCssCustom?`<link href="${settingApp.storageCdn}/storage/customCssJs/${a.shopName}/custom.css?version=${settingApp.versionUpdate}" rel="stylesheet">`:"",H="body",N="head",Q="product",J="product-page",T="product",S=f.languages,D=A(a),Z=D?'dir="rtl"':"",j="";typeof Weglot<"u"&&Weglot.options&&Weglot.options.api_key&&(j=`
							<script type="text/javascript" src="https://cdn.weglot.com/weglot.min.js"><\/script>
							<script>
							setTimeout(function(){
								Weglot.initialize({
												api_key: '${Weglot.options.api_key}',
												hide_switcher: true
										});
								},2000);
						<\/script>`),u.typePage=="homePage"&&(Q="homePage",J="home-page",T="page"),u.typePage=="happyPage"&&(Q="happyPage",J="happy-page",T="page"),u.showProductDataInAdvancedWidget&&(J=J+" product-in-advanced-wd");let _="",I="";return f.preview&&(I=`<script src="${y("dataExample")}"><\/script>`),settingApp.qaEnabled&&(_=`<link href="${d("scm-qa")}" rel="stylesheet">`),`
		<html lang="en" ${Z}>
		<`+N+`>
			<meta charset="utf-8">
			<meta name="viewport" content="width=device-width, initial-scale=1">
			<title>Reviews Importer</title>
					<script>
				var infoShop= ${b(f.infoShop)};
				var configSection= ${K(u.sectionConfig)};
				var dataApp= {
					'host': '${e.host}',
					'cdn': '${e.cdn}',
					'storageCdn': '${e.storageCdn}',
					'productShopifyId': '${u.product.id}',
					'shopDomain': '${f.shopDomain}',
					'shopName': '${f.shopName}',
					'type': '${T}',
					'typePage': '${u.typePage}',
					'preview': ${f.preview},
					'canUseLayout' : ${u.canUseLayout},
					'rtl' : ${D},
					'wrongProductPageAdvanceWidget' : ${u.wrongProductPageAdvanceWidget},
					'showProductDataInAdvancedWidget' : ${u.showProductDataInAdvancedWidget},
					'advanceInfo' : ${K(u.adVanceInfo)}
					}
				;
				var planShop= ${K(f.planShop)};
				var reviewsInFo= {
							'rate1' : '${u.reviewCountInfo.rate1}',
							'rate2' : '${u.reviewCountInfo.rate2}',
							'rate3' : '${u.reviewCountInfo.rate3}',
							'rate4' : '${u.reviewCountInfo.rate4}',
							'rate5' : '${u.reviewCountInfo.rate5}',
							'total' : '${u.reviewCountInfo.total}',
							'average' : '${u.reviewCountInfo.average}',
							'product_shopify_id' : '${u.reviewCountInfo.product_shopify_id}'
				};
			var scmAccount= {
						"email" : ${b(f.scmAccount.email||"")},
						"name"  : ${b(f.scmAccount.name||"")},
						"order" : ${b(f.scmAccount.order)},
						"order_current_product": ${b(u.orderCurrentProduct)}
				};
				var scmCustomData= ${M(f.scmCustomData,{})};
				var scmCustomDataSection= ${K(u.scmCustomData)};
				var scmCustomDataExtJson= ${K(scmCustomDataExtJson)};
				var language= ${M(S,f.defaultLanguages())};
				var tabReviews= ${b(f.getBlockReviewsByKeyMetafield("reviews_highlightProductPage"))};
				var blockReviewFirst= ${b(u.blockReviewFirst)};
				var qaData = ${b(u.qaData)};
				var qaSetting = ${b(f.qaSetting)};
			<\/script>
			${L()}
			<script  src="${y("jQuery")}">
			<\/script>
			${_}
       ${s}
			<style>
					body{
							opacity: 0;
					}
			</style>
		</`+N+`>
		<`+H+` style=""  data-productidshopify="${u.product.id}" class="${J} template-${f.templateCurrent}">
				<div id="scm-review-importer-value" data-productgroupid="${u.reviewCountInfo.product_group_id}"
				data-groupMappingId="${u.reviewCountInfo.group_mapping_id}"
				data-url="${u.urlLoadMore}" data-type= "${Q}"
				data-sourceKey="${u.sourceMetafield}"
				data-shopname="${f.shopName}"
				data-productidshopify="${u.product.id}" data-pagecurrent="1" data-rate="null"
					data-reviewperpage="10"></div>
						<div class="header-container"></div>
								<div id="reviewImporter">
						<div class="scm-row" aria-live="polite" aria-relevant="additions" aria-atomic="false">
						</div>
						<div class="parent-loader">
								<div class="loader-load-more"></div>
						</div>
						<div class="scm-pagination-load-more">

						</div>
						<div class="last-element"></div>
				</div>
	</`+H+`>
			${I}
			<script defer src="${y("helper")}" defer="">
			<\/script>
		${O}
		${j}
		</html>`}function re(e,t,a,c,h){let s=new W(a,h),f=t.hasCssCustom?`<link href="${settingApp.storageCdn}/storage/customCssJs/${a.shopName}/custom.css?version=${settingApp.versionUpdate}" rel="stylesheet">`:"",u=s.languages,O="body",H="head",N=k(e.imageLabel||"Review image"),Q=JSON.parse(atob(e.photos)),J=JSON.parse(atob(e.videos)),T=e.content,S="",D="",j=A(a)?'dir="rtl"':"",_=0;return C(J)&&J.forEach(I=>{_=_+1;let V=I.thumbnail?I.thumbnail:"https://cdn.laireviews.com/images/video/thumbnail.png";S=S+`<div class="scm-slide video" data-url-video="${k(I.url)}"><img alt="${N}" src="${k(V)}" referrerpolicy="no-referrer"></div>`,D=D+`<div class="column scm-slide-dot cursor video-dot" role="button" tabindex="0" onclick="currentSlide(${_})">
                <img alt="${N}" src="${k(V)}" referrerpolicy="no-referrer">
            </div>`}),C(Q)&&Q.forEach((I,V)=>{_=_+1,S=S+`<div class="scm-slide"><img alt="${N}" src="${k(I)}" referrerpolicy="no-referrer"></div>`,D=D+`<div class="column scm-slide-dot cursor" role="button" tabindex="0" onclick="currentSlide(${_})">
                <img alt="${N}" src="${k(I)}" referrerpolicy="no-referrer">
            </div>`}),`<!DOCTYPE html>
	<html ${j}>
			<`+H+`>
					<meta charset="utf-8">
					<meta name="viewport" content="width=device-width, initial-scale=1">
					<title>Reviews Importer</title>
					<link href='${d("scm-review-importer-new-popup")}' rel="stylesheet">
					<link href='${d("photo-flags")}' rel="stylesheet">
								<script>
										var infoShop=${b(s.infoShop)};
											var dataApp= {
													'host' : '${t.host}',
													'cdn' : '${t.cdn}',
													'storageCdn' : '${t.storageCdn}',
													'shopDomain' : '${s.shopDomain}',
													'shopName' : '${s.shopName}',
										};
											var scmCustomData= ${M(s.scmCustomData,{})};
											var language= ${M(u,s.defaultLanguages())};
					<\/script>
						<script  src="${y("jQuery")}"><\/script>
					  <script  src="${y("image-zoom")}"><\/script>
			</`+H+`>
	<`+O+` style="display: none; opacity: 0;" class="">
			<div class="scm-review-importer-popup">
								<div class="scm-row">
							<div class="scm-col-6 left">
									<div class="img-popup">
	${S}
													<a class="prev" onclick="plusSlides(-1)">\u276E</a>
													<a class="next" onclick="plusSlides(1)">\u276F</a>
											</div>
									</div>
									<div class="scm-col-6 right">
											<div class="content-popup">
													${T}
													<div class="scm-slide-dot-container">
															${D}
													</div>
											</div>
									</div>
							</div>
					</div>
					<img id="img1" style="display: none;" src="" />
								<script>window.openedByKeyboard = ${e.openedByKeyboard===!0};<\/script>
								<script src="${y("reviewPagePopupV2")}"><\/script>
					<script>
							var slideIndex = 1;
							showSlides(slideIndex);
							function plusSlides(n) {
									showSlides(slideIndex += n);
							}
							function currentSlide(n) {
									showSlides(slideIndex = n);
							}
							function showSlides(n) {
									var i;
									var slides = document.getElementsByClassName("scm-slide");
									var dots = document.getElementsByClassName("scm-slide-dot");
									if (n > slides.length) {slideIndex = 1}
									if (n < 1) {slideIndex = slides.length}
									for (i = 0; i < slides.length; i++) {
									slides[i].style.display = "none";
							}
									for (i = 0; i < dots.length; i++) {
									dots[i].className = dots[i].className.replace(" active", "");
							}
									slides[slideIndex-1].style.display = "block";
									dots[slideIndex-1].className += " active";
							}
					<\/script>
			</`+O+`>
			${f}
	</html>`}function ne(e,t,a,c,h){let s=new W(a,h),f=t.hasCssCustom?`<link href="${settingApp.storageCdn}/storage/customCssJs/${a.shopName}/custom.css?version=${settingApp.versionUpdate}" rel="stylesheet">`:"",u=s.languages,O="body",H="head",N=Array.isArray(e.reviews)?e.reviews:[],J=A(a)?'dir="rtl"':"",T=typeof e.startIndex=="number"?e.startIndex:0,S=N[T]||{content:"",photos:[],videos:[]},D=k(S.imageLabel||"Review image"),Z="",j="",_=0;C(S.videos)&&S.videos.forEach(V=>{_=_+1;let oe=V.thumbnail?V.thumbnail:"https://cdn.laireviews.com/images/video/thumbnail.png";Z=Z+`<div class="scm-slide video" data-url-video="${k(V.url)}"><img alt="${D}" src="${k(oe)}" referrerpolicy="no-referrer"></div>`,j=j+`<div class="column scm-slide-dot cursor video-dot" role="button" tabindex="0" onclick="currentSlide(${_})">
                <img alt="${D}" src="${k(oe)}" referrerpolicy="no-referrer">
            </div>`}),C(S.photos)&&S.photos.forEach(V=>{_=_+1,Z=Z+`<div class="scm-slide"><img alt="${D}" src="${k(V)}" referrerpolicy="no-referrer"></div>`,j=j+`<div class="column scm-slide-dot cursor" role="button" tabindex="0" onclick="currentSlide(${_})">
                <img alt="${D}" src="${k(V)}" referrerpolicy="no-referrer">
            </div>`});let I=S.content||"";return`<!DOCTYPE html>
	<html ${J}>
			<`+H+`>
					<meta charset="utf-8">
					<meta name="viewport" content="width=device-width, initial-scale=1">
					<title>Reviews Importer</title>
					<link href='${d("scm-review-importer-new-popup")}' rel="stylesheet">
					<link href='${d("photo-flags")}' rel="stylesheet">
								<script>
										var infoShop=${b(s.infoShop)};
											var dataApp= {
													'host' : '${t.host}',
													'cdn' : '${t.cdn}',
													'storageCdn' : '${t.storageCdn}',
													'shopDomain' : '${s.shopDomain}',
													'shopName' : '${s.shopName}',
										};
											var scmCustomData= ${M(s.scmCustomData,{})};
											var language= ${M(u,s.defaultLanguages())};
					<\/script>
						<script  src="${y("jQuery")}"><\/script>
					  <script  src="${y("image-zoom")}"><\/script>
			</`+H+`>
	<`+O+` style="display: none; opacity: 0;" class="">
			<div class="scm-review-importer-popup">
								<div class="scm-row">
							<div class="scm-col-6 left">
									<div class="img-popup">
	${Z}
													<a class="prev" onclick="prevReview()">\u276E</a>
													<a class="next" onclick="nextReview()">\u276F</a>
											</div>
									</div>
									<div class="scm-col-6 right">
											<div class="content-popup">
													${I}
													<div class="scm-slide-dot-container">
															${j}
													</div>
											</div>
									</div>
							</div>
					</div>
					<img id="img1" style="display: none;" src="" />
								<script>window.openedByKeyboard = ${e.openedByKeyboard===!0};<\/script>
								<script src="${y("reviewPagePopupV2")}"><\/script>
					<script>
							window.galleryReviews = ${K(N)};
							window.galleryIndex = ${T};
							var slideIndex = 1;
							showSlides(slideIndex);
							function currentSlide(n) {
									showSlides(slideIndex = n);
							}
							function showSlides(n) {
									var i;
									var slides = document.getElementsByClassName("scm-slide");
									var dots = document.getElementsByClassName("scm-slide-dot");
									if (n > slides.length) {slideIndex = 1}
									if (n < 1) {slideIndex = slides.length}
									for (i = 0; i < slides.length; i++) {
									slides[i].style.display = "none";
							}
									for (i = 0; i < dots.length; i++) {
									dots[i].className = dots[i].className.replace(" active", "");
							}
									slides[slideIndex-1].style.display = "block";
									dots[slideIndex-1].className += " active";
							}
							function nextReview() {
									if(typeof window.renderGalleryReview == "function"){
											window.renderGalleryReview(window.galleryIndex + 1);
									}
							}
							function prevReview() {
									if(typeof window.renderGalleryReview == "function"){
											window.renderGalleryReview(window.galleryIndex - 1);
									}
							}
					<\/script>
			</`+O+`>
			${f}
	</html>`}function le(e,t,a,c,h){let s=new W(a,h),f=t.hasCssCustom?`<link href="${settingApp.storageCdn}/storage/customCssJs/${s.shopName}/custom.css?version=${settingApp.versionUpdate}" rel="stylesheet">`:"",u="body",O="head",H=`scm-review-importer-header-${t.header_headerQuickLayout}`;return`
				<!DOCTYPE html>
				<html ${A(a)?'dir="rtl"':""}>
					<`+O+`>
						<meta charset="utf-8">
						<meta name="viewport" content="width=device-width, initial-scale=1">
						<title>Reviews Importer</title>
						<script>
								var infoShop= ${b(s.infoShop)};
								var reviewsInFo= ""
									var dataApp= {
											'productShopifyId' : '${e.productShopifyId}',
											'host' : '${t.host}',
											'cdn' : '${t.cdn}',
											'storageCdn' : '${t.storageCdn}',
											'shopDomain' : '${s.shopDomain}',
											'shopName' : '${s.shopName}',
											'typePage' : 'write-popup'
									};
								var scmCustomData= ${M(s.scmCustomData,{})};
								var language= `+M(h,s.defaultLanguages())+` ;
								var scmAccount= {
										"email" : ${b(s.scmAccount.email||"")},
										"name"  : ${b(s.scmAccount.name||"")},
										"order" : ${b(s.scmAccount.order)},
										"order_current_product": ${b(e.order_current_product)}
								};
							<\/script>
							<script src="${y("jQuery")}"><\/script>
							${L()}
							<link href='${d(H)}' rel="stylesheet">
							<link href='${d("scm-review-importer-popup")}' rel="stylesheet">
							</`+O+`>
						<`+u+` style="display: none;opacity: 0;" class=" popup-write-review body-${t.body_bodyQuickLayout} header-${t.header_headerQuickLayout}">
						`+e.content+`
							<script defer src="${y("helper")}"><\/script>
							<script defer src="${y("reviewPagePopup")}"><\/script>
							<script defer src="${y("writeReview")}"><\/script>
						</`+u+`>
						${f}
				</html>
				`}function ce(){const e=document.createElement("div");e.setAttribute("class","lai-popup-container"),document.body.appendChild(e);let t=`
						<div id="scm-review-importer-popup" style="display: none;">
							<div class="scm-popup-before"></div>
									<div class="scm-popup-content">
											<iframe id="scm-review-importer-popup-iframe" height="700px" width="100%" title="Sma reviews popup"></iframe>
									</div>
							</div>
							<div id="scm-review-importer-popup-write-review" style="display: none;">
									<div class="scm-popup-before"></div>
									<div class="scm-popup-content">
											<iframe id="scm-review-importer-popup-write-review-iframe" height="700px" width="100%" title="Sma popup write reviews"></iframe>
									</div>
							</div>
					`;document.querySelector(".lai-popup-container").innerHTML+=t}return{init:r,actionCreateReviews:l,onWindowLoad:ee,getUrlParameter:w,scrollWidgetReview:Y,dispatchEventBeforeScrollToWidgetReviews:F,smaRatingStarCallBackAjax:X,addActionClickStarForEl:ae,createHtmlIframe:se,createPopupHtml:re,createPopupHtmlGallery:ne,writeReviews:le,createHtmlContainerPopReviewsWriteReview:ce,getLinkJsIframeByFileName:y,getCssIframeByFileName:d}}(),SMARTIFYAPPS.rv.startReviewsImporter=SMARTIFYAPPS.rv.startReviewsImporter||function(){console.log(SMARTIFYAPPS.rv.performanceNow()+"LAI product reviews app starting...");function m(){let i=document.querySelectorAll(".scm-reviews-rate");C(i)&&i.forEach(o=>{let d=`.scm-reviews-importer[data-product-id="${o.getAttribute("data-product-id")}"]`,L=document.querySelectorAll(d);C(L)&&(o.classList.add("click_star"),SMARTIFYAPPS.rv.scmReviewsRate.addActionClickStarForEl(o))});let p=document.querySelectorAll('a[href="#scm-reviews-importer"]');C(p)&&p.forEach(o=>{SMARTIFYAPPS.rv.scmReviewsRate.addActionClickStarForEl(o)});let l=document.querySelectorAll(".link-star-scm-reviews");C(l)&&l.forEach(o=>{o.addEventListener("click",r=>{SMARTIFYAPPS.rv.scmReviewsRate.dispatchEventBeforeScrollToWidgetReviews(),setTimeout(function(){SMARTIFYAPPS.rv.scmReviewsRate.scrollWidgetReview()},10)})}),document.addEventListener("click",function(o){o.target.className=="scm-popup-before"&&w()});const v=function(o){o.stopPropagation(),w()};let $=null;function w(){let o=document.getElementById("scm-review-importer-popup"),r=document.querySelector("#scm-review-importer-popup-iframe").contentWindow.document;r.open("text/html","replace"),r.write(""),o.classList.remove("show-popup"),document.getElementById("scm-review-importer-popup").style.display="none",document.getElementById("scm-review-importer-popup-write-review").classList.remove("show-popup"),document.getElementById("scm-review-importer-popup-write-review").style.display="none";let L=document.querySelector("#scm-review-importer-popup-write-review .scm-popup-content");L.innerHTML="",L.innerHTML+='<iframe id="scm-review-importer-popup-write-review-iframe" height="700px" width="100%" title="Sma popup write reviews"></iframe>',$&&($.postMessage({type:"popupClosed"},"*"),$=null)}function F(o){document.getElementById("scm-review-importer-popup").classList.add("show-popup");let d=document.querySelector("#scm-review-importer-popup-iframe").contentWindow;d.galleryReviews=void 0,d.galleryIndex=void 0,d.renderGalleryReview=void 0;let L=d.document;document.getElementById("scm-review-importer-popup").style.display="block",L.open("text/html","replace"),typeof o>"u"||o==null||L.write(o),L.close()}function E(o){let r=o.isGallery?SMARTIFYAPPS.rv.scmReviewsRate.createPopupHtmlGallery(o,settingApp,dataShopFromLiquidLAI,scmCustomData,scmLanguage):SMARTIFYAPPS.rv.scmReviewsRate.createPopupHtml(o,settingApp,dataShopFromLiquidLAI,scmCustomData,scmLanguage);F(r)}function P(o){let r=document.getElementById("scm-review-importer-popup-write-review");if(r){r.classList.add("show-popup"),r.classList.add("loaded");let d=document.querySelector("#scm-review-importer-popup-write-review-iframe").contentWindow.document;r.style.display="block",d.open("text/html","replace"),d.write(o),d.close()}}function Y(o){let r=SMARTIFYAPPS.rv.scmReviewsRate.writeReviews(o,settingApp,dataShopFromLiquidLAI,scmCustomData,scmLanguage);P(r)}function ie(o){const r=document.querySelector(".custom #scm-reviews-importer-iframe"),d=r||document.querySelector(".scm-reviews-importer-iframe");d.height=o+"px",d.parentNode.style.height=o+"px"}function X(){document.querySelector("iframe.sma-load-iframe").contentWindow.postMessage({type:"afterTranslating"},"*")}window.addEventListener("message",function(o){o.data.type=="tc_thirdparty_retranslate"&&(X(),setTimeout(function(){X()},2e3))});function ee(o){o.origin!==window.location.origin||!o.data||(o.data.type==="createPopup"?($=o.data.openedByKeyboard===!0?o.source:null,E(o.data)):o.data.type==="appendReviews"?window.postMessage({type:"tc_thirdparty_retranslate"},"*"):o.data.type==="createPopupWriteReviews"?Y(o.data):o.data.type==="noReviews"?o.source.frameElement.parentNode.parentNode.classList.add("no-reviews"):o.data==="removePopup"?w():o.data.type==="changeHeight"&&(o.source.frameElement.style.overflow="",o.source.frameElement.parentNode.style.overflow="",o.source.frameElement.style.height=o.data.height+"px",o.source.frameElement.parentNode.style.height=o.data.height+"px",o.data.height==1&&(o.source.frameElement.parentNode.parentNode.style.height=o.data.height+"px",o.source.frameElement.parentNode.parentNode.style.display="none")))}if(SMARTIFYAPPS.rv.loadStyle(SMARTIFYAPPS.rv.scmReviewsRate.getCssIframeByFileName("reviews-importer")),window.addEventListener("message",ee,!1),document.querySelector(".scm-reviews-importer")){let o=document.querySelectorAll(".scm-reviews-importer-iframe:not(.sma-load-iframe)");if(!C(o))return;if(settingApp.show_2_widget)o.forEach(r=>{let d=r.getAttribute("data-idiframe"),L=r.getAttribute("data-custom-section");if(L&&(scmCustomDataWigetAll[d].sectionConfig=JSON.stringify(Object.assign(JSON.parse(L),JSON.parse(scmCustomDataWigetAll[d].sectionConfig)))),d&&typeof scmCustomDataWigetAll[d]<"u")if(scmCustomDataWigetAll[d].typePage=="productPage"){if(typeof scmCustomDataWigetAll[d].dataProduct>"u"&&typeof scmCustomDataWigetAll[d].reviewsInFo<"u")return!1;if(scmCustomDataWigetAll[d].productId==dataShopFromLiquidLAI.productMainId)if(document.querySelector(".custom #scm-reviews-importer-iframe")){let W=document.querySelectorAll(".custom #scm-reviews-importer-iframe:not(.sma-load-iframe)");C(W)&&W.forEach(R=>{R.setAttribute("srcdoc",SMARTIFYAPPS.rv.scmReviewsRate.createHtmlIframe(settingApp,scmCustomDataWigetAll[d],dataShopFromLiquidLAI,scmLanguage,R)),R.classList.add("sma-load-iframe"),R.classList.add("main-widget-product")})}else r.setAttribute("srcdoc",SMARTIFYAPPS.rv.scmReviewsRate.createHtmlIframe(settingApp,scmCustomDataWigetAll[d],dataShopFromLiquidLAI,scmLanguage,r)),r.classList.add("sma-load-iframe"),r.classList.add("main-widget-product");else r.setAttribute("srcdoc",SMARTIFYAPPS.rv.scmReviewsRate.createHtmlIframe(settingApp,scmCustomDataWigetAll[d],dataShopFromLiquidLAI,scmLanguage,r)),r.classList.add("sma-load-iframe")}else r.setAttribute("srcdoc",SMARTIFYAPPS.rv.scmReviewsRate.createHtmlIframe(settingApp,scmCustomDataWigetAll[d],dataShopFromLiquidLAI,scmLanguage,r)),r.classList.add("sma-load-iframe");r&&(r.parentNode.style.height="0",r.parentNode.style.overflow="hidden",r.style.height="0",r.style.overflow="hidden")});else{let r=o[0],d=r.getAttribute("data-idiframe"),L=r.getAttribute("data-custom-section");d&&L&&(scmCustomDataWigetAll[d].sectionConfig=JSON.stringify(Object.assign(JSON.parse(L),JSON.parse(scmCustomDataWigetAll[d].sectionConfig))));let y=document.querySelector(".custom #scm-reviews-importer-iframe");r=y||r,r.setAttribute("srcdoc",SMARTIFYAPPS.rv.scmReviewsRate.createHtmlIframe(settingApp,Array.isArray(Object.values(scmCustomDataWigetAll))?Object.values(scmCustomDataWigetAll)[0]:null,dataShopFromLiquidLAI,scmLanguage,r)),r.classList.add("sma-load-iframe"),r&&(r.parentNode.style.height="0",r.parentNode.style.overflow="hidden",r.style.height="0",r.style.overflow="hidden")}}if(SMARTIFYAPPS.rv.scmReviewsRate.createHtmlContainerPopReviewsWriteReview(),settingApp.popEnabled){const o=document.createElement("div");o.setAttribute("class","popup-reviews"),o.setAttribute("id","lai-reviewPop"),o.style.display="none",o.setAttribute("data-template",dataShopFromLiquidLAI.templatePage),o.innerHTML=`
						<button id="scm-close" class="scm-close-popup" aria-label="Close a popup">
							</button>
							<div id="content-rv">
							</div>`,document.body.appendChild(o),SMARTIFYAPPS.rv.loadScript(SMARTIFYAPPS.rv.scmReviewsRate.getLinkJsIframeByFileName("reviewsPopRv")),SMARTIFYAPPS.rv.loadStyle(SMARTIFYAPPS.rv.scmReviewsRate.getCssIframeByFileName("scm-review-importer-pop-rv"))}}SMARTIFYAPPS.rv.scmReviewsRate.init(),m(),SMARTIFYAPPS.rv.scmReviewsRate.onWindowLoad();function g(i){let p=i.parentElement;for(;p&&p!==document.body&&(/scroll-trigger|animate--/.test(p.className)&&(p.classList.remove("scroll-trigger--offscreen"),p.style.setProperty("opacity","1","important"),p.style.setProperty("visibility","visible","important"),p.style.setProperty("transform","none","important")),!(p.id&&p.id.indexOf("shopify-section-")===0));)p=p.parentElement}if(settingApp.show_2_widget){let i=document.querySelectorAll(".scm-container");C(i)&&i.forEach(p=>{p.querySelector(".sma-load-iframe")&&(p.style.display="",g(p))})}else{let i=document.querySelectorAll(".scm-container");C(i)&&i.forEach(p=>{p.querySelector(".sma-load-iframe")&&(p.style.display="",g(p))})}(function(){const i=document.querySelectorAll(".scm-container");i.length>0&&i.forEach(p=>{p&&p.parentElement&&p.parentElement.offsetWidth==300&&(p.parentElement.style.width="100%")})})()},console.log(SMARTIFYAPPS.rv.performanceNow()+"LAI product reviews script loaded"),SMARTIFYAPPS.rv.init=SMARTIFYAPPS.rv.init||function(m){m()},typeof SMARTIFYAPPSCustomInit<"u"&&(SMARTIFYAPPS.rv.init=SMARTIFYAPPSCustomInit.init),typeof dataShopFromLiquidLAI<"u"){let m=!0;q(settingApp,function(){if(m){SMARTIFYAPPS.rv.init(SMARTIFYAPPS.rv.startReviewsImporter);return}try{SMARTIFYAPPS.rv.init(SMARTIFYAPPS.rv.startReviewsImporter)}catch(g){laiFeLog(g)}}),m=!1,function(){const g=setInterval(function(){document.readyState=="complete"&&(clearInterval(g),setTimeout(function(){typeof SMARTIFYAPPS<"u"&&SMARTIFYAPPS.rv.installed&&SMARTIFYAPPS.rv.scmReviewsRate.actionCreateReviews()},1e3))},1500);let n=history.pushState,i=history.replaceState;history.pushState=function(){n.apply(history,arguments),window.dispatchEvent(new Event("pushstate")),window.dispatchEvent(new Event("locationchange"))},history.replaceState=function(){i.apply(history,arguments),window.dispatchEvent(new Event("replacestate")),window.dispatchEvent(new Event("locationchange"))},window.addEventListener("popstate",function(){window.dispatchEvent(new Event("locationchange"))})}()}window.addEventListener("locationchange",function(){setTimeout(function(){typeof SMARTIFYAPPS<"u"&&SMARTIFYAPPS.rv.installed&&SMARTIFYAPPS.rv.scmReviewsRate.actionCreateReviews()},1e3)}),function(){var m=null,g=new MutationObserver(function(i){for(var p=!1,l=0;l<i.length;l++){for(var v=i[l].addedNodes,$=0;$<v.length;$++){var w=v[$];if(w.nodeType===1&&(w.classList&&w.classList.contains("scm-reviews-rate")||w.querySelector&&w.querySelector(".scm-reviews-rate"))){p=!0;break}}if(p)break}p&&(clearTimeout(m),m=setTimeout(function(){typeof SMARTIFYAPPS<"u"&&SMARTIFYAPPS.rv.installed&&SMARTIFYAPPS.rv.scmReviewsRate.actionCreateReviews()},500))});function n(){g.observe(document.body,{childList:!0,subtree:!0})}document.body?n():document.addEventListener("DOMContentLoaded",n)}()}else console.log(SMARTIFYAPPS.rv.performanceNow()+"skip");document.addEventListener("shopify:section:load",function(x){typeof SMARTIFYAPPS<"u"&&SMARTIFYAPPS.rv.installed&&setTimeout(function(){SMARTIFYAPPS.rv.startReviewsImporter()},1e3)})}catch(x){laiFeLog(x)}function laiFeLog(x){console.log("fe-log",x);const U={method:"POST",headers:{accept:"text/plain","content-type":"application/json"},body:JSON.stringify({shopName:window.top.location.href,errorMessage:x.message,errorName:x.name,errorStack:x.stack,url:window.top.location.href,ua:window.navigator.userAgent})};fetch("https://app.laireviews.com/api/feLog",U)}
