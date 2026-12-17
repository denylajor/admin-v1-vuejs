import { ref, computed } from "vue";
import { useRoute } from "vue-router";
import { getPermissionMenu } from "../api/PermissionMenu/PermissionMenuApi.js";
import { useSessionUser } from "./useSessionUser.js";

const STORAGE_KEY = "menu-permissions";
let pendingFetch = null;

const loadStoredPermissions = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
};

const menuPermissions = ref(loadStoredPermissions());

export function setMenuPermissions(menus = []) {
  menuPermissions.value = Array.isArray(menus) ? menus : [];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(menuPermissions.value));
}

export function clearMenuPermissions() {
  menuPermissions.value = [];
  localStorage.removeItem(STORAGE_KEY);
}

export function useMenuPermissionsState() {
  return menuPermissions;
}

export async function ensureMenuPermissions() {
  if (menuPermissions.value.length > 0) return menuPermissions.value;

  const user = useSessionUser();
  const idJabatan = user.value?.id_jabatan;
  if (!idJabatan) return [];

  if (!pendingFetch) {
    pendingFetch = getPermissionMenu(idJabatan)
      .then((response) => {
        const menus = response?.data || [];
        setMenuPermissions(menus);
        return menus;
      })
      .catch((err) => {
        console.error("Gagal memuat permission menu:", err);
        return [];
      })
      .finally(() => {
        pendingFetch = null;
      });
  }

  return pendingFetch;
}

const normalizeUrl = (url) =>
  String(url || "")
    .trim()
    .replace(/\/+$/, "")
    .toLowerCase();

const findMenuByUrl = (menus, targetUrl) => {
  if (!Array.isArray(menus)) return null;
  const normalizedTarget = normalizeUrl(targetUrl);

  const search = (items, allowSuffix) => {
    for (const menu of items) {
      const normalizedMenuUrl = normalizeUrl(menu.url_menu);
      if (normalizedMenuUrl && normalizedMenuUrl !== "#") {
        if (normalizedMenuUrl === normalizedTarget) {
          return menu;
        }
        if (allowSuffix) {
          const cleanMenuPath = normalizedMenuUrl.replace(/^\/+/, "");
          if (cleanMenuPath && normalizedTarget.endsWith(`/${cleanMenuPath}`)) {
            return menu;
          }
        }
      }
      if (Array.isArray(menu.children) && menu.children.length > 0) {
        const found = search(menu.children, allowSuffix);
        if (found) return found;
      }
    }
    return null;
  };

  return search(menus, false) || search(menus, true);
};

export function useMenuPermission(customUrl = null) {
  const route = useRoute();
  ensureMenuPermissions();

  return computed(() => {
    const targetUrl = customUrl || route.path;
    const menu = findMenuByUrl(menuPermissions.value, targetUrl);

    if (menuPermissions.value.length > 0 && !menu) {
      console.warn(
        `[useMenuPermission] Menu dengan url_menu "${targetUrl}" tidak ditemukan di data permission.`,
      );
    }

    return {
      canView: Number(menu?.perm_view) === 1,
      canInsert: Number(menu?.perm_insert) === 1,
      canUpdate: Number(menu?.perm_update) === 1,
      canDelete: Number(menu?.perm_delete) === 1,
      canApprove: Number(menu?.perm_approv) === 1,
      raw: menu,
    };
  });
}

export function usePermissionKey(permissions) {
  return computed(() => {
    const p = permissions.value;
    return `${p.canView}-${p.canInsert}-${p.canUpdate}-${p.canDelete}-${p.canApprove}`;
  });
}

export function hasViewPermission(targetUrl) {
  const menu = findMenuByUrl(menuPermissions.value, targetUrl);
  return Number(menu?.perm_view) === 1;
}
