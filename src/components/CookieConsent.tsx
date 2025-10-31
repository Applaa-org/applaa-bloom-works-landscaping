import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Cookie } from 'lucide-react';

const CookieConsent = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie_consent');
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookie_consent', 'true');
    setVisible(false);
  };
  
  const handleDecline = () => {
    localStorage.setItem('cookie_consent', 'false');
    setVisible(false);
  };

  if (!visible) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4">
        <div className="container max-w-7xl mx-auto">
            <div className="bg-card p-4 rounded-lg shadow-2xl border flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <Cookie className="h-6 w-6 text-primary flex-shrink-0" />
                    <p className="text-sm text-card-foreground">
                        We use cookies to enhance your experience. By continuing to visit this site you agree to our use of cookies.
                    </p>
                </div>
                <div className="flex gap-2 flex-shrink-0">
                    <Button onClick={handleAccept}>Accept</Button>
                    <Button variant="outline" onClick={handleDecline}>Decline</Button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default CookieConsent;