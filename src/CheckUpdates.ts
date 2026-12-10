
import { check } from '@tauri-apps/plugin-updater'
import { relaunch } from '@tauri-apps/plugin-process'

export async function checkForUpdates() {
  try {
    const update = await check()

    if (update) {
      const confirmed = window.confirm(
        `Version ${update.version} is available. Install now?`
      )

      if (confirmed) {
        await update.downloadAndInstall()
        await relaunch()
      }
    } else {
      alert('Your application is up to date!')
    }
  } catch (error) {
    console.error('Update failed:', error)
  }
}
