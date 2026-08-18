export const ActionButton = ({ id, icon = "", className = "", title = "" }) => {
  return `<button type="button" class="btn table-action-btn action-btn-${className} btn-${className}" data-id="${id}" title="${title}" aria-label="${title}">
              <span class="action-shimmer"></span>
              <i class="${icon}"></i>
          </button>
  `;
};
