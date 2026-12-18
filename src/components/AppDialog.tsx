import { FormEvent, ReactElement, useCallback, useEffect, useRef, useState } from "react";

// window.alert / confirm / prompt の代わりに使う、アプリ内の日本語ダイアログ。
// Capacitor の iOS は window.alert などのボタンを英語（Cancel / Ok）で出すため、
// ネイティブの依存を足さずに、画面の部品として作る（全プラットフォーム共通）。

type DialogRequest =
  | { kind: "alert"; message: string; resolve: (value: void) => void }
  | { kind: "confirm"; message: string; resolve: (value: boolean) => void }
  | { kind: "prompt"; message: string; defaultValue: string; resolve: (value: string | null) => void };

export type AppDialogApi = {
  showAlert: (message: string) => Promise<void>;
  showConfirm: (message: string) => Promise<boolean>;
  showPrompt: (message: string, defaultValue?: string) => Promise<string | null>;
  /** 開いているダイアログを「キャンセル」で閉じる（Android の戻るボタン用）。開いていなければ false */
  cancelDialog: () => boolean;
  isDialogOpen: boolean;
  dialogElement: ReactElement | null;
};

export function useAppDialog(): AppDialogApi {
  const [request, setRequest] = useState<DialogRequest | null>(null);
  const requestRef = useRef<DialogRequest | null>(null);
  requestRef.current = request;

  const finish = useCallback((ok: boolean, value?: string) => {
    const current = requestRef.current;
    if (!current) return;
    requestRef.current = null;
    setRequest(null);
    if (current.kind === "alert") current.resolve();
    else if (current.kind === "confirm") current.resolve(ok);
    else current.resolve(ok ? value ?? "" : null);
  }, []);

  // 前のダイアログが開いたままなら、キャンセル扱いで閉じてから次を出す
  const open = useCallback(
    (next: DialogRequest) => {
      finish(false);
      requestRef.current = next;
      setRequest(next);
    },
    [finish]
  );

  const showAlert = useCallback(
    (message: string) => new Promise<void>((resolve) => open({ kind: "alert", message, resolve })),
    [open]
  );
  const showConfirm = useCallback(
    (message: string) => new Promise<boolean>((resolve) => open({ kind: "confirm", message, resolve })),
    [open]
  );
  const showPrompt = useCallback(
    (message: string, defaultValue = "") =>
      new Promise<string | null>((resolve) => open({ kind: "prompt", message, defaultValue, resolve })),
    [open]
  );
  const cancelDialog = useCallback(() => {
    if (!requestRef.current) return false;
    finish(false);
    return true;
  }, [finish]);

  return {
    showAlert,
    showConfirm,
    showPrompt,
    cancelDialog,
    isDialogOpen: request !== null,
    dialogElement: request ? <AppDialogView request={request} onFinish={finish} /> : null
  };
}

function AppDialogView({
  request,
  onFinish
}: {
  request: DialogRequest;
  onFinish: (ok: boolean, value?: string) => void;
}) {
  const [value, setValue] = useState(request.kind === "prompt" ? request.defaultValue : "");

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onFinish(false);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onFinish]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onFinish(true, value);
  }

  const hasCancel = request.kind !== "alert";

  return (
    <div className="modal-backdrop app-dialog-backdrop" role="presentation">
      <section
        className="modal app-dialog"
        role={hasCancel ? "alertdialog" : "dialog"}
        aria-modal="true"
        aria-label="確認"
        aria-describedby="app-dialog-message"
        onMouseDown={(event) => event.stopPropagation()}
        onClick={(event) => event.stopPropagation()}
      >
        <form className="app-dialog-body" onSubmit={handleSubmit}>
          <p id="app-dialog-message" className="app-dialog-message">
            {request.message}
          </p>
          {request.kind === "prompt" && (
            <input
              type="text"
              className="app-dialog-input"
              value={value}
              onChange={(event) => setValue(event.target.value)}
              aria-labelledby="app-dialog-message"
              autoFocus
            />
          )}
          <div className="form-actions">
            {hasCancel && (
              <button className="secondary-button" type="button" onClick={() => onFinish(false)}>
                キャンセル
              </button>
            )}
            <button className="primary-button app-dialog-ok" type="submit" autoFocus={request.kind !== "prompt"}>
              OK
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
