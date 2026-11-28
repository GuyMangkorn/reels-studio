import {loadFont} from '@remotion/fonts';
import {type ReactNode, useEffect, useState} from 'react';
import {staticFile, useDelayRender} from 'remotion';

// Thai diagram labels for the EP49 SVG layers (Boss, 28 Nov 2026): the font loads when a label mounts (never at import, so the registry
// loads in node), and the frame waits for it.
export const ThaiText = ({children}: {children: ReactNode}) => {
  const [ready, setReady] = useState(false);
  const {delayRender, continueRender, cancelRender} = useDelayRender();
  useEffect(() => {
    const handle = delayRender('EDU49 Thai label font');
    let live = true;
    loadFont({family: 'Noto Sans Thai', url: staticFile('fonts/NotoSansThai.ttf'), weight: '100 900'}).then(() => {
      if (!live) return;
      setReady(true);
      continueRender(handle);
    }).catch((reason: unknown) => { if (live) cancelRender(reason instanceof Error ? reason : new Error(String(reason))); });
    return () => { live = false; continueRender(handle); };
  }, [cancelRender, continueRender, delayRender]);
  return ready ? <>{children}</> : null;
};
