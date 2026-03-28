import { useEffect } from 'react';

// VSZ Traktor Facebook Page ID
// Ezt a Facebook oldalon találod: Settings → About → Page ID
const FACEBOOK_PAGE_ID = 'YOUR_PAGE_ID_HERE';
const FACEBOOK_APP_ID = 'YOUR_APP_ID_HERE'; // Opcionális, de ajánlott

export default function MessengerChat() {
  useEffect(() => {
    // Facebook SDK betöltése
    window.fbAsyncInit = function () {
      window.FB.init({
        xfbml: true,
        version: 'v18.0',
      });
    };

    // SDK script injektálása, ha még nem töltődött be
    if (!document.getElementById('facebook-jssdk')) {
      const script = document.createElement('script');
      script.id = 'facebook-jssdk';
      script.src = 'https://connect.facebook.net/hu_HU/sdk/xfbml.customerchat.js';
      script.async = true;
      script.defer = true;
      script.crossOrigin = 'anonymous';
      document.body.appendChild(script);
    } else {
      // Ha már be van töltve, újra parse-oljuk az XFBML elemeket
      if (window.FB) {
        window.FB.XFBML.parse();
      }
    }

    return () => {
      // Cleanup: eltávolítjuk a script-et komponens unmount-kor
      const script = document.getElementById('facebook-jssdk');
      if (script) {
        script.remove();
      }
    };
  }, []);

  return (
    <>
      {/* Facebook SDK root div */}
      <div id="fb-root" />

      {/* Messenger Customer Chat Plugin */}
      <div
        className="fb-customerchat"
        attribution="setup_tool"
        page_id={FACEBOOK_PAGE_ID}
        theme_color="#0084ff"
        logged_in_greeting="Szia! Miben segíthetünk? 🚜"
        logged_out_greeting="Szia! Miben segíthetünk? Lépj be Facebookkal az üzenetküldéshez."
      />
    </>
  );
}
