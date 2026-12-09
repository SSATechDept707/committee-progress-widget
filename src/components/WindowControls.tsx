import { getCurrentWindow } from '@tauri-apps/api/window';
import { Minus, X } from 'lucide-react';

const appWindow = getCurrentWindow();


export default function WindowControls() {
    return(
        <div
      className="flex items-center gap-2"
      data-tauri-drag-region 
    >
      <button
        onClick={() => appWindow.minimize()}
        className="rounded-md p-2 text-slate-300 hover:bg-white/10"
        title="Minimise"
      >
        <Minus size={17} />
      </button>

      <button
        onClick={() => appWindow.close()}
        className="rounded-md p-2 text-slate-300 hover:bg-red-500"
        title="Close"
      >
        <X size={17} />
      </button>
    </div>
    )
}