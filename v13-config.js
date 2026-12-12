/* PK English V13 configuration. Add only public project values here. */
window.PK_V13_CONFIG={
  posthogKey:'phc_ympGBRpuUbYXnib83qTZrmfP6Ne4eTjftME7vBvNzoQb' ,
  posthogHost:'https://eu.i.posthog.com',
  whatsappGroupUrl:'https://chat.whatsapp.com/IK0n6ofxy5PBdwGy3mWK9p' // Paste the official WhatsApp group invite URL.
};
window.PK_CONFIG = window.PK_V13_CONFIG;
(function(){var c=window.PK_V13_CONFIG||{};if(window.posthog&&c.posthogKey&&c.posthogKey.indexOf('phc_')===0){window.posthog.init(c.posthogKey,{api_host:c.posthogHost||'https://us.i.posthog.com',person_profiles:'identified_only',capture_pageview:true,autocapture:false,disable_session_recording:true});}})();
