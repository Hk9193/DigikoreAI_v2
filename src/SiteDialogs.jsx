import { createContext, useContext, useEffect, useRef, useState } from "react";
import cataloguePdf from "./assets/catalogue/Digikore_Catalogue.pdf?url";
import { CONSULTATION } from "./siteLinks";

const OpenDialog = createContext(null);

export function DialogButton({ kind = "consultation", children, ...props }) {
  const open = useContext(OpenDialog);
  return <button type="button" aria-haspopup="dialog" {...props} onClick={event => open(kind, event.currentTarget)}>{children}</button>;
}

export function SiteDialogs({ children }) {
  const [kind, setKind] = useState(null);
  const dialog = useRef(null);
  const trigger = useRef(null);

  function open(nextKind, button) {
    trigger.current = button;
    setKind(nextKind);
  }

  function handleClose() {
    setKind(null);
    const button = trigger.current;
    trigger.current = null;
    const focusTarget = button?.getClientRects().length
      ? button
      : button?.closest(".studio-header")?.querySelector(".studio-menu-toggle");
    focusTarget?.focus({ preventScroll: true });
  }

  useEffect(() => {
    if (!kind) return;
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    const close = () => element.close();
    window.addEventListener("hashchange", close);
    return () => {
      window.removeEventListener("hashchange", close);
      document.body.style.overflow = previousOverflow;
    };
  }, [kind]);

  const catalogue = kind === "catalogue";
  const title = catalogue ? "Digikore AI Service Catalogue" : "Book a Consultation";
  return (
    <OpenDialog.Provider value={open}>
      {children}
      {kind && <dialog ref={dialog} className="fixed inset-0 m-auto h-[min(840px,90dvh)] w-[min(960px,94vw)] rounded-[12px] border border-[#444] bg-[#111] p-0 text-white backdrop:bg-[rgb(0_0_0_/_78%)] at-most-600:h-[calc(100dvh-16px)] at-most-600:w-[calc(100%-16px)]" aria-labelledby="site-dialog-title"
        onClose={handleClose}
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div className="flex h-full flex-col">
          <header className="grid grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-x-[12px] gap-y-[8px] px-[16px] py-[10px] at-most-600:grid-cols-[minmax(0,1fr)_auto] at-most-600:gap-x-[10px] at-most-600:gap-y-[3px] at-most-600:px-[12px] at-most-600:py-[8px]">
            <h2 id="site-dialog-title" className="text-[clamp(15px,2vw,21px)] wrap-anywhere">{title}</h2>
            {!catalogue && <a className="[justify-self:start] text-[14px] underline at-most-600:[grid-area:2/1]" href={CONSULTATION} target="_blank" rel="noopener noreferrer">Open in new tab ↗</a>}
            <button className="col-[-2/-1] min-h-[44px] min-w-[44px] text-[28px] at-most-600:row-[1/span_2]" type="button" autoFocus aria-label="Close dialog" onClick={() => dialog.current.close()}>×</button>
          </header>
          <iframe className="block min-h-0 w-full flex-1 border-none bg-white" src={catalogue ? cataloguePdf : CONSULTATION} title={title} />
        </div>
      </dialog>}
    </OpenDialog.Provider>
  );
}
