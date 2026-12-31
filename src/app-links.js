import { Capacitor } from "@capacitor/core";
import { App as CapacitorApp } from "@capacitor/app";

const INVITE_ORIGIN = "https://notrodneysean.github.io";
const INVITE_PATH = "/TheGameOfBool-Website/";

function openRoomFromInvite(rawUrl) {
  let invite;

  try {
    invite = new URL(rawUrl);
  } catch {
    return;
  }

  // Only accept links from Bool's configured invitation address.
  if (invite.origin !== INVITE_ORIGIN || invite.pathname !== INVITE_PATH) {
    return;
  }

  const roomId = invite.searchParams.get("room")?.trim();

  if (!roomId) return;

  const current = new URL(window.location.href);

  // Avoid reloading the room that's already open.
  if (current.searchParams.get("room") === roomId) {
    return;
  }

  // Stay inside the bundled app; don't navigate to the website.
  current.search = "";
  current.searchParams.set("room", roomId);
  current.hash = "";

  window.location.replace(current.toString());
}

export async function initializeAppLinks() {
  if (!Capacitor.isNativePlatform()) return;

  // Handles an invitation received while the app is running.
  await CapacitorApp.addListener("appUrlOpen", ({ url }) => {
    openRoomFromInvite(url);
  });

  // Handles an invitation that initially launched the app.
  const launch = await CapacitorApp.getLaunchUrl();

  if (launch?.url) {
    openRoomFromInvite(launch.url);
  }
}
