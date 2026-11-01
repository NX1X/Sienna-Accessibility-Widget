import { $menu } from "./menu";

export default function toggleMenu() {
    if (!$menu) return;

    $menu.style.display = $menu.style.display === "none" ? "block" : "none";
}